import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import {
  EXPERIENCE_REPOSITORY,
  ExperienceRepository,
} from '../../domain/repositories/experience.repository';

@Injectable()
export class DeleteExperienceUseCase {
  constructor(
    @Inject(EXPERIENCE_REPOSITORY)
    private readonly experienceRepository: ExperienceRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const experience = await this.experienceRepository.findById(id);
    if (!experience) {
      throw new EntityNotFoundException('Experience', id);
    }
    await this.experienceRepository.delete(id);
  }
}
