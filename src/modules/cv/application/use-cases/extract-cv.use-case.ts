import { Inject, Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Cv } from '../../domain/entities/cv.entity';
import { CV_REPOSITORY, CvRepository } from '../../domain/repositories/cv.repository';
import { CV_FILE_STORAGE, CvFileStorage } from '../ports/cv-file-storage';
import {
  CV_AI_STRUCTURER,
  CV_TEXT_EXTRACTOR,
  CvAiStructurer,
  CvTextExtractor,
} from '../ports/cv-extractor';

@Injectable()
export class ExtractCvUseCase {
  constructor(
    @Inject(CV_REPOSITORY) private readonly cvRepository: CvRepository,
    @Inject(CV_FILE_STORAGE) private readonly fileStorage: CvFileStorage,
    @Inject(CV_TEXT_EXTRACTOR) private readonly textExtractor: CvTextExtractor,
    @Inject(CV_AI_STRUCTURER) private readonly aiStructurer: CvAiStructurer,
  ) {}

  async execute(id: string): Promise<Cv> {
    const cv = await this.cvRepository.findById(id);
    if (!cv) {
      throw new EntityNotFoundException('CV', id);
    }

    const buffer = await fs.readFile(this.fileStorage.getAbsolutePath(cv.filePath));
    const text = await this.textExtractor.extractText(buffer);
    const data = await this.aiStructurer.structure(text);

    return this.cvRepository.saveExtraction(id, data, 'extracted');
  }
}
