import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { LeaderboardService } from './leaderboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('leaderboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('leaderboard')
export class LeaderboardController {
  constructor(private readonly leaderboardService: LeaderboardService) {}

  @Get('global')
  @ApiOperation({ summary: 'Get global leaderboard' })
  getGlobal(@Query('period') period: string) {
    return this.leaderboardService.getGlobal(period);
  }

  @Get('group/:id')
  @ApiOperation({ summary: 'Get group leaderboard' })
  getGroup(@Param('id') id: string) {
    return this.leaderboardService.getGroupLeaderboard(id);
  }
}
