import { CvExtractionData } from '../cv-extraction.types';

export interface CvProps {
  id: string;
  fileName: string;
  filePath: string;
  mimeType: string;
  size: number;
  isActive: boolean;
  extractionStatus: string;
  extraction: CvExtractionData | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Cv {
  constructor(private readonly props: CvProps) {}

  get id(): string {
    return this.props.id;
  }

  get fileName(): string {
    return this.props.fileName;
  }

  get filePath(): string {
    return this.props.filePath;
  }

  get mimeType(): string {
    return this.props.mimeType;
  }

  get size(): number {
    return this.props.size;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get extractionStatus(): string {
    return this.props.extractionStatus;
  }

  get extraction(): CvExtractionData | null {
    return this.props.extraction;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  static fromPersistence(props: CvProps): Cv {
    return new Cv(props);
  }
}
