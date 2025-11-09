import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { firstValueFrom } from 'rxjs';
import { Repository } from 'typeorm';
import { RecommendationList } from './recommendationList.entity';
import { HttpService } from '@nestjs/axios';
import axios from 'axios';

const TOUR_API_BASE_URL = 'https://apis.data.go.kr/B551011/KorService2';

const ALL_AREA_CODES = ['39'];

@Injectable()
export class RecommendationListService {
  constructor(
    private configService: ConfigService,
    @InjectRepository(RecommendationList)
    private listRepository: Repository<RecommendationList>,
    private readonly httpService: HttpService,
  ) {}

  async collectAllPagesForAreaAndType() {
    const TOUR_API_KEY = this.configService.get<string>('TOUR_API_KEY');
    const itemsPerRequest = 5000;
    const mobileOS = 'AND';
    const mobileApp = 'MapLog';
    const contentTypeId = 12;
    const page = 1;

    if (!TOUR_API_KEY) {
      console.error('TOUR_API_KEY is missing!');
      return { success: false, message: 'API Key Missing' };
    }

    let totalCollected = 0;

    for (const areaCode of ALL_AREA_CODES) {
      const listUrl = `${TOUR_API_BASE_URL}/areaBasedList2?serviceKey=${TOUR_API_KEY}&contentTypeId=${contentTypeId}&areaCode=${areaCode}&pageNo=${page}&numOfRows=${itemsPerRequest}&MobileOS=${mobileOS}&MobileApp=${mobileApp}&_type=json`;

      try {
        const response = await firstValueFrom(this.httpService.get(listUrl));
        const body = response.data?.response?.body;
        const items = body?.items?.item;

        if (!items) {
          console.warn(`[Area ${areaCode}] No items received.`);
          continue;
        }

        const itemsArray = Array.isArray(items) ? items : [items];
        const dataToSave = itemsArray.map((item) =>
          this.listRepository.create({
            contentId: item.contentid,
            contentTypeId: item.contenttypeid,
            name: item.title,
            areaCode: item.areacode,
            address: item.addr1 || null,
            longitude: item.mapx ? parseFloat(item.mapx) : null,
            latitude: item.mapy ? parseFloat(item.mapy) : null,
            imageUrl: item.firstimage || null,
          }),
        );

        await this.listRepository.upsert(dataToSave, {
          conflictPaths: ['contentId'],
        });

        totalCollected += itemsArray.length;
        console.log(
          `✅ [Area ${areaCode}] Saved ${itemsArray.length} items. Total collected: ${totalCollected}`,
        );
      } catch (e) {
        if (axios.isAxiosError(e) && e.response) {
          console.error(
            `❌ [Area ${areaCode}] API Failed: Status ${e.response.status}`,
            e.response.data,
          );
        } else {
          console.error(`❌ [Area ${areaCode}] Collection failed:`, e.message);
        }
      }
    }

    return {
      success: true,
      message: `Initial collection complete for all areas. Total saved: ${totalCollected}.`,
      collectedCount: totalCollected,
      totalCount: totalCollected,
      nextPage: null,
    };
  }
}
