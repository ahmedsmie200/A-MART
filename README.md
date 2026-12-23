# A-Mart

Fashion e-commerce storefront built with the Next.js App Router and TypeScript. Catalog browsing by category and brand, product pages, cart, wishlist, order history, and credentials sign-in.

**Live demo:** https://a-mart-murex.vercel.app

## Features

- **Catalog.** Products, categories and brands on dynamic routes (`/products/[productId]`, `/categories/[categoryId]`, `/brands/[brandId]`), with route-level loading skeletons.
- **Cart and checkout.** Cart page, add-to-cart as a server action, a checkout session component, and an orders page.
- **Accounts.** NextAuth credentials provider (`app/api/auth/[...nextauth]`), register and login forms validated with React Hook Form and Zod, profile page backed by server actions.
- **Wishlist.** Client component with a server action and its own error handling.
- **UI.** Tailwind CSS v4 with shadcn/Radix primitives, Embla carousel, responsive navbar and footer, plus 15 static pages (about, careers, shipping, returns, size guide, track order, policies).
- **Formatting.** Prices formatted as EGP with `Intl.NumberFormat` (`Helpers/formatCurrency.ts`).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/Radix UI · NextAuth · React Hook Form + Zod · Embla Carousel

## Data

Product and account data come from the public Route e-commerce API (`ecommerce.routemisr.com/api/v1`), called from server components, server actions and the NextAuth credentials provider. Because it is a shared training API, the demo's cart and orders are not private data.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. No environment variables are required.
