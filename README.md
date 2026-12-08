# கணக்கு பேசும் · Kanakku Pesum

**A Tamil voice-first credit ledger (kadan / baaki khata) for small shops.**
The shopkeeper speaks in Tamil, the app understands it, reads it back, and saves it to their account.

Built for the Wispr x Scaler "Build for Bharat" hackathon, Round 2.

## Run it

Requires Docker with Compose. No keys, no extra steps.

```bash
docker compose up --build
```

Open http://localhost:3000 in **Google Chrome** (voice needs Chrome or another browser with the Web Speech API; see Limits).

**Demo login:** mobile `9999999999`, PIN `1234` (seeded with 5 sample customers).
Or tap "Create account" to register your own shop.

Run without Docker (Node 22.13+): `npm install && npm start`. Tests: `npm test` (50 automated tests: parser, name matching, dialects, voice commands, questions, new customers, voice, API).

## Shop mode: tap once, then voice only

Tap the big mic **once** when you open the shop. From then on the app keeps listening, and you never need to touch the screen:
say an entry, it reads it back, you say "ஆமா" and it is saved (with the new balance spoken back). Say "நிறுத்து" to stop listening.
(Browsers need one tap to allow the microphone and sound; after that everything is by voice.)

| Say | What happens |
|---|---|
| "முருகன் 200 கடன் அப்புறம் செல்வம் 100 கொடுத்தார்" | Several entries in one breath, confirmed together with one "ஆமா" |
| "கடைசி பதிவை அழி" / "தப்பா போட்டுட்டேன் அழிச்சிடு" | Reads back the last entry and deletes it after "ஆமா" |
| "முருகன் கணக்கை திற" / "வாடிக்கையாளர் பட்டியல் காட்டு" / "அறிக்கை காட்டு" / "முகப்புக்கு போ" | Voice navigation |
| "பாண்டிக்கு நினைவூட்டு" | Opens the WhatsApp reminder (WhatsApp itself still needs one tap on Send) |
| "திரும்ப சொல்லு" / "என்ன சொல்லலாம்" / "நிறுத்து" | Repeat, help, stop listening |

**Dialects:** besides standard Tamil, the parser knows regional words for credit, payment and "how much", e.g. Chennai "கணக்குல வச்சுக்கோ", "துட்டு குடுத்துட்டாரு"; Madurai "எம்புட்டு", "கட்டிப்புட்டாரு"; Tirunelveli "எழுதிக்கோ அண்ணாச்சி", "அடைச்சிட்டாங்க"; Kongu "குடுத்துபோட்டாருங்க", "தரோணும்"; Kanyakumari / Palakkad "எத்ற", "எத்ர", "தந்நு", "கடம்". Honorifics (அண்ணே, அக்கா, அம்மிணி…) are never mistaken for names. A 54-sentence dialect test runs with `npm test`.

**Background talk:** in shop mode, sentences that are not clearly ledger commands ("ரெண்டு வடை குடுங்க", "சில்லறை இருக்கா") are ignored quietly, and nothing is saved without a spoken "ஆமா" (silence = not saved). For a crowded shop, turn on the wake word in ⚙ Settings: then only sentences starting with "கணக்கு…" are used.

## Try the voice flow

| Say | What happens |
|---|---|
| "முருகன் 450 ரூபாய்க்கு சாமான் வாங்கி கடன் வச்சார்" | Draft: Murugan, ₹450, credit. The app reads it back in Tamil and **listens for your answer**: say "ஆமா" / "சரி" to save, "இல்லை" / "வேண்டாம்" to cancel, or "இல்ல, முந்நூறு" to correct the amount. No tap needed (buttons still work) |
| "முருகன் நானூத்தம்பது ரூபாய் கடன்" | Spoken number words are understood (₹450) |
| "முருகன் 200 ரூபாய் கொடுத்தார்" | Payment received, balance reduces |
| "Kumar ku 150 credit" | Mixed Tamil-English works |
| "மாணிக்கன்", "manikkam", "namikkan" (same person, said or heard differently) | Matched to the existing customer **மாணிக்கம்** by sound, not saved as a new customer. The card shows "Heard: ... → name", a one-tap "No, this is a new person", and "Is it one of these?" chips for close names |
| "கமலா நம்பர் 9 8 7 6 5 4 3 2 1 1" | Saves a mobile number for that customer (confirm first) |
| "abrar pudiya customer mobile number 9876543210" (also "cell number", "அப்ரார் புதிய வாடிக்கையாளர் மொபைல் நம்பர் …") | Opens a new-customer card with name and number filled in. You can also add an amount in the same sentence ("… 500 rupees credit"), or leave it out and just save the customer |
| "manikkam yevalo paki" / "மாணிக்கம் எவ்ளோ பாக்கி" | Answers in Tamil for that customer, whether the recognizer writes Tamil or English letters. If the name is not in your ledger, the app says so in Tamil and offers similar names or "+ புதியவராக சேர்" |
| "pandi yevalo paki" / "பாண்டி எம்புட்டு பாக்கி" | Replies in Tamil, e.g. "செல்வம் 500 ரூபாய் தர வேண்டும்." (spoken in a Tamil voice) |
| "யாருக்கு பாக்கி அதிகம்" / "முருகன் எவ்வளவு தரணும்" / "மொத்த பாக்கி எவ்வளவு" | Answered on screen and aloud in Tamil |

Mobile numbers can also be spoken digit by digit (digits, Tamil number words like "ஒன்பது எட்டு ஏழு…", or Tamil numerals) into any mic button next to a phone field: new customer card, "+ புதியவர்", or a customer's "📞 எண் சேர்".

A text box under the mic accepts the same sentences, so the app works without a microphone.
Every entry shows a confirm card (name, amount and type are editable) and a 6-second **Undo** after saving.

## What is built (and what is not)

Built and tested:
- Register / login with mobile number + PIN (PIN hashed with scrypt, signed 30-day token, login rate limit)
- Per-shop data isolation (each shop sees only its own customers and entries)
- Tamil voice entry (credit and payment), spoken-number parsing, inflected names, new customers created by voice
- **Sound-alike customer matching:** names are reduced to a consonant "sound key" in Tamil or English script (manikkan = manikkam = namikkan = மாணிக்கம்), the app uses all of the microphone's alternative guesses, whole-word matching so "Mani" never matches inside "Manikkan", and short ambiguous keys (Mani vs Mohan) are never auto-merged
- **Voice phone numbers and amounts** into mic buttons on forms; a customer page with big "Add credit" and "Got payment" buttons (say only the amount)
- Friendlier UI: avatars, one-tap example sentences, confirm card with existing/new badge, in-app dialogs (no browser pop-ups), floating mic on every screen
- Voice questions: total pending, who owes most, who owes, one customer's balance, today's summary
- Customer list with search, per-customer history with running balance, delete entry
- WhatsApp reminder (opens a pre-filled Tamil message to the customer's number via wa.me; you press send)
- Monthly report (credit given, collected, recovery rate, top pending) and CSV export
- Tamil / English UI toggle

- **Hands-free confirmation:** after the read-back the app listens for ஆமா / இல்லை (Tamil, Tanglish or English) or a corrected amount; can be switched off in ⚙ Settings
- **Numbers spoken as Tamil words** in every reply ("₹2,550" is said as "இரண்டாயிரத்து ஐநூற்றி ஐம்பது ரூபாய்"), and the parser understands the same words back (tested for every number up to 3 lakh)
- **Live words while you speak**, an animated voice orb (listening / thinking / speaking), conversation-style replies, first-run Tamil guide
- **Optional Sarvam AI voice** (`SARVAM_API_KEY`): natural Indian Tamil voice for replies and Sarvam speech-to-text for recognition; without a key the free defaults are used
- **Installable app (PWA):** add to home screen; the app screen opens even without signal (voice and data need internet)

Not built (planned): telling the shopkeeper's voice apart from customers' voices (speaker recognition), offline entry queue and sync, customer-confirm link, PDF passbook, LLM-based parsing, automatic WhatsApp sending.

## Architecture

- `src/server.js` Express API + static frontend. `src/db.js` SQLite (Node's built-in `node:sqlite`) stored in the `ledger-data` Docker volume, so data survives restarts.
- `src/parser.js` rule-based Tamil/Tamil-English parser (no external AI service).
- `public/` vanilla JS single-page app, mobile-first.
- Voice input: browser Web Speech API (`ta-IN`, live interim words, 5 alternatives), or Sarvam AI speech-to-text through `/api/stt` when a key is set.
- Voice output: `/api/tts` (Sarvam AI Bulbul if a key is set, else the online Tamil voice), then any installed Tamil voice. Never an English voice.

## Configuration (all optional)

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | 3000 | Host port |
| `SESSION_SECRET` | random, saved in the volume | Signs login tokens. |
| `SEED_DEMO` | true | Seeds the demo shop when the database is empty. Set `false` to disable. |
| `SARVAM_API_KEY` | (empty) | Optional. Enables Sarvam AI's Tamil voice and speech recognition. |
| `SARVAM_TTS_SPEAKER`, `SARVAM_TTS_MODEL`, `SARVAM_STT_MODEL` | (empty) | Optional Sarvam voice/model names; empty uses Sarvam's defaults. |

No API keys are needed: `docker compose up` works as is. If `SESSION_SECRET` is not set, the app generates a random one and keeps it in the data volume.

## Limits (honest)

- The Sarvam AI integration follows Sarvam's published API but was not tested against the live service while building (no key available); without a key nothing changes.
- Tamil speech recognition uses Chrome's Web Speech API (unless a Sarvam key is set), which sends audio to the browser vendor's service, so it needs internet and works best in Chrome. Accuracy varies with accent and noise; that is why every entry is read back and confirmed before saving.
- Replies are always Tamil (text and voice), even if the screen labels are switched to English; names the microphone wrote in English letters are shown and spoken in Tamil script (`public/translit.js`). Voice order: the voice you picked in ⚙ Settings, otherwise a natural Tamil voice generated by the app's own server (`/api/tts`: Sarvam AI when `SARVAM_API_KEY` is set; otherwise the unofficial Google Translate speech endpoint, which needs internet and could stop working without notice), otherwise any Tamil voice installed on the device (Windows: Settings → Time & language → Speech → Add voices → Tamil). An English voice is never used for Tamil text; if none of these is available the reply is shown on screen with a hint.
- Dialect support is vocabulary-level and was written and tested by us with typed sentences, not recordings of real speakers. How well each accent is *heard* depends on the speech recognizer (Chrome or Sarvam). Background noise and other voices are handled by Chrome's own processing plus the ledger-only filter and the spoken "ஆமா" check; the app cannot yet recognise who is speaking. A collar mic or Bluetooth earpiece helps a lot in a noisy shop.
- Name matching is a best effort: very short names with the same consonants can still need a tap on the suggestion chips, and a spelling that sounds very different from the stored name will be offered as a new customer. Use "✏ பெயர் மாற்று" on a customer to fix a name. There is no duplicate-merge feature yet.
- The rule-based parser covers common spoken patterns and number words, not every phrasing. Unrecognised sentences get a "try again" message instead of a wrong entry.
- Prototype security: PINs are 4-6 digits, there is no SMS OTP, and data is in a single SQLite file.
- Amounts are whole rupees.
