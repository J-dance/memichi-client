import { ActivityIndicator, View } from 'react-native';

import { Button } from '@/ui/Button';
import { makeStyles } from '@/ui/makeStyles';
import { Text } from '@/ui/Text';
import { useTheme } from '@/ui/useTheme';

export function LoadingScreen() {
  const styles = useStyles();
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <ActivityIndicator
        color={colors.interactive}
        accessibilityLabel="Loading"
      />
    </View>
  );
}

export function ConnectionErrorScreen({ onRetry }: { onRetry: () => void }) {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text variant="title">Can’t reach Memichi</Text>
      <Text tone="muted" style={styles.message}>
        Check your connection and try again.
      </Text>
      <Button label="Try again" onPress={onRetry} />
    </View>
  );
}

const useStyles = makeStyles(({ colors, spacing }) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  message: { textAlign: 'center' },
}));
