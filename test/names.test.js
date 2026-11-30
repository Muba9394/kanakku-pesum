'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { interpret, parseDigits, resolveCustomer } = require('../src/parser');
const { toKey } = require('../src/phonetic');

const customers = [
  { id: 1, name: 'மாணிக்கம்' },
  { id: 2, name: 'Murugan' },
  { id: 3, name: 'Mani' },
  { id: 4, name: 'Mohan' },
  { id: 5, name: 'செல்வி' },
];

test('sound-alike keys: spelling and script variants collapse', () => {
  const k = toKey('manikkan');
  for (const v of ['manikkam', 'namikkan', 'மாணிக்கம்', 'மாணிக்கன்', 'நமிக்கன்']) assert.strictEqual(toKey(v), k, v);
  assert.strictEqual(toKey('Murugan'), toKey('முருகன்'));
});

test('misheard name still resolves to the existing customer (not a new one)', () => {
  for (const say of ['manikkan 300 rupees credit', 'namikkan 300 ரூபாய் கடன்', 'மாணிக்கன் 300 ரூபாய் கடன்', 'நமிக்கன் 300 கடன்']) {
    const r = interpret(say, customers);
    assert.strictEqual(r.kind, 'entry', say);
    assert.strictEqual(r.customer_id, 1, say);
    assert.strictEqual(r.isNewCustomer, false, say);
  }
});

test('speech alternatives help: later hypothesis can match', () => {
  const r = interpret('nanikan 300 credit', customers, ['manikkam 300 credit']);
  assert.strictEqual(r.customer_id, 1);
});

test('different short names are not merged (Mani vs Mohan)', () => {
  const r = interpret('Mohan 100 credit', customers);
  assert.strictEqual(r.customer_id, 4);
  const r2 = interpret('Mani 100 credit', customers);
  assert.strictEqual(r2.customer_id, 3);
});

test('a genuinely new name is still new, and is not forced onto someone', () => {
  const r = interpret('சுரேஷ் 600 ரூபாய் கடன்', customers);
  assert.strictEqual(r.isNewCustomer, true);
  assert.strictEqual(r.customer_id, null);
});

test('resolveCustomer reports fuzzy flag and heard word', () => {
  const r = resolveCustomer(['namikkan 300 credit'], customers);
  assert.strictEqual(r.customer.id, 1);
  assert.strictEqual(r.fuzzy, true);
  assert.ok(r.heard);
});

test('spoken digits become a phone number', () => {
  assert.strictEqual(parseDigits('9 8 7 6 5 4 3 2 1 0'), '9876543210');
  assert.strictEqual(parseDigits('98765 43210'), '9876543210');
  assert.strictEqual(parseDigits('ஒன்பது எட்டு ஏழு ஆறு ஐந்து நான்கு மூன்று இரண்டு ஒன்று பூஜ்யம்'), '9876543210');
  assert.strictEqual(parseDigits('+91 98765 43210'), '9876543210');
  assert.strictEqual(parseDigits('௯௮௭௬௫௪௩௨௧௦'), '9876543210');
});

test('phone intent for a customer by voice', () => {
  const r = interpret('செல்வி நம்பர் 9 8 7 6 5 4 3 2 1 0', customers);
  assert.strictEqual(r.kind, 'phone');
  assert.strictEqual(r.customer_id, 5);
  assert.strictEqual(r.phone, '9876543210');
  assert.strictEqual(r.validPhone, true);
});

test('amounts are not mistaken for phone numbers', () => {
  const r = interpret('Murugan 450 ரூபாய் கடன்', customers);
  assert.strictEqual(r.kind, 'entry');
});
