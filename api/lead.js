// Vercel serverless function: receives the contact form and forwards it to the
// Zapier workflow "לידים מהאתר – Tal Marketing" (sheet row, WhatsApp alert to
// Tal, thank-you email). The Zapier hook URL lives only in the Vercel env var
// ZAPIER_HOOK_URL, never in the repo.

const MAX = { name: 80, phone: 20, email: 120, business: 120, service: 80, budget: 40, message: 2000, page: 200, utm: 120 };
const cut = (v, n) => (typeof v === 'string' ? v : v == null ? '' : String(v)).trim().slice(0, n);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'body' });

  // Bots: filled the hidden field or submitted faster than a person can type.
  // Answer "ok" so they don't retry, but forward nothing.
  if (cut(body.website, 200) || (Number(body.elapsed) > 0 && Number(body.elapsed) < 2500)) {
    return res.status(200).json({ ok: true });
  }

  const lead = {
    name: cut(body.name, MAX.name),
    phone: cut(body.phone, MAX.phone),
    email: cut(body.email, MAX.email),
    business: cut(body.business, MAX.business),
    service: cut(body.service, MAX.service),
    budget: cut(body.budget, MAX.budget),
    message: cut(body.message, MAX.message),
    page: cut(body.page, MAX.page),
    utm_source: [cut(body.utm_source, MAX.utm), cut(body.utm_medium, MAX.utm)].filter(Boolean).join(' / '),
    utm_campaign: cut(body.utm_campaign, MAX.utm),
  };
  const digits = lead.phone.replace(/\D/g, '');
  if (lead.name.length < 2 || digits.length < 9 || digits.length > 13) {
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
