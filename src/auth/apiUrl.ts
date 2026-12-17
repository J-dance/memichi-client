import Constants from 'expo-constants';

export function getApiUrl(): string {
  // In development the API runs on the same computer as the Expo dev server.
  // On a real phone "localhost" is the phone itself, so reuse the address the
  // app was loaded from.
  const host = Constants.expoConfig?.hostUri?.split(':')[0];
  if (__DEV__ && host) {
    return `http://${host}:8787`;
  }
  throw new Error('No API address configured for this build');
}
