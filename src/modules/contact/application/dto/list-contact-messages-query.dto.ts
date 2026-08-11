import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../../../shared/application/dto/pagination-query.dto';

export class ListContactMessagesQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Filtrer par statut de lecture' })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  read?: boolean;
}
