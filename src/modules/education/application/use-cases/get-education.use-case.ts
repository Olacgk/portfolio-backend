import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Education } from '../../domain/entities/education.entity';
import {
  EDUCATION_REPOSITORY,
  EducationRepository,
} from '../../domain/repositories/education.repository';

@Injectable()
export class GetEducationUseCase {
  constructor(
    @Inject(EDUCATION_REPOSITORY)
    private readonly educationRepository: EducationRepository,
  ) {}

  async byId(id: string): Promise<Education> {
    const education = await this.educationRepository.findById(id);
    if (!education) {
      throw new EntityNotFoundException('Education', id);
    }
    return education;
  }
}
