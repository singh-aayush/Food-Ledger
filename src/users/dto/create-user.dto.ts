import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Rahul Sharma' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'rahul@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123' })
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'INR', required: false })
  @IsOptional()
  currency?: string;
}
