import { Auth } from 'src/auth/entities/auth.entity';
import { Order } from 'src/order/entities/order.entity';
import { normalizeText } from 'src/utils/clean-white-spaces';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  DeleteDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  name: string;

  @Column('text')
  last_name: string;

  @Column({ type: 'varchar', length: 15 })
  phone: string;

  @Column('date')
  birthdate: string;

  @Column()
  gender: string;

  @Column({ name: 'indentity_card' })
  identityCard: string;

  @Column('varchar', { array: true })
  role: string[];

  @Column({ type: 'varchar', length: 3 })
  countryCode: string;

  @OneToOne(() => Auth, (auth) => auth.user, {
    cascade: true,
  })
  auth?: Auth;

  @OneToMany(() => Order, (order) => order.receivedBy)
  order?: Order;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;

  @BeforeInsert()
  capitalizeBeforeInsert() {
    this.name = normalizeText(this.name, true);
    this.last_name = normalizeText(this.last_name, true);
    this.phone = normalizeText(this.phone);
    this.identityCard = normalizeText(this.identityCard);
    this.role = this.role.map((r) => r.toLowerCase().trim());
  }

  @BeforeUpdate()
  capitalizeBeforeUpdate() {
    this.capitalizeBeforeInsert();
  }
}
