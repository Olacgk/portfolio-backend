import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { Project } from '../entities/project.entity';

export const PROJECT_REPOSITORY = Symbol('PROJECT_REPOSITORY');

export interface CreateProjectProps {
  title: string;
  slug: string;
  description: string;
  content?: string;
  imageUrl?: string;
  repoUrl?: string;
  demoUrl?: string;
  technologies?: string[];
  featured?: boolean;
  startDate?: Date;
  endDate?: Date;
}

export type UpdateProjectProps = Partial<CreateProjectProps>;

export interface ListProjectsParams extends PaginationParams {
  featured?: boolean;
}

export interface ProjectRepository {
  create(props: CreateProjectProps): Promise<Project>;
  update(id: string, props: UpdateProjectProps): Promise<Project>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Project | null>;
  findBySlug(slug: string): Promise<Project | null>;
  findAll(params: ListProjectsParams): Promise<Paginated<Project>>;
}
