import { LANGS, path } from '../content/i18n.js';
import { getPosts } from '../lib/sanity.js';
export async function GET({ site }) {
  const base = site.toString().replace(/\/$/, '');
  const urls = [];
  for (const l of LANGS) {
    urls.push(path(l), path(l, 'insights'), path(l, 'privacy'));
    for (const p of await getPosts(l)) urls.push(path(l, `insights/${p.slug}`));
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${base}${u}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'content-type': 'application/xml' } });
}
