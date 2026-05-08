import React from 'react';
import { Text, View } from 'react-native';

export const HomeScreen = (): React.JSX.Element => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 8 }}>Conversation list</Text>
      <Text style={{ color: '#666', textAlign: 'center' }}>
        Step 6 adds pagination, unread counts, pinning, search, and optimistic updates.
      </Text>
    </View>
  );
};
