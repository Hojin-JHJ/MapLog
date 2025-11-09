import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { AuthModule } from 'src/auth/auth.module';
import { RecommendationList } from './recommendationList.entity';
import { RecommendationListController } from './recommendation_list.controller';
import { RecommendationListService } from './recommendation_list.service';

@Module({
  imports: [
    ConfigModule,
    HttpModule,
    AuthModule,
    TypeOrmModule.forFeature([RecommendationList]),
  ],
  controllers: [RecommendationListController],
  providers: [RecommendationListService],
  exports: [RecommendationListService, TypeOrmModule],
})
export class RecommendationListModule {}
