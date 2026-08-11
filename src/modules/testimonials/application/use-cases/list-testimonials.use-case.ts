import { Inject, Injectable } from '@nestjs/common';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { PaginationQueryDto } from '../../../../shared/application/dto/pagination-query.dto';
import { Testimonial } from '../../domain/entities/testimonial.entity';
import {
  TESTIMONIAL_REPOSITORY,
  TestimonialRepository,
} from '../../domain/repositories/testimonial.repository';
import { ListTestimonialsQueryDto } from '../dto/list-testimonials-query.dto';

@Injectable()
export class ListTestimonialsUseCase {
  constructor(
    @Inject(TESTIMONIAL_REPOSITORY)
    private readonly testimonialRepository: TestimonialRepository,
  ) {}

  // Liste publique : uniquement les témoignages approuvés.
  listPublic(query: PaginationQueryDto): Promise<Paginated<Testimonial>> {
    return this.testimonialRepository.findAll({
      page: query.page,
      limit: query.limit,
      approved: true,
    });
  }

  // Liste admin : filtre optionnel et libre sur le statut d'approbation.
  listAll(query: ListTestimonialsQueryDto): Promise<Paginated<Testimonial>> {
    return this.testimonialRepository.findAll({
      page: query.page,
      limit: query.limit,
      approved: query.approved,
    });
  }
}
