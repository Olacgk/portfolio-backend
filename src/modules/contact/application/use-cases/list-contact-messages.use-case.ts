import { Inject, Injectable } from '@nestjs/common';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { ContactMessage } from '../../domain/entities/contact-message.entity';
import {
  CONTACT_MESSAGE_REPOSITORY,
  ContactMessageRepository,
} from '../../domain/repositories/contact-message.repository';
import { ListContactMessagesQueryDto } from '../dto/list-contact-messages-query.dto';

@Injectable()
export class ListContactMessagesUseCase {
  constructor(
    @Inject(CONTACT_MESSAGE_REPOSITORY)
    private readonly contactMessageRepository: ContactMessageRepository,
  ) {}

  execute(query: ListContactMessagesQueryDto): Promise<Paginated<ContactMessage>> {
    return this.contactMessageRepository.findAll({
      page: query.page,
      limit: query.limit,
      read: query.read,
    });
  }
}
