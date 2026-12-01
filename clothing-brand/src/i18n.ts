import site from './data/site.json';

export type Lang = 'en' | 'ar';

/** Prefix a site path with /ar for Arabic pages. */
export const href = (lang: Lang, path: string) => (lang === 'ar' ? `/ar${path === '/' ? '/' : path}` : path);

/** Pick the Arabic field when present, e.g. pick(product, 'name', 'ar'). */
export function pick<T extends Record<string, any>>(obj: T, key: string, lang: Lang): string {
  return (lang === 'ar' && obj[`${key}_ar`]) || obj[key] || '';
}

export const brand = (lang: Lang) => pick(site, 'brandName', lang);

export const price = (n: number, lang: Lang) =>
  lang === 'ar' ? `${n.toLocaleString('en-US')} ${site.currency_ar}` : `${site.currency} ${n.toLocaleString('en-US')}`;

/** Arabic pages are built only when `arabicEnabled` is true in site.json. */
export const arabicEnabled = site.arabicEnabled === true;

/** Price format shared with client-side scripts (bag). */
export const priceFormat = (lang: Lang) => ({ cur: lang === 'ar' ? site.currency_ar : site.currency, after: lang === 'ar' });

export const waDigits = () => (site.whatsappNumber || '').replace(/[^0-9]/g, '');
export const waLink = (text: string) => (waDigits() ? `https://wa.me/${waDigits()}?text=${encodeURIComponent(text)}` : '');

export const t = {
  en: {
    nav: { shop: 'Shop', new: 'New in', lookbook: 'Lookbook', about: 'About', faq: 'Size & FAQ', contact: 'Contact' },
    langSwitch: 'عربي',
    langSwitchLabel: 'التبديل إلى العربية',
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
  },
  ar: {
    nav: { shop: 'المتجر', new: 'الجديد', lookbook: 'لوك بوك', about: 'من نحن', faq: 'المقاسات والأسئلة', contact: 'تواصل' },
    langSwitch: 'EN',
    langSwitchLabel: 'Switch to English',
    menu: 'القائمة',
    skip: 'انتقل إلى المحتوى',
    heroKicker: 'متوفر الآن',
    heroTitle: ['مثّل', 'الثقافة'],
    heroCta: 'تسوّق الإصدار',
    orderWa: 'اطلب عبر واتساب',
    ticker: ['إصدار جديد', 'اطلب عبر واتساب', 'علامة غانية بفخر', 'قطع محدودة'],
    featured: 'الإصدار',
    viewAll: 'عرض الكل',
    categoriesTitle: 'تسوّق حسب الفئة',
    categories: { all: 'الكل', tees: 'تيشيرتات', hoodies: 'هوديز', bottoms: 'بناطيل وشورتات', outerwear: 'جاكيتات', accessories: 'إكسسوارات' },
    howTitle: 'طريقة الطلب',
    how: [
      ['اختر قطعتك', 'اختر القطعة والمقاس واللون.'],
      ['اضغط «اطلب عبر واتساب»', 'تُكتب رسالة الطلب تلقائياً، فقط اضغط إرسال.'],
      ['نؤكد ونوصّل', 'نرد عليك لتأكيد الدفع والتوصيل.'],
    ],
    followTitle: 'تابعنا',
    followText: 'الإصدارات الجديدة وإعادة التوفير تُنشر على حساباتنا أولاً.',
    badges: { new: 'جديد', limited: 'محدود', soldOut: 'نفدت الكمية' },
    shopTitle: 'كل المنتجات',
    shopIntro: 'جميع قطع المجموعة الحالية.',
    empty: 'لا توجد منتجات هنا بعد. ترقّب الإصدار القادم.',
    colour: 'اللون',
    size: 'المقاس',
    qty: 'الكمية',
    sizeGuide: 'دليل المقاسات',
    selectSize: 'اختر المقاس',
    soldOutBtn: 'نفدت الكمية',
    waMissing: 'الطلب عبر واتساب قريباً',
    orderNote: 'سيتم فتح واتساب مع تفاصيل طلبك جاهزة. لا يتم أي دفع عبر الموقع.',
    delivery: 'التوصيل',
    returns: 'الاسترجاع والاستبدال',
    payment: 'الدفع',
    youMayLike: 'قد يعجبك أيضاً',
    back: '→ العودة إلى المتجر',
    waOrder: (b: string) => `مرحباً ${b}! أود طلب:`,
    waEnquiry: (b: string) => `مرحباً ${b}! لدي استفسار:`,
    aboutTitle: 'من نحن',
    contactTitle: 'تواصل معنا',
    contactIntro: 'أسرع طريقة للتواصل معنا هي واتساب. نرد عادةً في نفس اليوم.',
    chatNow: 'راسلنا على واتساب',
    faqTitle: 'دليل المقاسات والأسئلة الشائعة',
    sizeTableCaption: 'القطع العلوية — القياسات بالسنتيمتر والقطعة ممددة',
    sizeHead: ['المقاس', 'عرض الصدر', 'الطول'],
    faq: [
      ['كيف أطلب؟', 'افتح أي منتج، اختر المقاس واللون، ثم اضغط «اطلب عبر واتساب». نؤكد كل التفاصيل في المحادثة.'],
      ['كيف تكون المقاسات؟', 'التيشيرتات والهوديز بقصة واسعة. إذا كنت تفضل قصة عادية اختر مقاساً أصغر.'],
      ['هل يمكنني الدفع عبر موبايل موني؟', 'يتم تأكيد طرق الدفع في محادثة واتساب عند الطلب. راجع قسم الدفع أدناه.'],
    ],
    bag: {
      title: 'حقيبتك', open: 'افتح الحقيبة', add: 'أضف إلى الحقيبة', added: 'تمت الإضافة إلى الحقيبة', buyNow: 'اشترِ الآن عبر واتساب',
      empty: 'حقيبتك فارغة.', keepShopping: 'متابعة التسوق', subtotal: 'المجموع', remove: 'إزالة', close: 'إغلاق',
      name: 'اسمك', area: 'منطقة التوصيل', areaHint: 'الحي والمدينة', send: 'أرسل الطلب عبر واتساب',
      clear: 'إفراغ الحقيبة', note: 'يتم تأكيد رسوم التوصيل والدفع معك عبر واتساب.', total: 'الإجمالي', items: 'قطع',
    },
    nextDrop: 'الإصدار القادم', units: ['يوم', 'ساعة', 'دقيقة', 'ثانية'], notifyMe: 'نبّهني عبر واتساب', followForDrop: 'تابعنا للإصدار',
    waNotify: (b: string, d: string) => `مرحباً ${b}! أرجو تنبيهي عند صدور ${d}.`,
    restock: 'يعود قريباً', notifyRestock: 'نبّهني عند توفره',
    waRestock: (b: string, n: string) => `مرحباً ${b}! أرجو تنبيهي عندما يتوفر ${n} من جديد.`,
    lookbookTitle: 'لوك بوك', lookbookIntro: 'الإصدارات، الإطلالات، الثقافة.', shopLook: 'تسوّق الإطلالة',
    search: 'بحث', searchPh: 'ابحث عن هودي، تيشيرت…', sort: 'ترتيب', noMatch: 'لا توجد قطع مطابقة لبحثك.',
    sortOpts: { featured: 'المميز', priceAsc: 'السعر: من الأقل', priceDesc: 'السعر: من الأعلى', name: 'الاسم' },
    footerRights: 'جميع الحقوق محفوظة.',
    madeIn: 'علامة غانية بفخر',
  },
};

/** SAMPLE measurements — replace with your real garment measurements before launch. */
export const SIZE_TABLE = [
  ['S', '56', '70'],
  ['M', '59', '72'],
  ['L', '62', '74'],
  ['XL', '65', '76'],
  ['XXL', '68', '78'],
];
