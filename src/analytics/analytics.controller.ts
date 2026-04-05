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
  getByCategory(
    @Req() req, 
    @Query('startDate') startDate?: string, 
    @Query('endDate') endDate?: string,
    @Query('onlyPersonal') onlyPersonal?: string
  ) {
    return this.analyticsService.getByCategory(req.user.id, startDate, endDate, onlyPersonal === 'true');
  }

  @Get('by-product')
  @ApiOperation({ summary: 'Get total spend breakdown by product' })
  getByProduct(
    @Req() req, 
    @Query('startDate') startDate?: string, 
    @Query('endDate') endDate?: string,
    @Query('onlyPersonal') onlyPersonal?: string
  ) {
    return this.analyticsService.getByProduct(req.user.id, startDate, endDate, onlyPersonal === 'true');
  }

  @Get('by-group')
  @ApiOperation({ summary: 'Get total spend breakdown by group' })
  getByGroup(@Req() req, @Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    return this.analyticsService.getByGroup(req.user.id, startDate, endDate);
  }

  @Get('time-series')
  @ApiOperation({ summary: 'Get spending trend over time' })
  getTimeSeries(
    @Req() req, 
    @Query('startDate') startDate?: string, 
    @Query('endDate') endDate?: string,
    @Query('interval') interval?: 'day' | 'week' | 'month',
    @Query('onlyPersonal') onlyPersonal?: string
  ) {
    return this.analyticsService.getTimeSeries(req.user.id, { 
      startDate, 
      endDate, 
      interval, 
      onlyPersonal: onlyPersonal === 'true' 
    });
  }
}
