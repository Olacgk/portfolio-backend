import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { Experience } from '../../domain/entities/experience.entity';
import {
  CreateExperienceProps,
  ExperienceRepository,
  UpdateExperienceProps,
} from '../../domain/repositories/experience.repository';
import { ExperienceMapper } from './experience.mapper';

@Injectable()
export class PrismaExperienceRepository implements ExperienceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(props: CreateExperienceProps): Promise<Experience> {
    const record = await this.prisma.experience.create({
      data: {
        company: props.company,
        role: props.role,
        description: props.description,
        location: props.location,
        startDate: props.startDate,
        endDate: props.endDate,
        current: props.current ?? false,
      },
    });
    return ExperienceMapper.toDomain(record);
  }

  async update(id: string, props: UpdateExperienceProps): Promise<Experience> {
    const record = await this.prisma.experience.update({
      where: { id },
      data: {
        company: props.company,
        role: props.role,
        description: props.description,
        location: props.location,
        startDate: props.startDate,
        endDate: props.endDate,
        current: props.current,
      },
    });
    return ExperienceMapper.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.experience.delete({ where: { id } });
  }

  async findById(id: string): Promise<Experience | null> {
    const record = await this.prisma.experience.findUnique({ where: { id } });
    return record ? ExperienceMapper.toDomain(record) : null;
  }

  async findByCompanyAndRole(company: string, role: string): Promise<Experience | null> {
    const record = await this.prisma.experience.findFirst({ where: { company, role } });
    return record ? ExperienceMapper.toDomain(record) : null;
  }

  async findAll(params: PaginationParams): Promise<Paginated<Experience>> {
    const [records, total] = await this.prisma.$transaction([
      this.prisma.experience.findMany({
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        orderBy: { startDate: 'desc' },
      }),
      this.prisma.experience.count(),
    ]);

    return {
      items: records.map(ExperienceMapper.toDomain),
      total,
      page: params.page,
      limit: params.limit,
    };
  }
}
