import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Testimonial } from '../../domain/entities/testimonial.entity';
import {
  TESTIMONIAL_REPOSITORY,
  TestimonialRepository,
} from '../../domain/repositories/testimonial.repository';
import { UpdateTestimonialDto } from '../dto/update-testimonial.dto';

@Injectable()
export class UpdateTestimonialUseCase {
  constructor(
    @Inject(TESTIMONIAL_REPOSITORY)
    private readonly testimonialRepository: TestimonialRepository,
  ) {}

  async execute(id: string, dto: UpdateTestimonialDto): Promise<Testimonial> {
    const testimonial = await this.testimonialRepository.findById(id);
    if (!testimonial) {
      throw new EntityNotFoundException('Testimonial', id);
    }

    return this.testimonialRepository.update(id, {
      authorName: dto.authorName,
      authorRole: dto.authorRole,
      company: dto.company,
      content: dto.content,
      avatarUrl: dto.avatarUrl,
      approved: dto.approved,
    });
  }
}
