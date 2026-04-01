import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Message } from './message.entity';
import { User } from '../../users/entities/user.entity';

export type MentionType = 'user' | 'channel' | 'everyone';

@Entity({ name: 'mentions' })
export class Mention {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'int' })
    message_id!: number;

    /** null for @channel / @everyone */
    @Column({ type: 'int', nullable: true })
    mentioned_user_id!: number | null;

    @Column({ type: 'varchar', length: 16 })
    type!: MentionType;

    @Column({ type: 'boolean', default: false })
    is_read!: boolean;

    @ManyToOne(() => Message, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'message_id' })
    message!: Message;

    @ManyToOne(() => User, { nullable: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'mentioned_user_id' })
    mentioned_user!: User | null;

    @CreateDateColumn()
    created_at!: Date;
}
