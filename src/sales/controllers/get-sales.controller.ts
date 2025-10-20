import { Controller, Get, Param, SetMetadata, UseGuards } from '@nestjs/common';
import { GetSalesService } from '../services/get-sales.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('sale')
export class GetSalesController {
  constructor(private readonly getSalesService: GetSalesService) {}

  @Get()
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  getAll() {
    return this.getSalesService.getAllSales();
  }

  @Get(':id')
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  getOneSale(@Param('id') id: string) {
    return this.getSalesService.getOneSale(id);
  }
}
