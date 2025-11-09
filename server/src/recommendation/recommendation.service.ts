import { GoogleGenerativeAI } from '@google/generative-ai';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { User } from 'src/auth/user.entity';
import { RecommendationDto } from './dto/recommendation.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Recommendation } from './recommendation.entity';
import { Repository } from 'typeorm';
import { RecommendationList } from 'src/recommendation_list/recommendationList.entity';

@Injectable()
export class RecommendationService {
  private genAI: GoogleGenerativeAI;

  constructor(
    private configService: ConfigService,
    @InjectRepository(Recommendation)
    private recommendationRepository: Repository<Recommendation>,
    @InjectRepository(RecommendationList)
    private listRepository: Repository<RecommendationList>,
  ) {
    this.genAI = new GoogleGenerativeAI(
      this.configService.get<string>('GEMINI_API_KEY'),
    );
  }

  private getRandomIds(maxId: number, count: number): number[] {
    const ids = [];
    const max = Math.min(maxId, 4921);
    while (ids.length < count) {
      const randomId = Math.floor(Math.random() * max) + 1;
      if (!ids.includes(randomId)) {
        ids.push(randomId);
      }
    }
    return ids;
  }

  async getTravelRecommendations(user: User): Promise<Recommendation[]> {
    const MAX_DB_ID = 4921;
    const BATCH_SIZE = 500;
    const randomIds = this.getRandomIds(MAX_DB_ID, BATCH_SIZE);

    const queryBuilder = this.listRepository
      .createQueryBuilder('list')
      .select([
        'list.contentId',
        'list.name',
        'list.latitude',
        'list.longitude',
        'list.imageUrl',
        'list.address',
      ])
      .where('list.imageUrl IS NOT NULL')
      .andWhere('list.id IN (:...ids)', { ids: randomIds })
      .take(500);

    const availableDestinations = await queryBuilder.getMany();

    const destinationsList = availableDestinations
      .map((d) => `{"name": "${d.name}", "id": "${d.contentId}"}`)
      .join(';\n');

    const tcti = user.tcti;
    const age = user.age;
    const gender = user.gender;
    const address = user.address;

    let tctiInfo = '미정';
    if (tcti) {
      tctiInfo = `
      - 최종 유형: ${tcti.result}
      - 실내(I) 성향: ${tcti.indoor}% / 실외(O) 성향: ${100 - tcti.indoor}%
      - 혼자(S) 성향: ${tcti.solo}% / 함께(T) 성향: ${100 - tcti.solo}%
      - 계획(P) 성향: ${tcti.plan}% / 적응(A) 성향: ${100 - tcti.plan}%
      - 탐험(E) 성향: ${tcti.exploration}% / 휴식(R) 성향: ${100 - tcti.exploration}%
      `;
    }

    const prompt = `
      다음은 네가 추천할 수 있는 한국 여행지 목록이야: ${destinationsList}

      다음 정보를 가진 사용자를 위한 한국 여행지 3곳을 추천해줘.
      - TCTI 상세 정보: ${tctiInfo}
      - 나이: ${age || '미정'}
      - 성별: ${gender || '미정'}
      - 출발지 참고: ${address || '미정'}
      
      장소 설명 형식:
      - 해당 장소에 대한 매력적이고 간결한 1~3 문장으로 설명해줘.

      이유 형식:
      - 각 분야별 이유는 줄바꿈을 통해 구분해 출력해줘.
      - I or O(사용자의 TCTI에 따라)(n%) : {이유}
      - S or T(사용자의 TCTI에 따라)(n%) : {이유}
      - P or A(사용자의 TCTI에 따라)(n%) : {이유}
      - E or R(사용자의 TCTI에 따라)(n%) : {이유}

      조건:
      - **반드시 위 목록에 있는 장소 중 3곳을 골라야 해.**
      - 장소 설명(description)과 추천 이유(reason)(TCTI 각 지표의 퍼센티지 정도를 고려)를 포함해줘.
      - 결과는 JSON 배열 형식으로 반환해줘. 예: [{"name": "여행지 이름", "id": "장소 ID", "description": "...","reason": "..."}]
    `;

    try {
      const model = this.genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
      });
      const result = await model.generateContent(prompt);
      const response = result.response;
      const recommendationText = response.text();

      if (!recommendationText) {
        throw new Error('Gemini API returned empty response.');
      }

      let parsedRecommendations: RecommendationDto[];

      try {
        const jsonStart = recommendationText.indexOf('```json');
        const jsonEnd = recommendationText.lastIndexOf('```');

        if (jsonStart !== -1 && jsonEnd > jsonStart) {
          const jsonString = recommendationText
            .substring(jsonStart + 7, jsonEnd)
            .trim();
          parsedRecommendations = JSON.parse(jsonString);
        } else {
          console.warn(
            'Could not find ``` json block, attempting to parse entire text.',
          );
          parsedRecommendations = JSON.parse(recommendationText.trim());
        }
      } catch (e) {
        console.error('Failed to parse Gemini response:', recommendationText);
        throw new InternalServerErrorException(
          'AI 응답을 처리하는 중 오류가 발생했습니다.',
        );
      }

      const recommendationsToSavePromises = parsedRecommendations.map(
        async (dto) => {
          const originalDetail = availableDestinations.find(
            (d) => d.contentId === dto.id,
          );

          if (!originalDetail) {
            console.warn(
              `AI Recommended item not found in DB list: ${dto.name}`,
            );
            return null;
          }

          return this.recommendationRepository.create({
            name: dto.name,
            description: dto.description,
            reason: dto.reason,
            address: originalDetail.address,
            latitude: originalDetail.latitude,
            longitude: originalDetail.longitude,
            imageUrl: originalDetail.imageUrl,
            user: user,
          });
        },
      );

      const validRecommendations = (
        await Promise.all(recommendationsToSavePromises)
      ).filter((r) => r !== null);

      return this.recommendationRepository.save(validRecommendations);
    } catch (error) {
      console.error('Error in generateAndSaveRecommendations:', error);
      if (error instanceof InternalServerErrorException) throw error;
      throw new InternalServerErrorException(
        'AI 추천 생성 또는 저장 중 오류가 발생했습니다.',
      );
    }
  }

  async getLatestRecommendations(user: User): Promise<Recommendation[]> {
    return this.recommendationRepository.find({
      where: { user: { id: user.id } },
      order: { createdAt: 'DESC' },
      take: 3,
    });
  }

  async getRecommendationHistory(user: User): Promise<Recommendation[]> {
    return this.recommendationRepository.find({
      where: { user: { id: user.id } },
      order: { createdAt: 'DESC' },
    });
  }
}
