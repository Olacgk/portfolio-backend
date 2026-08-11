import { Inject, Injectable } from '@nestjs/common';
import { Experience } from '../../domain/entities/experience.entity';
import {
  EXPERIENCE_REPOSITORY,
  ExperienceRepository,
} from '../../domain/repositories/experience.repository';
import { CreateExperienceDto } from '../dto/create-experience.dto';

@Injectable()
export class CreateExperienceUseCase {
  constructor(
    @Inject(EXPERIENCE_REPOSITORY)
    private readonly experienceRepository: ExperienceRepository,
  ) {}

  async execute(dto: CreateExperienceDto): Promise<Experience> {
    return this.experienceRepository.create({
      company: dto.company,
      role: dto.role,
      description: dto.description,
      location: dto.location,
      startDate: new Date(dto.startDate),
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
      current: dto.current,
    });
  }
}
