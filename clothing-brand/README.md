# Hypelincc (Hplc.est) website

The online store for **Hypelincc** (short: **Hplc.est**), a Ghanaian streetwear brand for young people, built with Astro. Prices are in Ghana cedis (GH₵) and the colours are the official Ghana flag colours (red `#CE1126`, gold `#FCD116`, green `#006B3F`, black star), used for the accents, an original kente-inspired stripe, and the flag itself (`src/components/GhanaFlag.astro`) next to "Proudly Ghanaian".
Customers browse products, pick size, colour and quantity, and tap **Buy now on WhatsApp**. The order message is written for them. Customers can also collect several pieces in a bag and send them as one order. There is no online payment and no customer accounts.

## Pages
| Page | What it is |
|---|---|
| `/` | Home: hero, featured drop, categories, how to order |
| `/shop/` | All products with category filters (`?cat=hoodies` works as a link) |
| `/shop/<product>/` | Product page with size/colour/qty and WhatsApp order |
| `/lookbook/` | Campaign photos per drop, each look links to its products |
| `/fits/` | Fit pics wall: customer photos, what they're wearing, and how to get on the wall |
| `/about/` | Brand story |
| `/faq/` | Size guide, ordering, delivery, payment, returns |
| `/contact/` | WhatsApp, email, socials |

## Features
- **Bag:** customers add several pieces, then send one WhatsApp message with every item, size, colour, quantity, the total, their name and delivery area. The bag is kept in their browser between visits. A **Buy now** button still sends a single item straight away.
- **Drop countdown:** set `nextDropDate` (e.g. `2027-01-16T19:00:00Z`, which is 7 pm in Ghana) and `nextDropName` in `site.json`. A countdown with "Notify me on WhatsApp" appears on the home page and hides itself once the date passes or if the date is empty.
- **Sold-out pieces** show "Restocking soon" and a "Notify me when it's back" WhatsApp button.
- **Size finder:** a "Find my size" button on product pages (not on one-size items) asks for the customer's usual size, or their height and weight, and how they like it to fit. It suggests a size and can select it for them. It also appears inline on the Size & FAQ page. The rules are **samples** in `SIZE_FINDER` in `src/i18n.ts`; tune them to how your pieces actually fit.
- **Fit pics wall:** `/fits/` shows customer photos, with a strip on the home page and a "Worn by you" section on each product page that has fits. "Get on the wall" opens WhatsApp with a ready-made message, and shows your hashtag (`fitsHashtag` in `site.json`). Add fits in `src/content/fits/` or through `/admin`, and only post photos the customer agreed to share.
- **Shop search and sorting** (price low→high, high→low, name), plus category filters.
- **Search engines and sharing:** product details Google can read (price in GHS, in stock / sold out), `sitemap.xml`, `robots.txt` and a 1200×630 link-preview image (`public/og.jpg`).
- **Speed:** Lighthouse (mobile) scores 100 for performance, accessibility, best practices and SEO on home, shop, product and lookbook pages. Fonts load without blocking the page.


- [x] Brand name: **Hypelincc**, short name **Hplc.est** (`brandName` / `shortName` in `src/data/site.json`).
- [ ] `src/data/site.json`: tagline, city, currency, **WhatsApp number** (country code, digits only, e.g. 233XXXXXXXXX), email, social links (Instagram, TikTok, Snapchat, X), delivery / payment (e.g. MoMo) / returns text, about text.
  Until a WhatsApp number is set, order buttons show "WhatsApp ordering opens soon".
- [ ] `src/content/products/`: the 8 products are **samples**. Prices are sample cedi amounts. Replace the names, prices, sizes and colours with your real ones.
- [ ] Product images in `public/images/products/` are drawn placeholders. Replace them with real photos of your pieces (square, ideally on a plain light background).
- [ ] `src/i18n.ts` → `SIZE_TABLE`: **sample measurements**. Replace them with your real garment measurements.
- [ ] `public/favicon.svg`: currently an "H" monogram in Ghana colours. Replace it with the real logo when ready.
- [ ] `public/og.jpg`: link-preview image shown when the site is shared on WhatsApp, Instagram or X. Replace it with a 1200×630 JPG that shows your brand name or logo.
- [ ] `src/content/fits/placeholder-*.md`: six sample tiles labelled "Placeholder". Delete them once real fit pics arrive.
- [ ] `fitsHashtag` in `site.json`: set to `#HYPELINCC` for now. Change it if the brand uses a different hashtag.
- [ ] `SIZE_FINDER` in `src/i18n.ts`: sample size rules. Adjust them to your real fits, together with `SIZE_TABLE`.
- [ ] `src/content/lookbook/drop-01.md`: swap the drawings for real photos from your shoot (portrait 4:5 works best).
- [ ] `nextDropDate` / `nextDropName` in `site.json`: the date is a sample. Set your real one, or leave the date empty to hide the countdown.
- [ ] `astro.config.mjs`: set `site: 'https://yourdomain.com'`. This also fills in `sitemap.xml` and the full link-preview URLs.

## Adding a product
Copy any file in `src/content/products/`, rename it (the file name becomes the URL) and edit the fields.
Or use the content manager at `/admin` once it's deployed on Netlify (see below).

## Run locally
```bash
cd clothing-brand
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/
```

## Deploy (Netlify)
1. New site → import this repository → set **Base directory** to `clothing-brand`.
2. To use `/admin`: Site settings → Identity → Enable, then Services → Git Gateway → Enable, and invite yourself.
   Set `branch` in `public/admin/config.yml` to the branch Netlify deploys.
   If you move this folder into its own repository, remove the `clothing-brand/` prefix from the paths in that file.
