import {
  ExecutionContext,
  InternalServerErrorException,
  createParamDecorator,
} from '@nestjs/common';
import { ERROR_MESSAGES } from 'src/utils/constants';

export const GetUser = createParamDecorator(
  (data: string, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest();

    const user = req.user;

    if (!user)
      throw new InternalServerErrorException(ERROR_MESSAGES.USER_NOT_FOUND);

    return data ? user[data] : user;
  },
);
