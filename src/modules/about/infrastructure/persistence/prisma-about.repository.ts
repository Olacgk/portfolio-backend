import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { About } from '../../domain/entities/about.entity';
import { AboutRepository, SaveAboutProps } from '../../domain/repositories/about.repository';
import { AboutMapper } from './about.mapper';

@Injectable()
export class PrismaAboutRepository implements AboutRepository {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<About | null> {
    const record = await this.prisma.about.findFirst({ orderBy: { createdAt: 'asc' } });
    return record ? AboutMapper.toDomain(record) : null;
  }

  async upsert(props: SaveAboutProps): Promise<About> {
    const existing = await this.prisma.about.findFirst({ orderBy: { createdAt: 'asc' } });
    const record = existing
      ? await this.prisma.about.update({ where: { id: existing.id }, data: props })
      : await this.prisma.about.create({ data: props });
    return AboutMapper.toDomain(record);
  }
}
