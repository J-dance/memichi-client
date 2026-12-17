# memichi-client

Memichi is a daily photo ritual with friends. This is its client: a single
[Expo](https://expo.dev) app (React Native + Expo Router) that runs on web, iOS
and Android from one codebase.

Work in progress.

## Requirements

- Node 26 (see `.nvmrc`)
- pnpm (version pinned in `package.json` via `packageManager`; enable with `corepack enable`)

## Getting started

```sh
pnpm install
pnpm start
```

Other scripts: `pnpm web`, `pnpm ios`, `pnpm android`, `pnpm typecheck`.

In development the app expects the API on port 8787 of the computer running the
Expo dev server. Without it, the app shows a "Can’t reach Memichi" screen.
