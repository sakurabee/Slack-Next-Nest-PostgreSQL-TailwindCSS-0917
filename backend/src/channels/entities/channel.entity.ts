import { User } from '../../users/entities/user.entity';
import { Message } from '../../messages/entities/message.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/** Legacy tenant scope; kept as a column for existing rows / uniqueness. No Workspace entity. */
export const DEFAULT_CHANNEL_SCOPE_ID = 1;

@Entity({ name: 'channels' })
export class Channel {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 80 })
  name!: string;

  @Column({ type: 'boolean', default: false })
  isPrivate!: boolean;

  @Column({ type: 'boolean', default: false })
  isDM!: boolean;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'creator_id' })
  creator!: User;

  @Column({ type: 'int', default: DEFAULT_CHANNEL_SCOPE_ID })
  workspace_id!: number;

  @ManyToMany(() => User, (user) => user.channels)
  @JoinTable({
    name: 'channel-users',
    joinColumn: {
      name: 'channel_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'user_id',
      referencedColumnName: 'id',
    },
  })
  members!: User[];

  @OneToMany(() => Message, (message) => message.channel)
  messages!: Message[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
