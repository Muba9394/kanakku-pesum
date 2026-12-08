'use strict';
// Sound-alike matching for names, tolerant of speech-recognition slips
// (manikkan / manikkam / namikkan / மாணிக்கம் / மாணிக்கன் all map to the same key).

const TA = {
  'க': 'k', 'ங': 'n', 'ச': 's', 'ஜ': 's', 'ஞ': 'n', 'ட': 't', 'ண': 'n', 'த': 't', 'ந': 'n', 'ப': 'p',
  'ம': 'n', 'ய': 'y', 'ர': 'r', 'ற': 'r', 'ல': 'l', 'ள': 'l', 'ழ': 'l', 'வ': 'v', 'ன': 'n',
  'ஷ': 's', 'ஸ': 's', 'ஶ': 's', 'ஹ': '',
};
const VIRAMA = '்';
const isTamilVowelish = (ch) => /[அ-ஔா-ௌௗ]/.test(ch);
const LATIN = { b: 'p', d: 't', g: 'k', c: 'k', f: 'p', j: 's', q: 'k', z: 'l', w: 'v', m: 'n', x: 'ks' };

// Returns a compact consonant "skeleton" for a name in Tamil or Latin script.
function toKey(name) {
  const s = String(name || '').toLowerCase()
    .replace(/ksh/g, 'ts').replace(/([ie])y(?=[aeiou])/g, '$1').replace(/y\b/g, 'i').replace(/zh/g, 'l').replace(/th|dh/g, 't').replace(/sh|ch/g, 's').replace(/ng/g, 'n')
    .replace(/ph/g, 'p').replace(/kh|gh/g, 'k');
  const out = []; // letters, with null as a vowel/syllable separator
  const chars = [...s];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (TA[ch] !== undefined) {
      if (TA[ch]) out.push(TA[ch]);
      if (chars[i + 1] !== VIRAMA) out.push(null); // inherent or explicit vowel follows
    } else if (ch === VIRAMA || ch === 'ஃ') {
      // no separator: consonant cluster
    } else if (isTamilVowelish(ch)) {
      out.push(null);
    } else if (/[a-z]/.test(ch)) {
      if ('aeiou'.includes(ch)) out.push(null);
      else if (ch === 'h') { /* silent */ }
      else {
        const m = LATIN[ch] !== undefined ? LATIN[ch] : ch;
        for (const c of m) out.push(c);
      }
    } else if (ch === ' ') {
      out.push(null);
    }
  }
  const letters = [];
  let prev = null;
  let sepSince = true;
  for (const c of out) {
    if (c === null) { sepSince = true; continue; }
    if (c === prev && !sepSince) continue; // gemination: kk -> k
    letters.push(c); prev = c; sepSince = false;
  }
  let key = letters.join('');
  if (key.length > 2 && key.endsWith('n')) key = key.slice(0, -1); // final m/n/ன்/ம் confusion
  return key;
}

// Damerau-Levenshtein (optimal string alignment)
function distance(a, b) {
  const al = a.length, bl = b.length;
  if (!al) return bl;
  if (!bl) return al;
  const d = Array.from({ length: al + 1 }, (_, i) => [i, ...Array(bl).fill(0)]);
  for (let j = 0; j <= bl; j++) d[0][j] = j;
  for (let i = 1; i <= al; i++) {
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[al][bl];
}

// Allowed edits depend on the shorter key: short names must match exactly.
function allowed(minLen) {
  if (minLen <= 3) return 0;
  if (minLen <= 5) return 1;
  return 2;
}

function nameKeys(name) {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  const keys = new Set([toKey(name)]);
  if (words.length > 1) keys.add(toKey(words[0]));
  return [...keys].filter((k) => k.length >= 3); // 1-2 consonant keys are too ambiguous (Mani vs Mohan)
}

// tokens: candidate name tokens from the utterance (already filtered of keywords/numbers)
function bestMatches(tokens, customers) {
  const tokKeys = [];
  for (let i = 0; i < tokens.length; i++) {
    tokKeys.push({ tok: tokens[i], key: toKey(tokens[i]), pos: i });
    if (i + 1 < tokens.length) tokKeys.push({ tok: `${tokens[i]} ${tokens[i + 1]}`, key: toKey(tokens[i] + ' ' + tokens[i + 1]), pos: i });
  }
  const scored = [];
  for (const c of customers) {
    let best = null;
    for (const ck of nameKeys(c.name)) {
      for (const tk of tokKeys) {
        if (tk.key.length < 3) continue;
        const dist = distance(ck, tk.key);
        const lim = allowed(Math.min(ck.length, tk.key.length));
        // fuzzy matches only count near the start of the sentence, where names are spoken
        // a word far into a long sentence can sound like a name by accident ("மறக்காம" ~ "முருகன்"),
        // so far-away matches must be exact AND long enough to be distinctive
        const fuzzyOk = tk.pos < 3 || (dist === 0 && tk.key.length >= 4);
        if (dist <= lim && fuzzyOk) {
          if (!best || dist < best.dist || (dist === best.dist && tk.pos < best.pos)) best = { dist, token: tk.tok, pos: tk.pos };
        } else if (dist <= lim + 1 && tk.pos < 3 && Math.min(ck.length, tk.key.length) >= 3) {
          if (!best || (best.near && dist < best.dist)) best = { dist, token: tk.tok, near: true };
        }
      }
    }
    if (best) scored.push({ customer: c, ...best });
  }
  scored.sort((a, b) => a.dist - b.dist || (a.pos || 0) - (b.pos || 0));
  const hit = scored.find((s) => !s.near);
  return {
    best: hit || null,
    suggestions: scored.filter((s) => s !== hit).slice(0, 3).map((s) => ({ id: s.customer.id, name: s.customer.name })),
  };
}

module.exports = { toKey, distance, bestMatches };
