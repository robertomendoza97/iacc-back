import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UpdateProductDto } from '../dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { DataSource, Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { ProductImages } from '../entities/product-image.entity';
import { GetProductService } from './get-product.service';

@Injectable()
export class UpdateProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productEntity: Repository<Product>,
    @InjectRepository(ProductImages)
    private readonly productImageEntity: Repository<ProductImages>,
    private readonly dataSource: DataSource,
    private readonly getProductService: GetProductService,
  ) {}

  async update(id: string, updateProductDto: UpdateProductDto) {
    await this.getProductService.findOne(id);

    const { images, ...toUpdate } = updateProductDto;

    const product = await this.productEntity.preload({
      id,
      ...toUpdate,
    });

    if (!product) {
      throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);
    }

    const queryRuner = this.dataSource.createQueryRunner();

    await queryRuner.connect();
    await queryRuner.startTransaction();

    try {
      if (images) {
        await queryRuner.manager.delete(ProductImages, { product: { id } });

        product.images = images.map((img) =>
          this.productImageEntity.create({ url: img }),
        );
      }

      await queryRuner.manager.save(product);

      await queryRuner.commitTransaction();
      await queryRuner.release();

      return this.getProductService.findOnePlain(id);
    } catch (error) {
      await queryRuner.rollbackTransaction();
      await queryRuner.release();

      throw new InternalServerErrorException(error?.details);
    }
  }
}
