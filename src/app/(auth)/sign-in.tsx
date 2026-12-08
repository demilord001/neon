import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Logo, Screen } from '@/components';
import { spacing } from '@/theme';
export default function SignIn() {
  return (
    <Screen>
      <View style={styles.content}>
        <Logo />
        <AppText variant="title" style={styles.title}>
          Sign in to Neon
        </AppText>
        <AppText muted>Sign-in will be connected in a later section.</AppText>
        <Link href="/step" asChild>
          <Button label="Continue to placeholder" />
        </Link>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({ content: { flex: 1 }, title: { marginBottom: spacing.sm, marginTop: spacing.xxl } });
