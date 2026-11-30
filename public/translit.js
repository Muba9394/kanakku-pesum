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

  const api = { latinToTamil };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.latinToTamil = latinToTamil;
})(typeof window !== 'undefined' ? window : globalThis);
