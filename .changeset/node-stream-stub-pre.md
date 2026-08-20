---
"@tinloof/tanstack-wsr": patch
---

Fix the `node:stream` stub never firing in the worker build. The stub plugin was registered without `enforce: "pre"`, so Vite's core resolver externalized `node:stream` / `node:stream/web` to `__vite-browser-external` before the stub was consulted, and building the worker failed with `"Readable" is not exported by "__vite-browser-external"` (imported via `@tanstack/router-core/ssr/server`). The stub now runs ahead of the core resolver, like the package's other pre plugins.
