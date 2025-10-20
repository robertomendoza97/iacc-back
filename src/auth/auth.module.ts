import { InternalServerErrorException, Module } from '@nestjs/common';
import { AuthUserService } from './services';
import { AuthUserController } from './controllers';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Auth } from './entities/auth.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JWTEstrategy } from './strategies/jwt.strategy';
import { User } from 'src/user/entities/user.entity';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([Auth, User]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        if (!process.env.SECRET_JWT)
          throw new InternalServerErrorException(
            ERROR_MESSAGES.SECRET_JWT_MISSING,
          );

        return {
          secret: configService.get('SECRET_JWT'),
          signOptions: { expiresIn: '4h' },
        };
      },
    }),
  ],
  controllers: [AuthUserController],
  providers: [AuthUserService, JWTEstrategy],
  exports: [TypeOrmModule, JWTEstrategy, PassportModule, JwtModule],
})
export class AuthModule {}
