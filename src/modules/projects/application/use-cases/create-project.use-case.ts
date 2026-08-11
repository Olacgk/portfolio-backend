import { Inject, Injectable } from '@nestjs/common';
import { EntityConflictException } from '../../../../shared/domain/exceptions/conflict.exception';
import { Project } from '../../domain/entities/project.entity';
import {
  PROJECT_REPOSITORY,
  ProjectRepository,
} from '../../domain/repositories/project.repository';
import { CreateProjectDto } from '../dto/create-project.dto';

@Injectable()
export class CreateProjectUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(dto: CreateProjectDto): Promise<Project> {
    const existing = await this.projectRepository.findBySlug(dto.slug);
    if (existing) {
      throw new EntityConflictException(`Un projet avec le slug "${dto.slug}" existe déjà.`);
    }

    return this.projectRepository.create({
      title: dto.title,
      slug: dto.slug,
      description: dto.description,
      content: dto.content,
      imageUrl: dto.imageUrl,
      repoUrl: dto.repoUrl,
      demoUrl: dto.demoUrl,
      technologies: dto.technologies,
      featured: dto.featured,
      startDate: dto.startDate ? new Date(dto.startDate) : undefined,
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
    });
  }
}
