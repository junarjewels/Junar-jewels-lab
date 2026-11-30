# JUNAR JEWELS (static website prototype)

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Files
- `index.html`: page structure
- `css/style.css`: all styling
- `js/products.js`: product data (edit this to add or change products)
- `js/script.js`: menu, filters, wishlist, bag, WhatsApp order, newsletter check
- `images/`: product images (the six design sheets you supplied)

## Before you publish
1. In `js/script.js`, replace `WHATSAPP_NUMBER` with your real number (country code, digits only).
2. In `js/products.js`, add real prices (`price: 4999`). Without a price the site shows "Price on WhatsApp".
3. Replace the design-sheet images with real product photos when you have them.
4. The newsletter form does not save emails yet. Connect it to an email service.
5. Footer links for Shipping & returns, Privacy and Terms show "coming soon". Create those pages before launch.

## What is intentionally not included
- No payment method (GST registration in progress). Orders go through WhatsApp.
- No reviews section (add only genuine reviews).
- No customer accounts or order tracking (need a backend).

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Publish on GitHub Pages
Upload everything to a repository, then Settings > Pages > deploy from the `main` branch, root folder.
