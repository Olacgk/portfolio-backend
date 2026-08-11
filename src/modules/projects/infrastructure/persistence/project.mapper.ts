import { Project as PrismaProject } from '@prisma/client';
import { Project } from '../../domain/entities/project.entity';

export class ProjectMapper {
  static toDomain(record: PrismaProject): Project {
    return Project.fromPersistence({
      id: record.id,
      title: record.title,
      slug: record.slug,
      description: record.description,
      content: record.content,
      imageUrl: record.imageUrl,
      repoUrl: record.repoUrl,
      demoUrl: record.demoUrl,
      technologies: record.technologies,
      featured: record.featured,
      startDate: record.startDate,
      endDate: record.endDate,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }
}
