import { CvExtractionData } from '../cv-extraction.types';
import { Cv } from '../entities/cv.entity';

export const CV_REPOSITORY = Symbol('CV_REPOSITORY');

export interface SaveCvProps {
  fileName: string;
  filePath: string;
  mimeType: string;
  size: number;
}

export interface CvRepository {
  create(props: SaveCvProps): Promise<Cv>;
  findById(id: string): Promise<Cv | null>;
  findActive(): Promise<Cv | null>;
  findAll(): Promise<Cv[]>;
  setActive(id: string): Promise<Cv>;
  deactivateAll(): Promise<void>;
  delete(id: string): Promise<void>;
  saveExtraction(id: string, data: CvExtractionData, status: string): Promise<Cv>;
  markApplied(id: string): Promise<Cv>;
  markFailed(id: string): Promise<Cv>;
}
