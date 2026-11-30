'use strict';
/* Kanakku Pesum - Tamil voice-first credit ledger (vanilla JS, no build step) */

// ---------- i18n ----------
const T = {
  ta: {
    app: 'கணக்கு பேசும்', tagline: 'பேசுங்கள் - கணக்கு தானாக எழுதப்படும்',
    login: 'உள்நுழை', register: 'புதிய கணக்கு', logout: 'வெளியேறு',
    name: 'உங்கள் பெயர்', shop: 'கடை பெயர்', phone: 'மொபைல் எண்', pin: 'PIN (4-6 இலக்கம்)',
    haveAcc: 'ஏற்கனவே கணக்கு உள்ளதா? உள்நுழை', noAcc: 'புதிய கடை? கணக்கு உருவாக்கு',
    demo: 'டெமோ: 9999999999 / PIN 1234',
    home: 'முகப்பு', customers: 'வாடிக்கையாளர்', report: 'அறிக்கை',
    pending: 'மொத்த பாக்கி', todayCredit: 'இன்று கடன்', todayPaid: 'இன்று வசூல்',
    speak: 'பேசுங்கள்', tapToSpeak: 'மைக்கை அழுத்தி பேசுங்கள்', listening: 'சொல்லுங்கள்… கேட்கிறேன்', thinking: 'புரிந்துகொள்கிறேன்…',
    examples: 'இப்படி சொல்லலாம்', typeHint: 'அல்லது இங்கே எழுதுங்கள்', send: 'அனுப்பு',
    heard: 'கேட்டது', sure: 'சரியா பாருங்கள்', yes: 'ஆமா ✔', no: 'இல்லை ✖',
    credit: 'கடன்', payment: 'பணம் வந்தது', amount: 'தொகை (₹)',
    existing: 'ஏற்கனவே உள்ளவர்', newCust: 'புதிய வாடிக்கையாளர்',
    didYouMean: 'இவரா?', heardAs: 'கேட்டது', isNew: 'இல்லை, இவர் புதியவர்',
    saved: 'சேர்த்தாச்சு', undo: 'செயல்தவிர்', undone: 'நீக்கப்பட்டது',
    notUnderstood: 'புரியவில்லை. மீண்டும் சொல்லுங்கள்.',
    micDenied: 'மைக் அனுமதி தேவை. அனுமதித்து மீண்டும் முயற்சிக்கவும்.',
    noSpeech: 'குரல் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
    noSR: 'இந்த உலாவியில் குரல் வசதி இல்லை. Chrome பயன்படுத்தவும் அல்லது எழுதுங்கள்.',
    netErr: 'இணையம் இல்லை. இணைப்பை சரிபார்க்கவும்.',
    summaryBtn: 'இன்றைய சுருக்கம் 🔊', search: 'பெயர் தேடு…', addCust: '+ புதியவர்',
    noCust: 'இன்னும் வாடிக்கையாளர் இல்லை. மைக்கை அழுத்தி "ரவி 500 ரூபாய் கடன்" என்று சொல்லுங்கள்.',
    topOwing: 'பாக்கி உள்ளவர்கள்', seeAll: 'எல்லோரும் →',
    back: '← பின்', balance: 'பாக்கி', remind: 'நினைவூட்டு', history: 'வரலாறு', del: 'நீக்கு',
    addPhone: 'எண் சேர்', changePhone: 'எண் மாற்று', rename: 'பெயர் மாற்று', save: 'சேமி', cancel: 'வேண்டாம்',
    addCredit: 'கடன் சேர்', gotPayment: 'பணம் வந்தது', sayAmount: 'தொகை சொல்லுங்கள்',
    phoneOpt: 'மொபைல் எண் (விருப்பம்)', phoneHelp: 'மைக் அழுத்தி இலக்கங்களை ஒவ்வொன்றாக சொல்லுங்கள்',
    month: 'இந்த மாதம்', given: 'கொடுத்த கடன்', collected: 'வசூல்', recovery: 'வசூல் விகிதம்',
    topPending: 'அதிக பாக்கி', csv: 'CSV பதிவிறக்கு', none: 'யாருக்கும் பாக்கி இல்லை 🎉',
    badLogin: 'மொபைல் எண் அல்லது PIN தவறு.', tooMany: 'அதிக முயற்சி. 15 நிமிடம் கழித்து முயற்சிக்கவும்.',
    phoneExists: 'இந்த எண்ணில் கணக்கு உள்ளது.', badPhone: 'சரியான 10 இலக்க எண் கொடுக்கவும்.',
    badPin: 'PIN 4 முதல் 6 இலக்கம் இருக்க வேண்டும்.', needName: 'பெயர் மற்றும் கடை பெயர் தேவை.',
    generic: 'ஏதோ தவறு. மீண்டும் முயற்சிக்கவும்.', confirmDel: 'இந்த பதிவை நீக்கவா?',
    custExists: 'இந்த பெயர் ஏற்கனவே உள்ளது.', phoneSaved: 'எண் சேமிக்கப்பட்டது',
    phoneFor: 'இந்த எண்ணை சேமிக்கவா?', needAmount: 'தொகை சொல்லுங்கள் அல்லது எழுதுங்கள்.',
    replay: '🔊 மீண்டும் கேள்', rs: 'ரூபாய்', open: 'திற', addThis: 'புதியவராக சேர்',
    settings: 'அமைப்புகள்', recLang: 'நான் பேசும் மொழி / உச்சரிப்பு', recLangHelp: 'உங்கள் பேச்சு சரியாக புரியவில்லை என்றால் மாற்றி முயற்சிக்கவும்.',
    autoVoice: 'தானியங்கி தமிழ் குரல் (இணையம்)', replyVoice: 'பதில் சொல்லும் குரல்', testVoice: 'குரல் சோதனை', amountOpt: 'தொகை (விருப்பம்)',
    noVoice: 'தமிழ் குரல் கிடைக்கவில்லை. அமைப்புகளில் பார்க்கவும்.',
    noVoiceInstalled: 'இந்த கருவியில் தமிழ் குரல் இல்லை. Windows: Settings → Time & language → Speech → Add voices → Tamil. பிறகு Chrome-ஐ மீண்டும் திறக்கவும். (இணையம் இருந்தால் ஆன்லைன் தமிழ் குரல் பயன்படுத்தப்படும்.)',
    remindMsg: (n, shop, b) => `வணக்கம் ${n}, ${shop} கடையில் உங்கள் பாக்கி ₹${b}. வசதிப்படும்போது செலுத்தவும். நன்றி 🙏`,
    spokenConfirm: (n, a, ty) => `${n}, ${a} ரூபாய் ${ty === 'credit' ? 'கடன்' : 'பணம் வந்தது'}. சரியா?`,
    spokenSaved: 'சேர்த்துவிட்டேன்.',
    ex: ['முருகன் 450 ரூபாய் கடன்', 'மாணிக்கம் எவ்வளவு பாக்கி', 'யாருக்கு பாக்கி அதிகம்'],
  },
  en: {
    app: 'Kanakku Pesum', tagline: 'Speak, and your ledger writes itself',
    login: 'Log in', register: 'Register', logout: 'Log out',
    name: 'Your name', shop: 'Shop name', phone: 'Mobile number', pin: 'PIN (4-6 digits)',
    haveAcc: 'Have an account? Log in', noAcc: 'New shop? Create account',
    demo: 'Demo: 9999999999 / PIN 1234',
    home: 'Home', customers: 'Customers', report: 'Report',
    pending: 'Total pending', todayCredit: 'Credit today', todayPaid: 'Collected today',
    speak: 'Speak', tapToSpeak: 'Tap the mic and speak', listening: 'Speak now… listening', thinking: 'Understanding…',
    examples: 'You can say', typeHint: 'or type here', send: 'Send',
    heard: 'Heard', sure: 'Please check', yes: 'Yes ✔', no: 'No ✖',
    credit: 'Credit', payment: 'Payment received', amount: 'Amount (₹)',
    existing: 'Existing customer', newCust: 'New customer',
    didYouMean: 'Is it one of these?', heardAs: 'Heard', isNew: 'No, this is a new person',
    saved: 'Saved', undo: 'Undo', undone: 'Removed',
    notUnderstood: 'Could not understand. Please try again.',
    micDenied: 'Microphone permission needed. Allow it and try again.',
    noSpeech: 'No speech heard. Try again.',
    noSR: 'Voice is not supported in this browser. Use Chrome, or type.',
    netErr: 'No internet. Check your connection.',
    summaryBtn: "Today's summary 🔊", search: 'Search name…', addCust: '+ New',
    noCust: 'No customers yet. Tap the mic and say "Ravi 500 rupees credit".',
    topOwing: 'Who owes you', seeAll: 'See all →',
    back: '← Back', balance: 'Balance', remind: 'Remind', history: 'History', del: 'Delete',
    addPhone: 'Add number', changePhone: 'Change number', rename: 'Rename', save: 'Save', cancel: 'Cancel',
    addCredit: 'Add credit', gotPayment: 'Got payment', sayAmount: 'Say the amount',
    phoneOpt: 'Mobile number (optional)', phoneHelp: 'Tap the mic and say the digits one by one',
    month: 'This month', given: 'Credit given', collected: 'Collected', recovery: 'Recovery rate',
    topPending: 'Top pending', csv: 'Download CSV', none: 'Nobody owes you 🎉',
    badLogin: 'Wrong mobile number or PIN.', tooMany: 'Too many attempts. Try again in 15 minutes.',
    phoneExists: 'An account with this number exists.', badPhone: 'Enter a valid 10-digit number.',
    badPin: 'PIN must be 4 to 6 digits.', needName: 'Name and shop name are required.',
    generic: 'Something went wrong. Try again.', confirmDel: 'Delete this entry?',
    custExists: 'This name already exists.', phoneSaved: 'Number saved',
    phoneFor: 'Save this number?', needAmount: 'Say or type the amount.',
    replay: '🔊 Play again', rs: 'rupees', open: 'Open', addThis: 'Add as new customer',
    settings: 'Settings', recLang: 'My speaking language / accent', recLangHelp: 'If your speech is not understood well, try another option.',
    autoVoice: 'Automatic Tamil voice (online)', replyVoice: 'Reply voice', testVoice: 'Test voice', amountOpt: 'Amount (optional)',
    noVoice: 'No Tamil voice available. See Settings.',
    noVoiceInstalled: 'No Tamil voice is installed on this device. Windows: Settings → Time & language → Speech → Add voices → Tamil, then reopen Chrome. (With internet, an online Tamil voice is used instead.)',
    remindMsg: (n, shop, b) => `Hello ${n}, your pending balance at ${shop} is ₹${b}. Please pay when convenient. Thank you 🙏`,
    spokenConfirm: (n, a, ty) => `${n}, ${a} rupees ${ty === 'credit' ? 'credit' : 'payment received'}. Correct?`,
    spokenSaved: 'Saved.',
    ex: ['Murugan 450 rupees credit', 'Manikkam evalo paki', 'who owes the most'],
  },
};

// ---------- state & helpers ----------
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const S = {
  lang: store.get('kp_lang') || 'ta', token: store.get('kp_token'), user: null,
  view: 'home', customerId: null, authMode: 'login', summary: null, customers: [],
  listening: false, thinking: false, heard: '', draft: null, answer: null, answerEn: '', answerX: null, notice: '', noticeEn: '', search: '', modal: null,
};
const t = (k, ...a) => { const v = T[S.lang][k]; return typeof v === 'function' ? v(...a) : v; };
// Replies from the app (messages, notices, spoken text) are ALWAYS Tamil; only button/label text follows the toggle.
const ta = (k, ...a) => { const v = T.ta[k]; return typeof v === 'function' ? v(...a) : v; };
const tn = (name) => (window.latinToTamil ? window.latinToTamil(name) : name);
const $app = document.getElementById('app');
const $modal = document.getElementById('modal');
const money = (n) => '₹' + Number(n).toLocaleString('en-IN');

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

async function api(method, url, body) {
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', ...(S.token ? { Authorization: `Bearer ${S.token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch { const e = new Error('network'); e.code = 'network'; throw e; }
  let data = {};
  try { data = await res.json(); } catch { /* none */ }
  if (res.status === 401 && S.token && !url.includes('/login')) logout();
  if (!res.ok) { const e = new Error(data.error || 'error'); e.code = data.error; e.status = res.status; e.data = data; throw e; }
  return data;
}
const errText = (e) => (e && e.code === 'network' ? ta('netErr') : ta('generic'));

let toastTimer;
function toast(msg, undoFn) {
  const el = document.getElementById('toast');
  const kids = [h('span', {}, msg)];
  if (undoFn) kids.push(h('button', { onClick: () => { clearTimeout(toastTimer); el.hidden = true; undoFn(); } }, t('undo')));
  el.replaceChildren(...kids); // never pass null: replaceChildren(null) renders the text "null"
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, undoFn ? 6000 : 2600);
}

const COLORS = ['#1f7a4d', '#b5651d', '#2f6db5', '#8e44ad', '#c0392b', '#16807a', '#7d6608'];
function avatar(name, size = 44) {
  const ch = [...String(name || '?').trim()][0] || '?';
  let hash = 0; for (const c of String(name)) hash = (hash * 31 + c.codePointAt(0)) >>> 0;
  return h('div', { class: 'avatar', style: `width:${size}px;height:${size}px;background:${COLORS[hash % COLORS.length]};font-size:${Math.round(size * 0.45)}px` }, ch);
}

// ---------- voice ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
// --- Tamil text-to-speech ---
// Picks an installed Tamil voice (the user can choose one in Settings). If the device has none,
// falls back to an online Tamil voice so replies are never read out by an English voice.
let ttsVoices = [];
function loadVoices() { try { ttsVoices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch { ttsVoices = []; } }
loadVoices();
if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = loadVoices;
const tamilVoices = () => ttsVoices.filter((v) => /^ta([-_]|$)/i.test(v.lang || '') || /tamil|தமிழ்|valluvar|pallavi/i.test(v.name || ''));
function pickVoice() {
  const list = tamilVoices();
  const saved = store.get('kp_voice');
  return (saved && list.find((v) => v.name === saved)) || list.find((v) => /^ta[-_]in/i.test(v.lang || '')) || list[0] || null;
}
let currentAudio = null; let hintShown = false; let ttsToken = 0;
function stopSpeaking() {
  ttsToken++;
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch { /* ignore */ }
  if (currentAudio) { try { currentAudio.pause(); } catch { /* ignore */ } currentAudio = null; }
}
function speakLocal(v, text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.voice = v; u.lang = v.lang || 'ta-IN'; u.rate = 0.95;
    window.speechSynthesis.speak(u);
    return true;
  } catch { return false; }
}
// Tamil speech from the app's own server (natural Tamil voice, works on any phone/PC with internet)
async function speakServer(text, token) {
  const res = await fetch(`/api/tts?text=${encodeURIComponent(text)}`, { headers: { Authorization: `Bearer ${S.token}` } });
  if (!res.ok) return false;
  const blob = await res.blob();
  if (token !== ttsToken) return true; // a newer reply replaced this one
  const a = new Audio(URL.createObjectURL(blob));
  currentAudio = a;
  await a.play();
  return true;
}
// Order: voice you picked in Settings -> server Tamil voice -> any installed Tamil voice.
// An English voice is never used for Tamil text.
async function speak(text, force) {
  if (!text) return;
  stopSpeaking();
  const token = ttsToken;
  const saved = store.get('kp_voice');
  const local = pickVoice();
  if (saved && local && local.name === saved && window.speechSynthesis && speakLocal(local, text)) return;
  try { if (await speakServer(text, token)) return; } catch { /* offline or provider down: try the installed voice */ }
  if (token !== ttsToken) return;
  if (local && window.speechSynthesis && speakLocal(local, text)) return;
  if (!hintShown || force) { hintShown = true; toast(ta('noVoice')); }
}

// Resolves with the list of recognition hypotheses (best first).
function listenOnce() {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('no_sr'));
    const rec = new SR();
    rec.lang = store.get('kp_reclang') || 'ta-IN'; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false;
    let done = false;
    rec.onresult = (e) => {
      done = true;
      const alts = Array.from(e.results[0]).map((a) => a.transcript).filter(Boolean);
      resolve(alts);
    };
    rec.onerror = (e) => { if (!done) { done = true; reject(new Error(e.error || 'error')); } };
    rec.onend = () => { if (!done) reject(new Error('no-speech')); };
    try { rec.start(); } catch (e) { reject(e); }
  });
}
const micError = (e) => {
  const m = String(e && e.message);
  return m === 'no_sr' ? ta('noSR') : (m === 'not-allowed' || m === 'service-not-allowed') ? ta('micDenied') : m === 'network' ? ta('netErr') : ta('noSpeech');
};

// Input + mic button for one value: kind = 'name' | 'digits' | 'amount'
function voiceField({ kind, value = '', placeholder = '', inputmode, onValue, big = false, id }) {
  const input = h('input', { id, value, placeholder, inputmode, class: big ? 'amt' : '', onInput: (e) => onValue && onValue(e.target.value) });
  const btn = h('button', { class: 'micbtn', type: 'button', 'aria-label': t('speak') }, '🎤');
  btn.addEventListener('click', async () => {
    if (btn.classList.contains('on')) return;
    btn.classList.add('on'); btn.textContent = '🎙️';
    try {
      const alts = await listenOnce();
      let v = alts[0] || '';
      if (kind === 'digits') {
        const r = await api('POST', '/api/voice/digits', { text: alts.join(' ; ').split(' ; ').find((a) => /\d|ஒன்|இரண்|மூன்|நான்|ஐந்|ஆறு|ஏழு|எட்டு|பூஜ்|zero/i.test(a)) || alts[0] || '' });
        v = r.digits;
      } else if (kind === 'amount') {
        const r = await api('POST', '/api/voice/amount', { text: alts[0] || '' });
        v = r.amount ? String(r.amount) : '';
        if (!v) toast(ta('needAmount'));
      } else {
        v = v.replace(/[.,!?]/g, '').trim();
      }
      if (v) { input.value = v; onValue && onValue(v); }
    } catch (e) { toast(e.code ? errText(e) : micError(e)); }
    btn.classList.remove('on'); btn.textContent = '🎤';
  });
  return h('div', { class: 'vfield' }, input, btn);
}

async function onMic() {
  if (S.listening || S.thinking) return;
  if (S.view !== 'home') { S.view = 'home'; S.customerId = null; }
  S.notice = ''; S.noticeEn = ''; S.answer = null; S.answerX = null; S.draft = null; S.heard = '';
  S.listening = true; render();
  try {
    const alts = await listenOnce();
    S.listening = false;
    await handleText(alts[0], alts.slice(1));
  } catch (e) {
    S.listening = false; S.thinking = false;
    S.notice = micError(e);
    render();
  }
}

async function handleText(text, alts = []) {
  S.heard = text; S.thinking = true; S.notice = ''; S.noticeEn = ''; S.answer = null; S.answerEn = ''; S.answerX = null; S.draft = null; render();
  try {
    const r = await api('POST', '/api/voice/interpret', { text, alternatives: alts });
    S.thinking = false;
    if (r.kind === 'entry') {
      S.draft = { kind: 'entry', customer_id: r.customer_id, matchedName: r.customer_id ? r.name : null, name: r.name || '', amount: r.amount, type: r.type,
        isNew: !r.customer_id, fuzzy: r.fuzzy, heard: r.heard, suggestions: r.suggestions || [], phone: '' };
      speak(ta('spokenConfirm', tn(S.draft.name), S.draft.amount, S.draft.type));
    } else if (r.kind === 'phone') {
      S.draft = { kind: 'phone', customer_id: r.customer_id, matchedName: r.customer_id ? r.name : null, name: r.name || '', phone: r.phone || '',
        amount: r.amount || '', type: r.type || 'credit', isNew: !r.customer_id, fuzzy: r.fuzzy, heard: r.heard, suggestions: r.suggestions || [] };
      speak(`${tn(S.draft.name || '')}. ${S.draft.amount ? `${S.draft.amount} ரூபாய். ` : ''}சரியா?`);
    } else if (r.kind === 'query') {
      // Replies are always Tamil (and spoken in Tamil); English is shown underneath only when the UI is English
      S.answer = r.answer; S.answerEn = r.answer_en || '';
      S.answerX = { customer: r.customer || null, fuzzy: !!r.fuzzy, heard: r.heard || null, suggestions: r.suggestions || [], unknownCustomer: !!r.unknown_customer };
      speak(r.answer);
    } else {
      S.notice = r.answer || T.ta.notUnderstood; S.noticeEn = r.answer_en || T.en.notUnderstood; speak(S.notice);
    }
  } catch (e) { S.thinking = false; S.notice = errText(e); S.noticeEn = ''; }
  render();
}

function pickSuggestion(s) {
  Object.assign(S.draft, { customer_id: s.id, matchedName: s.name, name: s.name, isNew: false, fuzzy: false, heard: S.draft.heard, suggestions: S.draft.suggestions.filter((x) => x.id !== s.id) });
  render();
}
function markNew() {
  const d = S.draft;
  Object.assign(d, { customer_id: null, matchedName: null, name: d.heard || d.name, isNew: true, fuzzy: false });
  render();
}

async function confirmDraft() {
  const d = S.draft;
  if (!d || !String(d.name).trim()) return;
  if (d.kind === 'phone') return confirmCustomer();
  if (!(Number(d.amount) > 0)) return toast(ta('needAmount'));
  // If the owner edited the name after a match, treat it as the typed name (server reuses an exact-name customer or creates one)
  const sameCustomer = d.customer_id && d.name.trim() === d.matchedName;
  const body = {
    ...(sameCustomer ? { customer_id: d.customer_id } : { customer_name: d.name.trim(), customer_phone: d.phone || undefined }),
    type: d.type, amount: Math.round(Number(d.amount)),
  };
  try {
    const r = await api('POST', '/api/entries', body);
    S.draft = null; S.heard = '';
    speak(ta('spokenSaved'));
    toast(`${ta('saved')} ✔ ${d.name} ${money(d.amount)}`, async () => {
      try { await api('DELETE', `/api/entries/${r.entry.id}`); toast(ta('undone')); await refresh(); } catch (e) { toast(errText(e)); }
    });
    await refresh();
  } catch (e) { toast(errText(e)); }
}

async function confirmCustomer() {
  const d = S.draft;
  const name = String(d.name || '').trim();
  if (!name) return toast(ta('needName'));
  const phone = String(d.phone || '').replace(/\D/g, '');
  if (phone && !/^[6-9]\d{9}$/.test(phone)) return toast(ta('badPhone'));
  const amount = Math.round(Number(d.amount) || 0);
  const same = d.customer_id && name === d.matchedName;
  try {
    let entry = null;
    if (amount > 0) {
      if (same && phone) await api('PATCH', `/api/customers/${d.customer_id}`, { phone });
      const r = await api('POST', '/api/entries', { ...(same ? { customer_id: d.customer_id } : { customer_name: name, customer_phone: phone || undefined }), type: d.type, amount });
      entry = r.entry;
    } else if (same) {
      if (phone) await api('PATCH', `/api/customers/${d.customer_id}`, { phone });
    } else {
      await api('POST', '/api/customers', { name, phone: phone || undefined });
    }
    S.draft = null; S.heard = '';
    speak(ta('spokenSaved'));
    const msg = `${ta('saved')} ✔ ${name}${amount > 0 ? ' ' + money(amount) : ''}`;
    toast(msg, entry ? async () => { try { await api('DELETE', `/api/entries/${entry.id}`); toast(ta('undone')); await refresh(); } catch (e) { toast(errText(e)); } } : undefined);
    await refresh();
  } catch (e) { toast(e.code === 'invalid_phone' ? ta('badPhone') : e.code === 'customer_exists' ? ta('custExists') : errText(e)); }
}

// ---------- data ----------
async function refresh() {
  if (!S.token) return;
  try {
    const [s, c] = await Promise.all([api('GET', '/api/summary'), api('GET', '/api/customers')]);
    S.summary = s; S.customers = c.customers;
  } catch (e) { if (e.code === 'network') toast(ta('netErr')); }
  detail = null;
  render();
}

function logout() {
  store.del('kp_token'); S.token = null; S.user = null; S.view = 'home'; S.draft = null; S.answer = null; S.heard = ''; closeModal();
  render();
}

// ---------- modal ----------
function openModal(title, content, actions) { S.modal = { title, content, actions }; renderModal(); }
function closeModal() { S.modal = null; renderModal(); }
function renderModal() {
  if (!S.modal) { $modal.replaceChildren(); return; }
  const m = S.modal;
  $modal.replaceChildren(h('div', { class: 'overlay', onClick: (e) => { if (e.target.classList.contains('overlay')) closeModal(); } },
    h('div', { class: 'sheet', role: 'dialog', 'aria-label': m.title },
      h('h3', {}, m.title), m.content, h('div', { class: 'actions' }, m.actions))));
}

function addCustomerModal(prefill) {
  const f = { name: typeof prefill === 'string' ? prefill : '', phone: '' };
  const err = h('div', { class: 'err' });
  openModal(t('addCust'),
    h('div', {}, h('label', {}, t('name')), voiceField({ kind: 'name', value: f.name, placeholder: t('name'), onValue: (v) => { f.name = v; } }),
      h('label', {}, t('phoneOpt')), voiceField({ kind: 'digits', placeholder: '9XXXXXXXXX', inputmode: 'numeric', onValue: (v) => { f.phone = v; } }),
      h('div', { class: 'muted' }, t('phoneHelp')), err),
    [h('button', { class: 'secondary', onClick: closeModal }, t('cancel')), h('button', { onClick: async () => {
      if (!f.name.trim()) { err.textContent = ta('needName'); return; }
      try { await api('POST', '/api/customers', { name: f.name.trim(), phone: f.phone || undefined }); closeModal(); await refresh(); }
      catch (e) { err.textContent = e.code === 'customer_exists' ? ta('custExists') : e.code === 'invalid_phone' ? ta('badPhone') : errText(e); }
    } }, t('save'))]);
}

function phoneModal(c) {
  const f = { phone: c.phone || '' };
  const err = h('div', { class: 'err' });
  openModal(`${c.name} · ${t('phone')}`,
    h('div', {}, voiceField({ kind: 'digits', value: f.phone, placeholder: '9XXXXXXXXX', inputmode: 'numeric', onValue: (v) => { f.phone = v; } }),
      h('div', { class: 'muted', style: 'margin-top:6px' }, t('phoneHelp')), err),
    [h('button', { class: 'secondary', onClick: closeModal }, t('cancel')), h('button', { onClick: async () => {
      try { await api('PATCH', `/api/customers/${c.id}`, { phone: f.phone }); closeModal(); toast(`${ta('phoneSaved')} ✔`); await refresh(); }
      catch (e) { err.textContent = e.code === 'invalid_phone' ? ta('badPhone') : errText(e); }
    } }, t('save'))]);
}

function renameModal(c) {
  const f = { name: c.name };
  const err = h('div', { class: 'err' });
  openModal(t('rename'), h('div', {}, voiceField({ kind: 'name', value: c.name, onValue: (v) => { f.name = v; } }), err),
    [h('button', { class: 'secondary', onClick: closeModal }, t('cancel')), h('button', { onClick: async () => {
      if (!f.name.trim()) return;
      try { await api('PATCH', `/api/customers/${c.id}`, { name: f.name.trim() }); closeModal(); await refresh(); } catch (e) { err.textContent = errText(e); }
    } }, t('save'))]);
}

function amountModal(c, type) {
  const f = { amount: '' };
  const err = h('div', { class: 'err' });
  const isCredit = type === 'credit';
  openModal(`${c.name} · ${isCredit ? t('addCredit') : t('gotPayment')}`,
    h('div', {}, h('label', {}, t('sayAmount')), voiceField({ kind: 'amount', big: true, placeholder: '₹', inputmode: 'numeric', onValue: (v) => { f.amount = v; } }), err),
    [h('button', { class: 'secondary', onClick: closeModal }, t('cancel')), h('button', { class: isCredit ? 'danger' : '', onClick: async () => {
      const amount = Math.round(Number(f.amount));
      if (!(amount > 0)) { err.textContent = ta('needAmount'); return; }
      try {
        const r = await api('POST', '/api/entries', { customer_id: c.id, type, amount });
        closeModal(); speak(ta('spokenSaved'));
        toast(`${ta('saved')} ✔ ${c.name} ${money(amount)}`, async () => { try { await api('DELETE', `/api/entries/${r.entry.id}`); await refresh(); } catch (e) { toast(errText(e)); } });
        await refresh();
      } catch (e) { err.textContent = errText(e); }
    } }, t('save'))]);
}

function deleteEntryModal(e) {
  openModal(ta('confirmDel'), h('div', { class: 'big', style: 'font-size:26px' }, `${e.type === 'credit' ? '+' : '−'}${money(e.amount)}`),
    [h('button', { class: 'secondary', onClick: closeModal }, t('cancel')), h('button', { class: 'danger', onClick: async () => {
      try { await api('DELETE', `/api/entries/${e.id}`); closeModal(); await refresh(); } catch (er) { toast(errText(er)); }
    } }, t('del'))]);
}

function settingsModal() {
  const body = h('div', {});
  const draw = () => {
    const rec = store.get('kp_reclang') || 'ta-IN';
    const list = tamilVoices(); const cur = pickVoice();
    const recOpt = (code, label) => h('button', { class: `chip ${rec === code ? 'sel' : ''}`, onClick: () => { store.set('kp_reclang', code); draw(); } }, label);
    body.replaceChildren(
      h('label', {}, t('recLang')),
      h('div', { class: 'chips tight' }, recOpt('ta-IN', 'தமிழ் (இந்தியா)'), recOpt('ta-LK', 'தமிழ் (இலங்கை)'), recOpt('en-IN', 'English (India)')),
      h('div', { class: 'muted' }, t('recLangHelp')),
      h('label', {}, t('replyVoice')),
      h('div', { class: 'chips tight' }, h('button', { class: `chip ${!store.get('kp_voice') ? 'sel' : ''}`, onClick: () => { store.del('kp_voice'); draw(); speak('வணக்கம், கணக்கு பேசும்', true); } }, t('autoVoice'))),
      list.length
        ? h('div', { class: 'chips tight' }, list.map((v) => h('button', { class: `chip ${cur && cur.name === v.name ? 'sel' : ''}`, onClick: () => { store.set('kp_voice', v.name); draw(); speak('வணக்கம், கணக்கு பேசும்', true); } }, `${v.name.replace(/^(Microsoft|Google)\s*/i, '')}`)))
        : h('div', { class: 'note' }, t('noVoiceInstalled')),
      h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'secondary', onClick: () => speak('வணக்கம், இது தமிழ் குரல் சோதனை', true) }, `🔊 ${t('testVoice')}`)),
      h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'ghost', onClick: () => { closeModal(); logout(); } }, `⎋ ${t('logout')}`)));
  };
  draw();
  openModal(t('settings'), body, [h('button', { onClick: closeModal }, 'OK')]);
}

// ---------- views ----------
function authView() {
  const reg = S.authMode === 'register';
  const f = { name: '', shop: '', phone: '', pin: '' };
  const err = h('div', { class: 'err' });
  const input = (key, label, props = {}) => [h('label', {}, label), h('input', { ...props, onInput: (e) => { f[key] = e.target.value; } })];
  const submit = async () => {
    err.textContent = '';
    try {
      const r = reg
        ? await api('POST', '/api/register', { name: f.name, shop_name: f.shop, phone: f.phone, pin: f.pin })
        : await api('POST', '/api/login', { phone: f.phone, pin: f.pin });
      S.token = r.token; S.user = r.user; store.set('kp_token', r.token);
      S.view = 'home'; await refresh();
    } catch (e) {
      err.textContent = { invalid_credentials: ta('badLogin'), too_many_attempts: ta('tooMany'), phone_exists: ta('phoneExists'),
        invalid_phone: ta('badPhone'), invalid_pin: ta('badPin'), name_required: ta('needName'), network: ta('netErr') }[e.code] || ta('generic');
    }
  };
  return h('div', { class: 'auth' },
    h('div', { class: 'top' }, h('span', {}), langBtn()),
    h('div', { class: 'logo' }, 'க'),
    h('h1', {}, t('app')), h('div', { class: 'tag' }, t('tagline')),
    h('div', { class: 'card' },
      reg ? input('name', t('name'), { autocomplete: 'name' }) : null,
      reg ? input('shop', t('shop')) : null,
      input('phone', t('phone'), { type: 'tel', inputmode: 'numeric', autocomplete: 'tel', maxlength: '13' }),
      input('pin', t('pin'), { type: 'password', inputmode: 'numeric', maxlength: '6', autocomplete: reg ? 'new-password' : 'current-password', onKeydown: (e) => { if (e.key === 'Enter') submit(); } }),
      err,
      h('button', { style: 'width:100%;margin-top:12px', onClick: submit }, reg ? t('register') : t('login')),
      h('button', { class: 'ghost', style: 'width:100%;margin-top:6px', onClick: () => { S.authMode = reg ? 'login' : 'register'; render(); } }, reg ? t('haveAcc') : t('noAcc')),
    ),
    !reg ? h('div', { class: 'muted', style: 'text-align:center' }, t('demo')) : null,
  );
}

function langBtn() {
  return h('button', { class: 'secondary lang', onClick: () => { S.lang = S.lang === 'ta' ? 'en' : 'ta'; store.set('kp_lang', S.lang); document.documentElement.lang = S.lang; render(); } }, S.lang === 'ta' ? 'English' : 'தமிழ்');
}

function header() {
  return h('div', { class: 'top' },
    h('div', {}, h('div', { class: 'brand' }, t('app')), h('div', { class: 'shop' }, S.user ? S.user.shop_name : '')),
    h('div', { class: 'row' }, h('button', { class: 'secondary lang', 'aria-label': t('settings'), onClick: settingsModal }, '⚙'), langBtn()));
}

function tabs() {
  const tab = (v, label, icon) => h('button', { class: S.view === v || (v === 'customers' && S.view === 'customer') ? 'on' : '', onClick: () => { S.view = v; S.customerId = null; render(); } }, h('div', { class: 'ico' }, icon), label);
  return h('nav', { class: 'tabs' }, tab('home', t('home'), '🏠'), tab('customers', t('customers'), '👥'), tab('report', t('report'), '📊'));
}

function custRow(c, onClick) {
  return h('div', { class: 'cust', onClick },
    avatar(c.name),
    h('div', { class: 'grow' }, h('div', { class: 'nm' }, c.name), c.phone ? h('div', { class: 'muted' }, c.phone) : null),
    h('div', { class: `bal ${c.balance > 0 ? 'owe' : 'paid'}` }, money(Math.max(c.balance, 0))));
}

function homeView() {
  const s = S.summary || { pending: 0, today_credit: 0, today_paid: 0 };
  const micClass = S.listening ? 'listening' : S.thinking ? 'thinking' : '';
  const typed = { v: '' };
  const go = () => { if (typed.v.trim()) handleText(typed.v.trim()); };
  const typeInput = h('input', { placeholder: t('typeHint'), onInput: (e) => { typed.v = e.target.value; }, onKeydown: (e) => { if (e.key === 'Enter') go(); } });
  const owing = S.customers.filter((c) => c.balance > 0).slice(0, 5);
  const idle = !S.draft && !S.answer && !S.notice && !S.listening && !S.thinking;
  return h('div', {},
    header(),
    S.draft ? (S.draft.kind === 'phone' ? phoneCard() : confirmCard()) : null,
    S.draft && S.heard ? h('div', { class: 'heard' }, `${t('heard')}: ${S.heard}`) : null,
    h('div', { class: 'card pending-card' },
      h('div', { class: 'muted' }, t('pending')), h('div', { class: 'big' }, money(s.pending)),
      h('div', { class: 'mini' },
        h('div', {}, h('span', { class: 'muted' }, t('todayCredit')), h('b', {}, money(s.today_credit))),
        h('div', {}, h('span', { class: 'muted' }, t('todayPaid')), h('b', {}, money(s.today_paid))))),
    h('div', { class: 'mic-wrap' },
      h('button', { class: `mic ${micClass}`, id: 'micbtn', 'aria-label': t('speak'), onClick: onMic }, S.listening ? '🎙️' : S.thinking ? '…' : '🎤'),
      h('div', { class: 'mic-label' }, S.listening ? t('listening') : S.thinking ? t('thinking') : t('tapToSpeak'))),
    S.heard && !S.draft ? h('div', { class: 'heard' }, `${t('heard')}: ${S.heard}`) : null,
    S.notice ? h('div', { class: 'card notice' }, S.notice) : null,
    S.answer ? answerCard() : null,
    idle || S.notice ? h('div', { class: 'chips' }, h('div', { class: 'muted' }, t('examples')), T[S.lang].ex.map((x) => h('button', { class: 'chip', onClick: () => handleText(x) }, x))) : null,
    h('div', { class: 'typebox' }, typeInput, h('button', { onClick: go }, t('send'))),
    owing.length ? h('div', { class: 'card' },
      h('div', { class: 'row between' }, h('h3', {}, t('topOwing')), h('button', { class: 'ghost', onClick: () => { S.view = 'customers'; render(); } }, t('seeAll'))),
      owing.map((c) => custRow(c, () => { S.view = 'customer'; S.customerId = c.id; render(); }))) : null,
    h('button', { class: 'secondary', style: 'width:100%', onClick: async () => { try { const r = await api('GET', '/api/summary/spoken'); S.answer = r.text; S.answerEn = ''; S.answerX = null; speak(r.text); render(); } catch (e) { toast(errText(e)); } } }, t('summaryBtn')),
  );
}

function answerCard() {
  const x = S.answerX || {};
  const openCust = (id) => { S.view = 'customer'; S.customerId = id; S.answer = null; render(); };
  return h('div', { class: 'card' },
    x.customer ? h('div', { class: 'row', style: 'margin-bottom:8px' }, avatar(x.customer.name, 40), h('div', { class: 'muted' }, x.fuzzy && x.heard ? `${t('heardAs')}: "${x.heard}" → ${x.customer.name}` : x.customer.name)) : null,
    h('div', { class: 'answer' }, S.answer),
    x.unknownCustomer && x.suggestions.length ? h('div', { class: 'chips tight' }, h('div', { class: 'muted' }, t('didYouMean')),
      x.suggestions.map((sg) => h('button', { class: 'chip', onClick: () => handleText(`${sg.name} எவ்வளவு பாக்கி`) }, sg.name))) : null,
    h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap' },
      h('button', { class: 'ghost', onClick: () => speak(S.answer) }, t('replay')),
      x.customer ? h('button', { class: 'ghost', onClick: () => openCust(x.customer.id) }, `${t('open')} →`) : null,
      x.unknownCustomer ? h('button', { class: 'ghost', onClick: () => addCustomerModal(x.heard) }, `+ ${t('addThis')}`) : null));
}

function suggestionBlock() {
  const d = S.draft;
  return [
    d.fuzzy && d.heard ? h('div', { class: 'note' }, `${t('heardAs')}: "${d.heard}" → ${d.name}`) : null,
    d.fuzzy ? h('button', { class: 'linkbtn', onClick: markNew }, t('isNew')) : null,
    d.suggestions && d.suggestions.length ? h('div', { class: 'chips tight' }, h('div', { class: 'muted' }, t('didYouMean')),
      d.suggestions.map((s) => h('button', { class: 'chip', onClick: () => pickSuggestion(s) }, s.name))) : null,
  ];
}

function confirmCard() {
  const d = S.draft;
  const set = (patch) => { Object.assign(S.draft, patch); render(); };
  return h('div', { class: 'card confirm' },
    h('div', { class: 'muted' }, t('sure')),
    h('div', { class: 'row', style: 'margin-top:6px' }, avatar(d.name || '?', 46),
      h('div', { class: 'grow' },
        h('input', { class: 'who', value: d.name, 'aria-label': t('name'), onInput: (e) => { S.draft.name = e.target.value; } }),
        h('span', { class: `badge ${d.isNew ? 'new' : 'old'}` }, d.isNew ? t('newCust') : `✔ ${t('existing')}`))),
    suggestionBlock(),
    h('label', {}, t('amount')),
    h('input', { class: 'amt', type: 'number', inputmode: 'numeric', min: '1', value: d.amount, onInput: (e) => { S.draft.amount = Number(e.target.value); } }),
    h('div', { class: 'seg' },
      h('button', { class: `credit ${d.type === 'credit' ? 'on' : ''}`, onClick: () => set({ type: 'credit' }) }, t('credit')),
      h('button', { class: `payment ${d.type === 'payment' ? 'on' : ''}`, onClick: () => set({ type: 'payment' }) }, t('payment'))),
    d.isNew ? h('div', {}, h('label', {}, t('phoneOpt')),
      voiceField({ kind: 'digits', value: d.phone || '', placeholder: '9XXXXXXXXX', inputmode: 'numeric', onValue: (v) => { S.draft.phone = v; } })) : null,
    h('div', { class: 'actions' },
      h('button', { class: 'secondary', onClick: () => { S.draft = null; S.heard = ''; render(); } }, t('no')),
      h('button', { onClick: confirmDraft }, t('yes'))));
}

function phoneCard() {
  const d = S.draft;
  const set = (patch) => { Object.assign(S.draft, patch); render(); };
  return h('div', { class: 'card confirm' },
    h('div', { class: 'muted' }, d.isNew ? t('newCust') : t('sure')),
    h('div', { class: 'row', style: 'margin-top:6px' }, avatar(d.name || '?', 46),
      h('div', { class: 'grow' },
        h('input', { class: 'who', value: d.name, placeholder: t('name'), 'aria-label': t('name'), onInput: (e) => { S.draft.name = e.target.value; } }),
        h('span', { class: `badge ${d.isNew ? 'new' : 'old'}` }, d.isNew ? t('newCust') : `✔ ${t('existing')}`))),
    suggestionBlock(),
    h('label', {}, t('phoneOpt')),
    voiceField({ kind: 'digits', value: d.phone || '', placeholder: '9XXXXXXXXX', inputmode: 'numeric', onValue: (v) => { S.draft.phone = v; } }),
    h('label', {}, t('amountOpt')),
    h('input', { class: 'amt', type: 'number', inputmode: 'numeric', min: '0', value: d.amount, placeholder: '₹', onInput: (e) => { S.draft.amount = e.target.value; } }),
    h('div', { class: 'seg' },
      h('button', { class: `credit ${d.type === 'credit' ? 'on' : ''}`, onClick: () => set({ type: 'credit' }) }, t('credit')),
      h('button', { class: `payment ${d.type === 'payment' ? 'on' : ''}`, onClick: () => set({ type: 'payment' }) }, t('payment'))),
    h('div', { class: 'actions' },
      h('button', { class: 'secondary', onClick: () => { S.draft = null; S.heard = ''; render(); } }, t('no')),
      h('button', { onClick: confirmDraft }, t('yes'))));
}

function customersView() {
  const list = S.customers.filter((c) => c.name.toLowerCase().includes(S.search.toLowerCase()));
  const search = h('input', { placeholder: t('search'), value: S.search, id: 'csearch', onInput: (e) => { S.search = e.target.value; const pos = e.target.selectionStart; render(); const el = document.getElementById('csearch'); if (el) { el.focus(); el.setSelectionRange(pos, pos); } } });
  return h('div', {},
    header(),
    h('div', { class: 'row' }, h('div', { class: 'grow' }, search), h('button', { onClick: () => addCustomerModal() }, t('addCust'))),
    h('div', { class: 'card' },
      list.length ? list.map((c) => custRow(c, () => { S.view = 'customer'; S.customerId = c.id; render(); })) : h('div', { class: 'empty' }, t('noCust'))));
}

let detail = null;
async function loadDetail() {
  try { detail = await api('GET', `/api/customers/${S.customerId}`); } catch { detail = null; S.view = 'customers'; }
  render();
}

function customerView() {
  if (!detail || detail.customer.id !== S.customerId) { loadDetail(); return h('div', {}, h('div', { class: 'empty' }, '…')); }
  const { customer: c, balance, entries } = detail;
  const remind = async () => {
    if (!c.phone) { phoneModal(c); return; }
    const msg = ta('remindMsg', tn(c.name), S.user.shop_name, balance);
    window.open(`https://wa.me/91${c.phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };
  return h('div', {},
    h('div', { class: 'top' }, h('button', { class: 'ghost', onClick: () => { S.view = 'customers'; S.customerId = null; detail = null; render(); } }, t('back')), langBtn()),
    h('div', { class: 'card' },
      h('div', { class: 'row' }, avatar(c.name, 56),
        h('div', { class: 'grow' }, h('h2', {}, c.name),
          h('div', { class: 'muted' }, c.phone || '—'))),
      h('div', { class: 'row', style: 'margin-top:6px' },
        h('button', { class: 'ghost', onClick: () => phoneModal(c) }, `📞 ${c.phone ? t('changePhone') : t('addPhone')}`),
        h('button', { class: 'ghost', onClick: () => renameModal(c) }, `✏ ${t('rename')}`)),
      h('div', { class: `big ${balance > 0 ? 'owe' : 'paid'}`, style: 'margin-top:8px' }, `${t('balance')}: ${money(Math.max(balance, 0))}`)),
    h('div', { class: 'row two' },
      h('button', { class: 'danger', onClick: () => amountModal(c, 'credit') }, `➕ ${t('addCredit')}`),
      h('button', { onClick: () => amountModal(c, 'payment') }, `💵 ${t('gotPayment')}`)),
    balance > 0 ? h('button', { class: 'wa', style: 'width:100%;margin-top:10px', onClick: remind }, `💬 ${t('remind')} (WhatsApp)`) : null,
    h('div', { class: 'card' }, h('h3', {}, t('history')),
      entries.length ? entries.map((e) => h('div', { class: 'entry' },
        h('div', {}, h('b', { class: e.type === 'credit' ? 'owe' : 'paid' }, `${e.type === 'credit' ? '+' : '−'}${money(e.amount)}`),
          h('div', { class: 'muted' }, new Date(e.created_at.replace(' ', 'T') + 'Z').toLocaleString(S.lang === 'ta' ? 'ta-IN' : 'en-IN', { dateStyle: 'medium', timeStyle: 'short' }))),
        h('div', { style: 'text-align:right' }, h('div', { class: 'muted' }, `${t('balance')} ${money(e.running)}`),
          h('button', { class: 'ghost', onClick: () => deleteEntryModal(e) }, t('del'))))) : h('div', { class: 'empty' }, '—')));
}

function reportView() {
  const s = S.summary || { month_credit: 0, month_paid: 0, recovery_rate: null, top_pending: [] };
  const rate = s.recovery_rate == null ? '—' : `${s.recovery_rate}%`;
  const dl = async () => {
    try {
      const res = await fetch('/api/export.csv', { headers: { Authorization: `Bearer ${S.token}` } });
      const url = URL.createObjectURL(await res.blob());
      const a = h('a', { href: url, download: 'kanakku-ledger.csv' }); document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    } catch (e) { toast(errText(e)); }
  };
  return h('div', {}, header(),
    h('div', { class: 'card' }, h('h3', {}, t('month')),
      h('div', { class: 'row between', style: 'margin-top:8px' }, h('span', {}, t('given')), h('b', { class: 'owe' }, money(s.month_credit))),
      h('div', { class: 'row between' }, h('span', {}, t('collected')), h('b', { class: 'paid' }, money(s.month_paid))),
      h('div', { class: 'row between' }, h('span', {}, t('recovery')), h('b', {}, rate)),
      h('div', { class: 'bar' }, h('i', { style: `width:${Math.min(s.recovery_rate || 0, 100)}%` }))),
    h('div', { class: 'card' }, h('h3', {}, t('topPending')),
      s.top_pending.length ? s.top_pending.map((c) => custRow({ ...c, phone: null }, () => { S.view = 'customer'; S.customerId = c.id; render(); })) : h('div', { class: 'empty' }, t('none'))),
    h('button', { class: 'secondary', style: 'width:100%', onClick: dl }, `⬇ ${t('csv')}`));
}

function render() {
  if (!S.token) { $app.replaceChildren(authView()); return; }
  const view = S.view === 'home' ? homeView() : S.view === 'customers' ? customersView() : S.view === 'customer' ? customerView() : reportView();
  // NB: replaceChildren(null) would insert the text "null", so only pass real nodes
  const nodes = [view];
  if (S.view !== 'home') nodes.push(h('button', { class: 'fab', 'aria-label': t('speak'), onClick: onMic }, '🎤'));
  nodes.push(tabs());
  $app.replaceChildren(...nodes);
}

// ---------- boot ----------
document.documentElement.lang = S.lang;
(async () => {
  if (S.token) {
    try { S.user = (await api('GET', '/api/me')).user; await refresh(); } catch { /* logout handled */ }
  }
  render();
})();
