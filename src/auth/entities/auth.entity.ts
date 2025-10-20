import { User } from 'src/user/entities/user.entity';
import { normalizeText } from 'src/utils/clean-white-spaces';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Auth {
  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column('text', { select: false })
  password: string;

  @Index()
  @Column('text', { unique: true })
  email: string;

  @Column('bool', { default: true })
  isActive: boolean;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;

  @BeforeInsert()
  capitalizeBeforeInsert() {
    this.email = normalizeText(this.email);
  }

  @BeforeUpdate()
  capitalizeBeforeUpdate() {
    this.capitalizeBeforeInsert();
  }
}
