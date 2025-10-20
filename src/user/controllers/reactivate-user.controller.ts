import {
  Controller,
  Param,
  ParseUUIDPipe,
  Patch,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { ReactivateUserService } from '../services/reactivate-user.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('user')
export class ReactivateUserController {
  constructor(private readonly reactivateUserService: ReactivateUserService) {}

  @Patch('reactive/:id')
  @SetMetadata('roles', ['owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  reactvateUser(@Param('id', ParseUUIDPipe) id: string) {
    return this.reactivateUserService.execute(id);
  }
}
