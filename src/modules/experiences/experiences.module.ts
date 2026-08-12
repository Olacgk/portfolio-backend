import { Module } from '@nestjs/common';
import { ExperienceController } from './infrastructure/http/experience.controller';
import { CreateExperienceUseCase } from './application/use-cases/create-experience.use-case';
import { UpdateExperienceUseCase } from './application/use-cases/update-experience.use-case';
import { DeleteExperienceUseCase } from './application/use-cases/delete-experience.use-case';
import { GetExperienceUseCase } from './application/use-cases/get-experience.use-case';
import { ListExperiencesUseCase } from './application/use-cases/list-experiences.use-case';
import { EXPERIENCE_REPOSITORY } from './domain/repositories/experience.repository';
import { PrismaExperienceRepository } from './infrastructure/persistence/prisma-experience.repository';

@Module({
  controllers: [ExperienceController],
  providers: [
    CreateExperienceUseCase,
    UpdateExperienceUseCase,
    DeleteExperienceUseCase,
    GetExperienceUseCase,
    ListExperiencesUseCase,
    { provide: EXPERIENCE_REPOSITORY, useClass: PrismaExperienceRepository },
  ],
  exports: [EXPERIENCE_REPOSITORY],
})
export class ExperiencesModule {}
