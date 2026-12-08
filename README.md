# Neon.ai

Learn anything. Build everything.

## Run locally

```bash
npm install
npm run typecheck
npm run lint
npx expo start
```

Open the QR code with Expo Go. Copy `.env.example` to `.env` only when a local public configuration value is needed; never put secrets in `EXPO_PUBLIC_` variables.

## Structure

- `app/` — Expo Router routes and navigation groups
- `src/components/` — shared accessible UI components
- `src/theme/` — design tokens and typography
- `src/lib/` — app helpers and configuration
- `src/features/` — feature modules for later sections
- `docs/` and `prompts/` — project documentation and saved build prompts
