import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { ContactMessage } from '../entities/contact-message.entity';

export const CONTACT_MESSAGE_REPOSITORY = Symbol('CONTACT_MESSAGE_REPOSITORY');

export interface CreateContactMessageProps {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ListContactMessagesParams extends PaginationParams {
  read?: boolean;
}

export interface ContactMessageRepository {
  create(props: CreateContactMessageProps): Promise<ContactMessage>;
  markAsRead(id: string): Promise<ContactMessage>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<ContactMessage | null>;
  findAll(params: ListContactMessagesParams): Promise<Paginated<ContactMessage>>;
}
