import type { BetterAuthClientPlugin } from 'better-auth/client';
import { usernameClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';

import { getApiUrl } from './apiUrl';

export type SignUpBody = {
  username: string;
  password: string;
  email?: string;
};

// The API signs up with a username and an optional email at
// /sign-up/username. Better Auth's client has no action for that route, and
// doesn't refresh the session after it, so this plugin does both.
const signUpUsernameClient = () =>
  ({
    id: 'sign-up-username',
    getActions: ($fetch, $store) => ({
      signUpUsername: async (body: SignUpBody) => {
        const result = await $fetch('/sign-up/username', {
          method: 'POST',
          body,
        });
        if (!result.error) $store.notify('$sessionSignal');
        return result;
      },
    }),
  }) satisfies BetterAuthClientPlugin;

function createClient() {
  return createAuthClient({
    baseURL: getApiUrl(),
    basePath: '/v1/auth',
    plugins: [usernameClient(), signUpUsernameClient()],
  });
}

let client: ReturnType<typeof createClient> | undefined;

// Created on first use: the API address isn't known during static rendering.
export function getAuthClient() {
  client ??= createClient();
  return client;
}
