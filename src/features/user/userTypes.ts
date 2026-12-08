export interface UserProfile {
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
