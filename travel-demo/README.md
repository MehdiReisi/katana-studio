# Roam & Root — Travela-inspired travel agency demo

A separate five-page travel agency website concept inside the KATANA Studio repository. The KATANA website files are not changed by this demo.

## Pages
- Home — large destination hero, trip search, popular destinations, travel styles, testimonials and newsletter
- Destinations — filterable destination gallery
- Experiences — adventure, food, culture and relaxation
- Travel guide — editorial travel stories
- Contact / About — brand story and enquiry form

## Visitor interactions
- Responsive mobile navigation
- Destination category filters
- Trip search form with destination, travel style and date
- Enquiry and newsletter form feedback (front-end demo only)

## Technology
Static HTML, CSS and vanilla JavaScript. No build step or external JavaScript framework is required. Images are loaded from Unsplash and fonts from Google Fonts.

## Important demo limitations
The search currently displays a summary only; it does not query live availability or prices. Contact and newsletter forms do not send messages. A real project would connect these to an email service, CRM or booking provider. There is no secure CMS/admin dashboard in this prototype.

## Deployment
The included GitHub Actions workflow publishes only this `travel-demo/` folder to GitHub Pages. In the repository settings, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. Then push a change to `travel-demo/` (or manually run the workflow). GitHub Pages must be enabled for the repository.

## Customization before client handoff
Replace the demo brand, destination content, email, social links and stock images with the client's approved details. Confirm the final page list, languages, booking workflow, currencies and content-management needs before production.


## Booking prototype (new)
- **Tours**: `tours.html` lists owner-created tours, upcoming availability and completed-tour history.
- **Admin**: `admin.html` creates, edits and deletes tours; sets dates, duration, capacity (1–1,000), two description fields, price/currency, images, payment preference, contact links, written address and map embed.
- **Reservations**: visitors can reserve 1–1,000 seats (subject to remaining capacity), see the total, add a message and attach small files. The browser demo stores attached files locally and the admin panel can download them.
- **Capacity**: reservation counts are calculated from saved reservations; full tours cannot accept more seats.
- **Storage**: all prototype data is stored in the current browser's localStorage. It is not shared across browsers or devices and has no owner authentication.
- **Payments**: payment options are selectable per tour, but checkout is simulated. No card, PayPal, bank or crypto transaction is processed.
- **Production work still required**: secure backend/database, atomic capacity locking against simultaneous bookings, authenticated admin accounts, private document storage, server-side file validation, payment-provider integration and verified payment webhooks. Never use this local demo to collect real identity documents or payments.

For a meaningful prototype test, create a tour in `admin.html`, then open `tours.html` in the same browser and device; both pages share the same local demo data.
