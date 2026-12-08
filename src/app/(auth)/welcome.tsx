import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Logo, Screen } from '@/components';
import { spacing } from '@/theme';
export default function Welcome() {
  return (
    <Screen>
      <View style={styles.content}>
        <Logo />
        <AppText variant="display" style={styles.title}>
          Learn anything.{'\n'}Build everything.
        </AppText>
        <AppText muted>Personalised learning for the things you want to understand and make.</AppText>
        <View style={styles.actions}>
          <Link href="/sign-in" asChild>
            <Button label="Get started" />
          </Link>
          <Link href="/sign-in" asChild>
            <Button label="I already have an account" variant="secondary" />
          </Link>
        </View>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center' },
  title: { marginBottom: spacing.lg, marginTop: spacing.xxl },
  actions: { gap: spacing.md, marginTop: spacing.xxl },
});
