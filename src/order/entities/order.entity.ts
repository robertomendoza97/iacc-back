import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderDetails } from './order-details.entity';
import { User } from 'src/user/entities/user.entity';

@Entity()
export class Order {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'order_date', type: 'timestamptz' })
  orderDate: string;

  @Column({ name: 'receipt_date', type: 'timestamptz', nullable: true })
  receiptDate: string;

  @Column({ type: 'varchar', length: 100 })
  provider: string;

  @Column({ type: 'varchar', length: 20 })
  state: 'pending' | 'received' | 'canceled';

  @ManyToOne(() => User, (user) => user.order)
  @JoinColumn({ name: 'received_by' })
  receivedBy: User;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: string;

  @OneToMany(() => OrderDetails, (orderDetail) => orderDetail.orderId, {
    eager: true,
  })
  orderDetail: OrderDetails[];
}
