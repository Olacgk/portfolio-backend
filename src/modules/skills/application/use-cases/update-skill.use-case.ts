import { Inject, Injectable } from '@nestjs/common';
import { EntityConflictException } from '../../../../shared/domain/exceptions/conflict.exception';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Skill } from '../../domain/entities/skill.entity';
import { SKILL_REPOSITORY, SkillRepository } from '../../domain/repositories/skill.repository';
import { UpdateSkillDto } from '../dto/update-skill.dto';

@Injectable()
export class UpdateSkillUseCase {
  constructor(
    @Inject(SKILL_REPOSITORY)
    private readonly skillRepository: SkillRepository,
  ) {}

  async execute(id: string, dto: UpdateSkillDto): Promise<Skill> {
    const skill = await this.skillRepository.findById(id);
    if (!skill) {
      throw new EntityNotFoundException('Skill', id);
    }

    if (dto.name && dto.name !== skill.name) {
      const existing = await this.skillRepository.findByName(dto.name);
      if (existing) {
        throw new EntityConflictException(`Une compétence avec le nom "${dto.name}" existe déjà.`);
      }
    }

    return this.skillRepository.update(id, {
      name: dto.name,
      category: dto.category,
      level: dto.level,
      iconUrl: dto.iconUrl,
    });
  }
}
