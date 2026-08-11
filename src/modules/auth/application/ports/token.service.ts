export const TOKEN_SERVICE = Symbol('TOKEN_SERVICE');

export interface JwtPayload {
  sub: string;
  email: string;
}

export interface TokenService {
  sign(payload: JwtPayload): string;
}
