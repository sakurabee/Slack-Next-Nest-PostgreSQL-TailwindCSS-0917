import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Channel } from '../../channels/entities/channel.entity';
import { Message } from '../../messages/entities/message.entity';
import { Emoticon } from '../../messages/entities/emoticon.entity';
import { FileEntity } from '../../messages/entities/file.entity';
import { Workspace } from '../../workspaces/entities/workspace.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255, unique: true, collation: 'C' })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  password!: string;

  @Column({ type: 'text', nullable: true })
  avatar?: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  display_name?: string | null;

  /** Presence-style status shown in the UI: online | away | busy | offline */
  @Column({ type: 'varchar', length: 32, default: 'online' })
  status!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  title?: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  name_pronunciation?: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  timezone?: string | null;

  @Column({ type: 'boolean', default: false })
  is_admin!: boolean;

  @ManyToMany(() => Channel, (channel) => channel.members)
  channels!: Channel[];

  @ManyToMany(() => Workspace, (workspace) => workspace.members)
  workspaces!: Workspace[];

  @OneToMany(() => Message, (message) => message.sender)
  sentMessages!: Message[];

  @OneToMany(() => Emoticon, (emoticon) => emoticon.creator)
  emoticons!: Emoticon[];

  @OneToMany(() => FileEntity, (file) => file.creator)
  files!: FileEntity[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
