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

This is not a live payment integration. The current checkout remains a demo and does not create orders. Product publishing and service profiles are still browser-local, and there is not yet a PayPlus checkout or signed payment callback to create trusted order records. Until those flows are implemented and tested with a PayPlus merchant account, no review can be treated as verified and no real payment should be collected.

To prepare the review backend, create a Supabase project, run `supabase/schema.sql` in its SQL editor, deploy the two functions, and set the Edge Function secret `SITE_ORIGIN` to `https://faridsrouji.github.io`. Put only the Supabase project URL and public anon key in `supabase-config.js`; never put the service-role key or PayPlus secrets in browser files or GitHub Pages. Configure Supabase Auth's site URL and redirect URLs for the deployed site. A production rollout also needs shared server-backed product/professional listings, a PayPlus checkout and verified callback, and an admin process for appeal resolution.
