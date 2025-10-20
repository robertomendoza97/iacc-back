import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JWTPayload } from '../interfaces/jwt-payload.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Auth } from '../entities/auth.entity';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class JWTEstrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(Auth)
    private readonly authRepository: Repository<Auth>,
    configService: ConfigService,
  ) {
    super({
      secretOrKey: configService.get('SECRET_JWT'),
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  async validate(payload: JWTPayload): Promise<JWTPayload> {
    const { email } = payload;

    const user = await this.authRepository.findOneBy({ email });

    if (!user) throw new UnauthorizedException(ERROR_MESSAGES.TOKEN_NOT_VALID);

    if (!user.isActive)
      throw new UnauthorizedException(ERROR_MESSAGES.USER_INACTIVE);

    return payload;
  }
}
