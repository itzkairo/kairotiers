# KairoTiers SEO Setup

## Environment Variables

Set these in your hosting provider (e.g. Vercel) and in a local `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — your production domain (e.g. `https://kairotiers.com`). Used for canonical URLs, sitemap, robots.txt and Open Graph metadata.
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — existing Supabase credentials.
- `ADMIN_PASSWORD` — existing admin password.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — (optional) Google Search Console verification token.

## Google Search Console Steps (Manual)

1. Deploy the site with `NEXT_PUBLIC_SITE_URL` set to your real domain.
2. Open Google Search Console (https://search.google.com/search-console).
3. Add a property for your domain (URL prefix or Domain).
4. Verify ownership:
   - Preferred: add the DNS TXT record Google provides.
   - Alternative: set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the HTML tag token Google provides, redeploy, then click "Verify".
5. Submit the sitemap: `https://YOUR-DOMAIN/sitemap.xml`.
6. Confirm `https://YOUR-DOMAIN/robots.txt` is accessible.
7. Use "URL Inspection" to request indexing for `/`, `/ranking` and `/hall-of-fame`.
8. Monitor Coverage and Core Web Vitals reports.

## Files Added/Changed for SEO

- `src/app/layout.js` — global metadata, Open Graph, Twitter Cards, icons, JSON-LD (WebSite, Organization), viewport.
- `src/app/ranking/layout.js` — ranking page metadata + breadcrumb JSON-LD.
- `src/app/hall-of-fame/layout.js` — Hall Of Fame metadata + breadcrumb JSON-LD.
- `src/app/admin/layout.js` — noindex for admin area.
- `src/app/sitemap.js` — dynamic sitemap.
- `src/app/robots.js` — robots.txt.
- `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico` — official KairoTiers logo.
- `public/logo.png`, `public/og-image.png` — official logo and Open Graph image.
- Navbar/footer/admin branding now uses the official logo.

## Notes

- No database schema, API routes or ranking logic were changed.
- `/player` and dynamic player profile routes do not currently exist in this codebase, so no metadata was added for them. If you add such routes later, create corresponding layouts with `generateMetadata`.
- Private/admin pages and API endpoints are disallowed in robots.txt and marked noindex.