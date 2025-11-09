import { Controller, Get, Query } from '@nestjs/common';
import { RecommendationListService } from './recommendation_list.service';

@Controller('recommendation-list')
export class RecommendationListController {
  constructor(
    private readonly recommendationlistService: RecommendationListService,
  ) {}

  @Get('/collect-all-data')
  async collectAllData(@Query('areaCode') areaCode?: string) {
    await this.recommendationlistService.collectAllPagesForAreaAndType();
    return {
      message: `Tour data collection initiated for areaCode: ${areaCode || 'All'}. Check server logs.`,
    };
  }
}
