import { Component, ErrorInfo, PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { Button } from './Button';
import { colors, spacing } from '@/theme';
type State = { hasError: boolean };
export class ErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(): State {
    return { hasError: true };
  }
  componentDidCatch(_error: Error, _info: ErrorInfo) {
    /* Intentionally silent in the app shell. */
  }
  render() {
    if (this.state.hasError)
      return (
        <View style={styles.container}>
          <AppText variant="title">Neon needs a moment</AppText>
          <AppText muted style={styles.text}>
            We could not load this screen. Please try again.
          </AppText>
          <Button label="Try again" onPress={() => this.setState({ hasError: false })} />
        </View>
      );
    return this.props.children;
  }
}
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  text: { marginBottom: spacing.xl, marginTop: spacing.sm, textAlign: 'center' },
});
