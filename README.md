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

Run without Docker (Node 22.13+): `npm install && npm start`. Tests: `npm test` (43 automated tests: parser, name matching, questions, new customers, API).

## Try the voice flow (tap the mic and speak in Tamil)

| Say | What happens |
|---|---|
| "முருகன் 450 ரூபாய்க்கு சாமான் வாங்கி கடன் வச்சார்" | Draft: Murugan, ₹450, credit. App reads it back, you tap ஆமா ✔ |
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

Not built (planned, not in this prototype): offline sync, customer-confirm link, PDF passbook, LLM-based parsing, automatic WhatsApp sending, voice yes/no confirmation (confirmation is by tap).

## Architecture

- `src/server.js` Express API + static frontend. `src/db.js` SQLite (Node's built-in `node:sqlite`) stored in the `ledger-data` Docker volume, so data survives restarts.
- `src/parser.js` rule-based Tamil/Tamil-English parser (no external AI service).
- `public/` vanilla JS single-page app, mobile-first.
- Voice input: browser Web Speech API (`ta-IN`). Voice output: browser speech synthesis.

## Configuration (all optional)

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | 3000 | Host port |
| `SESSION_SECRET` | change-me-in-production | Signs login tokens. **Set this in any real deployment.** |
| `SEED_DEMO` | true | Seeds the demo shop when the database is empty. Set `false` to disable. |

No API keys are needed.

## Limits (honest)

- Tamil speech recognition uses Chrome's Web Speech API, which sends audio to the browser vendor's service, so it needs internet and works best in Chrome. Accuracy varies with accent and noise; that is why every entry is read back and confirmed before saving.
- Replies are always Tamil (text and voice), even if the screen labels are switched to English; names the microphone wrote in English letters are shown and spoken in Tamil script (`public/translit.js`). Voice order: the voice you picked in ⚙ Settings, otherwise a natural Tamil voice generated by the app's own server (`/api/tts`, which calls the unofficial Google Translate speech endpoint, so it needs internet and could stop working without notice), otherwise any Tamil voice installed on the device (Windows: Settings → Time & language → Speech → Add voices → Tamil). An English voice is never used for Tamil text; if none of these is available the reply is shown on screen with a hint.
- Name matching is a best effort: very short names with the same consonants can still need a tap on the suggestion chips, and a spelling that sounds very different from the stored name will be offered as a new customer. Use "✏ பெயர் மாற்று" on a customer to fix a name. There is no duplicate-merge feature yet.
- The rule-based parser covers common spoken patterns and number words, not every phrasing. Unrecognised sentences get a "try again" message instead of a wrong entry.
- Prototype security: PINs are 4-6 digits, there is no SMS OTP, and data is in a single SQLite file.
- Amounts are whole rupees.
