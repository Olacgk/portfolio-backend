export interface TestimonialProps {
  id: string;
  authorName: string;
  authorRole: string | null;
  company: string | null;
  content: string;
  avatarUrl: string | null;
  approved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Testimonial {
  constructor(private readonly props: TestimonialProps) {}

  get id(): string {
    return this.props.id;
  }

  get authorName(): string {
    return this.props.authorName;
  }

  get authorRole(): string | null {
    return this.props.authorRole;
  }

  get company(): string | null {
    return this.props.company;
  }

  get content(): string {
    return this.props.content;
  }

  get avatarUrl(): string | null {
    return this.props.avatarUrl;
  }

  get approved(): boolean {
    return this.props.approved;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  static fromPersistence(props: TestimonialProps): Testimonial {
    return new Testimonial(props);
  }
}
