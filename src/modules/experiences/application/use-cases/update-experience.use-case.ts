import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Experience } from '../../domain/entities/experience.entity';
import {
  EXPERIENCE_REPOSITORY,
  ExperienceRepository,
} from '../../domain/repositories/experience.repository';
import { UpdateExperienceDto } from '../dto/update-experience.dto';

@Injectable()
export class UpdateExperienceUseCase {
  constructor(
    @Inject(EXPERIENCE_REPOSITORY)
    private readonly experienceRepository: ExperienceRepository,
  ) {}

  async execute(id: string, dto: UpdateExperienceDto): Promise<Experience> {
    const experience = await this.experienceRepository.findById(id);
    if (!experience) {
      throw new EntityNotFoundException('Experience', id);
    }

    return this.experienceRepository.update(id, {
      company: dto.company,
      role: dto.role,
      description: dto.description,
      location: dto.location,
      startDate: dto.startDate ? new Date(dto.startDate) : undefined,
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
      current: dto.current,
    });
  }
}
