import { UnauthorizedDomainException } from '../../../../shared/domain/exceptions/unauthorized.exception';

export class InvalidCredentialsException extends UnauthorizedDomainException {
  constructor() {
    super('Email ou mot de passe invalide.');
    this.name = 'InvalidCredentialsException';
  }
}
