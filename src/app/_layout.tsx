import { Stack } from 'expo-router';
import { useState, useSyncExternalStore } from 'react';

import { getAuthClient } from '@/auth/client';
import { ConnectionErrorScreen, LoadingScreen } from '@/auth/StatusScreens';
import { useStackScreenOptions } from '@/ui/useStackScreenOptions';

const subscribe = () => () => {};

export default function RootLayout() {
  // Who is signed in can't be known while the static web pages are built.
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return hydrated ? <SessionRoutes /> : <LoadingScreen />;
}

function SessionRoutes() {
  const { data, isPending, isRefetching, error, refetch } =
    getAuthClient().useSession();
  const screenOptions = useStackScreenOptions();

  // `data` is `{ user, session }` when logged in and `null` when logged out.
  // It is also `null` before the API has answered, so `ready` tells the two
  // apart:
  //   not ready             -> don't know yet (loading, or can't reach the API)
  //   ready, data is null   -> logged out
  //   ready, data is set    -> logged in
  //
  // Once `ready` is true it stays true. Later rechecks (on focus, for example)
  // must not unmount the screens, or a half-filled form is lost.
  const [ready, setReady] = useState(false);
  if (!ready && !isPending && !isRefetching && !error) {
    setReady(true);
  }

  if (!ready) {
    return error ? (
      <ConnectionErrorScreen onRetry={() => void refetch()} />
    ) : (
      <LoadingScreen />
    );
  }

  // This only decides which screens to show. It isn't security: the server
  // checks the session on every request.
  const signedIn = data !== null;
  return (
    <Stack screenOptions={{ ...screenOptions, headerShown: false }}>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
