import { Link } from 'expo-router';
import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { signUp } from '@/auth/actions';
import { AuthScreen } from '@/auth/AuthScreen';
import { type AuthField, type AuthProblem, checkSignUp } from '@/auth/errors';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';

type FieldErrors = Partial<Record<AuthField, string>>;

export default function SignUp() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const passwordRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);

  function show(problems: AuthProblem[]) {
    const next: FieldErrors = {};
    let general: string | undefined;
    for (const { field, message } of problems) {
      if (field) next[field] ??= message;
      else general ??= message;
    }
    setFieldErrors(next);
    setFormError(general);
  }

  async function submit() {
    if (busy) return;
    const fields = {
      username: username.trim(),
      password,
      email: email.trim(),
    };
    const problems = checkSignUp(fields);
    show(problems);
    if (problems.length > 0) return;

    setBusy(true);
    const problem = await signUp({
      username: fields.username,
      password: fields.password,
      ...(fields.email ? { email: fields.email } : {}),
    });
    // On success this screen is replaced, so there's nothing to reset.
    if (problem) {
      show([problem]);
      setBusy(false);
    }
  }

  return (
    <AuthScreen
      title="Create an account"
      error={formError}
      actions={
        <>
          <Button
            label={busy ? 'Creating account…' : 'Create account'}
            fullWidth
            disabled={busy}
            onPress={() => void submit()}
          />
          <Link href="/log-in" replace asChild>
            <Button
              label="I already have an account"
              variant="secondary"
              fullWidth
            />
          </Link>
        </>
      }
    >
      <Input
        label="Username"
        hint="3 to 30 letters, numbers, dots or underscores."
        error={fieldErrors.username}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username-new"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <Input
        ref={passwordRef}
        label="Password"
        hint="At least 15 characters. A few unrelated words you’ll remember work well."
        error={fieldErrors.password}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <Input
        ref={emailRef}
        label="Email (optional)"
        hint="Lets you reset your password if you forget it. Without one, the person who created your group helps you get back in."
        error={fieldErrors.email}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="go"
        onSubmitEditing={() => void submit()}
      />
    </AuthScreen>
  );
}
