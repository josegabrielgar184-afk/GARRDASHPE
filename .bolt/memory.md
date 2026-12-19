# Project memory

## Product intent & audience

- GarrDash: hybrid mobile/web game (Next.js + Capacitor 6 Android, appId `com.garricraft.garrdash`). Spanish-language audience; includes Free Fire diamond canjes (redemption) economy.
- Roles: player, operator, influencer, admin — with admin panel, creator/referral system, missions, polls, rankings, offerwalls (Ayet Studios, Bitlabs).

## Brand personality & voice

- Spanish UI; playful gamer-oriented naming (Garr prefix on minigames: GarrBlade, GarrFly, ZRunner).
- Neon/arcade aesthetic in minigame naming (NeonMazeSurvival, NeonBreaker).

## Visual design & UX direction

- shadcn/ui + Radix, lucide-react icons, Tailwind, sonner toasts (per template rules; no extra UI/icon packages).
- Client-side screen-router pattern (`screen` state in `GameApp.tsx`), no Next routes; 28 screens in `components/screens/`.
- "use client" required for hooks in Server Components; avoid server/client attribute mismatch warnings.

## Decisions, constraints & rationale

- Stack: Next.js 13.5.1 App Router, React 18, TS 5.2, Firebase 12 (Firestore + email/password auth + FCM). Supabase only for 7 Deno edge functions (`admin-ops`, `arcade-credit`, `ayet-callback`, `bitlabs-callback`, `mission-claim`, `monthly-score`, `validate-vip`) — no Cloud Functions for Firebase.
- Navigation via switch on `screen` state; global state in `hooks/use-game.tsx` (~4000 lines: coins, keys, points, auth, canjes, admin).
- Capacitor 6.1 packaging, `webDir: 'out'`; deploy via `cap:sync`; web deploy on Netlify (`netlify.toml`).
- Economy constants centralized in `lib/config.ts` (COINS_PER_USD=10000, campaign rewards); canjes catalog in `lib/canjes.ts` (20k–160k coins + 5–25 keys per diamonds).
- Firestore collections: `usuarios` (coins, campaignKeys, puntos_*, tiempo_jugado_min, tiempo_app_min, rol, vip, banned, audit fields), `canjes` (pending_review → waiting_correction → approved/rejected), `canjes_aprobadas/_rechazadas`, `scores_space/zombies/survival/weekly`, `notificaciones`, `config`, `creator_*`, `sugerencias`/`suggestions` (duplicate), `blacklist_devices`, etc. Rules: default deny, `rol` field-based admin checks; `usuarios` reads open to authed users; self-write allowed except privileged fields (rol, vip, banned…).
- Canjes flow: `submitCanje` uses Firestore transaction (balance check, decrement, create canje, notify via FCM); `adminApproveCanje`/`cancelCanje` also transactional.
- New minigames (NeonBreaker, TowerPerfecta, CanicasExplosivas) reward via direct `addCoins(n,'arcade')` with client guards against double-pay; edge function `arcade-credit` now orphaned for them.
- Anti-ad-abuse: interstitial every 4 finished runs per minigame, localStorage counter (`lib/ad-frequency.ts`).

## Open questions & assumptions

- Security gaps: `coins` field client-writable (main economic vulnerability); `exchangeDiamonds` non-atomic (spendCoins + canje write separate); offerwall secrets hardcoded in client `lib/config.ts`; FCM sent from client with invalid hardcoded key (push likely broken); `queuePosition` race under concurrency; `creator_codes` counters client-trust.
- Dev flag `garrdash_dev_mode` in localStorage enables test ads — abusable from web; `shouldShowAds` hides ads for admin/operator/VIP.
- Known bugs: playtime buffer (2 min, in-memory) lost on offline close (`addPlayTime`/`flushPlayTime` in use-game.tsx ~L1139); excessive Firestore reads (admin stats refresh, rankings onSnapshot, submitCanje reads all pending canjes) — consider aggregations/Cloud Functions.
- Unverified: new minigames reward fix not tested on real Android device.
- Dead code to clean: `lib/arcade-credit.ts` + `arcade-credit` edge function, duplicate `sugerencias`/`suggestions`, unused `loadMoreUsers`.
- Priority files for fixes: `firestore.rules`, `hooks/use-game.tsx`, `lib/economy-service.ts`, `lib/config.ts`.
- Config: Firebase config hardcoded in `lib/firebase.ts` (no env vars); `.env` only has `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Signing keystore `keystore.jks` (reference only; no secrets stored in memory).