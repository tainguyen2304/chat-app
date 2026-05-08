import { QueryClient } from '@tanstack/react-query';

export const createQueryClient = (): QueryClient =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // Chat UIs do frequent background refetches (presence, typing, messages).
        // Keeping a modest staleTime reduces network churn and avoids UI flicker.
        retry: 2,
        staleTime: 30_000,
        gcTime: 5 * 60_000,
      },
      mutations: {
        // Mutations are generally user actions (send message, edit, delete).
        // We do explicit error handling + retry controls per feature.
        retry: 0,
      },
    },
  });
