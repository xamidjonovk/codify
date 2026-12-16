# Next.js and progressive web apps

Use the App Router and TypeScript for new web projects. Render read-heavy views
on the server and keep client boundaries near interaction. Load audio, microphone
and speech runtimes on demand. Generate types from OpenAPI. Enforce authorization
in FastAPI and verify sessions at server actions and route handlers. Expose the
minimum required fields. Return stable error codes, useful copy and request IDs.

## Profile the first screen

Apply the relevant [React performance rules](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices)
and [Next.js production checks](https://nextjs.org/docs/app/guides/production-checklist).
Start independent requests together. Split by route, prioritize critical images
and fonts and cancel or discard stale responses. Profile list rendering before
virtualizing. Compare transferred JavaScript and render times to the baseline.

## Define what survives a reload

Include locale, parameters and version in public cache keys. Invalidate after writes.
Keep private API responses, chat and audio out of shared and service-worker caches.
Test logout followed by a different account on the same device.

For a [PWA](https://nextjs.org/docs/app/guides/progressive-web-apps), provide HTTPS,
a manifest, icons and a versioned service worker. Bound model storage, check
integrity and evict obsolete versions. Defer activation through active voice calls.
Explain available offline actions. Replay writes only with idempotency and defined
conflict resolution.

Test installed and browser modes on iOS and Android, a low-end device and a slow
network. Separate lab and field results. Start with [Core Web Vitals](https://web.dev/articles/vitals)
field targets at p75 by device class: LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1.

## Keep the UI correct under load

Treat URL filters, server snapshots and transient form state as separate concerns.
Choose a single owner for each value. On optimistic writes, reconcile the server
version and restore input on conflict. Test a late search response after navigation,
double submission, offline reconnect and an old service worker after deployment.

Set route-level budgets for JavaScript, image transfer and main-thread work.
Inspect hydration mismatches and long tasks in a production build. Stream
independent sections when it shortens the critical path. Use semantic HTML,
accessible loading/error announcements and stable layout dimensions. Keep
private keys out of client bundles, public environment variables and source maps.
