import User from "./user";

type Channel = {
  id?: string;
  name: string;
  creator: User;
  channelMembers: User[];
  isDM: boolean;
}

export default Channel;