import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { colors, radius, spacing } from '@/theme';
export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  accessibilityLabel,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'small';
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  const small = variant === 'small';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        small ? styles.small : styles.large,
        variant === 'secondary' ? styles.secondary : styles.primary,
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? colors.primary : colors.onPrimary} />
      ) : (
        <AppText variant="label" style={variant === 'secondary' ? styles.secondaryText : styles.primaryText}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: radius.button,
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: spacing.xl,
  },
  large: { height: 52 },
  small: { height: 44 },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: 'transparent', borderColor: colors.outline, borderWidth: 1 },
  primaryText: { color: colors.onPrimary },
  secondaryText: { color: colors.text },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.75 },
});
