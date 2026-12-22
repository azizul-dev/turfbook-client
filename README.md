# TurfBook — Client

Turf booking platform for Dhaka. Players find a turf, pick a free hourly slot and pay online. Turf owners approve bookings, and the admin manages the whole platform.

> Work in progress. The full README (live links, test logins, design decisions) comes at the end.

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + daisyUI 5

## Folder structure

```text
src/
├── app/          # every folder here is a page (route)
├── components/   # reusable UI pieces (Navbar, TurfCard ...)
├── data/         # demo data, used until the backend is ready
├── lib/          # small helper functions
└── types/        # shared TypeScript types
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000
