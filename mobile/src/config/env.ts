import Constants from 'expo-constants';

type AppEnv = 'development' | 'staging' | 'production';

type Extra = {
  appEnv: AppEnv;
  apiBaseUrl: string;
  sentryDsn: string;
};

// Expo embeds "extra" at build time. Reading from Constants avoids depending on
// `process.env` at runtime (which isn't guaranteed in RN).
const extra = (Constants.expoConfig?.extra ?? {}) as Partial<Extra>;

export const env = {
  appEnv: (extra.appEnv ?? 'development') as AppEnv,
  apiBaseUrl: extra.apiBaseUrl ?? 'http://localhost:3000',
  sentryDsn: extra.sentryDsn ?? '',
} as const;
