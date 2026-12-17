import { Stack } from 'expo-router';

import { useStackScreenOptions } from '@/ui/useStackScreenOptions';

// Everything in this folder needs a signed-in user.
export default function AppLayout() {
  return (
    <Stack screenOptions={useStackScreenOptions()}>
      <Stack.Screen name="index" options={{ title: 'Memichi' }} />
    </Stack>
  );
}
