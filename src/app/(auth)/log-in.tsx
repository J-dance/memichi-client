import { Link } from 'expo-router';
import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { logIn } from '@/auth/actions';
import { AuthScreen } from '@/auth/AuthScreen';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';

export default function LogIn() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const passwordRef = useRef<TextInputInstance>(null);

  async function submit() {
    if (busy) return;
    if (!username.trim() || !password) {
      setError('Enter your username and password.');
      return;
    }
    setBusy(true);
    setError(undefined);
    const problem = await logIn(username.trim(), password);
    // On success this screen is replaced, so there's nothing to reset.
    if (problem) {
      setError(problem.message);
      setBusy(false);
    }
  }

  return (
    <AuthScreen
      title="Log in"
      error={error}
      actions={
        <>
          <Button
            label={busy ? 'Logging in…' : 'Log in'}
            fullWidth
            disabled={busy}
            onPress={() => void submit()}
          />
          <Link href="/sign-up" replace asChild>
            <Button label="Create an account" variant="secondary" fullWidth />
          </Link>
        </>
      }
    >
      <Input
        label="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <Input
        ref={passwordRef}
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => void submit()}
      />
    </AuthScreen>
  );
}
