import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseBoolPipe,
  Query,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { GetUserService } from '../services';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('user')
export class GetUserController {
  constructor(private readonly getUserService: GetUserService) {}

  @Get(':id')
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  findOne(@Param('id') id: string) {
    return this.getUserService.findOne(id);
  }

  @Get()
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  findAll(
    @Query('deleted', new DefaultValuePipe(false), ParseBoolPipe)
    deleted: boolean,
  ) {
    return this.getUserService.findAll(deleted);
  }
}
