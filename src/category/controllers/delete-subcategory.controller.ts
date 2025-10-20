import { Controller, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { DeleteSubcategoryService } from '../services/delete-subcategory.service';

@Controller('subcategory')
export class DeleteSubcategoryController {
  constructor(
    private readonly deleteSubcategoryService: DeleteSubcategoryService,
  ) {}
  @Delete(':id')
  deleteSubcategory(@Param('id', ParseIntPipe) id: number) {
    return this.deleteSubcategoryService.execute(id);
  }
}
