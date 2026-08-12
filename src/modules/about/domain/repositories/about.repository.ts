import { About } from '../entities/about.entity';

export const ABOUT_REPOSITORY = Symbol('ABOUT_REPOSITORY');

export interface SaveAboutProps {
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

export interface AboutRepository {
  get(): Promise<About | null>;
  upsert(props: SaveAboutProps): Promise<About>;
}
