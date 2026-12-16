import { useSyncExternalStore } from 'react';
import { useColorScheme } from 'react-native';

import { darkTheme, lightTheme, type Theme } from '@/theme';

const subscribe = () => () => {};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  // Static web output is rendered without knowing the visitor's colour scheme,
  // so the hydration pass has to match it (light) before switching.
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return hydrated && scheme === 'dark' ? darkTheme : lightTheme;
}
