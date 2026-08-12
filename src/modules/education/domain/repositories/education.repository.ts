import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { Education } from '../entities/education.entity';

export const EDUCATION_REPOSITORY = Symbol('EDUCATION_REPOSITORY');

export interface CreateEducationProps {
  school: string;
  degree: string;
  fieldOfStudy?: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  current?: boolean;
}

export type UpdateEducationProps = Partial<CreateEducationProps>;

export interface EducationRepository {
  create(props: CreateEducationProps): Promise<Education>;
  update(id: string, props: UpdateEducationProps): Promise<Education>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Education | null>;
  findBySchoolAndDegree(school: string, degree: string): Promise<Education | null>;
  findAll(params: PaginationParams): Promise<Paginated<Education>>;
}
