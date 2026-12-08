import { View, StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';
export function Skeleton({ width = '100%', height = 20 }: { width?: number | `${number}%`; height?: number }) {
  return <View accessibilityLabel="Loading" style={[styles.base, { width, height }]} />;
}
const styles = StyleSheet.create({
  base: { backgroundColor: colors.surface, borderRadius: radius.button, opacity: 0.7 },
});
