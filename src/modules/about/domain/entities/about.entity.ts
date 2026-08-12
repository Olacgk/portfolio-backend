export interface AboutProps {
  id: string;
  name: string | null;
  title: string | null;
  bio: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  photoUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  websiteUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export class About {
  constructor(private readonly props: AboutProps) {}

  get id(): string {
    return this.props.id;
  }

  get name(): string | null {
    return this.props.name;
  }

  get title(): string | null {
    return this.props.title;
  }

  get bio(): string | null {
    return this.props.bio;
  }

  get email(): string | null {
    return this.props.email;
  }

  get phone(): string | null {
    return this.props.phone;
  }

  get location(): string | null {
    return this.props.location;
  }

  get photoUrl(): string | null {
    return this.props.photoUrl;
  }

  get githubUrl(): string | null {
    return this.props.githubUrl;
  }

  get linkedinUrl(): string | null {
    return this.props.linkedinUrl;
  }

  get websiteUrl(): string | null {
    return this.props.websiteUrl;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  static fromPersistence(props: AboutProps): About {
    return new About(props);
  }
}
