import { createAuthClient } from 'better-auth/react';

import { getApiUrl } from './apiUrl';

function createClient() {
  return createAuthClient({
    baseURL: getApiUrl(),
    basePath: '/v1/auth',
  });
}

let client: ReturnType<typeof createClient> | undefined;

// Created on first use: the API address isn't known during static rendering.
export function getAuthClient() {
  client ??= createClient();
  return client;
}
