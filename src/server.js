'use strict';
const express = require('express');
const path = require('node:path');
const { openDb } = require('./db');
const auth = require('./auth');
const { interpret, parseDigits, extractAmount, isValidPhone } = require('./parser');
const { latinToTamil } = require('../public/translit.js');
const tn = (name) => latinToTamil(name); // names spoken/shown in Tamil replies are always Tamil script

const TZ_OFFSET_MIN = Number(process.env.TZ_OFFSET_MIN || 330); // IST
const TODAY_SQL = `date(e.created_at, '${TZ_OFFSET_MIN >= 0 ? '+' : '-'}${Math.abs(TZ_OFFSET_MIN)} minutes') = date('now', '${TZ_OFFSET_MIN >= 0 ? '+' : '-'}${Math.abs(TZ_OFFSET_MIN)} minutes')`;
const MONTH_SQL = `strftime('%Y-%m', e.created_at, '${TZ_OFFSET_MIN >= 0 ? '+' : '-'}${Math.abs(TZ_OFFSET_MIN)} minutes') = strftime('%Y-%m', 'now', '${TZ_OFFSET_MIN >= 0 ? '+' : '-'}${Math.abs(TZ_OFFSET_MIN)} minutes')`;
const BALANCE_SQL = `COALESCE(SUM(CASE e.type WHEN 'credit' THEN e.amount ELSE -e.amount END), 0)`;

function cleanPhone(p) {
  const d = String(p || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) return d.slice(2);
  return d;
}
const validPhone = (p) => /^[6-9]\d{9}$/.test(p);
const validPin = (p) => /^\d{4,6}$/.test(String(p || ''));
const fmt = (n) => Number(n).toLocaleString('en-IN');

// ---- Tamil text-to-speech (server side, so it does not depend on voices installed on the phone/PC) ----
const ttsCache = new Map();
function ttsChunks(text) {
  const out = [];
  for (const part of String(text).split(/(?<=[.!?])\s+/).filter(Boolean)) {
    let x = part;
    while (x.length > 180) { const k = x.lastIndexOf(' ', 180); out.push(x.slice(0, k > 0 ? k : 180)); x = x.slice(k > 0 ? k : 180).trim(); }
    if (x) out.push(x);
  }
  return out;
}
async function synthTamil(text, doFetch) {
  if (ttsCache.has(text)) return ttsCache.get(text);
  const bufs = [];
  for (const chunk of ttsChunks(text)) {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ta&q=${encodeURIComponent(chunk)}`;
    const r = await doFetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36', Referer: 'https://translate.google.com/' } });
    if (!r.ok) throw new Error(`tts_${r.status}`);
    bufs.push(Buffer.from(await r.arrayBuffer()));
  }
  const audio = Buffer.concat(bufs);
  if (!audio.length) throw new Error('tts_empty');
  if (ttsCache.size > 300) ttsCache.delete(ttsCache.keys().next().value);
  ttsCache.set(text, audio);
  return audio;
}

function createApp(db, opts = {}) {
  const doFetch = opts.ttsFetch || fetch;
  const app = express();
  app.use(express.json({ limit: '50kb' }));

  const q = {
    userByPhone: db.prepare('SELECT * FROM users WHERE phone = ?'),
    userById: db.prepare('SELECT id, name, shop_name, phone FROM users WHERE id = ?'),
    insertUser: db.prepare('INSERT INTO users (name, shop_name, phone, pin_hash, pin_salt) VALUES (?,?,?,?,?)'),
    customers: db.prepare(`
      SELECT c.id, c.name, c.phone, ${BALANCE_SQL} AS balance, MAX(e.created_at) AS last_entry
      FROM customers c LEFT JOIN entries e ON e.customer_id = c.id
      WHERE c.user_id = ? GROUP BY c.id ORDER BY balance DESC, c.name`),
    customer: db.prepare('SELECT id, name, phone FROM customers WHERE id = ? AND user_id = ?'),
    customerByName: db.prepare('SELECT id, name, phone FROM customers WHERE user_id = ? AND lower(name) = lower(?)'),
    insertCustomer: db.prepare('INSERT INTO customers (user_id, name, phone) VALUES (?,?,?)'),
    updateCustomer: db.prepare('UPDATE customers SET name = ?, phone = ? WHERE id = ? AND user_id = ?'),
    balance: db.prepare(`SELECT ${BALANCE_SQL} AS balance FROM entries e WHERE e.customer_id = ?`),
    entries: db.prepare('SELECT id, type, amount, note, created_at FROM entries WHERE customer_id = ? AND user_id = ? ORDER BY created_at DESC, id DESC'),
    insertEntry: db.prepare('INSERT INTO entries (user_id, customer_id, type, amount, note) VALUES (?,?,?,?,?)'),
    entry: db.prepare('SELECT id, customer_id FROM entries WHERE id = ? AND user_id = ?'),
    deleteEntry: db.prepare('DELETE FROM entries WHERE id = ? AND user_id = ?'),
    totals: db.prepare(`
      SELECT
        COALESCE(SUM(CASE e.type WHEN 'credit' THEN e.amount ELSE -e.amount END),0) AS pending,
        COALESCE(SUM(CASE WHEN e.type='credit' AND ${TODAY_SQL} THEN e.amount END),0) AS today_credit,
        COALESCE(SUM(CASE WHEN e.type='payment' AND ${TODAY_SQL} THEN e.amount END),0) AS today_paid,
        COALESCE(SUM(CASE WHEN e.type='credit' AND ${MONTH_SQL} THEN e.amount END),0) AS month_credit,
        COALESCE(SUM(CASE WHEN e.type='payment' AND ${MONTH_SQL} THEN e.amount END),0) AS month_paid
      FROM entries e WHERE e.user_id = ?`),
    exportRows: db.prepare(`
      SELECT c.name AS customer, e.type, e.amount, e.note, e.created_at
      FROM entries e JOIN customers c ON c.id = e.customer_id
      WHERE e.user_id = ? ORDER BY e.created_at, e.id`),
  };

  // ---------- helpers ----------
  const wrap = (fn) => (req, res) => {
    try { fn(req, res); } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'server_error' });
    }
  };

  function requireAuth(req, res, next) {
    const h = req.headers.authorization || '';
    const uid = auth.readToken(h.startsWith('Bearer ') ? h.slice(7) : null);
    const user = uid ? q.userById.get(uid) : null;
    if (!user) return res.status(401).json({ error: 'unauthorized' });
    req.user = user;
    next();
  }

  const summaryFor = (userId) => {
    const t = q.totals.get(userId);
    const customers = q.customers.all(userId);
    const owing = customers.filter((c) => c.balance > 0);
    return {
      pending: t.pending,
      today_credit: t.today_credit,
      today_paid: t.today_paid,
      month_credit: t.month_credit,
      month_paid: t.month_paid,
      recovery_rate: t.month_credit > 0 ? Math.round((t.month_paid / t.month_credit) * 100) : null,
      customer_count: customers.length,
      owing_count: owing.length,
      top_pending: owing.slice(0, 5).map((c) => ({ id: c.id, name: c.name, balance: c.balance })),
    };
  };

  // ---------- public ----------
  app.get('/api/health', (_req, res) => res.json({ ok: true }));

  app.post('/api/register', wrap((req, res) => {
    const { name, shop_name, pin } = req.body || {};
    const phone = cleanPhone(req.body && req.body.phone);
    if (!name || !String(name).trim() || !shop_name || !String(shop_name).trim()) return res.status(400).json({ error: 'name_required' });
    if (!validPhone(phone)) return res.status(400).json({ error: 'invalid_phone' });
    if (!validPin(pin)) return res.status(400).json({ error: 'invalid_pin' });
    if (q.userByPhone.get(phone)) return res.status(409).json({ error: 'phone_exists' });
    const salt = auth.newSalt();
    const info = q.insertUser.run(String(name).trim().slice(0, 60), String(shop_name).trim().slice(0, 80), phone, auth.hashPin(pin, salt), salt);
    const user = q.userById.get(Number(info.lastInsertRowid));
    res.status(201).json({ token: auth.signToken(user.id), user });
  }));

  app.post('/api/login', wrap((req, res) => {
    const phone = cleanPhone(req.body && req.body.phone);
    const pin = req.body && req.body.pin;
    if (auth.tooManyFails(phone)) return res.status(429).json({ error: 'too_many_attempts' });
    const row = validPhone(phone) ? q.userByPhone.get(phone) : null;
    if (!row || !validPin(pin) || !auth.verifyPin(pin, row.pin_salt, row.pin_hash)) {
      auth.recordFail(phone);
      return res.status(401).json({ error: 'invalid_credentials' });
    }
    auth.clearFails(phone);
    res.json({ token: auth.signToken(row.id), user: q.userById.get(row.id) });
  }));

  // ---------- authenticated ----------
  app.use('/api', requireAuth);

  app.get('/api/me', (req, res) => res.json({ user: req.user }));

  app.get('/api/summary', wrap((req, res) => res.json(summaryFor(req.user.id))));

  app.get('/api/customers', wrap((req, res) => res.json({ customers: q.customers.all(req.user.id) })));

  app.post('/api/customers', wrap((req, res) => {
    const name = String((req.body && req.body.name) || '').trim().slice(0, 60);
    const phone = cleanPhone(req.body && req.body.phone) || null;
    if (!name) return res.status(400).json({ error: 'name_required' });
    if (phone && !validPhone(phone)) return res.status(400).json({ error: 'invalid_phone' });
    const existing = q.customerByName.get(req.user.id, name);
    if (existing) return res.status(409).json({ error: 'customer_exists', customer: existing });
    const info = q.insertCustomer.run(req.user.id, name, phone);
    res.status(201).json({ customer: q.customer.get(Number(info.lastInsertRowid), req.user.id) });
  }));

  app.patch('/api/customers/:id', wrap((req, res) => {
    const c = q.customer.get(Number(req.params.id), req.user.id);
    if (!c) return res.status(404).json({ error: 'not_found' });
    const name = req.body && req.body.name !== undefined ? String(req.body.name).trim().slice(0, 60) : c.name;
    const phone = req.body && req.body.phone !== undefined ? (cleanPhone(req.body.phone) || null) : c.phone;
    if (!name) return res.status(400).json({ error: 'name_required' });
    if (phone && !validPhone(phone)) return res.status(400).json({ error: 'invalid_phone' });
    q.updateCustomer.run(name, phone, c.id, req.user.id);
    res.json({ customer: q.customer.get(c.id, req.user.id) });
  }));

  app.get('/api/customers/:id', wrap((req, res) => {
    const c = q.customer.get(Number(req.params.id), req.user.id);
    if (!c) return res.status(404).json({ error: 'not_found' });
    const entries = q.entries.all(c.id, req.user.id);
    // running balance, oldest -> newest
    let run = 0;
    const withRunning = [...entries].reverse().map((e) => {
      run += e.type === 'credit' ? e.amount : -e.amount;
      return { ...e, running: run };
    }).reverse();
    res.json({ customer: c, balance: run, entries: withRunning });
  }));

  app.post('/api/entries', wrap((req, res) => {
    const { customer_id, customer_name, type, note } = req.body || {};
    const amount = Number(req.body && req.body.amount);
    if (!['credit', 'payment'].includes(type)) return res.status(400).json({ error: 'invalid_type' });
    if (!Number.isInteger(amount) || amount < 1 || amount > 10000000) return res.status(400).json({ error: 'invalid_amount' });
    let cust = null;
    if (customer_id) cust = q.customer.get(Number(customer_id), req.user.id);
    else if (customer_name && String(customer_name).trim()) {
      const nm = String(customer_name).trim().slice(0, 60);
      cust = q.customerByName.get(req.user.id, nm);
      if (!cust) {
        const ph = cleanPhone(req.body && req.body.customer_phone);
        const info = q.insertCustomer.run(req.user.id, nm, validPhone(ph) ? ph : null);
        cust = q.customer.get(Number(info.lastInsertRowid), req.user.id);
      }
    }
    if (!cust) return res.status(400).json({ error: 'customer_required' });
    const info = q.insertEntry.run(req.user.id, cust.id, type, amount, note ? String(note).slice(0, 200) : null);
    res.status(201).json({
      entry: { id: Number(info.lastInsertRowid), type, amount },
      customer: cust,
      balance: q.balance.get(cust.id).balance,
    });
  }));

  // Undo / delete an entry
  app.delete('/api/entries/:id', wrap((req, res) => {
    const e = q.entry.get(Number(req.params.id), req.user.id);
    if (!e) return res.status(404).json({ error: 'not_found' });
    q.deleteEntry.run(e.id, req.user.id);
    res.json({ ok: true, balance: q.balance.get(e.customer_id).balance });
  }));

  // Interpret a spoken sentence: entry draft (needs confirmation) or answer to a question.
  app.post('/api/voice/interpret', wrap((req, res) => {
    const text = String((req.body && req.body.text) || '').slice(0, 300);
    const alts = Array.isArray(req.body && req.body.alternatives)
      ? req.body.alternatives.slice(0, 5).map((a) => String(a).slice(0, 300)).filter((a) => a && a !== text) : [];
    const customers = q.customers.all(req.user.id);
    const r = interpret(text, customers, alts);
    if (r.kind === 'phone') return res.json(r);
    if (r.kind === 'entry') {
      const known = r.customer_id ? customers.find((c) => c.id === r.customer_id) : null;
      return res.json({ ...r, current_balance: known ? known.balance : 0 });
    }
    if (r.kind === 'query') {
      const s = summaryFor(req.user.id);
      const out = (answer, answer_en, extra = {}) => res.json({ kind: 'query', intent: r.intent, text, answer, answer_en, ...extra });
      switch (r.intent) {
        case 'total_pending':
          return out(`மொத்த பாக்கி ${s.pending} ரூபாய்.`, `Total pending: ₹${fmt(s.pending)}.`);
        case 'who_owes_most': {
          const top = s.top_pending[0];
          return top
            ? out(`அதிக பாக்கி ${tn(top.name)}, ${top.balance} ரூபாய்.`, `Highest pending: ${top.name}, ₹${fmt(top.balance)}.`, { data: [top], customer: { id: top.id, name: top.name } })
            : out('யாருக்கும் பாக்கி இல்லை.', 'Nobody owes you anything.');
        }
        case 'list_pending': {
          const list = s.top_pending;
          return list.length
            ? out(`பாக்கி: ${list.map((c) => `${tn(c.name)} ${c.balance} ரூபாய்`).join(', ')}.`, `Pending: ${list.map((c) => `${c.name} ₹${fmt(c.balance)}`).join(', ')}.`, { data: list })
            : out('யாருக்கும் பாக்கி இல்லை.', 'Nobody owes you anything.');
        }
        case 'customer_balance': {
          const c = customers.find((x) => x.id === r.customer.id);
          const extra = { customer: { id: c.id, name: c.name }, fuzzy: !!r.fuzzy, heard: r.heard || null, data: [{ id: c.id, name: c.name, balance: c.balance }] };
          return c.balance > 0
            ? out(`${tn(c.name)} ${c.balance} ரூபாய் தர வேண்டும்.`, `${c.name} owes ₹${fmt(c.balance)}.`, extra)
            : out(`${tn(c.name)} பாக்கி இல்லை.`, `${c.name} has no pending balance.`, extra);
        }
        case 'customer_unknown':
          return out(`"${tn(r.heard)}" என்ற பெயரில் வாடிக்கையாளர் இல்லை.`, `No customer named "${r.heard}" found.`,
            { heard: r.heard, suggestions: r.suggestions || [], unknown_customer: true });
        case 'today':
          return out(`இன்று ${s.today_credit} ரூபாய் கடன் கொடுத்தீர்கள், ${s.today_paid} ரூபாய் வசூல்.`,
            `Today: credit given ₹${fmt(s.today_credit)}, collected ₹${fmt(s.today_paid)}.`);
        default:
          break;
      }
    }
    if (r.kind === 'unknown' || r.kind === 'query') {
      return res.json({
        kind: 'unknown', text,
        answer: 'புரியவில்லை. இப்படி சொல்லுங்கள்: "முருகன் 450 ரூபாய் கடன்" அல்லது "முருகன் எவ்வளவு பாக்கி".',
        answer_en: 'Could not understand. Try: "Murugan 450 rupees credit" or "how much does Murugan owe".',
      });
    }
    res.json(r);
  }));

  // Single-field voice helpers (phone number, amount) used by the mic buttons in forms
  app.post('/api/voice/digits', wrap((req, res) => {
    const digits = parseDigits(String((req.body && req.body.text) || '').slice(0, 200));
    res.json({ digits, valid: isValidPhone(digits) });
  }));
  app.post('/api/voice/amount', wrap((req, res) => {
    const amount = extractAmount(String((req.body && req.body.text) || '').slice(0, 200));
    res.json({ amount: amount && amount <= 10000000 ? amount : null });
  }));

  // Tamil speech for any reply text (the browser plays the returned MP3)
  app.get('/api/tts', async (req, res) => {
    const text = String(req.query.text || '').trim().slice(0, 400);
    if (!text) return res.status(400).json({ error: 'text_required' });
    try {
      const audio = await synthTamil(text, doFetch);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'private, max-age=86400');
      res.send(audio);
    } catch (err) {
      console.error('tts failed:', err.message);
      res.status(502).json({ error: 'tts_unavailable' });
    }
  });

  // Spoken daily summary
  app.get('/api/summary/spoken', wrap((req, res) => {
    const s = summaryFor(req.user.id);
    res.json({
      text: `இன்று ${s.today_credit} ரூபாய் கடன் கொடுத்தீர்கள், ${s.today_paid} ரூபாய் வசூல். மொத்த பாக்கி ${s.pending} ரூபாய்.`,
    });
  }));

  app.get('/api/export.csv', wrap((req, res) => {
    const rows = q.exportRows.all(req.user.id);
    const esc = (v) => { let x = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(x)) x = "'" + x; return `"${x.replace(/"/g, '""')}"`; };
    const csv = '﻿' + ['customer,type,amount,note,created_at_utc',
      ...rows.map((r) => [r.customer, r.type, r.amount, r.note, r.created_at].map(esc).join(','))].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="kanakku-ledger.csv"');
    res.send(csv);
  }));

  app.use('/api', (_req, res) => res.status(404).json({ error: 'not_found' }));
  return app;
}

function seedDemo(db) {
  const count = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
  if (count > 0) return;
  const salt = auth.newSalt();
  const u = db.prepare('INSERT INTO users (name, shop_name, phone, pin_hash, pin_salt) VALUES (?,?,?,?,?)')
    .run('செல்வி', 'செல்வி டீ கடை', '9999999999', auth.hashPin('1234', salt), salt);
  const uid = Number(u.lastInsertRowid);
  const addC = db.prepare('INSERT INTO customers (user_id, name, phone) VALUES (?,?,?)');
  const addE = db.prepare("INSERT INTO entries (user_id, customer_id, type, amount, note, created_at) VALUES (?,?,?,?,?, datetime('now', ?))");
  const demo = [
    ['முருகன்', '9876500001', [['credit', 450, '-6 days'], ['credit', 300, '-3 days'], ['payment', 200, '-1 days']]],
    ['கமலா', '9876500002', [['credit', 1200, '-9 days'], ['payment', 500, '-4 days']]],
    ['ரவி', '9876500003', [['credit', 150, '-2 days']]],
    ['லட்சுமி', '9876500004', [['credit', 800, '-12 days'], ['payment', 800, '-5 days']]],
    ['பாண்டி', '9876500005', [['credit', 2200, '-15 days'], ['credit', 350, '-1 days']]],
    ['மாணிக்கம்', '9876500006', [['credit', 600, '-2 days']]],
  ];
  for (const [name, phone, entries] of demo) {
    const cid = Number(addC.run(uid, name, phone).lastInsertRowid);
    for (const [type, amount, ago] of entries) addE.run(uid, cid, type, amount, null, ago);
  }
  console.log('Seeded demo shop: phone 9999999999, PIN 1234');
}

if (require.main === module) {
  const db = openDb();
  if (String(process.env.SEED_DEMO || 'true') === 'true') seedDemo(db);
  const app = createApp(db);
  app.use(express.static(path.join(__dirname, '..', 'public')));
  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => console.log(`Kanakku Pesum running on http://localhost:${port}`));
}

module.exports = { createApp, seedDemo };
