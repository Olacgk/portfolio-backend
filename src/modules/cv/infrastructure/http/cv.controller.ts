import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Patch,
  Post,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { existsSync, createReadStream } from 'fs';
import { JwtAuthGuard } from '../../../../shared/infrastructure/guards/jwt-auth.guard';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { ActivateCvUseCase } from '../../application/use-cases/activate-cv.use-case';
import { ApplyCvUseCase, ApplyCvResult } from '../../application/use-cases/apply-cv.use-case';
import { DeleteCvUseCase } from '../../application/use-cases/delete-cv.use-case';
import { ExtractCvUseCase } from '../../application/use-cases/extract-cv.use-case';
import { GetActiveCvUseCase } from '../../application/use-cases/get-active-cv.use-case';
import { GetCvUseCase } from '../../application/use-cases/get-cv.use-case';
import { ListCvsUseCase } from '../../application/use-cases/list-cvs.use-case';
import { UploadCvUseCase } from '../../application/use-cases/upload-cv.use-case';
import { CV_FILE_STORAGE, CvFileStorage } from '../../application/ports/cv-file-storage';
import { cvUploadOptions } from './cv-upload.options';
import { CvPresenter } from './presenters/cv.presenter';

@ApiTags('cv')
@Controller('cv')
export class CvController {
  constructor(
    private readonly uploadCvUseCase: UploadCvUseCase,
    private readonly getActiveCvUseCase: GetActiveCvUseCase,
    private readonly listCvsUseCase: ListCvsUseCase,
    private readonly activateCvUseCase: ActivateCvUseCase,
    private readonly deleteCvUseCase: DeleteCvUseCase,
    private readonly extractCvUseCase: ExtractCvUseCase,
    private readonly applyCvUseCase: ApplyCvUseCase,
    private readonly getCvUseCase: GetCvUseCase,
    @Inject(CV_FILE_STORAGE) private readonly fileStorage: CvFileStorage,
  ) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @ApiOperation({
    summary: "Téléverser le CV (PDF uniquement, admin) et lancer l'extraction IA",
  })
  @UseInterceptors(FileInterceptor('file', cvUploadOptions))
  async upload(@UploadedFile() file: Express.Multer.File): Promise<CvPresenter> {
    if (!file) {
      throw new BadRequestException('Le champ "file" (fichier PDF) est requis.');
    }
    const cv = await this.uploadCvUseCase.execute({
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      buffer: file.buffer,
    });
    return CvPresenter.fromDomain(cv, true);
  }

  @Get()
  @ApiOperation({ summary: 'Détail du CV actif (public)' })
  async getActive(): Promise<CvPresenter> {
    const cv = await this.getActiveCvUseCase.execute();
    return CvPresenter.fromDomain(cv);
  }

  @Get('download')
  @ApiOperation({ summary: 'Télécharger le CV actif (public)' })
  async download(): Promise<StreamableFile> {
    const cv = await this.getActiveCvUseCase.execute();
    const absolutePath = this.fileStorage.getAbsolutePath(cv.filePath);
    if (!existsSync(absolutePath)) {
      throw new EntityNotFoundException('CV', cv.id);
    }
    return new StreamableFile(createReadStream(absolutePath), {
      type: cv.mimeType,
      disposition: `attachment; filename="${cv.fileName}"`,
    });
  }

  @Get('all')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Liste de tous les CV (admin)' })
  async list(): Promise<CvPresenter[]> {
    const cvs = await this.listCvsUseCase.execute();
    return CvPresenter.fromDomainList(cvs, true);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Détail d’un CV avec son extraction (admin)' })
  async getById(@Param('id') id: string): Promise<CvPresenter> {
    const cv = await this.getCvUseCase.execute(id);
    return CvPresenter.fromDomain(cv, true);
  }

  @Post(':id/extract')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Lancer / relancer l'extraction IA du CV (admin)" })
  async extract(@Param('id') id: string): Promise<CvPresenter> {
    const cv = await this.extractCvUseCase.execute(id);
    return CvPresenter.fromDomain(cv, true);
  }

  @Post(':id/apply')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Appliquer le CV extrait aux sections about / expériences / formations / compétences (admin)',
  })
  async apply(@Param('id') id: string): Promise<ApplyCvResult> {
    return this.applyCvUseCase.execute(id);
  }

  @Patch(':id/activate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Définir un CV comme actif (admin)' })
  async activate(@Param('id') id: string): Promise<CvPresenter> {
    const cv = await this.activateCvUseCase.execute(id);
    return CvPresenter.fromDomain(cv);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un CV (admin)' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteCvUseCase.execute(id);
  }
}
