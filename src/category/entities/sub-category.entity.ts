import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Category } from './category.entity';
import { normalizeText } from 'src/utils/clean-white-spaces';

@Entity()
export class SubCategory {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column('text', { unique: true })
  name: string;

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'fk_category' })
  category: Category;

  @Column({ name: 'fk_category', type: 'int' })
  fkCategory: number;

  @Column('text', { array: true, default: [] })
  groups: string[];

  @BeforeInsert()
  formatFieldsBeforeInsert() {
    this.name = normalizeText(this.name, true);
    if (this.groups?.length > 0) {
      this.groups = this.groups.map((group) => normalizeText(group, true));
    }
  }

  @BeforeUpdate()
  formatFieldsBeforeUpdate() {
    this.formatFieldsBeforeInsert();
  }
}
