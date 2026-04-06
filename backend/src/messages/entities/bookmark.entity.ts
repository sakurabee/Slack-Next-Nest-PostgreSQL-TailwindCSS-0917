import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from 'typeorm';
import { Message } from './message.entity';
import { User } from '../../users/entities/user.entity';

/** One bookmark per user per message. */
@Entity({ name: 'bookmarks' })
@Unique(['user_id', 'message_id'])
export class Bookmark {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'int' })
    user_id!: number;

    @Column({ type: 'int' })
    message_id!: number;

    @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user!: User;

    @ManyToOne(() => Message, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'message_id' })
    message!: Message;

    @CreateDateColumn()
    created_at!: Date;
}
