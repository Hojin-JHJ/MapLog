import { Test, TestingModule } from '@nestjs/testing';
import { RecommendationListService } from './recommendation_list.service';

describe('RecommendationListService', () => {
  let service: RecommendationListService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RecommendationListService],
    }).compile();

    service = module.get<RecommendationListService>(RecommendationListService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
