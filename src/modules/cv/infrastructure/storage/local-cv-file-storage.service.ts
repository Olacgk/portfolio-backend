import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import { join } from 'path';
import {
  CvFileStorage,
  StoredFile,
  UploadedFileData,
} from '../../application/ports/cv-file-storage';

@Injectable()
export class LocalCvFileStorage implements CvFileStorage {
  constructor(private readonly configService: ConfigService) {}

  private get uploadDir(): string {
    return this.configService.get<string>('cv.uploadDir', './uploads/cv');
  }

  async save(file: UploadedFileData): Promise<StoredFile> {
    const dir = this.uploadDir;
    await fs.mkdir(dir, { recursive: true });
    const filePath = `cv-${randomUUID()}.pdf`;
    await fs.writeFile(join(dir, filePath), file.buffer);
    return {
      fileName: file.originalName,
      filePath,
      mimeType: file.mimeType,
      size: file.size,
    };
  }

  async remove(filePath: string): Promise<void> {
    try {
      await fs.unlink(join(this.uploadDir, filePath));
    } catch {
      // Le fichier n'existe pas forcément sur disque : on ignore.
    }
  }

  getAbsolutePath(filePath: string): string {
    return join(this.uploadDir, filePath);
  }
}
