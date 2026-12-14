// Cloudflare Pages Function: POST /api/lead
// Primește cererea din formular și o trimite în Telegram.
// Variabile de mediu (Cloudflare → Pages → Settings → Variables):
//   TELEGRAM_BOT_TOKEN  — tokenul de la @BotFather
//   TELEGRAM_CHAT_ID    — ID-ul chatului/grupului unde vin cererile

const esc = (s = '') => String(s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c])).slice(0, 300);
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Anti-spam: câmp ascuns (honeypot) și validări simple
  if (d.website) return json({ ok: true });
  const name = (d.name || '').trim();
  const phone = (d.phone || '').trim();
  if (name.length < 2 || phone.replace(/\D/g, '').length < 6) return json({ ok: false, error: 'validation' }, 422);
  if (!d.consent) return json({ ok: false, error: 'consent' }, 422);

  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return json({ ok: false, error: 'not_configured' }, 500);

  const text = [
    '🟢 <b>Cerere nouă de pe site</b>',
    `👤 ${esc(name)}`,
    `📞 ${esc(phone)}`,
    `🧩 ${esc(d.service || '—')}`,
    `💬 Canal: ${esc(d.channel || '—')}`,
    `🌐 Limba: ${esc(d.lang || '—')} · ${esc(d.page || '')}`,
  ].join('\n');

  const tg = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, parse_mode: 'HTML', disable_web_page_preview: true }),
  });

  if (!tg.ok) return json({ ok: false, error: 'telegram' }, 502);
  return json({ ok: true });
}

export const onRequest = () => json({ ok: false, error: 'method_not_allowed' }, 405);
