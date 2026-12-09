import Svg, { Circle, Line, Rect } from 'react-native-svg';
import { StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { colors, spacing } from '@/theme';

export function Logo({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <View style={styles.row}>
      <Svg accessibilityLabel="Neon logo" height={28} width={28} viewBox="0 0 28 28">
        <Rect fill="none" height={24} rx="8" stroke={colors.primary} strokeWidth="2" width={24} x="2" y="2" />
        <Line
          stroke={colors.primary}
          strokeLinecap="round"
          strokeWidth="2.2"
          x1="14"
          x2="14"
          y1="8"
          y2="20"
        />
        <Line
          stroke={colors.primary}
          strokeLinecap="round"
          strokeWidth="2.2"
          x1="8"
          x2="20"
          y1="14"
          y2="14"
        />
        <Line
          stroke={colors.primary}
          strokeLinecap="round"
          strokeWidth="1.6"
          x1="10.5"
          x2="17.5"
          y1="10.5"
          y2="17.5"
        />
        <Line
          stroke={colors.primary}
          strokeLinecap="round"
          strokeWidth="1.6"
          x1="17.5"
          x2="10.5"
          y1="10.5"
          y2="17.5"
        />
        <Circle cx="14" cy="14" fill={colors.primary} r="1.8" />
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
