import { Injectable } from '@nestjs/common';

@Injectable()
export class PasswordHasherService {
  async hash(password: string): Promise<string> {
    const argon2 = await import('argon2');

    return argon2.hash(password, {
      type: argon2.argon2id,
    });
  }
}
