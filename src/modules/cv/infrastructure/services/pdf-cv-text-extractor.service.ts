import { Injectable } from '@nestjs/common';
import pdfParse from 'pdf-parse';
import { CvTextExtractor } from '../../application/ports/cv-extractor';

@Injectable()
export class PdfCvTextExtractor implements CvTextExtractor {
  async extractText(buffer: Buffer): Promise<string> {
    try {
      const result = await pdfParse(buffer);
      const text = (result.text ?? '').trim();
      if (text) {
        return text;
      }
    } catch {
      // PDF illisible par pdf-parse : on tente une extraction brute du texte.
    }
    return extractContentStreamText(buffer.toString('latin1')).join('\n');
  }
}

function extractContentStreamText(pdf: string): string[] {
  const lines: string[] = [];
  for (const match of pdf.matchAll(/stream\s*([\s\S]*?)\s*endstream/g)) {
    lines.push(...extractTextOperators(match[1]));
  }
  return lines.filter((line) => line.trim().length > 0);
}

function extractTextOperators(stream: string): string[] {
  const out: string[] = [];
  const arrayRegex = /\[([\s\S]*?)\]\s*TJ/g;
  const stringRegex = /\(((?:\\.|[^\\()])*)\)\s*Tj/g;

  for (const match of stream.matchAll(arrayRegex)) {
    out.push(extractArrayStrings(match[1]));
  }
  for (const match of stream.matchAll(stringRegex)) {
    out.push(unescapePdfString(match[1]));
  }
  return out;
}

function extractArrayStrings(arrayContent: string): string {
  let out = '';
  for (const match of arrayContent.matchAll(/\(((?:\\.|[^\\()])*)\)/g)) {
    out += unescapePdfString(match[1]);
  }
  return out;
}

function unescapePdfString(value: string): string {
  return value.replace(/\\([nrtbf()\\]|[0-7]{1,3})/g, (_full, escape: string) => {
    switch (escape) {
      case 'n':
        return '\n';
      case 'r':
        return '\r';
      case 't':
        return '\t';
      case 'b':
        return '\b';
      case 'f':
        return '\f';
      default:
        if (/^[0-7]{1,3}$/.test(escape)) {
          return String.fromCharCode(parseInt(escape, 8));
        }
        return escape;
    }
  });
}
