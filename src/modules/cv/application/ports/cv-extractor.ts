import { CvExtractionData } from '../../domain/cv-extraction.types';

export const CV_TEXT_EXTRACTOR = Symbol('CV_TEXT_EXTRACTOR');
export const CV_AI_STRUCTURER = Symbol('CV_AI_STRUCTURER');

export interface CvTextExtractor {
  extractText(buffer: Buffer): Promise<string>;
}

export interface CvAiStructurer {
  structure(text: string): Promise<CvExtractionData>;
}
