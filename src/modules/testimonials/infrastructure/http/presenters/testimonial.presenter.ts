import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Testimonial } from '../../../domain/entities/testimonial.entity';

export class TestimonialPresenter {
  @ApiProperty() id: string;
  @ApiProperty() authorName: string;
  @ApiPropertyOptional() authorRole: string | null;
  @ApiPropertyOptional() company: string | null;
  @ApiProperty() content: string;
  @ApiPropertyOptional() avatarUrl: string | null;
  @ApiProperty() approved: boolean;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;

  static fromDomain(testimonial: Testimonial): TestimonialPresenter {
    const presenter = new TestimonialPresenter();
    presenter.id = testimonial.id;
    presenter.authorName = testimonial.authorName;
    presenter.authorRole = testimonial.authorRole;
    presenter.company = testimonial.company;
    presenter.content = testimonial.content;
    presenter.avatarUrl = testimonial.avatarUrl;
    presenter.approved = testimonial.approved;
    presenter.createdAt = testimonial.createdAt;
    presenter.updatedAt = testimonial.updatedAt;
    return presenter;
  }

  static fromDomainList(testimonials: Testimonial[]): TestimonialPresenter[] {
    return testimonials.map((testimonial) => TestimonialPresenter.fromDomain(testimonial));
  }
}
