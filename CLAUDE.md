# memichi-client

Memichi: a daily photo ritual with friends. This is the Expo client (web, iOS, Android from one codebase). It talks to the API through types generated from a published `openapi.json`.

## Conventions

- One package in this repo; no workspaces, no Turborepo. pnpm pinned via `packageManager`; Node 26 in `engines` and `.nvmrc`.
- TypeScript `strict: true` + `noUncheckedIndexedAccess`.
- Expo Router for navigation. Colours live only in `theme.ts` (`react-native/no-color-literals` enforces it).
- ESLint 9 flat config (`eslint-config-expo` base) + Prettier. CI runs `eslint . --max-warnings 0`, `prettier --check .` and `tsc --noEmit`.
