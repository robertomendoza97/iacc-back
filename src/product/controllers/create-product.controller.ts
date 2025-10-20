import { Controller, Post, Body, SetMetadata, UseGuards } from '@nestjs/common';
import { CreateProductService } from '../services';
import { CreateProductDto } from '../dto/create-product.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('product')
export class CreateProductController {
  constructor(private readonly createProductService: CreateProductService) {}

  @Post()
  @SetMetadata('roles', ['admin', 'seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  create(@Body() createProductDto: CreateProductDto) {
    return this.createProductService.create(createProductDto);
  }
}
