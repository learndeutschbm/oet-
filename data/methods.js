// Answer-finding methods. Every question in the app points to one of these,
// so learners see HOW the answer is found, not just WHAT it is.
window.OET = window.OET || {};
OET.methods = {
  skim: { name: "Skim for text purpose", desc: "Read only titles, headings and the first line of each text. Decide what each text is FOR (dosage table, leaflet, flowchart, policy). Matching questions are answered by text purpose, not by detail." },
  scanNum: { name: "Scan for numbers & units", desc: "The question asks for a dose, time, level or frequency. Move your eyes quickly looking only for digits and units (mg, mmol/L, hours, %). Then read the words around the number to confirm it matches the question." },
  keyword: { name: "Keyword + synonym hunt", desc: "Pick the most unusual word in the question (a drug name, a test, a group of patients). Scan for it or a synonym. The answer is usually in the same sentence or the next one." },
  exact: { name: "Copy exactly from the text", desc: "Part A short answers and gap fills must use words from the text. Copy spelling exactly, keep units, and don't add extra words. A misspelt word is marked wrong." },
  paraphrase: { name: "Match meaning, not words", desc: "OET rarely repeats the text's words in the correct option. The right answer says the same thing in different words. Options that copy words from the text are often traps." },
  eliminate: { name: "Eliminate the traps", desc: "Cross out options that are (1) contradicted by the text, (2) true but not what the question asks, or (3) too extreme (always, never, all). The option left is the answer." },
  purpose: { name: "Find the main purpose", desc: "Ask: why was this written, and what must the reader DO? The answer covers the whole text, not one detail. Look at the first and last sentences and any instruction verbs (must, should, ensure)." },
  opinion: { name: "Locate the writer's view", desc: "Opinion questions are answered by evaluative words: however, arguably, unfortunately, the real problem, remains unclear, welcome. Find these signals and read what follows." },
  reference: { name: "Track the reference", desc: "For 'what does it/this/they refer to', read the sentence BEFORE the word. The reference is usually the nearest noun or idea that makes sense when you substitute it." },
  vocab: { name: "Meaning from context", desc: "Don't rely on the dictionary meaning. Read the whole sentence and replace the word with each option. The option that keeps the sentence logical is correct." },
  predict: { name: "Predict the gap", desc: "In the reading time before audio, decide what kind of word fits each gap: number, body part, drug, symptom, time. Then you only listen for that type of word." },
  signpost: { name: "Listen for signposts & corrections", desc: "Speakers often correct themselves: 'actually', 'no, sorry', 'but what really worries me'. The answer is the corrected or emphasised information, not what was said first." },
  distractor: { name: "Ignore the first mention", desc: "Audio mentions several options on purpose. The answer is the one the speaker confirms, decides on or stresses, not the first one you hear." }
};
// Malayalam explanation of each method
OET.methodsML = {
  skim: "Titles, headings, ആദ്യ വരി മാത്രം വായിക്കുക. ഓരോ text എന്തിനുള്ളതാണ് (table, leaflet, policy) എന്ന് മനസ്സിലാക്കുക. Matching ചോദ്യങ്ങൾക്ക് text-ന്റെ ഉദ്ദേശ്യം നോക്കിയാൽ മതി.",
  scanNum: "ചോദ്യം ഡോസ്, സമയം, level ചോദിക്കുന്നു. അക്കങ്ങളും units-ഉം (mg, hours, %) മാത്രം നോക്കി കണ്ണോടിക്കുക. പിന്നെ ചുറ്റുമുള്ള വാക്കുകൾ വായിച്ച് ഉറപ്പാക്കുക.",
  keyword: "ചോദ്യത്തിലെ പ്രത്യേക വാക്ക് (മരുന്നിന്റെ പേര്, test) തിരഞ്ഞെടുക്കുക. ആ വാക്കോ അതിന്റെ synonym-ഓ text-ൽ കണ്ടെത്തുക. ഉത്തരം അതേ വാക്യത്തിലോ അടുത്ത വാക്യത്തിലോ ആയിരിക്കും.",
  exact: "Text-ലെ വാക്കുകൾ അതേപടി copy ചെയ്യുക. Spelling, units ശരിയായിരിക്കണം. അധിക വാക്കുകൾ ചേർക്കരുത്.",
  paraphrase: "ശരിയായ ഉത്തരം text-ലെ അതേ ആശയം വേറെ വാക്കുകളിൽ പറയും. Text-ലെ അതേ വാക്കുകൾ ഉള്ള option പലപ്പോഴും trap ആണ്.",
  eliminate: "Text-ന് എതിരായത്, ശരിയാണെങ്കിലും ചോദ്യത്തിന് ഉത്തരമല്ലാത്തത്, always/never പോലുള്ള കടുത്ത വാക്കുകൾ ഉള്ളത് — ഇവ വെട്ടിക്കളയുക. ബാക്കിയുള്ളതാണ് ഉത്തരം.",
  purpose: "ഇത് എന്തിനാണ് എഴുതിയത്, വായനക്കാരൻ എന്ത് ചെയ്യണം? ആദ്യത്തെയും അവസാനത്തെയും വാക്യം നോക്കുക. പ്രധാന ആശയമാണ് ഉത്തരം, ചെറിയ detail അല്ല.",
  opinion: "however, arguably, unfortunately, the real problem പോലുള്ള വാക്കുകൾ കണ്ടെത്തുക. അതിനു ശേഷം വരുന്നതാണ് writer-ന്റെ / speaker-ന്റെ അഭിപ്രായം.",
  reference: "'it/this/they' ഉള്ള വാക്യത്തിന് മുമ്പുള്ള വാക്യം വായിക്കുക. അടുത്തുള്ള noun അല്ലെങ്കിൽ ആശയം ആയിരിക്കും ഉത്തരം.",
  vocab: "Dictionary അർത്ഥം നോക്കേണ്ട. ഓരോ option-ഉം ആ വാക്കിന്റെ സ്ഥാനത്ത് വെച്ച് വാക്യം വായിക്കുക. അർത്ഥം ശരിയാകുന്നതാണ് ഉത്തരം.",
  predict: "Audio-ക്ക് മുമ്പ് ഓരോ gap-ലും ഏത് തരം വാക്ക് വരും (number, ശരീരഭാഗം, മരുന്ന്, സമയം) എന്ന് ഊഹിക്കുക.",
  signpost: "'actually', 'but', 'sorry, I mean', 'what really worries me' — തിരുത്തലിനോ ഊന്നലിനോ ശേഷം പറയുന്നതാണ് ഉത്തരം.",
  distractor: "Audio-യിൽ പല options മനഃപൂർവം പറയും. Speaker ഉറപ്പിക്കുന്നതോ തീരുമാനിക്കുന്നതോ ആണ് ഉത്തരം, ആദ്യം കേൾക്കുന്നതല്ല."
};
