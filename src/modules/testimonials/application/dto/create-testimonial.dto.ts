import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateTestimonialDto {
  @ApiProperty({ example: 'Awa Diallo' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  authorName: string;

  @ApiPropertyOptional({ example: 'Directrice Marketing' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  authorRole?: string;

  @ApiPropertyOptional({ example: 'Bictorys' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  company?: string;

  @ApiProperty({ example: 'Un travail remarquable, livré dans les délais.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  content: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl()
  avatarUrl?: string;
}
