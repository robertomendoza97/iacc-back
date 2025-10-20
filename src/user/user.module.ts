import { Module } from '@nestjs/common';
import {
  CreateUserController,
  DeleteUserController,
  GetUserController,
  UpdateUserController,
} from './controllers';
import {
  CreateUserService,
  DeleteUserService,
  GetUserService,
  UpdateUserService,
} from './services';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { AuthModule } from 'src/auth/auth.module';
import { Auth } from 'src/auth/entities/auth.entity';
import { ReactivateUserController } from './controllers/reactivate-user.controller';
import { ReactivateUserService } from './services/reactivate-user.service';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([User, Auth])],
  controllers: [
    CreateUserController,
    DeleteUserController,
    UpdateUserController,
    GetUserController,
    ReactivateUserController,
  ],
  providers: [
    UpdateUserService,
    GetUserService,
    DeleteUserService,
    CreateUserService,
    ReactivateUserService,
  ],
})
export class UserModule {}
