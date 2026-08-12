import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { Cv } from '../../domain/entities/cv.entity';
import { CV_REPOSITORY, CvRepository } from '../../domain/repositories/cv.repository';

@Injectable()
export class ActivateCvUseCase {
  constructor(@Inject(CV_REPOSITORY) private readonly cvRepository: CvRepository) {}

  async execute(id: string): Promise<Cv> {
    const cv = await this.cvRepository.findById(id);
    if (!cv) {
      throw new EntityNotFoundException('CV', id);
    }
    return this.cvRepository.setActive(id);
  }
}
