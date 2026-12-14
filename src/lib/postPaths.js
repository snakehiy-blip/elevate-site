import { LANGS, path } from '../content/i18n.js';
import { getPosts } from './sanity.js';
// Generează căile articolelor + legăturile hreflang între limbi (după poziția în listă)
export async function postPaths(langs) {
  const all = Object.fromEntries(await Promise.all(LANGS.map(async (l) => [l, await getPosts(l)])));
  return langs.flatMap((lang) => all[lang].map((post, i) => {
    const alt = Object.fromEntries(LANGS.map((l) => [l, all[l][i] ? path(l, `insights/${all[l][i].slug}`) : path(l, 'insights')]));
    return { params: lang === 'ro' ? { slug: post.slug } : { lang, slug: post.slug }, props: { lang, post, alt } };
  }));
}
