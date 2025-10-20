import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SubCategory } from '../entities/sub-category.entity';
import { Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class GetOneSubcategoryService {
  constructor(
    @InjectRepository(SubCategory)
    private readonly subcategoryRepository: Repository<SubCategory>,
  ) {}

  async execute(id: number) {
    const subcategory = await this.subcategoryRepository.findOneBy({ id });

    if (!subcategory) throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);
    return subcategory;
  }
}
