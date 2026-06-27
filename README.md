# Aurora · Angular 22 Feature Showcase

A beautiful, single-page **bento dashboard** that demonstrates the five Angular 22
features that change your day-to-day work — each one rendered as a live, interactive
panel with an aurora-borealis visual identity (CSS Grid bento layout, glassmorphism,
animated conic-gradient borders, `@property`-driven motion, container queries).

| # | Feature | Where to look |
|---|---------|---------------|
| 01 | **Signal Forms** (stable) — fine-grained, per-field reactivity | [`signal-form.component.ts`](src/app/features/signal-form.component.ts) |
| 02 | **Zoneless change detection** (default) — signals drive the scheduler, OnPush everywhere | [`zoneless.component.ts`](src/app/features/zoneless.component.ts) · [`main.ts`](src/main.ts) |
| 03 | **Selectorless components** — `<UserCard />` by class reference, no selector string | [`user-card.component.ts`](src/app/features/user-card.component.ts) · [`selectorless.component.ts`](src/app/features/selectorless.component.ts) |
| 04 | **`debounced()`** — a signal helper that replaces the RxJS search pipeline | [`debounced.component.ts`](src/app/features/debounced.component.ts) |
| 05 | **Resource APIs** (stable) — `httpResource` with `value` / `isLoading` / `error` | [`resource.component.ts`](src/app/features/resource.component.ts) |

## Two ways to view it

### 1. Instant preview — no install (`preview/index.html`)
A **zero-dependency** vanilla-JS twin of the Angular app with the identical design
and live behaviour. Just open it:

```bash
# open the file directly, or serve it
npx --yes serve preview     # then visit the printed URL
```

It runs everywhere, offline-friendly (panel 05 calls a public API when online).
This exists because the Angular build needs `node_modules`, and this machine's
`C:` drive is currently full — so the preview lets you *see* the result now.

### 2. The real Angular 22 app (`src/`)
Idiomatic Angular 22 source — zoneless bootstrap, OnPush components, signals,
selectorless imports. Run it on a machine with disk space:

```bash
npm install
npm start        # ng serve --open
```

> Requires Angular 22's stable signal/zoneless/resource APIs. The component code
> mirrors the public API shapes (`signalForm`, `provideZonelessChangeDetection`,
> `debounced`, `httpResource`, selectorless `imports: [UserCard]`). If you pin a
> different point release, adjust import paths to match that release's surface.

## Design notes
- **Layout:** a 6-column CSS Grid bento; Signal Forms spans 2 rows, Resource spans
  the full width. Collapses to a single column under 880px.
- **Glass + gradient ring:** `backdrop-filter` glass over an animated
  `conic-gradient` border, revealed with a `mask` composite on hover.
- **Motion:** `@property --angle` / `--p` make gradients and the zoneless gauge
  ring genuinely animatable; the aurora backdrop drifts on two offset layers.
- **Reactivity made visible:** the Signal Forms panel counts per-field reactions
  so you can watch updates stay local; the zoneless panel shows ticks vs. the
  "no tick" `setTimeout`; `debounced()` shows the raw vs. settled value side by side.

Backward compatible by design — nothing here forces a migration; it's the new
default path, shown the new way.
