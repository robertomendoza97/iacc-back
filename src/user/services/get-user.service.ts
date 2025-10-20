import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class GetUserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findOne(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: { auth: true },
    });

    if (!user) {
      throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);
    }
    return user;
  }

  async findAll(deleted: boolean) {
    const users = await this.userRepository.find({
      relations: { auth: true },
      select: { auth: { email: true, isActive: true } },
      withDeleted: deleted,
    });

    const usersPlain = users.map((user) => {
      const newUser = {
        ...user,
        email: user.auth.email,
        isActive: user.auth.isActive,
      };
      delete newUser.auth;

      return newUser;
    });

    return { data: usersPlain };
  }
}
