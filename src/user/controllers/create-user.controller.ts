import { Controller, Post, Body, SetMetadata, UseGuards } from '@nestjs/common';
import { CreateUserService } from '../services';
import { CreateUserDto } from '../dto/create-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('user')
export class CreateUserController {
  constructor(private readonly createUserService: CreateUserService) {}

  @Post()
  @SetMetadata('roles', ['owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  create(@Body() createUserDto: CreateUserDto) {
    return this.createUserService.create(createUserDto);
  }
}
