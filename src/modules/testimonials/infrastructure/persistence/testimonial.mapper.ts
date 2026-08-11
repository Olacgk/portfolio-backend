import { Testimonial as PrismaTestimonial } from '@prisma/client';
import { Testimonial } from '../../domain/entities/testimonial.entity';

export class TestimonialMapper {
  static toDomain(record: PrismaTestimonial): Testimonial {
    return Testimonial.fromPersistence({
      id: record.id,
      authorName: record.authorName,
      authorRole: record.authorRole,
      company: record.company,
      content: record.content,
      avatarUrl: record.avatarUrl,
      approved: record.approved,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }
}
