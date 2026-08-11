import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Project } from '../../domain/entities/project.entity';
import {
  PROJECT_REPOSITORY,
  ProjectRepository,
} from '../../domain/repositories/project.repository';

@Injectable()
export class GetProjectUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async byId(id: string): Promise<Project> {
    const project = await this.projectRepository.findById(id);
    if (!project) {
      throw new EntityNotFoundException('Project', id);
    }
    return project;
  }

  async bySlug(slug: string): Promise<Project> {
    const project = await this.projectRepository.findBySlug(slug);
    if (!project) {
      throw new EntityNotFoundException('Project', slug);
    }
    return project;
  }
}
