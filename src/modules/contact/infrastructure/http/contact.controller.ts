import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../shared/infrastructure/guards/jwt-auth.guard';
import { SubmitContactMessageUseCase } from '../../application/use-cases/submit-contact-message.use-case';
import { MarkContactMessageAsReadUseCase } from '../../application/use-cases/mark-contact-message-as-read.use-case';
import { DeleteContactMessageUseCase } from '../../application/use-cases/delete-contact-message.use-case';
import { GetContactMessageUseCase } from '../../application/use-cases/get-contact-message.use-case';
import { ListContactMessagesUseCase } from '../../application/use-cases/list-contact-messages.use-case';
import { CreateContactMessageDto } from '../../application/dto/create-contact-message.dto';
import { ListContactMessagesQueryDto } from '../../application/dto/list-contact-messages-query.dto';
import { ContactMessagePresenter } from './presenters/contact-message.presenter';

@ApiTags('contact')
@Controller('contact')
export class ContactController {
  constructor(
    private readonly submitContactMessageUseCase: SubmitContactMessageUseCase,
    private readonly markContactMessageAsReadUseCase: MarkContactMessageAsReadUseCase,
    private readonly deleteContactMessageUseCase: DeleteContactMessageUseCase,
    private readonly getContactMessageUseCase: GetContactMessageUseCase,
    private readonly listContactMessagesUseCase: ListContactMessagesUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Soumettre un message de contact (public)' })
  async submit(@Body() dto: CreateContactMessageDto): Promise<ContactMessagePresenter> {
    const contactMessage = await this.submitContactMessageUseCase.execute(dto);
    return ContactMessagePresenter.fromDomain(contactMessage);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Liste paginée des messages de contact (admin)' })
  async list(@Query() query: ListContactMessagesQueryDto) {
    const result = await this.listContactMessagesUseCase.execute(query);
    return {
      items: ContactMessagePresenter.fromDomainList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Détail d’un message de contact (admin)' })
  async getById(@Param('id') id: string): Promise<ContactMessagePresenter> {
    const contactMessage = await this.getContactMessageUseCase.byId(id);
    return ContactMessagePresenter.fromDomain(contactMessage);
  }

  @Patch(':id/read')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Marquer un message de contact comme lu (admin)' })
  async markAsRead(@Param('id') id: string): Promise<ContactMessagePresenter> {
    const contactMessage = await this.markContactMessageAsReadUseCase.execute(id);
    return ContactMessagePresenter.fromDomain(contactMessage);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un message de contact (admin)' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteContactMessageUseCase.execute(id);
  }
}
