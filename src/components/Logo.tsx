import Svg, { Path, Rect } from 'react-native-svg';
import { StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { colors, spacing } from '@/theme';
export function Logo({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <View style={styles.row}>
      <Svg accessible accessibilityLabel="Neon logo" height={28} width={28} viewBox="0 0 28 28">
        <Rect fill="none" height={24} rx="8" stroke={colors.primary} strokeWidth="2" width={24} x="2" y="2" />
        <Path
          d="M8 20V8l12 12V8"
          fill="none"
          stroke={colors.primary}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.4"
        />
      </Svg>
      {wordmark && (
        <AppText variant="heading" style={styles.wordmark}>
          Neon.ai
        </AppText>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row' },
  wordmark: { marginLeft: spacing.sm },
});
