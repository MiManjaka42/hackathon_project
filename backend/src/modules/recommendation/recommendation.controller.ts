import { Controller, Get, Query, ParseUUIDPipe } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';

@Controller('recommendation')
export class RecommendationController {
  constructor(
    private readonly recommendationService: RecommendationService,
  ) {}

  @Get()
  getRecommendations(@Query('userId', ParseUUIDPipe) userId: string) {
    return this.recommendationService.getRecommendations(userId);
  }
}
