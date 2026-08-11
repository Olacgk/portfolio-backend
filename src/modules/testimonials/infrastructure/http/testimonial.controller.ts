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
import { CreateTestimonialUseCase } from '../../application/use-cases/create-testimonial.use-case';
import { UpdateTestimonialUseCase } from '../../application/use-cases/update-testimonial.use-case';
import { DeleteTestimonialUseCase } from '../../application/use-cases/delete-testimonial.use-case';
import { GetTestimonialUseCase } from '../../application/use-cases/get-testimonial.use-case';
import { ListTestimonialsUseCase } from '../../application/use-cases/list-testimonials.use-case';
import { CreateTestimonialDto } from '../../application/dto/create-testimonial.dto';
import { UpdateTestimonialDto } from '../../application/dto/update-testimonial.dto';
import { ListTestimonialsQueryDto } from '../../application/dto/list-testimonials-query.dto';
import { TestimonialPresenter } from './presenters/testimonial.presenter';

@ApiTags('testimonials')
@Controller('testimonials')
export class TestimonialController {
  constructor(
    private readonly createTestimonialUseCase: CreateTestimonialUseCase,
    private readonly updateTestimonialUseCase: UpdateTestimonialUseCase,
    private readonly deleteTestimonialUseCase: DeleteTestimonialUseCase,
    private readonly getTestimonialUseCase: GetTestimonialUseCase,
    private readonly listTestimonialsUseCase: ListTestimonialsUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Liste paginée des témoignages approuvés (public)' })
  async list(@Query() query: PaginationQueryDto) {
    const result = await this.listTestimonialsUseCase.listPublic(query);
    return {
      items: TestimonialPresenter.fromDomainList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }

  // Route statique déclarée avant ":id" pour éviter toute collision de routage.
  @Get('all')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Liste paginée de tous les témoignages, filtre approved optionnel (admin)',
  })
  async listAll(@Query() query: ListTestimonialsQueryDto) {
    const result = await this.listTestimonialsUseCase.listAll(query);
    return {
      items: TestimonialPresenter.fromDomainList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d’un témoignage approuvé par id (public)' })
  async getById(@Param('id') id: string): Promise<TestimonialPresenter> {
    const testimonial = await this.getTestimonialUseCase.byId(id);
    return TestimonialPresenter.fromDomain(testimonial);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer un témoignage, non approuvé par défaut (admin)' })
  async create(@Body() dto: CreateTestimonialDto): Promise<TestimonialPresenter> {
    const testimonial = await this.createTestimonialUseCase.execute(dto);
    return TestimonialPresenter.fromDomain(testimonial);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour un témoignage, notamment son approbation (admin)' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateTestimonialDto,
  ): Promise<TestimonialPresenter> {
    const testimonial = await this.updateTestimonialUseCase.execute(id, dto);
    return TestimonialPresenter.fromDomain(testimonial);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un témoignage (admin)' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteTestimonialUseCase.execute(id);
  }
}
