import { Body, Controller, Post, SetMetadata, UseGuards } from '@nestjs/common';
import { CreateOrderService } from '../services/create-order.service';
import { CreateOrderDto } from '../dto/create-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('order')
export class CreateOrderController {
  constructor(private readonly createOrderService: CreateOrderService) {}

  @Post()
  @SetMetadata('roles', ['seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  createOrder(@Body() createOrderDTO: CreateOrderDto) {
    return this.createOrderService.execute(createOrderDTO);
  }
}
