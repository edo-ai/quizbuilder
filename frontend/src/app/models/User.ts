export enum Role {
  ADMIN = "admin",
  STUDENT = "student",
  TEACHER = "teacher"
}

export interface User {
  id: number;
  mail: string;
  role: string;
  token: string | null;
  temp_role: Role | null;
}

export interface UserCreateDTO {
  mail: string;
  password: string;
  role: string;
}

export interface UserUpdateDTO {
  newMail: string;
  newPassword: string;
  newRole: string;
}

export interface UserUpdateInfoDTO {
  oldMail: string,
  newMail: string,
  oldPassword: string,
  newPassword: string
}


// Transform a user object (mapping role)
export function transformUser(user: User): User {
  return {
    ...user,
    role: Role[user.role.toUpperCase() as keyof typeof Role],
    token: null,
    temp_role: null,
  };
}


export interface LoginDTO {
  token: string;
  user: AutoLoginDTO;
}

export interface AutoLoginDTO {
  id: number;
  mail: string;
  role: string;
}
