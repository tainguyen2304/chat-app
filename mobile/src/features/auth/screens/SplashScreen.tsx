import React from 'react';
import { ActivityIndicator, View } from 'react-native';

export const SplashScreen = (): React.JSX.Element => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator />
    </View>
  );
};
