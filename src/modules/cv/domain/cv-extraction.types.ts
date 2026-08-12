export interface ExtractedAboutData {
  name?: string | null;
  title?: string | null;
  bio?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  photoUrl?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  websiteUrl?: string | null;
}

export interface ExtractedExperienceData {
  company: string;
  role: string;
  description?: string | null;
  location?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  current?: boolean;
}

export interface ExtractedEducationData {
  school: string;
  degree: string;
  fieldOfStudy?: string | null;
  description?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  current?: boolean;
}

export interface ExtractedSkillData {
  name: string;
  category?: string | null;
  level?: number | null;
}

export interface CvExtractionData {
  about?: ExtractedAboutData | null;
  experiences?: ExtractedExperienceData[];
  education?: ExtractedEducationData[];
  skills?: ExtractedSkillData[];
}

export const EXTRACTION_STATUS = {
  PENDING: 'pending',
  EXTRACTED: 'extracted',
  APPLIED: 'applied',
  FAILED: 'failed',
} as const;

export type ExtractionStatus = (typeof EXTRACTION_STATUS)[keyof typeof EXTRACTION_STATUS];
