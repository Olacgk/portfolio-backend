import { Module } from '@nestjs/common';
import { SkillController } from './infrastructure/http/skill.controller';
import { CreateSkillUseCase } from './application/use-cases/create-skill.use-case';
import { UpdateSkillUseCase } from './application/use-cases/update-skill.use-case';
import { DeleteSkillUseCase } from './application/use-cases/delete-skill.use-case';
import { GetSkillUseCase } from './application/use-cases/get-skill.use-case';
import { ListSkillsUseCase } from './application/use-cases/list-skills.use-case';
import { SKILL_REPOSITORY } from './domain/repositories/skill.repository';
import { PrismaSkillRepository } from './infrastructure/persistence/prisma-skill.repository';

@Module({
  controllers: [SkillController],
  providers: [
    CreateSkillUseCase,
    UpdateSkillUseCase,
    DeleteSkillUseCase,
    GetSkillUseCase,
    ListSkillsUseCase,
    { provide: SKILL_REPOSITORY, useClass: PrismaSkillRepository },
  ],
  exports: [SKILL_REPOSITORY],
})
export class SkillsModule {}
