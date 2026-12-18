export type AuthField = 'username' | 'password' | 'email';

/** A message for the user, and the field it belongs to, if any. */
export type AuthProblem = { field?: AuthField; message: string };

type ErrorResponse = { status: number; code?: string | undefined };

export const cannotReachApi: AuthProblem = {
  message: 'Can’t reach Memichi. Check your connection and try again.',
};

/** Turns an error from the auth API into something to show the user. */
export function toAuthProblem(error: ErrorResponse): AuthProblem {
  if (error.status === 429) {
    return { message: 'Too many attempts. Wait a minute and try again.' };
  }
  switch (error.code) {
    // The API gives the same answer for any failed log in, so this never says
    // which of the two was wrong.
    case 'INVALID_USERNAME_OR_PASSWORD':
      return { message: 'Username or password incorrect.' };
    case 'USERNAME_IS_ALREADY_TAKEN':
      return { field: 'username', message: 'That username is taken.' };
    case 'EMAIL_IS_ALREADY_TAKEN':
      return {
        field: 'email',
        message: 'That email is already used by another account.',
      };
    case 'PASSWORD_COMPROMISED':
      return {
        field: 'password',
        message:
          'This password has appeared in a data breach, so it isn’t safe to use. Choose a different one.',
      };
    case 'PASSWORD_TOO_SHORT':
      return { field: 'password', message: passwordRules.tooShort };
    case 'PASSWORD_TOO_LONG':
      return { field: 'password', message: passwordRules.tooLong };
    default:
      return { message: 'Something went wrong. Try again.' };
  }
}

// The same limits the API checks. Checking here first saves a round trip and
// gives a clearer message.
export const passwordRules = {
  min: 15,
  max: 128,
  tooShort: 'Use at least 15 characters.',
  tooLong: 'Use 128 characters or fewer.',
};

const usernameCharacters = /^[a-zA-Z0-9_.]*$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function usernameProblem(username: string): string | null {
  if (username.length < 3 || username.length > 30) {
    return 'Use 3 to 30 characters.';
  }
  if (!usernameCharacters.test(username)) {
    return 'Use only letters, numbers, dots and underscores.';
  }
  return null;
}

/** Problems with a sign up form that can be found without the API. */
export function checkSignUp(fields: {
  username: string;
  password: string;
  email: string;
}): AuthProblem[] {
  const problems: AuthProblem[] = [];
  const username = usernameProblem(fields.username);
  if (username) problems.push({ field: 'username', message: username });
  if (fields.password.length < passwordRules.min) {
    problems.push({ field: 'password', message: passwordRules.tooShort });
  } else if (fields.password.length > passwordRules.max) {
    problems.push({ field: 'password', message: passwordRules.tooLong });
  }
  if (fields.email && !emailPattern.test(fields.email)) {
    problems.push({
      field: 'email',
      message: 'Enter a valid email address, or leave it empty.',
    });
  }
  return problems;
}
