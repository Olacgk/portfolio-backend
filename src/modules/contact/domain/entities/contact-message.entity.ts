export interface ContactMessageProps {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  read: boolean;
  createdAt: Date;
}

export class ContactMessage {
  constructor(private readonly props: ContactMessageProps) {}

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get email(): string {
    return this.props.email;
  }

  get subject(): string | null {
    return this.props.subject;
  }

  get message(): string {
    return this.props.message;
  }

  get read(): boolean {
    return this.props.read;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  static fromPersistence(props: ContactMessageProps): ContactMessage {
    return new ContactMessage(props);
  }
}
