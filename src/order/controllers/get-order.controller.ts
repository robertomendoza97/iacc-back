import { Controller, Get, Param, SetMetadata, UseGuards } from '@nestjs/common';
import { GetOrderService } from '../services/get-order.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('order')
export class GetOrderController {
  constructor(private readonly getOrderService: GetOrderService) {}

  @Get()
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  findAll() {
    return this.getOrderService.findAll();
  }

  @Get(':id')
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  findOne(@Param('id') id: string) {
    return this.getOrderService.findOne(+id, true);
  }
}
