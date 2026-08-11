export interface EducationProps {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string | null;
  description: string | null;
  startDate: Date;
  endDate: Date | null;
  current: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Education {
  constructor(private readonly props: EducationProps) {}

  get id(): string {
    return this.props.id;
  }

  get school(): string {
    return this.props.school;
  }

  get degree(): string {
    return this.props.degree;
  }

  get fieldOfStudy(): string | null {
    return this.props.fieldOfStudy;
  }

  get description(): string | null {
    return this.props.description;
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

  static fromPersistence(props: EducationProps): Education {
    return new Education(props);
  }
}
