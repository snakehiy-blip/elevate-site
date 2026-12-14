export const GET = ({ site }) => new Response(`User-agent: *\nAllow: /\nSitemap: ${site.toString().replace(/\/$/, '')}/sitemap.xml\n`);
