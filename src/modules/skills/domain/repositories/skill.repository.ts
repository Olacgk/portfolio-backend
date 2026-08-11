import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { Skill } from '../entities/skill.entity';

export const SKILL_REPOSITORY = Symbol('SKILL_REPOSITORY');

export interface CreateSkillProps {
  name: string;
  category: string;
  level?: number;
  iconUrl?: string;
}

export type UpdateSkillProps = Partial<CreateSkillProps>;

export interface ListSkillsParams extends PaginationParams {
  category?: string;
}

export interface SkillRepository {
  create(props: CreateSkillProps): Promise<Skill>;
  update(id: string, props: UpdateSkillProps): Promise<Skill>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Skill | null>;
  findByName(name: string): Promise<Skill | null>;
  findAll(params: ListSkillsParams): Promise<Paginated<Skill>>;
}
