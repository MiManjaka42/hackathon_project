import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { Preference } from '../preferences/preference.entity';

export enum MealCategory {
  BREAKFAST = 'breakfast',
  LUNCH = 'lunch',
  DINNER = 'dinner',
  SNACK = 'snack',
}

export enum PriceRange {
  CHEAP = 'cheap',
  MODERATE = 'moderate',
  EXPENSIVE = 'expensive',
}

export enum PrepTime {
  QUICK = 'quick',
  MEDIUM = 'medium',
  SLOW = 'slow',
}

@Entity('dishes')
export class Dish {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 150 })
  name: string;

  @Column({
    type: 'varchar',
    default: MealCategory.LUNCH,
  })
  category: MealCategory;

  @Column({ length: 50 })
  cuisine: string;

  @Column({
    type: 'varchar',
    default: PriceRange.MODERATE,
  })
  price: PriceRange;

  @Column({
    type: 'varchar',
    default: PrepTime.MEDIUM,
  })
  prepTime: PrepTime;

  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => Preference, (preference) => preference.dish)
  preferences: Preference[];
}
