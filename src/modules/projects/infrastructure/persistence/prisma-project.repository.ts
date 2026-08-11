import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { Project } from '../../domain/entities/project.entity';
import {
  CreateProjectProps,
  ListProjectsParams,
  ProjectRepository,
  UpdateProjectProps,
} from '../../domain/repositories/project.repository';
import { ProjectMapper } from './project.mapper';

@Injectable()
export class PrismaProjectRepository implements ProjectRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(props: CreateProjectProps): Promise<Project> {
    const record = await this.prisma.project.create({
      data: {
        title: props.title,
        slug: props.slug,
        description: props.description,
        content: props.content,
        imageUrl: props.imageUrl,
        repoUrl: props.repoUrl,
        demoUrl: props.demoUrl,
        technologies: props.technologies ?? [],
        featured: props.featured ?? false,
        startDate: props.startDate,
        endDate: props.endDate,
      },
    });
    return ProjectMapper.toDomain(record);
  }

  async update(id: string, props: UpdateProjectProps): Promise<Project> {
    const record = await this.prisma.project.update({
      where: { id },
      data: {
        title: props.title,
        slug: props.slug,
        description: props.description,
        content: props.content,
        imageUrl: props.imageUrl,
        repoUrl: props.repoUrl,
        demoUrl: props.demoUrl,
        technologies: props.technologies,
        featured: props.featured,
        startDate: props.startDate,
        endDate: props.endDate,
      },
    });
    return ProjectMapper.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.project.delete({ where: { id } });
  }

  async findById(id: string): Promise<Project | null> {
    const record = await this.prisma.project.findUnique({ where: { id } });
    return record ? ProjectMapper.toDomain(record) : null;
  }

  async findBySlug(slug: string): Promise<Project | null> {
    const record = await this.prisma.project.findUnique({ where: { slug } });
    return record ? ProjectMapper.toDomain(record) : null;
  }

  async findAll(params: ListProjectsParams): Promise<Paginated<Project>> {
    const where = params.featured !== undefined ? { featured: params.featured } : {};

    const [records, total] = await this.prisma.$transaction([
      this.prisma.project.findMany({
        where,
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.project.count({ where }),
    ]);

    return {
      items: records.map(ProjectMapper.toDomain),
      total,
      page: params.page,
      limit: params.limit,
    };
  }
}
