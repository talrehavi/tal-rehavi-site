// Vercel serverless function: receives the contact form and forwards it to the
// Zapier workflow "לידים מהאתר – Tal Marketing" (sheet row, WhatsApp alert to
// Tal, thank-you email). The Zapier hook URL lives only in the Vercel env var
// ZAPIER_HOOK_URL, never in the repo.

const MAX = { name: 80, phone: 20, email: 120, business: 120, service: 80, budget: 40, message: 2000, page: 200, utm: 120 };
const cut = (v, n) => (typeof v === 'string' ? v : v == null ? '' : String(v)).trim().slice(0, n);
const isEmail = (v) => /^[^\s@<>"'=,;]+@[^\s@<>"'=,;]+\.[^\s@<>"'=,;]+$/.test(v);
const MIN_ELAPSED = 2500;

// Leads land in a spreadsheet: a value starting with = + - @ could run as a formula.
const text = (v, n) => cut(cut(v, n).replace(/^[=+\-@\s]+/, ''), n);
const phoneChars = (v, n) => cut(cut(v, n).replace(/[^\d+\-() ]/g, ''), n);
// The first name opens the thank-you email, so it must not be able to carry a link.
const personName = (v, n) => text(cut(v, n).replace(/[:/\\<>@]/g, ' ').replace(/([a-z0-9])\.(?=[a-z0-9])/gi, '$1 '), n);

// Browsers always send Origin on a POST; the form only ever posts to its own site.
function sameSite(req) {
  try { return new URL(req.headers.origin).host === req.headers.host; } catch (e) { return false; }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method' });
  }

  if (!sameSite(req)) return res.status(403).json({ ok: false, error: 'origin' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'body' });

  // The form always reports how long it was open. Missing or malformed: not our form.
  const elapsed = body.elapsed;
  if (typeof elapsed !== 'number' || !Number.isFinite(elapsed)) return res.status(400).json({ ok: false, error: 'body' });

  // Bots: filled the hidden field or submitted faster than a person can type.
  // Answer "ok" so they don't retry, but forward nothing.
  if (cut(body.website, 200) || elapsed < MIN_ELAPSED) {
    return res.status(200).json({ ok: true });
  }

  const lead = {
    name: personName(body.name, MAX.name),
    phone: phoneChars(body.phone, MAX.phone),
    email: cut(body.email, MAX.email),
    business: text(body.business, MAX.business),
    service: text(body.service, MAX.service),
    budget: text(body.budget, MAX.budget),
    message: text(body.message, MAX.message),
    page: text(body.page, MAX.page),
    utm_source: [text(body.utm_source, MAX.utm), text(body.utm_medium, MAX.utm)].filter(Boolean).join(' / '),
    utm_campaign: text(body.utm_campaign, MAX.utm),
  };
  const digits = lead.phone.replace(/\D/g, '');
  // The free guide asks for a name and an email only; every other form needs a phone.
  const reachable = body.list === 'free-guide' ? isEmail(lead.email) : digits.length >= 9 && digits.length <= 13;
  if (lead.name.length < 2 || !reachable) {
    return res.status(422).json({ ok: false, error: 'invalid' });
  }
  if (lead.email && !isEmail(lead.email)) lead.email = '';

  const hook = process.env.ZAPIER_HOOK_URL;
  if (!hook) {
    console.error('ZAPIER_HOOK_URL is not set');
    return res.status(500).json({ ok: false, error: 'config' });
  }

  try {
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error('zapier ' + r.status);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('lead forward failed', err && err.message);
    return res.status(502).json({ ok: false, error: 'forward' });
  }
};
