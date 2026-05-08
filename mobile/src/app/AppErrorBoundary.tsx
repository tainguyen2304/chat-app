import React from 'react';
import { Button, Text, View } from 'react-native';

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  errorMessage?: string;
};

export class AppErrorBoundary extends React.PureComponent<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      errorMessage: error instanceof Error ? error.message : 'Unknown error',
    };
  }

  componentDidCatch(error: unknown): void {
    // Step 14 wires this into Sentry/Crashlytics to capture stack traces and breadcrumbs.
    void error;
  }

  private reset = (): void => {
    this.setState({ hasError: false, errorMessage: undefined });
  };

  render(): React.ReactNode {
    if (!this.state.hasError) return this.props.children;

    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 12 }}>
          Something went wrong
        </Text>
        <Text style={{ marginBottom: 16, textAlign: 'center' }}>{this.state.errorMessage}</Text>
        <Button title="Try again" onPress={this.reset} />
      </View>
    );
  }
}
