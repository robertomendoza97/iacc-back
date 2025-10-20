import { Order } from '../entities/order.entity';
import { DataSource } from 'typeorm';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { OrderDetails } from '../entities/order-details.entity';
import { CreateOrderDto } from '../dto/create-order.dto';

@Injectable()
export class CreateOrderService {
  constructor(private readonly dataSource: DataSource) {}

  async execute(createOrderDTO: CreateOrderDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { products, ...orderData } = createOrderDTO;

      orderData.state = 'pending';

      const order = queryRunner.manager.create(Order, orderData) as Order;
      await queryRunner.manager.save(order);

      for (const product of products) {
        const orderDetail = queryRunner.manager.create(OrderDetails, {
          ...product,
          orderId: order.id,
        });

        await queryRunner.manager.save(orderDetail);
      }

      await queryRunner.commitTransaction();
      await queryRunner.release();
      return { success: true, orderId: order.id };
    } catch (error) {
      console.log(error);

      await queryRunner.rollbackTransaction();
      await queryRunner.release();

      throw new InternalServerErrorException(
        ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
