import { Inject, Injectable } from '@nestjs/common';
import { EntityNotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import {
  CONTACT_MESSAGE_REPOSITORY,
  ContactMessageRepository,
} from '../../domain/repositories/contact-message.repository';

@Injectable()
export class DeleteContactMessageUseCase {
  constructor(
    @Inject(CONTACT_MESSAGE_REPOSITORY)
    private readonly contactMessageRepository: ContactMessageRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const contactMessage = await this.contactMessageRepository.findById(id);
    if (!contactMessage) {
      throw new EntityNotFoundException('ContactMessage', id);
    }
    await this.contactMessageRepository.delete(id);
  }
}
