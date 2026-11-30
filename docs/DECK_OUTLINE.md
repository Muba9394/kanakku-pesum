# Idea deck outline: Kanakku Pesum (10 slides)

Rule: every "Built" claim below exists in the code. Everything else is labelled "Plan".

1. **Title.** Kanakku Pesum: the ledger that listens. Tamil voice-first credit ledger for small shops. Team name, member names.
2. **Problem.** Small shopkeepers (tea stalls, provision and vegetable kadais) give goods on credit and track it in notebooks between customers. Entries get lost, amounts are disputed, asking for money is awkward. Existing ledger apps (Khatabook, OkCredit) rely on typing and tapping. Persona: Selvi, 52, tea kadai, studied to 8th standard, speaks Tamil.
3. **Why voice, why Tamil.** Busy hands, low typing comfort, Tamil-first speech. Most voice-ledger tools found in market research start with Hindi; Tamil voice entry for ledger transactions looks thin (Kadai Book's Tamil voice is for price-list search).
4. **Solution (Built).** Speak a sentence, the app extracts customer, amount, type, reads it back in Tamil, saves on confirm, 6-second undo. Voice questions answered aloud. WhatsApp reminder. Monthly report + CSV. Sound-alike name matching so the same customer is not duplicated when speech recognition varies (manikkan / manikkam / namikkan). Voice phone numbers.
5. **Live product (Built).** 3-4 screenshots: home with mic, confirm card, customer history, report. Demo login in README.
6. **How it works.** Browser speech recognition (ta-IN) -> rule-based Tamil parser (number words, inflected names, mixed Tamil-English) -> confirm -> SQLite per-shop data behind login. Diagram. Include test count (29 automated tests: parser, name matching, API).
7. **Market.** India has roughly 12-20 million kirana shops (estimates vary; CB Insights) and credit to regulars is a core part of how they trade. Beachhead: Tamil Nadu small shops (no verified state count; say so). Pilot first, then expand to Telugu, Kannada, Malayalam, Hindi by swapping the language pack.
8. **Dependencies and risks.** Chrome Web Speech API (free, needs internet, accuracy varies by accent/noise), device Tamil TTS voice, WhatsApp wa.me links (user presses send), no paid API in the prototype. Risk and mitigation: misheard entries -> read-back, editable confirm card, undo. Plan: swap in a dedicated Indic speech provider (e.g. Sarvam, Bhashini, or Whisper-class models) behind the same parser interface for higher accuracy.
9. **Go-to-market (Plan).** Pilot 30 shops in one town via personal introductions and local wholesalers. Measure: entry time under 10 s, 85%+ first-try voice accuracy, 60%+ shops still active at week 4, recovery rate improvement. Then wholesaler/distributor partnerships and word of mouth between neighbouring shops. Revenue ideas (Plan): free core ledger; paid reminders/passbook; lending partner referrals using the shop's repayment record.
10. **Roadmap and ask.** Next: offline sync, customer-confirm link, PDF passbook, voice yes/no confirm, SMS OTP login, dedicated Indic ASR. Ask: pilot access, mentors in speech tech and retail distribution.

Do not claim: offline mode, customer-confirm link, PDF passbook, auto-sent WhatsApp messages, user numbers or revenue. None exist yet.
