import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Sale } from './sale.entity';
import { Product } from 'src/product/entities/product.entity';

@Entity('sales_products')
export class SalesProducts {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Sale, (sale) => sale.salesProducts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sale_id' }) // Llave foránea hacia Sale
  sale: Sale;

  @ManyToOne(() => Product, (product) => product.salesProducts, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'product_id' }) // Llave foránea hacia Product
  product: Product | string;

  @Column('integer')
  quantity: number;
}
