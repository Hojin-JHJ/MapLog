import { Test, TestingModule } from '@nestjs/testing';
import { RecommendationListController } from './recommendation_list.controller';

describe('RecommendationListController', () => {
  let controller: RecommendationListController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecommendationListController],
    }).compile();

    controller = module.get<RecommendationListController>(RecommendationListController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
