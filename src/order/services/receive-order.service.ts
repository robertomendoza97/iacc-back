import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ReceiveOrderDTO } from '../dto/receive-order.dto';
import { GetOrderService } from './get-order.service';
import { Order } from '../entities/order.entity';
import { User } from 'src/user/entities/user.entity';

import { Product } from 'src/product/entities/product.entity';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { OrderDetails } from '../entities/order-details.entity';

@Injectable()
export class ReceiveOrderService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly getOrderService: GetOrderService,
  ) {}

  async execute(id: number, receiveOrderDTO: ReceiveOrderDTO, user: User) {
    const order = await this.getOrderService.findOne(id, true);

    if (order.state !== 'pending')
      throw new BadRequestException(
        ERROR_MESSAGES.INCORRECT_ENTRY.ALREADY_EXIST,
      );

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const newOrder = await queryRunner.manager.preload(Order, {
        id,
        receiptDate: receiveOrderDTO.receiptDate,
        state: 'received',
        receivedBy: user,
      });

      await queryRunner.manager.save(Order, newOrder);

      const promises = [];

      for (const detail of order.orderDetail) {
        const orderDamagedUnits = receiveOrderDTO.orderDetails?.find(
          (od) => Number(od.id) === Number(detail.id),
        );

        promises.push(
          new Promise(async (resolve) => {
            const product = await queryRunner.manager.findOne(Product, {
              where: { id: (detail.productId as Product).id },
              select: { quantity: true, id: true },
            });

            const productUpdated = await queryRunner.manager.preload(Product, {
              id: (detail.productId as Product).id,
              quantity:
                product.quantity +
                (detail.quantity - (orderDamagedUnits?.damagedUnits || 0)),
              costPrice: detail.costPrice,
            });

            if (orderDamagedUnits?.damagedUnits > 0) {
              await queryRunner.manager.save(OrderDetails, {
                id: detail.id,
                damagedUnits: orderDamagedUnits.damagedUnits,
              });
            }

            await queryRunner.manager.save(Product, productUpdated);

            resolve({ success: true });
          }),
        );
      }

      await Promise.all(promises);

      await queryRunner.commitTransaction();
      await queryRunner.release();

      return { success: true };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();

      throw new InternalServerErrorException(error);
    }
  }
}
