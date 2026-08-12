import { Inject, Injectable } from '@nestjs/common';
import { About } from '../../domain/entities/about.entity';
import { ABOUT_REPOSITORY, AboutRepository } from '../../domain/repositories/about.repository';

@Injectable()
export class GetAboutUseCase {
  constructor(@Inject(ABOUT_REPOSITORY) private readonly aboutRepository: AboutRepository) {}

  async execute(): Promise<About | null> {
    return this.aboutRepository.get();
  }
}
