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
import { PaginationQueryDto } from '../../../../shared/application/dto/pagination-query.dto';
import { CreateExperienceUseCase } from '../../application/use-cases/create-experience.use-case';
import { UpdateExperienceUseCase } from '../../application/use-cases/update-experience.use-case';
import { DeleteExperienceUseCase } from '../../application/use-cases/delete-experience.use-case';
import { GetExperienceUseCase } from '../../application/use-cases/get-experience.use-case';
import { ListExperiencesUseCase } from '../../application/use-cases/list-experiences.use-case';
import { CreateExperienceDto } from '../../application/dto/create-experience.dto';
import { UpdateExperienceDto } from '../../application/dto/update-experience.dto';
import { ExperiencePresenter } from './presenters/experience.presenter';

@ApiTags('experiences')
@Controller('experiences')
export class ExperienceController {
  constructor(
    private readonly createExperienceUseCase: CreateExperienceUseCase,
    private readonly updateExperienceUseCase: UpdateExperienceUseCase,
    private readonly deleteExperienceUseCase: DeleteExperienceUseCase,
    private readonly getExperienceUseCase: GetExperienceUseCase,
    private readonly listExperiencesUseCase: ListExperiencesUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Liste paginée des expériences (public)' })
  async list(@Query() query: PaginationQueryDto) {
    const result = await this.listExperiencesUseCase.execute(query);
    return {
      items: ExperiencePresenter.fromDomainList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d’une expérience par id (public)' })
  async getById(@Param('id') id: string): Promise<ExperiencePresenter> {
    const experience = await this.getExperienceUseCase.byId(id);
    return ExperiencePresenter.fromDomain(experience);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer une expérience (admin)' })
  async create(@Body() dto: CreateExperienceDto): Promise<ExperiencePresenter> {
    const experience = await this.createExperienceUseCase.execute(dto);
    return ExperiencePresenter.fromDomain(experience);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour une expérience (admin)' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateExperienceDto,
  ): Promise<ExperiencePresenter> {
    const experience = await this.updateExperienceUseCase.execute(id, dto);
    return ExperiencePresenter.fromDomain(experience);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une expérience (admin)' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteExperienceUseCase.execute(id);
  }
}
