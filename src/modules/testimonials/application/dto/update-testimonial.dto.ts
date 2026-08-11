import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { CreateTestimonialDto } from './create-testimonial.dto';

export class UpdateTestimonialDto extends PartialType(CreateTestimonialDto) {
  @ApiPropertyOptional({ description: "Statut d'approbation du témoignage (admin)" })
  @IsOptional()
  @IsBoolean()
  approved?: boolean;
}
