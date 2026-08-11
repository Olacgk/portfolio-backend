import { Inject, Injectable } from '@nestjs/common';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { Project } from '../../domain/entities/project.entity';
import {
  PROJECT_REPOSITORY,
  ProjectRepository,
} from '../../domain/repositories/project.repository';
import { ListProjectsQueryDto } from '../dto/list-projects-query.dto';

@Injectable()
export class ListProjectsUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  execute(query: ListProjectsQueryDto): Promise<Paginated<Project>> {
    return this.projectRepository.findAll({
      page: query.page,
      limit: query.limit,
      featured: query.featured,
    });
  }
}
