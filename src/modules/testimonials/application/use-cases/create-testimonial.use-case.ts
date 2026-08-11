import { Inject, Injectable } from '@nestjs/common';
import { Testimonial } from '../../domain/entities/testimonial.entity';
import {
  TESTIMONIAL_REPOSITORY,
  TestimonialRepository,
} from '../../domain/repositories/testimonial.repository';
import { CreateTestimonialDto } from '../dto/create-testimonial.dto';

@Injectable()
export class CreateTestimonialUseCase {
  constructor(
    @Inject(TESTIMONIAL_REPOSITORY)
    private readonly testimonialRepository: TestimonialRepository,
  ) {}

  async execute(dto: CreateTestimonialDto): Promise<Testimonial> {
    // Créé par l'admin : approved reste à false par défaut (géré côté repository).
    return this.testimonialRepository.create({
      authorName: dto.authorName,
      authorRole: dto.authorRole,
      company: dto.company,
      content: dto.content,
      avatarUrl: dto.avatarUrl,
    });
  }
}
