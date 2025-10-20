import { Module } from '@nestjs/common';
import {
  DeleteProductService,
  CreateProductService,
  GetProductService,
  UpdateProductService,
} from './services';
import {
  DeleteProductController,
  CreateProductController,
  GetProductController,
  UpdateProductController,
} from './controllers';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductImages } from './entities/product-image.entity';

import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Product, ProductImages])],
  controllers: [
    DeleteProductController,
    CreateProductController,
    GetProductController,
    UpdateProductController,
  ],
  providers: [
    DeleteProductService,
    CreateProductService,
    GetProductService,
    UpdateProductService,
  ],
  exports: [GetProductService],
})
export class ProductModule {}
