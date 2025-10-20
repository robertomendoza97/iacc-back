import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UpdateUserDto } from '../dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { GetUserService } from './get-user.service';
import { Auth } from 'src/auth/entities/auth.entity';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { hashSync } from 'bcrypt';
import { UpdateAuthInterface } from '../interfaces/auth.interface';

@Injectable()
export class UpdateUserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Auth)
    private readonly authRepository: Repository<Auth>,
    private readonly getUserService: GetUserService,
  ) {}

  async execute(id: string, updateUserDto: UpdateUserDto) {
    await this.getUserService.findOne(id);

    try {
      const { email, password, isActive } = updateUserDto;

      const userToUpdate: any = {
        id,
        ...updateUserDto,
      };

      if (email || password || isActive !== undefined) {
        const queryBuilder = this.authRepository.createQueryBuilder();

        const authToUpdate: UpdateAuthInterface = {};
        if (email) authToUpdate.email = email;
        if (password)
          authToUpdate.password = hashSync(
            password,
            +process.env.ENCRYPT_ROUNDS,
          );
        if (isActive !== undefined) authToUpdate.isActive = isActive;

        await queryBuilder
          .update()
          .set(authToUpdate)
          .where('userId = :id', { id })
          .execute();
      }

      const user = await this.userRepository.preload(userToUpdate);
      await this.userRepository.save(user);

      const resp = await this.userRepository.findOne({
        where: { id },
        relations: { auth: true },
      });

      return resp;
    } catch (error) {
      throw new InternalServerErrorException(
        error?.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
