import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateEducationDto {
  @ApiProperty({ example: 'Université de Montréal' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  school: string;

  @ApiProperty({ example: 'Baccalauréat en informatique' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  degree: string;

  @ApiPropertyOptional({ example: 'Génie logiciel' })
  @IsOptional()
  @IsString()
  fieldOfStudy?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '2020-09-01' })
  @IsDateString()
  startDate: string;

  @ApiPropertyOptional({ example: '2023-06-30' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  current?: boolean;
}
