import { DomainException } from './domain.exception';

export class EntityNotFoundException extends DomainException {
  constructor(entityName: string, identifier: string) {
    super(`${entityName} avec l'identifiant "${identifier}" est introuvable.`);
    this.name = 'EntityNotFoundException';
  }
}
