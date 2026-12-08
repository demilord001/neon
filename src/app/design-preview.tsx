import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Button,
  Card,
  Chip,
  EmptyState,
  ErrorState,
  Logo,
  OptionCard,
  ProgressBar,
  Skeleton,
  Screen,
} from '@/components';
import { spacing } from '@/theme';
export default function DesignPreview() {
  if (!__DEV__) return null;
  return (
    <Screen scroll>
      <AppText variant="title">Design Preview</AppText>
      <Logo />
      <AppText variant="heading">Typography</AppText>
      <AppText variant="display">Display</AppText>
      <AppText variant="title">Title</AppText>
      <AppText variant="heading">Heading</AppText>
      <AppText>Body text</AppText>
      <AppText variant="small" muted>
        Muted small text
      </AppText>
      <View style={styles.row}>
        <Button label="Primary" />
        <Button label="Secondary" variant="secondary" />
        <Button label="Small" variant="small" />
      </View>
      <Card>
        <AppText variant="heading">Default card</AppText>
      </Card>
      <Card highlighted>
        <AppText variant="heading">Highlighted card</AppText>
      </Card>
      <ProgressBar value={0.65} />
      <View style={styles.row}>
        <Chip label="Default" />
        <Chip label="Selected" selected />
      </View>
      <OptionCard title="Option title" description="A selectable option card." selected />
      <EmptyState title="Empty state" />
      <ErrorState />
      <Skeleton height={32} />
    </Screen>
  );
}
const styles = StyleSheet.create({ row: { gap: spacing.sm, marginVertical: spacing.md } });
