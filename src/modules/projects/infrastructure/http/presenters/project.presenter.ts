import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Project } from '../../../domain/entities/project.entity';

export class ProjectPresenter {
  @ApiProperty() id: string;
  @ApiProperty() title: string;
  @ApiProperty() slug: string;
  @ApiProperty() description: string;
  @ApiPropertyOptional() content: string | null;
  @ApiPropertyOptional() imageUrl: string | null;
  @ApiPropertyOptional() repoUrl: string | null;
  @ApiPropertyOptional() demoUrl: string | null;
  @ApiProperty({ type: [String] }) technologies: string[];
  @ApiProperty() featured: boolean;
  @ApiPropertyOptional() startDate: Date | null;
  @ApiPropertyOptional() endDate: Date | null;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;

  static fromDomain(project: Project): ProjectPresenter {
    const presenter = new ProjectPresenter();
    presenter.id = project.id;
    presenter.title = project.title;
    presenter.slug = project.slug;
    presenter.description = project.description;
    presenter.content = project.content;
    presenter.imageUrl = project.imageUrl;
    presenter.repoUrl = project.repoUrl;
    presenter.demoUrl = project.demoUrl;
    presenter.technologies = project.technologies;
    presenter.featured = project.featured;
    presenter.startDate = project.startDate;
    presenter.endDate = project.endDate;
    presenter.createdAt = project.createdAt;
    presenter.updatedAt = project.updatedAt;
    return presenter;
  }

  static fromDomainList(projects: Project[]): ProjectPresenter[] {
    return projects.map((project) => ProjectPresenter.fromDomain(project));
  }
}
