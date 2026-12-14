// Încărcare conținut din Sanity la build (fără SDK, prin API-ul HTTP public).
// Dacă variabilele de mediu lipsesc sau Sanity nu răspunde, se folosește conținutul local.
import { CASES, POSTS } from '../content/data.js';

const PROJECT = import.meta.env.SANITY_PROJECT_ID;
const DATASET = import.meta.env.SANITY_DATASET || 'production';
const API = '2024-10-01';

async function groq(query, params = {}) {
  if (!PROJECT) return null;
  const qs = new URLSearchParams({ query });
  for (const [k, v] of Object.entries(params)) qs.set(`$${k}`, JSON.stringify(v));
  const url = `https://${PROJECT}.apicdn.sanity.io/v${API}/data/query/${DATASET}?${qs}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const json = await res.json();
    return json.result;
  } catch (e) {
    console.warn('[sanity] fallback la conținutul local:', e.message);
    return null;
  }
}

const img = (asset, w = 1200) => {
  if (!asset?._ref) return null;
  const [, id, dim, fmt] = asset._ref.split('-');
  return `https://cdn.sanity.io/images/${PROJECT}/${DATASET}/${id}-${dim}.${fmt}?w=${w}&auto=format`;
};

export async function getCases(lang) {
  const r = await groq(`*[_type=="caseStudy" && language==$lang] | order(order asc){category,title,result,metric,metricLabel,image}`, { lang });
  if (!r?.length) return CASES[lang];
  return r.map((c) => ({ ...c, image: img(c.image?.asset) }));
}

export async function getPosts(lang) {
  const r = await groq(`*[_type=="post" && language==$lang] | order(date desc){"slug":slug.current,tag,minutes,date,title,excerpt,body,image}`, { lang });
  if (!r?.length) return POSTS[lang];
  return r.map((p) => ({ ...p, image: img(p.image?.asset), body: (p.body || []).map((b) => (b.children || []).map((c) => c.text).join('')) }));
}
