import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Post,
  Req,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { ReceiveOrderService } from '../services/receive-order.service';
import { ReceiveOrderDTO } from '../dto/receive-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';
import { Request } from 'express';
import { User } from 'src/user/entities/user.entity';

@Controller('order')
export class ReceiveOrderController {
  constructor(private readonly receiveOrderService: ReceiveOrderService) {}

  @Post('receive/:id')
  @SetMetadata('roles', ['admin', 'seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  receiveOrder(
    @Param('id', ParseIntPipe) id: number,
    @Body() receiveOrderDTO: ReceiveOrderDTO,
    @Req() req: Request,
  ) {
    return this.receiveOrderService.execute(
      id,
      receiveOrderDTO,
      req.user as User,
    );
  }
}
