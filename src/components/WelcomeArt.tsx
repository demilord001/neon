import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, Line, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect, useState } from 'react';

const AnimatedView = Animated.View;

export function WelcomeArt() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const bottomProgress = useSharedValue(0);
  const middleProgress = useSharedValue(0);
  const topProgress = useSharedValue(0);
  const logoOffset = useSharedValue(0);

  useEffect(() => {
    let mounted = true;
    const handleReduceMotion = (enabled: boolean) => {
      if (mounted) setReduceMotion(enabled);
    };
    void AccessibilityInfo.isReduceMotionEnabled().then(handleReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', handleReduceMotion);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      bottomProgress.value = 1;
      middleProgress.value = 1;
      topProgress.value = 1;
      logoOffset.value = 0;
      return;
    }
    bottomProgress.value = withTiming(1, { duration: 420 });
    middleProgress.value = withDelay(140, withTiming(1, { duration: 420 }));
    topProgress.value = withDelay(280, withTiming(1, { duration: 420 }));
    logoOffset.value = withDelay(
      700,
      withRepeat(withSequence(withTiming(-4, { duration: 900 }), withTiming(0, { duration: 900 })), -1),
    );
  }, [bottomProgress, middleProgress, reduceMotion, topProgress, logoOffset]);

  const bottomStyle = useAnimatedStyle(() => ({
    opacity: bottomProgress.value,
    transform: [{ translateY: (1 - bottomProgress.value) * 10 }],
  }));
  const middleStyle = useAnimatedStyle(() => ({
    opacity: middleProgress.value,
    transform: [{ translateY: (1 - middleProgress.value) * 10 }],
  }));
  const topStyle = useAnimatedStyle(() => ({
    opacity: topProgress.value,
    transform: [{ translateY: (1 - topProgress.value) * 10 }],
  }));
  const logoStyle = useAnimatedStyle(() => ({ transform: [{ translateY: logoOffset.value }] }));

  return (
    <View
      accessibilityLabel="Three stacked layers, Learn, Practice and Build, with the Neon.ai logo on top"
      accessibilityRole="image"
      style={styles.container}
    >
      <Svg height="100%" viewBox="0 0 342 220" width="100%">
        <Ellipse cx="171" cy="190" fill="#8B5CF6" opacity="0.18" rx="130" ry="26" />
      </Svg>
      <AnimatedView style={[styles.layer, bottomStyle]}>
        <Svg height="100%" viewBox="0 0 342 220" width="100%">
          <Polygon fill="#241A52" points="81,155 171,200 171,214 81,169" />
          <Polygon fill="#2F2368" points="171,200 261,155 261,169 171,214" />
          <Polygon fill="#3B2D80" points="171,110 261,155 171,200 81,155" />
          <SvgText fill="#B8AEDC" fontFamily="Inter_600SemiBold" fontSize="12" x="272" y="159">
            LEARN
          </SvgText>
        </Svg>
      </AnimatedView>
      <AnimatedView style={[styles.layer, middleStyle]}>
        <Svg height="100%" viewBox="0 0 342 220" width="100%">
          <Polygon fill="#5B3FB5" points="105,117 171,150 171,162 105,129" />
          <Polygon fill="#6F4AD6" points="171,150 237,117 237,129 171,162" />
          <Polygon fill="#8B5CF6" points="171,84 237,117 171,150 105,117" />
          <SvgText fill="#B8AEDC" fontFamily="Inter_600SemiBold" fontSize="12" x="248" y="121">
            PRACTICE
          </SvgText>
        </Svg>
      </AnimatedView>
      <AnimatedView style={[styles.layer, topStyle]}>
        <Svg height="100%" viewBox="0 0 342 220" width="100%">
          <Polygon fill="#0E8FA6" points="129,79 171,100 171,110 129,89" />
          <Polygon fill="#14A8C0" points="171,100 213,79 213,89 171,110" />
          <Polygon fill="#22D3EE" points="171,58 213,79 171,100 129,79" />
          <SvgText fill="#22D3EE" fontFamily="Inter_600SemiBold" fontSize="12" x="224" y="83">
            BUILD
          </SvgText>
        </Svg>
      </AnimatedView>
      <AnimatedView style={[styles.logo, logoStyle]}>
        <Svg height="100%" viewBox="0 0 342 220" width="100%">
          <Circle cx="171" cy="28" fill="#22D3EE" opacity="0.16" r="28" />
          <Line
            stroke="#22D3EE"
            strokeDasharray="2 4"
            strokeLinecap="round"
            strokeWidth="1.5"
            x1="171"
            x2="171"
            y1="46"
            y2="56"
          />
          <Rect fill="#0A0714" height="30" rx="8" stroke="#22D3EE" strokeWidth="2" width="30" x="156" y="13" />
          <Line
            stroke="#22D3EE"
            strokeLinecap="round"
            strokeWidth="2.2"
            x1="171"
            x2="171"
            y1="22"
            y2="34"
          />
          <Line
            stroke="#22D3EE"
            strokeLinecap="round"
            strokeWidth="2.2"
            x1="165"
            x2="177"
            y1="28"
            y2="28"
          />
          <Line
            stroke="#22D3EE"
            strokeLinecap="round"
            strokeWidth="1.6"
            x1="167.5"
            x2="174.5"
            y1="24.5"
            y2="31.5"
          />
          <Line
            stroke="#22D3EE"
            strokeLinecap="round"
            strokeWidth="1.6"
            x1="174.5"
            x2="167.5"
            y1="24.5"
            y2="31.5"
          />
          <Circle cx="171" cy="28" fill="#22D3EE" r="1.8" />
        </Svg>
      </AnimatedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { aspectRatio: 342 / 220, width: '100%' },
  layer: StyleSheet.absoluteFill,
  logo: StyleSheet.absoluteFill,
});
