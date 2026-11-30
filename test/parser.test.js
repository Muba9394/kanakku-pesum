'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { interpret, extractAmount, parseTamilWords } = require('../src/parser');

const customers = [
  { id: 1, name: 'முருகன்' },
  { id: 2, name: 'செல்வி' },
  { id: 3, name: 'Kumar' },
];

test('digit amount with rupee marker', () => {
  assert.strictEqual(extractAmount('முருகன் 450 ரூபாய்க்கு சாமான்'), 450);
  assert.strictEqual(extractAmount('Rs 1,200 credit'), 1200);
  assert.strictEqual(extractAmount('௪௫௦ ரூபாய்'), 450);
});

test('Tamil number words', () => {
  assert.strictEqual(parseTamilWords('நானூறு').value, 400);
  assert.strictEqual(parseTamilWords('ஐம்பது').value, 50);
  assert.strictEqual(parseTamilWords('நானூத்தம்பது').value, 450);
  assert.strictEqual(parseTamilWords('ஆயிரம்').value, 1000);
  assert.strictEqual(parseTamilWords('இரண்டு ஆயிரம்').value, 2000);
  assert.strictEqual(parseTamilWords('ஆயிரத்து ஐநூறு').value, 1500);
  assert.strictEqual(parseTamilWords('இருநூறு').value, 200);
});

test('credit entry for known customer', () => {
  const r = interpret('முருகன் 450 ரூபாய்க்கு சாமான் வாங்கி கடன் வச்சார்', customers);
  assert.strictEqual(r.kind, 'entry');
  assert.strictEqual(r.amount, 450);
  assert.strictEqual(r.type, 'credit');
  assert.strictEqual(r.customer_id, 1);
});

test('credit entry with spoken number words', () => {
  const r = interpret('முருகன் நானூத்தம்பது ரூபாய்க்கு சாமான் கடன்', customers);
  assert.strictEqual(r.amount, 450);
  assert.strictEqual(r.type, 'credit');
  assert.strictEqual(r.customer_id, 1);
});

test('payment received', () => {
  const r = interpret('முருகன் 200 ரூபாய் கொடுத்தார்', customers);
  assert.strictEqual(r.kind, 'entry');
  assert.strictEqual(r.type, 'payment');
  assert.strictEqual(r.amount, 200);
  assert.strictEqual(r.customer_id, 1);
});

test('inflected name still matches known customer', () => {
  const r = interpret('செல்விக்கு 300 ரூபாய் கடன்', customers);
  assert.strictEqual(r.customer_id, 2);
});

test('mixed Tamil-English', () => {
  const r = interpret('Kumar ku 150 credit', customers);
  assert.strictEqual(r.kind, 'entry');
  assert.strictEqual(r.customer_id, 3);
  assert.strictEqual(r.amount, 150);
  assert.strictEqual(r.type, 'credit');
});

test('new customer is detected', () => {
  const r = interpret('ரவி 500 ரூபாய் கடன்', customers);
  assert.strictEqual(r.kind, 'entry');
  assert.strictEqual(r.isNewCustomer, true);
  assert.strictEqual(r.name, 'ரவி');
});

test('queries', () => {
  assert.strictEqual(interpret('இந்த மாசம் யார் யாருக்கு பாக்கி இருக்கு', customers).intent, 'list_pending');
  assert.strictEqual(interpret('யாருக்கு பாக்கி அதிகம்', customers).intent, 'who_owes_most');
  const b = interpret('முருகன் எவ்வளவு தரணும்', customers);
  assert.strictEqual(b.kind, 'query');
  assert.strictEqual(b.intent, 'customer_balance');
  assert.strictEqual(b.customer.id, 1);
  assert.strictEqual(interpret('மொத்த பாக்கி எவ்வளவு', customers).intent, 'total_pending');
});

test('unknown input does not create an entry', () => {
  assert.strictEqual(interpret('வணக்கம்', customers).kind, 'unknown');
  assert.strictEqual(interpret('', customers).kind, 'unknown');
});
