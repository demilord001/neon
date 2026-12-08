import { Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppText, Button, Card, Chip, Logo, Screen } from '@/components';
import { WelcomeArt } from '@/components/WelcomeArt';
import { colors, radius, spacing } from '@/theme';

const steps = [
  { number: '1', title: 'Tell us your level', description: 'Pick your class, course or goal in under a minute.' },
  {
    number: '2',
    title: 'Get your course',
    description: 'Neon.ai builds your lessons, with clear AI-written notes and a quiz in each one.',
  },
  { number: '3', title: 'Learn with your tutor', description: 'Ask questions anytime and practise until it sticks.' },
] as const;
const learnerGroups = ['SS1 to SS3', 'University', 'Skills and careers', 'Your own goal'] as const;
const benefits = [
  'A course shaped to you, not a one-size-fits-all video',
  'Notes you can revise from, saved in one place',
  'Lightweight, so it works well on slow connections',
] as const;

export default function Welcome() {
  return (
    <Screen>
      <View style={styles.screenContent}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Logo wordmark />
          <WelcomeArt />
          <View style={styles.heroCopy}>
            <AppText accessibilityRole="header" variant="display">
              Learn anything.{'\n'}
              <AppText variant="display" style={styles.primaryText}>
                Build everything.
              </AppText>
            </AppText>
            <AppText muted>
              A course made for your level, AI notes to revise from, and a tutor you can ask anytime.
            </AppText>
          </View>
          <View style={styles.section}>
            <AppText variant="title">How it works</AppText>
            {steps.map((step) => (
              <Card key={step.number}>
                <View style={styles.stepRow}>
                  <View accessibilityLabel={`Step ${step.number}`} style={styles.stepNumber}>
                    <AppText variant="label" style={styles.primaryText}>
                      {step.number}
                    </AppText>
                  </View>
                  <View style={styles.stepCopy}>
                    <AppText variant="heading">{step.title}</AppText>
                    <AppText muted>{step.description}</AppText>
                  </View>
                </View>
              </Card>
            ))}
          </View>
          <View style={styles.section}>
            <AppText variant="title">Made for every learner</AppText>
            <View style={styles.chips}>
              {learnerGroups.map((group) => (
                <Chip key={group} label={group} />
              ))}
            </View>
          </View>
          <View style={styles.section}>
            <AppText variant="title">Why Neon.ai</AppText>
            <View style={styles.benefits}>
              {benefits.map((benefit) => (
                <View key={benefit} style={styles.benefitRow}>
                  <View accessibilityLabel="Benefit" style={styles.benefitDot} />
                  <AppText style={styles.benefitText}>{benefit}</AppText>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.legal}>
            <AppText variant="small" muted style={styles.legalText}>
              By continuing you agree to the{' '}
              <Link href="/terms" accessibilityLabel="Terms" accessibilityRole="link" style={styles.linkText}>
                Terms
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy"
                accessibilityLabel="Privacy Policy"
                accessibilityRole="link"
                style={styles.linkText}
              >
                Privacy Policy
              </Link>
              .
            </AppText>
          </View>
        </ScrollView>
        <View style={styles.bottomBar}>
          <LinearGradient pointerEvents="none" colors={['transparent', colors.background]} style={styles.fade} />
          <Link href="/sign-in" asChild>
            <Button label="Continue with Google" accessibilityLabel="Continue with Google" />
          </Link>
          <Link href="/sign-in" asChild>
            <Button label="Continue with email" variant="secondary" accessibilityLabel="Continue with email" />
          </Link>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screenContent: { flex: 1 },
  scrollContent: { gap: spacing.xl, paddingBottom: 220 },
  heroCopy: { gap: spacing.lg },
  primaryText: { color: colors.primary },
  section: { gap: spacing.lg },
  stepRow: { flexDirection: 'row', gap: spacing.lg, minWidth: 0 },
  stepNumber: {
    alignItems: 'center',
    backgroundColor: colors.selectedTint,
    borderColor: colors.primary,
    borderRadius: radius.chip,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  stepCopy: { flex: 1, flexShrink: 1, gap: spacing.sm, minWidth: 0 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  benefits: { gap: spacing.lg },
  benefitRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md, minWidth: 0 },
  benefitDot: { backgroundColor: colors.primary, borderRadius: 4, flexShrink: 0, height: 8, width: 8 },
  benefitText: { flex: 1, flexShrink: 1, minWidth: 0 },
  legal: { alignItems: 'center', paddingTop: spacing.sm },
  legalText: { textAlign: 'center' },
  linkText: { color: colors.primary },
  fade: {
    height: spacing.xxl,
    left: 0,
    position: 'absolute',
    right: 0,
    top: -spacing.xxl,
  },
  bottomBar: {
    backgroundColor: colors.background,
    gap: spacing.md,
    paddingTop: spacing.lg,
    position: 'relative',
  },
});
