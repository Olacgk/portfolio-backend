import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { CV_REPOSITORY, CvRepository } from '../../domain/repositories/cv.repository';
import { CV_FILE_STORAGE, CvFileStorage } from '../ports/cv-file-storage';

@Injectable()
export class DeleteCvUseCase {
  constructor(
    @Inject(CV_REPOSITORY) private readonly cvRepository: CvRepository,
    @Inject(CV_FILE_STORAGE) private readonly fileStorage: CvFileStorage,
  ) {}

  async execute(id: string): Promise<void> {
    const cv = await this.cvRepository.findById(id);
    if (!cv) {
      throw new EntityNotFoundException('CV', id);
    }
    await this.cvRepository.delete(id);
    await this.fileStorage.remove(cv.filePath);
  }
}
