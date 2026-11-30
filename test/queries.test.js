'use strict';
const test = require('node:test');
const assert = require('node:assert');
const os = require('node:os');
const fs = require('node:fs');
const path = require('node:path');
const { interpret } = require('../src/parser');
const { openDb } = require('../src/db');
const { createApp, seedDemo } = require('../src/server');

const customers = [{ id: 1, name: 'மாணிக்கம்' }, { id: 2, name: 'Murugan' }, { id: 3, name: 'பாண்டி' }];

test('Tanglish / mis-spelled balance questions resolve to the customer', () => {
  for (const q of ['manikkam yevalo paki', 'manikkam evalo baaki', 'namikkan evlo pakki', 'மாணிக்கம் எவ்ளோ பாக்கி', 'மாணிக்கன் எவ்வளவு தரணும்', 'manikkam evlo tharanum']) {
    const r = interpret(q, customers);
    assert.strictEqual(r.kind, 'query', q);
    assert.strictEqual(r.intent, 'customer_balance', q);
    assert.strictEqual(r.customer.id, 1, q);
  }
});

test('unknown customer in a balance question is reported, not a generic error', () => {
  for (const q of ['ramesh evalo paki', 'ரமேஷ் எவ்வளவு பாக்கி']) {
    const r = interpret(q, customers);
    assert.strictEqual(r.intent, 'customer_unknown', q);
    assert.ok(r.heard);
  }
});

test('general questions in both scripts', () => {
  assert.strictEqual(interpret('motham paki evalo', customers).intent, 'total_pending');
  assert.strictEqual(interpret('paki evalo', customers).intent, 'total_pending');
  assert.strictEqual(interpret('yaarukku paki athigam', customers).intent, 'who_owes_most');
  assert.strictEqual(interpret('indru evalo', customers).intent, 'today');
  assert.strictEqual(interpret('இந்த மாசம் யார் யாருக்கு பாக்கி இருக்கு', customers).intent, 'list_pending');
});

test('exact Tamil name is not flagged as fuzzy', () => {
  const r = interpret('மாணிக்கம் எவ்ளோ பாக்கி', customers);
  assert.strictEqual(r.fuzzy, false);
});

test('API replies are in Tamil (with English alongside), including errors', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kq-'));
  const db = openDb(dir); seedDemo(db);
  const server = await new Promise((r) => { const s = createApp(db).listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const login = await (await fetch(`${base}/api/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '9999999999', pin: '1234' }) })).json();
  const ask = async (text) => (await fetch(`${base}/api/voice/interpret`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${login.token}` }, body: JSON.stringify({ text }) })).json();
  const a = await ask('manikkam yevalo paki');
  assert.match(a.answer, /மாணிக்கம் 600 ரூபாய் தர வேண்டும்/);
  assert.match(a.answer_en, /owes ₹600/);
  assert.strictEqual(a.customer.name, 'மாணிக்கம்');
  const b = await ask('ramesh evalo paki');
  assert.match(b.answer, /என்ற பெயரில் வாடிக்கையாளர் இல்லை/);
  assert.strictEqual(b.unknown_customer, true);
  const c = await ask('வணக்கம்');
  assert.strictEqual(c.kind, 'unknown');
  assert.match(c.answer, /புரியவில்லை/);
  server.close(); fs.rmSync(dir, { recursive: true, force: true });
});

test('replies are Tamil script only, even when the stored customer name is in English letters', async () => {
  const { latinToTamil } = require('../public/translit.js');
  assert.match(latinToTamil('Pandi'), /^[஀-௿]+$/);
  assert.strictEqual(latinToTamil('செல்வி'), 'செல்வி');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kt-'));
  const db = openDb(dir); seedDemo(db);
  const server = await new Promise((r) => { const s = createApp(db).listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const hdr = (tok) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${tok}` });
  const login = await (await fetch(`${base}/api/login`, { method: 'POST', headers: hdr(''), body: JSON.stringify({ phone: '9999999999', pin: '1234' }) })).json();
  await fetch(`${base}/api/entries`, { method: 'POST', headers: hdr(login.token), body: JSON.stringify({ customer_name: 'Pandi Raj', type: 'credit', amount: 4500 }) });
  const ask = async (text) => (await fetch(`${base}/api/voice/interpret`, { method: 'POST', headers: hdr(login.token), body: JSON.stringify({ text }) })).json();
  for (const q of ['pandi raj yevalo paki', 'yaarukku paki athigam', 'ramesh evalo paki', 'motham paki evalo']) {
    const r = await ask(q);
    assert.ok(r.answer, q);
    assert.doesNotMatch(r.answer, /[A-Za-z]/, `Tamil-only reply expected for "${q}": ${r.answer}`);
  }
  assert.match((await ask('pandi raj yevalo paki')).answer, /4500 ரூபாய் தர வேண்டும்/);
  server.close(); fs.rmSync(dir, { recursive: true, force: true });
});
