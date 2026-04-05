import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateGroupDto {
  @ApiProperty({ example: 'Updated Flatmates', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ example: 'New description for flat 402', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'https://example.com/group-avatar.jpg', required: false })
  @IsString()
  @IsOptional()
  avatar?: string;

  @ApiProperty({ example: 'INR', required: false })
  @IsString()
  @IsOptional()
  currency?: string;
}
