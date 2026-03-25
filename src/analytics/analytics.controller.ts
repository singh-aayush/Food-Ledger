import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('by-category')
  @ApiOperation({ summary: 'Get total spend breakdown by category' })
  getByCategory(@Req() req) {
    return this.analyticsService.getByCategory(req.user.id);
  }

  @Get('daily-spend')
  @ApiOperation({ summary: 'Get daily spending trend' })
  getDailySpend(@Req() req, @Query('days') days: number) {
    return this.analyticsService.getDailySpend(req.user.id, days);
  }
}
