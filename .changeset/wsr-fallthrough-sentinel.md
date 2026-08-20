---
"@tinloof/tanstack-wsr": minor
---

Add `WSR_FALLTHROUGH`, a sentinel redirect href exported from `./worker-fetch` (re-exported from `./worker`). A route that can't decide in-worker — e.g. an auth gate whose device IndexedDB state isn't yet visible from the service-worker process — throws `redirect({ href: WSR_FALLTHROUGH })` and the worker render answers with origin pass-through (`fetch(request)`) instead of a redirect Response, so the navigation falls through to the origin and the client-side gate decides with same-process reads.
