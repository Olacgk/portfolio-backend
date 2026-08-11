import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import {
  ADMIN_USER_REPOSITORY,
  AdminUserRepository,
} from '../../domain/repositories/admin-user.repository';
import { JwtPayload } from '../../application/ports/token.service';

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  name: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly adminUserRepository: AdminUserRepository,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('jwt.secret'),
    });
  }

  async validate(payload: JwtPayload): Promise<AuthenticatedAdmin> {
    const admin = await this.adminUserRepository.findById(payload.sub);
    if (!admin) {
      throw new UnauthorizedException();
    }
    return { id: admin.id, email: admin.email, name: admin.name };
  }
}
