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
