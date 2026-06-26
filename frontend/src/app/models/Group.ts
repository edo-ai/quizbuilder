import {transformUser, User} from './User';

export interface Group {
  id: number;
  name: string;
  users: User[];
}

export function transformGroup(group: Group): Group {
  return {
    ...group,
    users: group.users.map(user => transformUser(user)),
  };
}
