const UserRole = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
  PUBLISHER: 'publisher',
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
