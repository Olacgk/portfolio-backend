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
import { CreateEducationUseCase } from '../../application/use-cases/create-education.use-case';
import { UpdateEducationUseCase } from '../../application/use-cases/update-education.use-case';
import { DeleteEducationUseCase } from '../../application/use-cases/delete-education.use-case';
import { GetEducationUseCase } from '../../application/use-cases/get-education.use-case';
import { ListEducationUseCase } from '../../application/use-cases/list-education.use-case';
import { CreateEducationDto } from '../../application/dto/create-education.dto';
import { UpdateEducationDto } from '../../application/dto/update-education.dto';
import { EducationPresenter } from './presenters/education.presenter';

@ApiTags('education')
@Controller('education')
export class EducationController {
  constructor(
    private readonly createEducationUseCase: CreateEducationUseCase,
    private readonly updateEducationUseCase: UpdateEducationUseCase,
    private readonly deleteEducationUseCase: DeleteEducationUseCase,
    private readonly getEducationUseCase: GetEducationUseCase,
    private readonly listEducationUseCase: ListEducationUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Liste paginée des formations (public)' })
  async list(@Query() query: PaginationQueryDto) {
    const result = await this.listEducationUseCase.execute(query);
    return {
      items: EducationPresenter.fromDomainList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d’une formation par id (public)' })
  async getById(@Param('id') id: string): Promise<EducationPresenter> {
    const education = await this.getEducationUseCase.byId(id);
    return EducationPresenter.fromDomain(education);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer une formation (admin)' })
  async create(@Body() dto: CreateEducationDto): Promise<EducationPresenter> {
    const education = await this.createEducationUseCase.execute(dto);
    return EducationPresenter.fromDomain(education);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour une formation (admin)' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateEducationDto,
  ): Promise<EducationPresenter> {
    const education = await this.updateEducationUseCase.execute(id, dto);
    return EducationPresenter.fromDomain(education);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une formation (admin)' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteEducationUseCase.execute(id);
  }
}
