import type { Brand } from '@/types/brand';

export type UserId = Brand<string, 'UserId'>;

export type TokenPair = {
  accessToken: string;
  refreshToken: string;
};

export type PersistedSession = {
  userId: UserId;
  tokens: TokenPair;
};
