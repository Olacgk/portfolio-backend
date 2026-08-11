import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Education } from '../../../domain/entities/education.entity';

export class EducationPresenter {
  @ApiProperty() id: string;
  @ApiProperty() school: string;
  @ApiProperty() degree: string;
  @ApiPropertyOptional() fieldOfStudy: string | null;
  @ApiPropertyOptional() description: string | null;
  @ApiProperty() startDate: Date;
  @ApiPropertyOptional() endDate: Date | null;
  @ApiProperty() current: boolean;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;

  static fromDomain(education: Education): EducationPresenter {
    const presenter = new EducationPresenter();
    presenter.id = education.id;
    presenter.school = education.school;
    presenter.degree = education.degree;
    presenter.fieldOfStudy = education.fieldOfStudy;
    presenter.description = education.description;
    presenter.startDate = education.startDate;
    presenter.endDate = education.endDate;
    presenter.current = education.current;
    presenter.createdAt = education.createdAt;
    presenter.updatedAt = education.updatedAt;
    return presenter;
  }

  static fromDomainList(educations: Education[]): EducationPresenter[] {
    return educations.map((education) => EducationPresenter.fromDomain(education));
  }
}
