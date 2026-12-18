import { Stack } from 'expo-router';

import { useStackScreenOptions } from '@/ui/useStackScreenOptions';

// Everything in this folder is for signed-out visitors. Log in comes first, so
// it's where a signed-out visitor lands. The screens show their own titles.
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ ...useStackScreenOptions(), headerShown: false }}>
      <Stack.Screen name="log-in" options={{ title: 'Log in' }} />
      <Stack.Screen name="sign-up" options={{ title: 'Create an account' }} />
    </Stack>
  );
}
