import { Module } from '@nestjs/common';
import { ContactController } from './infrastructure/http/contact.controller';
import { SubmitContactMessageUseCase } from './application/use-cases/submit-contact-message.use-case';
import { MarkContactMessageAsReadUseCase } from './application/use-cases/mark-contact-message-as-read.use-case';
import { DeleteContactMessageUseCase } from './application/use-cases/delete-contact-message.use-case';
import { GetContactMessageUseCase } from './application/use-cases/get-contact-message.use-case';
import { ListContactMessagesUseCase } from './application/use-cases/list-contact-messages.use-case';
import { CONTACT_MESSAGE_REPOSITORY } from './domain/repositories/contact-message.repository';
import { PrismaContactMessageRepository } from './infrastructure/persistence/prisma-contact-message.repository';

@Module({
  controllers: [ContactController],
  providers: [
    SubmitContactMessageUseCase,
    MarkContactMessageAsReadUseCase,
    DeleteContactMessageUseCase,
    GetContactMessageUseCase,
    ListContactMessagesUseCase,
    { provide: CONTACT_MESSAGE_REPOSITORY, useClass: PrismaContactMessageRepository },
  ],
})
export class ContactModule {}
