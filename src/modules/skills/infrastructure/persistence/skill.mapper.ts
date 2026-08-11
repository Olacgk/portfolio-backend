import { Skill as PrismaSkill } from '@prisma/client';
import { Skill } from '../../domain/entities/skill.entity';

export class SkillMapper {
  static toDomain(record: PrismaSkill): Skill {
    return Skill.fromPersistence({
      id: record.id,
      name: record.name,
      category: record.category,
      level: record.level,
      iconUrl: record.iconUrl,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }
}
