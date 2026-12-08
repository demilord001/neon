import { StyleSheet, View } from 'react-native';
import { colors, radius } from '@/theme';
export function ProgressBar({ value }: { value: number }) {
  const safe = Math.max(0, Math.min(1, value));
  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 1, now: safe }} style={styles.track}>
      <View style={[styles.fill, { width: `${safe * 100}%` }]} />
    </View>
  );
}
const styles = StyleSheet.create({
  track: { backgroundColor: colors.border, borderRadius: radius.chip, height: 8, overflow: 'hidden' },
  fill: { backgroundColor: colors.primary, borderRadius: radius.chip, height: '100%' },
});
