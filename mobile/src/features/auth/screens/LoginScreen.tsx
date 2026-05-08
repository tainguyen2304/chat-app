import React from 'react';
import { Button, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { authActions } from '@/features/auth/store/authSlice';
import type { UserId } from '@/features/auth/auth.types';
import type { RootStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store/hooks';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen = (_props: Props): React.JSX.Element => {
  const dispatch = useAppDispatch();

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: '800', marginBottom: 12 }}>ChatApp</Text>
      <Text style={{ color: '#666', marginBottom: 24 }}>
        Step 2 adds full auth (JWT + refresh), form validation, and persistent login.
      </Text>
      <Button
        title="Continue (placeholder)"
        onPress={() =>
          dispatch(
            authActions.setSession({
              userId: 'user_1' as UserId,
              tokens: { accessToken: 'access', refreshToken: 'refresh' },
            }),
          )
        }
      />
    </View>
  );
};
