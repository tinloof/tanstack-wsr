# hello-world

The smallest possible [`@tinloof/tanstack-wsr`](../../README.md) app: a single
route rendered inside a service worker.

Everything the library needs, and nothing else:

- **`vite.config.ts`** — add `tanstackWsr()` before `tanstackStart()`. It builds
  `/sw.js` from `getRouter`; there's no worker file to write.
- **`src/router.tsx`** — one `getRouter` factory that optionally takes a
  `history` (the worker seeds one per request).
- **`src/routes/__root.tsx`** — render `<WsrRegister />` once to register the
  worker.
- **`src/routes/index.tsx`** — flag the route with `wsr: true`. Done.

## Run

```sh
pnpm install
pnpm --filter hello-world dev
```

Open http://localhost:3000, then **reload** the page (that's the hard load the
worker handles). Throttle the network to _Offline_ in DevTools and reload again —
it still renders, because the HTML came from the service worker on your device,
not the origin.
