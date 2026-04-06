import { Injectable } from '@nestjs/common';
import { WorkspaceCrudService } from './services/workspace-crud.service';
import { WorkspaceMemberService } from './services/workspace-member.service';
import { WorkspaceRestrictionService } from './services/workspace-restriction.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { RestrictionFlag } from './entities/workspace-member-suspension.entity';

@Injectable()
export class WorkspacesService {
    constructor(
        private readonly crud: WorkspaceCrudService,
        private readonly member: WorkspaceMemberService,
        private readonly restriction: WorkspaceRestrictionService,
    ) { }

    create = (dto: CreateWorkspaceDto, creatorId: number) => this.crud.create(dto, creatorId);
    findOne = (id: number) => this.crud.findOne(id);
    findAll = () => this.crud.findAll();
    findByEmail = (email: string) => this.crud.findByEmail(email);
    updateWorkspace = (id: number, rid: number, name?: string, avatar?: string | null) => this.crud.updateWorkspace(id, rid, name, avatar);
    deleteWorkspace = (id: number) => this.crud.deleteWorkspace(id);
    updateCreatorProfile = (wsId: number, cId: number, dn: string, av?: string | null) => this.crud.updateCreatorProfile(wsId, cId, dn, av);
    getChannels = (wsId: number) => this.crud.getChannels(wsId);

    addMember = (wsId: number, uid: number) => this.member.addMember(wsId, uid);
    removeMember = (wsId: number, uid: number) => this.member.removeMember(wsId, uid);
    getMembers = (wsId: number) => this.member.getMembers(wsId);
    getMembersWithStatus = (wsId: number) => this.member.getMembersWithStatus(wsId);
    inviteMembers = (wsId: number, emails: string[]) => this.member.inviteMembers(wsId, emails);
    processInvitesForNewUser = (uid: number, email: string) => this.member.processInvitesForNewUser(uid, email);
    isEmailInvited = (wsId: number, email: string) => this.member.isEmailInvited(wsId, email);

    setRestrictions = (wsId: number, uid: number, flags: number, dur: number | null) => this.restriction.setRestrictions(wsId, uid, flags, dur);
    blockMember = (wsId: number, uid: number, dur: number | null) => this.restriction.blockMember(wsId, uid, dur);
    unblockMember = (wsId: number, uid: number) => this.restriction.unblockMember(wsId, uid);
    isMemberSuspended = (wsId: number, uid: number) => this.restriction.isMemberSuspended(wsId, uid);
    toggleSuspendMember = (wsId: number, uid: number) => this.restriction.toggleSuspendMember(wsId, uid);
    isActionBlocked = (wsId: number, uid: number, flag: RestrictionFlag) => this.restriction.isActionBlocked(wsId, uid, flag);
}
