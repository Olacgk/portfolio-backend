import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { About } from '../../../domain/entities/about.entity';

export class AboutPresenter {
  @ApiProperty() id: string;
  @ApiPropertyOptional() name: string | null;
  @ApiPropertyOptional() title: string | null;
  @ApiPropertyOptional() bio: string | null;
  @ApiPropertyOptional() email: string | null;
  @ApiPropertyOptional() phone: string | null;
  @ApiPropertyOptional() location: string | null;
  @ApiPropertyOptional() photoUrl: string | null;
  @ApiPropertyOptional() githubUrl: string | null;
  @ApiPropertyOptional() linkedinUrl: string | null;
  @ApiPropertyOptional() websiteUrl: string | null;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;

  static fromDomain(about: About): AboutPresenter {
    const presenter = new AboutPresenter();
    presenter.id = about.id;
    presenter.name = about.name;
    presenter.title = about.title;
    presenter.bio = about.bio;
    presenter.email = about.email;
    presenter.phone = about.phone;
    presenter.location = about.location;
    presenter.photoUrl = about.photoUrl;
    presenter.githubUrl = about.githubUrl;
    presenter.linkedinUrl = about.linkedinUrl;
    presenter.websiteUrl = about.websiteUrl;
    presenter.createdAt = about.createdAt;
    presenter.updatedAt = about.updatedAt;
    return presenter;
  }
}
