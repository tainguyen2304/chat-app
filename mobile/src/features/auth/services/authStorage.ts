import { z } from 'zod';

import type { PersistedSession } from '@/features/auth/auth.types';
import { storage } from '@/services/storage/mmkv';

const sessionKey = 'auth.session.v1';

const persistedSessionSchema = z.object({
  userId: z.string(),
  tokens: z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
  }),
});

export const authStorage = {
  getSession(): PersistedSession | null {
    // Zod acts as a runtime schema boundary. This prevents crashes when storage
    // becomes corrupted or app versions change the persisted shape.
    const raw = storage.getString(sessionKey);
    if (!raw) return null;

    const parsed = persistedSessionSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return null;
    return parsed.data as PersistedSession;
  },

  setSession(session: PersistedSession): void {
    storage.set(sessionKey, JSON.stringify(session));
  },

  clearSession(): void {
    storage.delete(sessionKey);
  },
} as const;
