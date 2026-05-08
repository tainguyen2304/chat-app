import type { ExpoConfig, ConfigContext } from 'expo/config';

type AppEnv = 'development' | 'staging' | 'production';

// Expo reads this config at build/start time and injects "extra" into the app.
// This is the safest cross-platform way to do environment config in RN without
// relying on Node globals at runtime.
const appEnv = (process.env.APP_ENV ?? 'development') as AppEnv;

const getApiBaseUrl = (): string => {
  const explicit = process.env.API_BASE_URL?.trim();
  if (explicit) return explicit;
  if (appEnv === 'production') return 'https://api.example.com';
  if (appEnv === 'staging') return 'https://staging-api.example.com';
  return 'http://localhost:3000';
};

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'ChatApp',
  slug: config.slug ?? 'chat-app',
  scheme: 'chatapp',
  extra: {
    appEnv,
    apiBaseUrl: getApiBaseUrl(),
    sentryDsn: process.env.SENTRY_DSN ?? '',
  },
});
