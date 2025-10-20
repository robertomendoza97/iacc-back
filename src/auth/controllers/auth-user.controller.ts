import { Controller, Post, Body } from '@nestjs/common';
import { AuthUserService } from '../services';
import { AuthUserDTO } from '../dto/auth-user.dto';

@Controller('auth')
export class AuthUserController {
  constructor(private readonly loginUserService: AuthUserService) {}

  @Post('login')
  loginUser(@Body() authUserDTO: AuthUserDTO) {
    return this.loginUserService.loginUser(authUserDTO);
  }
}
