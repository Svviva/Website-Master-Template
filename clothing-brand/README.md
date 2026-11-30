# Clothing brand website (Ghanaian streetwear)

A streetwear store for a Ghanaian youth brand, built with Astro. Prices are in Ghana cedis (GH₵) and the colours follow the Ghana flag (gold, red, green, black), including an original kente-inspired stripe.
Arabic (right-to-left) pages are built in but switched off. Set `"arabicEnabled": true` in `src/data/site.json` to turn them on.
Customers browse products, pick size, colour and quantity, and tap **Order on WhatsApp**. The order message is written for them. There is no online payment, cart or account.

## Pages
| Page | Arabic (if on) | What it is |
|---|---|---|
| `/` | `/ar/` | Home: hero, featured drop, categories, how to order |
| `/shop/` | `/ar/shop/` | All products with category filters (`?cat=hoodies` works as a link) |
| `/shop/<product>/` | `/ar/shop/<product>/` | Product page with size/colour/qty and WhatsApp order |
| `/about/` | `/ar/about/` | Brand story |
| `/faq/` | `/ar/faq/` | Size guide, ordering, delivery, payment, returns |
| `/contact/` | `/ar/contact/` | WhatsApp, email, socials |

## Before launch: replace every placeholder
- [ ] `src/data/site.json`: brand name (both languages), tagline, city, currency, **WhatsApp number** (country code, digits only, e.g. 233XXXXXXXXX), email, social links (Instagram, TikTok, Snapchat, X), delivery / payment (e.g. MoMo) / returns text, about text.
  Until a WhatsApp number is set, order buttons show "WhatsApp ordering opens soon".
- [ ] `src/content/products/`: the 8 products are **samples**. Prices are sample cedi amounts. Replace the names, prices, sizes and colours with your real ones.
- [ ] Product images in `public/images/products/` are drawn placeholders. Replace them with real photos of your pieces (square, ideally on a plain light background).
- [ ] `src/i18n.ts` → `SIZE_TABLE`: **sample measurements**. Replace them with your real garment measurements.
- [ ] `public/favicon.svg` and `public/og.svg`: replace with your logo. For link previews on WhatsApp and Instagram, use a 1200×630 JPG or PNG.
- [ ] `astro.config.mjs`: set `site: 'https://yourdomain.com'`.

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
