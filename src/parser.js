'use strict';
// Rule-based parser for spoken Tamil (and Tamil-English mixed) ledger commands.
// No external API needed, so the app works with `docker compose up` alone.

const { bestMatches } = require('./phonetic');

const TAMIL_DIGITS = '௦௧௨௩௪௫௬௭௮௯';

function normalize(text) {
  return String(text || '')
    .replace(/[௦-௯]/g, (d) => String(TAMIL_DIGITS.indexOf(d)))
    .replace(/[,،]/g, '')
    .replace(/[​‌‍]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Number fragments (standard + colloquial spoken forms). Longest match wins.
const NUM_FRAGMENTS = [
  // thousands marker handled separately: ஆயிரம்
  ['தொள்ளாயிரம்', 900], ['தொள்ளாயிரத்து', 900],
  ['எண்ணூறு', 800], ['எண்ணூத்து', 800], ['எட்டுநூறு', 800],
  ['எழுநூறு', 700], ['எழுநூத்து', 700],
  ['அறுநூறு', 600], ['அறுநூத்து', 600], ['ஆறுநூறு', 600],
  ['ஐநூறு', 500], ['ஐந்நூறு', 500], ['ஐநூத்து', 500], ['ஐஞ்நூறு', 500],
  ['நானூறு', 400], ['நானூத்து', 400], ['நானூற்று', 400], ['நாநூறு', 400],
  ['முன்னூறு', 300], ['முந்நூறு', 300], ['முன்னூத்து', 300], ['முந்நூற்று', 300],
  ['இருநூறு', 200], ['இருநூத்து', 200], ['இரண்டுநூறு', 200], ['இருநூற்று', 200],
  // sandhi forms: நானூத்த + அம்பது -> நானூத்தம்பது, நூத்தி + இருபது -> நூத்திருபது
  ['எண்ணூத்த', 800], ['எழுநூத்த', 700], ['அறுநூத்த', 600], ['ஐநூத்த', 500],
  ['நானூத்த', 400], ['முன்னூத்த', 300], ['இருநூத்த', 200],
  ['ம்பது', 50], ['ருபது', 20], ['ப்பது', 30],
  ['நூறு', 100], ['நூற்றி', 100], ['நூத்த', 100], ['நூத்து', 100], ['நூற்று', 100], ['நூத்தி', 100],
  ['தொண்ணூறு', 90], ['தொண்ணூத்து', 90],
  ['எண்பது', 80], ['எம்பது', 80],
  ['எழுபது', 70], ['எழுவது', 70],
  ['அறுபது', 60], ['அறுவது', 60],
  ['ஐம்பது', 50], ['அம்பது', 50],
  ['நாற்பது', 40], ['நாப்பது', 40],
  ['முப்பது', 30], ['முப்பத்து', 30],
  ['இருபது', 20], ['இருவது', 20],
  ['பத்தொன்பது', 19], ['பதினெட்டு', 18], ['பதினேழு', 17], ['பதினாறு', 16],
  ['பதினைந்து', 15], ['பதினஞ்சு', 15], ['பதினான்கு', 14], ['பதிநாலு', 14],
  ['பதின்மூன்று', 13], ['பதிமூன்று', 13], ['பதிமூணு', 13], ['பன்னிரண்டு', 12], ['பன்னெண்டு', 12],
  ['பதினொன்று', 11], ['பதினொண்ணு', 11],
  ['பத்து', 10],
  ['ஒன்பது', 9], ['எட்டு', 8], ['ஏழு', 7], ['ஆறு', 6], ['ஐந்து', 5], ['அஞ்சு', 5],
  // joining (sandhi) forms used before another number word: இருபத்தி ஒன்று, நானூற்றி ஐம்பது
  ['இருபத்தி', 20], ['இருபத்து', 20], ['முப்பத்தி', 30], ['நாற்பத்தி', 40], ['நாப்பத்தி', 40], ['நாற்பத்து', 40],
  ['ஐம்பத்தி', 50], ['அம்பத்தி', 50], ['ஐம்பத்து', 50], ['அறுபத்தி', 60], ['அறுவத்தி', 60], ['எழுபத்தி', 70], ['எழுவத்தி', 70],
  ['எண்பத்தி', 80], ['எம்பத்தி', 80], ['தொண்ணூற்றி', 90], ['தொண்ணூத்தி', 90],
  ['இருநூற்றி', 200], ['முந்நூற்றி', 300], ['முன்னூற்றி', 300], ['நானூற்றி', 400], ['ஐநூற்றி', 500], ['அறுநூற்றி', 600],
  ['எழுநூற்றி', 700], ['எண்ணூற்றி', 800], ['இருநூத்தி', 200], ['முன்னூத்தி', 300], ['நானூத்தி', 400], ['ஐநூத்தி', 500],
  ['ஒன்று', 1], ['ஒன்னு', 1], ['ஒண்ணு', 1],
  ['நான்கு', 4], ['நாலு', 4], ['மூன்று', 3], ['மூணு', 3], ['இரண்டு', 2], ['ரெண்டு', 2],
].sort((a, b) => b[0].length - a[0].length);

const THOUSAND = ['ஆயிரத்து', 'ஆயிரம்', 'ஆயிரம'];
const LAKH = ['லட்சத்து', 'லட்சம்', 'இலட்சம்', 'லட்ச'];
const CRORE = ['கோடியே', 'கோடி'];

// Parse a Tamil number-word phrase starting at the first number word found.
const SANDHI_THOUSANDS = [
  ['இரண்டாயிரம்', 'இரண்டு ஆயிரம்'], ['மூவாயிரம்', 'மூன்று ஆயிரம்'], ['நாலாயிரம்', 'நாலு ஆயிரம்'],
  ['நான்காயிரம்', 'நான்கு ஆயிரம்'], ['ஐயாயிரம்', 'ஐந்து ஆயிரம்'], ['ஆறாயிரம்', 'ஆறு ஆயிரம்'],
  ['ஏழாயிரம்', 'ஏழு ஆயிரம்'], ['எட்டாயிரம்', 'எட்டு ஆயிரம்'], ['ஒன்பதாயிரம்', 'ஒன்பது ஆயிரம்'],
  ['பத்தாயிரம்', 'பத்து ஆயிரம்'], ['இருபதாயிரம்', 'இருபது ஆயிரம்'], ['முப்பதாயிரம்', 'முப்பது ஆயிரம்'],
  ['ஐம்பதாயிரம்', 'ஐம்பது ஆயிரம்'],
];
function parseTamilWords(text) {
  // match the stem so both ...ஆயிரம் and ...ஆயிரத்து forms are split: இரண்டாயிரத்து -> இரண்டு ஆயிரத்து
  for (const [a, b] of SANDHI_THOUSANDS) text = text.split(a.slice(0, -2)).join(b.slice(0, -2));
  let i = 0;
  let total = 0;
  let current = 0;
  let found = false;
  let lastEnd = -1;
  const s = text;
  while (i < s.length) {
    const rest = s.slice(i);
    const crore = CRORE.find((w) => rest.startsWith(w));
    if (crore) {
      total = (total + (current || 1)) * 10000000;
      current = 0; found = true; i += crore.length; lastEnd = i; continue;
    }
    const lakh = LAKH.find((w) => rest.startsWith(w));
    if (lakh) {
      total += (current || 1) * 100000;
      current = 0; found = true; i += lakh.length; lastEnd = i; continue;
    }
    const th = THOUSAND.find((w) => rest.startsWith(w));
    if (th) {
      total += (current || 1) * 1000;
      current = 0; found = true; i += th.length; lastEnd = i; continue;
    }
    const frag = NUM_FRAGMENTS.find(([w]) => rest.startsWith(w));
    if (frag) {
      const [w, v] = frag;
      // "நூறு" style words after a unit multiply: இரண்டு நூறு -> 200 handled by explicit forms
      if (v === 100 && current > 0 && current < 10) current = current * 100;
      else current += v;
      found = true; i += w.length; lastEnd = i;
      // allow one separator char (space) between number words
      continue;
    }
    // allow single spaces between number words once started
    if (found && s[i] === ' ') {
      // lookahead: continue only if next token starts a number word
      const nxt = s.slice(i + 1);
      const more = NUM_FRAGMENTS.some(([w]) => nxt.startsWith(w)) ||
        THOUSAND.some((w) => nxt.startsWith(w)) || LAKH.some((w) => nxt.startsWith(w)) || CRORE.some((w) => nxt.startsWith(w));
      if (more) { i += 1; continue; }
      break;
    }
    if (found) break;
    // skip to next word boundary to avoid matching number fragments mid-word
    const sp = rest.indexOf(' ');
    if (sp === -1) break;
    i += sp + 1;
  }
  if (!found) return null;
  return { value: total + current, end: lastEnd };
}

const ENGLISH_NUM = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};

function parseEnglishWords(text) {
  const tokens = text.toLowerCase().split(/\s+/);
  let total = 0, cur = 0, found = false;
  for (const t of tokens) {
    if (t in ENGLISH_NUM) { cur += ENGLISH_NUM[t]; found = true; }
    else if (t === 'hundred' && found) { cur = (cur || 1) * 100; }
    else if (t === 'thousand' && found) { total += (cur || 1) * 1000; cur = 0; }
    else if (found) break;
  }
  return found ? total + cur : null;
}

function extractAmount(raw) {
  const text = normalize(raw);
  // 1) digits (with optional decimals). Prefer a number near a rupee marker.
  const RS = '(?:₹|rs\\.?|rupees?|rupai|rubai|rupaya|ரூவாய்|ரூவா|ரூபாய்|ரூபா|ருபாய்|ருபா|ரூ)';
  const rupee = new RegExp(`${RS}\\s*(\\d+(?:\\.\\d+)?)|(\\d+(?:\\.\\d+)?)\\s*${RS}`, 'i').exec(text);
  if (rupee) {
    const n = Number(rupee[1] || rupee[2]);
    if (n > 0) return Math.round(n);
  }
  const digits = text.match(/\d+(?:\.\d+)?/g);
  if (digits) {
    // choose the largest plausible number token (names rarely contain digits)
    const nums = digits.map(Number).filter((n) => n > 0);
    if (nums.length) return Math.round(nums[0]);
  }
  // 2) Tamil number words
  const tw = parseTamilWords(text);
  if (tw && tw.value > 0) return tw.value;
  // 3) English number words
  const ew = parseEnglishWords(text);
  if (ew && ew > 0) return ew;
  return null;
}

// Words that signal a payment received from the customer.
const PAYMENT_RE = /(தந்துட்ட|தந்துட்டு|தந்திட்ட|குடுத்துட்டு போ|கொடுத்துட்டு போ|\b[kg][ou]d?uth(u?t+)?(ar|aa|aru|anga|en)\b|\bkattit|\bthandh?ar|\bvandhuchu|\bsettle|கட்டிப்புட்ட|கொடுத்துப்புட்ட|குடுத்துப்புட்ட|குடுத்துபோட்ட|கொடுத்துபோட்ட|அடைச்சிட்ட|அடைச்சுட்ட|அடைச்சாரு|அடைச்சாங்க|தீர்த்துட்ட|தீர்த்தாரு|தந்நு|தந்நாரு|தந்நாங்க|துட்டு குடுத்த|துட்டு கொடுத்த|கேஷ் குடுத்த|கேஷ் கொடுத்த|பைசா தந்த|காசு வந்த|காசு குடுத்த|காசு கொடுத்த|ஜமா|[ககு][ொு]?டுத்துட்ட|குடுத்துட்ட|கொடுத்துட்ட|தந்தார்|தந்தாரு|தந்தாங்க|தந்தான்|வந்துச்சு|வந்தாச்சு|கட்டிட்டாரு|கட்டி|கட்டின|கட்டிட|செலுத்த|திருப்பி|திரும்ப|கொடுத்தார்|கொடுத்தாங்க|கொடுத்தான்|கொடுத்தாள்|கொடுத்தாரு|கொடுத்தாங்க|குடுத்தார்|குடுத்தாங்க|குடுத்தாரு|குடுத்தான்|வசூல்|பணம் வந்த|வந்தது|\bpaid\b|\bpayment\b|\breceived\b|\bgave me\b|\bjama\b|செட்டில்)/i;
const CREDIT_RE = /(\bkadan[a-z]*|\bkanakkula\b|\bezhuthu|கணக்குல|கணக்கில்|கணக்கிலே|அக்கவுண்ட்ல|வச்சுக்கோ|வச்சுக்க|வெச்சுக்கோ|எழுதிக்கோ|எழுதிக்க|எழுதிக்கங்க|கடன்ல|கடம்|கடனுக்கு|கடனில்|கடனா|வாங்கிட்டு|எடுத்துட்டு|கடன்|கடனா|பாக்கி|உதார்|உதாரு|உத்தார்|வாங்கி|வாங்கினா|எடுத்து|எழுது|\bcredit\b|\budhaar\b|\budhar\b|\bborrow)/i;

function detectType(raw) {
  const t = normalize(raw);
  if (PAYMENT_RE.test(t)) return 'payment';
  if (CREDIT_RE.test(t)) return 'credit';
  return null;
}

const STOPWORDS = new Set([
  'ரூவா', 'ரூவாய்', 'ரூவாய்க்கு', 'ரூவாக்கு', 'ருபாய்', 'ருபா', 'rupai', 'rubai', 'rupaya', 'ruba',
  'புதிய', 'புது', 'புதுசு', 'புதுசா', 'pudiya', 'pudhiya', 'puthiya', 'puthu', 'new', 'customer', 'customers', 'cell', 'mobile', 'number', 'phone', 'no', 'and', 'with',
  'வாடிக்கையாளர்', 'வாடிக்கையாளரா', 'கஸ்டமர்', 'கஸ்டமரா', 'செல்', 'செல்போன்', 'மொபைல்', 'நம்பர்', 'போன்', 'எண்', 'சேர்த்து', 'கூட', 'மற்றும்',
  'ரூபாய்', 'ரூபாய்க்கு', 'ரூபா', 'ரூ', 'ரூபாய்க்கும்', 'கடன்', 'கடனா', 'பாக்கி', 'சாமான்', 'சாமான', 'சாமானுக்கு',
  'வாங்கி', 'வச்சார்', 'வச்சாங்க', 'வச்சான்', 'வச்சாரு', 'வச்சிட்டு', 'எழுது', 'எழுதுங்க', 'எழுதுங்கள்',
  'கொடுத்தார்', 'கொடுத்தாங்க', 'கொடுத்தான்', 'கொடுத்தாரு', 'குடுத்தார்', 'குடுத்தாரு', 'குடுத்தாங்க', 'பணம்',
  'கட்டினார்', 'கட்டிட்டார்', 'கட்டினாங்க', 'வாங்கினார்', 'வாங்கினாங்க', 'இன்று', 'இன்னைக்கு', 'ஒரு', 'அவர்', 'அவங்க',
  'credit', 'paid', 'rs', 'rupees', 'rupee', 'udhaar', 'udhar', 'for', 'ku', 'to', 'gave', 'received', 'the', 'a', 'of',
  'அண்ணே', 'அண்ணா', 'அண்ணாச்சி', 'அண்ணன்', 'அக்கா', 'அம்மா', 'அம்மிணி', 'மாமா', 'சார்', 'ஐயா', 'தம்பி', 'பாய்', 'சாமி', 'தாத்தா', 'பாட்டி', 'மேடம்',
  'அவரு', 'அவன்', 'அவள்', 'இருக்காருல்ல', 'இருக்காங்கல்ல', 'வந்து', 'நேத்து', 'காலையில', 'சாயங்காலம்', 'துட்டு', 'கேஷ்', 'காசு', 'பைசா', 'கணக்குல', 'கணக்கில்',
  'மறக்காம', 'மறக்காதே', 'மறந்துடாத', 'நாளைக்கு', 'நேற்று', 'வருவாரு', 'வருவாங்க', 'போனாரு', 'போனாங்க', 'சொன்னாரு', 'சொன்னாங்க', 'எல்லாம்', 'அவ்வளவு', 'தான்', 'சரியா',
  'கேளுங்க', 'கேட்டீங்களா', 'பாருங்க', 'அப்புறம்', 'அதுக்கு', 'இதுக்கு', 'ஒன்னு', 'கொஞ்சம்', 'நிறைய', 'அரிசி', 'பருப்பு', 'எண்ணெய்', 'சர்க்கரை', 'பால்', 'காய்கறி', 'மளிகை', 'சாமான்கள்',
  'இந்த', 'அந்த', 'மாசம்', 'வாரம்', 'ஆச்சு', 'போட்டு', 'போடு', 'சேர்', 'சேருங்க', 'என்று', 'னு', 'ன்னு',
]);

// Strip common Tamil case suffixes from a name token.
function stemName(tok) {
  let t = tok;
  const rules = [
    [/த்துக்கு$/, 'ம்'], [/த்துகிட்ட$/, 'ம்'], [/த்தோட$/, 'ம்'], [/த்திடம்$/, 'ம்'], [/வுக்கு$/, ''], [/விடம்$/, ''], [/வோட$/, ''],
    [/னுக்கு$/, 'ன்'], [/ருக்கு$/, 'ர்'], [/ளுக்கு$/, 'ள்'], [/லுக்கு$/, 'ல்'], [/ணுக்கு$/, 'ண்'],
    [/கிட்ட$/, ''], [/கிட்டே$/, ''], [/ட்ட$/, ''], [/க்கு$/, ''], [/ிடம்$/, ''],
    [/னோட$/, 'ன்'], [/ரோட$/, 'ர்'], [/ோட$/, ''], [/ின்$/, ''], [/ுக்கு$/, ''],
    [/னிடம்$/, 'ன்'], [/ரிடம்$/, 'ர்'],
  ];
  for (const [re, rep] of rules) {
    if (re.test(t) && t.replace(re, rep).length >= 2) { t = t.replace(re, rep); break; }
  }
  return t;
}

function nameStem(name) {
  return normalize(name).replace(/்$/, '').toLowerCase();
}

// A name matches only as a whole word (optionally with a Tamil case suffix),
// so "Mani" never matches inside "Manikkan".
const NAME_SUFFIXES = new Set(['', 'ு', 'ுக்கு', 'க்கு', 'கிட்ட', 'கிட்டே', 'ிடம்', 'ோட', 'ின்', 'ை', 'ுடைய', 'ும்', 'ே', 'ா', 'ிடமிருந்து', 'ுக்கும்']);

function findKnownCustomer(text, customers) {
  const t = normalize(text).toLowerCase();
  const tokens = t.split(' ').map((x) => x.replace(/[.,!?]/g, '')).filter(Boolean);
  let best = null;
  for (const c of customers || []) {
    const stem = nameStem(c.name);
    if (stem.length < 2) continue;
    const full = normalize(c.name).toLowerCase();
    const words = stem.split(' ');
    let hit = false;
    if (words.length > 1) hit = ` ${t} `.includes(` ${stem}`);
    else hit = tokens.some((tok) => tok === full || tok === stem || (tok.startsWith(stem) && NAME_SUFFIXES.has(tok.slice(stem.length)) && tok.slice(stem.length) !== ''));
    if (hit && (!best || stem.length > best.stemLen)) best = { customer: c, stemLen: stem.length };
  }
  return best ? best.customer : null;
}

// ---- spoken digits (phone numbers) ----
const DIGIT_WORDS = {
  'பூஜ்யம்': 0, 'பூஜ்ஜியம்': 0, 'சைபர்': 0, 'ஜீரோ': 0, 'zero': 0, 'o': 0,
  'ஒன்று': 1, 'ஒண்ணு': 1, 'ஒன்னு': 1, 'ஒன்': 1, 'one': 1,
  'இரண்டு': 2, 'ரெண்டு': 2, 'two': 2,
  'மூன்று': 3, 'மூணு': 3, 'three': 3,
  'நான்கு': 4, 'நாலு': 4, 'four': 4,
  'ஐந்து': 5, 'அஞ்சு': 5, 'five': 5,
  'ஆறு': 6, 'six': 6,
  'ஏழு': 7, 'seven': 7,
  'எட்டு': 8, 'eight': 8,
  'ஒன்பது': 9, 'ஒம்போது': 9, 'nine': 9,
};

// "9 8 7 6 5 4 3 2 1 0", "98765 43210", "ஒன்பது எட்டு ஏழு..." -> "9876543210"
function parseDigits(raw) {
  const text = normalize(raw).replace(/[-+()]/g, ' ');
  let out = '';
  for (const tok of text.split(' ')) {
    const bare = tok.toLowerCase().replace(/[.,!?]/g, '');
    if (!bare) continue;
    if (/^\d+$/.test(bare)) out += bare;
    else if (bare in DIGIT_WORDS) out += DIGIT_WORDS[bare];
    else if (/\d/.test(bare)) out += bare.replace(/\D/g, '');
  }
  return normalizePhone(out);
}

function normalizePhone(d) {
  let x = String(d || '').replace(/\D/g, '');
  if (x.length === 12 && x.startsWith('91')) x = x.slice(2);
  if (x.length === 11 && x.startsWith('0')) x = x.slice(1);
  return x;
}
const isValidPhone = (p) => /^[6-9]\d{9}$/.test(p);

// ---- phone number inside a longer sentence (may be followed by an amount) ----
function tokenDigits(tok) {
  const bare = tok.toLowerCase().replace(/[.,!?]/g, '');
  if (/^\d+$/.test(bare)) return bare;
  if (bare in DIGIT_WORDS) return String(DIGIT_WORDS[bare]);
  if (/\d/.test(bare) && /^[\d-]+$/.test(bare)) return bare.replace(/\D/g, '');
  return null;
}

// Finds the first run of spoken digits that holds a 10-digit mobile number.
// Returns { phone, rest } where rest is the sentence without the phone digits.
function extractPhoneGroup(raw) {
  const toks = normalize(raw).replace(/[+()]/g, ' ').split(' ').filter(Boolean);
  let i = 0;
  while (i < toks.length) {
    if (tokenDigits(toks[i]) == null) { i++; continue; }
    let j = i; let digits = '';
    while (j < toks.length && tokenDigits(toks[j]) != null) { digits += tokenDigits(toks[j]); j++; }
    if (digits.length >= 10) {
      let start = 0;
      if (digits.length >= 12 && digits.startsWith('91')) start = 2;
      else if (digits.length >= 11 && digits.startsWith('0')) start = 1;
      const phone = digits.slice(start, start + 10);
      const leftover = digits.slice(start + 10);
      const rest = [...toks.slice(0, i), leftover, ...toks.slice(j)].filter(Boolean).join(' ');
      return { found: true, phone, rest };
    }
    i = j;
  }
  return { found: false, phone: '', rest: normalize(raw) };
}

const NEW_MARKER_RE = /(புதிய|புது|புதுசு|புதுசா|\bpudh?iya\b|\bputhiya\b|\bputhu\b|\bnew\b|வாடிக்கையாளர்|கஸ்டமர்|\bcustomers?\b)/i;
const PHONE_MARKER_RE = /(நம்பர்|எண்|மொபைல்|செல்|போன்|\bnumber\b|\bmobile\b|\bcell\b|\bphone\b)/i;

// ---- customer resolution (exact -> sound-alike -> suggestions) ----
// ---- query vocabulary: Tamil script and Tanglish (Latin) spellings ----
const QWORDS = [
  ['howmuch', /^(எம்புட்டு|எத்ற|எத்ர|எத்தர|எத்தினி|எத்தன|emputtu|எ(வ்வ|வ்|வ)?[ளல][ோவ]|எத்தனை|y?e+v+a?l+(o|av?u)$|ye?vlo$|ewlo$|how$|much$)/i],
  ['baaki', /^(மிச்சம்|பாக்கி|பாகி|பாக்|michcham|[bp]a{1,2}k{1,2}i$|pending$|balance$|dues?$|baaki$)/i],
  ['debt', /^(தரோணு|தரோனு|தரானு|தரவே|தரணு|தரனு|தரவேண்டிய|தரவேண்டும்|தர வேண்டும்|tharanu|taranu|tharavendum|owes?$)/i],
  ['who', /^(யார்|யாரு|யாருக்கு|யாரெல்லாம்|yaar|yaaru|yar$|yaru|yarukku|who$)/i],
  ['most', /^(அதிகம்|அதிகமா|ரொம்ப|a?[dt]h?igam|[ae]dhigam|athigama|adhigama|most$|highest$|maximum$|top$)/i],
  ['total', /^(எல்லோரு|எல்லாரு|எல்லோர்|எல்லா|ellaru|ellorum|ellarukkum|மொத்த|மொத்தம்|mo?t{1,2}ham|total$|overall$)/i],
  ['today', /^(இன்று|இன்னைக்கு|இன்னிக்கு|indru|inn?iku|innaiku|innaikku|today$)/i],
  ['filler', /^(இருக்கு|இருக்கா|இருக்குது|இருக்குங்க|உள்ளது|சொல்லு|சொல்லுங்க|சொல்லுங்கள்|காட்டு|காட்டுங்க|என்ன|என்னனு|என்னன்னு|இந்த|அந்த|மாசம்|வாரம்|இப்போ|please$|tell$|me$|what$|is$|the$|of$|show$|does$|irukku$|iruku$|sollu|sollunga|kaattu|enna$|intha$|antha$|maasam$|vaaram$|ippo$)/i],
];
function qWord(tok) {
  const b = String(tok || '').toLowerCase().replace(/[.,!?]/g, '');
  for (const [cat, re] of QWORDS) if (re.test(b)) return cat;
  return null;
}

const KEYWORD_RE = /^(ரூபாய்|ரூபா|ரூவா|ருபா|ரூ|கடன்|பாக்கி|credit|paid|rs$|rupees?|rupai|rubai|udhaar|udhar|number|phone|mobile|cell|customer|pudh?iya|puthiya|new$|நம்பர்$|எண்$|மொபைல்$|செல்$|செல்போன்$|போன்$|புதிய$|புது$|புதுசு|புதுசா|வாடிக்கையாளர்|கஸ்டமர்)/i;

function candidateTokens(text) {
  const out = [];
  for (const tok of normalize(text).split(' ')) {
    const bare = tok.replace(/[.,!?]/g, '');
    if (!bare || /\d/.test(bare)) continue;
    if (STOPWORDS.has(bare.toLowerCase()) || KEYWORD_RE.test(bare) || qWord(bare)) continue;
    const asNum = parseTamilWords(bare);
    if (asNum && asNum.end === bare.length) continue;
    if (bare.toLowerCase() in DIGIT_WORDS) continue;
    out.push(stemName(bare));
  }
  return out;
}

function resolveCustomer(texts, customers) {
  const list = (Array.isArray(texts) ? texts : [texts]).filter(Boolean);
  const primary = list[0] || '';
  const exact = findKnownCustomer(primary, customers);
  if (exact) return { customer: exact, fuzzy: false, suggestions: [] };
  // try every speech alternative, keeping the closest match
  let best = null;
  const sugg = new Map();
  for (const t of list) {
    const r = bestMatches(candidateTokens(t), customers || []);
    if (r.best && (!best || r.best.dist < best.dist)) best = r.best;
    for (const sg of r.suggestions) sugg.set(sg.id, sg);
  }
  if (!best) {
    for (const t of list) {
      const alt = findKnownCustomer(t, customers);
      if (alt) return { customer: alt, fuzzy: false, suggestions: [] };
    }
  }
  if (best) sugg.delete(best.customer.id);
  return {
    customer: best ? best.customer : null,
    fuzzy: !!best,
    heard: best ? best.token : null,
    suggestions: [...sugg.values()].slice(0, 3),
  };
}

function guessNewName(raw) {
  const t = normalize(raw);
  const tokens = t.split(' ').filter(Boolean);
  const picked = [];
  for (const tok of tokens) {
    if (/\d/.test(tok)) break;
    const bare = tok.toLowerCase().replace(/[.,!?]/g, '');
    if (STOPWORDS.has(bare)) { if (picked.length) break; else continue; }
    const asNumber = parseTamilWords(bare);
    if (asNumber && asNumber.end === bare.length) break;
    picked.push(tok);
    if (picked.length === 2) break;
  }
  if (!picked.length) return null;
  const last = picked.length - 1;
  picked[last] = stemName(picked[last]);
  // Capitalise Latin names
  return picked.join(' ').replace(/^[a-z]/, (c) => c.toUpperCase());
}

function queryCats(raw) {
  const cats = new Set();
  for (const tok of normalize(raw).split(' ')) { const c = qWord(tok); if (c) cats.add(c); }
  return cats;
}

function parseQuery(raw, customers, alts) {
  const cats = queryCats(raw);
  const m = resolveCustomer([raw, ...(alts || [])], customers);
  const asksBalance = cats.has('howmuch') || cats.has('baaki') || cats.has('debt');
  if (m.customer) {
    return { intent: 'customer_balance', customer: m.customer, fuzzy: m.fuzzy, heard: m.heard || null, suggestions: m.suggestions };
  }
  if (cats.has('today') && (asksBalance || /கடன்|வசூல்|விற்பனை|kadan|vasool|credit/i.test(raw))) return { intent: 'today' };
  if (cats.has('most')) return { intent: 'who_owes_most' };
  if (cats.has('total')) return { intent: 'total_pending' };
  if (cats.has('who')) return { intent: 'list_pending' };
  if (asksBalance) {
    // "<name> evalo paki" with a name we do not have
    const names = candidateTokens(raw);
    if (names.length) return { intent: 'customer_unknown', heard: names[0], suggestions: m.suggestions };
    // a bare "எவ்வளவு?" is usually a customer asking a price, not the shopkeeper asking for dues
    if (cats.has('baaki') || cats.has('debt')) return { intent: 'total_pending' };
    return { intent: 'unknown' };
  }
  return { intent: 'unknown' };
}

function looksLikeQuery(raw, amount) {
  if (amount) return false;
  const cats = queryCats(raw);
  if (/\?/.test(raw)) return true;
  return ['howmuch', 'baaki', 'debt', 'who', 'most', 'total'].some((c) => cats.has(c));
}

// Main entry: decide whether the utterance is a ledger entry, a phone number, or a question.
// alts = other speech-recognition hypotheses for the same utterance.
function interpret(raw, customers, alts = []) {
  const text = normalize(raw);
  if (!text) return { kind: 'unknown', text };
  const hasRupee = /(₹|rs\.?|rupees?|ரூபாய்|ரூபா|ரூ)/i.test(text);

  // Customer card: a mobile number and/or "new customer" wording, with an optional amount:
  //   "அப்ரார் புதிய வாடிக்கையாளர் மொபைல் நம்பர் 9876543210"
  //   "abrar pudiya customer cell number 9876543210 500 rupees credit"
  //   "கமலா நம்பர் 9 8 7 6 ..."
  const pg = extractPhoneGroup(text);
  const newWording = NEW_MARKER_RE.test(text) && !/(எவ்|evalo|yevalo|paki|பாக்கி)/i.test(text);
  if (pg.found || newWording) {
    const m = resolveCustomer([pg.rest, ...alts.map((a) => extractPhoneGroup(a).rest)], customers);
    const amt = extractAmount(pg.rest);
    const type = detectType(pg.rest);
    return {
      kind: 'phone', text, phone: pg.phone, validPhone: isValidPhone(pg.phone),
      amount: amt || null, type: type || 'credit',
      customer_id: m.customer ? m.customer.id : null,
      name: m.customer ? m.customer.name : guessNewName(pg.rest),
      isNewCustomer: !m.customer, fuzzy: m.fuzzy, heard: m.heard || null, suggestions: m.suggestions,
    };
  }

  const amount = extractAmount(text);
  if (looksLikeQuery(text, amount)) {
    return { kind: 'query', text, ...parseQuery(text, customers, alts) };
  }
  if (!amount) {
    const q = parseQuery(text, customers, alts);
    if (q.intent !== 'unknown') return { kind: 'query', text, ...q };
    return { kind: 'unknown', text, reason: 'no_amount' };
  }
  const m = resolveCustomer([text, ...alts], customers);
  const known = m.customer;
  const type = detectType(text);
  const name = known ? known.name : guessNewName(text);
  const missing = [];
  if (!name) missing.push('name');
  if (!type) missing.push('type');
  return {
    kind: 'entry',
    text,
    amount,
    type: type || 'credit',
    typeGuessed: !type,
    customer_id: known ? known.id : null,
    name,
    isNewCustomer: !known,
    fuzzy: m.fuzzy,
    heard: m.heard || (known ? null : name),
    suggestions: m.suggestions,
    missing,
  };
}

// ---------- voice commands (navigation and control, so no button is needed) ----------
const CMD = [
  ['stop', /^(நிறுத்து|நிறுத்துங்க|போதும்|ஸ்டாப்|stop|கேட்காதே|கேக்காத|மைக் ஆஃப்|போதும் கேட்டது)/i],
  ['undo', /(கடைசி.{0,12}(அழி|நீக்கு|வேண்டாம்|கேன்சல்)|தப்பா போட்டுட்டேன்|தப்பா எழுதிட்டேன்|அழிச்சிடு|அழிச்சுடு|செயல்தவிர்|undo|கடைசியா போட்டத.{0,8}(அழி|நீக்கு))/i],
  ['repeat', /(திரும்ப சொல்லு|மீண்டும் சொல்லு|திருப்பி சொல்லு|மறுபடி சொல்லு|என்ன சொன்ன|repeat)/i],
  ['help', /^(என்ன சொல்லலாம்|உதவி|ஹெல்ப்|help|எப்படி சொல்ல)/i],
  ['customers', /(வாடிக்கையாளர்.{0,6}(பட்டியல்|லிஸ்ட்|காட்டு|எல்லாம்)|கஸ்டமர் லிஸ்ட்|customer list|எல்லா வாடிக்கையாளர்)/i],
  ['report', /^(அறிக்கை|ரிப்போர்ட்|report|மாத கணக்கு|இந்த மாச கணக்கு காட்டு)/i],
  ['home', /^(முகப்பு|ஹோம்|home|முதல் பக்கம்)/i],
];
const OPEN_RE = /(கணக்கை|கணக்கு|அக்கவுண்ட்|பக்கம்|டீடெயில்ஸ்|details).{0,4}(திற|காட்டு|காமி|பாரு|பார்|open|show)/i;
const REMIND_RE = /(நினைவூட்டு|நினைவு படுத்து|ரிமைண்டர்|ரிமைண்ட்|மெசேஜ் அனுப்பு|வாட்ஸ்அப் அனுப்பு|வாட்ஸ்அப்|remind)/i;
function parseCommand(raw, customers, alts = []) {
  const text = normalize(raw);
  if (!text || extractAmount(text)) return null;
  for (const [action, re] of CMD) if (re.test(text)) return { kind: 'command', action, text };
  if (OPEN_RE.test(text) || REMIND_RE.test(text)) {
    const m = resolveCustomer([text, ...alts], customers);
    if (m.customer) return { kind: 'command', action: REMIND_RE.test(text) ? 'remind' : 'open', customer: m.customer, customer_id: m.customer.id, text };
  }
  return null;
}

// Several entries in one breath: "முருகன் 200 கடன் அப்புறம் செல்வம் 100 கொடுத்தார்"
const SPLIT_RE = /\s*(?:,|;|அப்புறம்|அப்பறம்|அடுத்து|அடுத்தது|அதுக்கப்புறம்|மற்றும்|அதோட|பிறகு|and then|then)\s+/i;
function interpretMulti(raw, customers) {
  const parts = String(raw || '').split(SPLIT_RE).map((x) => normalize(x)).filter(Boolean);
  if (parts.length < 2) return null;
  const entries = parts.map((p) => interpret(p, customers));
  if (!entries.every((e) => e.kind === 'entry' && e.amount && e.name)) return null;
  return { kind: 'multi', text: normalize(raw), entries };
}

// Main entry point used by the server: command, several entries, or one entry/question.
function understand(raw, customers, alts = [], opts = {}) {
  const cmd = parseCommand(raw, customers, alts);
  if (cmd) return cmd;
  const multi = interpretMulti(raw, customers);
  if (multi) return multi;
  const r = interpret(raw, customers, alts);
  if (opts.live && !actionable(r)) return { ...r, ignored: true };
  return r;
}

// In always-listening mode the shop is noisy: only act on sentences that are clearly ledger commands,
// so customers' chatter ("ரெண்டு வடை குடுங்க") is ignored instead of becoming an entry.
const HAS_TYPE_OR_RUPEE = /(₹|rs\.?|rupees?|rupai|rubai|rupa\b|ruba\b|ruva\b|ரூவா|ரூபா|ரூபாய்|ருபாய்|ரூ\b)/i;
function actionable(r) {
  if (!r) return false;
  if (r.kind === 'command' || r.kind === 'multi') return true;
  if (r.kind === 'query') return r.intent && r.intent !== 'unknown' && (r.intent !== 'customer_unknown' || /(பாக்கி|paki|baaki|தரணு|தர வேண்)/i.test(r.text || ''));
  if (r.kind === 'phone') return !!(r.name && (r.phone || r.isNewCustomer));
  if (r.kind === 'entry') {
    if (!r.name || !r.amount) return false;
    const explicitType = !r.typeGuessed;
    if (r.customer_id) return explicitType || HAS_TYPE_OR_RUPEE.test(r.text) || /^\S+\s+\d+$/.test(r.text); // "முருகன் 200"
    return explicitType && HAS_TYPE_OR_RUPEE.test(r.text); // a new name needs both a rupee word and கடன்/கொடுத்தார்
  }
  return false;
}

module.exports = { understand, actionable, parseCommand, interpretMulti, normalize, extractAmount, detectType, interpret, parseTamilWords, guessNewName, findKnownCustomer, stemName, parseDigits, normalizePhone, isValidPhone, resolveCustomer };
