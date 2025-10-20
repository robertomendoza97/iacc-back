import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { GetAllCategoriesService } from '../services/get-categories.service';
import { GetOneSubcategoryService } from '../services/get-one-subcategory.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('category')
export class GetAllCategoriesController {
  constructor(
    private readonly getAllCategoriesService: GetAllCategoriesService,
    private readonly getOneSubcategoryService: GetOneSubcategoryService,
  ) {}

  @Get()
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  getAllCategories() {
    return this.getAllCategoriesService.execute();
  }

  @Get(':id')
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  getOneSubcategory(@Param(':id', ParseIntPipe) id: number) {
    return this.getOneSubcategoryService.execute(id);
  }
}
