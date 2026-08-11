import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Skill } from '../../../domain/entities/skill.entity';

export class SkillPresenter {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
  @ApiProperty() category: string;
  @ApiProperty() level: number;
  @ApiPropertyOptional() iconUrl: string | null;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;

  static fromDomain(skill: Skill): SkillPresenter {
    const presenter = new SkillPresenter();
    presenter.id = skill.id;
    presenter.name = skill.name;
    presenter.category = skill.category;
    presenter.level = skill.level;
    presenter.iconUrl = skill.iconUrl;
    presenter.createdAt = skill.createdAt;
    presenter.updatedAt = skill.updatedAt;
    return presenter;
  }

  static fromDomainList(skills: Skill[]): SkillPresenter[] {
    return skills.map((skill) => SkillPresenter.fromDomain(skill));
  }
}
