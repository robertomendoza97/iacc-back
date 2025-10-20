import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { Auth } from 'src/auth/entities/auth.entity';

@Injectable()
export class ReactivateUserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Auth)
    private readonly authRepository: Repository<Auth>,
  ) {}

  async execute(id: string) {
    const user = await this.userRepository.findOne({
      where: { id: id },
      relations: { auth: true },
      withDeleted: true,
    });

    if (!user) throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);

    try {
      await this.userRepository.restore(id);
      await this.authRepository.restore(user.auth.id);
      return { success: true };
    } catch (error) {
      throw new InternalServerErrorException();
    }
  }
}
