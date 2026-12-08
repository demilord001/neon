import { Text, TextProps, StyleSheet } from 'react-native';
import { colors, typeStyles } from '@/theme';
type Variant = keyof typeof typeStyles;
export function AppText({
  variant = 'body',
  muted = false,
  style,
  ...props
}: TextProps & { variant?: Variant; muted?: boolean }) {
  return <Text accessible style={[styles.base, typeStyles[variant], muted && styles.muted, style]} {...props} />;
}
const styles = StyleSheet.create({ base: { color: colors.text }, muted: { color: colors.textMuted } });
