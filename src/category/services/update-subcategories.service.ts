import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SubCategory } from '../entities/sub-category.entity';
import { Repository } from 'typeorm';

import { UpdateSubcategoryDTO } from '../dto/update-subcategory.dto';
import { GetOneSubcategoryService } from './get-one-subcategory.service';

@Injectable()
export class UpdateSubcategoriesService {
  constructor(
    @InjectRepository(SubCategory)
    private readonly subCategoriesRepository: Repository<SubCategory>,
    private readonly getOneSubcategory: GetOneSubcategoryService,
  ) {}

  async execute(id: number, updateSubcategoryDTO: UpdateSubcategoryDTO) {
    await this.getOneSubcategory.execute(id);

    const newSubcategory = await this.subCategoriesRepository.preload({
      id,
      ...updateSubcategoryDTO,
    });

    await this.subCategoriesRepository.save(newSubcategory);

    return newSubcategory;
  }
}
