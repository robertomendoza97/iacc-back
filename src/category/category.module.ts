import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { GetAllCategoriesController } from './controllers/get-categories.controller';
import { GetAllCategoriesService } from './services/get-categories.service';
import { CreateCategoryController } from './controllers/create-category.controller';
import { CreateCategoryService } from './services/create-category.service';
import { UpdateCategoryController } from './controllers/update-category.controller';
import { UpdateCategoryService } from './services/update-category.service';
import { DeleteCategoryController } from './controllers/delete-category.controller';
import { DeleteCategoryService } from './services/delete-category.service';
import { GetOneCategoryService } from './services/get-one-category.service';
import { SubCategory } from './entities/sub-category.entity';
import { UpdateSubcategoriesController } from './controllers/update-subcategories.controller';
import { UpdateSubcategoriesService } from './services/update-subcategories.service';
import { DeleteSubcategoryService } from './services/delete-subcategory.service';
import { GetOneSubcategoryService } from './services/get-one-subcategory.service';
import { DeleteSubcategoryController } from './controllers/delete-subcategory.controller';
import { CreateSubcategoryController } from './controllers/create-subcategory.controller';
import { CreateSubcategoryService } from './services/create-subcategory.service';
import { GetOneSubcategoryController } from './controllers/get-one-subcategory.controller';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Category, SubCategory])],
  controllers: [
    GetAllCategoriesController,
    CreateCategoryController,
    UpdateCategoryController,
    DeleteCategoryController,
    UpdateSubcategoriesController,
    DeleteSubcategoryController,
    CreateSubcategoryController,
    GetOneSubcategoryController,
  ],
  providers: [
    GetAllCategoriesService,
    CreateCategoryService,
    UpdateCategoryService,
    DeleteCategoryService,
    GetOneCategoryService,
    UpdateSubcategoriesService,
    DeleteSubcategoryService,
    GetOneSubcategoryService,
    CreateSubcategoryService,
  ],
})
export class CategoryModule {}
