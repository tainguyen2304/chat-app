import React, { useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as ReduxProvider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';

import { createAppStore } from '@/store/createAppStore';
import { createQueryClient } from '@/services/query/createQueryClient';
import { AppErrorBoundary } from '@/app/AppErrorBoundary';
import { AppBootstrap } from '@/app/AppBootstrap';
import { RootNavigator } from '@/navigation/RootNavigator';

export default function App(): React.JSX.Element {
  // Store/QueryClient must be stable for the whole app lifetime.
  // Re-creating them would reset caches and can cause render cascades.
  const store = useMemo(() => createAppStore(), []);
  const queryClient = useMemo(() => createQueryClient(), []);

  return (
    // GestureHandlerRootView is required for gesture-handler to work reliably
    // and prevents hard-to-debug native crashes on some Android versions.
    <GestureHandlerRootView style={{ flex: 1 }}>
      // SafeAreaProvider centralizes safe-area insets (notches/home indicator).
      <SafeAreaProvider>
        <ReduxProvider store={store}>
          <QueryClientProvider client={queryClient}>
            <AppErrorBoundary>
              <StatusBar style="auto" />
              <AppBootstrap>
                <RootNavigator />
              </AppBootstrap>
            </AppErrorBoundary>
          </QueryClientProvider>
        </ReduxProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
