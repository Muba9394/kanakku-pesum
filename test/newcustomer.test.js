'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { interpret } = require('../src/parser');
const customers = [{ id: 1, name: 'மாணிக்கம்' }, { id: 2, name: 'Murugan' }, { id: 3, name: 'பாண்டி' }];

test('new customer with mobile number only', () => {
  for (const q of ['abrar pudiya customer mobile number 9876543210', 'abrar pudhiya customer cell number 9 8 7 6 5 4 3 2 1 0', 'அப்ரார் புதிய வாடிக்கையாளர் மொபைல் நம்பர் 9876543210']) {
    const r = interpret(q, customers);
    assert.strictEqual(r.kind, 'phone', q);
    assert.strictEqual(r.isNewCustomer, true, q);
    assert.strictEqual(r.phone, '9876543210', q);
    assert.strictEqual(r.validPhone, true, q);
    assert.strictEqual(r.amount, null, q);
    assert.match(r.name, /^(Abrar|அப்ரார்)$/, q);
  }
});

test('new customer with phone AND amount (number words, split digits, dialect rupee word)', () => {
  const a = interpret('abrar pudiya customer cell number 98765 43210 500 rupees credit', customers);
  assert.deepStrictEqual([a.phone, a.amount, a.type, a.name], ['9876543210', 500, 'credit', 'Abrar']);
  const b = interpret('அப்ரார் புதிய கஸ்டமர் செல் நம்பர் 9876543210 ஐநூறு ரூபாய் கடன்', customers);
  assert.deepStrictEqual([b.phone, b.amount, b.type], ['9876543210', 500, 'credit']);
  const c = interpret('abrar number 9876543210 300 ரூவா கடன்', customers);
  assert.strictEqual(c.amount, 300);
});

test('name only with "new customer" wording asks for the rest', () => {
  const r = interpret('pudiya customer abrar', customers);
  assert.strictEqual(r.kind, 'phone');
  assert.strictEqual(r.phone, '');
  assert.strictEqual(r.name, 'Abrar');
});

test('existing customer + number updates that customer', () => {
  const r = interpret('manikkam number 9876543211', customers);
  assert.strictEqual(r.customer_id, 1);
  assert.strictEqual(r.isNewCustomer, false);
});

test('dialect words: rubai/ரூவா, எம்புட்டு', () => {
  assert.strictEqual(interpret('Murugan 450 rubai credit', customers).amount, 450);
  assert.strictEqual(interpret('murugan 450 ரூவா கடன்', customers).amount, 450);
  assert.strictEqual(interpret('பாண்டி எம்புட்டு பாக்கி', customers).customer.id, 3);
  assert.strictEqual(interpret('pandi yevalo paki', customers).customer.id, 3);
});

test('normal entries are not hijacked by the phone/new-customer path', () => {
  const r = interpret('Murugan 450 ரூபாய் கடன்', customers);
  assert.strictEqual(r.kind, 'entry');
  assert.strictEqual(r.amount, 450);
});
