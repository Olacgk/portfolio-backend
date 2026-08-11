import { Inject, Injectable } from '@nestjs/common';
import { EntityConflictException } from '../../../../shared/domain/exceptions/conflict.exception';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Project } from '../../domain/entities/project.entity';
import {
  PROJECT_REPOSITORY,
  ProjectRepository,
} from '../../domain/repositories/project.repository';
import { UpdateProjectDto } from '../dto/update-project.dto';

@Injectable()
export class UpdateProjectUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(id: string, dto: UpdateProjectDto): Promise<Project> {
    const project = await this.projectRepository.findById(id);
    if (!project) {
      throw new EntityNotFoundException('Project', id);
    }

    if (dto.slug && dto.slug !== project.slug) {
      const existing = await this.projectRepository.findBySlug(dto.slug);
      if (existing) {
        throw new EntityConflictException(`Un projet avec le slug "${dto.slug}" existe déjà.`);
      }
    }

    return this.projectRepository.update(id, {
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
