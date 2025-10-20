import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../entities/category.entity';
import { Repository } from 'typeorm';
import { GetOneCategoryService } from './get-one-category.service';

@Injectable()
export class DeleteCategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    private readonly getOneCategoryService: GetOneCategoryService,
  ) {}

  async execute(id: number) {
    const category = await this.getOneCategoryService.execute(id);

    await this.categoryRepository.remove(category);

    return {
      success: true,
    };
  }
}
