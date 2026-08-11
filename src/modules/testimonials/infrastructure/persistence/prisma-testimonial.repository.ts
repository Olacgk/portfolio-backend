import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { Testimonial } from '../../domain/entities/testimonial.entity';
import {
  CreateTestimonialProps,
  ListTestimonialsParams,
  TestimonialRepository,
  UpdateTestimonialProps,
} from '../../domain/repositories/testimonial.repository';
import { TestimonialMapper } from './testimonial.mapper';

@Injectable()
export class PrismaTestimonialRepository implements TestimonialRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(props: CreateTestimonialProps): Promise<Testimonial> {
    const record = await this.prisma.testimonial.create({
      data: {
        authorName: props.authorName,
        authorRole: props.authorRole,
        company: props.company,
        content: props.content,
        avatarUrl: props.avatarUrl,
        // Un témoignage créé par l'admin doit être approuvé explicitement ensuite.
        approved: false,
      },
    });
    return TestimonialMapper.toDomain(record);
  }

  async update(id: string, props: UpdateTestimonialProps): Promise<Testimonial> {
    const record = await this.prisma.testimonial.update({
      where: { id },
      data: {
        authorName: props.authorName,
        authorRole: props.authorRole,
        company: props.company,
        content: props.content,
        avatarUrl: props.avatarUrl,
        approved: props.approved,
      },
    });
    return TestimonialMapper.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.testimonial.delete({ where: { id } });
  }

  async findById(id: string): Promise<Testimonial | null> {
    const record = await this.prisma.testimonial.findUnique({ where: { id } });
    return record ? TestimonialMapper.toDomain(record) : null;
  }

  async findAll(params: ListTestimonialsParams): Promise<Paginated<Testimonial>> {
    const where = params.approved !== undefined ? { approved: params.approved } : {};

    const [records, total] = await this.prisma.$transaction([
      this.prisma.testimonial.findMany({
        where,
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.testimonial.count({ where }),
    ]);

    return {
      items: records.map(TestimonialMapper.toDomain),
      total,
      page: params.page,
      limit: params.limit,
    };
  }
}
