import site from './data/site.json';

export const brand = () => site.brandName;
export const shortName = () => site.shortName || site.brandName;

const fmt = (n: number) => n.toLocaleString('en-US');
export const price = (n: number) => `${site.currency} ${fmt(n)}`;

export const waDigits = () => (site.whatsappNumber || '').replace(/[^0-9]/g, '');
export const waLink = (text: string) => (waDigits() ? `https://wa.me/${waDigits()}?text=${encodeURIComponent(text)}` : '');

/** All the wording used across the site. */
export const t = {
  nav: { shop: 'Shop', new: 'New in', lookbook: 'Lookbook', fits: 'Fits', about: 'About', faq: 'Size & FAQ', contact: 'Contact' },
  menu: 'Menu',
  skip: 'Skip to content',
  heroKicker: 'out now',
  heroTitle: ['Rep the', 'culture'],
  heroCta: 'Shop the drop',
  orderWa: 'Order on WhatsApp',
  ticker: ['New drop', 'Order on WhatsApp', 'Proudly Ghanaian', 'Limited pieces'],
  featured: 'The drop',
  viewAll: 'View all',
  categoriesTitle: 'Shop by category',
  categories: { all: 'All', tees: 'Tees', hoodies: 'Hoodies', bottoms: 'Bottoms', outerwear: 'Outerwear', accessories: 'Accessories' },
  howTitle: 'How to order',
  how: [
    ['Pick your fit', 'Choose a piece, your size and your colour.'],
    ['Tap Order on WhatsApp', 'Your order is written for you. Just hit send.'],
    ['We confirm & deliver', 'We reply to confirm payment and delivery.'],
  ],
  followTitle: 'Follow the brand',
  followText: 'New drops, restocks and fit pics land on our socials first. Tag us when you rep.',
  badges: { new: 'New', limited: 'Limited', soldOut: 'Sold out' },
  shopTitle: 'Shop all',
  shopIntro: 'Every piece in the current collection.',
  empty: 'Nothing here yet. Check back for the next drop.',
  colour: 'Colour',
  size: 'Size',
  qty: 'Quantity',
  sizeGuide: 'Size guide',
  selectSize: 'Select a size',
  soldOutBtn: 'Sold out',
  waMissing: 'WhatsApp ordering opens soon',
  orderNote: 'You will be taken to WhatsApp with your order filled in. Nothing is charged online.',
  delivery: 'Delivery',
  returns: 'Returns & exchanges',
  payment: 'Payment',
  youMayLike: 'You may also like',
  back: '← Back to shop',
  waOrder: (b: string) => `Hi ${b}! I'd like to order:`,
  waEnquiry: (b: string) => `Hi ${b}! I have a question:`,
  aboutTitle: 'About us',
  contactTitle: 'Contact',
  contactIntro: 'The fastest way to reach us is WhatsApp. We usually reply the same day.',
  chatNow: 'Chat on WhatsApp',
  faqTitle: 'Size guide & FAQ',
  sizeTableCaption: 'Tops — measurements in cm, garment laid flat',
  sizeHead: ['Size', 'Chest width', 'Length'],
  faq: [
    ['How do I order?', 'Open any product, pick your size and colour, then tap “Order on WhatsApp”. We confirm everything in the chat.'],
    ['How do our fits run?', 'Tees and hoodies are cut oversized. If you prefer a regular fit, go one size down.'],
    ['Can I pay with Mobile Money?', 'Payment options are confirmed in the WhatsApp chat when you order. See Payment below.'],
  ],
  bag: {
    title: 'Your bag', open: 'Open bag', add: 'Add to bag', added: 'Added to bag', buyNow: 'Buy now on WhatsApp',
    empty: 'Your bag is empty.', keepShopping: 'Keep shopping', subtotal: 'Subtotal', remove: 'Remove', close: 'Close',
    name: 'Your name', area: 'Delivery area', areaHint: 'e.g. East Legon, Accra', send: 'Send order on WhatsApp',
    clear: 'Clear bag', note: 'Delivery fee and payment are confirmed with you on WhatsApp.', total: 'Total', items: 'items',
  },
  nextDrop: 'Next drop', units: ['Days', 'Hrs', 'Min', 'Sec'], notifyMe: 'Notify me on WhatsApp', followForDrop: 'Follow for the drop',
  waNotify: (b: string, d: string) => `Hi ${b}! Please let me know when ${d} drops.`,
  restock: 'Restocking soon', notifyRestock: 'Notify me when it’s back',
  waRestock: (b: string, n: string) => `Hi ${b}! Please let me know when the ${n} is back in stock.`,
  lookbookTitle: 'Lookbook', lookbookIntro: 'The drops, the fits, the culture.', shopLook: 'Shop the look',
  search: 'Search', searchPh: 'Search hoodies, tees, cargos…', sort: 'Sort', noMatch: 'No pieces match your search.',
  sortOpts: { featured: 'Featured', priceAsc: 'Price: low to high', priceDesc: 'Price: high to low', name: 'Name A–Z' },
  sf: {
    open: 'Find my size', title: 'Find your size', what: 'What are you shopping for?', tops: 'Tops', bottoms: 'Bottoms',
    usual: 'What size do you usually wear?', usualWaist: 'What waist size do you usually wear?', notSure: 'Not sure',
    height: 'Height (cm)', weight: 'Weight (kg)', fit: 'How do you like it to fit?',
    fits: { fitted: 'Closer fit', designed: 'Oversized (as designed)', baggy: 'Extra baggy' },
    go: 'Get my size', result: 'We’d go with', select: 'Select this size', shopTops: 'Shop tops', shopBottoms: 'Shop bottoms',
    notes: {
      fitted: 'Our tops are cut oversized, so for a closer fit we took you one size down.',
      baggy: 'We went one size up for extra room.',
      tall: 'You’re tall, so we went one size up for extra length.',
      closest: 'That exact size isn’t made in this piece, so this is the closest one.',
    },
    missing: 'Pick your usual size, or enter your height and weight.',
    disclaimer: 'A suggestion based on our size chart. Still unsure? Ask us on WhatsApp before you order.',
    close: 'Close',
  },
  fitsPage: {
    title: 'Fit pics', intro: 'How you rep it. Fits from the community.', homeTitle: 'Fits from the streets',
    seeWall: 'See the wall', wornByYou: 'Worn by you', wearing: 'Wearing', getOn: 'Get on the wall',
    how: 'Send your fit pic on WhatsApp, or post it and tag us with',
    consent: 'By sending a photo you agree we can share it on our website and socials. Ask us anytime and we’ll take it down.',
    waMsg: (b: string) => `Hi ${b}! Here’s my fit pic for the wall 📸\nWearing: \nMy Instagram / TikTok handle: \n(photo attached)`,
    placeholder: 'Placeholder', placeholderText: 'Customer fit pics show here',
    empty: 'No fit pics yet. Be the first on the wall.', viewPost: 'View post',
  },
  footerRights: 'All rights reserved.',
  madeIn: 'Proudly Ghanaian',
};

/** SAMPLE measurements — replace with your real garment measurements before launch. */
export const SIZE_TABLE = [
  ['S', '56', '70'],
  ['M', '59', '72'],
  ['L', '62', '74'],
  ['XL', '65', '76'],
  ['XXL', '68', '78'],
];

/**
 * Size finder rules — SAMPLE values. Tune them to how your pieces actually fit.
 * Weight bands are "from this many kg"; the finder picks the last band the customer reaches.
 */
export const SIZE_FINDER = {
  tops: ['S', 'M', 'L', 'XL', 'XXL'],
  bottoms: ['28', '30', '32', '34', '36'],
  topsByWeight: [[0, 'S'], [60, 'M'], [72, 'L'], [84, 'XL'], [96, 'XXL']] as [number, string][],
  bottomsByWeight: [[0, '28'], [60, '30'], [68, '32'], [78, '34'], [90, '36']] as [number, string][],
  tallFromCm: 185,
  fitShift: { fitted: -1, designed: 0, baggy: 1 },
};

/** Which size finder a product category uses (none for accessories). */
export const finderFor = (category: string): 'tops' | 'bottoms' | null =>
  category === 'bottoms' ? 'bottoms' : category === 'accessories' ? null : 'tops';
