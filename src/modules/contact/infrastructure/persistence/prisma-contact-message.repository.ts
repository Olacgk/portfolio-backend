import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { ContactMessage } from '../../domain/entities/contact-message.entity';
import {
  ContactMessageRepository,
  CreateContactMessageProps,
  ListContactMessagesParams,
} from '../../domain/repositories/contact-message.repository';
import { ContactMessageMapper } from './contact-message.mapper';

@Injectable()
export class PrismaContactMessageRepository implements ContactMessageRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(props: CreateContactMessageProps): Promise<ContactMessage> {
    const record = await this.prisma.contactMessage.create({
      data: {
        name: props.name,
        email: props.email,
        subject: props.subject,
        message: props.message,
        read: false,
      },
    });
    return ContactMessageMapper.toDomain(record);
  }

  async markAsRead(id: string): Promise<ContactMessage> {
    const record = await this.prisma.contactMessage.update({
      where: { id },
      data: { read: true },
    });
    return ContactMessageMapper.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.contactMessage.delete({ where: { id } });
  }

  async findById(id: string): Promise<ContactMessage | null> {
    const record = await this.prisma.contactMessage.findUnique({ where: { id } });
    return record ? ContactMessageMapper.toDomain(record) : null;
  }

  async findAll(params: ListContactMessagesParams): Promise<Paginated<ContactMessage>> {
    const where = params.read !== undefined ? { read: params.read } : {};

    const [records, total] = await this.prisma.$transaction([
      this.prisma.contactMessage.findMany({
        where,
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.contactMessage.count({ where }),
    ]);

    return {
      items: records.map(ContactMessageMapper.toDomain),
      total,
      page: params.page,
      limit: params.limit,
    };
  }
}
