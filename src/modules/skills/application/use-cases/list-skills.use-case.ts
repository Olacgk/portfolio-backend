import { Inject, Injectable } from '@nestjs/common';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { Skill } from '../../domain/entities/skill.entity';
import { SKILL_REPOSITORY, SkillRepository } from '../../domain/repositories/skill.repository';
import { ListSkillsQueryDto } from '../dto/list-skills-query.dto';

@Injectable()
export class ListSkillsUseCase {
  constructor(
    @Inject(SKILL_REPOSITORY)
    private readonly skillRepository: SkillRepository,
  ) {}

  execute(query: ListSkillsQueryDto): Promise<Paginated<Skill>> {
    return this.skillRepository.findAll({
      page: query.page,
      limit: query.limit,
      category: query.category,
    });
  }
}
