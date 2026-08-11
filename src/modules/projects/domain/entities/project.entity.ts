export interface ProjectProps {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string | null;
  imageUrl: string | null;
  repoUrl: string | null;
  demoUrl: string | null;
  technologies: string[];
  featured: boolean;
  startDate: Date | null;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Project {
  constructor(private readonly props: ProjectProps) {}

  get id(): string {
    return this.props.id;
  }

  get title(): string {
    return this.props.title;
  }

  get slug(): string {
    return this.props.slug;
  }

  get description(): string {
    return this.props.description;
  }

  get content(): string | null {
    return this.props.content;
  }

  get imageUrl(): string | null {
    return this.props.imageUrl;
  }

  get repoUrl(): string | null {
    return this.props.repoUrl;
  }

  get demoUrl(): string | null {
    return this.props.demoUrl;
  }

  get technologies(): string[] {
    return this.props.technologies;
  }

  get featured(): boolean {
    return this.props.featured;
  }

  get startDate(): Date | null {
    return this.props.startDate;
  }

  get endDate(): Date | null {
    return this.props.endDate;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  static fromPersistence(props: ProjectProps): Project {
    return new Project(props);
  }
}
