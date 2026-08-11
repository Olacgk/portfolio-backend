import { Module } from '@nestjs/common';
import { TestimonialController } from './infrastructure/http/testimonial.controller';
import { CreateTestimonialUseCase } from './application/use-cases/create-testimonial.use-case';
import { UpdateTestimonialUseCase } from './application/use-cases/update-testimonial.use-case';
import { DeleteTestimonialUseCase } from './application/use-cases/delete-testimonial.use-case';
import { GetTestimonialUseCase } from './application/use-cases/get-testimonial.use-case';
import { ListTestimonialsUseCase } from './application/use-cases/list-testimonials.use-case';
import { TESTIMONIAL_REPOSITORY } from './domain/repositories/testimonial.repository';
import { PrismaTestimonialRepository } from './infrastructure/persistence/prisma-testimonial.repository';

@Module({
  controllers: [TestimonialController],
  providers: [
    CreateTestimonialUseCase,
    UpdateTestimonialUseCase,
    DeleteTestimonialUseCase,
    GetTestimonialUseCase,
    ListTestimonialsUseCase,
    { provide: TESTIMONIAL_REPOSITORY, useClass: PrismaTestimonialRepository },
  ],
})
export class TestimonialsModule {}
