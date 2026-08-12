import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';
import { Cv } from '../../domain/entities/cv.entity';
import { CV_REPOSITORY, CvRepository } from '../../domain/repositories/cv.repository';
import { CV_FILE_STORAGE, CvFileStorage, UploadedFileData } from '../ports/cv-file-storage';
import { ExtractCvUseCase } from './extract-cv.use-case';

@Injectable()
export class UploadCvUseCase {
  constructor(
    private readonly configService: ConfigService,
    @Inject(CV_REPOSITORY) private readonly cvRepository: CvRepository,
    @Inject(CV_FILE_STORAGE) private readonly fileStorage: CvFileStorage,
    private readonly extractCvUseCase: ExtractCvUseCase,
  ) {}

  async execute(file: UploadedFileData): Promise<Cv> {
    this.assertIsPdf(file);
    this.assertSizeWithinLimit(file.size);

    const stored = await this.fileStorage.save(file);
    try {
      await this.cvRepository.deactivateAll();
      const created = await this.cvRepository.create({
        fileName: stored.fileName,
        filePath: stored.filePath,
        mimeType: stored.mimeType,
        size: stored.size,
      });

      try {
        await this.extractCvUseCase.execute(created.id);
      } catch {
        await this.cvRepository.markFailed(created.id);
      }

      return (await this.cvRepository.findById(created.id)) ?? created;
    } catch (error) {
      await this.fileStorage.remove(stored.filePath);
      throw error;
    }
  }

  private assertIsPdf(file: UploadedFileData): void {
    const magicBytes = file.buffer.subarray(0, 5).toString('latin1');
    const isPdf = file.mimeType === 'application/pdf' && magicBytes === '%PDF-';
    if (!isPdf) {
      throw new DomainException('Seul un fichier PDF est accepté.');
    }
  }

  private assertSizeWithinLimit(size: number): void {
    const maxSize = this.configService.get<number>('cv.maxSize', 5 * 1024 * 1024);
    if (size > maxSize) {
      throw new DomainException(
        `Le fichier dépasse la taille maximale autorisée de ${Math.floor(maxSize / (1024 * 1024))} Mo.`,
      );
    }
  }
}
