import { Inject, Injectable } from '@nestjs/common';
import { About } from '../../domain/entities/about.entity';
import {
  ABOUT_REPOSITORY,
  AboutRepository,
  SaveAboutProps,
} from '../../domain/repositories/about.repository';
import { UpdateAboutDto } from '../dto/update-about.dto';

@Injectable()
export class UpdateAboutUseCase {
  constructor(@Inject(ABOUT_REPOSITORY) private readonly aboutRepository: AboutRepository) {}

  async execute(dto: UpdateAboutDto): Promise<About> {
    const props: SaveAboutProps = {
      name: dto.name ?? null,
      title: dto.title ?? null,
      bio: dto.bio ?? null,
      email: dto.email ?? null,
      phone: dto.phone ?? null,
      location: dto.location ?? null,
      photoUrl: dto.photoUrl ?? null,
      githubUrl: dto.githubUrl ?? null,
      linkedinUrl: dto.linkedinUrl ?? null,
      websiteUrl: dto.websiteUrl ?? null,
    };
    return this.aboutRepository.upsert(props);
  }
}
