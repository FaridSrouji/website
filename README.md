# Jarmas

A Hebrew, right-to-left home-services directory prototype. Homeowners can search sample profiles by service and city. A professional can publish a profile with a photo, Israeli phone number, service category, city, and description; published profiles include a tap-to-call link.

Square, photo-led cards open detail views for professionals and marketplace items. The marketplace includes illustrative electrical and electronic products, such as a USB cable, batteries, a TV remote, and a USB charger; real listings show seller contact options, while examples are clearly marked and have no real seller contact details. Professional details show service information and contact options.

The marketplace lets visitors post products with a category, photo, price, description, and contact number, and edit or delete those listings from the same browser. The three quick-start selectors filter products and service professionals and choose a contact method.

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
