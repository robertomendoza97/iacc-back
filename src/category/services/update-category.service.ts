import { Injectable } from '@nestjs/common';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../entities/category.entity';
import { Repository } from 'typeorm';
import { GetOneCategoryService } from './get-one-category.service';

@Injectable()
export class UpdateCategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    private readonly getOneCategoryService: GetOneCategoryService,
  ) {}

  async execute(id: number, updateCategoryDTO: UpdateCategoryDto) {
    await this.getOneCategoryService.execute(id);

    const category = await this.categoryRepository.preload({
      id,
      ...updateCategoryDTO,
    });

    await this.categoryRepository.save(category);

    return category;
  }
}
