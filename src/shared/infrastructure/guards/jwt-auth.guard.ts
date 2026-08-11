import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Protège les routes d'administration (création/modification/suppression de contenu).
 * Les routes de lecture publiques du portfolio n'utilisent pas ce guard.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
