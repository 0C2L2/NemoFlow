import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'secret',
    });
  }

  async validate(payload: any) {
    console.log(`[JwtStrategy] Validating User ID: ${payload.sub}`);
    const user = await this.usersService.findById(payload.sub);
    console.log(`[JwtStrategy] User Found: ${user?.email}, Status: ${user?.status}`);

    if (!user) {
      throw new UnauthorizedException();
    }
    if (user.status === 'BLOCKED') {
      console.log(`[JwtStrategy] BLOCKING REQUEST for ${user.email}`);
      throw new ForbiddenException('Your account has been blocked.');
    }
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}
