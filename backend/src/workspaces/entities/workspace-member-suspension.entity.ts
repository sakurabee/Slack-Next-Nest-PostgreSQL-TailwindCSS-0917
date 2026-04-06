import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from 'typeorm';
import { Workspace } from './workspace.entity';
import { User } from '../../users/entities/user.entity';

/**
 * Restriction flags — stored as a bitmask in the `flags` column.
 * Multiple restrictions can be active simultaneously.
 */
export enum RestrictionFlag {
    /** Block everything (channel chat + DM + channel creation) */
    ALL = 1,
    /** Block sending messages in channels */
    CHANNEL_CHAT = 2,
    /** Block sending DMs */
    DM = 4,
    /** Block creating new channels */
    CHANNEL_CREATE = 8,
}

/** Returns true if the given flag is set in the bitmask */
export function hasFlag(flags: number, flag: RestrictionFlag): boolean {
    return (flags & flag) !== 0;
}

/** Returns true if the user is effectively blocked from the given action */
export function isActionBlocked(flags: number, flag: RestrictionFlag): boolean {
    return hasFlag(flags, RestrictionFlag.ALL) || hasFlag(flags, flag);
}

@Entity({ name: 'workspace_member_suspensions' })
@Unique(['workspace_id', 'user_id'])
export class WorkspaceMemberSuspension {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'int' })
    workspace_id!: number;

    @Column({ type: 'int' })
    user_id!: number;

    /**
     * Bitmask of active RestrictionFlag values.
     * 0 = no restrictions (row should be deleted).
     */
    @Column({ type: 'int', default: 0 })
    flags!: number;

    /** Null = restricted indefinitely; set = auto-expires at this timestamp */
    @Column({ type: 'timestamptz', nullable: true, default: null })
    expires_at!: Date | null;

    @ManyToOne(() => Workspace, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'workspace_id' })
    workspace!: Workspace;

    @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user!: User;

    @CreateDateColumn()
    suspended_at!: Date;
}
