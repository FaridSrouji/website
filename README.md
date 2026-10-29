# FixGo

A Hebrew, right-to-left home-services directory prototype. Homeowners can search sample profiles by service and city. A professional can publish a profile with a photo, Israeli phone number, service category, city, and description; published profiles include a tap-to-call link.

## Run locally

From this directory, open `index.html` in a browser, or start a static server:

```sh
python3 -m http.server 8001
```

Then visit `http://localhost:8001`.

## Demo limitations

The sample profiles and their photos are illustrative and have no phone numbers. New profiles and photos are stored in the current browser only; they are not published to a shared server or visible to other visitors. The directory does not verify identities, qualifications, licenses, insurance, or reviews. Before using FixGo with real people, add a backend, secure professional accounts, consent-based profile publishing, photo and phone-number privacy controls, moderation, and a process for reporting or removing listings.
