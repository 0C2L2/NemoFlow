import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('activity')
  async getActivity(@Request() req: any) {
    return this.analyticsService.getRecentActivity(req.user.userId);
  }

  @Get('stats')
  async getStats(@Request() req: any) {
    return this.analyticsService.getStats(req.user.userId);
  }
}
