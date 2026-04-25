import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Preference } from '../preferences/preference.entity';

export enum BudgetLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({
    type: 'varchar',
    default: BudgetLevel.MEDIUM,
  })
  budget: BudgetLevel;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Preference, (preference) => preference.user)
  preferences: Preference[];
}
