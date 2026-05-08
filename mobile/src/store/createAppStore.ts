import { configureStore } from '@reduxjs/toolkit';

import { rootReducer } from '@/store/rootReducer';

export const createAppStore = () => {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        // In chat apps we often keep non-serializable values out of Redux state,
        // but Redux Toolkit's serializableCheck can still get noisy with certain
        // navigation or native-adapter payloads. We rely on TypeScript + patterns
        // (and keep sockets/query caches outside Redux) instead of this runtime check.
        serializableCheck: false,
        immutableCheck: true,
      }),
  });

  return store;
};

export type AppStore = ReturnType<typeof createAppStore>;
export type AppDispatch = AppStore['dispatch'];
