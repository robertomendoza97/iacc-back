import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { ERROR_MESSAGES } from 'src/utils/constants';
import * as dayjs from 'dayjs';
import * as customParseFormat from 'dayjs/plugin/customParseFormat';
import * as utc from 'dayjs/plugin/utc';
import * as timezone from 'dayjs/plugin/timezone';
import { Product } from 'src/product/entities/product.entity';
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

@Injectable()
export class GetOrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async findAll() {
    const orders = await this.orderRepository.find();

    return {
      data: orders.map(({ orderDetail, ...order }) => ({
        ...order,
        orderDate: dayjs(order.orderDate).utc().format('DD-MM-YYYY'),
        receiptDate: order.receiptDate
          ? dayjs(order.receiptDate).format('DD-MM-YYYY')
          : null,
        products: orderDetail.length,
      })),
    };
  }

  async findOne(id: number, withId = false) {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['orderDetail', 'orderDetail.productId', 'receivedBy'],
      select: {
        orderDetail: {
          productId: { name: true, properties: true, id: withId },
        },
        receivedBy: { name: true, last_name: true },
      },
    });

    if (!order) throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);
    return {
      ...order,
      orderDate: dayjs(order.orderDate).utc().format('DD-MM-YYYY'),
      receiptDate: order.receiptDate
        ? dayjs(order.receiptDate).utc().format('DD-MM-YYYY')
        : null,
      orderDetail: order.orderDetail.map((od) => ({
        ...od,
        productId: {
          name: `${(od.productId as Product).name} ${(
            od.productId as Product
          ).properties
            .filter((p) => p.index)
            .map((p) => p.name)
            .join(' | ')}`.trim(),
          id: (od.productId as Product).id,
        },
      })),
    } as Order;
  }
}
