export const CV_FILE_STORAGE = Symbol('CV_FILE_STORAGE');

export interface UploadedFileData {
  originalName: string;
  mimeType: string;
  size: number;
  buffer: Buffer;
}

export interface StoredFile {
  fileName: string;
  filePath: string;
  mimeType: string;
  size: number;
}

export interface CvFileStorage {
  save(file: UploadedFileData): Promise<StoredFile>;
  remove(filePath: string): Promise<void>;
  getAbsolutePath(filePath: string): string;
}
