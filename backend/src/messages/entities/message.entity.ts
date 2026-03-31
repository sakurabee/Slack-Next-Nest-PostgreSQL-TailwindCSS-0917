import { Channel } from '../../channels/entities/channel.entity';
import { User } from '../../users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Emoticon } from './emoticon.entity';
import { FileEntity } from './file.entity';

@Entity({ name: 'messages' })
export class Message {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  sender_id!: number;

  @Column({ type: 'int' })
  channel_id!: number;

  @Column({ type: 'int', nullable: true })
  parent_id!: number | null;

  @Column({ type: 'text' })
  content!: string;

  @ManyToOne(() => User, (user) => user.sentMessages, { nullable: false })
  @JoinColumn({ name: 'sender_id' })
  sender!: User;

  @ManyToOne(() => Channel, (channel) => channel.messages, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'channel_id' })
  channel!: Channel;

  @OneToMany(() => Emoticon, (emoticon) => emoticon.message)
  emoticons!: Emoticon[];

  @OneToMany(() => FileEntity, (file) => file.message)
  files!: FileEntity[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
