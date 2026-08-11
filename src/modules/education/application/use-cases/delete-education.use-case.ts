import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import {
  EDUCATION_REPOSITORY,
  EducationRepository,
} from '../../domain/repositories/education.repository';

@Injectable()
export class DeleteEducationUseCase {
  constructor(
    @Inject(EDUCATION_REPOSITORY)
    private readonly educationRepository: EducationRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const education = await this.educationRepository.findById(id);
    if (!education) {
      throw new EntityNotFoundException('Education', id);
    }
    await this.educationRepository.delete(id);
  }
}
