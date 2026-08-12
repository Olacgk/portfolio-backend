import { Inject, Injectable } from '@nestjs/common';
import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import {
  ABOUT_REPOSITORY,
  AboutRepository,
} from '../../../about/domain/repositories/about.repository';
import {
  EDUCATION_REPOSITORY,
  EducationRepository,
} from '../../../education/domain/repositories/education.repository';
import {
  EXPERIENCE_REPOSITORY,
  ExperienceRepository,
} from '../../../experiences/domain/repositories/experience.repository';
import {
  SKILL_REPOSITORY,
  SkillRepository,
} from '../../../skills/domain/repositories/skill.repository';
import { CV_REPOSITORY, CvRepository } from '../../domain/repositories/cv.repository';

export interface ApplyCvResult {
  aboutUpdated: boolean;
  experiencesCreated: number;
  educationCreated: number;
  skillsCreated: number;
}

@Injectable()
export class ApplyCvUseCase {
  constructor(
    @Inject(CV_REPOSITORY) private readonly cvRepository: CvRepository,
    @Inject(ABOUT_REPOSITORY) private readonly aboutRepository: AboutRepository,
    @Inject(EXPERIENCE_REPOSITORY) private readonly experienceRepository: ExperienceRepository,
    @Inject(EDUCATION_REPOSITORY) private readonly educationRepository: EducationRepository,
    @Inject(SKILL_REPOSITORY) private readonly skillRepository: SkillRepository,
  ) {}

  async execute(id: string): Promise<ApplyCvResult> {
    const cv = await this.cvRepository.findById(id);
    if (!cv) {
      throw new EntityNotFoundException('CV', id);
    }
    if (!cv.extraction) {
      throw new DomainException(
        "Ce CV n'a pas encore d'extraction à appliquer. Lancez l'extraction d'abord.",
      );
    }

    const data = cv.extraction;

    let aboutUpdated = false;
    if (data.about) {
      await this.aboutRepository.upsert({
        name: data.about.name ?? null,
        title: data.about.title ?? null,
        bio: data.about.bio ?? null,
        email: data.about.email ?? null,
        phone: data.about.phone ?? null,
        location: data.about.location ?? null,
        photoUrl: data.about.photoUrl ?? null,
        githubUrl: data.about.githubUrl ?? null,
        linkedinUrl: data.about.linkedinUrl ?? null,
        websiteUrl: data.about.websiteUrl ?? null,
      });
      aboutUpdated = true;
    }

    let experiencesCreated = 0;
    for (const experience of data.experiences ?? []) {
      if (!experience.company || !experience.role) continue;
      const startDate = parseDate(experience.startDate);
      if (!startDate) continue;

      const existing = await this.experienceRepository.findByCompanyAndRole(
        experience.company,
        experience.role,
      );
      if (existing) continue;

      await this.experienceRepository.create({
        company: experience.company,
        role: experience.role,
        description: experience.description ?? undefined,
        location: experience.location ?? undefined,
        startDate,
        endDate: experience.current ? undefined : (parseDate(experience.endDate) ?? undefined),
        current: experience.current ?? false,
      });
      experiencesCreated++;
    }

    let educationCreated = 0;
    for (const education of data.education ?? []) {
      if (!education.school || !education.degree) continue;
      const startDate = parseDate(education.startDate);
      if (!startDate) continue;

      const existing = await this.educationRepository.findBySchoolAndDegree(
        education.school,
        education.degree,
      );
      if (existing) continue;

      await this.educationRepository.create({
        school: education.school,
        degree: education.degree,
        fieldOfStudy: education.fieldOfStudy ?? undefined,
        description: education.description ?? undefined,
        startDate,
        endDate: education.current ? undefined : (parseDate(education.endDate) ?? undefined),
        current: education.current ?? false,
      });
      educationCreated++;
    }

    let skillsCreated = 0;
    for (const skill of data.skills ?? []) {
      if (!skill.name) continue;

      const existing = await this.skillRepository.findByName(skill.name);
      if (existing) continue;

      await this.skillRepository.create({
        name: skill.name,
        category: skill.category ?? 'Autre',
        level: skill.level ?? 3,
      });
      skillsCreated++;
    }

    await this.cvRepository.markApplied(id);

    return {
      aboutUpdated,
      experiencesCreated,
      educationCreated,
      skillsCreated,
    };
  }
}

function parseDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})/.exec(value);
  if (match) {
    const year = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    if (month >= 1 && month <= 12) {
      return new Date(Date.UTC(year, month - 1, 1));
    }
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
