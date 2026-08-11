import { Inject, Injectable } from '@nestjs/common';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { PaginationQueryDto } from '../../../../shared/application/dto/pagination-query.dto';
import { Education } from '../../domain/entities/education.entity';
import {
  EDUCATION_REPOSITORY,
  EducationRepository,
} from '../../domain/repositories/education.repository';

@Injectable()
export class ListEducationUseCase {
  constructor(
    @Inject(EDUCATION_REPOSITORY)
    private readonly educationRepository: EducationRepository,
  ) {}

  execute(query: PaginationQueryDto): Promise<Paginated<Education>> {
    return this.educationRepository.findAll({
      page: query.page,
      limit: query.limit,
    });
  }
}
