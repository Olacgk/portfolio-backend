import { Module } from '@nestjs/common';
import { AboutModule } from '../about/about.module';
import { EducationModule } from '../education/education.module';
import { ExperiencesModule } from '../experiences/experiences.module';
import { SkillsModule } from '../skills/skills.module';
import { CvController } from './infrastructure/http/cv.controller';
import { UploadCvUseCase } from './application/use-cases/upload-cv.use-case';
import { GetActiveCvUseCase } from './application/use-cases/get-active-cv.use-case';
import { GetCvUseCase } from './application/use-cases/get-cv.use-case';
import { ListCvsUseCase } from './application/use-cases/list-cvs.use-case';
import { ActivateCvUseCase } from './application/use-cases/activate-cv.use-case';
import { DeleteCvUseCase } from './application/use-cases/delete-cv.use-case';
import { ExtractCvUseCase } from './application/use-cases/extract-cv.use-case';
import { ApplyCvUseCase } from './application/use-cases/apply-cv.use-case';
import { CV_REPOSITORY } from './domain/repositories/cv.repository';
import { PrismaCvRepository } from './infrastructure/persistence/prisma-cv.repository';
import { CV_FILE_STORAGE } from './application/ports/cv-file-storage';
import { LocalCvFileStorage } from './infrastructure/storage/local-cv-file-storage.service';
import { CV_AI_STRUCTURER, CV_TEXT_EXTRACTOR } from './application/ports/cv-extractor';
import { OpenAiCvStructurer } from './infrastructure/services/openai-cv-structurer.service';
import { PdfCvTextExtractor } from './infrastructure/services/pdf-cv-text-extractor.service';

@Module({
  imports: [AboutModule, ExperiencesModule, EducationModule, SkillsModule],
  controllers: [CvController],
  providers: [
    UploadCvUseCase,
    GetActiveCvUseCase,
    GetCvUseCase,
    ListCvsUseCase,
    ActivateCvUseCase,
    DeleteCvUseCase,
    ExtractCvUseCase,
    ApplyCvUseCase,
    { provide: CV_REPOSITORY, useClass: PrismaCvRepository },
    { provide: CV_FILE_STORAGE, useClass: LocalCvFileStorage },
    { provide: CV_TEXT_EXTRACTOR, useClass: PdfCvTextExtractor },
    { provide: CV_AI_STRUCTURER, useClass: OpenAiCvStructurer },
  ],
})
export class CvModule {}
