import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Skill } from '../../domain/entities/skill.entity';
import { SKILL_REPOSITORY, SkillRepository } from '../../domain/repositories/skill.repository';

@Injectable()
export class GetSkillUseCase {
  constructor(
    @Inject(SKILL_REPOSITORY)
    private readonly skillRepository: SkillRepository,
  ) {}

  async byId(id: string): Promise<Skill> {
    const skill = await this.skillRepository.findById(id);
    if (!skill) {
      throw new EntityNotFoundException('Skill', id);
    }
    return skill;
  }
}
