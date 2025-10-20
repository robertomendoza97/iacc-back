import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '../entities/user.entity';
import { DataSource } from 'typeorm';
import { ERROR_CODE, RESPONSE_MESSAGES } from 'src/utils/constants';
import { Auth } from 'src/auth/entities/auth.entity';
import { hashSync } from 'bcrypt';

@Injectable()
export class CreateUserService {
  constructor(private readonly dataSource: DataSource) {}

  async create(createUserDto: CreateUserDto) {
    const queryRuner = this.dataSource.createQueryRunner();
    await queryRuner.connect();
    await queryRuner.startTransaction();

    try {
      const { password, email, ...userToCreate } = createUserDto;

      const user = queryRuner.manager.create(User, userToCreate);

      await queryRuner.manager.save(user);

      const auth = queryRuner.manager.create(Auth, {
        user: user,
        password: hashSync(password, +process.env.ENCRYPT_ROUNDS),
        email: email.toLowerCase(),
      });

      await queryRuner.manager.save(auth);

      await queryRuner.commitTransaction();
      await queryRuner.release();

      return {
        message: RESPONSE_MESSAGES.USER_SAVED_SUCCESSFULLY,
        id: user.id,
        success: true,
      };
    } catch (error) {
      await queryRuner.rollbackTransaction();
      await queryRuner.release();

      if (error?.code === ERROR_CODE.ALREADY_EXISTS) {
        throw new BadRequestException(error?.detail);
      }

      throw new InternalServerErrorException();
    }
  }
}
