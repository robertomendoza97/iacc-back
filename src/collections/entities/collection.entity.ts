import { Sale } from 'src/sales/entities/sale.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export class Collection {}

@Entity('sale_collections')
export class SaleCollections {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'commited_date', type: 'timestamptz' })
  commitedDate: string;

  @Column({ name: 'payment_date', type: 'timestamptz', nullable: true })
  paymentDate: string;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  amount: number;

  @Column('varchar')
  type: 'initial' | 'quote' | 'full';

  @Column({ type: 'varchar', default: 'USD' })
  currency: string;

  @ManyToOne(() => Sale, { onDelete: 'CASCADE' })
  @JoinColumn()
  sale: Sale;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updateAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
