# Frontend Master Lab — Storefront & Checkout

A strictly typed **React 19 + TypeScript + Vite + Tailwind CSS v4** storefront and checkout application built around a live API product catalogue, resilient local persistence, multi-step checkout validation, order history management, and 100% per-file test coverage across all active modules.

## Features & Routes

- **`/` — Product Catalogue & Cart Preview** ([`ApiProducts.tsx`](src/components/ApiProducts.tsx), [`CartPreview.tsx`](src/components/CartPreview.tsx))
  - Fetches live products from DummyJSON with `AbortController` race-condition cancellation, refresh while keeping stale data visible on error, and Fisher–Yates shuffle on manual refresh.
  - Client-side search, category filtering, and price sorting, paired with memoized [`CatalogProductCard`](src/components/CatalogProductCard.tsx) cards and lazy image error fallbacks ([`ProductImage`](src/components/ProductImage.tsx)).
  - Persistent cart state backed by `localStorage` ([`CartContext.tsx`](src/context/CartContext.tsx), [`cartReducer.ts`](src/reducers/cartReducer.ts), [`cartStorage.ts`](src/utils/cartStorage.ts)) with cross-tab `storage` synchronization and floating-point-safe subtotal rounding.
- **`/product/:id` — Product Details** ([`ProductDetails.tsx`](src/components/ProductDetails.tsx))
  - Dedicated product fetch (`getProductById`) with runtime type validation, cancellation, temporary `"✓ Added to Cart!"` confirmation, and `"⚡ Buy Now"` shortcut to checkout.
- **`/playground` — Multi-Step Checkout Wizard** ([`Playground.tsx`](src/components/Playground.tsx), [`useMultiStepForm.ts`](src/hooks/useMultiStepForm.ts))
  - 3-step checkout flow (**Personal → Profile → Review**) built with accessible form primitives (`Input`, `Select`, `Textarea`, `RadioGroup`, `CheckboxGroup`, `Stepper`).
  - Field-level validation with autofocus on the first invalid control, `sessionStorage` draft & validated step persistence, empty-cart submission guard, and order creation with `crypto.randomUUID()` IDs.
- **`/orders` — Order History & Cancellation** ([`Orders.tsx`](src/components/Orders.tsx), [`OrderContext.tsx`](src/context/OrderContext.tsx), [`orderStorage.ts`](src/utils/orderStorage.ts))
  - Status filters (`All`, `Pending`, `Shipped`, `Delivered`, `Cancelled`), `localStorage` persistence with strict runtime schema checks & cross-tab sync, and inline 2-step cancellation confirmation.

## Tech Stack

- **UI & Routing:** React 19, React Router DOM 7 (lazy route chunks + route-scoped [`ErrorBoundary`](src/components/ErrorBoundary.tsx))
- **Language & Styling:** TypeScript 6 (`strict: true`), Tailwind CSS v4
- **Testing & Quality:** Vitest 5 (`jsdom` + Testing Library), V8 coverage (`100%` per-file threshold), ESLint 10 (`typescript-eslint`, `react-hooks`, `react-refresh`)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:coverage` | Run tests and enforce **100% per-file** statement, branch, function, and line coverage |
| `npm run lint` | Run ESLint across the repository |
| `npm run build` | Type-check (`tsc -b`) and create a production build in `dist/` |
| `npm run verify` | Run `test:coverage`, `lint`, and `build` sequentially (also enforced in GitHub Actions CI) |

## Project Structure

```text
src/
├── api/           # DummyJSON fetchers & runtime payload guards
├── components/    # Page screens, cards, ErrorBoundary, and UI form primitives (components/ui/)
├── context/       # CartContext & OrderContext providers with storage sync
├── hooks/         # useProducts & useMultiStepForm custom hooks
├── practice/      # Earlier standalone learning exercises (not part of runtime bundle)
├── reducers/      # Cart state reducer (ADD_ITEM, REMOVE_ITEM, quantities, CLEAR_CART, SYNC_CART)
├── types/         # Shared TypeScript domain types (Product, Order)
└── utils/         # Storage validators, country labels, and shared type guards
```
