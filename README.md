# OET Practice

An installable practice app (PWA) for the Occupational English Test: Reading, Listening, Writing and Speaking. It's a plain HTML/CSS/JS app with no build step, and it deploys to Vercel as a static site.

## Features
- **Mock exams**: 50 full exams in real test order plus a quick mix. Questions are random, least-used first. Progress bars for every exam and section
- **Reading**: Part A (20 timed sets, 20 questions each), Part B (120 workplace texts in 20 exam-style sets), Part C (20 long articles)
- **Listening**: Part A (20 consultations), Part B (120 extracts in 20 sets), Part C (20 interviews/presentations). Natural-voice recorded audio (British and American accents, with real-speech hesitations and self-corrections), speed 0.75–1.25×, a seek bar, an exam "play once" mode and tap-to-replay transcripts
- Answer options are shuffled into a fixed order, so the correct answer isn't always in the same position
- **Writing**: 6 case notes (Nursing, Medicine, Pharmacy, Physiotherapy, Dentistry), a 5 + 40 min exam timer, word count, autosaved drafts, model letters, a criteria checklist
- **Speaking**: 10 role plays, 3 + 5 min timers, a voice recorder, a patient voice for practising alone, a partner card, useful phrases
- **Every answer explains how to find it**, with the method named, plus Malayalam help
- **Tricks & memory aids** for every sub-test (English + മലയാളം)
- **Tough words**: 125 words with English and Malayalam meanings, pronunciation and flashcards
- Progress saved on the device. Works offline after the first visit. Can be installed on Android, iPhone and desktop

## Add more content
Edit the files in `/data` (`reading.js`, `listening.js`, `writing.js`, `speaking.js`, `tricks.js`, `vocab.js`). After changing files, bump `VERSION` in `sw.js` so installed apps update.

## Sample conversations
`data/samples.js` holds the professional's lines for each role play (one opening and six replies), with a skill code. The patient lines come from the role-play card.

## Audio
The MP3s in `/audio` were generated with the open-source Kokoro TTS model. `data/audio.js` lists each file and its line timings. If a script has no MP3, the app falls back to the browser's built-in voice.

## Run locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000

All practice texts are original and are for language practice only. They are not clinical guidelines.
