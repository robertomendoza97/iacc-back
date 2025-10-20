import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sale } from './entities/sale.entity';
import { GetSalesController } from './controllers/get-sales.controller';
import { GetSalesService } from './services/get-sales.service';
import { SalesProducts } from './entities/sales-products.entity';
import { CreateSaleController } from './controllers/create-sale.controller';
import { CreateSaleService } from './services/create-sale.service';
import { AuthModule } from 'src/auth/auth.module';
import { ClientModule } from 'src/client/client.module';
import { SaleCollections } from 'src/collections/entities/collection.entity';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([Sale, SalesProducts, SaleCollections]),
    ClientModule,
  ],
  controllers: [GetSalesController, CreateSaleController],
  providers: [GetSalesService, CreateSaleService],
})
export class SaleModule {}
