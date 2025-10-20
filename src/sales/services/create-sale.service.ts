import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DataSource, In, QueryRunner } from 'typeorm';
import { Sale } from '../entities/sale.entity';
import { CreateSaleDTO, ProductSold, Quote } from '../dto/create-sale.dto';
import { User } from 'src/user/entities/user.entity';
import { GetClientsService } from 'src/client/services/get-clients.service';
import { SalesProducts } from '../entities/sales-products.entity';
import { SaleCollections } from 'src/collections/entities/collection.entity';
import { Product } from 'src/product/entities/product.entity';
import { Client } from 'src/client/entities/client.entity';
import { ERROR_CODE, ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class CreateSaleService {
  queryRunner: QueryRunner;
  client: Client;

  constructor(
    private readonly getClientService: GetClientsService,
    private readonly dataSource: DataSource,
  ) {
    this.queryRunner = dataSource.createQueryRunner();
  }

  async execute(createSaleDTO: CreateSaleDTO, user: User) {
    this.client = await this.getClientService.getOneClient(
      createSaleDTO.client,
    );

    this.queryRunner = this.dataSource.createQueryRunner();
    await this.queryRunner.connect();
    await this.queryRunner.startTransaction();

    const { products, quotas } = createSaleDTO;

    try {
      const productsToSale = await this.queryRunner.manager.findBy(Product, {
        id: In(products.map((p) => p.id)),
      });

      const sale = await this.saveSale(
        createSaleDTO,
        user,
        productsToSale.map((pts) => ({
          ...pts,
          quantityToSale: products.find((p) => p.id === pts.id).quantity,
        })) as Product[],
      );

      const saleProducts = await this.saveSalesProducts(sale, products);

      const collections = await this.saveCollections(
        quotas,
        productsToSale.map((pts) => ({
          ...pts,
          quantityToSale: products.find((p) => p.id === pts.id).quantity,
        })) as Product[],
        createSaleDTO.interestRate,
        sale,
      );

      const updatedProducts = await this.updateProducts(
        productsToSale,
        products,
      );

      await this.queryRunner.commitTransaction();
      await this.queryRunner.release();

      return {
        saleProducts,
        collections,
        updatedProducts,
        id: sale.id,
      };
    } catch (error) {
      console.log(error);

      if (error.code === ERROR_CODE.RELATION_NOT_EXIST)
        throw new BadRequestException(ERROR_MESSAGES.RELATION_NOT_EXIST);
      else if (error.code === 1104)
        throw new BadRequestException(ERROR_MESSAGES.AMOUNT_NEEDED);

      await this.queryRunner.rollbackTransaction();
      await this.queryRunner.release();
      throw new InternalServerErrorException();
    }
  }

  async saveCollections(
    quotas: Quote[],
    productsToSale: Product[],
    interest: number,
    sale: Sale,
  ) {
    const fullQuote = quotas.find((q) => q.type === 'full');
    const initialQuote = quotas.find((q) => q.type === 'initial');

    const total = this.getTotalAmount(productsToSale);

    let quoteAmount: number;

    if (fullQuote) {
      quoteAmount = total;
    } else {
      const amountToFinance = total - initialQuote.amount;
      const amountWithInterest =
        amountToFinance + (amountToFinance * interest) / 100;

      quoteAmount =
        amountWithInterest / quotas.filter((q) => q.type !== 'initial').length;
    }

    const collections = quotas.map((q) => ({
      commitedDate: q.date,
      amount: q.type === 'initial' ? initialQuote.amount : quoteAmount,
      type: q.type,
      sale,
      paymentDate:
        fullQuote || q.type === 'initial'
          ? new Date().toISOString()
          : undefined,
    }));

    await this.queryRunner.manager.save(SaleCollections, collections);

    return true;
  }

  async saveSale(
    createSaleDTO: CreateSaleDTO,
    user: User,
    productsToSale: Product[],
  ) {
    const total = this.getTotalAmount(productsToSale);

    delete createSaleDTO.quotas;
    delete createSaleDTO.products;

    const sale = this.queryRunner.manager.create(Sale, {
      ...createSaleDTO,
      client: this.client,
      state: 'active',
      createdBy: user,
      total_amount: total,
    });

    await this.queryRunner.manager.save(Sale, sale);

    return sale;
  }

  async saveSalesProducts(sale: Sale, products: ProductSold[]) {
    const saleDetails = products.map((p) => ({
      product: p,
      quantity: p.quantity,
      sale,
    }));

    await this.queryRunner.manager.save(SalesProducts, saleDetails);

    return true;
  }

  async updateProducts(products: Product[], productsSold: ProductSold[]) {
    const updatedProducts = products.map((p) => ({
      id: p.id,
      quantity:
        p.quantity - productsSold.find((prevP) => prevP.id === p.id).quantity,
    }));

    await this.queryRunner.manager.save(Product, updatedProducts);

    return true;
  }

  getTotalAmount(productsToSale: Product[]) {
    const total = productsToSale.reduce(
      (total, product) =>
        (total += product.retailPrice * product.quantityToSale),
      0,
    );

    return total;
  }
}
