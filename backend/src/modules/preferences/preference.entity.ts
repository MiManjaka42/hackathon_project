import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Dish } from '../dishes/dish.entity';

export enum UserAction {
  ACCEPTED = 'accepted',
  REJECTED_NOT_INTERESTED = 'rejected_not_interested',
  REJECTED_TOO_EXPENSIVE = 'rejected_too_expensive',
  REJECTED_TOO_SLOW = 'rejected_too_slow',
}

@Entity('preferences')
export class Preference {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  dishId: string;

  @Column({
    type: 'varchar',
  })
  action: UserAction;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.preferences, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Dish, (dish) => dish.preferences, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'dishId' })
  dish: Dish;
}
