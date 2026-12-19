# OET Practice

An installable practice app (PWA) for the Occupational English Test: Reading, Listening, Writing and Speaking. It's a plain HTML/CSS/JS app with no build step, and it deploys to Vercel as a static site.

## Features
- **Reading**: Part A (2 timed sets, 20 questions each), Part B (12 workplace texts), Part C (2 long texts)
- **Listening**: Part A note completion, Part B extracts, Part C interview and presentation. Audio uses the phone's text-to-speech, with speed control and an exam "play once" mode
- **Writing**: 6 case notes (Nursing, Medicine, Pharmacy, Physiotherapy, Dentistry), a 5 + 40 min exam timer, word count, autosaved drafts, model letters, a criteria checklist
- **Speaking**: 10 role plays, 3 + 5 min timers, a voice recorder, a patient voice for practising alone, a partner card, useful phrases
- **Every answer explains how to find it**, with the method named, plus Malayalam help
- **Tricks & memory aids** for every sub-test (English + മലയാളം)
- **Tough words**: 125 words with English and Malayalam meanings, pronunciation and flashcards
- Progress saved on the device. Works offline after the first visit. Can be installed on Android, iPhone and desktop

## Add more content
Edit the files in `/data` (`reading.js`, `listening.js`, `writing.js`, `speaking.js`, `tricks.js`, `vocab.js`). After changing files, bump `VERSION` in `sw.js` so installed apps update.

## Run locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000

All practice texts are original and are for language practice only. They are not clinical guidelines.
