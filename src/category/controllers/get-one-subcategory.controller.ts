import { Controller, Get, Param, SetMetadata, UseGuards } from '@nestjs/common';
import { GetOneSubcategoryService } from '../services/get-one-subcategory.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('subcategory')
export class GetOneSubcategoryController {
  constructor(
    private readonly getOneSubcategoryService: GetOneSubcategoryService,
  ) {}

  @Get(':id')
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  getOneSubcategory(@Param('id') id: number) {
    return this.getOneSubcategoryService.execute(id);
  }
}
