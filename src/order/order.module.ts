import { Module } from '@nestjs/common';
import { GetOrderController } from './controllers/get-order.controller';
import { GetOrderService } from './services/get-order.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderDetails } from './entities/order-details.entity';
import { CreateOrderService } from './services/create-order.service';
import { CreateOrderController } from './controllers/create-order.controller';
import { ReceiveOrderController } from './controllers/receive-order.controller';
import { ReceiveOrderService } from './services/receive-order.service';
import { AuthModule } from 'src/auth/auth.module';
import { UpdateOrderController } from './controllers/update-order.controller';
import { UpdateOrderService } from './services/update-order.service';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Order, OrderDetails])],
  controllers: [
    GetOrderController,
    CreateOrderController,
    ReceiveOrderController,
    UpdateOrderController,
  ],
  providers: [
    GetOrderService,
    CreateOrderService,
    ReceiveOrderService,
    UpdateOrderService,
  ],
})
export class OrderModule {}
