import { Experience as PrismaExperience } from '@prisma/client';
import { Experience } from '../../domain/entities/experience.entity';

export class ExperienceMapper {
  static toDomain(record: PrismaExperience): Experience {
    return Experience.fromPersistence({
      id: record.id,
      company: record.company,
      role: record.role,
      description: record.description,
      location: record.location,
      startDate: record.startDate,
      endDate: record.endDate,
      current: record.current,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }
}
