'use strict';
const test = require('node:test');
const assert = require('node:assert');
const os = require('node:os');
const fs = require('node:fs');
const path = require('node:path');
const { openDb } = require('../src/db');
const { createApp, seedDemo, yesNo } = require('../src/server');
const { numberToTamil, toSpeakable } = require('../public/translit.js');
const { parseTamilWords } = require('../src/parser');

test('yes/no answers in Tamil, Tanglish and English', () => {
  for (const y of ['ஆமா', 'ஆமாம்', 'சரி', 'சரிதான் போடு', 'ok', 'Okay', 'yes', 'aama', 'seri']) assert.strictEqual(yesNo(y), 'yes', y);
  for (const n of ['இல்லை', 'இல்ல', 'வேண்டாம்', 'வேணாம்', 'no', 'cancel', 'illa', 'தப்பு']) assert.strictEqual(yesNo(n), 'no', n);
  for (const u of ['முருகன்', 'hello', '']) assert.strictEqual(yesNo(u), null, u);
});

test('numbers are spoken as Tamil words and the parser understands them back', () => {
  assert.strictEqual(numberToTamil(450), 'நானூற்றி ஐம்பது');
  assert.strictEqual(numberToTamil(2550), 'இரண்டாயிரத்து ஐநூற்றி ஐம்பது');
  assert.strictEqual(toSpeakable('Selvam 500 ரூபாய் தர வேண்டும்.'), 'செல்வம் ஐநூறு ரூபாய் தர வேண்டும்.');
  for (let n = 1; n <= 300000; n += (n < 3000 ? 1 : 113)) assert.strictEqual(parseTamilWords(numberToTamil(n)).value, n, String(n));
});

test('Sarvam voice is used when a key is set, with Google as backup; STT needs a key', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kvoice-'));
  const db = openDb(dir); seedDemo(db);
  const calls = [];
  const fakeFetch = async (url, init = {}) => {
    calls.push({ url, body: init.body });
    if (url.includes('sarvam.ai/text-to-speech')) return { ok: true, status: 200, json: async () => ({ audios: [Buffer.from('RIFFwav').toString('base64')] }) };
    if (url.includes('sarvam.ai/speech-to-text')) return { ok: true, status: 200, json: async () => ({ transcript: 'முருகன் 450 ரூபாய் கடன்' }) };
    return { ok: true, status: 200, arrayBuffer: async () => Buffer.from('ID3').buffer.slice(0, 3) };
  };
  const start = () => new Promise((r) => { const s = createApp(db, { ttsFetch: fakeFetch }).listen(0, () => r(s)); });
  let server = await start();
  let base = `http://127.0.0.1:${server.address().port}`;
  const login = await (await fetch(`${base}/api/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '9999999999', pin: '1234' }) })).json();
  const H = { Authorization: `Bearer ${login.token}` };
  // no key: browser STT, Google voice
  assert.deepStrictEqual(await (await fetch(`${base}/api/voice/config`, { headers: H })).json(), { stt: 'browser', tts: 'google' });
  assert.strictEqual((await fetch(`${base}/api/stt`, { method: 'POST', headers: { ...H, 'Content-Type': 'audio/webm' }, body: Buffer.from('x') })).status, 501);
  const yn = await (await fetch(`${base}/api/voice/yesno`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'hmm', alternatives: ['சரி'] }) })).json();
  assert.strictEqual(yn.answer, 'yes');
  server.close();

  process.env.SARVAM_API_KEY = 'test-key';
  try {
    server = await start(); base = `http://127.0.0.1:${server.address().port}`;
    const r = await fetch(`${base}/api/tts?text=${encodeURIComponent('பாண்டி 2550 ரூபாய் தர வேண்டும்')}`, { headers: H });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.headers.get('content-type'), 'audio/wav');
    assert.strictEqual(r.headers.get('x-voice-provider'), 'sarvam');
    const sent = JSON.parse(calls.find((c) => c.url.includes('text-to-speech')).body);
    assert.ok(sent.text.includes('இரண்டாயிரத்து ஐநூற்றி ஐம்பது'), 'numbers sent as Tamil words');
    const stt = await (await fetch(`${base}/api/stt`, { method: 'POST', headers: { ...H, 'Content-Type': 'audio/webm' }, body: Buffer.from('fake-audio') })).json();
    assert.strictEqual(stt.text, 'முருகன் 450 ரூபாய் கடன்');
    assert.strictEqual((await fetch(`${base}/api/stt`, { method: 'POST', body: Buffer.from('x') })).status, 401);
    server.close();
  } finally { delete process.env.SARVAM_API_KEY; fs.rmSync(dir, { recursive: true, force: true }); }
});
