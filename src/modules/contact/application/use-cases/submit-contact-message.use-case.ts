import { Inject, Injectable } from '@nestjs/common';
import { ContactMessage } from '../../domain/entities/contact-message.entity';
import {
  CONTACT_MESSAGE_REPOSITORY,
  ContactMessageRepository,
} from '../../domain/repositories/contact-message.repository';
import { CreateContactMessageDto } from '../dto/create-contact-message.dto';

@Injectable()
export class SubmitContactMessageUseCase {
  constructor(
    @Inject(CONTACT_MESSAGE_REPOSITORY)
    private readonly contactMessageRepository: ContactMessageRepository,
  ) {}

  async execute(dto: CreateContactMessageDto): Promise<ContactMessage> {
    return this.contactMessageRepository.create({
      name: dto.name,
      email: dto.email,
      subject: dto.subject,
      message: dto.message,
    });
  }
}
