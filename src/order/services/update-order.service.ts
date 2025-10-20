import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { DataSource, In, QueryRunner } from 'typeorm';
import {
  OrderDetailToAdd,
  OrderDetailToUpdate,
  UpdateOrderDto,
} from '../dto/update-order.dto';
import { OrderDetails } from '../entities/order-details.entity';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { GetOrderService } from './get-order.service';
import { Order } from '../entities/order.entity';

@Injectable()
export class UpdateOrderService {
  order: Order;
  constructor(
    private readonly dataSource: DataSource,
    private readonly getOrderService: GetOrderService,
  ) {}

  async execute(orderId: number, updateOrderDTO: UpdateOrderDto) {
    const order = await this.getOrderService.findOne(orderId);
    this.order = order;

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const created = await this.addOrderDetail(
        queryRunner,
        updateOrderDTO.orderDetailsToAdd,
        orderId,
      );

      const deleted = await this.deleteOrderDetails(
        queryRunner,
        updateOrderDTO.orderDetailsToDelete,
      );

      const updated = await this.updateOrderDetails(
        queryRunner,
        updateOrderDTO.orderDetailsToUpdate,
      );

      await queryRunner.commitTransaction();
      await queryRunner.release();

      return { created, deleted, success: true, updated };
    } catch (error) {
      console.log(error);

      await queryRunner.rollbackTransaction();
      await queryRunner.release();

      throw new InternalServerErrorException(
        ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async addOrderDetail(
    queryRunner: QueryRunner,
    orderDetailToAdd: OrderDetailToAdd[],
    orderId: number,
  ) {
    if (orderDetailToAdd.length > 0) {
      for (const product of orderDetailToAdd) {
        const orderDetail = queryRunner.manager.create(OrderDetails, {
          ...product,
          orderId: orderId,
        });

        await queryRunner.manager.save(orderDetail);
      }

      return true;
    }

    return false;
  }

  async deleteOrderDetails(queryRunner: QueryRunner, ids: number[]) {
    const canDelete = ids.every((id) =>
      this.order.orderDetail.find((od) => od.id === id),
    );

    if (canDelete && Boolean(ids.length)) {
      const entititesToRemove = await queryRunner.manager.findBy(OrderDetails, {
        id: In(ids),
      });

      await queryRunner.manager.remove(entititesToRemove);

      return true;
    }

    return false;
  }

  async updateOrderDetails(
    queryRunner: QueryRunner,
    orderDetailToUpdate: OrderDetailToUpdate[],
  ) {
    const canUpdate = orderDetailToUpdate.every((ou) =>
      this.order.orderDetail.find((od) => od.id === ou.id),
    );

    if (canUpdate && Boolean(orderDetailToUpdate.length)) {
      await queryRunner.manager.save(OrderDetails, orderDetailToUpdate);

      return true;
    }

    return false;
  }
}
