import { normalizeText } from 'src/utils/clean-white-spaces';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SubCategory } from './sub-category.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column('text', { unique: true })
  name: string;

  @OneToMany(() => SubCategory, (subCategory) => subCategory.category, {
    eager: true,
  })
  subCategories: SubCategory[];

  @BeforeInsert()
  formatNameBeforeInsert() {
    this.name = normalizeText(this.name, true);
  }

  @BeforeUpdate()
  formatNameBeforeUpdate() {
    this.formatNameBeforeInsert();
  }
}
