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
import { CreateSkillUseCase } from '../../application/use-cases/create-skill.use-case';
import { UpdateSkillUseCase } from '../../application/use-cases/update-skill.use-case';
import { DeleteSkillUseCase } from '../../application/use-cases/delete-skill.use-case';
import { GetSkillUseCase } from '../../application/use-cases/get-skill.use-case';
import { ListSkillsUseCase } from '../../application/use-cases/list-skills.use-case';
import { CreateSkillDto } from '../../application/dto/create-skill.dto';
import { UpdateSkillDto } from '../../application/dto/update-skill.dto';
import { ListSkillsQueryDto } from '../../application/dto/list-skills-query.dto';
import { SkillPresenter } from './presenters/skill.presenter';

@ApiTags('skills')
@Controller('skills')
export class SkillController {
  constructor(
    private readonly createSkillUseCase: CreateSkillUseCase,
    private readonly updateSkillUseCase: UpdateSkillUseCase,
    private readonly deleteSkillUseCase: DeleteSkillUseCase,
    private readonly getSkillUseCase: GetSkillUseCase,
    private readonly listSkillsUseCase: ListSkillsUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Liste paginée des compétences (public)' })
  async list(@Query() query: ListSkillsQueryDto) {
    const result = await this.listSkillsUseCase.execute(query);
    return {
      items: SkillPresenter.fromDomainList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d’une compétence par id (public)' })
  async getById(@Param('id') id: string): Promise<SkillPresenter> {
    const skill = await this.getSkillUseCase.byId(id);
    return SkillPresenter.fromDomain(skill);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer une compétence (admin)' })
  async create(@Body() dto: CreateSkillDto): Promise<SkillPresenter> {
    const skill = await this.createSkillUseCase.execute(dto);
    return SkillPresenter.fromDomain(skill);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour une compétence (admin)' })
  async update(@Param('id') id: string, @Body() dto: UpdateSkillDto): Promise<SkillPresenter> {
    const skill = await this.updateSkillUseCase.execute(id, dto);
    return SkillPresenter.fromDomain(skill);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une compétence (admin)' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteSkillUseCase.execute(id);
  }
}
