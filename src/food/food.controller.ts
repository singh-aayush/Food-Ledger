import { Controller, Get, Post, Body, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FoodService } from './food.service';
import { CreateFoodItemDto } from './dto/create-food-item.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('food')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('food')
export class FoodController {
  constructor(private readonly foodService: FoodService) {}

  @Get('search')
  @ApiOperation({ summary: 'Search food items' })
  search(@Req() req, @Query('q') query: string) {
    return this.foodService.search(query, req.user.id);
  }

  @Post('custom')
  @ApiOperation({ summary: 'Create a custom food item' })
  createCustom(@Req() req, @Body() createFoodItemDto: CreateFoodItemDto) {
    return this.foodService.createCustom(req.user.id, createFoodItemDto);
  }

  @Get('presets')
  @ApiOperation({ summary: 'Get all preset food items' })
  getPresets() {
    return this.foodService.getPresets();
  }
}
