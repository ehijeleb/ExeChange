# ExeChange

A peer-to-peer marketplace **exclusively for University of Exeter students** —
buy and sell clothes, shoes, furniture, electronics, books and more, with a
personalised home feed and in-app offers/messaging. Trust comes from
exclusivity: only verified `@exeter.ac.uk` / `@student.exeter.ac.uk` accounts
can take part, so meetups happen safely at known campus hotspots.

> Modelled on Vinted. No in-app payments in this build — buyers and sellers
> agree a pickup spot and settle up in person.

## Tech stack

- **React Native + Expo** (managed workflow, SDK 54), **TypeScript** (strict).
- **Expo Router** for file-based navigation (`src/app`).
- **Supabase** for the entire backend — Postgres, Auth, Storage, Realtime.
- **TanStack Query** (server state), **Zustand** (UI state),
  **react-hook-form** + **zod** (forms).
- **react-native-maps**, **expo-image-picker**, **expo-image**, **expo-font**,
  **@shopify/flash-list**.

## Project structure

```
src/
  app/         # Expo Router routes (tab group under (tabs))
  components/  # shared UI components (Button, ProductCard, OtpInput, …)
  features/    # feature modules (added per phase)
  lib/         # supabase client, query client, helpers
  theme/       # colour, typography, spacing tokens — single source of truth
  hooks/
  types/       # shared TS types; DB types generated from Supabase
supabase/      # migrations, functions, seed.sql (added in Phase 1)
docs/          # algorithm.md (added in Phase 5)
assets/fonts/  # Cabinet Grotesk (Fontshare, ITF Free Font License)
```

## Getting started

### Prerequisites

- Node.js 20+ and npm
- The **Expo Go** app on a phone, or an Android/iOS simulator

### Install

```bash
npm install
```

> This project sets `legacy-peer-deps=true` in `.npmrc` to work around a
> transitive peer-dependency conflict in Expo Router's web-only dependencies
> under React 19. It does not affect the app at runtime.
>
> The project targets **Expo SDK 54** so it runs in the user's installed Expo
> Go. (Newer SDKs exist, but their Expo Go clients haven't rolled out to the
> store build in use.) Bump the SDK once Expo Go updates.

### Environment variables

Copy the example file and fill in your Supabase credentials (see Phase 1):

```bash
cp .env.example .env
```

```
EXPO_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

Never commit `.env` or the Supabase **service-role** key.

### Run

```bash
npx expo start
```

Then press `a` (Android), `i` (iOS), or scan the QR code with Expo Go.

### Useful scripts

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
```

## Build status

This repository is being built in phases (see `CLAUDE_CODE_PROMPT.md`).

- **Phase 0 — Scaffold** ✅ Expo + TypeScript + Expo Router project, theme
  tokens, Cabinet Grotesk, shared component library, and a five-tab bottom bar
  with placeholder screens. Bundles cleanly; `expo-doctor` passes.
- Phases 1–8 — backend, auth, listings, feed, recommendation algorithm,
  messaging/offers, profiles/reviews, polish & verification.
