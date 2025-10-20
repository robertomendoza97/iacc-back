import { Body, Controller, Post, SetMetadata, UseGuards } from '@nestjs/common';
import { CreateSubcategoryDTO } from '../dto/create-subcategory.dto';
import { CreateSubcategoryService } from '../services/create-subcategory.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('subcategory')
export class CreateSubcategoryController {
  constructor(
    private readonly createSubcategoryService: CreateSubcategoryService,
  ) {}

  @Post()
  @SetMetadata('roles', ['admin', 'seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  createSubcategory(@Body() createSubcategoryDTO: CreateSubcategoryDTO) {
    return this.createSubcategoryService.execute(createSubcategoryDTO);
  }
}
