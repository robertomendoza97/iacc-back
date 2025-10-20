import { Injectable } from '@nestjs/common';
import { GetProductService } from './get-product.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DeleteProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productEntity: Repository<Product>,
    private readonly getProductService: GetProductService,
  ) {}

  async remove(id: string) {
    const product = await this.getProductService.findOne(id);

    await this.productEntity.softRemove(product);

    return { success: true };
  }
}
