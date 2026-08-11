import { Inject, Injectable } from '@nestjs/common';
import { EntityConflictException } from '../../../../shared/domain/exceptions/conflict.exception';
import { Skill } from '../../domain/entities/skill.entity';
import { SKILL_REPOSITORY, SkillRepository } from '../../domain/repositories/skill.repository';
import { CreateSkillDto } from '../dto/create-skill.dto';

@Injectable()
export class CreateSkillUseCase {
  constructor(
    @Inject(SKILL_REPOSITORY)
    private readonly skillRepository: SkillRepository,
  ) {}

  async execute(dto: CreateSkillDto): Promise<Skill> {
    const existing = await this.skillRepository.findByName(dto.name);
    if (existing) {
      throw new EntityConflictException(`Une compétence avec le nom "${dto.name}" existe déjà.`);
    }

    return this.skillRepository.create({
      name: dto.name,
      category: dto.category,
      level: dto.level,
      iconUrl: dto.iconUrl,
    });
  }
}
