import { Module } from '@nestjs/common';
import { AboutController } from './infrastructure/http/about.controller';
import { GetAboutUseCase } from './application/use-cases/get-about.use-case';
import { UpdateAboutUseCase } from './application/use-cases/update-about.use-case';
import { ABOUT_REPOSITORY } from './domain/repositories/about.repository';
import { PrismaAboutRepository } from './infrastructure/persistence/prisma-about.repository';

@Module({
  controllers: [AboutController],
  providers: [
    GetAboutUseCase,
    UpdateAboutUseCase,
    { provide: ABOUT_REPOSITORY, useClass: PrismaAboutRepository },
  ],
  exports: [ABOUT_REPOSITORY],
})
export class AboutModule {}
