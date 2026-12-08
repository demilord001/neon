import { Pressable, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { colors, radius, spacing } from '@/theme';
export function OptionCard({
  title,
  description,
  selected = false,
  onPress,
}: {
  title: string;
  description: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={title}
      onPress={onPress}
      style={[styles.card, selected && styles.selected]}
    >
      <AppText variant="heading">{title}</AppText>
      <AppText muted style={styles.description}>
        {description}
      </AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.card,
    borderWidth: 1,
    minHeight: 88,
    padding: spacing.lg,
  },
  selected: { backgroundColor: colors.selectedTint, borderColor: colors.primary },
  description: { marginTop: spacing.sm },
});
