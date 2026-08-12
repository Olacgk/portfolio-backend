import { About as PrismaAbout } from '@prisma/client';
import { About } from '../../domain/entities/about.entity';

export class AboutMapper {
  static toDomain(record: PrismaAbout): About {
    return About.fromPersistence({
      id: record.id,
      name: record.name,
      title: record.title,
      bio: record.bio,
      email: record.email,
      phone: record.phone,
      location: record.location,
      photoUrl: record.photoUrl,
      githubUrl: record.githubUrl,
      linkedinUrl: record.linkedinUrl,
      websiteUrl: record.websiteUrl,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }
}
