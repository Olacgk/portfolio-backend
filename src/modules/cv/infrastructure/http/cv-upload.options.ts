import { BadRequestException } from '@nestjs/common';
import { Request } from 'express';
import { FileFilterCallback, memoryStorage } from 'multer';

const PDF_MIME_TYPE = 'application/pdf';
const HARD_LIMIT_BYTES = 10 * 1024 * 1024;

export const cvUploadOptions = {
  storage: memoryStorage(),
  limits: { fileSize: HARD_LIMIT_BYTES, files: 1 },
  fileFilter: (_req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
    const isPdf = file.mimetype === PDF_MIME_TYPE && /\.pdf$/i.test(file.originalname);
    if (!isPdf) {
      return cb(new BadRequestException('Seul un fichier PDF est accepté.'));
    }
    cb(null, true);
  },
};
