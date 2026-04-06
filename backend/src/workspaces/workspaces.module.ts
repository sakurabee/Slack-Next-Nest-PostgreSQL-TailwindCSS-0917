import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Workspace } from './entities/workspace.entity';
import { WorkspaceInvite } from './entities/workspace-invite.entity';
import { WorkspaceMemberSuspension } from './entities/workspace-member-suspension.entity';
import { User } from '../users/entities/user.entity';
import { Channel } from '../channels/entities/channel.entity';
import { WorkspacesService } from './workspaces.service';
import { WorkspacesController } from './workspaces.controller';
import { WorkspaceMembersController } from './workspace-members.controller';
import { WorkspaceCrudService } from './services/workspace-crud.service';
import { WorkspaceMemberService } from './services/workspace-member.service';
import { WorkspaceRestrictionService } from './services/workspace-restriction.service';

@Module({
    imports: [TypeOrmModule.forFeature([Workspace, WorkspaceInvite, WorkspaceMemberSuspension, User, Channel])],
    controllers: [WorkspacesController, WorkspaceMembersController],
    providers: [WorkspacesService, WorkspaceCrudService, WorkspaceMemberService, WorkspaceRestrictionService],
    exports: [WorkspacesService],
})
export class WorkspacesModule { }
