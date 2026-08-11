import { Inject, Injectable } from '@nestjs/common';
import {
  ADMIN_USER_REPOSITORY,
  AdminUserRepository,
} from '../../domain/repositories/admin-user.repository';
import { InvalidCredentialsException } from '../../domain/exceptions/invalid-credentials.exception';
import { PASSWORD_HASHER, PasswordHasher } from '../ports/password-hasher';
import { TOKEN_SERVICE, TokenService } from '../ports/token.service';
import { AuthResponseDto } from '../dto/auth-response.dto';
import { LoginDto } from '../dto/login.dto';

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly adminUserRepository: AdminUserRepository,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasher,
    @Inject(TOKEN_SERVICE)
    private readonly tokenService: TokenService,
  ) {}

  async execute(dto: LoginDto): Promise<AuthResponseDto> {
    const admin = await this.adminUserRepository.findByEmail(dto.email);
    if (!admin) {
      throw new InvalidCredentialsException();
    }

    const passwordMatches = await this.passwordHasher.compare(dto.password, admin.password);
    if (!passwordMatches) {
      throw new InvalidCredentialsException();
    }

    const accessToken = this.tokenService.sign({ sub: admin.id, email: admin.email });

    return new AuthResponseDto(accessToken, admin.email, admin.name);
  }
}
