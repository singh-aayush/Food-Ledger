import { IsNumber, IsNotEmpty, IsOptional, IsString, IsArray, IsDateString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExpenseDto {
  @ApiProperty({ example: 450 })
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ example: '2025-06-25T10:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @ApiProperty({ example: 'ObjectId-of-food-item', required: false })
  @IsString()
  @IsOptional()
  foodItemId?: string;

  @ApiProperty({ example: 'Chicken Biryani', required: false })
  @IsString()
  @IsOptional()
  customName?: string;

  @ApiProperty({ example: 'ObjectId-of-category', required: false })
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiProperty({ example: 'Food & Dining', required: false })
  @IsString()
  @IsOptional()
  categoryName?: string;

  @ApiProperty({ example: 'ObjectId-of-group', required: false })
  @IsString()
  @IsOptional()
  groupId?: string;

  @ApiProperty({ example: 1, required: false })
  @IsNumber()
  @IsOptional()
  quantity?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  note?: string;

  @ApiProperty({ type: [String], required: false })
  @IsArray()
  @IsOptional()
  tags?: string[];

  @ApiProperty({ example: 'Paradise Biryani', required: false })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiProperty({ example: false, required: false })
  @IsBoolean()
  @IsOptional()
  isShared?: boolean;

  @ApiProperty({ type: [String], example: ['userId1', 'userId2'], required: false })
  @IsArray()
  @IsOptional()
  splitWith?: string[];
}
