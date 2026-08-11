import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Testimonial } from '../../domain/entities/testimonial.entity';
import {
  TESTIMONIAL_REPOSITORY,
  TestimonialRepository,
} from '../../domain/repositories/testimonial.repository';

@Injectable()
export class GetTestimonialUseCase {
  constructor(
    @Inject(TESTIMONIAL_REPOSITORY)
    private readonly testimonialRepository: TestimonialRepository,
  ) {}

  // Détail public : un témoignage non approuvé est traité comme introuvable.
  async byId(id: string): Promise<Testimonial> {
    const testimonial = await this.testimonialRepository.findById(id);
    if (!testimonial || !testimonial.approved) {
      throw new EntityNotFoundException('Testimonial', id);
    }
    return testimonial;
  }

  // Détail admin : ne filtre pas sur le statut d'approbation.
  async byIdForAdmin(id: string): Promise<Testimonial> {
    const testimonial = await this.testimonialRepository.findById(id);
    if (!testimonial) {
      throw new EntityNotFoundException('Testimonial', id);
    }
    return testimonial;
  }
}
