import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateSubcategoryDTO } from '../dto/create-subcategory.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { SubCategory } from '../entities/sub-category.entity';
import { Repository } from 'typeorm';
import { GetOneCategoryService } from './get-one-category.service';

@Injectable()
export class CreateSubcategoryService {
  constructor(
    @InjectRepository(SubCategory)
    private readonly subcategoryRepository: Repository<SubCategory>,
    private readonly getOneCategoryService: GetOneCategoryService,
  ) {}

  async execute(createSubcategoryDTO: CreateSubcategoryDTO) {
    await this.getOneCategoryService.execute(createSubcategoryDTO.fkCategory);

    try {
      const subcategory =
        this.subcategoryRepository.create(createSubcategoryDTO);

      await this.subcategoryRepository.save(subcategory);

      return subcategory;
    } catch (error) {
      throw new InternalServerErrorException(error?.deteails);
    }
  }
}
