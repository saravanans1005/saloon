# Surya Saloon — premium full-stack website starter

A responsive, single-page premium barbershop website using Next.js App Router, TypeScript, custom CSS, Framer Motion, PostgreSQL and Prisma.

## Included
- Editorial black + champagne-gold design with copper-toned photography
- Responsive desktop navigation and animated mobile drawer
- Service cards with pricing and duration
- Filterable gallery with an animated lightbox
- Barber profiles and animated client-review marquee
- Booking form with server-side validation and database persistence
- Optional Resend booking confirmation email
- Protected admin bookings API endpoint
- SEO title, description, keywords and Open Graph metadata

## Requirements
- Node.js 20.9+
- PostgreSQL database
- npm

## Run locally

```bash
npm install
cp .env.example .env
# Edit .env and set DATABASE_URL. Add Resend and admin secrets if needed.
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open http://localhost:3000.

## Configure before going live
1. Replace the sample Erode location/contact text with the salon's verified address, phone, WhatsApp and opening hours.
2. Replace the sample barber names, Instagram URLs, portraits and gallery images with Surya Saloon's real content and obtain permission for every photo.
3. Confirm actual service prices and durations in `lib/data.ts` and seed data in `prisma/seed.ts`.
4. Set up a verified sender domain in Resend, then set `RESEND_API_KEY` and `BOOKING_FROM_EMAIL`.
5. Set a long random `ADMIN_API_KEY`. The admin bookings endpoint is `GET /api/admin/bookings` and requires an `x-admin-key` header. Do not expose this key in browser code. Build a proper authenticated admin UI before public production use.
6. Configure `NEXT_PUBLIC_SITE_URL`, deploy, and add the production domain to search-console tools.

## Booking API
`POST /api/bookings` accepts JSON:

```json
{
  "customer": "Customer name",
  "phone": "+91XXXXXXXXXX",
  "email": "customer@example.com",
  "service": "Skin Fade",
  "barber": "Arjun",
  "date": "2027-01-15",
  "time": "10:00"
}
```

The booking endpoint validates input, checks that the service and barber exist, rejects an already-occupied barber/time slot, saves the booking and sends an email when Resend is configured. The website currently presents a simple fixed set of time choices; before accepting real public bookings, replace this with a server-generated availability endpoint based on barber working hours, service duration, breaks, holidays and existing bookings. Add database-level concurrency protection/transactional slot locking so simultaneous requests cannot claim the same slot. Also add rate limiting, CAPTCHA or bot protection, consent/privacy text, and proper admin authentication before production.

## Notes
- The booking form does not collect payment. Payment gateway integration is intentionally not enabled; connect a provider such as Razorpay only after the business account and payment flow are ready.
- Gallery images and profile photos are sample remote Unsplash images, not real Surya Saloon work. Replace them before launch.
- The service endpoint falls back to local sample data if the database is not connected; booking creation requires a working database.
