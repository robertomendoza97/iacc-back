import { Body, Controller, Post, SetMetadata, UseGuards } from '@nestjs/common';
import { CreateCategoryService } from '../services/create-category.service';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('category')
export class CreateCategoryController {
  constructor(private readonly createCategoryService: CreateCategoryService) {}

  @Post()
  @SetMetadata('roles', ['admin', 'seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  createCategory(@Body() createCategoryDTO: CreateCategoryDto) {
    return this.createCategoryService.execute(createCategoryDTO);
  }
}
