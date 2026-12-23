<div align="center">

# ⚽ TurfBook

**Book a turf in Dhaka in minutes, not phone calls.**

Players find a turf, pick a free one-hour slot and pay online.
Turf owners list their turfs and approve bookings. The admin manages users and watches every payment.

**[Live site](https://turfbook-client-six.vercel.app)** · **[API](https://turfbook-server-sigma.vercel.app)** · **[Server repo](https://github.com/azizul-dev/turfbook-server)**

![TurfBook home page](docs/screenshots/home.jpg)

</div>

## Try it

Every demo account uses the password **`Demo@123`**. The login page also has one-click demo buttons.

| Role | Email | What to try |
| --- | --- | --- |
| Customer | `tanvir@gmail.com` | Book a slot and pay, then cancel a booking to get a refund |
| Owner | `rakib.owner@turfbook.com` | Add a turf, approve or reject a booking |
| **Admin** | `admin@turfbook.com` | Change a user's role, block a user, see all payments |

**Test payment card:** `4242 4242 4242 4242`, any future date, any CVC. Stripe runs in test mode, so no real money is taken.

`imran@gmail.com` is a blocked demo user. Logging in as him shows the "account is blocked" message.

## The problem

Booking a turf in Dhaka usually means calling several managers to find one free hour, paying in cash, and hoping nobody else booked the same slot.

TurfBook shows the free slots of every turf in one place, takes payment online and never lets two people book the same hour.

## Features by role

### Customer (player)

- Search turfs by name or area, filter by sport and area, sort by price, rating or name. Search, filters and pages all run on the server, and every choice is kept in the URL.
- Open a turf, choose a day and a free hour. Taken and past hours can't be chosen.
- Pay with Stripe. The booking becomes **paid** only after the server checks the payment with Stripe.
- See booking history with the payment status of each booking, and cancel a pending or paid booking before the game. A paid booking is refunded through Stripe.

| Find turfs | Turf details and slot picker |
| --- | --- |
| ![Find Turfs page](docs/screenshots/find-turfs.jpg) | ![Turf details page](docs/screenshots/turf-details.jpg) |

| Stripe test payment | Customer dashboard |
| --- | --- |
| ![Stripe Checkout](docs/screenshots/stripe-checkout.jpg) | ![Customer dashboard](docs/screenshots/customer-dashboard.jpg) |

### Turf owner

- Add, edit and delete their own turfs. A turf with paid or approved bookings can't be deleted.
- Approve or reject paid bookings. Rejecting refunds the player. Mark a game completed after its hour is over.
- See income per turf.

| Owner dashboard | Booking requests |
| --- | --- |
| ![Owner dashboard](docs/screenshots/owner-dashboard.jpg) | ![Booking requests](docs/screenshots/owner-bookings.jpg) |

### Admin

- See all users, search them and filter by role.
- Change a user's role, block or unblock a user. A blocked user is logged out at once. An admin can't change their own account.
- See every booking and every payment, with site-wide stats.

| Admin overview | Manage users |
| --- | --- |
| ![Admin overview](docs/screenshots/admin-overview.jpg) | ![Manage users](docs/screenshots/admin-users.jpg) |

### On a phone

Every page works from 375px phones to large screens.

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" alt="Home page on a phone" width="260" />
  <img src="docs/screenshots/mobile-dashboard.jpg" alt="Dashboard on a phone" width="260" />
</p>

## How a booking works

```text
Choose a slot ─► Checkout ─► Stripe payment page ─► Success page
                    │               │                    │
                    │               │                    └─ server asks Stripe "was it paid?"
                    │               │                       then the booking becomes "paid"
                    │               └─ "Back" on Stripe frees the slot again
                    └─ server checks the slot and holds it for 30 minutes
```

**Status flow:** `pending → paid → approved → completed`, or `cancelled`. Each move is checked on the server:

- The player can cancel while the booking is `pending` or `paid`, before the game starts.
- The owner can approve or reject a `paid` booking, and mark an `approved` one `completed` after its hour.

**No double booking:** MongoDB has a unique index on turf + date + hour for every booking that is not cancelled. Even if two people press "Pay" at the same moment, only one booking is saved.

## Security

### Where the login token is stored, and why

- The server signs a **JWT** and sends it in an **httpOnly, secure, sameSite cookie** named `token`.
  - JavaScript can't read an httpOnly cookie, so an XSS attack can't steal the token. A token kept in `localStorage` could be stolen.
  - The browser sends the cookie with every request on its own.
- The browser calls `/api/...` on the frontend's own domain, and `next.config.ts` forwards it to the Express server. So the cookie is first-party, and `src/proxy.ts` can read it to guard private pages before they load.
- JavaScript keeps only the user's name, photo and role in `localStorage`, so the navbar can show them. On each page load `GET /api/auth/me` checks they are still valid, for example after the admin blocks the user.

### How each private request is checked on the server

```text
request ─► verifyToken ─► verifyRole("owner") / verifyAdmin ─► zod validation ─► controller
           who are you?    are you allowed here?               is the data valid?  business rules
```

- Private pages (`/checkout`, `/payment`, `/dashboard`) send logged-out visitors to `/login?redirect=...`, and after login they come back to the same page.
- Forms are checked with zod in the browser **and** on the server, with the same rules.
- Login and register allow 10 wrong tries per 15 minutes from one IP.
- Prices, roles and owner ids always come from the server, never from the browser.

## Design decision

**All data access goes through `src/services/`.**

Pages never call `fetch` directly. They call functions such as `getTurfs()` or `cancelBooking()`, which use one helper, `src/lib/api.ts`.

I first built the whole frontend on demo data behind these same functions. When the real API was ready, the change was mostly inside `src/services/*` and `src/lib/session.ts`. Pages kept their structure: components only stopped passing the user id, because the server now reads the user from the login cookie.

## Tech stack

| Part | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, `proxy.ts`), React 19, TypeScript |
| Styling | Tailwind CSS v4, daisyUI 5 (custom dark `turfbook` theme), Motion animations |
| Forms | react-hook-form, zod |
| Auth and payment | JWT in an httpOnly cookie, Google Identity Services, Stripe Checkout |
| Backend | Express 5, MongoDB with Mongoose ([turfbook-server](https://github.com/azizul-dev/turfbook-server)) |
| Hosting | Vercel (frontend and API), MongoDB Atlas |

## Folder structure

```text
src/
├── app/              # every folder is a page (route)
│   ├── (main)/       # public pages with navbar + footer: home, turfs, login, checkout ...
│   └── dashboard/    # customer/, owner/, admin/, each with its own layout
├── components/       # UI pieces, grouped by page: home/, turf/, auth/, dashboard/ ...
├── hooks/            # useAuth, useData, useDebounce
├── lib/              # api helper, zod schemas, session, small helpers
├── services/         # every call to the API (auth, turfs, bookings, admin)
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
