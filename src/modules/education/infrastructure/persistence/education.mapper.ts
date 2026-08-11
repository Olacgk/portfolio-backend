import { Education as PrismaEducation } from '@prisma/client';
import { Education } from '../../domain/entities/education.entity';

export class EducationMapper {
  static toDomain(record: PrismaEducation): Education {
    return Education.fromPersistence({
      id: record.id,
      school: record.school,
      degree: record.degree,
      fieldOfStudy: record.fieldOfStudy,
      description: record.description,
      startDate: record.startDate,
      endDate: record.endDate,
      current: record.current,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }
}
