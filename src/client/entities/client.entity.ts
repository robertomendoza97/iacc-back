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
import { ClientImages } from '../dto/create-client.dto';

@Entity()
export class Client {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('varchar', { name: 'last_name' })
  lastName: string;

  @Column('text', { name: 'phone_number1', nullable: true })
  phoneNumber1: string;

  @Column({ type: 'varchar', length: 3, nullable: true })
  countryCode1: string;

  @Column('text', { name: 'phone_number2', nullable: true })
  phoneNumber2: string;

  @Column({ type: 'varchar', length: 3, nullable: true })
  countryCode2: string;

  @Column('varchar', { unique: true })
  email: string;

  @Column('text', { name: 'home_direction', nullable: true })
  homeDirection: string;

  @Column('varchar')
  profession: string;

  @Column('text', { name: 'work_direction' })
  workDirection: string;

  @Column('varchar', { name: 'id_card' })
  idCard: string;

  @ManyToOne(() => Client, (client) => client.avalados, { nullable: true })
  @JoinColumn({ name: 'guarantor_id' })
  guarantorEntity: Client;

  @Column({ type: 'varchar', name: 'guarantor_id', nullable: true })
  guarantor: string;

  @OneToMany(() => Client, (client) => client.guarantor)
  avalados: Client[];

  @Column('jsonb', {
    default: [],
    transformer: {
      from(value) {
        return JSON.parse(value);
      },
      to(value) {
        return JSON.stringify(value);
      },
    },
  })
  images: ClientImages[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
