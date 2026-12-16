import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { makeStyles } from './makeStyles';

type TextProps = RNTextProps & {
  variant?: 'caption' | 'label' | 'body' | 'title' | 'heading';
  tone?: 'default' | 'muted' | 'danger';
};

export function Text({
  variant = 'body',
  tone = 'default',
  style,
  ...props
}: TextProps) {
  const styles = useStyles();
  return <RNText {...props} style={[styles[variant], styles[tone], style]} />;
}

const useStyles = makeStyles(({ colors, fontSize, fontWeight }) => ({
  caption: { fontSize: fontSize.xs, fontWeight: fontWeight.regular },
  label: { fontSize: fontSize.sm, fontWeight: fontWeight.medium },
  body: { fontSize: fontSize.md, fontWeight: fontWeight.regular },
  title: { fontSize: fontSize.xl, fontWeight: fontWeight.medium },
  heading: { fontSize: fontSize.xxl, fontWeight: fontWeight.medium },
  default: { color: colors.text },
  muted: { color: colors.textMuted },
  danger: { color: colors.danger },
}));
