import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../../../shared/application/dto/pagination-query.dto';

export class ListTestimonialsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: "Filtre par statut d'approbation (admin)" })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  approved?: boolean;
}
