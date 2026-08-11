export interface ExperienceProps {
  id: string;
  company: string;
  role: string;
  description: string | null;
  location: string | null;
  startDate: Date;
  endDate: Date | null;
  current: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Experience {
  constructor(private readonly props: ExperienceProps) {}

  get id(): string {
    return this.props.id;
  }

  get company(): string {
    return this.props.company;
  }

  get role(): string {
    return this.props.role;
  }

  get description(): string | null {
    return this.props.description;
  }

  get location(): string | null {
    return this.props.location;
  }

  get startDate(): Date {
    return this.props.startDate;
  }

  get endDate(): Date | null {
    return this.props.endDate;
  }

  get current(): boolean {
    return this.props.current;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  static fromPersistence(props: ExperienceProps): Experience {
    return new Experience(props);
  }
}
