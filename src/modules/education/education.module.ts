import { Module } from '@nestjs/common';
import { EducationController } from './infrastructure/http/education.controller';
import { CreateEducationUseCase } from './application/use-cases/create-education.use-case';
import { UpdateEducationUseCase } from './application/use-cases/update-education.use-case';
import { DeleteEducationUseCase } from './application/use-cases/delete-education.use-case';
import { GetEducationUseCase } from './application/use-cases/get-education.use-case';
import { ListEducationUseCase } from './application/use-cases/list-education.use-case';
import { EDUCATION_REPOSITORY } from './domain/repositories/education.repository';
import { PrismaEducationRepository } from './infrastructure/persistence/prisma-education.repository';

@Module({
  controllers: [EducationController],
  providers: [
    CreateEducationUseCase,
    UpdateEducationUseCase,
    DeleteEducationUseCase,
    GetEducationUseCase,
    ListEducationUseCase,
    { provide: EDUCATION_REPOSITORY, useClass: PrismaEducationRepository },
  ],
  exports: [EDUCATION_REPOSITORY],
})
export class EducationModule {}
