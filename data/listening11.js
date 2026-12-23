// Listening Part A consultations 21–30.
window.OET = window.OET || {};
OET.listening.partA.push(
  { id: "la21", title: "Consultation: chest infection", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear a GP talking to a patient, Ms Olivia Grant, about a cough. Complete the notes.",
    script: [
      ["Doctor", "Hello Ms Grant, what's brought you in?"],
      ["Patient", "This cough. It's been going on for, um, ten days now, and it's not getting any better. I'm bringing up green phlegm, especially in the mornings."],
      ["Doctor", "Any fever?"],
      ["Patient", "I was hot and shivery for the first few days. Thirty-eight point two was the highest. It's normal now."],
      ["Doctor", "Any pain when you breathe in?"],
      ["Patient", "Yes, on the right side, low down. Only when I take a deep breath, or cough."],
      ["Doctor", "Are you a smoker?"],
      ["Patient", "I gave up three years ago. I smoked for twenty years before that."],
      ["Doctor", "Any other conditions? Asthma?"],
      ["Patient", "No asthma. I've got an underactive thyroid, I take levothyroxine. Oh, and I'm allergic to penicillin – it makes my lips swell."],
      ["Doctor", "That's important. When I listened, there were crackles at the right base, so this looks like a chest infection. I'll give you doxycycline for five days instead of amoxicillin. Drink plenty of fluids. If you get more breathless, or the pain gets worse, come back the same day. And I'd like a chest X-ray in six weeks to make sure it's cleared."]],
    notes: OET.NT([
      ["History", [
        ["Cough for", "", ["10 days", "ten days"], "predict", "'ten days now'."],
        ["Sputum:", "(worse in mornings)", ["green", "green phlegm"], "keyword", "'green phlegm, especially in the mornings'."],
        ["Max temperature:", "(first few days)", ["38.2", "38.2°c", "38.2 c"], "scanNum", "'Thirty-eight point two was the highest.'"],
        ["Pleuritic pain on", "side", ["right", "r"], "keyword", "'on the right side, low down'."],
        ["Pain on deep breathing and", "", ["coughing", "cough"], "keyword", "'Only when I take a deep breath, or cough.'"]]],
      ["Background", [
        ["Ex-smoker: stopped", "ago", ["3 years", "three years"], "predict", "'I gave up three years ago.'"],
        ["Smoked for", "", ["20 years", "twenty years"], "predict", "'I smoked for twenty years before that.'"],
        ["PMH: hypothyroidism – takes", "", ["levothyroxine"], "exact", "'I take levothyroxine.'"],
        ["Allergy: penicillin –", "", ["lip swelling", "swollen lips", "lips swell"], "paraphrase", "'it makes my lips swell'."]]],
      ["Plan", [
        ["Exam: crackles at", "", ["right base", "the right base"], "keyword", "'crackles at the right base'."],
        ["Doxycycline for", "", ["5 days", "five days"], "predict", "'doxycycline for five days'."],
        ["CXR in", "", ["6 weeks", "six weeks"], "predict", "'a chest X-ray in six weeks'."]]]]) },

  { id: "la22", title: "Consultation: carpal tunnel symptoms", speakers: { Doctor: "f", Patient: "m" },
    intro: "You hear a doctor talking to a patient, Mr Neil Adams, about hand symptoms. Complete the notes.",
    script: [
      ["Doctor", "Mr Adams, you've been having problems with your hand?"],
      ["Patient", "Yeah, my right hand. Tingling and numbness in my thumb and first two fingers. It's been, oh, about four months."],
      ["Doctor", "Is it worse at any time of day?"],
      ["Patient", "At night, definitely. It wakes me up two or three times. I have to shake my hand to get the feeling back."],
      ["Doctor", "What do you do for work?"],
      ["Patient", "I'm a hairdresser. Holding the scissors all day, it's getting hard. I've dropped a few things too."],
      ["Doctor", "Any neck pain?"],
      ["Patient", "No, my neck's fine."],
      ["Doctor", "Any other health problems?"],
      ["Patient", "I was told my thyroid was a bit low last year, but I never went back for the follow-up. And I've put on quite a bit of weight – about ten kilos."],
      ["Doctor", "Both of those can be linked to carpal tunnel syndrome. When I tapped your wrist, it reproduced the tingling. I'd like to check your thyroid again with a blood test. In the meantime, try a wrist splint at night for six weeks. If it doesn't help, I'll refer you for nerve conduction studies."]],
    notes: OET.NT([
      ["Symptoms", [
        ["Affected hand:", "", ["right", "r"], "keyword", "'my right hand'."],
        ["Tingling in thumb and first", "fingers", ["2", "two"], "predict", "'thumb and first two fingers'."],
        ["Duration:", "", ["4 months", "four months"], "predict", "'about four months'."],
        ["Woken at night", "times", ["2-3", "2 or 3", "two or three"], "predict", "'two or three times'."],
        ["Relieved by", "the hand", ["shaking"], "keyword", "'I have to shake my hand'."]]],
      ["Occupation & function", [
        ["Occupation:", "", ["hairdresser"], "keyword", "'I'm a hairdresser.'"],
        ["Difficulty holding", "", ["scissors"], "keyword", "'Holding the scissors all day'."],
        ["Has been", "objects", ["dropping"], "keyword", "'I've dropped a few things'."]]],
      ["Background", [
        ["Possible low", "(no follow-up)", ["thyroid"], "keyword", "'my thyroid was a bit low last year'."],
        ["Weight gain approx.", "", ["10 kg", "ten kilos", "10 kilos", "10kg"], "predict", "'about ten kilos'."]]],
      ["Plan", [
        ["Night-time wrist", "for 6 weeks", ["splint"], "keyword", "'try a wrist splint at night'."],
        ["If no improvement: nerve", "studies", ["conduction"], "exact", "'nerve conduction studies'."]]]]) },

  { id: "la23", title: "Consultation: antenatal check", speakers: { Midwife: "f", Patient: "f" },
    intro: "You hear a midwife talking to a pregnant woman, Mrs Sofia Rossi. Complete the notes.",
    script: [
      ["Midwife", "Hi Sofia. So you're thirty-two weeks now. How have you been feeling?"],
      ["Patient", "Mostly fine. A bit tired. But the last few days I've had headaches, quite bad ones, here at the front."],
      ["Midwife", "Have the headaches come with anything else? Any problems with your vision?"],
      ["Patient", "Sometimes I see flashing lights. Yesterday, for maybe ten minutes."],
      ["Midwife", "And any swelling?"],
      ["Patient", "My face looked puffy this morning. My rings don't fit any more – I took them off on Monday."],
      ["Midwife", "Any pain under your ribs?"],
      ["Patient", "No, nothing like that. The baby's moving lots, though."],
      ["Midwife", "That's good. Your blood pressure today is one fifty-two over ninety-eight, which is higher than last time, and there's protein in your urine – two plus. With your headaches and the flashing lights, I'm concerned this could be pre-eclampsia."],
      ["Patient", "Is the baby OK?"],
      ["Midwife", "The baby's heartbeat sounds good. But I'd like you to go to the maternity assessment unit today for bloods and monitoring. Is someone able to take you?"],
      ["Patient", "My husband's working. I can call my sister – she lives nearby."]],
    notes: OET.NT([
      ["Current pregnancy", [
        ["Gestation:", "", ["32 weeks", "thirty-two weeks", "32"], "predict", "'thirty-two weeks now'."],
        ["Frontal headaches for", "", ["a few days", "the last few days", "few days"], "keyword", "'the last few days'."],
        ["Visual disturbance:", "", ["flashing lights"], "keyword", "'I see flashing lights'."],
        ["Lasted approx.", "(yesterday)", ["10 minutes", "ten minutes"], "predict", "'for maybe ten minutes'."]]],
      ["Oedema", [
        ["Facial", "this morning", ["puffiness", "swelling", "puffy"], "paraphrase", "'My face looked puffy'."],
        ["Removed", "on Monday", ["rings", "her rings"], "keyword", "'My rings don't fit any more'."]]],
      ["Negatives & fetus", [
        ["No", "pain", ["epigastric", "rib", "right upper quadrant"], "paraphrase", "'Any pain under your ribs? No'."],
        ["Fetal movements:", "", ["good", "active", "lots", "normal"], "keyword", "'The baby's moving lots'."]]],
      ["Findings & plan", [
        ["BP:", "", ["152/98", "152 over 98"], "scanNum", "'one fifty-two over ninety-eight'."],
        ["Urine protein:", "", ["2+", "++", "two plus"], "scanNum", "'protein in your urine – two plus'."],
        ["Suspected", "", ["pre-eclampsia", "preeclampsia"], "exact", "'this could be pre-eclampsia'."],
        ["Transport: patient's", "", ["sister", "her sister"], "signpost", "'My husband's working. I can call my sister'."]]]]) },

  { id: "la24", title: "Consultation: alcohol use", speakers: { Doctor: "m", Patient: "m" },
    intro: "You hear a doctor talking to a patient, Mr Craig Rowe, about his drinking. Complete the notes.",
    script: [
      ["Doctor", "Mr Rowe, your liver blood tests came back a bit raised. Can we talk about alcohol?"],
      ["Patient", "Sure. I mean, I like a drink, but I wouldn't say I've got a problem."],
      ["Doctor", "How much would you drink on a typical day?"],
      ["Patient", "Weekdays, maybe three or four cans after work. Weekends, more. A bottle of wine on Saturday, plus beers."],
      ["Doctor", "When did you start drinking more?"],
      ["Patient", "After my divorce, really. That was, er, eighteen months ago."],
      ["Doctor", "Do you ever drink in the morning?"],
      ["Patient", "No. Well... once or twice, when I've felt shaky. But not often."],
      ["Doctor", "Has drinking caused any problems at work or at home?"],
      ["Patient", "I got a warning at work for being late. And my daughter won't let me pick up the grandkids if I've been drinking."],
      ["Doctor", "That must be hard. Have you thought about cutting down?"],
      ["Patient", "I've tried. I managed a week in January. But it's lonely in the evenings."],
      ["Doctor", "Because you sometimes feel shaky in the morning, stopping suddenly could be risky, so please don't do that on your own. I'd like to refer you to the community alcohol service. I'll also start you on thiamine, a vitamin. And let's repeat the liver tests in three months."]],
    notes: OET.NT([
      ["Alcohol history", [
        ["Weekdays:", "cans/day", ["3-4", "3 or 4", "three or four"], "predict", "'three or four cans after work'."],
        ["Saturday: a bottle of", "plus beers", ["wine"], "keyword", "'A bottle of wine on Saturday'."],
        ["Increased since", "", ["divorce", "his divorce"], "keyword", "'After my divorce'."],
        ["Approx.", "ago", ["18 months", "eighteen months"], "predict", "'eighteen months ago'."],
        ["Occasional morning drinking when", "", ["shaky", "feeling shaky"], "signpost", "'No. Well... once or twice, when I've felt shaky.'"]]],
      ["Impact", [
        ["Warning at work for", "", ["lateness", "being late"], "keyword", "'a warning at work for being late'."],
        ["Daughter won't let him collect", "", ["grandchildren", "grandkids", "the grandkids"], "keyword", "'pick up the grandkids'."],
        ["Longest period without alcohol:", "", ["1 week", "a week", "one week"], "keyword", "'I managed a week in January.'"],
        ["Main trigger:", "evenings", ["loneliness", "lonely"], "keyword", "'it's lonely in the evenings'."]]],
      ["Plan", [
        ["Advised not to stop", "alone", ["suddenly", "abruptly"], "keyword", "'stopping suddenly could be risky'."],
        ["Started", "", ["thiamine"], "exact", "'I'll also start you on thiamine'."],
        ["Repeat LFTs in", "", ["3 months", "three months"], "predict", "'in three months'."]]]]) },

  { id: "la25", title: "Consultation: back-to-school vaccination", speakers: { Nurse: "f", Father: "m" },
    intro: "You hear a practice nurse talking to the father of a 4-year-old girl, Lily, before her pre-school vaccinations. Complete the notes.",
    script: [
      ["Nurse", "Hello, so Lily's here for her pre-school boosters. Is she well today?"],
      ["Father", "She had a bit of a runny nose at the weekend, but no temperature. She's fine now."],
      ["Nurse", "That's OK, a mild cold doesn't stop us. Any allergies?"],
      ["Father", "Eggs. She came out in hives when she was one. But the GP said she can still have the MMR."],
      ["Nurse", "That's right, egg allergy isn't a reason to avoid it. Any reactions to previous vaccines?"],
      ["Father", "After her one-year jabs she had a fever for a day, thirty-nine, I think. We gave her Calpol and she was fine."],
      ["Nurse", "That's quite common. Today she'll have two injections – one in each arm. Has she had chickenpox?"],
      ["Father", "Yes, last summer. Her brother gave it to her."],
      ["Nurse", "OK. Afterwards, her arm may be sore and red for a couple of days. With the MMR, some children get a mild rash or fever about a week to ten days later. Paracetamol is fine. If she has a fever over thirty-nine that won't come down, or seems very unwell, call us."],
      ["Father", "Can she go swimming tomorrow? She has lessons on Thursdays."],
      ["Nurse", "Yes, that's fine."]],
    notes: OET.NT([
      ["Today", [
        ["Recent", "– no fever", ["runny nose", "cold", "mild cold"], "keyword", "'a bit of a runny nose at the weekend'."],
        ["Allergy:", "(hives age 1)", ["eggs", "egg"], "keyword", "'Eggs. She came out in hives'."]]],
      ["Previous vaccines", [
        ["Reaction after 1-year vaccines:", "for 1 day", ["fever"], "keyword", "'she had a fever for a day'."],
        ["Temperature reached", "", ["39", "39°c", "thirty-nine"], "scanNum", "'thirty-nine, I think'."],
        ["Treated with", "", ["calpol", "paracetamol"], "keyword", "'We gave her Calpol'."]]],
      ["History", [
        ["Chickenpox:", "", ["last summer"], "keyword", "'Yes, last summer.'"],
        ["Caught from", "", ["brother", "her brother"], "keyword", "'Her brother gave it to her.'"]]],
      ["Advice", [
        ["Number of injections today:", "", ["2", "two"], "predict", "'two injections – one in each arm'."],
        ["Local soreness for", "", ["a couple of days", "2 days", "couple of days"], "keyword", "'a couple of days'."],
        ["MMR rash/fever possible after", "", ["a week to 10 days", "7-10 days", "1 week to 10 days", "a week to ten days"], "keyword", "'about a week to ten days later'."],
        ["Call if fever over", "and not settling", ["39", "39°c", "thirty-nine"], "scanNum", "'a fever over thirty-nine that won't come down'."],
        ["Swimming lessons on", "– OK", ["thursdays", "thursday"], "keyword", "'She has lessons on Thursdays.'"]]]]) }
);
