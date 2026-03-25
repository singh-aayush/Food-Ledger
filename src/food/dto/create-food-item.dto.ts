import { IsString, IsOptional, IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFoodItemDto {
  @ApiProperty({ example: 'Chicken Biryani' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'ObjectId-of-category', required: false })
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiProperty({ example: 450, required: false })
  @IsNumber()
  @IsOptional()
  defaultPrice?: number;

  @ApiProperty({ example: '🍗', required: false })
  @IsString()
  @IsOptional()
  emoji?: string;
}
