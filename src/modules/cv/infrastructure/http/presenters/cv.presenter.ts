import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CvExtractionData } from '../../../domain/cv-extraction.types';
import { Cv } from '../../../domain/entities/cv.entity';

export class CvPresenter {
  @ApiProperty() id: string;
  @ApiProperty() fileName: string;
  @ApiProperty() mimeType: string;
  @ApiProperty() size: number;
  @ApiProperty() isActive: boolean;
  @ApiProperty() extractionStatus: string;
  @ApiPropertyOptional() extraction?: CvExtractionData | null;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;

  static fromDomain(cv: Cv, includeExtraction = false): CvPresenter {
    const presenter = new CvPresenter();
    presenter.id = cv.id;
    presenter.fileName = cv.fileName;
    presenter.mimeType = cv.mimeType;
    presenter.size = cv.size;
    presenter.isActive = cv.isActive;
    presenter.extractionStatus = cv.extractionStatus;
    if (includeExtraction) {
      presenter.extraction = cv.extraction;
    }
    presenter.createdAt = cv.createdAt;
    presenter.updatedAt = cv.updatedAt;
    return presenter;
  }

  static fromDomainList(cvs: Cv[], includeExtraction = false): CvPresenter[] {
    return cvs.map((cv) => CvPresenter.fromDomain(cv, includeExtraction));
  }
}
