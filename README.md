# RuangDana — Family Finance

Starter project for a private, hybrid-privacy family finance app that runs as a responsive website and Telegram Mini App.

## Included
- Next.js App Router + TypeScript
- Firebase client SDK and Firebase Admin SDK
- Email/password sign-in and registration
- Telegram Mini App `initData` server verification and Firebase custom-token login
- Secure Telegram account-link endpoint (must be called by an already authenticated user)
- Create household, create invite, accept invite API routes
- Firestore rules starter for private/shared wallets and wallet-scoped transactions
- Responsive Indonesian dashboard shell

## Important status
This is a **starter foundation**, not a production-ready financial product. The first screen and account/family flows are scaffolded. Wallet and transaction management UI, account recovery, email verification, rate limiting, audit log, full role matrix, tests, and production monitoring still need implementation and review before real family financial data is stored.

## Requirements
- Node.js 20+
- Firebase project
- Telegram bot created with BotFather
- Vercel account (deployment optional)

## Setup
1. Copy `.env.example` to `.env.local`.
2. Fill all Firebase Web App values from Firebase Console > Project settings > Your apps.
3. Create a Firebase Admin service account and set:
   - `FIREBASE_ADMIN_PROJECT_ID`
   - `FIREBASE_ADMIN_CLIENT_EMAIL`
   - `FIREBASE_ADMIN_PRIVATE_KEY`
4. Create a Telegram bot using `@BotFather`; set `TELEGRAM_BOT_TOKEN` and `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`.
5. Install dependencies: `npm install`.
6. Run locally: `npm run dev`.
7. In Firebase Authentication, enable Email/Password.
8. Create Cloud Firestore in production mode and publish `firestore.rules`.
9. Deploy to Vercel and add the same environment variables in Project Settings > Environment Variables.

## Telegram Mini App
- Configure the bot's Mini App URL in BotFather to the deployed HTTPS URL.
- The app must be opened inside Telegram to access `window.Telegram.WebApp.initData`.
- The app uses server-side HMAC verification. Do not replace this with trust in `initDataUnsafe`.
- Telegram login only works after the Telegram identity is linked to an existing Firebase UID. Log in by email first inside Telegram-capable browser/session and add a secure account-link UI before launch. The API endpoint is `/api/auth/telegram/link`.

## Data model
- `users/{uid}`
- `households/{householdId}`
- `households/{householdId}/members/{uid}`
- `households/{householdId}/wallets/{walletId}`
- `households/{householdId}/transactions/{transactionId}`
- `invites/{code}`
- `telegramUsers/{telegramId}`

Wallet fields: `ownerUid`, `visibility` (`private` or `shared`), `name`, `type`, `createdAt`.
Transaction fields: `walletId`, `createdBy`, `type` (`income` or `expense`), `amount`, `title`, `createdAt`.

## Security notes
- Never commit `.env.local`, service-account JSON, bot token, or private keys.
- Admin SDK bypasses Firestore Rules. Every Admin API route must validate Firebase ID token, membership, role, ownership, input schema, and rate limits.
- The included invite and household APIs are a starting point; add rate limiting, abuse protection, email verification and audit logs.
- The broad fallback rule under household subcollections should be reviewed and narrowed before production. Keep sensitive collections explicitly denied by default.
- Firestore rules are not filters. Client queries must be constrained to data the caller is permitted to read.
- Do not store actual bank credentials, card numbers, PINs, or authentication secrets in RuangDana.

## Suggested next implementation milestones
1. Complete role-aware family settings and member management.
2. Build wallet CRUD and transaction CRUD with atomic balance updates.
3. Add budget, goals, debts, assets, reports.
4. Add secure Telegram account-linking UI and invitation deep links.
5. Add automated tests for authorization and privacy boundaries.
