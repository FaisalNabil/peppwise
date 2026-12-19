// Vercel serverless function: POST /api/lead
// Env: RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL (verified Resend sender), LEAD_WEBHOOK_URL (optional)

const FIELDS = ['name', 'email', 'company', 'interest', 'system', 'deadline', 'message', 'source'];
const MAX = { message: 4000 };

function clean(value, max = 300) {
  return String(value ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  if (clean(body.website)) return res.status(200).json({ ok: true });

  const lead = {};
  for (const f of FIELDS) lead[f] = clean(body[f], MAX[f] || 300);

  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || !lead.interest) {
    return res.status(400).json({ error: 'invalid_input' });
  }

  lead.receivedAt = new Date().toISOString();
  const apiKey = process.env.RESEND_API_KEY;
  const webhook = process.env.LEAD_WEBHOOK_URL;

  if (!apiKey && !webhook) return res.status(503).json({ error: 'not_configured' });

  const tasks = [];

  if (apiKey) {
    const rows = FIELDS.filter(f => f !== 'message')
      .map(f => `<tr><td style="padding:4px 12px 4px 0;color:#666">${f}</td><td>${escapeHtml(lead[f] || '-')}</td></tr>`)
      .join('');
    tasks.push(fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || 'Peppwise Leads <leads@peppwise.com>',
        to: [process.env.LEAD_TO_EMAIL || 'hello@peppwise.com'],
        reply_to: lead.email,
        subject: `Lead: ${lead.interest} · ${lead.company || lead.name} · ${lead.deadline || 'no deadline'}`,
        html: `<table>${rows}</table><p style="white-space:pre-wrap">${escapeHtml(lead.message || '')}</p>`,
      }),
    }).then(r => { if (!r.ok) throw new Error(`resend ${r.status}`); }));
  }

  if (webhook) {
    tasks.push(fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    }).then(r => { if (!r.ok) throw new Error(`webhook ${r.status}`); }));
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some(r => r.status === 'fulfilled');
  results.filter(r => r.status === 'rejected').forEach(r => console.error('lead delivery failed', r.reason));

  return delivered
    ? res.status(200).json({ ok: true })
    : res.status(502).json({ error: 'delivery_failed' });
}
