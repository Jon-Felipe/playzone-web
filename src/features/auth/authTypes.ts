const UserRole = {
  ADMIN: 'ADMIN',
  USER: 'USER',
} as const;

const UserStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  gamerTag: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  publisherId: string | null;
  profile: AuthUserProfile | null;
}

export interface AuthUserProfile {
  id: string;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  coverUrl: string | null;
  bio: string | null;
  country: string | null;
  level: number;
  xp: number;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  gamerTag: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export type RegisterResponse = LoginResponse;
