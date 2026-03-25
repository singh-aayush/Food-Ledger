import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGroupDto {
  @ApiProperty({ example: 'Flatmates' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Expenses for flat 402', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'INR', required: false })
  @IsString()
  @IsOptional()
  currency?: string;
}
