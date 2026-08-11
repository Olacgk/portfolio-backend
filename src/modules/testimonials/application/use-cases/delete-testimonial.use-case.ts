import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import {
  TESTIMONIAL_REPOSITORY,
  TestimonialRepository,
} from '../../domain/repositories/testimonial.repository';

@Injectable()
export class DeleteTestimonialUseCase {
  constructor(
    @Inject(TESTIMONIAL_REPOSITORY)
    private readonly testimonialRepository: TestimonialRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const testimonial = await this.testimonialRepository.findById(id);
    if (!testimonial) {
      throw new EntityNotFoundException('Testimonial', id);
    }
    await this.testimonialRepository.delete(id);
  }
}
