import { ContactMessage as PrismaContactMessage } from '@prisma/client';
import { ContactMessage } from '../../domain/entities/contact-message.entity';

export class ContactMessageMapper {
  static toDomain(record: PrismaContactMessage): ContactMessage {
    return ContactMessage.fromPersistence({
      id: record.id,
      name: record.name,
      email: record.email,
      subject: record.subject,
      message: record.message,
      read: record.read,
      createdAt: record.createdAt,
    });
  }
}
