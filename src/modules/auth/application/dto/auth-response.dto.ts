import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDto {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  name: string;

  constructor(accessToken: string, email: string, name: string) {
    this.accessToken = accessToken;
    this.email = email;
    this.name = name;
  }
}
