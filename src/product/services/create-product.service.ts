import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateProductDto } from '../dto/create-product.dto';
import { Product } from '../entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  ERROR_CODE,
  ERROR_MESSAGES,
  RESPONSE_MESSAGES,
} from 'src/utils/constants';
import { ProductImages } from '../entities/product-image.entity';

@Injectable()
export class CreateProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @InjectRepository(ProductImages)
    private readonly productImageEntity: Repository<ProductImages>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    try {
      const { images = [], ...productDetails } = createProductDto;

      const product = this.productRepository.create({
        ...productDetails,
        images: images.map((image) =>
          this.productImageEntity.create({ url: image }),
        ),
      });

      await this.productRepository.save(product);

      return {
        message: RESPONSE_MESSAGES.PRODUCT_SAVE,
        id: product.id,
        success: true,
      };
    } catch (error) {
      if (error?.code === ERROR_CODE.ALREADY_EXISTS) {
        throw new BadRequestException(error?.detail);
      } else if (error?.code === ERROR_CODE.RELATION_NOT_EXIST) {
        throw new BadRequestException(ERROR_MESSAGES.RELATION_NOT_EXIST);
      }

      throw new InternalServerErrorException(
        ERROR_MESSAGES.INTERNAL_SERVER_ERROR + error?.detail,
      );
    }
  }
}
