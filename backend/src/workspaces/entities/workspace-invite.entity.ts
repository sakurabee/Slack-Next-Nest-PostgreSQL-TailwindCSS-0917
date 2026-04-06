import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Workspace } from './workspace.entity';

/**
 * Stores invited email addresses per workspace.
 * When a new user registers, their email is checked against this table
 * to determine which workspaces they should be added to.
 */
@Entity({ name: 'workspace_invites' })
export class WorkspaceInvite {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'int' })
    workspace_id!: number;

    @Column({ type: 'varchar', length: 255, collation: 'C' })
    email!: string;

    @ManyToOne(() => Workspace, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'workspace_id' })
    workspace!: Workspace;

    @CreateDateColumn()
    created_at!: Date;
}
