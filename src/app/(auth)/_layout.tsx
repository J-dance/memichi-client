import { Stack } from 'expo-router';

import { useStackScreenOptions } from '@/ui/useStackScreenOptions';

// Everything in this folder is for signed-out visitors.
export default function AuthLayout() {
  return (
    <Stack screenOptions={useStackScreenOptions()}>
      <Stack.Screen name="sign-in" options={{ title: 'Log in' }} />
    </Stack>
  );
}
