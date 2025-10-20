import {
  Controller,
  Body,
  Patch,
  Param,
  ParseUUIDPipe,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { UpdateProductService } from '../services';
import { UpdateProductDto } from '../dto/update-product.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('product')
export class UpdateProductController {
  constructor(private readonly updateProductService: UpdateProductService) {}

  @Patch(':id')
  @SetMetadata('roles', ['admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.updateProductService.update(id, updateProductDto);
  }
}
