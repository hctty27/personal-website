# HC 超级智能 / HC Superintelligence (HCSI)

P0 — Astro static starter, original editorial design system, CI, and Cloudflare Workers static assets configuration.

```sh
npm ci
npm run dev
npm run build
```

Deploy only after reviewing the output and authenticating Wrangler: `npm run deploy`.

No domain or API keys are configured. P1 adds full pages, P2 real project/travel data, P3 server-side AI API with rate limits. React, Tailwind and animation dependencies are intentionally deferred until needed. Replace illustrative CSS scenery with your own authorized photography. No fake GitHub statistics. Dependencies are locked in package-lock.json; CI uses npm ci.

## Preview

CI uploads a static website artifact for review. For an independent online preview, run `npm run build && npx wrangler deploy --env preview` with an authorized Cloudflare account, or use the manual Deploy preview workflow once it is available on the default branch and repository secrets are configured. The separate Worker is `personal-website-preview`; it does not bind the production domain. GitHub public project metadata is fetched at build time; a failed request falls back to curated project data without invented counts. Rebuild to refresh. Draft content is excluded from generated routes, but source files in this public repository remain public: never put private information into draft Markdown.

## Design
The homepage uses an original dark-first technology brand informed by GetDesign Vercel reference tokens and a local vector orbital illustration. The previous travel title remains at /explore/. No external font or photo service is required. Actual travel photography must be provided separately.
