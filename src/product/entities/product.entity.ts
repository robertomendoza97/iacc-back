import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Generated,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ProductImages } from './product-image.entity';
import { normalizeText } from 'src/utils/clean-white-spaces';
import { SubCategory } from 'src/category/entities/sub-category.entity';
import { Properties } from '../dto/create-product.dto';
import { OrderDetails } from 'src/order/entities/order-details.entity';
import { SalesProducts } from 'src/sales/entities/sales-products.entity';

@Entity({ name: 'products' })
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  name: string;

  @Column('text')
  description: string;

  @ManyToOne(() => SubCategory, { eager: true })
  @JoinColumn({ name: 'fk_subcategory' })
  subCategory: SubCategory;

  @Column({ name: 'fk_subcategory', type: 'int' })
  fkSubcategory: number;

  @Column('text')
  state: string;

  @Column('text', { array: true, default: [] })
  tags: string[];

  @Column({ nullable: true, name: 'bar_code', type: 'text', unique: true })
  barCode: string;

  @Column('varchar', { length: 3, default: 'USD' })
  currency: string;

  @Column()
  @Generated('increment')
  systemCode: number;

  @Column({
    name: 'cost_price',
    type: 'decimal',
    precision: 14,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  costPrice: number;

  quantityToSale: number;

  @Column({
    name: 'retail_price',
    type: 'decimal',
    precision: 14,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  retailPrice: number;

  @Column('jsonb', {
    nullable: true,
    transformer: {
      from(value) {
        return JSON.parse(value);
      },
      to(value) {
        return JSON.stringify(value);
      },
    },
  })
  properties: Properties[];

  @OneToMany(() => ProductImages, (productImages) => productImages.product, {
    cascade: true,
    eager: true,
  })
  images: ProductImages[];

  @Column('int', { default: 0 })
  quantity: number;

  @CreateDateColumn()
  created_at: string;

  @UpdateDateColumn()
  update_at: string;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;

  @OneToMany(() => OrderDetails, (orderDetail) => orderDetail.productId)
  orderDetail: OrderDetails[];

  @OneToMany(() => SalesProducts, (salesProducts) => salesProducts.product, {
    cascade: true,
  })
  salesProducts: SalesProducts[];

  @BeforeInsert()
  formatNameBeforeInsert() {
    this.description = this.description.trim();
    this.name = normalizeText(this.name, true);
    this.barCode = this.barCode && normalizeText(this.barCode);

    if (this.tags?.length > 0) {
      this.tags = this.tags.map((tag) => normalizeText(tag));
    }
  }

  @BeforeUpdate()
  formatNameBeforeUpdate() {
    this.formatNameBeforeInsert();
  }
}
