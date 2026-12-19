// Extra Listening practice. Scripts include natural hesitations and self-corrections, as in the real test.
window.OET = window.OET || {};
OET.listening.partA.push(
  {
    id: "la3", title: "Consultation: child with asthma", speakers: { Nurse: "f", Mother: "f" },
    intro: "You hear a practice nurse talking to the mother of a 7-year-old boy, Leo Grant, about his asthma. Complete the notes.",
    script: [
      ["Nurse", "Hello, come in. So this is Leo's asthma review. How has he been?"],
      ["Mother", "Not great, to be honest. He's been coughing a lot at night, um, maybe four nights a week now. It used to be just when he had a cold."],
      ["Nurse", "And during the day?"],
      ["Mother", "He gets wheezy after football. He loves football, so he gets upset when he has to stop. His teacher said he sat out of PE twice last week."],
      ["Nurse", "Is he using his brown inhaler, the preventer?"],
      ["Mother", "Well, that's the thing. He's supposed to have it twice a day, but mornings are so rushed, so really it's more like once a day. In the evening."],
      ["Nurse", "OK. And the blue one?"],
      ["Mother", "Oh, he uses that a lot. Every day, pretty much."],
      ["Nurse", "Has anything changed at home? Pets, smoking, anything like that?"],
      ["Mother", "We got a cat in September. I didn't think of that. And, er, my partner smokes, but only outside, never in the house."],
      ["Nurse", "Smoke on clothes can still trigger it, unfortunately. Can I see how Leo uses his inhaler? ... Right, Leo, you're breathing in a bit too fast there. With the spacer, it's slow, steady breaths. Let's try five breaths after each puff."],
      ["Mother", "Nobody's ever shown us the spacer properly, actually."],
      ["Nurse", "That's fine, that's what I'm here for. His peak flow today is 180, and his best is around 250, so it's lower than we'd like. I'm going to ask the GP about increasing his preventer, and I'll give you a written action plan. Let's see him again in four weeks."]
    ],
    notes: [
      { h: "Current symptoms", items: [
        { pre: "Night-time cough approx.", post: "nights per week", a: ["4", "four"], m: "predict", why: "'maybe four nights a week now'." },
        { pre: "Previously cough only with a", post: "", a: ["cold", "a cold", "colds"], m: "keyword", why: "'It used to be just when he had a cold.'" },
        { pre: "Wheeze triggered by", post: "", a: ["football", "playing football", "exercise"], m: "keyword", why: "'He gets wheezy after football.'" },
        { pre: "Missed PE", post: "last week", a: ["twice", "2 times", "two times"], m: "predict", why: "'sat out of PE twice last week'." }
      ]},
      { h: "Medication", items: [
        { pre: "Preventer prescribed twice daily, actually taken", post: "", a: ["once a day", "once daily", "once a day in the evening", "once"], m: "signpost", why: "'He's supposed to have it twice a day… really it's more like once a day.' The correction gives the answer." },
        { pre: "Reliever used", post: "", a: ["every day", "daily", "most days", "every day pretty much"], m: "paraphrase", why: "'Every day, pretty much.'" }
      ]},
      { h: "Possible triggers", items: [
        { pre: "New pet:", post: "(since September)", a: ["cat", "a cat"], m: "keyword", why: "'We got a cat in September.'" },
        { pre: "Partner smokes", post: "only", a: ["outside", "outdoors"], m: "keyword", why: "'only outside, never in the house'." }
      ]},
      { h: "Assessment & plan", items: [
        { pre: "Inhaler technique: breathing too", post: "with spacer", a: ["fast", "quickly", "quick"], m: "keyword", why: "'you're breathing in a bit too fast'." },
        { pre: "Advised", post: "breaths after each puff", a: ["5", "five", "5 slow", "five slow"], m: "predict", why: "'Let's try five breaths after each puff.'" },
        { pre: "Peak flow today:", post: "(best approx. 250)", a: ["180"], m: "distractor", why: "'His peak flow today is 180, and his best is around 250'. The note already gives 250." },
        { pre: "Review in", post: "", a: ["4 weeks", "four weeks"], m: "predict", why: "'Let's see him again in four weeks.'" }
      ]}
    ]
  },
  {
    id: "la4", title: "Consultation: indigestion", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear a GP talking to a patient, Mrs Sandra Fletcher, about indigestion. Complete the notes.",
    script: [
      ["Doctor", "Hello, Mrs Fletcher. What can I do for you?"],
      ["Patient", "I've been getting this burning feeling, here, just behind my breastbone. It's been going on for, oh, two months? Maybe a bit more."],
      ["Doctor", "When does it tend to come on?"],
      ["Patient", "Mostly at night, when I lie down. And after big meals. I've started sleeping on three pillows, which helps a bit."],
      ["Doctor", "Do you ever get a sour taste in your mouth?"],
      ["Patient", "Yes, especially in the mornings. Horrible."],
      ["Doctor", "Any trouble swallowing, or food getting stuck?"],
      ["Patient", "No, no, nothing like that."],
      ["Doctor", "Any weight loss, or vomiting?"],
      ["Patient", "Actually, I've put weight on. About six kilos since I retired last year."],
      ["Doctor", "And what have you been taking for it?"],
      ["Patient", "Antacids from the chemist. They work for an hour or so, then it comes back. Oh, and I take ibuprofen for my knees, most days."],
      ["Doctor", "That could be making things worse. Do you drink coffee or alcohol?"],
      ["Patient", "Coffee, yes, about four cups a day. Alcohol, just a glass of wine at weekends."],
      ["Doctor", "OK. From what you describe, this sounds like acid reflux. I'd like to start you on omeprazole, 20 milligrams once a day, for eight weeks. Can we swap the ibuprofen for paracetamol? And try to have your evening meal at least three hours before bed."],
      ["Patient", "Three hours. OK, I can do that."]
    ],
    notes: [
      { h: "History", items: [
        { pre: "Burning pain behind the", post: "", a: ["breastbone", "sternum"], m: "keyword", why: "'just behind my breastbone'." },
        { pre: "Duration: approx.", post: "", a: ["2 months", "two months", "over 2 months", "more than 2 months"], m: "predict", why: "'two months? Maybe a bit more.'" },
        { pre: "Worse lying down and after", post: "", a: ["big meals", "large meals", "meals", "eating"], m: "keyword", why: "'And after big meals.'" },
        { pre: "Sleeps on", post: "pillows", a: ["3", "three"], m: "predict", why: "'sleeping on three pillows'." },
        { pre: "Sour taste, esp. in the", post: "", a: ["morning", "mornings"], m: "keyword", why: "'especially in the mornings'." }
      ]},
      { h: "Red flags / other", items: [
        { pre: "No dysphagia. Weight:", post: "", a: ["gained 6 kg", "6 kg gain", "+6 kg", "gained 6 kilos", "weight gain 6 kg", "6 kg weight gain", "increased 6 kg"], m: "signpost", why: "'Actually, I've put weight on. About six kilos'. The doctor asked about weight LOSS; 'actually' signals the opposite." },
        { pre: "Antacids give relief for about", post: "", a: ["1 hour", "an hour", "one hour"], m: "keyword", why: "'They work for an hour or so'." },
        { pre: "Takes", post: "for knee pain (most days)", a: ["ibuprofen"], m: "exact", why: "'I take ibuprofen for my knees, most days.'" },
        { pre: "Coffee:", post: "cups/day", a: ["4", "four"], m: "predict", why: "'about four cups a day'." }
      ]},
      { h: "Plan", items: [
        { pre: "Omeprazole 20 mg daily for", post: "", a: ["8 weeks", "eight weeks"], m: "predict", why: "'for eight weeks'." },
        { pre: "Replace ibuprofen with", post: "", a: ["paracetamol"], m: "exact", why: "'swap the ibuprofen for paracetamol'." },
        { pre: "Evening meal at least", post: "before bed", a: ["3 hours", "three hours"], m: "predict", why: "'at least three hours before bed'." }
      ]}
    ]
  },
  {
    id: "la5", title: "Consultation: low mood and sleep", speakers: { Doctor: "f", Patient: "m" },
    intro: "You hear a doctor talking to a patient, Mr Tom Reilly, who has been feeling low. Complete the notes.",
    script: [
      ["Doctor", "Hi, Mr Reilly. What's brought you in today?"],
      ["Patient", "My wife made me come, really. I've just been... feeling flat. For a few months now. Since about the summer."],
      ["Doctor", "Can you tell me more about 'flat'?"],
      ["Patient", "I don't enjoy things. I used to go fishing every Sunday, and I just, I haven't been since July. Can't be bothered."],
      ["Doctor", "How are you sleeping?"],
      ["Patient", "I get to sleep all right, but I wake up at about four in the morning and that's it. I just lie there worrying."],
      ["Doctor", "What do you find yourself worrying about?"],
      ["Patient", "Work, mostly. They're making people redundant. I'm a lorry driver, and, well, I'm fifty-eight, who's going to hire me?"],
      ["Doctor", "That sounds really stressful. How's your appetite?"],
      ["Patient", "Not great. I've lost about four kilos. My belt's on a different hole now."],
      ["Doctor", "And are you drinking more than usual?"],
      ["Patient", "Maybe a couple of beers most nights. It helps me relax. Well, I think it does."],
      ["Doctor", "I have to ask this. Have you had any thoughts of harming yourself, or that life isn't worth living?"],
      ["Patient", "No. No, I've got the grandkids. I'd never do anything like that."],
      ["Doctor", "Thank you for being honest. I think you're experiencing depression, which is very common and treatable. I'd like to refer you to talking therapy, and you can self-refer as well, I'll give you the number. Alcohol can make sleep worse, so try cutting down. Let's meet again in two weeks to see how you're doing."]
    ],
    notes: [
      { h: "Presentation", items: [
        { pre: "Attended at", post: "'s request", a: ["wife", "his wife"], m: "keyword", why: "'My wife made me come'." },
        { pre: "Low mood since approx.", post: "", a: ["summer", "the summer"], m: "keyword", why: "'For a few months now. Since about the summer.'" },
        { pre: "Loss of interest: stopped", post: "(previously weekly)", a: ["fishing", "going fishing"], m: "keyword", why: "'I used to go fishing every Sunday… haven't been since July.'" }
      ]},
      { h: "Biological symptoms", items: [
        { pre: "Early morning waking at", post: "", a: ["4 am", "4am", "four in the morning", "4 o'clock", "4", "about 4 am"], m: "predict", why: "'I wake up at about four in the morning'." },
        { pre: "Main worry:", post: "", a: ["redundancy", "work", "job", "losing his job", "being made redundant"], m: "paraphrase", why: "'Work, mostly. They're making people redundant.'" },
        { pre: "Occupation:", post: "", a: ["lorry driver", "truck driver", "driver"], m: "keyword", why: "'I'm a lorry driver'." },
        { pre: "Weight loss approx.", post: "", a: ["4 kg", "four kilos", "4 kilos", "4kg", "four kg"], m: "predict", why: "'I've lost about four kilos.'" },
        { pre: "Alcohol: a couple of", post: "most nights", a: ["beers", "beer"], m: "keyword", why: "'a couple of beers most nights'." }
      ]},
      { h: "Risk", items: [
        { pre: "No suicidal thoughts. Protective factor:", post: "", a: ["grandchildren", "grandkids", "his grandchildren"], m: "keyword", why: "'I've got the grandkids.'" }
      ]},
      { h: "Plan", items: [
        { pre: "Refer for", post: "(can also self-refer)", a: ["talking therapy", "talking therapies", "therapy", "counselling"], m: "keyword", why: "'refer you to talking therapy'." },
        { pre: "Advised to reduce", post: "", a: ["alcohol", "drinking", "alcohol intake"], m: "keyword", why: "'Alcohol can make sleep worse, so try cutting down.'" },
        { pre: "Review in", post: "", a: ["2 weeks", "two weeks"], m: "predict", why: "'Let's meet again in two weeks'." }
      ]}
    ]
  },
  {
    id: "la6", title: "Consultation: knee pain", speakers: { Physio: "m", Patient: "f" },
    intro: "You hear a physiotherapist talking to a patient, Mrs Joan Patel, about her knee pain. Complete the notes.",
    script: [
      ["Physio", "Good afternoon, Mrs Patel. Your GP's referred you about your knees, is that right?"],
      ["Patient", "Yes, well, it's mainly the right one. The left's a bit stiff, but the right one's the problem."],
      ["Physio", "How long has it been troubling you?"],
      ["Patient", "Oh, years really, but it's got much worse over the last six months."],
      ["Physio", "When is it at its worst?"],
      ["Patient", "First thing in the morning it's stiff, for about twenty minutes, and then it loosens up. But going downstairs, that's the worst. I have to go one step at a time, holding the rail."],
      ["Physio", "Does it ever swell up?"],
      ["Patient", "Sometimes, after I've been on my feet all day. And it makes a, a sort of crunching noise."],
      ["Physio", "Are you able to do the things you want to do?"],
      ["Patient", "Not really. I used to walk my dog for an hour every day. Now it's twenty minutes, if I'm lucky. And I've stopped going to my dance class, which I miss."],
      ["Physio", "What do you take for the pain?"],
      ["Patient", "Paracetamol, two tablets in the morning. The GP gave me a gel as well, but I keep forgetting to use it."],
      ["Physio", "OK. Your X-ray shows osteoarthritis, which fits with what you're describing. The good news is that exercise is one of the most effective treatments. I'll give you some strengthening exercises for the thigh muscles, and I'd really encourage you to try the gel three times a day. There's also a six-week exercise class here at the clinic that I think would suit you."],
      ["Patient", "A class? That sounds better than doing it on my own, actually."]
    ],
    notes: [
      { h: "History", items: [
        { pre: "Main problem:", post: "knee", a: ["right", "r", "right knee"], m: "signpost", why: "'it's mainly the right one. The left's a bit stiff, but the right one's the problem.'" },
        { pre: "Significantly worse over past", post: "", a: ["6 months", "six months"], m: "predict", why: "'much worse over the last six months'." },
        { pre: "Morning stiffness lasting approx.", post: "", a: ["20 minutes", "twenty minutes", "20 mins"], m: "predict", why: "'stiff, for about twenty minutes'." },
        { pre: "Worst when going", post: "", a: ["downstairs", "down stairs", "down the stairs"], m: "signpost", why: "'But going downstairs, that's the worst.'" },
        { pre: "Swelling after", post: "", a: ["being on her feet all day", "standing all day", "a long day on her feet", "standing"], m: "paraphrase", why: "'after I've been on my feet all day'." },
        { pre: "Joint makes a", post: "noise", a: ["crunching", "crunchy", "grinding"], m: "keyword", why: "'a sort of crunching noise'." }
      ]},
      { h: "Function", items: [
        { pre: "Dog walks reduced from 1 hour to", post: "", a: ["20 minutes", "twenty minutes", "20 mins"], m: "distractor", why: "'Now it's twenty minutes'. The 1 hour is already in the notes." },
        { pre: "Has stopped attending", post: "", a: ["dance class", "dancing", "her dance class", "dance classes"], m: "keyword", why: "'I've stopped going to my dance class'." }
      ]},
      { h: "Medication", items: [
        { pre: "Paracetamol 2 tablets in the", post: "", a: ["morning", "mornings"], m: "keyword", why: "'two tablets in the morning'." },
        { pre: "Topical", post: "– poor adherence", a: ["gel"], m: "keyword", why: "'The GP gave me a gel… I keep forgetting'." }
      ]},
      { h: "Plan", items: [
        { pre: "Exercises to strengthen", post: "muscles", a: ["thigh", "the thigh", "quadriceps", "quads"], m: "keyword", why: "'strengthening exercises for the thigh muscles'." },
        { pre: "Referred to", post: "exercise class at clinic", a: ["6-week", "six-week", "6 week", "six week"], m: "predict", why: "'a six-week exercise class'." }
      ]}
    ]
  }
);

OET.listening.partB.push(
  { id: "lb7", context: "You hear a ward manager talking to nursing staff.", speakers: { Manager: "f" },
    script: [["Manager", "Just a quick one before you go. We've had two near misses this week with patients getting the wrong insulin. Both times, the pens looked similar and were stored next to each other. So, from today, all insulin pens will be kept in individual labelled boxes in the fridge. Please don't take one out without checking the label against the chart."]],
    q: "What change is the manager introducing?", o: ["a new type of insulin pen", "a new way of storing insulin", "extra training on insulin doses"], a: 1, m: "purpose", why: "'from today, all insulin pens will be kept in individual labelled boxes'." },
  { id: "lb8", context: "You hear a doctor and a nurse discussing a patient.", speakers: { Doctor: "m", Nurse: "f" },
    script: [["Doctor", "How's Mr Jones in bed four? Should we be thinking about discharge?"], ["Nurse", "Medically, he's ready. His wound's healing nicely. But he lives alone, and he's, um, struggling with the stairs. I've asked occupational therapy to see him before he goes. I'd rather wait a day than have him back in a week."]],
    q: "What is the nurse's concern?", o: ["the patient's wound", "the patient's safety at home", "the delay in seeing the doctor"], a: 1, m: "opinion", why: "'he lives alone… struggling with the stairs… I'd rather wait a day than have him back in a week'." },
  { id: "lb9", context: "You hear a pharmacist talking to a patient.", speakers: { Pharmacist: "f" },
    script: [["Pharmacist", "So, this antibiotic is doxycycline. Take one capsule a day with a full glass of water, and stay upright for at least thirty minutes afterwards, because it can irritate your throat. It also makes your skin more sensitive to the sun, so, you know, use sunscreen. And don't take it at the same time as indigestion remedies – leave a gap of two hours."]],
    q: "Why should the patient stay upright?", o: ["to help the medicine work faster", "to avoid damage to the throat", "to prevent sun sensitivity"], a: 1, m: "keyword", why: "'stay upright… because it can irritate your throat'." },
  { id: "lb10", context: "You hear an occupational therapist giving feedback to a colleague.", speakers: { OT: "m" },
    script: [["OT", "I visited Mrs Clarke at home yesterday. Her kitchen's actually fine, she's managing to cook. What worried me was the bathroom. There's no grab rail by the toilet and she's been holding the towel rail to get up, which isn't fixed properly. I've ordered a rail and a raised seat, but they won't arrive till next week."]],
    q: "What does the OT say about Mrs Clarke?", o: ["She cannot use her kitchen safely.", "She is at risk in the bathroom.", "She needs to move to a care home."], a: 1, m: "signpost", why: "'Her kitchen's actually fine… What worried me was the bathroom.'" },
  { id: "lb11", context: "You hear a radiographer talking to a patient before a scan.", speakers: { Radiographer: "f" },
    script: [["Radiographer", "So, the MRI takes about thirty minutes. It's very noisy, so we'll give you headphones. The most important thing is to keep completely still. If you move, we may have to start again. You'll have a buzzer in your hand, so if you feel unwell at any point, just press it and we'll stop."]],
    q: "What does the radiographer stress?", o: ["the length of the scan", "the need not to move", "the use of the buzzer"], a: 1, m: "signpost", why: "'The most important thing is to keep completely still.'" },
  { id: "lb12", context: "You hear part of a hospital training session about handovers.", speakers: { Trainer: "m" },
    script: [["Trainer", "Now, a lot of you have asked whether handovers should happen at the bedside. The evidence suggests patients like it, they feel more involved. But obviously some information is sensitive, and other patients can hear. So our advice is: do the routine part at the bedside, and step away for anything confidential."]],
    q: "The trainer recommends that handovers should be", o: ["done entirely at the bedside", "done away from patients", "partly done at the bedside"], a: 2, m: "paraphrase", why: "'do the routine part at the bedside, and step away for anything confidential' = partly at the bedside." },
  { id: "lb13", context: "You hear a dietitian talking to a nurse.", speakers: { Dietitian: "f", Nurse: "m" },
    script: [["Dietitian", "I've looked at Mrs Lopez's food chart. She's eating about a quarter of each meal."], ["Nurse", "She says the food's fine, she's just not hungry."], ["Dietitian", "Right. Rather than pushing big meals, let's try small snacks between meals, and I'll prescribe high-calorie drinks, two a day. Could you weigh her twice a week so we can see if it's working?"]],
    q: "What does the dietitian ask the nurse to do?", o: ["encourage larger meals", "monitor the patient's weight", "prescribe supplement drinks"], a: 1, m: "keyword", why: "'Could you weigh her twice a week'. The dietitian prescribes the drinks herself." },
  { id: "lb14", context: "You hear a GP talking to a patient on the phone.", speakers: { GP: "m" },
    script: [["GP", "Your blood test results are back. Your cholesterol is a little high, but your kidney and liver tests are all normal. I don't think you need medication at this point. Let's see what changes to diet and exercise can do, and we'll repeat the test in three months. If it's still high then, we can talk about tablets."]],
    q: "What does the GP decide?", o: ["to start cholesterol medication", "to delay any decision on medication", "to refer the patient to a specialist"], a: 1, m: "paraphrase", why: "'I don't think you need medication at this point… If it's still high then, we can talk about tablets.'" },
  { id: "lb15", context: "You hear a senior nurse talking to a student nurse.", speakers: { Senior: "f" },
    script: [["Senior", "You did really well with Mr Ahmed this morning. Your explanation of the procedure was clear. One thing, though: when he said he was scared, you went straight back to the details of the procedure. Next time, stop and acknowledge the feeling first. Something like 'That sounds frightening', and let him talk."]],
    q: "What does the senior nurse want the student to improve?", o: ["explaining procedures", "responding to the patient's emotions", "checking the patient's understanding"], a: 1, m: "signpost", why: "'One thing, though… acknowledge the feeling first.'" },
  { id: "lb16", context: "You hear a paramedic handing over a patient in the emergency department.", speakers: { Paramedic: "m" },
    script: [["Paramedic", "This is Edna, she's eighty-two. She was found on the floor by her neighbour this morning. She thinks she was there overnight, so maybe ten hours. No head injury that we can see. Her main complaint is pain in the left hip, and the leg's shortened and rotated. We've given her morphine, five milligrams, about twenty minutes ago."]],
    q: "What is the paramedic's main clinical concern?", o: ["a possible head injury", "a possible hip fracture", "an overdose of morphine"], a: 1, m: "keyword", why: "'pain in the left hip, and the leg's shortened and rotated' = classic signs of a hip fracture. A head injury is ruled out." },
  { id: "lb17", context: "You hear a hospital manager talking to staff about a new policy.", speakers: { Manager: "m" },
    script: [["Manager", "From next month, visiting hours will be extended to eight a.m. till eight p.m. We know some of you are worried about this affecting mealtimes. So we're introducing protected mealtimes: between twelve and one, only visitors who are helping a patient to eat will be allowed on the ward."]],
    q: "What concern is the manager responding to?", o: ["staff shortages in the evening", "the impact of visitors on patients' meals", "visitors arriving too early"], a: 1, m: "keyword", why: "'some of you are worried about this affecting mealtimes. So we're introducing protected mealtimes'." },
  { id: "lb18", context: "You hear a speech and language therapist talking to a nurse.", speakers: { SLT: "f" },
    script: [["SLT", "I've assessed Mr Okafor's swallow. He can manage thickened fluids safely, level two, and a soft, bite-sized diet. The important thing is he must be sitting fully upright when he eats, and stay upright for half an hour after. If he starts coughing during meals, stop and let me know straight away."]],
    q: "What must happen if the patient coughs while eating?", o: ["Give thicker fluids.", "Stop feeding and inform the therapist.", "Sit him upright for 30 minutes."], a: 1, m: "keyword", why: "'If he starts coughing during meals, stop and let me know straight away.'" },
  { id: "lb19", context: "You hear two nurses discussing a patient's pain relief.", speakers: { Nurse1: "f", Nurse2: "m" },
    script: [["Nurse1", "Mrs Brown keeps asking for her morphine early. Do you think she's, you know, becoming dependent?"], ["Nurse2", "I doubt it. She's only two days post-op. I think the regular dose just isn't controlling her pain. Her pain score's eight before every dose. I'd ask the doctor to review the prescription rather than make her wait."]],
    q: "What does the second nurse think?", o: ["The patient is becoming addicted.", "The patient's pain is not well managed.", "The patient should wait longer between doses."], a: 1, m: "opinion", why: "'I doubt it… I think the regular dose just isn't controlling her pain.'" },
  { id: "lb20", context: "You hear a midwife talking to new parents before discharge.", speakers: { Midwife: "f" },
    script: [["Midwife", "So, a few things before you go home. The baby should be feeding at least eight times in twenty-four hours. You'll know she's getting enough if she has about six wet nappies a day by day five. The one thing I'd really want you to call us about is if her skin or the whites of her eyes look yellow, especially in the first day or two."]],
    q: "What does the midwife say the parents should contact the unit about?", o: ["fewer than eight feeds a day", "yellowing of the baby's skin or eyes", "the number of wet nappies"], a: 1, m: "signpost", why: "'The one thing I'd really want you to call us about is if her skin or the whites of her eyes look yellow'." },
  { id: "lb21", context: "You hear a nurse educator talking about a new IV pump.", speakers: { Educator: "m" },
    script: [["Educator", "The new pumps will arrive on Monday. Now, they look very similar to the old ones, but the big difference is the drug library. You must select the drug from the library rather than entering the rate manually. That way, the pump will warn you if the dose is outside safe limits. Training sessions are every afternoon this week."]],
    q: "What is the main feature of the new pumps?", o: ["They look different from the old ones.", "They check doses against safe limits.", "They allow manual rate entry."], a: 1, m: "signpost", why: "'the big difference is the drug library… the pump will warn you if the dose is outside safe limits'." },
  { id: "lb22", context: "You hear a doctor explaining test results to a patient.", speakers: { Doctor: "f" },
    script: [["Doctor", "So the scan showed a small kidney stone, about four millimetres. The good news is that stones that size usually pass on their own within a few weeks. I'll give you painkillers, and you should drink plenty of water. If you get a high temperature, though, come back straight away, because that could mean an infection behind the stone."]],
    q: "The doctor expects that the kidney stone will", o: ["need surgery", "pass without treatment", "cause an infection"], a: 1, m: "paraphrase", why: "'stones that size usually pass on their own'." },
  { id: "lb23", context: "You hear a charge nurse talking at the start of a night shift.", speakers: { Charge: "m" },
    script: [["Charge", "We're two nurses down tonight, so I've asked the bank office for cover. Until someone arrives, I'll take bays one and two myself. If you've got a patient who's deteriorating, don't wait to tell me at the next round – call me straight away. And breaks will be staggered, so please check the board."]],
    q: "Why is the charge nurse taking care of two bays?", o: ["because the ward is short-staffed", "because the patients are very ill", "because it is his usual role"], a: 0, m: "keyword", why: "'We're two nurses down tonight… Until someone arrives, I'll take bays one and two'." },
  { id: "lb24", context: "You hear a dentist talking to a patient after a tooth extraction.", speakers: { Dentist: "m" },
    script: [["Dentist", "Right, all done. For the next twenty-four hours, please don't rinse your mouth, because you need the blood clot to stay in place. Avoid hot drinks today, and definitely no smoking. If it bleeds, bite firmly on a clean gauze for twenty minutes. After tomorrow, you can start gentle salt-water rinses."]],
    q: "Why should the patient avoid rinsing?", o: ["to protect the blood clot", "to reduce pain", "to prevent swelling"], a: 0, m: "keyword", why: "'don't rinse your mouth, because you need the blood clot to stay in place'." }
);

OET.listening.partC.push(
  {
    id: "lc3", title: "Interview: telephone triage in general practice", speakers: { Interviewer: "f", "Dr Shah": "m" },
    intro: "You hear an interview with Dr Raj Shah, a GP, about telephone triage.",
    script: [
      ["Interviewer", "Dr Shah, your practice moved to telephone triage for all appointment requests. Why?"],
      ["Dr Shah", "Well, the simple answer is demand. We were turning people away by nine in the morning. With triage, a clinician speaks to everyone first and decides who needs to come in, who can be dealt with on the phone, and who might be better seen by, say, the pharmacist."],
      ["Interviewer", "And has it worked?"],
      ["Dr Shah", "In terms of access, yes. Nobody's told to ring back tomorrow anymore. What I didn't expect, though, was how much more tiring it is. You're making decisions with less information, and you have to listen very carefully, because you can't see the patient."],
      ["Interviewer", "Are there risks?"],
      ["Dr Shah", "Of course. The biggest one, I think, is that patients play down their symptoms on the phone. Older patients especially don't want to be a nuisance. So we've trained staff to ask a final question: 'Is there anything else that's worrying you?' It's amazing how often the real problem comes out at that point."],
      ["Interviewer", "What about patients who find the phone difficult?"],
      ["Dr Shah", "That's a real issue. People who are deaf, or don't speak much English. They can now come to reception and be triaged in person, or use an online form. I'd say the system's fairer now than it was at the start, but it's not perfect."],
      ["Interviewer", "Would you go back to the old system?"],
      ["Dr Shah", "Honestly, no. But I think we need to be careful not to see triage as a way of keeping patients out. It should be about getting them to the right person, not just reducing appointments."]
    ],
    questions: [
      { q: "Why did Dr Shah's practice introduce telephone triage?", o: ["to reduce costs", "because it couldn't meet demand", "because patients requested it"], a: 1, m: "keyword", why: "'the simple answer is demand. We were turning people away'." },
      { q: "What surprised Dr Shah about telephone triage?", o: ["how much more demanding it is", "how quickly patients accepted it", "how few patients needed to come in"], a: 0, m: "signpost", why: "'What I didn't expect, though, was how much more tiring it is.'" },
      { q: "According to Dr Shah, the main risk of telephone triage is that", o: ["clinicians make too many decisions", "patients may not reveal how unwell they are", "older patients refuse to use the phone"], a: 1, m: "paraphrase", why: "'patients play down their symptoms on the phone' = may not reveal how unwell they are." },
      { q: "Why does he mention the question 'Is there anything else that's worrying you?'", o: ["to show how staff uncover important problems", "to criticise staff training", "to explain why calls take longer"], a: 0, m: "purpose", why: "'It's amazing how often the real problem comes out at that point.'" },
      { q: "How does Dr Shah describe the system for patients who find the phone difficult?", o: ["completely fair", "improved but still imperfect", "unchanged since the start"], a: 1, m: "opinion", why: "'fairer now than it was at the start, but it's not perfect'." },
      { q: "What is Dr Shah's view about the purpose of triage?", o: ["It should mainly reduce appointments.", "It should direct patients to appropriate care.", "It should replace face-to-face care."], a: 1, m: "opinion", why: "'It should be about getting them to the right person, not just reducing appointments.'" }
    ]
  },
  {
    id: "lc4", title: "Interview: advance care planning", speakers: { Interviewer: "m", "Sister Moore": "f" },
    intro: "You hear an interview with Anne Moore, a palliative care nurse, about advance care planning.",
    script: [
      ["Interviewer", "Anne, what exactly is advance care planning?"],
      ["Sister Moore", "It's a conversation, really, about what matters to someone and what care they would or wouldn't want if they became seriously ill and couldn't speak for themselves. It can include where they'd like to die, though that's only one part of it."],
      ["Interviewer", "When should these conversations happen?"],
      ["Sister Moore", "Ideally, much earlier than they usually do. Too often, we're having them in a crisis, in the emergency department at two in the morning. That's the worst possible time. People are frightened, families are exhausted, and decisions get rushed."],
      ["Interviewer", "Why do clinicians avoid them?"],
      ["Sister Moore", "There's a fear of taking away hope. Doctors in particular worry that patients will think they're giving up on them. But actually, in my experience, most patients are relieved. Many have been thinking about it for months and didn't know how to bring it up."],
      ["Interviewer", "What's your advice for starting the conversation?"],
      ["Sister Moore", "Start with the person, not the medical options. I often ask, 'What's most important to you right now?' The answers can be surprising. One man told me all he wanted was to see his garden. That shaped everything we did."],
      ["Interviewer", "Do plans ever change?"],
      ["Sister Moore", "All the time, and that's fine. A plan isn't a contract. It should be reviewed whenever someone's situation changes. The danger is when a plan written two years ago is treated as the final word."]
    ],
    questions: [
      { q: "How does Anne describe advance care planning?", o: ["mainly a decision about place of death", "a discussion about a person's values and wishes", "a legal document"], a: 1, m: "paraphrase", why: "'a conversation… about what matters to someone… where they'd like to die… only one part of it'." },
      { q: "What problem does Anne identify with the timing of these conversations?", o: ["They often happen at a moment of crisis.", "They take too long.", "They happen too early."], a: 0, m: "keyword", why: "'Too often, we're having them in a crisis… That's the worst possible time.'" },
      { q: "Why, according to Anne, do doctors avoid these conversations?", o: ["They lack training.", "They fear patients will lose hope.", "They have too little time."], a: 1, m: "keyword", why: "'There's a fear of taking away hope.'" },
      { q: "How do most patients react, in Anne's experience?", o: ["with anger", "with relief", "with confusion"], a: 1, m: "signpost", why: "'But actually, in my experience, most patients are relieved.'" },
      { q: "Anne tells the story about the man and his garden to show that", o: ["patients' priorities can guide care", "patients often have unrealistic wishes", "gardens help recovery"], a: 0, m: "purpose", why: "'That shaped everything we did.'" },
      { q: "What warning does Anne give about care plans?", o: ["They should never be changed.", "Old plans may not reflect current wishes.", "They should be signed by a lawyer."], a: 1, m: "opinion", why: "'The danger is when a plan written two years ago is treated as the final word.'" }
    ]
  },
  {
    id: "lc5", title: "Presentation: malnutrition in hospital", speakers: { "Dr Evans": "f" },
    intro: "You hear a presentation by a dietitian, Dr Claire Evans, about malnutrition in hospital patients.",
    script: [
      ["Dr Evans", "Good morning. I want to start with a figure that surprises most people: around one in three patients admitted to hospital is already malnourished or at risk. And many leave hospital in a worse nutritional state than when they arrived."],
      ["Dr Evans", "Why does this happen? Partly, it's the illness itself – infection and surgery increase the body's needs just when appetite falls. But there are also practical reasons. Patients miss meals because they're away for tests. Trays are left out of reach. And, frankly, nobody notices that the food's gone back untouched."],
      ["Dr Evans", "The consequences are serious: slower wound healing, more infections, more falls and longer stays. Malnutrition also weakens muscles, including the ones we use for breathing and coughing."],
      ["Dr Evans", "So what works? Screening on admission is essential, but it's only useful if it leads to action. On our wards, we found that screening rates were high, over ninety per cent, but fewer than half of those at risk had a care plan. That's the gap we've focused on."],
      ["Dr Evans", "We introduced a red tray system for patients who need help or monitoring, and protected mealtimes. The single change that made the biggest difference, though, was involving volunteers to help at mealtimes. Nurses simply didn't have time to help everyone eat."],
      ["Dr Evans", "Our results so far are encouraging: food waste is down and weight loss during admission has reduced. But I'd caution against seeing this as a quick fix. It needs sustained commitment, and it needs to be everyone's job, not just the dietitian's."]
    ],
    questions: [
      { q: "What does Dr Evans say about patients' nutrition when they leave hospital?", o: ["It has usually improved.", "It is often worse than on admission.", "It is rarely assessed."], a: 1, m: "keyword", why: "'many leave hospital in a worse nutritional state than when they arrived'." },
      { q: "Which practical reason for malnutrition does she mention?", o: ["poor quality food", "patients not being present at mealtimes", "patients refusing to eat"], a: 1, m: "paraphrase", why: "'Patients miss meals because they're away for tests.'" },
      { q: "Why does she mention breathing and coughing?", o: ["to show that malnutrition affects muscle strength", "to explain why patients get infections", "to describe symptoms of malnutrition"], a: 0, m: "purpose", why: "'Malnutrition also weakens muscles, including the ones we use for breathing and coughing.'" },
      { q: "What problem did her team find with screening?", o: ["Too few patients were screened.", "Screening did not often lead to a care plan.", "The screening tool was inaccurate."], a: 1, m: "signpost", why: "'screening rates were high… but fewer than half of those at risk had a care plan. That's the gap'." },
      { q: "Which change had the greatest effect?", o: ["red trays", "protected mealtimes", "volunteers helping at mealtimes"], a: 2, m: "distractor", why: "'The single change that made the biggest difference, though, was involving volunteers'. Red trays and protected mealtimes come first, as distractors." },
      { q: "How does Dr Evans view the results?", o: ["as positive but requiring long-term effort", "as disappointing", "as proof the problem is solved"], a: 0, m: "opinion", why: "'encouraging… But I'd caution against seeing this as a quick fix. It needs sustained commitment'." }
    ]
  },
  {
    id: "lc6", title: "Presentation: noise and sleep on hospital wards", speakers: { "Mr Clarke": "m" },
    intro: "You hear a presentation by a nurse researcher, Daniel Clarke, about sleep in hospital.",
    script: [
      ["Mr Clarke", "Hello everyone. Ask any patient what was worst about their hospital stay, and many will say the same thing: they couldn't sleep. We tend to treat this as a minor complaint, but sleep deprivation affects pain, mood, healing and even the risk of delirium in older patients."],
      ["Mr Clarke", "We measured noise levels on three wards over a month. At night, noise regularly reached levels comparable to a busy office. The main sources weren't what we expected. We assumed it would be other patients, but actually the biggest culprits were staff conversations and equipment alarms."],
      ["Mr Clarke", "Now, alarms are important, obviously. But many of them were for things that didn't need immediate attention, like an infusion finishing. We worked with the pharmacy team so that some infusions were timed to finish before eleven p.m."],
      ["Mr Clarke", "We also introduced a 'quiet time' from eleven till six: lights dimmed, conversations moved away from the bays, and observations grouped together where it was safe, so patients weren't woken several times."],
      ["Mr Clarke", "Patients were offered eye masks and earplugs. Interestingly, take-up of earplugs was low – many patients said they were worried they wouldn't hear if someone needed them."],
      ["Mr Clarke", "After three months, patients' sleep ratings improved significantly. What pleased me most, though, was the staff response. Many said they hadn't realised how much noise they were making, and the changes are now just part of the culture. Of course, the real test is whether they last."]
    ],
    questions: [
      { q: "Why does Mr Clarke mention delirium?", o: ["to show that poor sleep can have serious effects", "to explain why older patients are noisy", "to describe the aim of his study"], a: 0, m: "purpose", why: "He's showing that lack of sleep is not 'a minor complaint'." },
      { q: "What did the study find about the main sources of noise?", o: ["Other patients were the main cause.", "Staff and equipment were the main causes.", "Visitors made most of the noise."], a: 1, m: "signpost", why: "'We assumed it would be other patients, but actually the biggest culprits were staff conversations and equipment alarms.'" },
      { q: "Why did the team work with the pharmacy?", o: ["to reduce the use of sleeping tablets", "to avoid infusion alarms during the night", "to change the types of drugs used"], a: 1, m: "keyword", why: "'some infusions were timed to finish before eleven p.m.' so alarms wouldn't sound at night." },
      { q: "What change was made to observations?", o: ["They were stopped at night.", "They were carried out together when safe.", "They were done by patients themselves."], a: 1, m: "paraphrase", why: "'observations grouped together where it was safe'." },
      { q: "Why did few patients use earplugs?", o: ["They were uncomfortable.", "They feared missing important sounds.", "They were not offered to everyone."], a: 1, m: "keyword", why: "'worried they wouldn't hear if someone needed them'." },
      { q: "What pleased Mr Clarke most?", o: ["the improvement in sleep ratings", "the reaction of staff", "the reduction in alarms"], a: 1, m: "signpost", why: "'What pleased me most, though, was the staff response.'" }
    ]
  }
);
