import { User } from '../../users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Message } from './message.entity';

@Entity({ name: 'emoticons' })
export class Emoticon {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  code!: number;

  @Column({ type: 'int' })
  message_id!: number;

  @Column({ type: 'int' })
  creator_id!: number;

  @ManyToOne(() => Message, (message) => message.emoticons, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'message_id' })
  message!: Message;

  @ManyToOne(() => User, (user) => user.emoticons, { nullable: false })
  @JoinColumn({ name: 'creator_id' })
  creator!: User;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
