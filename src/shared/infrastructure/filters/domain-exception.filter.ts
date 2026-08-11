import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { DomainException } from '../../domain/exceptions/domain.exception';
import { EntityNotFoundException } from '../../domain/exceptions/not-found.exception';
import { EntityConflictException } from '../../domain/exceptions/conflict.exception';
import { UnauthorizedDomainException } from '../../domain/exceptions/unauthorized.exception';

/**
 * Traduit les exceptions du domaine (couche application/domain, agnostiques HTTP)
 * en réponses HTTP correctes. C'est le seul point où le domaine "touche" HTTP.
 */
@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status = this.resolveStatus(exception);

    response.status(status).json({
      statusCode: status,
      error: exception.name,
      message: exception.message,
      timestamp: new Date().toISOString(),
    });
  }

  private resolveStatus(exception: DomainException): number {
    if (exception instanceof EntityNotFoundException) {
      return HttpStatus.NOT_FOUND;
    }
    if (exception instanceof EntityConflictException) {
      return HttpStatus.CONFLICT;
    }
    if (exception instanceof UnauthorizedDomainException) {
      return HttpStatus.UNAUTHORIZED;
    }
    return HttpStatus.BAD_REQUEST;
  }
}
