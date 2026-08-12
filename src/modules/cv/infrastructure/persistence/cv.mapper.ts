import { Cv as PrismaCv } from '@prisma/client';
import { CvExtractionData } from '../../domain/cv-extraction.types';
import { Cv } from '../../domain/entities/cv.entity';

export class CvMapper {
  static toDomain(record: PrismaCv): Cv {
    return Cv.fromPersistence({
      id: record.id,
      fileName: record.fileName,
      filePath: record.filePath,
      mimeType: record.mimeType,
      size: record.size,
      isActive: record.isActive,
      extractionStatus: record.extractionStatus,
      extraction: record.extraction ? (record.extraction as CvExtractionData) : null,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }
}
