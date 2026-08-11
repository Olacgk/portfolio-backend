import { Inject, Injectable } from '@nestjs/common';
import { Education } from '../../domain/entities/education.entity';
import {
  EDUCATION_REPOSITORY,
  EducationRepository,
} from '../../domain/repositories/education.repository';
import { CreateEducationDto } from '../dto/create-education.dto';

@Injectable()
export class CreateEducationUseCase {
  constructor(
    @Inject(EDUCATION_REPOSITORY)
    private readonly educationRepository: EducationRepository,
  ) {}

  async execute(dto: CreateEducationDto): Promise<Education> {
    return this.educationRepository.create({
      school: dto.school,
      degree: dto.degree,
      fieldOfStudy: dto.fieldOfStudy,
      description: dto.description,
      startDate: new Date(dto.startDate),
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
      current: dto.current,
    });
  }
}
