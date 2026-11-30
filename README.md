# Jarmas

A Hebrew, right-to-left home-services directory prototype. Homeowners can search sample profiles by service and city. A professional can publish a profile with a photo, Israeli phone number, service category, city, and description; published profiles include a tap-to-call link.

The marketplace has its own product-focused introduction. Square, photo-led cards open detail views for professionals and marketplace items. It starts with illustrated category tiles for cables and charging, batteries, remotes, and chargers; a tile for other electrical accessories appears when listings in that category exist. Selecting a category navigates to a dedicated product-list page with square photos, prices, and details, and a link back to the categories. Sample listings use Unsplash photos and have no real seller contact details. Professional details show service information and contact options.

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
