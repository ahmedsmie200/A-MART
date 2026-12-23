# A-Mart end-to-end tests

Playwright suite for the A-Mart storefront. It runs against a URL you pass in, so the same tests work on the deployed demo and on a local dev server.

## Install

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test                                      # against the live demo
BASE_URL=http://localhost:3000 npm test       # against a local dev server
npm run report                                # open the last HTML report
```

## What is covered

| File | Checks |
|---|---|
| `tests/smoke.spec.ts` | Home page loads with the hero and main navigation, footer links to the policy pages, unknown route returns a 404 |
| `tests/catalog.spec.ts` | Product listing renders products with EGP prices, product detail opens, categories and brands pages list their items |
| `tests/auth.spec.ts` | Cart sends a signed-out visitor to the login page, the login form shows validation errors on an empty submit, the wishlist shows its empty state |

Two projects run every test: desktop Chrome and an emulated Pixel 5, so mobile layout regressions show up too. 20 tests, all passing against the live demo when this was added.

## Not covered yet

The signed-in flow (add to cart, checkout, order history) needs a seeded test account, because the demo shares a public training API and the tests should not create accounts on it. To add it, set `E2E_EMAIL` and `E2E_PASSWORD` and add a `storageState` setup project.
