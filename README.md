# UrbanFit — Contemporary Luxury & Streetwear E-Commerce

A full-featured fashion e-commerce storefront built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Firebase** (Auth + Cloud Firestore).

---

## Tech Stack

- **Framework:** Next.js 16 (`App Router`, Turbopack, `generateStaticParams`, `generateMetadata`, Server Actions, Route Handlers, `proxy.js`)
- **UI & Styling:** React 19, Tailwind CSS v4 (`@tailwindcss/postcss`), FontAwesome 7, self-hosted `Montserrat` via `next/font/google`
- **Backend & Auth:** Firebase Authentication (Email/Password, Google OAuth, Phone OTP) & Cloud Firestore (user profiles, cart, wishlist, orders, reviews)
- **Testing & Linting:** Vitest, React Testing Library, JSDOM, ESLint 10 (with React Compiler rules)

---

## Key Features

- **App Router & Static Generation:**
  - Server Components for static content (`HomePage`, `AboutPage`) with granular `<Suspense>` boundaries on query-driven routes.
  - Pre-rendered product detail pages (`● SSG` via `generateStaticParams`) and dynamic OpenGraph SEO metadata (`generateMetadata`).
  - Route-level `loading.jsx` and `error.jsx` boundaries plus custom `not-found.jsx`.
- **Edge Route Protection (`src/proxy.js`):**
  - Protects `/profile` and `/orders` via session cookies, redirecting unauthenticated requests to `/login?redirect=...`.
- **Server-Side Validation & Actions:**
  - `POST /api/checkout/validate` ([`src/app/api/checkout/validate/route.js`](src/app/api/checkout/validate/route.js)) recomputes authoritative line-item prices, coupon discounts (`FIRST20`, `URBAN10`, `FREESHIP`), and delivery fees on the server.
  - Next.js Server Actions ([`src/app/actions/storefront.js`](src/app/actions/storefront.js)) handle newsletter, support contact, and return/exchange submissions.
- **Storefront Experience:**
  - Multi-filter catalog (`/products`), instant fuzzy search with keyboard shortcut (`/`), quick-view modal, size guide, pincode delivery checker, and fullscreen lightbox gallery.
  - Persistent cart drawer, multi-currency switcher (`INR`, `USD`, `EUR`, `GBP`, `AED`), wishlist, multi-step checkout, live order tracking, and printable GST tax invoice generator.

---

## Project Structure

```text
src/
├── app/                    # Next.js App Router pages, layouts, API routes & Server Actions
│   ├── api/checkout/validate/route.js
│   ├── actions/storefront.js
│   ├── product/[id]/page.jsx
│   ├── layout.jsx
│   ├── loading.jsx
│   ├── error.jsx
│   └── not-found.jsx
├── views/                  # Page view components
├── components/             # Modular UI (account, auth, cart, catalog, checkout, home, layout, product)
├── contexts/               # Cart, Wishlist, Orders, Currency, Search, Category, Toast providers
├── reducers/               # Account & checkout state machines
├── hooks/                  # Custom hooks (debounce, infinite batch, keyboard shortcuts, etc.)
├── utils/                  # Firebase Auth, Firestore services, search engine, invoice generator
├── data/                   # Product catalog & category groups
├── test/                   # Vitest unit & component tests (35 suites, 84 tests)
└── proxy.js                # Next.js 16 route protection proxy
```

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Create a `.env` file in the project root with your Firebase project credentials:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Run locally
```bash
# Development server (http://localhost:3000)
npm run dev

# Production build & start
npm run build
npm run start
```

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle and SSG pages |
| `npm run start` | Start Next.js production server |
| `npm test` | Run Vitest suite (`vitest run`) |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run lint` | Run ESLint across the repository |

