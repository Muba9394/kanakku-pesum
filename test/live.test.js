'use strict';
const test = require('node:test');
const assert = require('node:assert');
const os = require('node:os');
const fs = require('node:fs');
const path = require('node:path');
const { openDb } = require('../src/db');
const { createApp, seedDemo } = require('../src/server');
const { understand, actionable } = require('../src/parser');

const C = [{ id: 1, name: 'முருகன்' }, { id: 2, name: 'மாணிக்கம்' }, { id: 3, name: 'பாண்டி' }, { id: 4, name: 'கமலா' }, { id: 5, name: 'செல்வம்' }];

test('dialect phrasing (Chennai, Madurai, Tirunelveli, Kongu, Kanyakumari, Palakkad)', () => {
  const cases = [
    ['முருகன் 200 ரூவா கணக்குல வச்சுக்கோ', 1, 200, 'credit'],
    ['பாண்டி 400 ரூவா கட்டிப்புட்டாரு', 3, 400, 'payment'],
    ['கமலா 200 ரூவா அடைச்சிட்டாங்க', 4, 200, 'payment'],
    ['செல்வம் 300 ரூவா குடுத்துபோட்டாருங்க', 5, 300, 'payment'],
    ['பாண்டி 300 ரூபா கடம் வாங்கினாரு', 3, 300, 'credit'],
    ['செல்வம் 400 ரூபா தந்நு', 5, 400, 'payment'],
  ];
  for (const [u, id, amount, type] of cases) {
    const r = understand(u, C, [], { live: true });
    assert.deepStrictEqual([r.kind, r.customer_id, r.amount, r.type], ['entry', id, amount, type], u);
  }
  for (const u of ['முருகன் எத்ற ரூபா பாக்கி', 'மாணிக்கம் எத்தனை ரூவா தரோணும்', 'பாண்டி பாக்கி எம்புட்டுல']) assert.strictEqual(understand(u, C).intent, 'customer_balance', u);
});

test('voice commands, several entries at once, and shop chatter is ignored', () => {
  assert.strictEqual(understand('நிறுத்து', C).action, 'stop');
  assert.strictEqual(understand('கடைசி பதிவை அழி', C).action, 'undo');
  const open = understand('முருகன் கணக்கை திற', C); assert.deepStrictEqual([open.action, open.customer_id], ['open', 1]);
  assert.strictEqual(understand('பாண்டிக்கு மெசேஜ் அனுப்பு', C).action, 'remind');
  const m = understand('முருகன் 200 ரூபாய் கடன் அப்புறம் செல்வம் 100 ரூபாய் கொடுத்தார்', C);
  assert.strictEqual(m.kind, 'multi');
  assert.deepStrictEqual(m.entries.map((e) => [e.customer_id, e.amount, e.type]), [[1, 200, 'credit'], [5, 100, 'payment']]);
  for (const u of ['அண்ணே டீ ஒன்னு போடுங்க', 'ரெண்டு வடை குடுங்க', '10 ரூபாய் சேஞ்ச் குடுங்க', 'இன்னைக்கு மழை வரும் போல']) assert.ok(!actionable(understand(u, C, [], { live: true })), u);
});

test('API: live mode ignores chatter, batch saves all-or-nothing, undo finds the last entry', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'klive-'));
  const db = openDb(dir); seedDemo(db);
  const server = await new Promise((r) => { const s = createApp(db).listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const login = await (await fetch(`${base}/api/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '9999999999', pin: '1234' }) })).json();
  const H = { Authorization: `Bearer ${login.token}`, 'Content-Type': 'application/json' };
  const post = async (u, b) => (await fetch(base + u, { method: 'POST', headers: H, body: JSON.stringify(b) })).json();
  assert.strictEqual((await post('/api/voice/interpret', { text: 'ரெண்டு வடை குடுங்க', live: true })).kind, 'ignored');
  const multi = await post('/api/voice/interpret', { text: 'முருகன் 200 ரூபாய் கடன் அப்புறம் கமலா 100 ரூபாய் கொடுத்தாங்க', live: true });
  assert.strictEqual(multi.kind, 'multi'); assert.ok(multi.answer.includes('2 பதிவுகள்'));
  const saved = await post('/api/entries/batch', { entries: multi.entries.map((e) => ({ customer_id: e.customer_id, type: e.type, amount: e.amount })) });
  assert.strictEqual(saved.entries.length, 2);
  const bad = await fetch(`${base}/api/entries/batch`, { method: 'POST', headers: H, body: JSON.stringify({ entries: [{ customer_id: 1, type: 'credit', amount: 5 }, { type: 'credit', amount: 0 }] }) });
  assert.strictEqual(bad.status, 400);
  const undo = await post('/api/voice/interpret', { text: 'கடைசி பதிவை அழி' });
  assert.strictEqual(undo.action, 'undo'); assert.strictEqual(undo.last.id, saved.entries[1].id);
  const open = await post('/api/voice/interpret', { text: 'பாண்டி கணக்கு காட்டு' });
  assert.strictEqual(open.action, 'open'); assert.ok(open.answer.includes('பாண்டி'));
  server.close(); fs.rmSync(dir, { recursive: true, force: true });
});
