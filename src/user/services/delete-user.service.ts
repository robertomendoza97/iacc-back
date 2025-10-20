import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { GetUserService } from './get-user.service';

@Injectable()
export class DeleteUserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly getUserService: GetUserService,
  ) {}

  async remove(id: string) {
    const user = await this.getUserService.findOne(id);

    await this.userRepository.softRemove(user);

    return { success: true };
  }
}
