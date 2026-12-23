# TurfBook — Client

**TurfBook is a turf booking platform for Dhaka.** Players find a turf, pick a free one-hour slot and pay online. Turf owners list their turfs and approve bookings. The admin manages users and watches every booking and payment.

> **Status:** connected to the real API ([turfbook-server](https://github.com/azizul-dev/turfbook-server)). Live links are added after deployment.

## The problem

Booking a turf in Dhaka usually means calling several managers to find one free hour, paying in cash, and hoping nobody else booked the same slot. TurfBook shows the free slots of every turf in one place, takes payment online and never lets two people book the same hour.

## Roles

| Role | What they can do |
| --- | --- |
| **Customer (player)** | Search turfs, book a slot, pay, see booking history with payment status, cancel a pending or paid booking (a paid one is refunded) |
| **Turf owner** | Add, edit and delete their own turfs, approve or reject booking requests, mark games completed, see income per turf |
| **Admin** | See all users, change roles, block and unblock users, see all bookings and all payments, see site stats |

## Main features

- **Find Turfs page** with search, sport and area filters, sort and pagination. Every choice is kept in the URL, so a filtered list can be shared or reloaded.
- **Booking flow:** turf details → choose a day and a free hour → checkout → Stripe payment (test mode) → success page, where the server verifies the payment with Stripe.
- **Booking status flow:** `pending → paid → approved → completed`, or `cancelled` (refund when it was paid).
- **No double booking:** a booked or past slot can't be chosen, and the slot is checked again right before payment.
- **Private pages** (`/checkout`, `/payment`, `/dashboard`) are guarded by `src/proxy.ts`. After login the user is sent back to the page they wanted.
- **A dashboard for each role**, with its own sidebar menu, stats and real data. A user who opens another role's dashboard sees "Access denied".
- **Forms validated with zod** (login, register, add/edit turf). The backend will use the same rules.
- **Loading, empty and error states** on every page, plus custom 404 and error pages.
- **Responsive** from 375px phones to large screens. The dark "floodlit turf" theme uses daisyUI, with Motion animations.

## Demo accounts

Every demo account uses the password **`Demo@123`**. The login page also has one-click demo buttons.

| Role | Email |
| --- | --- |
| Customer | tanvir@gmail.com |
| Owner | rakib.owner@turfbook.com |
| Admin | admin@turfbook.com |

`imran@gmail.com` is a blocked demo user. Logging in as him shows the "account is blocked" message.

## Where the login token is stored, and why

- The server signs a **JWT** and sends it in an **httpOnly, secure, sameSite cookie** named `token`.
  - JavaScript can't read an httpOnly cookie, so an XSS attack can't steal the token. A token kept in `localStorage` could be stolen.
  - The browser sends the cookie with every request on its own.
  - On the server, `verifyToken` checks the JWT and `verifyRole` / `verifyAdmin` check the role on every private API.
- The browser calls `/api/...` on the frontend's own domain, and `next.config.ts` rewrites it to the Express server. So the cookie is first-party, and `src/proxy.ts` can read it to guard private pages before they load.
- JavaScript keeps only the user's name, photo and role in `localStorage`, so the navbar can show them. On each page load `GET /api/auth/me` checks they are still valid, for example after the admin blocks the user.

## Design decision

**All data access goes through `src/services/`.** Pages never call `fetch` directly: they call functions such as `getTurfs()` or `cancelBooking()`, which use one helper, `src/lib/api.ts`. The app was first built on demo data behind these same functions. Switching to the real API mostly changed `src/services/*` and `src/lib/session.ts`. Pages kept their structure: components only stopped passing the user id, because the server now reads the user from the login cookie. The payment success page and the home sections were the only bigger changes, since they now load real data.

## Tech stack

- Next.js 16 (App Router, `proxy.ts`) + React 19 + TypeScript
- Tailwind CSS v4 + daisyUI 5 (custom `turfbook` theme)
- Motion (animations), lucide-react and react-icons (icons)
- react-hook-form + zod (forms and validation), sonner (toasts)
- Google Identity Services (Google login), Stripe Checkout (payment)

## Folder structure

```text
src/
├── app/              # every folder is a page (route)
│   ├── (main)/       # public pages with navbar + footer: home, turfs, login, checkout ...
│   └── dashboard/    # customer/, owner/, admin/ — each with its own layout
├── components/       # UI pieces, grouped by page: home/, turf/, auth/, dashboard/ ...
├── hooks/            # useAuth, useData, useDebounce
├── lib/              # helpers, zod schemas, session, dashboard menus
├── services/         # every call to the "server" (demo now, API later)
├── types/            # shared TypeScript types
└── proxy.ts          # guards private pages before they load
```

## Run locally

Start [turfbook-server](https://github.com/azizul-dev/turfbook-server) first, then:

```bash
npm install
cp .env.example .env.local   # API_URL and the Google Client ID
npm run dev
```

Open http://localhost:3000
