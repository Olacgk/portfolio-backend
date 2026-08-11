import { Paginated, PaginationParams } from '../../../../shared/domain/repository.interface';
import { Testimonial } from '../entities/testimonial.entity';

export const TESTIMONIAL_REPOSITORY = Symbol('TESTIMONIAL_REPOSITORY');

export interface CreateTestimonialProps {
  authorName: string;
  authorRole?: string;
  company?: string;
  content: string;
  avatarUrl?: string;
}

export type UpdateTestimonialProps = Partial<CreateTestimonialProps> & { approved?: boolean };

export interface ListTestimonialsParams extends PaginationParams {
  approved?: boolean;
}

export interface TestimonialRepository {
  create(props: CreateTestimonialProps): Promise<Testimonial>;
  update(id: string, props: UpdateTestimonialProps): Promise<Testimonial>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Testimonial | null>;
  findAll(params: ListTestimonialsParams): Promise<Paginated<Testimonial>>;
}
