import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { SKILL_REPOSITORY, SkillRepository } from '../../domain/repositories/skill.repository';

@Injectable()
export class DeleteSkillUseCase {
  constructor(
    @Inject(SKILL_REPOSITORY)
    private readonly skillRepository: SkillRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const skill = await this.skillRepository.findById(id);
    if (!skill) {
      throw new EntityNotFoundException('Skill', id);
    }
    await this.skillRepository.delete(id);
  }
}
