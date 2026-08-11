import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContactMessage } from '../../../domain/entities/contact-message.entity';

export class ContactMessagePresenter {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
  @ApiProperty() email: string;
  @ApiPropertyOptional() subject: string | null;
  @ApiProperty() message: string;
  @ApiProperty() read: boolean;
  @ApiProperty() createdAt: Date;

  static fromDomain(contactMessage: ContactMessage): ContactMessagePresenter {
    const presenter = new ContactMessagePresenter();
    presenter.id = contactMessage.id;
    presenter.name = contactMessage.name;
    presenter.email = contactMessage.email;
    presenter.subject = contactMessage.subject;
    presenter.message = contactMessage.message;
    presenter.read = contactMessage.read;
    presenter.createdAt = contactMessage.createdAt;
    return presenter;
  }

  static fromDomainList(contactMessages: ContactMessage[]): ContactMessagePresenter[] {
    return contactMessages.map((contactMessage) =>
      ContactMessagePresenter.fromDomain(contactMessage),
    );
  }
}
