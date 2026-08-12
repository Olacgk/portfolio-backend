import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Cv } from '../../domain/entities/cv.entity';
import { CV_REPOSITORY, CvRepository } from '../../domain/repositories/cv.repository';

@Injectable()
export class GetActiveCvUseCase {
  constructor(@Inject(CV_REPOSITORY) private readonly cvRepository: CvRepository) {}

  async execute(): Promise<Cv> {
    const cv = await this.cvRepository.findActive();
    if (!cv) {
      throw new EntityNotFoundException('CV', 'actif');
    }
    return cv;
  }
}
