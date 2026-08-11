import { Inject, Injectable } from '@nestjs/common';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { PaginationQueryDto } from '../../../../shared/application/dto/pagination-query.dto';
import { Experience } from '../../domain/entities/experience.entity';
import {
  EXPERIENCE_REPOSITORY,
  ExperienceRepository,
} from '../../domain/repositories/experience.repository';

@Injectable()
export class ListExperiencesUseCase {
  constructor(
    @Inject(EXPERIENCE_REPOSITORY)
    private readonly experienceRepository: ExperienceRepository,
  ) {}

  execute(query: PaginationQueryDto): Promise<Paginated<Experience>> {
    return this.experienceRepository.findAll({
      page: query.page,
      limit: query.limit,
    });
  }
}
