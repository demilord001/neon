import { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
export function Card({ children, highlighted = false }: PropsWithChildren<{ highlighted?: boolean }>) {
  return <View style={[styles.card, highlighted && styles.highlighted]}>{children}</View>;
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.card,
    borderWidth: 1,
    padding: spacing.lg,
  },
  highlighted: { borderColor: colors.primary },
});
