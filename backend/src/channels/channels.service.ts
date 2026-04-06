import { Injectable } from '@nestjs/common';
import { ChannelCrudService } from './services/channel-crud.service';
import { ChannelDmService } from './services/channel-dm.service';
import { ChannelMemberService } from './services/channel-member.service';
import { CreateChannelDto } from './dto/create-channel.dto';

@Injectable()
export class ChannelsService {
  constructor(
    private readonly crud: ChannelCrudService,
    private readonly dm: ChannelDmService,
    private readonly memberSvc: ChannelMemberService,
  ) { }

  createChannel = (dto: CreateChannelDto, creatorId: number) => this.crud.createChannel(dto, creatorId);
  findChannelsForUser = (uid: number, wsId: number) => this.crud.findChannelsForUser(uid, wsId);
  deleteChannel = (id: number, rid: number) => this.crud.deleteChannel(id, rid);
  renameChannel = (id: number, name: string, rid: number) => this.crud.renameChannel(id, name, rid);

  createOrGetDirectMessage = (uid: number, peer: number, wsId: number) => this.dm.createOrGetDirectMessage(uid, peer, wsId);

  addMember = (cId: number, uid: number, rid: number) => this.memberSvc.addMember(cId, uid, rid);
  removeMember = (cId: number, uid: number, rid: number) => this.memberSvc.removeMember(cId, uid, rid);
  getChannelMembers = (cId: number) => this.memberSvc.getChannelMembers(cId);
}
