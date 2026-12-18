import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { makeStyles } from '@/ui/makeStyles';
import { Text } from '@/ui/Text';

type AuthScreenProps = {
  title: string;
  /** The form's fields. */
  children: ReactNode;
  /** Shown between the fields and the actions, for a problem with the whole form. */
  error?: string | undefined;
  /** The submit button and any links below it. */
  actions: ReactNode;
};

/** Centred, width-limited column for the signed-out forms. */
export function AuthScreen({
  title,
  children,
  error,
  actions,
}: AuthScreenProps) {
  const styles = useStyles();
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.column}>
        <Text variant="heading" role="heading">
          {title}
        </Text>
        {children}
        {error ? (
          <Text tone="danger" role="alert">
            {error}
          </Text>
        ) : null}
        {actions}
      </View>
    </ScrollView>
  );
}

const useStyles = makeStyles(({ colors, spacing }) => ({
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  column: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    gap: spacing.md,
  },
}));
