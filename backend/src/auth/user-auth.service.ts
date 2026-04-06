import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class UserAuthService {
  async validateUser(email: string, password: string): Promise<any> {
    // dummy logic (replace with real DB check)
    if (email === 'test@example.com' && password === 'password') {
      return {
        id: 1,
        email,
      };
    }

    throw new UnauthorizedException('Invalid credentials');
  }

  async login(user: any) {
    // normally you'd return JWT here
    return {
      access_token: 'mock-token',
      user,
    };
  }
}