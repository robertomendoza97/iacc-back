import { PartialType } from '@nestjs/mapped-types';
import { AuthUserDTO } from './auth-user.dto';

export class UpdateAuthDto extends PartialType(AuthUserDTO) {}
