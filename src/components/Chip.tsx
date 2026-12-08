import { Pressable, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { colors, radius, spacing } from '@/theme';
export function Chip({
  label,
  selected = false,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected]}
    >
      <AppText variant="small" style={[styles.label, selected && styles.selectedText]}>
        {label}
      </AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    borderColor: colors.outline,
    borderRadius: radius.chip,
    borderWidth: 1,
    minHeight: 44,
    maxWidth: '100%',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  label: { flexShrink: 1 },
  selected: { backgroundColor: colors.selectedTint, borderColor: colors.primary },
  selectedText: { color: colors.primary },
});
