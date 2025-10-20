import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { UpdateCategoryService } from '../services/update-category.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('category')
export class UpdateCategoryController {
  constructor(private readonly updateCategoryService: UpdateCategoryService) {}

  @Patch(':id')
  @SetMetadata('roles', ['admin', 'seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  updateCategory(
    @Body() updateCategoryDTO: UpdateCategoryDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.updateCategoryService.execute(id, updateCategoryDTO);
  }
}
