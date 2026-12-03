# SharpPay web architecture

The project uses a feature-first structure around a thin Next.js App Router layer.

## Dependency direction

`app` → `application` → `features` → `shared`

- `app/` contains only Next.js route, layout, metadata, and global framework files.
- `src/application/` composes product flows and owns application-wide navigation.
- `src/features/` contains isolated business capabilities and their presentation styles.
- `src/shared/` contains reusable, business-agnostic UI primitives.
- `public/web/` contains the exported Figma assets used by the UI.

Features must not import from `application` or `app`. Shared UI must not import from features.
New screens should be added to their owning feature instead of directly to `app/page.tsx`.

## Route ownership

Authentication screens and dashboard sections have stable URLs defined in
`src/application/routes.ts`. UI components navigate through those route maps so
browser history, refreshes, direct links, and back/forward navigation stay in sync.
