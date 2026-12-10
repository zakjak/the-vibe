export type User = {
  id: string;
  email?: string | null;
  name?: string | null;
  isAdmin?: boolean | null;
  isLeader?: boolean | null;
  image?: string | null;
  emailVerified?: boolean;
  position?: string;
  bio: string;
  totalArticles?: number | undefined;
  fb?: string;
  twitter?: string;
  linkedIn?: string;
};

export type Session = {
  user: User;
  userId: string;
};

export type UserInfo = {
  postion?: string;
  bio: string;
  twitter?: string;
  fb?: string;
  linkedIn?: string;
};

export type SocialProps = {
  fb: string;
  twitter: string;
  linkedIn: string;
};
