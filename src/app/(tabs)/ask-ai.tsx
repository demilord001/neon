import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
export default function AskAiScreen() {
  return (
    <Screen>
      <EmptyState title="Ask AI" message="Your tutor will be available in Section 9." />
    </Screen>
  );
}
