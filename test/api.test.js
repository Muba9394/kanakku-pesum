'use strict';
const test = require('node:test');
const assert = require('node:assert');
const os = require('node:os');
const fs = require('node:fs');
const path = require('node:path');
const { openDb } = require('../src/db');
const { createApp, seedDemo } = require('../src/server');

let server, base;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-'));

test.before(async () => {
  const db = openDb(dir);
  seedDemo(db);
  const app = createApp(db);
  await new Promise((r) => { server = app.listen(0, r); });
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }); });

async function call(method, url, body, token) {
  const res = await fetch(base + url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* csv */ }
  return { status: res.status, data };
}

async function login(phone = '9999999999', pin = '1234') {
  const r = await call('POST', '/api/login', { phone, pin });
  return r.data.token;
}

test('auth: rejects missing token and bad PIN', async () => {
  assert.strictEqual((await call('GET', '/api/customers')).status, 401);
  assert.strictEqual((await call('POST', '/api/login', { phone: '9999999999', pin: '0000' })).status, 401);
});

test('auth: register, duplicate, login', async () => {
  const r = await call('POST', '/api/register', { name: 'குமார்', shop_name: 'குமார் கடை', phone: '9123456780', pin: '4321' });
  assert.strictEqual(r.status, 201);
  assert.ok(r.data.token);
  assert.strictEqual((await call('POST', '/api/register', { name: 'x', shop_name: 'y', phone: '9123456780', pin: '4321' })).status, 409);
  assert.strictEqual((await call('POST', '/api/register', { name: 'x', shop_name: 'y', phone: '123', pin: '4321' })).status, 400);
  assert.strictEqual((await call('POST', '/api/register', { name: 'x', shop_name: 'y', phone: '9123456781', pin: '12' })).status, 400);
  assert.strictEqual((await call('POST', '/api/login', { phone: '9123456780', pin: '4321' })).status, 200);
});

test('data isolation between shops', async () => {
  const t1 = await login();
  const other = await call('POST', '/api/register', { name: 'ராஜா', shop_name: 'ராஜா கடை', phone: '9000000001', pin: '1111' });
  const t2 = other.data.token;
  const c1 = (await call('GET', '/api/customers', null, t1)).data.customers;
  const c2 = (await call('GET', '/api/customers', null, t2)).data.customers;
  assert.ok(c1.length >= 5);
  assert.strictEqual(c2.length, 0);
  assert.strictEqual((await call('GET', `/api/customers/${c1[0].id}`, null, t2)).status, 404);
  assert.strictEqual((await call('POST', '/api/entries', { customer_id: c1[0].id, type: 'credit', amount: 10 }, t2)).status, 400);
});

test('voice flow: interpret -> save -> balance -> undo', async () => {
  const t = await login();
  const before = (await call('GET', '/api/summary', null, t)).data.pending;
  const i = await call('POST', '/api/voice/interpret', { text: 'முருகன் 450 ரூபாய்க்கு சாமான் வாங்கி கடன் வச்சார்' }, t);
  assert.strictEqual(i.data.kind, 'entry');
  assert.strictEqual(i.data.amount, 450);
  assert.strictEqual(i.data.type, 'credit');
  assert.ok(i.data.customer_id);
  const saved = await call('POST', '/api/entries', { customer_id: i.data.customer_id, type: i.data.type, amount: i.data.amount }, t);
  assert.strictEqual(saved.status, 201);
  assert.strictEqual((await call('GET', '/api/summary', null, t)).data.pending, before + 450);
  const del = await call('DELETE', `/api/entries/${saved.data.entry.id}`, null, t);
  assert.strictEqual(del.status, 200);
  assert.strictEqual((await call('GET', '/api/summary', null, t)).data.pending, before);
});

test('voice: payment reduces balance; new customer auto-created by name', async () => {
  const t = await login();
  const p = await call('POST', '/api/voice/interpret', { text: 'முருகன் 200 ரூபாய் கொடுத்தார்' }, t);
  assert.strictEqual(p.data.type, 'payment');
  const n = await call('POST', '/api/voice/interpret', { text: 'சுரேஷ் 600 ரூபாய் கடன்' }, t);
  assert.strictEqual(n.data.isNewCustomer, true);
  const saved = await call('POST', '/api/entries', { customer_name: n.data.name, type: 'credit', amount: n.data.amount }, t);
  assert.strictEqual(saved.status, 201);
  assert.strictEqual(saved.data.balance, 600);
});

test('voice queries return Tamil answers', async () => {
  const t = await login();
  const a = await call('POST', '/api/voice/interpret', { text: 'மொத்த பாக்கி எவ்வளவு' }, t);
  assert.strictEqual(a.data.kind, 'query');
  assert.match(a.data.answer, /மொத்த பாக்கி/);
  const b = await call('POST', '/api/voice/interpret', { text: 'யாருக்கு பாக்கி அதிகம்' }, t);
  assert.match(b.data.answer, /அதிக பாக்கி/);
});

test('validation: bad amounts and types rejected', async () => {
  const t = await login();
  const c = (await call('GET', '/api/customers', null, t)).data.customers[0];
  assert.strictEqual((await call('POST', '/api/entries', { customer_id: c.id, type: 'credit', amount: -5 }, t)).status, 400);
  assert.strictEqual((await call('POST', '/api/entries', { customer_id: c.id, type: 'gift', amount: 5 }, t)).status, 400);
  assert.strictEqual((await call('POST', '/api/entries', { customer_id: c.id, type: 'credit', amount: 1.5 }, t)).status, 400);
});

test('customer detail has running balance; csv export works', async () => {
  const t = await login();
  const c = (await call('GET', '/api/customers', null, t)).data.customers.find((x) => x.name === 'கமலா');
  const d = (await call('GET', `/api/customers/${c.id}`, null, t)).data;
  assert.strictEqual(d.balance, 700);
  assert.strictEqual(d.entries[0].running, 700);
  const res = await fetch(`${base}/api/export.csv`, { headers: { Authorization: `Bearer ${t}` } });
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /customer,type,amount/);
});

test('misheard name maps to existing customer through the API; no duplicate created', async () => {
  const t = await login();
  const before = (await call('GET', '/api/customers', null, t)).data.customers.length;
  const r = await call('POST', '/api/voice/interpret', { text: 'namikkan 300 ரூபாய் கடன்', alternatives: ['manikkam 300 ரூபாய் கடன்'] }, t);
  assert.strictEqual(r.data.kind, 'entry');
  assert.strictEqual(r.data.isNewCustomer, false);
  assert.strictEqual(r.data.name, 'மாணிக்கம்');
  assert.strictEqual((await call('GET', '/api/customers', null, t)).data.customers.length, before);
});

test('voice digits, amount, phone intent, and phone on new customer', async () => {
  const t = await login();
  const d = await call('POST', '/api/voice/digits', { text: '9 8 7 6 5 4 3 2 1 0' }, t);
  assert.deepStrictEqual(d.data, { digits: '9876543210', valid: true });
  const a = await call('POST', '/api/voice/amount', { text: 'நானூத்தம்பது' }, t);
  assert.strictEqual(a.data.amount, 450);
  const p = await call('POST', '/api/voice/interpret', { text: 'கமலா நம்பர் 9 8 7 6 5 4 3 2 1 1' }, t);
  assert.strictEqual(p.data.kind, 'phone');
  assert.strictEqual(p.data.phone, '9876543211');
  const e = await call('POST', '/api/entries', { customer_name: 'புது நபர்', customer_phone: '9812345678', type: 'credit', amount: 20 }, t);
  assert.strictEqual(e.status, 201);
  assert.strictEqual(e.data.customer.phone, '9812345678');
});
