import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { ContactMessage } from '../../domain/entities/contact-message.entity';
import {
  CONTACT_MESSAGE_REPOSITORY,
  ContactMessageRepository,
} from '../../domain/repositories/contact-message.repository';

@Injectable()
export class MarkContactMessageAsReadUseCase {
  constructor(
    @Inject(CONTACT_MESSAGE_REPOSITORY)
    private readonly contactMessageRepository: ContactMessageRepository,
  ) {}

  async execute(id: string): Promise<ContactMessage> {
    const contactMessage = await this.contactMessageRepository.findById(id);
    if (!contactMessage) {
      throw new EntityNotFoundException('ContactMessage', id);
    }
    return this.contactMessageRepository.markAsRead(id);
  }
}
