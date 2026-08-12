import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { CvExtractionData } from '../../domain/cv-extraction.types';
import { Cv } from '../../domain/entities/cv.entity';
import { CvRepository, SaveCvProps } from '../../domain/repositories/cv.repository';
import { CvMapper } from './cv.mapper';

@Injectable()
export class PrismaCvRepository implements CvRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(props: SaveCvProps): Promise<Cv> {
    const record = await this.prisma.cv.create({
      data: { ...props, isActive: true, extractionStatus: 'pending' },
    });
    return CvMapper.toDomain(record);
  }

  async findById(id: string): Promise<Cv | null> {
    const record = await this.prisma.cv.findUnique({ where: { id } });
    return record ? CvMapper.toDomain(record) : null;
  }

  async findActive(): Promise<Cv | null> {
    const record = await this.prisma.cv.findFirst({ where: { isActive: true } });
    return record ? CvMapper.toDomain(record) : null;
  }

  async findAll(): Promise<Cv[]> {
    const records = await this.prisma.cv.findMany({ orderBy: { createdAt: 'desc' } });
    return records.map(CvMapper.toDomain);
  }

  async setActive(id: string): Promise<Cv> {
    const record = await this.prisma.$transaction(async (tx) => {
      await tx.cv.updateMany({ where: { isActive: true }, data: { isActive: false } });
      return tx.cv.update({ where: { id }, data: { isActive: true } });
    });
    return CvMapper.toDomain(record);
  }

  async deactivateAll(): Promise<void> {
    await this.prisma.cv.updateMany({ where: { isActive: true }, data: { isActive: false } });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.cv.delete({ where: { id } });
  }

  async saveExtraction(id: string, data: CvExtractionData, status: string): Promise<Cv> {
    const record = await this.prisma.cv.update({
      where: { id },
      data: { extraction: data as object, extractionStatus: status },
    });
    return CvMapper.toDomain(record);
  }

  async markApplied(id: string): Promise<Cv> {
    const record = await this.prisma.cv.update({
      where: { id },
      data: { extractionStatus: 'applied' },
    });
    return CvMapper.toDomain(record);
  }

  async markFailed(id: string): Promise<Cv> {
    const record = await this.prisma.cv.update({
      where: { id },
      data: { extractionStatus: 'failed' },
    });
    return CvMapper.toDomain(record);
  }
}
