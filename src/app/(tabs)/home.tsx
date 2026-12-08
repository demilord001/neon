import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
export default function HomeScreen() {
  return (
    <Screen>
      <EmptyState title="Home" message="Your dashboard will appear here once learning data exists." />
    </Screen>
  );
}
