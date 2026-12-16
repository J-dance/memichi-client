import { useState } from 'react';
import { Pressable, type PressableProps } from 'react-native';

import { makeStyles } from './makeStyles';
import { Text } from './Text';

type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: 'primary' | 'secondary';
  /** Match the width of the container, for form submits. Default: fit the label. */
  fullWidth?: boolean;
};

export function Button({
  label,
  variant = 'primary',
  fullWidth = false,
  disabled,
  onFocus,
  onBlur,
  ...props
}: ButtonProps) {
  const styles = useStyles();
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      disabled={disabled}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        fullWidth ? styles.fullWidth : styles.fit,
        focused && styles.focused,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === 'primary' ? styles.primaryLabel : styles.secondaryLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const useStyles = makeStyles(({ colors, spacing, radius, fontWeight }) => ({
  base: {
    minHeight: 44,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  primary: {
    backgroundColor: colors.interactive,
    borderColor: colors.interactive,
  },
  secondary: {
    backgroundColor: colors.background,
    borderColor: colors.border,
  },
  fit: { alignSelf: 'center' },
  fullWidth: { alignSelf: 'stretch' },
  focused: {
    outlineStyle: 'solid',
    outlineWidth: 2,
    outlineOffset: 2,
    outlineColor: colors.interactive,
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.5 },
  label: { fontWeight: fontWeight.medium, textAlign: 'center' },
  primaryLabel: { color: colors.onInteractive },
  secondaryLabel: { color: colors.interactive },
}));
