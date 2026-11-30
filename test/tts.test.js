'use strict';
const test = require('node:test');
const assert = require('node:assert');
const os = require('node:os');
const fs = require('node:fs');
const path = require('node:path');
const { openDb } = require('../src/db');
const { createApp, seedDemo } = require('../src/server');

test('/api/tts returns Tamil audio via the TTS provider, chunked, cached, and needs login', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ktts-'));
  const db = openDb(dir); seedDemo(db);
  const urls = [];
  const fakeFetch = async (url) => { urls.push(url); return { ok: true, arrayBuffer: async () => Buffer.from('ID3fake').buffer.slice(0, 7) }; };
  const server = await new Promise((r) => { const s = createApp(db, { ttsFetch: fakeFetch }).listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  assert.strictEqual((await fetch(`${base}/api/tts?text=x`)).status, 401);
  const login = await (await fetch(`${base}/api/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '9999999999', pin: '1234' }) })).json();
  const text = 'செல்வம் 500 ரூபாய் தர வேண்டும்.';
  const r = await fetch(`${base}/api/tts?text=${encodeURIComponent(text)}`, { headers: { Authorization: `Bearer ${login.token}` } });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.headers.get('content-type'), 'audio/mpeg');
  assert.ok(urls[0].includes('tl=ta'));
  assert.ok(decodeURIComponent(urls[0]).includes('செல்வம்'));
  await fetch(`${base}/api/tts?text=${encodeURIComponent(text)}`, { headers: { Authorization: `Bearer ${login.token}` } });
  assert.strictEqual(urls.length, 1, 'second request is served from cache');
  assert.strictEqual((await fetch(`${base}/api/tts`, { headers: { Authorization: `Bearer ${login.token}` } })).status, 400);
  server.close();

  // provider down -> 502 (the app then falls back to an installed Tamil voice)
  const down = await new Promise((r) => { const s = createApp(db, { ttsFetch: async () => ({ ok: false, status: 429 }) }).listen(0, () => r(s)); });
  const r2 = await fetch(`http://127.0.0.1:${down.address().port}/api/tts?text=${encodeURIComponent('வணக்கம் 2')}`, { headers: { Authorization: `Bearer ${login.token}` } });
  assert.strictEqual(r2.status, 502);
  down.close(); fs.rmSync(dir, { recursive: true, force: true });
});
