import { DomainException } from './domain.exception';

export class EntityConflictException extends DomainException {
  constructor(message: string) {
    super(message);
    this.name = 'EntityConflictException';
  }
}
