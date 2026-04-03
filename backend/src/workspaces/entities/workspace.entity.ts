import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    JoinTable,
    ManyToMany,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity({ name: 'workspaces' })
export class Workspace {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 100 })
    name!: string;

    @Column({ type: 'text', nullable: true })
    avatar?: string | null;

    /**
     * The user who created this workspace — workspace admin.
     * We store the FK as a plain @Column so it is always written on INSERT,
     * and also load the full relation when needed.
     */
    @Column({ type: 'int', nullable: true })
    creator_id!: number;

    @ManyToOne(() => User, { nullable: true, eager: false, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'creator_id' })
    creator?: User | null;

    @ManyToMany(() => User, (user) => user.workspaces)
    @JoinTable({
        name: 'workspace-users',
        joinColumn: { name: 'workspace_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'user_id', referencedColumnName: 'id' },
    })
    members!: User[];

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}
