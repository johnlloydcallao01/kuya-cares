# Spa Central Massage

The public website for Spa Central Massage, also operating as Central Massage
and Spa. The site presents professional home, condominium and hotel massage
services across Metro Manila.

## Local development

From the monorepo root:

```bash
pnpm --dir apps/web-landing dev
```

The app runs on [http://localhost:3003](http://localhost:3003).

## Pages

- `/` — Home and holiday promotion
- `/services` — Massage styles and additional treatments
- `/pricing` — Hourly service rates, massage packages, promotion and booking conditions
- `/about` — Business overview
- `/service-areas` — Metro Manila coverage
- `/contact` — Phone details and booking request form
- `/faq` — Booking and service questions
- `/privacy-policy` and `/terms` — Website and booking information

## Booking requests

The contact page submits service, massage-package or holiday-promotion requests
to the CMS endpoint at `{NEXT_PUBLIC_API_URL}/spa-central/booking-request`.
The CMS validates the request and sends a Resend email to the Spa Central
Massage inbox; booking details and Resend credentials are not handled by this
app's server. A request is not an appointment until Spa Central Massage
confirms it directly.

For local development, set `NEXT_PUBLIC_API_URL=http://localhost:3001/api` in
`.env.local` and run the CMS locally. In production, set it to
`https://cms.kuyacares.com/api`. Resend credentials and Spa booking email
settings belong only in the CMS server environment. The form includes
client-side validation; the CMS validates submissions, checks allowed origins,
applies a honeypot and rate limit, and sends the email.

The locally bundled hero photo is illustrative stock imagery, not a photo of
the Spa Central Massage team. Replace it with approved business photography
before launch if available.

## Validation

```bash
pnpm --dir apps/web-landing type-check
pnpm --dir apps/web-landing lint
pnpm --dir apps/web-landing build
```
