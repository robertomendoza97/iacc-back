import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SubCategory } from '../entities/sub-category.entity';
import { Repository } from 'typeorm';
import { GetOneSubcategoryService } from './get-one-subcategory.service';

@Injectable()
export class DeleteSubcategoryService {
  constructor(
    @InjectRepository(SubCategory)
    private readonly subcategoriesRepository: Repository<SubCategory>,
    private readonly getOneSubcategory: GetOneSubcategoryService,
  ) {}

  async execute(id: number) {
    const subcategory = await this.getOneSubcategory.execute(id);

    await this.subcategoriesRepository.remove(subcategory);

    return { success: true };
  }
}
