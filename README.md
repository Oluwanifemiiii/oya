# Oya web

## First-time setup (on your Mac)
1. `cd ~/Documents/jobs/oya && npm install`
2. `git init && git add -A && git commit -m "M1 scaffold"`, then push to a repo in Oya's GitHub org
3. In Neon (Oya's account): create the project, then a `staging` branch. Copy its pooled and direct connection strings.
4. `cp .env.example .env.local` (and `.env` for drizzle-kit and scripts), fill in DATABASE_URL, DATABASE_URL_UNPOOLED, BETTER_AUTH_SECRET (`openssl rand -base64 32`), Termii and Resend keys
5. `npm run auth:schema` and compare with `src/db/auth-schema.ts` (the CLI output wins)
6. `npm run db:generate && npm run db:migrate && npm run db:setup`
7. `npm run test` (should pass), then `npm run dev`

## Accounts to create in Oya's name (Milestone 0)
Domain, GitHub org, Vercel, Neon, Paystack, KYC provider, Termii, Resend, Cloudflare (R2), Pusher or Ably, Sentry, PostHog.

See CLAUDE.md for rules and the M1 checklist.
