import { Controller, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { DeleteCategoryService } from '../services/delete-category.service';

@Controller('category')
export class DeleteCategoryController {
  constructor(private readonly deleteCategoryService: DeleteCategoryService) {}

  @Delete(':id')
  deleteCategory(@Param('id', ParseIntPipe) id: number) {
    return this.deleteCategoryService.execute(id);
  }
}
