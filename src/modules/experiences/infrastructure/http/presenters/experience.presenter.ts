import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Experience } from '../../../domain/entities/experience.entity';

export class ExperiencePresenter {
  @ApiProperty() id: string;
  @ApiProperty() company: string;
  @ApiProperty() role: string;
  @ApiPropertyOptional() description: string | null;
  @ApiPropertyOptional() location: string | null;
  @ApiProperty() startDate: Date;
  @ApiPropertyOptional() endDate: Date | null;
  @ApiProperty() current: boolean;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;

  static fromDomain(experience: Experience): ExperiencePresenter {
    const presenter = new ExperiencePresenter();
    presenter.id = experience.id;
    presenter.company = experience.company;
    presenter.role = experience.role;
    presenter.description = experience.description;
    presenter.location = experience.location;
    presenter.startDate = experience.startDate;
    presenter.endDate = experience.endDate;
    presenter.current = experience.current;
    presenter.createdAt = experience.createdAt;
    presenter.updatedAt = experience.updatedAt;
    return presenter;
  }

  static fromDomainList(experiences: Experience[]): ExperiencePresenter[] {
    return experiences.map((experience) => ExperiencePresenter.fromDomain(experience));
  }
}
