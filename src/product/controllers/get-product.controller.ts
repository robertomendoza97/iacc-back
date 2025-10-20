import { Controller, Get, Param, SetMetadata, UseGuards } from '@nestjs/common';
import { GetProductService } from '../services';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('product')
export class GetProductController {
  constructor(private readonly getProductService: GetProductService) {}

  @Get(':id')
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  findOne(@Param('id') id: string) {
    return this.getProductService.findOnePlain(id);
  }

  @Get()
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  findAll() {
    return this.getProductService.findAll();
  }
}
