import { Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { GetUser } from 'src/@common/decorators/get-user.decorator';
import { User } from 'src/auth/user.entity';
import { RecommendationService } from './recommendation.service';
import { AuthGuard } from '@nestjs/passport';
import { Recommendation } from './recommendation.entity';

@Controller('recommendation')
@UseGuards(AuthGuard())
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Post()
  async getRecommendations(@GetUser() user: User): Promise<Recommendation[]> {
    return this.recommendationService.getTravelRecommendations(user);
  }

  @Get('/latest')
  async getLatestRecommendations(
    @GetUser() user: User,
  ): Promise<Recommendation[]> {
    return this.recommendationService.getLatestRecommendations(user);
  }

  @Get('/history')
  async getRecommendationHistory(
    @GetUser() user: User,
  ): Promise<Recommendation[]> {
    return this.recommendationService.getRecommendationHistory(user);
  }
}
