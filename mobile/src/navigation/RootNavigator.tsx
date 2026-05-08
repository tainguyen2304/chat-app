import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import type { RootStackParamList } from '@/navigation/types';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { SplashScreen } from '@/features/auth/screens/SplashScreen';
import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { useAppSelector } from '@/store/hooks';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = (): React.JSX.Element => {
  const authStatus = useAppSelector((s) => s.auth.status);

  if (authStatus === 'unknown') return <SplashScreen />;

  return (
    // NavigationContainer owns navigation state, deep linking, and back handling.
    <NavigationContainer>
      // Native-stack uses platform-native transitions and is typically faster
      // than JS-driven stacks for large apps.
      <Stack.Navigator>
        {authStatus === 'unauthenticated' ? (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        ) : (
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Chats' }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
