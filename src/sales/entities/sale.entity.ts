import { Client } from 'src/client/entities/client.entity';

import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { SalesProducts } from './sales-products.entity';
import { User } from 'src/user/entities/user.entity';
import { SaleCollections } from 'src/collections/entities/collection.entity';

@Entity()
export class Sale {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Client, { eager: true })
  @JoinColumn({ name: 'fk_user' })
  client: Client;

  @Column('decimal', {
    precision: 11,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  total_amount: number;

  @Column('text')
  state: 'active' | 'finished';

  @Column('decimal', {
    precision: 5,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  interestRate: number;

  @Column({
    type: 'decimal',
    name: 'monthly_interest',
    precision: 5,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  monthlyInterest: number;

  @Column('varchar', { length: 5 })
  currency: string;

  @OneToMany(() => SalesProducts, (salesProducts) => salesProducts.sale, {
    cascade: true,
    eager: true,
  })
  salesProducts: SalesProducts[];

  @OneToMany(() => SaleCollections, (saleCollection) => saleCollection.sale, {
    eager: true,
    onDelete: 'CASCADE',
  })
  saleCollections: SaleCollections[];

  @Column({ type: 'varchar', length: 10 })
  frequency: 'weekly' | 'biweekly' | 'full';

  @ManyToOne(() => User, (user) => user.order, { eager: true })
  @JoinColumn({ name: 'created_by' })
  createdBy: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updateAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
