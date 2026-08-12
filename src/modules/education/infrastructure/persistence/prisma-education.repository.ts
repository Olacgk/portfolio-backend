import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { Education } from '../../domain/entities/education.entity';
import {
  CreateEducationProps,
  EducationRepository,
  UpdateEducationProps,
} from '../../domain/repositories/education.repository';
import { EducationMapper } from './education.mapper';

@Injectable()
export class PrismaEducationRepository implements EducationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(props: CreateEducationProps): Promise<Education> {
    const record = await this.prisma.education.create({
      data: {
        school: props.school,
        degree: props.degree,
        fieldOfStudy: props.fieldOfStudy,
        description: props.description,
        startDate: props.startDate,
        endDate: props.endDate,
        current: props.current ?? false,
      },
    });
    return EducationMapper.toDomain(record);
  }

  async update(id: string, props: UpdateEducationProps): Promise<Education> {
    const record = await this.prisma.education.update({
      where: { id },
      data: {
        school: props.school,
        degree: props.degree,
        fieldOfStudy: props.fieldOfStudy,
        description: props.description,
        startDate: props.startDate,
        endDate: props.endDate,
        current: props.current,
      },
    });
    return EducationMapper.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.education.delete({ where: { id } });
  }

  async findById(id: string): Promise<Education | null> {
    const record = await this.prisma.education.findUnique({ where: { id } });
    return record ? EducationMapper.toDomain(record) : null;
  }

  async findBySchoolAndDegree(school: string, degree: string): Promise<Education | null> {
    const record = await this.prisma.education.findFirst({ where: { school, degree } });
    return record ? EducationMapper.toDomain(record) : null;
  }

  async findAll(params: PaginationParams): Promise<Paginated<Education>> {
    const [records, total] = await this.prisma.$transaction([
      this.prisma.education.findMany({
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        orderBy: { startDate: 'desc' },
      }),
      this.prisma.education.count(),
    ]);

    return {
      items: records.map(EducationMapper.toDomain),
      total,
      page: params.page,
      limit: params.limit,
    };
  }
}
