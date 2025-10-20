import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { UpdateSubcategoriesService } from '../services/update-subcategories.service';
import { UpdateSubcategoryDTO } from '../dto/update-subcategory.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('subcategory')
export class UpdateSubcategoriesController {
  constructor(
    private readonly updateSubcategoriesService: UpdateSubcategoriesService,
  ) {}

  @Patch(':id')
  @SetMetadata('roles', ['admin', 'seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  patchSubcategories(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSubcategoryDTO: UpdateSubcategoryDTO,
  ) {
    return this.updateSubcategoriesService.execute(id, updateSubcategoryDTO);
  }
}
