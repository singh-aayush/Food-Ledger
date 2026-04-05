import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDebtDto {
  @ApiProperty({ example: 'debtor-user-id' })
  @IsString()
  @IsNotEmpty()
  debtorId: string;

  @ApiProperty({ example: 50.00 })
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ example: 'Coffee and snacks', required: false })
  @IsString()
  @IsOptional()
  note?: string;
}
