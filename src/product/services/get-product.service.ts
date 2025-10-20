import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class GetProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productEntity: Repository<Product>,
  ) {}

  async findOne(id: string) {
    const product = await this.productEntity.findOneBy({ id });

    if (!product) throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);

    return product;
  }

  async findAll() {
    const products = await this.productEntity.find();

    products.forEach((product) => {
      delete product.fkSubcategory;
    });

    return { data: products };
  }

  async findOnePlain(id: string) {
    const product = await this.findOne(id);
    delete product.fkSubcategory;

    return {
      ...product,
      images: product.images.map((img) => img.url),
    };
  }
}
