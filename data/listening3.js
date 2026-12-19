// Extra Listening Part A consultations 7–13 (natural speech with hesitations).
window.OET = window.OET || {};
// Compact notes: [heading, [[pre, post, answers, method, why], ...]]
OET.NT = OET.NT || (blocks => blocks.map(([h, items]) => ({ h, items: items.map(([pre, post, a, m, why]) => ({ pre, post, a: [].concat(a), m, why })) })));
OET.listening.partA.push(
  { id: "la7", title: "Consultation: urinary symptoms", speakers: { Doctor: "f", Patient: "f" },
    intro: "You hear a GP talking to a patient, Mrs Irene Walsh, aged 74. Complete the notes.",
    script: [
      ["Doctor", "Hello Mrs Walsh, what can I do for you today?"],
      ["Patient", "It's my waterworks, I'm afraid. I keep needing to go, every hour or so, and it burns when I pass water. It started on, um, Tuesday. So four days now."],
      ["Doctor", "Any blood in the urine?"],
      ["Patient", "Not that I've seen. But it's very dark, and it smells strong."],
      ["Doctor", "Any pain in your back or sides? Fever?"],
      ["Patient", "No back pain. I felt a bit shivery last night, but my daughter took my temperature and it was normal."],
      ["Doctor", "Have you had anything like this before?"],
      ["Patient", "Twice last year. The last time was in, er, November, I think. I had antibiotics, nitro... nitrofurantoin, that's it."],
      ["Doctor", "And are you drinking plenty?"],
      ["Patient", "Well, not really. I cut down on drinks because I didn't want to keep running to the toilet. Maybe three cups of tea a day."],
      ["Doctor", "That's quite common, but it can actually make things worse. Any other medical problems?"],
      ["Patient", "Just my blood pressure, and I'm allergic to trimethoprim. It gave me a terrible rash."],
      ["Doctor", "OK, that's important. Your urine dip shows signs of infection. I'll send a sample to the lab, and start you on nitrofurantoin for three days. Try to drink six to eight glasses of fluid a day. If you get pain in your back or a high temperature, call us straight away."]],
    notes: OET.NT([
      ["Presenting complaint", [
        ["Frequency: approx. every", "", ["hour", "1 hour", "hour or so", "one hour"], "predict", "'every hour or so'."],
        ["Dysuria for", "", ["4 days", "four days"], "predict", "'It started on Tuesday. So four days now.'"],
        ["Urine: dark and", "", ["strong-smelling", "strong smelling", "smells strong", "smelly", "offensive"], "paraphrase", "'it smells strong'."],
        ["Felt shivery but temperature", "", ["normal"], "signpost", "'I felt a bit shivery… but… it was normal'."]]],
      ["History", [
        ["Previous UTIs:", "last year", ["2", "two", "twice"], "keyword", "'Twice last year.'"],
        ["Most recent episode:", "", ["november"], "keyword", "'The last time was in, er, November'."],
        ["Treated with", "", ["nitrofurantoin"], "signpost", "She struggles with the word, then confirms 'nitrofurantoin, that's it'."]]],
      ["Fluids & PMH", [
        ["Reduced fluids – approx.", "cups of tea/day", ["3", "three"], "predict", "'Maybe three cups of tea a day.'"],
        ["PMH:", "", ["hypertension", "high blood pressure", "blood pressure"], "paraphrase", "'Just my blood pressure'."],
        ["Allergy: trimethoprim (", ")", ["rash"], "keyword", "'It gave me a terrible rash.'"]]],
      ["Plan", [
        ["Nitrofurantoin for", "", ["3 days", "three days"], "predict", "'nitrofurantoin for three days'."],
        ["Advised", "glasses of fluid daily", ["6-8", "6 to 8", "six to eight", "6–8"], "predict", "'six to eight glasses of fluid a day'."]]]]) },

  { id: "la8", title: "Consultation: blood pressure review", speakers: { Nurse: "f", Patient: "m" },
    intro: "You hear a practice nurse reviewing a patient, Mr Kevin Ward, who has high blood pressure. Complete the notes.",
    script: [
      ["Nurse", "Morning, Mr Ward. You've been on amlodipine for two months now. How are you getting on with it?"],
      ["Patient", "Not too bad. My ankles are a bit puffy by the evening, though. Is that the tablets?"],
      ["Nurse", "It can be, yes, it's a common side effect. Have you been checking your blood pressure at home?"],
      ["Patient", "I have. Most mornings. It's usually around, um, one forty-five over ninety. Sometimes a bit higher."],
      ["Nurse", "Today it's one forty-two over eighty-eight, so similar. Still higher than we want. How about the lifestyle side?"],
      ["Patient", "I've cut out salt on my food, completely. My wife's been brilliant. But exercise, well... I've got a desk job, I'm sitting nine hours a day."],
      ["Nurse", "Could you manage a walk at lunchtime?"],
      ["Patient", "I suppose so. Twenty minutes, maybe."],
      ["Nurse", "That would really help. What about alcohol?"],
      ["Patient", "Weekends mainly. Probably, er, eight pints over the weekend. I know, I know."],
      ["Nurse", "That's more than the recommended limit. And you've stopped smoking, haven't you?"],
      ["Patient", "Yes, eighteen months now. Haven't touched one."],
      ["Nurse", "That's fantastic. I'll ask the doctor about the ankle swelling – we might change you to a different tablet, ramipril perhaps. We'll do a kidney blood test first, and I'll see you again in four weeks."]],
    notes: OET.NT([
      ["Medication", [
        ["Amlodipine for", "", ["2 months", "two months"], "predict", "'on amlodipine for two months'."],
        ["Side effect: swollen", "(evenings)", ["ankles"], "keyword", "'My ankles are a bit puffy'."]]],
      ["Blood pressure", [
        ["Home readings approx.", "", ["145/90", "145 over 90", "around 145/90"], "predict", "'around one forty-five over ninety'."],
        ["Clinic reading today:", "", ["142/88", "142 over 88"], "distractor", "Home 145/90 is the first number; today's clinic reading is 142/88."]]],
      ["Lifestyle", [
        ["Has stopped adding", "to food", ["salt"], "keyword", "'I've cut out salt on my food'."],
        ["Sedentary – sits", "hours/day", ["9", "nine"], "predict", "'sitting nine hours a day'."],
        ["Agreed to", "walk at lunchtime", ["20-minute", "20 minute", "twenty-minute", "20 min"], "predict", "'Twenty minutes, maybe.'"],
        ["Alcohol: approx.", "pints at weekends", ["8", "eight"], "predict", "'eight pints over the weekend'."],
        ["Ex-smoker:", "", ["18 months", "eighteen months", "quit 18 months ago"], "keyword", "'eighteen months now'."]]],
      ["Plan", [
        ["Discuss switch to", "with GP", ["ramipril"], "exact", "'ramipril perhaps'."],
        ["Blood test:", "function", ["kidney", "renal"], "keyword", "'We'll do a kidney blood test first'."],
        ["Review in", "", ["4 weeks", "four weeks"], "predict", "'see you again in four weeks'."]]]]) },

  { id: "la9", title: "Consultation: child with eczema", speakers: { Doctor: "m", Father: "m" },
    intro: "You hear a GP talking to the father of an 18-month-old girl, Amira, about her eczema. Complete the notes.",
    script: [
      ["Doctor", "So, how's Amira's skin been?"],
      ["Father", "Worse, really. It started on her cheeks, but now it's mainly the backs of her knees and her elbows. And she scratches all night, so none of us are sleeping."],
      ["Doctor", "What are you using on it at the moment?"],
      ["Father", "The emollient cream you gave us. We put it on, um, twice a day? Morning and after her bath."],
      ["Doctor", "And how much are you using? A tube a week, or less?"],
      ["Father", "Oh, much less. Maybe one tube a month."],
      ["Doctor", "That's actually quite a lot less than she needs. With eczema like this, you'd want to use it three or four times a day, and quite thickly. How often does she have a bath?"],
      ["Father", "Every evening. With bubble bath, she loves the bubbles."],
      ["Doctor", "The bubble bath might be drying her skin. I'd swap it for the emollient as a soap substitute. Has anything made it flare up?"],
      ["Father", "My wife thinks it's worse since she started nursery. And, ah, we got a new washing powder around the same time, so maybe that."],
      ["Doctor", "Any signs of infection? Weeping, crusting, yellow patches?"],
      ["Father", "There's one patch on her left knee that's a bit crusty."],
      ["Doctor", "Let me look... yes, that may be infected. I'll prescribe a mild steroid cream, hydrocortisone one per cent, for the red areas, once a day for a week. And I'd like to see her again in two weeks."]],
    notes: OET.NT([
      ["History", [
        ["Initially affected", "", ["cheeks", "her cheeks"], "signpost", "'It started on her cheeks, but now…'."],
        ["Now mainly backs of knees and", "", ["elbows"], "keyword", "'the backs of her knees and her elbows'."],
        ["Itching disturbs", "", ["sleep", "family's sleep", "everyone's sleep"], "paraphrase", "'none of us are sleeping'."]]],
      ["Current treatment", [
        ["Emollient applied", "daily", ["twice", "2 times", "two times"], "predict", "'twice a day'."],
        ["Uses approx.", "", ["1 tube a month", "one tube a month", "1 tube per month", "one tube per month"], "keyword", "'Maybe one tube a month.'"],
        ["Bathes daily with", "", ["bubble bath"], "keyword", "'With bubble bath'."]]],
      ["Possible triggers", [
        ["Started", "", ["nursery", "at nursery"], "keyword", "'worse since she started nursery'."],
        ["New", "", ["washing powder", "detergent"], "keyword", "'a new washing powder'."]]],
      ["Examination & plan", [
        ["?Infected crusty patch on", "", ["left knee", "l knee"], "keyword", "'one patch on her left knee'."],
        ["Increase emollient to", "times/day", ["3-4", "3 or 4", "three or four", "3 to 4"], "predict", "'three or four times a day'."],
        ["Hydrocortisone", "once daily for 1 week", ["1%", "1 %", "one per cent"], "scanNum", "'hydrocortisone one per cent'."],
        ["Review in", "", ["2 weeks", "two weeks"], "predict", "'see her again in two weeks'."]]]]) },

  { id: "la10", title: "Consultation: shoulder pain", speakers: { Physio: "f", Patient: "m" },
    intro: "You hear a physiotherapist talking to a patient, Mr Gareth Lloyd, about shoulder pain. Complete the notes.",
    script: [
      ["Physio", "So, tell me about your shoulder."],
      ["Patient", "It's the left one. It came on gradually, about three months ago. No injury or anything, it just... got stiffer and stiffer."],
      ["Physio", "Is it more pain or more stiffness?"],
      ["Patient", "At first it was the pain. Now it's mainly that I can't move it. I can't reach up to the top shelf, and doing my seatbelt is a nightmare."],
      ["Physio", "Is the pain worse at any particular time?"],
      ["Patient", "At night. I can't lie on that side at all."],
      ["Physio", "Do you have any other health problems?"],
      ["Patient", "I've got type 2 diabetes. Diagnosed about five years ago. It's on tablets, metformin."],
      ["Physio", "That's interesting, because people with diabetes are more likely to get what's called a frozen shoulder. What do you do for work?"],
      ["Patient", "I'm an electrician, so I'm reaching overhead a lot. I've had to take time off – I've been off for three weeks now."],
      ["Physio", "And have you tried anything for the pain?"],
      ["Patient", "Paracetamol and ibuprofen together. It takes the edge off. The GP mentioned an injection, a steroid injection, but I'm not keen on needles, to be honest."],
      ["Physio", "OK. When I tested it, you've lost a lot of movement, especially turning the arm outwards. I'll give you some gentle stretches to do four times a day. Frozen shoulder can take a long time, often one to two years, but it does usually get better."]],
    notes: OET.NT([
      ["History", [
        ["Affected side:", "", ["left", "l"], "keyword", "'It's the left one.'"],
        ["Gradual onset approx.", "ago", ["3 months", "three months"], "predict", "'about three months ago'."],
        ["Main problem now:", "", ["stiffness", "loss of movement", "can't move it", "reduced movement"], "signpost", "'At first it was the pain. Now it's mainly that I can't move it.'"],
        ["Difficulty with", "and reaching shelves", ["seatbelt", "his seatbelt", "doing his seatbelt"], "keyword", "'doing my seatbelt is a nightmare'."],
        ["Pain worse at", "", ["night"], "keyword", "'At night.'"]]],
      ["PMH & social", [
        ["Type 2 diabetes for", "", ["5 years", "five years"], "predict", "'about five years ago'."],
        ["Occupation:", "", ["electrician"], "keyword", "'I'm an electrician'."],
        ["Off work for", "", ["3 weeks", "three weeks"], "predict", "'off for three weeks now'."]]],
      ["Treatment", [
        ["Analgesia: paracetamol and", "", ["ibuprofen"], "keyword", "'Paracetamol and ibuprofen together.'"],
        ["Reluctant to have", "injection", ["steroid", "a steroid"], "keyword", "'a steroid injection, but I'm not keen on needles'."]]],
      ["Assessment & plan", [
        ["Greatest loss in", "rotation", ["external", "outward"], "paraphrase", "'turning the arm outwards' = external rotation."],
        ["Stretches", "times a day", ["4", "four"], "predict", "'four times a day'."]]]]) },

  { id: "la11", title: "Consultation: stopping smoking", speakers: { Nurse: "m", Patient: "f" },
    intro: "You hear a stop-smoking adviser talking to a patient, Ms Lisa Moran. Complete the notes.",
    script: [
      ["Nurse", "Hi Lisa. So you're thinking about stopping smoking. What's made you decide now?"],
      ["Patient", "My son, mainly. He's six, and he asked me why I smell of smoke. That really got to me. And my breathing isn't great on the stairs."],
      ["Nurse", "How much do you smoke at the moment?"],
      ["Patient", "About fifteen a day. More if I'm stressed. I have the first one, oh, within five minutes of waking up."],
      ["Nurse", "That tells me you're quite dependent on nicotine. Have you tried to stop before?"],
      ["Patient", "Once, two years ago. I lasted about three weeks. Then my dad was ill and I started again."],
      ["Nurse", "What did you use that time?"],
      ["Patient", "Nothing, just willpower. Cold turkey."],
      ["Nurse", "People are much more likely to succeed with support and medication. What are your biggest triggers?"],
      ["Patient", "Coffee in the morning, definitely. And after dinner. Actually, the worst one is when I'm on the phone to my sister – I always light up then."],
      ["Nurse", "That's really useful to know. I'd suggest a combination: a nicotine patch every day, plus a short-acting product like gum or a mouth spray for cravings."],
      ["Patient", "Not gum. I had a filling come out with gum once. The spray sounds OK."],
      ["Nurse", "The spray it is. Let's set a quit date. How about next Monday, the fourteenth? And I'll see you every week for the first four weeks."]],
    notes: OET.NT([
      ["Motivation", [
        ["Main reason: comment from", "(aged 6)", ["son", "her son"], "keyword", "'My son, mainly.'"],
        ["Breathless on", "", ["stairs", "the stairs"], "keyword", "'my breathing isn't great on the stairs'."]]],
      ["Smoking history", [
        ["Smokes approx.", "per day", ["15", "fifteen"], "predict", "'About fifteen a day.'"],
        ["First cigarette within", "of waking", ["5 minutes", "five minutes"], "predict", "'within five minutes of waking up'."],
        ["Previous attempt lasted", "", ["3 weeks", "three weeks"], "predict", "'I lasted about three weeks.'"],
        ["Relapsed due to father's", "", ["illness"], "paraphrase", "'my dad was ill and I started again'."],
        ["Previous method:", "", ["willpower", "cold turkey", "none", "nothing"], "keyword", "'just willpower. Cold turkey.'"]]],
      ["Triggers", [
        ["Strongest trigger: phone calls with", "", ["sister", "her sister"], "signpost", "'Actually, the worst one is when I'm on the phone to my sister'."]]],
      ["Plan", [
        ["Daily nicotine", "", ["patch", "patches"], "keyword", "'a nicotine patch every day'."],
        ["Short-acting product:", "(declined gum)", ["mouth spray", "spray"], "distractor", "Gum is offered first but refused: 'Not gum… The spray sounds OK.'"],
        ["Quit date: Monday", "", ["14th", "14", "the fourteenth", "fourteenth"], "keyword", "'next Monday, the fourteenth'."],
        ["Weekly follow-up for", "", ["4 weeks", "four weeks"], "predict", "'every week for the first four weeks'."]]]]) },

  { id: "la12", title: "Consultation: dizziness", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear a doctor talking to a patient, Mrs Grace Obi, about dizziness. Complete the notes.",
    script: [
      ["Doctor", "Mrs Obi, you've been having some dizzy spells?"],
      ["Patient", "Yes. It's like the room is spinning. It happens when I turn over in bed, or look up – like when I'm hanging out the washing."],
      ["Doctor", "How long does each spell last?"],
      ["Patient", "Not long. Maybe thirty seconds? Less than a minute, anyway. But it's horrible."],
      ["Doctor", "When did it start?"],
      ["Patient", "About ten days ago. I'd had a bad cold the week before, if that's relevant."],
      ["Doctor", "Any hearing loss or ringing in your ears?"],
      ["Patient", "No, my hearing's fine."],
      ["Doctor", "Any headache, double vision, weakness or numbness?"],
      ["Patient", "No, none of that. I do feel a bit sick when it happens, though. I haven't actually been sick."],
      ["Doctor", "Have you fallen at all?"],
      ["Patient", "Nearly. I had to grab the kitchen counter on Sunday. My husband's worried."],
      ["Doctor", "Let me do a quick test... OK, that brought it on when I turned your head to the right. This is very likely something called BPPV – tiny crystals in the inner ear that have moved. I can do a manoeuvre now that often fixes it. Afterwards, try to sleep propped up on two pillows for the next couple of nights. If it's not better in two weeks, come back and I'll refer you to the balance clinic."]],
    notes: OET.NT([
      ["Symptoms", [
        ["Sensation of", "", ["room spinning", "spinning", "the room spinning", "vertigo"], "paraphrase", "'like the room is spinning'."],
        ["Triggered by turning in bed and", "", ["looking up"], "keyword", "'or look up'."],
        ["Duration of each episode: approx.", "", ["30 seconds", "thirty seconds", "less than a minute"], "predict", "'Maybe thirty seconds?'"],
        ["Onset", "ago", ["10 days", "ten days"], "predict", "'About ten days ago.'"],
        ["Preceded by a", "", ["cold", "bad cold"], "keyword", "'I'd had a bad cold the week before'."]]],
      ["Negatives & associated", [
        ["No hearing loss or", "", ["tinnitus", "ringing in ears", "ringing"], "paraphrase", "'ringing in your ears' = tinnitus."],
        ["Associated", "(no vomiting)", ["nausea", "feels sick"], "paraphrase", "'I do feel a bit sick… I haven't actually been sick.'"],
        ["Near-fall on", "", ["sunday"], "keyword", "'I had to grab the kitchen counter on Sunday.'"]]],
      ["Assessment & plan", [
        ["Test positive on", "side", ["right", "r"], "keyword", "'when I turned your head to the right'."],
        ["Likely diagnosis:", "", ["bppv"], "exact", "'This is very likely something called BPPV'."],
        ["Sleep on", "pillows for 2 nights", ["2", "two"], "predict", "'propped up on two pillows'."],
        ["If no improvement: refer to", "", ["balance clinic", "the balance clinic"], "keyword", "'refer you to the balance clinic'."]]]]) },

  { id: "la13", title: "Consultation: post-op wound check", speakers: { Nurse: "f", Patient: "m" },
    intro: "You hear a practice nurse talking to a patient, Mr Sean Doyle, who had his appendix removed. Complete the notes.",
    script: [
      ["Nurse", "Hello, Mr Doyle. You had your appendix out eight days ago, is that right?"],
      ["Patient", "Nine, actually. It was the Thursday before last."],
      ["Nurse", "Nine days, OK. How's the wound feeling?"],
      ["Patient", "It was fine, but the last two days it's been more sore, and it's gone red around the bottom stitch."],
      ["Nurse", "Any discharge from it?"],
      ["Patient", "A bit of yellowish stuff on the dressing this morning. That's why I rang."],
      ["Nurse", "You did the right thing. Have you had a temperature?"],
      ["Patient", "Thirty-seven eight last night. I took paracetamol and it came down."],
      ["Nurse", "And how's your appetite? Bowels OK?"],
      ["Patient", "Eating normally. Bowels are fine now, I was a bit constipated at first because of the painkillers they gave me, the codeine."],
      ["Nurse", "That's very common. Are you back at work?"],
      ["Patient", "No, I'm a builder, so they said no heavy lifting for at least four weeks. I'm going mad at home, to be honest."],
      ["Nurse", "I can imagine. Let me have a look... There's redness about two centimetres around the lower end, and a little pus. I'm going to take a swab and ask the doctor to see you today for antibiotics. I'll change the dressing every two days, and I'd like to see you again on Friday."]],
    notes: OET.NT([
      ["Background", [
        ["Appendicectomy", "days ago", ["9", "nine"], "signpost", "The nurse says eight, the patient corrects: 'Nine, actually.'"]]],
      ["Wound", [
        ["Increased soreness for", "", ["2 days", "two days", "the last 2 days"], "predict", "'the last two days it's been more sore'."],
        ["Redness around", "stitch", ["bottom", "lower", "the bottom"], "keyword", "'gone red around the bottom stitch'."],
        ["Discharge:", "on dressing", ["yellowish", "yellow", "yellowish discharge"], "keyword", "'A bit of yellowish stuff on the dressing'."],
        ["Temperature last night:", "", ["37.8", "37.8°c", "37.8 c"], "scanNum", "'Thirty-seven eight last night'."]]],
      ["General", [
        ["Earlier constipation due to", "", ["codeine", "painkillers"], "keyword", "'because of the painkillers… the codeine'."],
        ["Occupation:", "", ["builder"], "keyword", "'I'm a builder'."],
        ["No heavy lifting for", "", ["4 weeks", "four weeks", "at least 4 weeks"], "predict", "'at least four weeks'."]]],
      ["Examination & plan", [
        ["Erythema approx.", "around lower end", ["2 cm", "two centimetres", "2cm"], "scanNum", "'redness about two centimetres'."],
        ["Wound", "taken", ["swab"], "keyword", "'I'm going to take a swab'."],
        ["Doctor to review today for", "", ["antibiotics"], "keyword", "'ask the doctor to see you today for antibiotics'."],
        ["Dressing changed every", "", ["2 days", "two days"], "predict", "'every two days'."]]]]) }
);
