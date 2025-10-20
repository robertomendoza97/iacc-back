import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../entities/category.entity';
import { Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class GetOneCategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async execute(id: number) {
    const category = await this.categoryRepository.findOneBy({ id });

    if (!category) throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);

    return category;
  }
}
