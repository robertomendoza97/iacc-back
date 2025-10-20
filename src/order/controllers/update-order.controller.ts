import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { UpdateOrderService } from '../services/update-order.service';
import { UpdateOrderDto } from '../dto/update-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('order')
export class UpdateOrderController {
  constructor(private readonly updateOrderService: UpdateOrderService) {}

  @Patch(':id')
  @SetMetadata('roles', ['seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  updateOrder(
    @Body() updateOrderDTO: UpdateOrderDto,
    @Param('id', ParseIntPipe) orderId: number,
  ) {
    return this.updateOrderService.execute(orderId, updateOrderDTO);
  }
}
