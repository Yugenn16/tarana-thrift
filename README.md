# Tara na Thrift

Digital product catalog for a local thrift / ukay-ukay business. Customers browse items, screenshot them, and order by messaging the official **Tara na Thrift** Facebook page. No cart, no checkout, no customer accounts.

## Tech Stack

- React 19 + Vite + JavaScript
- Tailwind CSS v4
- React Router 7
- Firebase (Authentication, Cloud Firestore) + Cloudinary (free plan, image uploads)
- Lucide React + custom Facebook/TikTok icons

## Quick Start

```bash
npm install
cp .env.example .env   # fill in Firebase values (see below)
npm run dev
```

> **Demo mode:** if `.env` is empty/missing, the app runs in demo mode with sample products and login `demo@tarana.ph` / `demo1234` so you can preview everything without Firebase.

## Firebase Setup

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication** → Email/Password sign-in.
3. Create **Firestore** database (Standard edition, production mode).
4. Add a web app and copy its config into `.env` (see `.env.example`).
5. Publish the rules in `firestore.rules` (console → Firestore → Rules → Publish).
6. Add your admin user in Authentication (or set `VITE_ADMIN_EMAIL` to restrict admin access to one email).

> No Firebase Storage needed — product photos are uploaded to **Cloudinary** (free plan, no credit card required).

## Cloudinary Setup (free image uploads)

1. Sign up at [cloudinary.com](https://cloudinary.com) (free plan).
2. Dashboard → **Settings → Upload → Upload presets → Add upload preset**.
3. Set **Signing Mode** to **Unsigned**, then save.
4. Copy your **Cloud name** (top of the dashboard) and the **preset name** into `.env` as `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`.

Images land in the `tarana-thrift` folder of your Cloudinary account, where you can manage/delete them anytime.

## Public Website

| Route            | Purpose                        |
| ---------------- | ------------------------------ |
| `/`              | Home — hero, new arrivals, categories, how to order |
| `/shop`          | All products — search, category & status filters |
| `/product/:id`   | Product details + how to order |

## Admin (protected by Firebase Auth)

| Route                     | Purpose                        |
| ------------------------- | ------------------------------ |
| `/admin/login`            | Admin login                    |
| `/admin/dashboard`        | Stats + quick actions          |
| `/admin/products`         | Manage products (edit, delete, mark sold/available) |
| `/admin/products/add`     | Add product with image upload  |
| `/admin/products/edit/:id`| Edit product                   |
| `/admin/settings`         | Business name, tagline, Facebook/TikTok URLs, location, contact |

Settings saved in `/admin/settings` are stored in Firestore (`config/business`) and applied across the whole public site instantly — no code changes needed.

## Environment Variables

See `.env.example`. The only optional one is `VITE_ADMIN_EMAIL`, which restricts the admin area to a single email address.

## Deployment

Works on Vercel, Netlify, or Firebase Hosting (standard SPA build — `npm run build` outputs to `dist/`; configure a rewrite of all routes to `index.html` for the client-side router).
