import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Education } from '../../domain/entities/education.entity';
import {
  EDUCATION_REPOSITORY,
  EducationRepository,
} from '../../domain/repositories/education.repository';
import { UpdateEducationDto } from '../dto/update-education.dto';

@Injectable()
export class UpdateEducationUseCase {
  constructor(
    @Inject(EDUCATION_REPOSITORY)
    private readonly educationRepository: EducationRepository,
  ) {}

  async execute(id: string, dto: UpdateEducationDto): Promise<Education> {
    const education = await this.educationRepository.findById(id);
    if (!education) {
      throw new EntityNotFoundException('Education', id);
    }

    return this.educationRepository.update(id, {
      school: dto.school,
      degree: dto.degree,
      fieldOfStudy: dto.fieldOfStudy,
      description: dto.description,
      startDate: dto.startDate ? new Date(dto.startDate) : undefined,
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
      current: dto.current,
    });
  }
}
