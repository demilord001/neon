import { Button } from './Button';
import { EmptyState } from './EmptyState';
import { View } from 'react-native';

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <View style={{ flex: 1 }}>
      <EmptyState title="Something went wrong" message="Please try again when you have a connection." />
      {onRetry && <Button label="Try again" variant="small" onPress={onRetry} />}
    </View>
  );
}
