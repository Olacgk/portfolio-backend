import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { Experience } from '../entities/experience.entity';

export const EXPERIENCE_REPOSITORY = Symbol('EXPERIENCE_REPOSITORY');

export interface CreateExperienceProps {
  company: string;
  role: string;
  description?: string;
  location?: string;
  startDate: Date;
  endDate?: Date;
  current?: boolean;
}

export type UpdateExperienceProps = Partial<CreateExperienceProps>;

export interface ExperienceRepository {
  create(props: CreateExperienceProps): Promise<Experience>;
  update(id: string, props: UpdateExperienceProps): Promise<Experience>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Experience | null>;
  findByCompanyAndRole(company: string, role: string): Promise<Experience | null>;
  findAll(params: PaginationParams): Promise<Paginated<Experience>>;
}
