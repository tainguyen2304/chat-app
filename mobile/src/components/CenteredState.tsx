import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

type Props =
  | { variant: 'loading'; title?: string }
  | { variant: 'empty'; title: string }
  | { variant: 'error'; title: string };

export const CenteredState = (props: Props): React.JSX.Element => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      {props.variant === 'loading' ? <ActivityIndicator /> : null}
      <Text style={{ marginTop: 12, textAlign: 'center' }}>
        {'title' in props ? props.title : ''}
      </Text>
    </View>
  );
};
