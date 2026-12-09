# AGENTS.md — Neon.ai

Read this whole file before you do anything. It is the source of truth for this project. If a prompt contradicts this file, stop and ask before continuing. After finishing your work, update the Build log at the bottom.

## 1. What we are building

**Neon.ai** is a mobile app (iOS and Android) where anyone can learn any subject and then build something real with it.

- Motto: **Learn anything. Build everything.**
- The learner tells the app their level or goal. The AI generates a course for them, with AI-written notes in every lesson, quizzes, and a tutor they can chat or speak with.
- Later versions add guided build projects, an AI oral defence, and verifiable certificates and portfolios. These are NOT in v1.
- Owner: Demilord, a solo developer in Nigeria. Many users have limited data and cheap phones. Build for that.
- Launch target: a public beta on January 1. Scope discipline matters more than extra features.

## 2. Tech stack

- Expo (latest stable SDK) with React Native, TypeScript in strict mode, Expo Router for navigation.
- Run `npx expo install <package>` for any Expo-compatible package, never plain `npm install`, so versions match the SDK.
- Fonts: Space Grotesk (600, 700) for headings, Inter (400, 500, 600) for body, loaded with expo-font and `@expo-google-fonts`.
- Icons and logo: `react-native-svg`.
- Backend, database, auth and AI provider are decided in later sections (see Section plan). Until then, do NOT add backend code, API keys, auth or AI calls, and do not guess them.
- Never call an AI provider from the app. All AI calls go through our own backend so keys stay secret and limits can be enforced.

## Backend

The separate `neon-api` project uses Next.js App Router API routes, TypeScript, Drizzle ORM, the Neon serverless Postgres driver, and zod environment validation. API responses use `{ ok: true, data }` for success and `{ ok: false, error: { code, message } }` for errors. All AI calls and secrets stay in the backend, every AI endpoint needs a daily limit, and no endpoint trusts the client for user identity.

## 3. v1 scope

Included: welcome and sign in, onboarding (4 steps), AI-generated curriculum, dashboard, course page, lesson player with AI notes and a notes library, quizzes and progress (streak and daily goal), AI chat tutor (text, photo of a problem), voice mode (speak, transcribe, answer, read aloud), profile and settings, push reminders.

NOT in v1, do not build or scaffold: Maker Studio and build projects, oral viva, certificates and the verification ledger, public portfolios, build squads, offline downloads, PDF or YouTube ingestion, parent reports, institutions, paid plans, payments.

Learners: SS1 to SS3, university, skill and career learners, and an "Other" goal. Primary school is not in v1.

Starting subjects (proposed, confirm in section 5): Mathematics, English, Physics, Chemistry, Programming.

## 4. Design system (match the approved mockup)

Dark theme only for v1. Put every value below in `src/theme/` as tokens and never hard-code colours in screens.

| Token                       | Value     |
| --------------------------- | --------- |
| background                  | `#0A0714` |
| surface (cards)             | `#151026` |
| tabBar                      | `#0E0A1C` |
| border                      | `#2A2146` |
| outline (secondary buttons) | `#4A3D75` |
| selectedTint                | `#1E1640` |
| text                        | `#EEF2FF` |
| textMuted                   | `#B8AEDC` |
| primary (cyan)              | `#22D3EE` |
| onPrimary                   | `#0A0714` |
| violet                      | `#8B5CF6` |

- Radius: buttons 14, cards 16, chips 20. Primary and secondary buttons are 52 high (44 for small ones).
- Body text is at least 14. Muted text must stay readable on the background.
- Touch targets are at least 44 by 44.
- Logo (Neon Spark): a rounded square outlined in cyan (28 by 28 viewBox, rect x 2 y 2 size 24, rx 8, stroke 2) with a cyan 4-ray spark inside — vertical line `(14,8)-(14,20)` and horizontal `(8,14)-(20,14)` stroke 2.2, short diagonals `(10.5,10.5)-(17.5,17.5)` and `(17.5,10.5)-(10.5,17.5)` stroke 1.6, center filled circle at `(14,14)` r 1.8, round caps. No letterforms. The wordmark is "Neon.ai" in Space Grotesk 700.
- Feel: sleek, calm, trustworthy, student-friendly. Subtle motion only (press feedback, small fades). No clutter, no emoji as icons.

## 5. Product rules (never break these)

1. **Real data only.** Never show fake numbers, fake users, fake progress or fake courses in the real app. Use clear empty states. Sample data is allowed only inside the dev-only design preview screen.
2. **Accuracy first.** Lessons, formulas and quiz answers must be correct. AI output must be validated and flagged when confidence is low.
3. **Exam integrity.** During a graded quiz the chat tutor gives hints only, never direct answers.
4. **Cost control.** A generated course is saved per subject and level and reused for other learners. Personalise with notes, quizzes and chat, not by regenerating everything. Every AI feature needs a daily limit enforced on the backend.
5. **Data-saver by default.** Keep screens light, avoid large images, show loading skeletons, handle slow or lost connections with clear messages and retry.
6. **Privacy.** Collect only what the app needs. No ads and no third-party trackers. Many learners are teenagers, so keep the content age-appropriate.
7. **Secrets.** No keys, tokens or passwords in code. Use environment variables, keep `.env.example` up to date, and make sure `.env` is git-ignored.
8. **Everything is free in v1.** Do not add paywalls or payment code.

## 6. Code standards

- TypeScript strict. No `any` unless commented with a reason.
- Folder layout:
  - `src/app/` routes only (Expo Router): `(auth)`, `(onboarding)`, `(tabs)`, `lesson`, `course`.
  - `src/theme/` tokens. `src/components/` shared UI. `src/features/<name>/` feature code. `src/lib/` helpers and API client.
  - `prompts/` saved build prompts. `docs/` notes and decisions.
- Small, reusable components. One component per file. Name files after their component.
- Every screen handles loading, empty, error and offline states.
- Basic accessibility: labels on buttons and icons, readable contrast, scalable text.
- Use `expo-router` links and typed routes. No unused code, no leftover console logs.
- Add a dependency only when it is really needed, and say why in your report.

## 7. How to work (every prompt)

1. Read this file. Then read the prompt twice.
2. Briefly plan what you will do. If something is unclear or conflicts with this file, ask instead of guessing.
3. Do only what the prompt asks. Do not start the next section, add extra features or refactor unrelated files.
4. Run `npx tsc --noEmit` and the linter before finishing, and fix problems. Confirm the app starts with `npx expo start`.
5. Commit with a clear message such as `section 1: setup and design foundation`. Never commit secrets.
6. Add an entry to the Build log below: section number, what was done, decisions made, anything left unfinished.
7. End with a short report: files created, how to run it, what to test by hand, and open questions.

## 8. Section plan

- [x] 1. Setup and design foundation
- [ ] 2. Backend and database
- [ ] 3. Sign in (Google and email code)
- [ ] 4. Welcome and onboarding
- [ ] 5. Curriculum engine
- [ ] 6. Dashboard and course page
- [ ] 7. Lesson player and AI notes
- [ ] 8. Quizzes and progress
- [ ] 9. AI chat tutor
- [ ] 10. Voice mode
- [ ] 11. Profile, settings and safety
- [ ] 12. Reminders and polish
- [ ] 13. Testing and beta release

Must-haves for Jan 1: sections 1 to 9, 11 and 13. Sections 10 and 12 may move to the first update.

## 9. Decisions log

Record decisions here as they are made (database, auth provider, AI models, hosting).

- Not decided yet: backend host, database, AI models, speech-to-text and text-to-speech providers.
- Expo SDK 58.0.1, React Native 0.88.1, placeholder bundle ID/package `com.neonai.app` (confirm before release). Navigation theme foundation uses `@react-navigation/native`.
- Backend Section 2A stack: Next.js 16.5.1 API, Drizzle ORM 0.45.4, Neon serverless driver 1.2.2, and zod 4.6.7. Only the `app_meta` table is scaffolded; backend auth and AI remain undecided.
- Logo mark: replaced the cyan "N" monogram with Neon Spark (cyan rounded square + 4-ray spark and center dot). Wordmark unchanged.

## 10. Build log

Newest entry at the bottom. Add one per section.

- Welcome screen — Replaced the auth welcome placeholder with the responsive, scrollable Neon.ai welcome experience: animated accessible SVG learning stack, hero copy, how-it-works cards, learner chips, benefits, legal placeholders, and pinned Google/email continuation buttons. Reused Section 1 tokens and shared components; no sign-in logic or fake data added. Verified typecheck, lint, and Expo startup.

- Section 1 — Added the Expo/Router navigation skeleton, dark design tokens, fonts, accessible shared components, dev-only design preview, lint/typecheck/format tooling, environment helper, and project docs. Kept backend, auth, database, AI, and real data out of scope. Decisions: Expo SDK 58.0.1, React Native 0.88.1, placeholder bundle ID/package `com.neonai.app`. Unfinished: confirm the bundle ID before release; app icon assets are intentionally not defined yet.
- Welcome screen fix — Moved the bottom content fade into the pinned action bar so it no longer overlays the header.
- Section 2A — Created the separate `neon-api` Next.js API project with strict TypeScript, Drizzle/Neon database scaffold, zod env validation, `app_meta` migration, health endpoint, standardized API responses, request IDs, security headers, auth placeholder, docs, and tooling. Typecheck, lint, and migration generation pass. The first migration is not yet applied because `.env.local`/`DATABASE_URL` has not been supplied; no secrets were created or committed.
- Welcome screen layout fixes — Made benefit and card copy shrink and wrap correctly, allowed long learner chips to shrink, replaced the pinned bar's solid strip with an Expo Linear Gradient fade, added scroll clearance below content, and tightened the centered legal copy while keeping Terms and Privacy links pressable. Added `expo-linear-gradient` for the native gradient effect.
- Logo web accessibility warning — Removed the `accessible` prop forwarded to the web SVG DOM element, retaining its accessibility label. Typecheck, lint, and Expo startup verified.
- Neon Spark logo — Replaced the cyan "N" monogram with a Neon Spark mark (rounded square + 4-ray spark and center dot) in `Logo` and `WelcomeArt`. Updated the design-system logo spec and decisions log. Wordmark unchanged. Verified typecheck, lint, and Expo startup.
