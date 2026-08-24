# Aegis: Burn & Runway

> **Aegis is a private survival-runway instrument for solo operators who need to see exactly how long their accessible capital protects them, and what to change next.**

## Product intent

Aegis is not an expense tracker. It turns a concise local financial profile into an operational runway position, safety-reserve milestones, live expense-cut scenarios, and savings targets that respect a three-month reserve floor. The UI is mobile-first and uses a deep OLED-ready visual system so it can be treated as a daily command instrument.

| Area | Implementation |
| --- | --- |
| Privacy | Financial inputs are stored only under `aegis-runway-private-state-v1` in browser `localStorage`. No account, API, or database is used. |
| Cash burn | `fixed monthly expenses + average variable expenses`. |
| Absolute runway | `(total liquid cash / monthly burn) × 30.4`, shown as an exact-day calculation rounded only for display. |
| Safety milestones | The application shows live dollar deltas to 3-, 6-, and 12-month survival reserves. |
| Savings target | Goal amount and timeline produce weekly and monthly contributions, with a reserve and income-margin safety test. |
| PWA | `client/public/manifest.json` supports installation and `client/public/sw.js` provides an offline application shell and runtime asset caching. |

## Local development

Run the development experience from the repository root:

```bash
pnpm dev
```

For the production build and type validation:

```bash
pnpm check
pnpm build
```

## PWA behavior

The service worker caches the application entry, generated visual assets, and subsequently requested static build assets. Once installed or opened once while online, the app shell is available offline. Financial calculations continue because they execute entirely in the browser.

## Deliberate privacy behavior

The **Wipe device data** action removes all Aegis state from the active browser and returns to setup. It is intentionally protected by a confirmation layer because the operation cannot be reversed.
