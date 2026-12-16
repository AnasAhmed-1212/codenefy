# Codenefy website

Responsive Next.js App Router website using TypeScript, Tailwind CSS 4, and reusable React components with typed props. Content follows the supplied Codenefy brand and content guide.

## Local development

Use `npm run dev`, then visit http://localhost:3000. Dependencies are declared in `package.json`; use `npm install` if they are missing. `npm run lint` checks the code, `npm run build` creates the production build, and `npm start` serves it.

After building, run `node scripts/verify-site.mjs` for route and enquiry smoke checks. Run `node scripts/verify-seo.mjs` for production-domain SEO configuration checks. The enquiry checks use local mock endpoints and synthetic data, start temporary servers on ports 3101 and 3102, and stop those servers afterward.

## Pages and content

Home, About, Services, Contact, Privacy Policy, Terms of Use, and 15 detailed service pages are included. Edit `lib/services.ts` to change descriptions or add a service. Its typed data powers the directory, cards, detail pages, contact choices, metadata, and sitemap. Shared UI is in `components/`; `lib/site.ts` contains brand and process information. No projects, testimonials, statistics, partnerships, or office addresses have been invented.

## Launch configuration

Copy `.env.example` to `.env.local` and set the real domain, verified email, and WhatsApp number. Public settings are embedded during a build: rebuild after changing them.

`NEXT_PUBLIC_SITE_URL` enables canonical URLs, indexing, sitemap entries, and absolute social-image URLs. Leave it blank for a local/unconfigured preview. Use a full origin such as `https://your-real-domain.com`, with no subdirectory.

`NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_CONTACT_PHONE` add direct contact links. The phone should include its international country code.

## Enquiry delivery

The contact page handles all project enquiries, including enquiries started from service pages. To deliver them through Zoho Mail, set the following values in `.env.local` for development and in your hosting provider’s environment for production.

1. If needed, add and verify the brand domain in Zoho Mail, create the mailbox, and configure mail delivery using the records Zoho provides. [Zoho Mail domain setup](https://www.zoho.com/mail/help/adminconsole/email-hosting-setup.html)
2. Set `ZOHO_SMTP_HOST` to the outgoing server shown in your mailbox settings. Set `ZOHO_SMTP_PORT` to `465` for TLS or `587` for STARTTLS. [Zoho Mail SMTP settings](https://www.zoho.com/mail/help/zoho-smtp.html)
3. Set `ZOHO_SMTP_USER` to the full branded mailbox address and `ZOHO_SMTP_PASSWORD` to the app password you generate in Zoho Accounts. Keep the password in the server environment. [Zoho app passwords](https://www.zoho.com/mail/help/adminconsole/two-factor-authentication.html)
4. Set `CONTACT_TO_EMAIL` if enquiries should go to a different inbox. It defaults to `ZOHO_SMTP_USER`. Set `NEXT_PUBLIC_CONTACT_EMAIL` if you also want to display your address on the site.

Enquiry emails use the authenticated Zoho mailbox as the sender and the visitor’s email as the reply address. Restart the server after changing SMTP settings. Rebuild the site after changing public settings. Submit a test enquiry and confirm that it arrives and that Reply opens a message addressed to the visitor.

The form validates input and reports success after the delivery service accepts it. When neither delivery method is configured, submission is disabled. The website does not persist enquiry records.

Existing deployments can continue using `CONTACT_WEBHOOK_URL` and optional `CONTACT_WEBHOOK_SECRET`. When SMTP is configured it takes precedence. The webhook accepts enquiry JSON over HTTPS and should return a 2xx response only after acceptance. HTTP is permitted for localhost testing.

## SEO and accessibility

Each page has a title, description, canonical URL when configured, Open Graph and Twitter metadata. Organization, service, and breadcrumb JSON-LD accompany semantic headings and internal service links. `/sitemap.xml`, `/robots.txt`, a generated 1200×630 social image, an SVG icon, and a custom 404 ship with the app.

Layouts include a skip link, visible keyboard focus, accessible mobile navigation, labeled forms, submission feedback, native FAQ disclosures, responsive grids, and reduced-motion support.

Google Fonts loads Space Grotesk and Inter with system fallbacks. The privacy page describes this external request and the current enquiry implementation. Review the legal pages against the registered business name, actual hosting/delivery providers, retention practices, and local requirements before publishing; the guide did not provide those details.

This checkout is a local implementation. No domain, hosted deployment, or external enquiry destination is provisioned automatically.
