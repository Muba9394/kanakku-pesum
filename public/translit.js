/* Latin -> Tamil script transliteration, so names the microphone wrote in English letters
   (e.g. "Pandi", "Abrar") are shown and spoken in Tamil. Works in the browser and in Node. */
(function (root) {
  'use strict';
  const DIGRAPH = { th: 'த', dh: 'த', zh: 'ழ', sh: 'ஷ', ch: 'ச', ng: 'ங', kh: 'க', gh: 'க', ph: 'ப', bh: 'ப' };
  const CONS = { k: 'க', g: 'க', c: 'ச', j: 'ஜ', t: 'ட', d: 'ட', p: 'ப', b: 'ப', m: 'ம', n: 'ன', r: 'ர', l: 'ல', v: 'வ', w: 'வ', y: 'ய', s: 'ச', h: 'ஹ', f: 'ப', q: 'க', z: 'ஸ', x: 'க்ஸ' };
  const VOW = {
    aa: ['ஆ', 'ா'], ee: ['ஈ', 'ீ'], ii: ['ஈ', 'ீ'], oo: ['ஊ', 'ூ'], uu: ['ஊ', 'ூ'], ai: ['ஐ', 'ை'], au: ['ஔ', 'ௌ'], ou: ['ஔ', 'ௌ'],
    a: ['அ', ''], i: ['இ', 'ி'], u: ['உ', 'ு'], e: ['எ', 'ெ'], o: ['ஒ', 'ொ'],
  };
  const VIRAMA = '்';

  function word(w) {
    const s = w.toLowerCase().replace(/[^a-z]/g, '');
    let out = ''; let pending = null; let i = 0;
    while (i < s.length) {
      const two = s.slice(i, i + 2);
      if (DIGRAPH[two]) { if (pending) out += pending + VIRAMA; pending = DIGRAPH[two]; i += 2; continue; }
      if (VOW[two]) { out += pending ? pending + VOW[two][1] : VOW[two][0]; pending = null; i += 2; continue; }
      const ch = s[i];
      if (VOW[ch]) { out += pending ? pending + VOW[ch][1] : VOW[ch][0]; pending = null; i += 1; continue; }
      if (CONS[ch]) { if (pending) out += pending + VIRAMA; pending = CONS[ch]; i += 1; continue; }
      i += 1;
    }
    if (pending) out += pending + VIRAMA;
    return out;
  }

  // Leaves Tamil words alone; converts only tokens that contain Latin letters.
  function latinToTamil(text) {
    return String(text || '').split(/(\s+)/).map((tok) => (/[A-Za-z]/.test(tok) ? word(tok) : tok)).join('');
  }

  // ---- Numbers as spoken Tamil words, so every voice (online or installed) says "நானூற்றி ஐம்பது" not "four five zero" ----
  const ONES = ['', 'ஒன்று', 'இரண்டு', 'மூன்று', 'நான்கு', 'ஐந்து', 'ஆறு', 'ஏழு', 'எட்டு', 'ஒன்பது'];
  const TEENS = ['பத்து', 'பதினொன்று', 'பன்னிரண்டு', 'பதிமூன்று', 'பதினான்கு', 'பதினைந்து', 'பதினாறு', 'பதினேழு', 'பதினெட்டு', 'பத்தொன்பது'];
  const TENS = ['', '', 'இருபது', 'முப்பது', 'நாற்பது', 'ஐம்பது', 'அறுபது', 'எழுபது', 'எண்பது', 'தொண்ணூறு'];
  const TENS_J = ['', '', 'இருபத்தி', 'முப்பத்தி', 'நாற்பத்தி', 'ஐம்பத்தி', 'அறுபத்தி', 'எழுபத்தி', 'எண்பத்தி', 'தொண்ணூற்றி'];
  const HUND = ['', 'நூறு', 'இருநூறு', 'முந்நூறு', 'நானூறு', 'ஐநூறு', 'அறுநூறு', 'எழுநூறு', 'எண்ணூறு', 'தொள்ளாயிரம்'];
  const HUND_J = ['', 'நூற்றி', 'இருநூற்றி', 'முந்நூற்றி', 'நானூற்றி', 'ஐநூற்றி', 'அறுநூற்றி', 'எழுநூற்றி', 'எண்ணூற்றி', 'தொள்ளாயிரத்து'];
  const THOU = { 1: 'ஆயிரம்', 2: 'இரண்டாயிரம்', 3: 'மூவாயிரம்', 4: 'நான்காயிரம்', 5: 'ஐயாயிரம்', 6: 'ஆறாயிரம்', 7: 'ஏழாயிரம்', 8: 'எட்டாயிரம்', 9: 'ஒன்பதாயிரம்', 10: 'பத்தாயிரம்' };
  function below100(n) { if (n < 10) return ONES[n]; if (n < 20) return TEENS[n - 10]; const t = Math.floor(n / 10), o = n % 10; return o ? `${TENS_J[t]} ${ONES[o]}` : TENS[t]; }
  function below1000(n) { const hh = Math.floor(n / 100), r = n % 100; if (!hh) return below100(r); return r ? `${HUND_J[hh]} ${below100(r)}` : HUND[hh]; }
  const joinForm = (w) => w.replace(/ம்$/, 'த்து'); // ஆயிரம் -> ஆயிரத்து, லட்சம் -> லட்சத்து
  function numberToTamil(num) {
    let n = Math.floor(Math.abs(Number(num)));
    if (!Number.isFinite(n)) return String(num);
    if (n === 0) return 'பூஜ்ஜியம்';
    const parts = [];
    const crore = Math.floor(n / 10000000); n %= 10000000;
    const lakh = Math.floor(n / 100000); n %= 100000;
    const th = Math.floor(n / 1000); n %= 1000;
    if (crore) parts.push(`${crore > 1 ? numberToTamil(crore) + ' ' : ''}கோடி`);
    if (lakh) parts.push(`${lakh > 1 ? below100(lakh) + ' ' : ''}லட்சம்`);
    if (th) parts.push(THOU[th] || `${below100(th)} ஆயிரம்`);
    if (n) parts.push(below1000(n));
    // every group except the last takes its joining form (…த்து / கோடியே)
    return parts.map((w, i) => (i < parts.length - 1 ? (w.endsWith('கோடி') ? w + 'யே' : joinForm(w)) : w)).join(' ');
  }
  // Text ready for any Tamil voice: Latin names -> Tamil script, ₹/digits -> Tamil words.
  function toSpeakable(text) {
    return latinToTamil(String(text || ''))
      .replace(/₹\s*([\d,]+)/g, (_m, d) => `${d} ரூபாய்`)
      .replace(/\d[\d,]*/g, (d) => numberToTamil(d.replace(/,/g, '')))
      .replace(/ரூபாய் ரூபாய்/g, 'ரூபாய்');
  }

  const api = { latinToTamil, numberToTamil, toSpeakable };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.latinToTamil = latinToTamil; root.numberToTamil = numberToTamil; root.toSpeakable = toSpeakable; }
})(typeof window !== 'undefined' ? window : globalThis);
