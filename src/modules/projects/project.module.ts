import { Module } from '@nestjs/common';
import { ProjectController } from './infrastructure/http/project.controller';
import { CreateProjectUseCase } from './application/use-cases/create-project.use-case';
import { UpdateProjectUseCase } from './application/use-cases/update-project.use-case';
import { DeleteProjectUseCase } from './application/use-cases/delete-project.use-case';
import { GetProjectUseCase } from './application/use-cases/get-project.use-case';
import { ListProjectsUseCase } from './application/use-cases/list-projects.use-case';
import { PROJECT_REPOSITORY } from './domain/repositories/project.repository';
import { PrismaProjectRepository } from './infrastructure/persistence/prisma-project.repository';

@Module({
  controllers: [ProjectController],
  providers: [
    CreateProjectUseCase,
    UpdateProjectUseCase,
    DeleteProjectUseCase,
    GetProjectUseCase,
    ListProjectsUseCase,
    { provide: PROJECT_REPOSITORY, useClass: PrismaProjectRepository },
  ],
})
export class ProjectModule {}
