This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Team page & Tier Management (admin)

- Public team page: `/team` (Owner → … → Helper staff hierarchy, then a separate
  Testers section: Senior Tester, Verified Tester).
- Admin Panel (`/admin/dashboard`) gained **Team Management** and
  **Tier Management** tabs alongside Hall Of Fame. All mutations are verified
  server-side against the admin cookie and written to an audit log.
- One-time database setup: run
  `supabase/migrations/20261211000000_team_and_audit.sql` in the Supabase SQL
  editor (creates `team_members` + `admin_audit_log`; the existing `players`
  tier columns are reused unchanged, so bot sync via `/api/tier-update` is
  unaffected and no bot code changes are needed).
- Environment variables: see `.env.example`. Recommended:
  `SUPABASE_SERVICE_ROLE_KEY` (server-only). Optional Discord integrations:
  `DISCORD_BOT_TOKEN` enables lookup by Discord User ID; `DISCORD_CLIENT_ID` /
  `DISCORD_CLIENT_SECRET` / `DISCORD_REDIRECT_URI` enable the OAuth2
  “Connect with Discord” flow. Discord has no public username-search API, so a
  bare username is never resolved — use the User ID or OAuth.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
