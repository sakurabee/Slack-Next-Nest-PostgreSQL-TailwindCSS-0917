import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

/**
 * Stores messages (including forwards) that are scheduled to be sent at a future time.
 * The scheduler polls this table and delivers due messages via the socket gateway.
 */
@Entity({ name: 'scheduled_messages' })
export class ScheduledMessage {
    @PrimaryGeneratedColumn()
    id!: number;

    /** The user who scheduled the forward */
    @Column({ type: 'int' })
    sender_id!: number;

    /** Target channel (or DM channel) to send to */
    @Column({ type: 'int' })
    channel_id!: number;

    /** The additional message typed by the forwarder (may be empty) */
    @Column({ type: 'text', default: '' })
    content!: string;

    /**
     * The original message content being forwarded.
     * Null if this is a plain scheduled message (not a forward).
     */
    @Column({ type: 'text', nullable: true, default: null })
    forwarded_content!: string | null;

    /** Original sender display name (for the forwarded attribution line) */
    @Column({ type: 'varchar', length: 255, nullable: true, default: null })
    forwarded_from!: string | null;

    /** When to deliver this message */
    @Column({ type: 'timestamptz' })
    send_at!: Date;

    /** Whether this has been delivered */
    @Column({ type: 'boolean', default: false })
    delivered!: boolean;

    @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'sender_id' })
    sender!: User;

    @CreateDateColumn()
    created_at!: Date;
}
