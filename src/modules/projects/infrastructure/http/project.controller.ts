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
import { CreateProjectUseCase } from '../../application/use-cases/create-project.use-case';
import { UpdateProjectUseCase } from '../../application/use-cases/update-project.use-case';
import { DeleteProjectUseCase } from '../../application/use-cases/delete-project.use-case';
import { GetProjectUseCase } from '../../application/use-cases/get-project.use-case';
import { ListProjectsUseCase } from '../../application/use-cases/list-projects.use-case';
import { CreateProjectDto } from '../../application/dto/create-project.dto';
import { UpdateProjectDto } from '../../application/dto/update-project.dto';
import { ListProjectsQueryDto } from '../../application/dto/list-projects-query.dto';
import { ProjectPresenter } from './presenters/project.presenter';

@ApiTags('projects')
@Controller('projects')
export class ProjectController {
  constructor(
    private readonly createProjectUseCase: CreateProjectUseCase,
    private readonly updateProjectUseCase: UpdateProjectUseCase,
    private readonly deleteProjectUseCase: DeleteProjectUseCase,
    private readonly getProjectUseCase: GetProjectUseCase,
    private readonly listProjectsUseCase: ListProjectsUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Liste paginée des projets (public)' })
  async list(@Query() query: ListProjectsQueryDto) {
    const result = await this.listProjectsUseCase.execute(query);
    return {
      items: ProjectPresenter.fromDomainList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Détail d’un projet par slug (public)' })
  async getBySlug(@Param('slug') slug: string): Promise<ProjectPresenter> {
    const project = await this.getProjectUseCase.bySlug(slug);
    return ProjectPresenter.fromDomain(project);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d’un projet par id (public)' })
  async getById(@Param('id') id: string): Promise<ProjectPresenter> {
    const project = await this.getProjectUseCase.byId(id);
    return ProjectPresenter.fromDomain(project);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer un projet (admin)' })
  async create(@Body() dto: CreateProjectDto): Promise<ProjectPresenter> {
    const project = await this.createProjectUseCase.execute(dto);
    return ProjectPresenter.fromDomain(project);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour un projet (admin)' })
  async update(@Param('id') id: string, @Body() dto: UpdateProjectDto): Promise<ProjectPresenter> {
    const project = await this.updateProjectUseCase.execute(id, dto);
    return ProjectPresenter.fromDomain(project);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un projet (admin)' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteProjectUseCase.execute(id);
  }
}
