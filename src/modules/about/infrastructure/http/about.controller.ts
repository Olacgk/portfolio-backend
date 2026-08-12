import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../shared/infrastructure/guards/jwt-auth.guard';
import { UpdateAboutDto } from '../../application/dto/update-about.dto';
import { GetAboutUseCase } from '../../application/use-cases/get-about.use-case';
import { UpdateAboutUseCase } from '../../application/use-cases/update-about.use-case';
import { AboutPresenter } from './presenters/about.presenter';

@ApiTags('about')
@Controller('about')
export class AboutController {
  constructor(
    private readonly getAboutUseCase: GetAboutUseCase,
    private readonly updateAboutUseCase: UpdateAboutUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: "Profil 'À propos' du portfolio (public)" })
  async get(): Promise<AboutPresenter | null> {
    const about = await this.getAboutUseCase.execute();
    return about ? AboutPresenter.fromDomain(about) : null;
  }

  @Put()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Créer ou mettre à jour le profil 'À propos' (admin)" })
  async update(@Body() dto: UpdateAboutDto): Promise<AboutPresenter> {
    const about = await this.updateAboutUseCase.execute(dto);
    return AboutPresenter.fromDomain(about);
  }
}
