import { getAuthClient, type SignUpBody } from './client';
import { type AuthProblem, cannotReachApi, toAuthProblem } from './errors';

// Both return null on success. The session then refreshes and the root layout
// swaps to the signed-in screens, so callers have nothing else to do.

export async function logIn(
  username: string,
  password: string,
): Promise<AuthProblem | null> {
  try {
    const { error } = await getAuthClient().signIn.username({
      username,
      password,
    });
    return error ? toAuthProblem(error) : null;
  } catch {
    return cannotReachApi;
  }
}

export async function signUp(body: SignUpBody): Promise<AuthProblem | null> {
  try {
    const { error } = await getAuthClient().signUpUsername(body);
    return error ? toAuthProblem(error) : null;
  } catch {
    return cannotReachApi;
  }
}
