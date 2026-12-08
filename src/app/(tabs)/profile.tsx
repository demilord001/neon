import { Link } from 'expo-router';
import { EmptyState, Screen } from '@/components';
export default function Profile() {
  return (
    <Screen>
      <EmptyState title="Profile" description="Your profile and settings will appear here." />
      {__DEV__ && <Link href="/design-preview">Open Design Preview</Link>}
    </Screen>
  );
}
