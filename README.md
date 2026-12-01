# Jarmas

A Hebrew, right-to-left home-services directory prototype. Homeowners can search sample profiles by service and city. A professional can publish a profile with a photo, Israeli phone number, service category, city, and description; published profiles include a tap-to-call link.

The marketplace has its own product-focused introduction. Square, photo-led cards open detail views for professionals and marketplace items. It starts with illustrated category tiles for cables and charging, batteries, remotes, and chargers; a tile for other electrical accessories appears when listings in that category exist. Selecting a category navigates to a dedicated product-list page with square photos, prices, and details, and a link back to the categories. Sample listings use product-matched illustrations and have no real seller contact details. Professional details show service information and contact options.

The marketplace lets visitors post electrical accessories with a category, photo, price, description, and contact number, and edit or delete those listings from the same browser. The three quick-start selectors open product categories, filter service professionals, and choose a contact method. Older browser-saved listings without a product type remain available under “other electrical accessories.”

The selected section is remembered separately for mobile and desktop in each browser.

## Run locally

From this directory, open `index.html` in a browser, or start a static server:

```sh
python3 -m http.server 8002
```

Then visit `http://localhost:8002`.

## Publish for review

The GitHub Actions workflow in `.github/workflows/deploy.yml` deploys this static site to GitHub Pages whenever a commit is pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. After the workflow succeeds, the review site will be available at `https://faridsrouji.github.io/website/`.

## Demo limitations

The sample profiles and their photos are illustrative and have no phone numbers. New profiles, marketplace listings, and photos are stored in the current browser only; they are not published to a shared server or visible to other visitors. The directory does not verify identities, qualifications, licenses, insurance, or reviews. Before using Jarmas with real people, add a backend, secure accounts and listing ownership, consent-based publishing, photo and phone-number privacy controls, moderation, and a process for reporting or removing listings.

## Verified ratings scaffold

`supabase/schema.sql` defines private order records, customer payment appeals, verified 0–5-star reviews, and public rating summaries. The `submit-review` and `appeal-order` Edge Functions check the signed-in customer and order status on the server. An open appeal blocks new reviews; appeals have no deadline and require manual Jarmas review. No automatic refund is issued.

This is not a live payment integration. The checkout demo lets visitors select credit card, Apple Pay, or PayPal, but it does not collect payment details, contact a payment provider, charge the buyer, or create orders. Product publishing and service profiles are still browser-local, and there is not yet a payment-provider checkout or signed payment callback to create trusted order records. Until those flows are implemented and tested with merchant accounts, no review can be treated as verified and no real payment should be collected. Real card details must be entered only in a provider-hosted or provider-tokenized checkout, never stored or handled directly by this static site.

To prepare the review backend, create a Supabase project, run `supabase/schema.sql` in its SQL editor, deploy the two functions, and set the Edge Function secret `SITE_ORIGIN` to `https://faridsrouji.github.io`. Put only the Supabase project URL and public anon key in `supabase-config.js`; never put the service-role key or payment-provider secrets in browser files or GitHub Pages. Configure Supabase Auth's site URL and redirect URLs for the deployed site. A production rollout also needs shared server-backed product/professional listings, payment-provider checkouts for the selected methods with verified payment callbacks, and an admin process for appeal resolution.

## Login, admin dashboard, and anonymous analytics

The login/register form and admin dashboard require the same Supabase project. After running `supabase/schema.sql`, deploy the `record-visit` and `admin-dashboard` Edge Functions in addition to the two review functions. Set the Edge Function secret `SITE_ORIGIN` to the site's origin (`https://faridsrouji.github.io`, without `/website`). Supabase provides the project URL and keys to its Edge Functions; the service-role key must remain server-side. Add the project URL and public anon key to `supabase-config.js`, and configure Supabase Auth's site URL and redirect URLs for `https://faridsrouji.github.io/website/`.

To create an administrator securely, register the intended account through the website and confirm its email. In the Supabase SQL editor, grant that specific account admin access using its registered email:

```sql
insert into public.admin_users (user_id)
select id from auth.users where email = 'admin@example.com'
on conflict (user_id) do nothing;
```

Replace the example address with the intended administrator's email. The admin role is stored in a private table; the browser never receives a service-role key, and the dashboard Edge Function checks that role before returning registered-user email addresses. Do not make `admin_users` publicly readable.

The dashboard reports anonymous browser sessions and client-measured load duration for the previous 14 days, along with registered-user counts and a paginated account list. The session identifier is random, stored only in the current browser tab session, and contains no name, email, IP address, or user agent; each analytics request prunes visit records older than 90 days. These counts are approximate and the public visit endpoint can be manipulated; they are not audit or billing data. GitHub Pages does not expose server CPU, memory, or server load, so the dashboard only reports Supabase endpoint health and browser-observed load time. The site's footer discloses the retention period and that account emails are visible to configured administrators.
