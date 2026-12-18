import { type Ref, useState } from 'react';
import {
  TextInput,
  type TextInputInstance,
  type TextInputProps,
  View,
} from 'react-native';

import { makeStyles } from './makeStyles';
import { Text } from './Text';
import { useTheme } from './useTheme';

type InputProps = Omit<TextInputProps, 'style'> & {
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  ref?: Ref<TextInputInstance>;
};

export function Input({
  label,
  hint,
  error,
  ref,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const { colors } = useTheme();
  const styles = useStyles();
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text variant="label" tone="muted">
        {label}
      </Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={hint}
        aria-invalid={!!error}
        placeholderTextColor={colors.textMuted}
        {...props}
        ref={ref}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          styles.input,
          !!error && styles.invalid,
          focused && styles.focused,
        ]}
      />
      {hint ? (
        <Text variant="caption" tone="muted">
          {hint}
        </Text>
      ) : null}
      {error ? (
        <Text variant="caption" tone="danger" role="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const useStyles = makeStyles(({ colors, spacing, radius, fontSize }) => ({
  container: { alignSelf: 'stretch', gap: spacing.xs },
  input: {
    minHeight: 44,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    color: colors.text,
    fontSize: fontSize.md,
  },
  invalid: { borderColor: colors.danger },
  focused: {
    outlineStyle: 'solid',
    outlineWidth: 2,
    outlineOffset: 2,
    outlineColor: colors.interactive,
  },
}));
