// POST /api/feedback: the site's feedback form, passed on to the developer's Telegram.
// Secrets come from the Pages project (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID); nothing is stored here.
// The game never calls this; it only links to the form page.

const MAX_MESSAGE = 2000;
const MIN_MESSAGE = 3;
const MAX_CONTACT = 200;
const RATE_LIMIT = 5;            // submissions per address per window
const RATE_WINDOW_S = 600;       // 10 minutes

const PAGES = {
  tr: { ok: '/geri-bildirim-tamam', fail: '/geri-bildirim-olmadi' },
  en: { ok: '/en/feedback/thanks/', fail: '/en/feedback/error/' },
};

function go(request, path) {
  return new Response(null, {
    status: 303,
    headers: { Location: new URL(path, request.url).toString(), 'Cache-Control': 'no-store' },
  });
}

async function hashAddress(ip) {
  const data = new TextEncoder().encode('kiris-feedback:' + ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Best effort without KV: the Cache API is per data centre and only works on the custom domain
// (on *.pages.dev and in local dev it may be a no-op), so a small in-memory map backs it up per isolate.
const memory = new Map();

async function overLimit(ip) {
  if (!ip) return false;
  const key = await hashAddress(ip);
  const now = Math.floor(Date.now() / 1000);

  const seen = memory.get(key);
  let count = seen && seen.until > now ? seen.count : 0;

  let cache = null;
  const cacheKey = new Request('https://kiris-rate.invalid/' + key);
  try {
    cache = caches.default;
    const hit = await cache.match(cacheKey);
    if (hit) count = Math.max(count, Number(await hit.text()) || 0);
  } catch (e) { cache = null; }

  if (count >= RATE_LIMIT) return true;
  count += 1;
  memory.set(key, { count, until: now + RATE_WINDOW_S });
  if (memory.size > 5000) memory.clear();
  if (cache) {
    try {
      await cache.put(cacheKey, new Response(String(count), {
        headers: { 'Cache-Control': 'max-age=' + RATE_WINDOW_S },
      }));
    } catch (e) { /* ignore */ }
  }
  return false;
}

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch (e) {
    return go(request, PAGES.tr.fail);
  }

  const lang = form.get('lang') === 'en' ? 'en' : 'tr';
  const pages = PAGES[lang];

  // Only accept posts from our own pages.
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return go(request, pages.fail);

  // Honeypot: people never see this field. Pretend it worked and drop it.
  const trap = String(form.get('website') || '');
  if (trap.trim() !== '') return go(request, pages.ok);

  const message = String(form.get('message') || '').replace(/\r\n/g, '\n').trim();
  const contact = String(form.get('contact') || '').replace(/\s+/g, ' ').trim();
  if (message.length < MIN_MESSAGE || message.length > MAX_MESSAGE) return go(request, pages.fail);
  if (contact.length > MAX_CONTACT) return go(request, pages.fail);

  if (await overLimit(request.headers.get('CF-Connecting-IP'))) return go(request, pages.fail);

  const token = env.TELEGRAM_BOT_TOKEN;
  const chatId = env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return go(request, pages.fail);

  const text = [
    'Kiriş geri bildirim (' + lang.toUpperCase() + ')',
    '',
    message,
    '',
    'İletişim: ' + (contact || '-'),
  ].join('\n');

  try {
    const res = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return go(request, pages.fail);
  } catch (e) {
    return go(request, pages.fail);
  }
  return go(request, pages.ok);
}

export function onRequest({ request }) {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}
