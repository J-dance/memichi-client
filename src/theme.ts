// Placeholder design tokens. Colours are named by role so the same name
// resolves to the right value in each mode. Values are provisional.

export type Theme = {
  colors: {
    background: string;
    surface: string;
    text: string;
    textMuted: string;
    interactive: string;
    onInteractive: string;
    border: string;
    danger: string;
  };
  spacing: { xs: number; sm: number; md: number; lg: number; xl: number };
  radius: { sm: number; md: number };
  fontSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  fontWeight: { regular: '400'; medium: '500' };
};

const spacing: Theme['spacing'] = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
const radius: Theme['radius'] = { sm: 8, md: 10 };
const fontSize: Theme['fontSize'] = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};
const fontWeight: Theme['fontWeight'] = { regular: '400', medium: '500' };

export const lightTheme: Theme = {
  colors: {
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#111111',
    textMuted: '#555555',
    interactive: '#1a56db',
    onInteractive: '#ffffff',
    border: '#858585',
    danger: '#b42318',
  },
  spacing,
  radius,
  fontSize,
  fontWeight,
};

export const darkTheme: Theme = {
  colors: {
    background: '#0b0b0c',
    surface: '#1a1a1c',
    text: '#f5f5f5',
    textMuted: '#a1a1a6',
    interactive: '#6ea0ff',
    onInteractive: '#0b0b0c',
    border: '#737378',
    danger: '#ff7a70',
  },
  spacing,
  radius,
  fontSize,
  fontWeight,
};
