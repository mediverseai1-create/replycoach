# ReplyCoach

AI email coach: scoring, AI rewrites and drafts, personalisation, Scout (lead research and drafting), team dashboard and billing. Next.js 16, React, TypeScript, Tailwind, Supabase, Gemini.

```
npm install
cp .env.example .env.local
npm run dev
npm test        # scoring, CSV, and the SQL migration + row level security
npm run build && npm start
```

## Supabase setup
1. SQL Editor: run `supabase/migrations/0001_init.sql` once on a new project, then `0002_grants.sql`.
2. Authentication → URL configuration: set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` (and `http://localhost:3000/auth/callback`) to Redirect URLs.
3. Authentication → Email: keep "Confirm email" on. Team invites and the payments admin rely on verified addresses.
4. For real sign-up volume, configure your own SMTP; Supabase's built-in sender is heavily rate limited.

## Environment variables
See `.env.example`. `NEXT_PUBLIC_*` values are fixed at build time: set them before deploying and redeploy after changing them. The service-role and Gemini keys are server only.

## Hostinger deployment
1. Plan: Node.js web apps need a Business (or Unlimited) web hosting plan or a Cloud plan. Check the current list in hPanel before buying.
2. hPanel → Websites → Add website → Node.js web app → import from GitHub → `mediverseai1-create/replycoach`, branch `main`.
3. Settings: framework Next.js · Node 22.x (required: Supabase does not support Node 20) · install `npm install` · build `npm run build` · start `npm start`.
4. Add the environment variables from `.env.example`, with `NEXT_PUBLIC_SITE_URL=https://YOUR-DOMAIN`, then deploy.
5. Domain: attach it to the website in hPanel, point DNS at Hostinger (without removing existing MX records), enable SSL and force HTTPS. Then update the Supabase URLs above and redeploy.
6. Pushes to `main` redeploy automatically.

Server rendering, server actions, route handlers and `proxy.ts` all need the Node server. Do not use static export.

The build uses `next build --webpack` and `next.config.mjs` on purpose: Hostinger's build server has an older glibc that cannot load the native compiler, and Turbopack and a TypeScript config both need it.

## Payments
Plans are activated by a person, never by a redirect:
1. The user opens your payment link (`PAYMENT_LINK_STARTER` $47 or `PAYMENT_LINK_PRO` $97, monthly) from Billing and submits the receipt reference.
2. An address in `ADMIN_EMAILS` opens `/app/admin`, checks the payment with the provider, sets seats and approves.
3. The plan runs for one month. Team is sold by enquiry: set `plan = 'team'` and `seats` on the owner's `subscriptions` row in the SQL editor. Renewals need approving again; there is no automatic recurring sync.

## Known limits
- No browser extension, inbox sync, Salesforce sync or email sending. Compose links and CSV replace them.
- Scout reasons only over uploaded data; it does not browse.
- Public forms and the game leaderboard have no rate limiting (contact forms have a honeypot only). Add Hostinger/CDN rate limits or a CAPTCHA if spammed.
- Scores are English-only writing rules, not a prediction of replies.
- A user can write their own rows directly with the public key, so team averages are a coaching aid, not an audit record.
- Legal pages are drafts and need professional review.
