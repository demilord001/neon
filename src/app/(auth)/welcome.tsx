import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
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
                  <AppText>{benefit}</AppText>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.legal}>
            <View style={styles.legalText}>
              <AppText variant="small" muted>
                By continuing you agree to the{' '}
              </AppText>
              <Link href="/terms" asChild>
                <Pressable accessibilityLabel="Terms" accessibilityRole="link" style={styles.legalLink}>
                  <AppText variant="small" style={styles.linkText}>
                    Terms
                  </AppText>
                </Pressable>
              </Link>
              <AppText variant="small" muted>
                {' '}
                and{' '}
              </AppText>
              <Link href="/privacy" asChild>
                <Pressable accessibilityLabel="Privacy Policy" accessibilityRole="link" style={styles.legalLink}>
                  <AppText variant="small" style={styles.linkText}>
                    Privacy Policy
                  </AppText>
                </Pressable>
              </Link>
              <AppText variant="small" muted>
                .
              </AppText>
            </View>
          </View>
        </ScrollView>
        <View style={styles.bottomBar}>
          <View pointerEvents="none" style={styles.fade} />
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
  scrollContent: { gap: spacing.xl, paddingBottom: 180 },
  heroCopy: { gap: spacing.lg },
  primaryText: { color: colors.primary },
  section: { gap: spacing.lg },
  stepRow: { flexDirection: 'row', gap: spacing.lg },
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
  stepCopy: { flex: 1, gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  benefits: { gap: spacing.lg },
  benefitRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  benefitDot: { backgroundColor: colors.primary, borderRadius: 4, height: 8, width: 8 },
  legal: { alignItems: 'center', paddingTop: spacing.sm },
  legalText: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  legalLink: { minHeight: 44, justifyContent: 'center' },
  linkText: { color: colors.primary },
  fade: {
    backgroundColor: colors.background,
    height: spacing.lg,
    left: 0,
    opacity: 0.92,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  bottomBar: {
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    gap: spacing.md,
    paddingTop: spacing.lg,
    position: 'relative',
  },
});
