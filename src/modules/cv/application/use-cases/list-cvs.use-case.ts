import { Inject, Injectable } from '@nestjs/common';
import { Cv } from '../../domain/entities/cv.entity';
import { CV_REPOSITORY, CvRepository } from '../../domain/repositories/cv.repository';

@Injectable()
export class ListCvsUseCase {
  constructor(@Inject(CV_REPOSITORY) private readonly cvRepository: CvRepository) {}

  async execute(): Promise<Cv[]> {
    return this.cvRepository.findAll();
  }
}
