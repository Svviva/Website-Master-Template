import site from './data/site.json';

export const brand = () => site.brandName;

const fmt = (n: number) => n.toLocaleString('en-US');
export const price = (n: number) => `${site.currency} ${fmt(n)}`;

export const waDigits = () => (site.whatsappNumber || '').replace(/[^0-9]/g, '');
export const waLink = (text: string) => (waDigits() ? `https://wa.me/${waDigits()}?text=${encodeURIComponent(text)}` : '');

/** All the wording used across the site. */
export const t = {
  nav: { shop: 'Shop', new: 'New in', lookbook: 'Lookbook', about: 'About', faq: 'Size & FAQ', contact: 'Contact' },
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
