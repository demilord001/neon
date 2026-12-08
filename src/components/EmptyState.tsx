import { View, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { colors, spacing } from '@/theme';
export function EmptyState({ title, message, description }: { title: string; message?: string; description?: string }) {
  return (
    <View style={styles.wrap}>
      <AppText variant="heading">{title}</AppText>
      {(message ?? description) && (
        <AppText muted style={styles.message}>
          {message ?? description}
        </AppText>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, padding: spacing.xl },
  message: { textAlign: 'center', color: colors.textMuted },
});
