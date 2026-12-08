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
    ex: ['முருகன் 450 ரூபாய் கடன்', 'மாணிக்கம் எவ்வளவு பாக்கி', 'யாருக்கு பாக்கி அதிகம்', 'முருகன் 200 ரூபாய் கொடுத்தார்'],
    handsFree: 'கை இல்லாமல் உறுதி (ஆமா / இல்லை)', handsFreeHelp: 'படித்துக் காட்டிய பிறகு "ஆமா" சொன்னால் சேமிக்கும், "இல்லை" சொன்னால் ரத்து.',
    sayYesNo: '"ஆமா" அல்லது "இல்லை" சொல்லுங்கள்', you: 'நீங்கள்', cancelled: 'சரி, ரத்து செய்தேன்.',
    yesNoUnclear: 'ஆமா அல்லது இல்லை என்று சொல்லுங்கள், அல்லது பொத்தானைத் தொடுங்கள்.',
    offline: 'இணையம் இல்லை. இணைந்ததும் குரல் வேலை செய்யும்.', voiceEngine: 'குரல் இயந்திரம்',
    engSarvam: 'Sarvam AI (சிறந்த தமிழ் குரல்)', engGoogle: 'ஆன்லைன் தமிழ் குரல்', engBrowser: 'Chrome பேச்சு அறிதல்',
    hello: 'வணக்கம்', greetM: 'காலை வணக்கம்', greetA: 'மதிய வணக்கம்', greetE: 'மாலை வணக்கம்',
    obTitle: ['பேசுங்கள், கணக்கு எழுதும்', 'கேளுங்கள், பதில் சொல்லும்', 'ஆமா சொன்னால் போதும்'],
    obText: ['மைக்கை ஒருமுறை தொட்டால் போதும். பிறகு எல்லாம் குரலிலேயே: "முருகன் 450 ரூபாய் கடன்".', '"செல்வம் எவ்வளவு பாக்கி?" என்று கேளுங்கள். தமிழில் பதில் சொல்லும்.', 'படித்துக் காட்டியதும் "ஆமா" சொன்னால் சேமிக்கும். கை தேவையில்லை.'],
    next: 'அடுத்து', start: 'தொடங்குவோம்', skip: 'தவிர்',
    owesYou: 'தர வேண்டியவர்கள்', entriesToday: 'இன்றைய பதிவுகள்',
    liveIntro: 'கடை முறை தொடங்கியது. சொல்லுங்கள், நான் கேட்கிறேன். நிறுத்த "நிறுத்து" என்று சொல்லுங்கள்.',
    liveOn: 'கேட்டுக்கொண்டே இருக்கிறேன்', liveHint: 'பேசுங்கள் · நிறுத்த "நிறுத்து"', tapToStart: 'கடை திறக்க ஒருமுறை தொடுங்கள்',
    notSaved: 'பதில் கேட்கவில்லை. சேமிக்கவில்லை.', phoneWord: 'எண்', waBlocked: 'வாட்ஸ்அப் திறக்க பச்சை பொத்தானைத் தொடுங்கள்.',
    deletedSpoken: 'நீக்கிவிட்டேன்.', entriesSaved: 'பதிவுகள் சேர்த்தாச்சு', undoQ: 'இந்த பதிவை நீக்கவா?',
    savedBal: (n, b) => (b > 0 ? `சேர்த்துவிட்டேன். ${n} பாக்கி ${b} ரூபாய்.` : `சேர்த்துவிட்டேன். ${n} பாக்கி இல்லை.`),
    wake: 'அழைப்புச் சொல் "கணக்கு"', wakeHelp: 'கூட்டமான கடையில் ON செய்யுங்கள்: "கணக்கு, முருகன் 200 கடன்" என்று தொடங்கினால் மட்டும் கேட்கும்.',
    ignoredLbl: 'கணக்கு இல்லை, விட்டுவிட்டேன்', commands: 'குரல் கட்டளைகள்',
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
    ex: ['Murugan 450 rupees credit', 'Manikkam evalo paki', 'who owes the most', 'Murugan paid 200 rupees'],
    handsFree: 'Hands-free confirm (yes / no)', handsFreeHelp: 'After the read-back, say "aama" to save or "illai" to cancel.',
    sayYesNo: 'Say "aama" (yes) or "illai" (no)', you: 'You', cancelled: 'Okay, cancelled.',
    yesNoUnclear: 'Say yes or no, or tap a button.',
    offline: 'You are offline. Voice works again once connected.', voiceEngine: 'Voice engine',
    engSarvam: 'Sarvam AI (best Tamil voice)', engGoogle: 'Online Tamil voice', engBrowser: 'Chrome speech recognition',
    hello: 'Hello', greetM: 'Good morning', greetA: 'Good afternoon', greetE: 'Good evening',
    obTitle: ['Speak, and it writes', 'Ask, and it answers', 'Just say yes'],
    obText: ['Tap the mic and say "Murugan 450 rupees credit".', 'Ask "Selvam evalo paki?" and hear the answer in Tamil.', 'After the read-back, say "aama" to save. No hands needed.'],
    next: 'Next', start: "Let's start", skip: 'Skip',
    owesYou: 'Who owes you', entriesToday: "Today's entries",
    liveIntro: 'Shop mode started.',
    liveOn: 'Listening all the time', liveHint: 'Speak · say "niruthu" to stop', tapToStart: 'Tap once to open the shop',
    notSaved: 'No answer heard. Not saved.', phoneWord: 'number', waBlocked: 'Tap the green button to open WhatsApp.',
    deletedSpoken: 'Deleted.', entriesSaved: 'entries saved', undoQ: 'Delete this entry?',
    savedBal: (n, b) => `Saved. ${n} owes ₹${b}.`,
    wake: 'Wake word "Kanakku"', wakeHelp: 'For a crowded shop: only sentences starting with "Kanakku" are used.',
    ignoredLbl: 'Not a ledger command, ignored', commands: 'Voice commands',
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
  listening: false, thinking: false, interim: '', awaitYesNo: false, online: navigator.onLine, voiceCfg: { stt: 'browser', tts: 'google' }, heard: '', draft: null, answer: null, answerEn: '', answerX: null, notice: '', noticeEn: '', search: '', modal: null,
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

const COLORS = ['#0f766e', '#b45309', '#1d4ed8', '#7c3aed', '#be123c', '#047857', '#a16207', '#0e7490'];
// Inline icons (stroke SVG), so the UI looks the same on every phone instead of relying on emoji fonts
const ICONS = {
  mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 4.5a3 3 0 0 1 0 6M18 14.8c1.9.7 3 2.6 3 5.2"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15.1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6V4.5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 19.4 9 1.7 1.7 0 0 0 21 10h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z"/>',
  speaker: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>',
  chat: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
};
function icon(name, size = 22) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size); s.setAttribute('height', size);
  s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
  s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
  s.innerHTML = ICONS[name] || ''; s.classList.add('ic');
  return s;
}
function avatar(name, size = 44) {
  const ch = [...String(name || '?').trim()][0] || '?';
  let hash = 0; for (const c of String(name)) hash = (hash * 31 + c.codePointAt(0)) >>> 0;
  const c = COLORS[hash % COLORS.length];
  return h('div', { class: 'avatar', style: `width:${size}px;height:${size}px;background:linear-gradient(135deg, ${c}, ${c}cc);font-size:${Math.round(size * 0.42)}px` }, ch);
}

// ---------- voice ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const speakable = (text) => (window.toSpeakable ? window.toSpeakable(text) : text);

// --- Tamil text-to-speech ---
// Order: voice picked in Settings -> server Tamil voice (Sarvam AI if configured, else online Tamil) -> any installed Tamil voice.
// An English voice is never used for Tamil text. speak() resolves when the speech has finished (or failed),
// so the app can start listening for "ஆமா / இல்லை" right after the read-back.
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
  S.speaking = false;
}
const withTimeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
function speakLocal(v, text) {
  return new Promise((resolve) => {
    try {
      const u = new SpeechSynthesisUtterance(speakable(text));
      u.voice = v; u.lang = v.lang || 'ta-IN'; u.rate = 0.95;
      u.onend = () => resolve(true); u.onerror = () => resolve(true);
      window.speechSynthesis.speak(u);
      setTimeout(() => resolve(true), 1500 + text.length * 120); // some browsers never fire onend
    } catch { resolve(false); }
  });
}
const audioCache = new Map();
async function fetchVoice(text) {
  if (audioCache.has(text)) return audioCache.get(text);
  const res = await fetch(`/api/tts?text=${encodeURIComponent(text)}`, { headers: { Authorization: `Bearer ${S.token}` } });
  if (!res.ok) throw new Error('tts');
  const url = URL.createObjectURL(await res.blob());
  if (audioCache.size > 40) { URL.revokeObjectURL(audioCache.values().next().value); audioCache.delete(audioCache.keys().next().value); }
  audioCache.set(text, url);
  return url;
}
async function speakServer(text, token) {
  const url = await fetchVoice(text);
  if (token !== ttsToken) return true; // a newer reply replaced this one
  const a = new Audio(url);
  currentAudio = a;
  const ended = new Promise((r) => { a.onended = r; a.onerror = r; });
  await a.play();
  await withTimeout(ended, 2000 + text.length * 150);
  return true;
}
async function speak(text, force) {
  if (!text) return;
  stopSpeaking();
  const token = ttsToken;
  S.speaking = true; updateVoiceUi();
  const done = () => { if (token === ttsToken) { S.speaking = false; updateVoiceUi(); } };
  const saved = store.get('kp_voice');
  const local = pickVoice();
  try {
    if (saved && local && local.name === saved && window.speechSynthesis) { await speakLocal(local, text); return; }
    try { if (await speakServer(text, token)) return; } catch { /* offline or provider down: try the installed voice */ }
    if (token !== ttsToken) return;
    if (local && window.speechSynthesis) { await speakLocal(local, text); return; }
    if (!hintShown || force) { hintShown = true; toast(ta('noVoice')); }
  } finally { done(); }
}
// Warm the cache for the common short replies so they play instantly
function prefetchVoices() { for (const x of [ta('spokenSaved'), ta('cancelled')]) fetchVoice(x).catch(() => {}); }

// --- listening ---
// Browser speech recognition (Chrome, free) with live words on screen; or Sarvam AI speech-to-text when the
// server has a key (records a short clip and stops by itself after you finish speaking).
let activeRec = null;
function listenBrowser(onInterim) {
  // Continuous capture: keeps listening through short pauses inside a long sentence and stops
  // 1.3 s after the speaker finishes (or at 20 s), so both "முருகன் 200" and a long story work.
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('no_sr'));
    const rec = new SR();
    activeRec = rec;
    rec.lang = store.get('kp_reclang') || 'ta-IN'; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = true;
    let finals = []; let lastAlts = []; let done = false; let endTimer = null;
    const started = Date.now();
    const finish = () => { if (!done) { done = true; clearTimeout(endTimer); try { rec.stop(); } catch { /* ignore */ }
      const head = finals.slice(0, -1).join(' ');
      const alts = lastAlts.length ? lastAlts.map((x) => `${head} ${x}`.trim()) : [finals.join(' ')];
      if (alts[0]) resolve(alts); else reject(new Error('no-speech')); } };
    const arm = (ms) => { clearTimeout(endTimer); endTimer = setTimeout(finish, ms); };
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) { finals.push(r[0].transcript.trim()); lastAlts = Array.from(r).map((a) => a.transcript.trim()).filter(Boolean); }
        else interim += r[0].transcript;
      }
      if (onInterim) onInterim(`${finals.join(' ')} ${interim}`.trim());
      if (Date.now() - started > 20000) return finish();
      arm(interim ? 2200 : 1300);
    };
    rec.onerror = (e) => { if (done) return; if (finals.length) return finish(); done = true; clearTimeout(endTimer); reject(new Error(e.error || 'error')); };
    rec.onend = () => { activeRec = null; if (!done) { if (finals.length) finish(); else { done = true; reject(new Error('no-speech')); } } };
    try { rec.start(); } catch (e) { done = true; reject(e); }
  });
}
async function listenSarvam(onInterim) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks = []; rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  // simple voice-activity detection: stop 1.2 s after speech ends, or after 9 s
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(stream).connect(an);
  const buf = new Uint8Array(an.fftSize);
  let heard = false; let quietSince = Date.now(); const started = Date.now();
  const stopped = new Promise((r) => { rec.onstop = r; });
  rec.start(200);
  activeRec = { stop: () => { if (rec.state !== 'inactive') rec.stop(); } };
  await new Promise((resolve) => {
    const tick = () => {
      if (rec.state === 'inactive') return resolve();
      an.getByteTimeDomainData(buf);
      let peak = 0; for (const v of buf) peak = Math.max(peak, Math.abs(v - 128));
      S.level = Math.min(1, peak / 60); updateVoiceUi();
      if (peak > 14) { heard = true; quietSince = Date.now(); }
      const now = Date.now();
      if ((heard && now - quietSince > 1200) || now - started > 9000 || (!heard && now - started > 5000)) { rec.stop(); return resolve(); }
      requestAnimationFrame(tick);
    };
    tick();
  });
  await stopped; stream.getTracks().forEach((tr) => tr.stop()); ctx.close(); activeRec = null; S.level = 0;
  if (!heard) throw new Error('no-speech');
  if (onInterim) onInterim('…');
  const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
  const res = await fetch('/api/stt', { method: 'POST', headers: { Authorization: `Bearer ${S.token}`, 'Content-Type': blob.type }, body: blob });
  if (!res.ok) throw new Error(res.status === 502 ? 'network' : 'stt');
  const j = await res.json();
  if (!j.text) throw new Error('no-speech');
  return [j.text];
}
// Resolves with the list of recognition hypotheses (best first).
async function listenOnce(onInterim) {
  stopSpeaking();
  const canRecord = navigator.mediaDevices && window.MediaRecorder;
  if (S.voiceCfg.stt === 'sarvam' && canRecord && store.get('kp_stt') !== 'browser') {
    try { return await listenSarvam(onInterim); } catch (e) { if (!SR || /no-speech|NotAllowed/.test(String(e && (e.message || e.name)))) throw e; }
  }
  return listenBrowser(onInterim);
}
function stopListening() { try { if (activeRec) activeRec.stop(); } catch { /* ignore */ } }
const micError = (e) => {
  const m = String(e && (e.message || e.name));
  return m === 'no_sr' ? ta('noSR') : /not-allowed|service-not-allowed|NotAllowed/.test(m) ? ta('micDenied') : m === 'network' ? ta('netErr') : ta('noSpeech');
};

// Updates only the voice stage (orb + live words) without re-rendering the page, so it stays smooth.
function updateVoiceUi() {
  const orb = document.getElementById('micbtn');
  if (orb) {
    orb.classList.toggle('listening', !!S.listening);
    orb.classList.toggle('thinking', !!S.thinking);
    orb.classList.toggle('speaking', !!S.speaking && !S.listening);
    orb.style.setProperty('--lvl', String(S.level || 0));
  }
  const live = document.getElementById('live');
  if (live) live.textContent = live.closest('.yn-strip') ? (S.interim || ta('sayYesNo')) : liveLabel();
  const fab = document.querySelector('.fab');
  if (fab) fab.classList.toggle('live', !!S.live);
}

// Input + mic button for one value: kind = 'name' | 'digits' | 'amount'
function voiceField({ kind, value = '', placeholder = '', inputmode, onValue, big = false, id }) {
  const input = h('input', { id, value, placeholder, inputmode, class: big ? 'amt' : '', onInput: (e) => onValue && onValue(e.target.value) });
  const btn = h('button', { class: 'micbtn', type: 'button', 'aria-label': t('speak') }, icon('mic', 22));
  btn.addEventListener('click', async () => {
    if (btn.classList.contains('on')) return;
    btn.classList.add('on');
    try {
      const alts = await listenOnce();
      let v = alts[0] || '';
      if (kind === 'digits') {
        const r = await api('POST', '/api/voice/digits', { text: alts.find((a) => /\d|ஒன்|இரண்|மூன்|நான்|ஐந்|ஆறு|ஏழு|எட்டு|பூஜ்|zero/i.test(a)) || alts[0] || '' });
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
    btn.classList.remove('on');
  });
  return h('div', { class: 'vfield' }, input, btn);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastSpoken = '';
function logLine(who, text) { S.log = [...(S.log || []), { who, text }].slice(-4); }
async function say(text) { lastSpoken = text; logLine('app', text); await speak(text); }

// Shop mode: one tap opens the shop, then everything is by voice until you say "நிறுத்து".
const wakeWordOn = () => store.get('kp_wake') === '1';
const WAKE_RE = /^\s*(கணக்கு|கணக்கே|kanakku|kanakku pesum|கணக்கு பேசும்)[\s,]*/i;
async function onMic() {
  if (S.thinking) return;
  if (S.live) { stopLive(); return; }
  if (S.view !== 'home') { S.view = 'home'; S.customerId = null; }
  S.live = true; S.notice = ''; S.answer = null; S.draft = null; S.heard = ''; render();
  if (!store.get('kp_live_intro')) { store.set('kp_live_intro', '1'); await say(ta('liveIntro')); }
  liveLoop();
}
function stopLive() { S.live = false; S.listening = false; S.awaitYesNo = false; stopListening(); render(); }
async function liveLoop() {
  let misses = 0;
  while (S.live) {
    if (S.busy) { await sleep(150); continue; }
    S.listening = true; S.interim = ''; updateVoiceUi(); renderLiveBits();
    let alts;
    try { alts = await listenOnce((txt) => { S.interim = txt; updateVoiceUi(); }); misses = 0; }
    catch (e) {
      S.listening = false;
      const m = String(e && (e.message || e.name));
      if (/not-allowed|NotAllowed|no_sr|service-not-allowed/.test(m)) { S.live = false; S.notice = micError(e); render(); return; }
      if (m === 'network') { misses++; await sleep(Math.min(5000, 800 * misses)); }
      continue; // silence: just listen again
    }
    S.listening = false; S.interim = '';
    if (!S.live) break;
    let text = alts[0];
    if (wakeWordOn()) { if (!WAKE_RE.test(text)) { S.heardFaint = text; renderLiveBits(); continue; } text = text.replace(WAKE_RE, ''); alts = alts.map((x) => x.replace(WAKE_RE, '')); }
    S.busy = true;
    // one bad sentence must never stop shop mode: log it and keep listening
    try { await handleText(text, alts.slice(1), { live: true }); } catch (err) { console.error(err); S.draft = null; S.thinking = false; } finally { S.busy = false; }
  }
  S.listening = false; render();
}
function renderLiveBits() { if (S.view === 'home') render(); }

// Hands-free confirmation: after the read-back, listen for ஆமா / இல்லை (or a corrected amount).
const handsFree = () => S.live || store.get('kp_handsfree') !== '0';
async function askYesNo(draft, tries = 0) {
  if (!handsFree() || S.draft !== draft) return;
  S.awaitYesNo = true; S.listening = true; S.interim = ''; render();
  let alts = [];
  try { alts = await listenOnce((txt) => { S.interim = txt; updateVoiceUi(); }); } catch { alts = []; }
  S.listening = false; S.interim = '';
  if (S.draft !== draft) { S.awaitYesNo = false; render(); return; }
  S.awaitYesNo = false;
  if (!alts.length) {
    if (S.live && tries < 1) { await say(ta('yesNoUnclear')); return askYesNo(draft, tries + 1); }
    if (S.live) { S.draft = null; render(); await say(ta('notSaved')); return; } // never save without a clear yes
    render(); return;
  }
  logLine('you', alts[0]);
  // "இல்ல, முந்நூறு" style corrections first: a new amount in the reply updates the card and asks again
  if (draft.kind === 'entry' || draft.kind === 'phone') {
    try {
      const r = await api('POST', '/api/voice/amount', { text: alts[0] });
      if (r.amount && Number(r.amount) !== Number(draft.amount)) {
        draft.amount = r.amount; render();
        await say(draft.kind === 'entry' ? ta('spokenConfirm', tn(draft.name), draft.amount, draft.type) : `${tn(draft.name)}. ${draft.amount} ரூபாய். சரியா?`);
        if (tries < 2) return askYesNo(draft, tries + 1);
        return;
      }
    } catch { /* ignore */ }
  }
  let answer = null;
  try { answer = (await api('POST', '/api/voice/yesno', { text: alts[0], alternatives: alts.slice(1) })).answer; } catch { /* offline */ }
  if (answer === 'yes') { await confirmDraft(); return; }
  if (answer === 'no') { S.draft = null; S.heard = ''; render(); await say(ta('cancelled')); return; }
  render();
  if (tries < 1) { await say(ta('yesNoUnclear')); return askYesNo(draft, tries + 1); }
  if (S.live) { S.draft = null; render(); await say(ta('notSaved')); }
}

async function handleText(text, alts = [], opts = {}) {
  const live = !!opts.live;
  S.heard = text; S.heardFaint = ''; S.thinking = true; S.notice = ''; S.noticeEn = ''; S.answer = null; S.answerEn = ''; S.answerX = null; S.draft = null; render();
  try {
    const r = await api('POST', '/api/voice/interpret', { text, alternatives: alts, live });
    S.thinking = false;
    if (r.kind === 'ignored') { S.heard = ''; S.heardFaint = text; render(); return; } // shop chatter: stay quiet
    logLine('you', text);
    if (r.kind === 'entry') {
      S.draft = { kind: 'entry', customer_id: r.customer_id, matchedName: r.customer_id ? r.name : null, name: r.name || '', amount: r.amount, type: r.type,
        isNew: !r.customer_id, fuzzy: r.fuzzy, heard: r.heard, suggestions: r.suggestions || [], phone: '' };
      const d = S.draft; render();
      if (d.amount > 0 && d.name) { await say(ta('spokenConfirm', tn(d.name), d.amount, d.type)); await askYesNo(d); }
      else await say(ta('needAmount'));
      return;
    }
    if (r.kind === 'phone') {
      S.draft = { kind: 'phone', customer_id: r.customer_id, matchedName: r.customer_id ? r.name : null, name: r.name || '', phone: r.phone || '',
        amount: r.amount || '', type: r.type || 'credit', isNew: !r.customer_id, fuzzy: r.fuzzy, heard: r.heard, suggestions: r.suggestions || [] };
      const d = S.draft; render();
      await say(`${tn(d.name || '')}. ${d.phone ? `${ta('phoneWord')} ${d.phone.split('').join(' ')}. ` : ''}${d.amount ? `${d.amount} ரூபாய். ` : ''}சரியா?`);
      if (d.name) await askYesNo(d);
      return;
    }
    if (r.kind === 'multi') {
      S.draft = { kind: 'multi', entries: r.entries }; const d = S.draft; render();
      await say(r.answer); await askYesNo(d); return;
    }
    if (r.kind === 'command') { await runCommand(r); return; }
    if (r.kind === 'query') {
      S.answer = r.answer; S.answerEn = r.answer_en || '';
      S.answerX = { customer: r.customer || null, fuzzy: !!r.fuzzy, heard: r.heard || null, suggestions: r.suggestions || [], unknownCustomer: !!r.unknown_customer };
      render(); await say(r.answer); return;
    }
    S.notice = r.answer || T.ta.notUnderstood; S.noticeEn = r.answer_en || T.en.notUnderstood; render(); await say(S.notice); return;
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

async function runCommand(r) {
  const go = (view, id) => { S.view = view; S.customerId = id || null; detail = null; };
  switch (r.action) {
    case 'stop': S.live = false; stopListening(); render(); await say(r.answer); return;
    case 'repeat': if (lastSpoken) await speak(lastSpoken); return;
    case 'home': go('home'); render(); await say(r.answer); return;
    case 'customers': go('customers'); render(); await say(r.answer); return;
    case 'report': go('report'); render(); await say(r.answer); return;
    case 'help': await say(r.answer); return;
    case 'open': go('customer', r.customer.id); render(); await say(r.answer); return;
    case 'remind': {
      go('customer', r.customer.id); render(); await say(r.answer);
      if (r.customer.phone) {
        const msg = ta('remindMsg', tn(r.customer.name), S.user.shop_name, Math.max(r.customer.balance, 0));
        const w = window.open(`https://wa.me/91${r.customer.phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        if (!w) toast(ta('waBlocked'));
      }
      return;
    }
    case 'undo': {
      if (!r.last) { await say(r.answer); return; }
      S.draft = { kind: 'undo', last: r.last }; const d = S.draft; render();
      await say(r.answer); await askYesNo(d); return;
    }
    default: return;
  }
}

async function confirmDraft() {
  const d = S.draft;
  if (!d || !String(d.name).trim()) return;
  if (d.kind === 'phone') return confirmCustomer();
  if (d.kind === 'undo') {
    try { await api('DELETE', `/api/entries/${d.last.id}`); S.draft = null; render(); toast(ta('undone')); await refresh(); await say(ta('deletedSpoken')); }
    catch (e) { toast(errText(e)); }
    return;
  }
  if (d.kind === 'multi') {
    try {
      const r = await api('POST', '/api/entries/batch', { entries: d.entries.map((e) => (e.customer_id ? { customer_id: e.customer_id, type: e.type, amount: e.amount } : { customer_name: e.name, type: e.type, amount: e.amount })) });
      S.draft = null; S.heard = '';
      toast(`✓ ${r.entries.length} ${ta('entriesSaved')}`, async () => { try { for (const e of r.entries) await api('DELETE', `/api/entries/${e.id}`); toast(ta('undone')); await refresh(); } catch (er) { toast(errText(er)); } });
      await refresh(); await say(ta('spokenSaved'));
    } catch (e) { toast(errText(e)); }
    return;
  }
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
    const spoken = say(ta('savedBal', tn(r.customer.name), Math.max(r.balance, 0)));
    toast(`✓ ${d.name} · ${money(d.amount)}`, async () => {
      try { await api('DELETE', `/api/entries/${r.entry.id}`); toast(ta('undone')); await refresh(); } catch (e) { toast(errText(e)); }
    });
    await refresh(); await spoken;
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
    const spoken = say(ta('spokenSaved'));
    const msg = `✓ ${name}${amount > 0 ? ' · ' + money(amount) : ''}`;
    toast(msg, entry ? async () => { try { await api('DELETE', `/api/entries/${entry.id}`); toast(ta('undone')); await refresh(); } catch (e) { toast(errText(e)); } } : undefined);
    await refresh(); await spoken;
  } catch (e) { toast(e.code === 'invalid_phone' ? ta('badPhone') : e.code === 'customer_exists' ? ta('custExists') : errText(e)); }
}

// ---------- data ----------
async function refresh() {
  if (!S.token) return;
  try {
    const [s, c] = await Promise.all([api('GET', '/api/summary'), api('GET', '/api/customers')]);
    S.summary = s; S.customers = c.customers;
    if (!S.voiceCfgLoaded) { S.voiceCfgLoaded = true; api('GET', '/api/voice/config').then((v) => { S.voiceCfg = v; prefetchVoices(); }).catch(() => {}); }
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
        toast(`✓ ${c.name} · ${money(amount)}`, async () => { try { await api('DELETE', `/api/entries/${r.entry.id}`); await refresh(); } catch (e) { toast(errText(e)); } });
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
      h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'secondary', onClick: () => speak('வணக்கம்! முருகன் 450 ரூபாய் தர வேண்டும்.', true) }, icon('speaker', 20), ` ${t('testVoice')}`)),
      h('label', {}, t('handsFree')),
      h('div', { class: 'chips tight' },
        h('button', { class: `chip ${handsFree() ? 'sel' : ''}`, onClick: () => { store.set('kp_handsfree', '1'); draw(); } }, 'ON'),
        h('button', { class: `chip ${!handsFree() ? 'sel' : ''}`, onClick: () => { store.set('kp_handsfree', '0'); draw(); } }, 'OFF')),
      h('div', { class: 'muted' }, t('handsFreeHelp')),
      h('label', {}, t('wake')),
      h('div', { class: 'chips tight' },
        h('button', { class: `chip ${wakeWordOn() ? 'sel' : ''}`, onClick: () => { store.set('kp_wake', '1'); draw(); } }, 'ON'),
        h('button', { class: `chip ${!wakeWordOn() ? 'sel' : ''}`, onClick: () => { store.set('kp_wake', '0'); draw(); } }, 'OFF')),
      h('div', { class: 'muted' }, t('wakeHelp')),
      h('label', {}, t('commands')),
      h('div', { class: 'engine cmds' }, ['"முருகன் 450 ரூபாய் கடன்"', '"முருகன் 200 கடன் அப்புறம் செல்வம் 100 கொடுத்தார்"', '"செல்வம் எவ்வளவு பாக்கி"', '"முருகன் கணக்கை திற"', '"பாண்டிக்கு நினைவூட்டு"', '"கடைசி பதிவை அழி"', '"திரும்ப சொல்லு"', '"நிறுத்து"'].map((x) => h('div', {}, x))),
      h('label', {}, t('voiceEngine')),
      h('div', { class: 'engine' },
        h('div', {}, icon('mic', 18), ' ', S.voiceCfg.stt === 'sarvam' ? 'Sarvam AI' : t('engBrowser')),
        h('div', {}, icon('speaker', 18), ' ', S.voiceCfg.tts === 'sarvam' ? t('engSarvam') : t('engGoogle'))),
      h('div', { class: 'row', style: 'margin-top:16px;flex-wrap:wrap' },
        h('button', { class: 'ghost', onClick: () => { closeModal(); onboarding(true); } }, icon('sparkle', 18), ' ', t('obTitle')[0]),
        h('button', { class: 'ghost', onClick: () => { closeModal(); logout(); } }, icon('logout', 18), ' ', t('logout'))));
  };
  draw();
  openModal(t('settings'), body, [h('button', { onClick: closeModal }, 'OK')]);
}

// ---------- views ----------
// Cards animate in only the first time they appear, not on every re-render (avoids flicker while listening)
const seen = new WeakSet(); let seenText = '';
function fresh(obj) { if (!obj || seen.has(obj)) return ''; seen.add(obj); return ' fresh'; }
function freshText(x) { if (!x || x === seenText) return ''; seenText = x; return ' fresh'; }
function brandMark(size = 40) {
  return h('div', { class: 'mark', style: `width:${size}px;height:${size}px;font-size:${Math.round(size * 0.5)}px` }, h('span', {}, 'க'), h('i', {}), h('i', {}), h('i', {}));
}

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
      onboarding();
    } catch (e) {
      err.textContent = { invalid_credentials: ta('badLogin'), too_many_attempts: ta('tooMany'), phone_exists: ta('phoneExists'),
        invalid_phone: ta('badPhone'), invalid_pin: ta('badPin'), name_required: ta('needName'), network: ta('netErr') }[e.code] || ta('generic');
    }
  };
  return h('div', { class: 'auth' },
    h('div', { class: 'auth-hero' },
      h('div', { class: 'top' }, h('span', {}), langBtn()),
      brandMark(72),
      h('h1', {}, t('app')), h('div', { class: 'tag' }, t('tagline')),
      h('div', { class: 'wave' }, Array.from({ length: 24 }, (_, i) => h('i', { style: `--i:${i}` })))),
    h('div', { class: 'card auth-card' },
      reg ? input('name', t('name'), { autocomplete: 'name' }) : null,
      reg ? input('shop', t('shop')) : null,
      input('phone', t('phone'), { type: 'tel', inputmode: 'numeric', autocomplete: 'tel', maxlength: '13', placeholder: '98765 43210' }),
      input('pin', t('pin'), { type: 'password', inputmode: 'numeric', maxlength: '6', placeholder: '••••', autocomplete: reg ? 'new-password' : 'current-password', onKeydown: (e) => { if (e.key === 'Enter') submit(); } }),
      err,
      h('button', { class: 'primary wide', onClick: submit }, reg ? t('register') : t('login')),
      h('button', { class: 'ghost wide', onClick: () => { S.authMode = reg ? 'login' : 'register'; render(); } }, reg ? t('haveAcc') : t('noAcc')),
    ),
    !reg ? h('div', { class: 'demo' }, t('demo')) : null,
  );
}

function langBtn() {
  return h('button', { class: 'pill lang', onClick: () => { S.lang = S.lang === 'ta' ? 'en' : 'ta'; store.set('kp_lang', S.lang); document.documentElement.lang = S.lang; render(); } }, S.lang === 'ta' ? 'EN' : 'த');
}

function greeting() {
  const hr = new Date().getHours();
  return hr < 12 ? t('greetM') : hr < 17 ? t('greetA') : t('greetE');
}

function header() {
  return h('header', { class: 'top' },
    h('div', { class: 'row' }, brandMark(42),
      h('div', {}, h('div', { class: 'brand' }, t('app')), h('div', { class: 'shop' }, S.user ? `${greeting()}, ${S.user.name}` : ''))),
    h('div', { class: 'row tight' }, h('button', { class: 'pill icon-only', 'aria-label': t('settings'), onClick: settingsModal }, icon('gear', 20)), langBtn()));
}

function tabs() {
  const tab = (v, label, ic) => h('button', { class: S.view === v || (v === 'customers' && S.view === 'customer') ? 'on' : '', onClick: () => { S.view = v; S.customerId = null; render(); } }, h('div', { class: 'ico' }, icon(ic, 22)), label);
  return h('nav', { class: 'tabs' }, tab('home', t('home'), 'home'), tab('customers', t('customers'), 'users'), tab('report', t('report'), 'chart'));
}

function custRow(c, onClick, max) {
  const bal = Math.max(c.balance, 0);
  return h('div', { class: 'cust', onClick, role: 'button', tabindex: '0' },
    avatar(c.name),
    h('div', { class: 'grow' }, h('div', { class: 'nm' }, c.name),
      max ? h('div', { class: 'minibar' }, h('i', { style: `width:${Math.max(6, Math.round((bal / max) * 100))}%` })) : (c.phone ? h('div', { class: 'muted' }, c.phone) : null)),
    h('div', { class: `bal ${c.balance > 0 ? 'owe' : 'paid'}` }, money(bal)));
}

function liveLabel() {
  if (S.thinking) return t('thinking');
  if (S.listening) return S.interim || (S.awaitYesNo ? ta('sayYesNo') : S.live ? t('liveOn') : t('listening'));
  return S.live ? t('liveOn') : t('tapToStart');
}
function voiceOrb() {
  const cls = ['mic', S.live ? 'live' : '', S.listening ? 'listening' : '', S.thinking ? 'thinking' : '', S.speaking && !S.listening ? 'speaking' : ''].join(' ');
  return h('div', { class: 'stage' },
    h('div', { class: 'orb-wrap' },
      h('span', { class: 'ring r1' }), h('span', { class: 'ring r2' }), h('span', { class: 'ring r3' }),
      h('button', { class: cls, id: 'micbtn', 'aria-label': t('speak'), onClick: onMic },
        h('span', { class: 'mic-ic' }, icon('mic', 46)),
        h('span', { class: 'bars' }, Array.from({ length: 5 }, (_, i) => h('i', { style: `--i:${i}` }))))),
    h('div', { class: 'live', id: 'live', 'aria-live': 'polite' }, liveLabel()),
    S.live ? h('div', { class: 'live-hint' }, h('span', { class: 'rec-dot' }), t('liveHint')) : null,
    S.heardFaint ? h('div', { class: 'faint' }, `“${S.heardFaint}” · ${t('ignoredLbl')}`) : null);
}

function homeView() {
  const s = S.summary || { pending: 0, today_credit: 0, today_paid: 0 };
  const typed = { v: '' };
  const go = () => { if (typed.v.trim()) handleText(typed.v.trim()); };
  const typeInput = h('input', { placeholder: t('typeHint'), 'aria-label': t('typeHint'), onInput: (e) => { typed.v = e.target.value; }, onKeydown: (e) => { if (e.key === 'Enter') go(); } });
  const owing = S.customers.filter((c) => c.balance > 0).sort((a, b) => b.balance - a.balance).slice(0, 5);
  const max = owing.length ? owing[0].balance : 0;
  const idle = !S.draft && !S.answer && !S.notice && !S.listening && !S.thinking;
  return h('div', { class: 'home' },
    header(),
    !S.online ? h('div', { class: 'offline' }, ta('offline')) : null,
    S.draft ? (S.draft.kind === 'phone' ? phoneCard() : S.draft.kind === 'multi' ? multiCard() : S.draft.kind === 'undo' ? undoCard() : confirmCard()) : null,
    h('section', { class: 'hero' },
      h('div', { class: 'hero-label' }, t('pending')),
      h('div', { class: 'hero-amt' }, money(s.pending)),
      h('div', { class: 'stats' },
        h('div', { class: 'stat up' }, h('span', {}, t('todayCredit')), h('b', {}, money(s.today_credit))),
        h('div', { class: 'stat down' }, h('span', {}, t('todayPaid')), h('b', {}, money(s.today_paid))))),
    S.draft ? null : voiceOrb(),
    S.heard ? h('div', { class: 'bubble you' }, h('div', { class: 'who-l' }, t('you')), S.heard) : null,
    S.notice ? h('div', { class: 'bubble app warn' }, S.notice) : null,
    S.answer ? answerCard() : null,
    (idle || S.notice) && !S.live ? h('div', { class: 'examples' }, h('div', { class: 'sec-label' }, t('examples')),
      h('div', { class: 'scroller' }, T[S.lang].ex.map((x) => h('button', { class: 'chip', onClick: () => handleText(x) }, `“${x}”`)))) : null,
    S.live ? null : h('div', { class: 'typebox' }, h('span', { class: 'tb-ic' }, icon('keyboard', 20)), typeInput, h('button', { class: 'primary', onClick: go, 'aria-label': t('send') }, t('send'))),
    owing.length ? h('section', { class: 'card' },
      h('div', { class: 'row between' }, h('h3', {}, t('owesYou')), h('button', { class: 'ghost', onClick: () => { S.view = 'customers'; render(); } }, t('seeAll'))),
      owing.map((c) => custRow(c, () => { S.view = 'customer'; S.customerId = c.id; render(); }, max))) : null,
    h('button', { class: 'soft wide', onClick: async () => { try { const r = await api('GET', '/api/summary/spoken'); S.heard = ''; S.answer = r.text; S.answerEn = ''; S.answerX = null; render(); speak(r.text); } catch (e) { toast(errText(e)); } } }, icon('speaker', 20), ` ${t('summaryBtn').replace(' 🔊', '')}`),
  );
}

function answerCard() {
  const x = S.answerX || {};
  const openCust = (id) => { S.view = 'customer'; S.customerId = id; S.answer = null; render(); };
  return h('div', { class: `bubble app${freshText(S.answer)}` },
    x.customer ? h('div', { class: 'row', style: 'margin-bottom:10px' }, avatar(x.customer.name, 38), h('div', { class: 'muted' }, x.fuzzy && x.heard ? `${t('heardAs')}: "${x.heard}" → ${x.customer.name}` : x.customer.name)) : null,
    h('div', { class: 'answer' }, S.answer),
    x.unknownCustomer && x.suggestions.length ? h('div', { class: 'chips tight' }, h('div', { class: 'muted' }, t('didYouMean')),
      x.suggestions.map((sg) => h('button', { class: 'chip', onClick: () => handleText(`${sg.name} எவ்வளவு பாக்கி`) }, sg.name))) : null,
    h('div', { class: 'row wrap', style: 'margin-top:10px' },
      h('button', { class: 'pill', onClick: () => speak(S.answer) }, icon('speaker', 18), ` ${t('replay').replace('🔊 ', '')}`),
      x.customer ? h('button', { class: 'pill', onClick: () => openCust(x.customer.id) }, `${t('open')} →`) : null,
      x.unknownCustomer ? h('button', { class: 'pill', onClick: () => addCustomerModal(x.heard) }, icon('plus', 18), ` ${t('addThis')}`) : null));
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

function yesNoStrip() {
  if (!S.awaitYesNo) return null;
  return h('div', { class: 'yn-strip' }, h('span', { class: 'dot' }), h('span', { id: 'live' }, S.interim || ta('sayYesNo')),
    h('button', { class: 'pill small', onClick: stopListening }, icon('x', 16)));
}

function cardActions() {
  return h('div', { class: 'actions' },
    h('button', { class: 'soft', onClick: () => { stopListening(); S.draft = null; S.heard = ''; S.awaitYesNo = false; render(); } }, t('no')),
    h('button', { class: 'primary', onClick: () => { stopListening(); confirmDraft(); } }, t('yes')));
}

function typeSeg(d, set) {
  return h('div', { class: 'seg' },
    h('button', { class: `credit ${d.type === 'credit' ? 'on' : ''}`, onClick: () => set({ type: 'credit' }) }, icon('plus', 18), ` ${t('credit')}`),
    h('button', { class: `payment ${d.type === 'payment' ? 'on' : ''}`, onClick: () => set({ type: 'payment' }) }, icon('cash', 18), ` ${t('payment')}`));
}

function multiCard() {
  const d = S.draft;
  return h('section', { class: `card confirm${fresh(d)}` },
    h('div', { class: 'confirm-head' }, h('span', { class: 'sec-label' }, `${d.entries.length} · ${t('sure')}`), S.heard ? h('span', { class: 'heard-small' }, `“${S.heard}”`) : null),
    d.entries.map((e) => h('div', { class: 'cust' }, avatar(e.name, 40), h('div', { class: 'grow' }, h('div', { class: 'nm' }, e.name),
      h('span', { class: `badge ${e.type === 'credit' ? 'new' : 'old'}` }, e.type === 'credit' ? t('credit') : t('payment'))),
      h('div', { class: `bal ${e.type === 'credit' ? 'owe' : 'paid'}` }, money(e.amount)))),
    yesNoStrip(), cardActions());
}
function undoCard() {
  const d = S.draft; const e = d.last;
  return h('section', { class: `card confirm undo${fresh(d)}` },
    h('div', { class: 'confirm-head' }, h('span', { class: 'sec-label' }, ta('undoQ'))),
    h('div', { class: 'cust' }, avatar(e.customer_name, 44), h('div', { class: 'grow' }, h('div', { class: 'nm' }, e.customer_name)),
      h('div', { class: `bal ${e.type === 'credit' ? 'owe' : 'paid'}` }, `${e.type === 'credit' ? '+' : '−'}${money(e.amount)}`)),
    yesNoStrip(), cardActions());
}

function confirmCard() {
  const d = S.draft;
  const set = (patch) => { Object.assign(S.draft, patch); render(); };
  return h('section', { class: `card confirm ${d.type}${fresh(d)}` },
    h('div', { class: 'confirm-head' }, h('span', { class: 'sec-label' }, t('sure')), S.heard ? h('span', { class: 'heard-small' }, `“${S.heard}”`) : null),
    h('div', { class: 'row who-row' }, avatar(d.name || '?', 50),
      h('div', { class: 'grow' },
        h('input', { class: 'who', value: d.name, 'aria-label': t('name'), onInput: (e) => { S.draft.name = e.target.value; } }),
        h('span', { class: `badge ${d.isNew ? 'new' : 'old'}` }, d.isNew ? t('newCust') : `✓ ${t('existing')}`))),
    suggestionBlock(),
    h('div', { class: 'amt-wrap' }, h('span', { class: 'rs' }, '₹'),
      h('input', { class: 'amt', type: 'number', inputmode: 'numeric', min: '1', value: d.amount, 'aria-label': t('amount'), onInput: (e) => { S.draft.amount = Number(e.target.value); } })),
    typeSeg(d, set),
    d.isNew ? h('div', {}, h('label', {}, t('phoneOpt')),
      voiceField({ kind: 'digits', value: d.phone || '', placeholder: '9XXXXXXXXX', inputmode: 'numeric', onValue: (v) => { S.draft.phone = v; } })) : null,
    yesNoStrip(),
    cardActions());
}

function phoneCard() {
  const d = S.draft;
  const set = (patch) => { Object.assign(S.draft, patch); render(); };
  return h('section', { class: `card confirm ${d.type}${fresh(d)}` },
    h('div', { class: 'confirm-head' }, h('span', { class: 'sec-label' }, d.isNew ? t('newCust') : t('sure')), S.heard ? h('span', { class: 'heard-small' }, `“${S.heard}”`) : null),
    h('div', { class: 'row who-row' }, avatar(d.name || '?', 50),
      h('div', { class: 'grow' },
        h('input', { class: 'who', value: d.name, placeholder: t('name'), 'aria-label': t('name'), onInput: (e) => { S.draft.name = e.target.value; } }),
        h('span', { class: `badge ${d.isNew ? 'new' : 'old'}` }, d.isNew ? t('newCust') : `✓ ${t('existing')}`))),
    suggestionBlock(),
    h('label', {}, t('phoneOpt')),
    voiceField({ kind: 'digits', value: d.phone || '', placeholder: '9XXXXXXXXX', inputmode: 'numeric', onValue: (v) => { S.draft.phone = v; } }),
    h('label', {}, t('amountOpt')),
    h('div', { class: 'amt-wrap' }, h('span', { class: 'rs' }, '₹'),
      h('input', { class: 'amt', type: 'number', inputmode: 'numeric', min: '0', value: d.amount, placeholder: '0', onInput: (e) => { S.draft.amount = e.target.value; } })),
    typeSeg(d, set),
    yesNoStrip(),
    cardActions());
}

function customersView() {
  const list = S.customers.filter((c) => c.name.toLowerCase().includes(S.search.toLowerCase()));
  const total = S.customers.reduce((a, c) => a + Math.max(c.balance, 0), 0);
  const search = h('input', { placeholder: t('search'), value: S.search, id: 'csearch', onInput: (e) => { S.search = e.target.value; const pos = e.target.selectionStart; render(); const el = document.getElementById('csearch'); if (el) { el.focus(); el.setSelectionRange(pos, pos); } } });
  return h('div', {},
    header(),
    h('div', { class: 'page-title' }, h('h2', {}, t('customers')), h('span', { class: 'count' }, `${S.customers.length} · ${money(total)}`)),
    h('div', { class: 'row' }, h('div', { class: 'grow searchbox' }, icon('search', 20), search), h('button', { class: 'primary', onClick: () => addCustomerModal() }, icon('plus', 20), ` ${t('addCust').replace('+ ', '')}`)),
    h('section', { class: 'card list' },
      list.length ? list.map((c) => custRow(c, () => { S.view = 'customer'; S.customerId = c.id; render(); })) : h('div', { class: 'empty' }, t('noCust'))));
}

let detail = null;
async function loadDetail() {
  try { detail = await api('GET', `/api/customers/${S.customerId}`); } catch { detail = null; S.view = 'customers'; }
  render();
}

function customerView() {
  if (!detail || detail.customer.id !== S.customerId) { loadDetail(); return h('div', { class: 'skeleton' }, h('div', {}), h('div', {}), h('div', {})); }
  const { customer: c, balance, entries } = detail;
  const remind = async () => {
    if (!c.phone) { phoneModal(c); return; }
    const msg = ta('remindMsg', tn(c.name), S.user.shop_name, balance);
    window.open(`https://wa.me/91${c.phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };
  const fmtDate = (e) => new Date(e.created_at.replace(' ', 'T') + 'Z').toLocaleString(S.lang === 'ta' ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  return h('div', {},
    h('header', { class: 'top' }, h('button', { class: 'pill', onClick: () => { S.view = 'customers'; S.customerId = null; detail = null; render(); } }, icon('back', 20), ` ${t('back').replace('← ', '')}`), langBtn()),
    h('section', { class: `profile ${balance > 0 ? 'owe' : 'clear'}` },
      avatar(c.name, 72),
      h('h2', {}, c.name),
      h('div', { class: 'ph' }, c.phone || '—'),
      h('div', { class: 'p-label' }, t('balance')),
      h('div', { class: 'p-amt' }, money(Math.max(balance, 0))),
      h('div', { class: 'row center' },
        h('button', { class: 'pill on-dark', onClick: () => phoneModal(c) }, icon('phone', 16), ` ${c.phone ? t('changePhone') : t('addPhone')}`),
        h('button', { class: 'pill on-dark', onClick: () => renameModal(c) }, icon('edit', 16), ` ${t('rename')}`))),
    h('div', { class: 'row two' },
      h('button', { class: 'danger', onClick: () => amountModal(c, 'credit') }, icon('plus', 20), ` ${t('addCredit')}`),
      h('button', { class: 'primary', onClick: () => amountModal(c, 'payment') }, icon('cash', 20), ` ${t('gotPayment')}`)),
    balance > 0 ? h('button', { class: 'wa wide', onClick: remind }, icon('chat', 20), ` ${t('remind')} · WhatsApp`) : null,
    h('section', { class: 'card' }, h('h3', {}, t('history')),
      entries.length ? h('div', { class: 'timeline' }, entries.map((e) => h('div', { class: `entry ${e.type}` },
        h('span', { class: 'tl-dot' }),
        h('div', { class: 'grow' }, h('b', { class: e.type === 'credit' ? 'owe' : 'paid' }, `${e.type === 'credit' ? '+' : '−'}${money(e.amount)}`),
          h('span', { class: 'etype' }, e.type === 'credit' ? t('credit') : t('payment')),
          h('div', { class: 'muted' }, fmtDate(e))),
        h('div', { class: 'eright' }, h('div', { class: 'muted' }, `${t('balance')} ${money(e.running)}`),
          h('button', { class: 'icon-btn', 'aria-label': t('del'), onClick: () => deleteEntryModal(e) }, icon('trash', 18)))))) : h('div', { class: 'empty' }, '—')));
}

function reportView() {
  const s = S.summary || { month_credit: 0, month_paid: 0, recovery_rate: null, top_pending: [] };
  const rate = s.recovery_rate == null ? 0 : Math.min(s.recovery_rate, 100);
  const dl = async () => {
    try {
      const res = await fetch('/api/export.csv', { headers: { Authorization: `Bearer ${S.token}` } });
      const url = URL.createObjectURL(await res.blob());
      const a = h('a', { href: url, download: 'kanakku-ledger.csv' }); document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    } catch (e) { toast(errText(e)); }
  };
  const max = s.top_pending.length ? s.top_pending[0].balance : 0;
  return h('div', {}, header(),
    h('div', { class: 'page-title' }, h('h2', {}, t('month'))),
    h('section', { class: 'card report' },
      h('div', { class: 'donut', style: `--p:${rate}` }, h('div', {}, h('b', {}, s.recovery_rate == null ? '—' : `${s.recovery_rate}%`), h('span', {}, t('recovery')))),
      h('div', { class: 'rstats' },
        h('div', { class: 'rstat' }, h('span', {}, t('given')), h('b', { class: 'owe' }, money(s.month_credit))),
        h('div', { class: 'rstat' }, h('span', {}, t('collected')), h('b', { class: 'paid' }, money(s.month_paid))))),
    h('section', { class: 'card' }, h('h3', {}, t('topPending')),
      s.top_pending.length ? s.top_pending.map((c) => custRow({ ...c, phone: null }, () => { S.view = 'customer'; S.customerId = c.id; render(); }, max)) : h('div', { class: 'empty' }, t('none'))),
    h('button', { class: 'soft wide', onClick: dl }, icon('download', 20), ` ${t('csv')}`));
}

// First-run guide (3 short steps, Tamil first)
function onboarding(force) {
  if (!force && store.get('kp_onboarded')) return;
  let i = 0;
  const icons = ['mic', 'speaker', 'check'];
  const draw = () => {
    const last = i === 2;
    openModal(t('obTitle')[i],
      h('div', { class: 'onb' },
        h('div', { class: 'onb-orb' }, icon(icons[i], 54)),
        h('p', {}, t('obText')[i]),
        h('div', { class: 'dots' }, [0, 1, 2].map((k) => h('i', { class: k === i ? 'on' : '' })))),
      [h('button', { class: 'soft', onClick: () => { store.set('kp_onboarded', '1'); closeModal(); } }, t('skip')),
        h('button', { class: 'primary', onClick: () => { if (last) { store.set('kp_onboarded', '1'); closeModal(); speak(ta('obText')[0]); } else { i++; draw(); } } }, last ? t('start') : t('next'))]);
  };
  draw();
}

function render() {
  if (!S.token) { $app.replaceChildren(authView()); return; }
  const view = S.view === 'home' ? homeView() : S.view === 'customers' ? customersView() : S.view === 'customer' ? customerView() : reportView();
  // NB: replaceChildren(null) would insert the text "null", so only pass real nodes
  const nodes = [view];
  if (S.view !== 'home') nodes.push(h('button', { class: `fab${S.live ? ' live' : ''}`, 'aria-label': t('speak'), onClick: onMic }, icon('mic', 30)));
  nodes.push(tabs());
  $app.replaceChildren(...nodes);
  updateVoiceUi();
}

// ---------- boot ----------
document.documentElement.lang = S.lang;
window.addEventListener('online', () => { S.online = true; render(); });
window.addEventListener('offline', () => { S.online = false; render(); });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
(async () => {
  if (S.token) {
    try { S.user = (await api('GET', '/api/me')).user; await refresh(); } catch { /* logout handled */ }
  }
  render();
})();
