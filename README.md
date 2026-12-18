# Creators.app

Clickable front end for the Creators.app Figma design. React (JavaScript), Vite, Tailwind CSS,
shadcn/ui and the Context API. There is no backend: `src/services/mockAuth.js` stands in for one
and keeps accounts in `localStorage`.

## Run

```
npm install
npm run dev
```

## Try the sign-in flow

| Path | Use |
| --- | --- |
| Existing account, email | `aanya@example.com` / `Password@1` → dashboard |
| New account, email | any other email → create password → profile → website → dashboard |
| Existing account, phone | `90000 00000`, code `482916` → dashboard |
| New account, phone | any other number, code `482916` → profile → website → dashboard |
| Username taken | `maya`, `admin` or `creator` |

To start over, clear the site's local storage.

## Try the bookings flow

Open **Bookings** in the sidebar. The demo accounts above are already set up. A new account sees the
intro first, until its availability has been saved once.

- The sample data is set on Monday, Oct 5, 2026, the date used in the design.
- **Demo: next call** in the sidebar moves the clock, to show the lobby and live states of the next
  call. It is not part of the design. On any page except Calls, those states also show a reminder.

## Status

- Login and registration, and bookings: done for desktop, tablet and mobile
- The Figma file has desktop frames only. Smaller layouts are adapted from them: the sidebar becomes a
  menu below 1024px, and the two-column booking pages stack below 1280px.
- No design exists for past calls, the call room, the public booking page or call pricing. Pricing is
  a read-only list. The others show a short message.
