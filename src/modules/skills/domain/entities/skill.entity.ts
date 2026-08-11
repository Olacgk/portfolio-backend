export interface SkillProps {
  id: string;
  name: string;
  category: string;
  level: number;
  iconUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Skill {
  constructor(private readonly props: SkillProps) {}

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get category(): string {
    return this.props.category;
  }

  get level(): number {
    return this.props.level;
  }

  get iconUrl(): string | null {
    return this.props.iconUrl;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  static fromPersistence(props: SkillProps): Skill {
    return new Skill(props);
  }
}
