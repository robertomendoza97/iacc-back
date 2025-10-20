import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthUserDTO } from '../dto/auth-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { compareSync } from 'bcrypt';
import { JWTPayload } from '../interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class LoginUserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jswService: JwtService,
  ) {}

  async loginUser(authUserDTO: AuthUserDTO) {
    const { email: emailDTO, password } = authUserDTO;

    const credentials = await this.userRepository.findOne({
      where: { auth: { email: emailDTO.toLowerCase() } },
      select: { auth: { password: true, email: true, isActive: true } },
      relations: { auth: true },
    });

    if (!credentials) this.handleError();

    const result = compareSync(password, credentials.auth.password);

    if (!result) this.handleError();

    delete credentials.auth.password;
    delete credentials.auth.id;

    const {
      auth: { email, isActive },
      ...restUser
    } = credentials;

    return {
      token: this.getJwtToken({ ...restUser, email, isActive }),
    };
  }

  private getJwtToken(payload: JWTPayload) {
    const token = this.jswService.sign(payload);
    return token;
  }

  handleError() {
    throw new UnauthorizedException(ERROR_MESSAGES.WRONG_CREDENTIAL);
  }
}
