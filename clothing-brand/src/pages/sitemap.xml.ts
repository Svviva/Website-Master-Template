import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Needs `site` in astro.config.mjs: sitemaps must use full URLs.
export const GET: APIRoute = async ({ site }) => {
  const paths = ['/', '/shop/', '/lookbook/', '/fits/', '/about/', '/faq/', '/contact/', ...(await getCollection('products')).map(p => `/shop/${p.id}/`)];
  const urls = site ? paths.map(p => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n') : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
