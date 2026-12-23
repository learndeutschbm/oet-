// OET Speaking role-play cards. The app reads the patient's lines aloud
// so you can practise alone.
window.OET = window.OET || {};
OET.speaking = {
  criteria: {
    linguistic: [
      ["Intelligibility", "Clear pronunciation, stress and rhythm. The patient understands you without effort."],
      ["Fluency", "Even pace, not too fast, few long pauses or fillers (umm, aah)."],
      ["Appropriateness of language", "Lay words for patients (high blood pressure, not hypertension). Polite, suitable register."],
      ["Resources of grammar & expression", "A range of sentence structures and vocabulary, used accurately."]
    ],
    clinical: [
      ["Relationship building", "Greet, introduce yourself, show respect and empathy, be non-judgemental."],
      ["Understanding the patient's perspective", "Ask about their ideas, concerns and expectations (ICE). Pick up on cues."],
      ["Providing structure", "Signpost: 'First I'd like to…, then…'. Logical order. Summarise."],
      ["Information gathering", "Open questions first, then closed. Don't interrupt. Clarify and summarise."],
      ["Information giving", "Check what they know first. Small chunks. Check understanding (teach-back)."]
    ]
  },
  phrases: {
    "Opening": ["Hello, my name is … and I'm one of the nurses here. Could you confirm your full name for me?", "What can I help you with today?", "I understand you're here about … Is that right?"],
    "Empathy": ["That must be really worrying for you.", "I can see why you'd feel that way.", "It's completely understandable to be anxious about this.", "Thank you for telling me that."],
    "Patient's perspective (ICE)": ["What do you think might be causing it?", "Is there anything in particular that's worrying you?", "What were you hoping we could do for you today?", "How is this affecting your daily life?"],
    "Structure / signposting": ["First, I'd like to ask a few questions, and then I'll explain the options.", "Moving on to your medication…", "So, just to summarise what we've discussed…"],
    "Information giving": ["Can I check what you already know about …?", "In simple terms, this means…", "Does that make sense so far?", "Just so I know I've explained it clearly, could you tell me what you'll do when you get home?"],
    "Persuading / reluctant patient": ["I respect that it's your decision. Can I explain why it's important?", "Many patients feel the same at first, but…", "What would make it easier for you?", "How about we try … and review it in a week?"],
    "Closing": ["Do you have any other questions?", "If … happens, please contact us straight away.", "Thank you for your time. Take care."]
  },
  cards: [
    { id: "s1", g: "m", profession: "Nursing", title: "Post-op pain relief refusal", setting: "Surgical ward",
      candidate: ["You are talking to a 60-year-old patient, day 1 after abdominal surgery, who is refusing morphine.", "Find out why the patient is refusing pain relief.", "Explain why good pain control matters after surgery (breathing, coughing, mobilising, preventing clots/chest infection).", "Reassure about addiction concerns: short-term use under supervision is low risk.", "Suggest options: regular paracetamol, morphine as needed, PCA pump; tell the nurse when pain starts, don't wait."],
      patient: { brief: "You are in pain (7/10) but refuse morphine. Your brother had an addiction problem. You think pain is normal and you should 'tough it out'. Accept pain relief if reassured.",
        lines: ["I'm fine, really. I don't want any of that strong stuff.", "My brother got hooked on painkillers. I'm not going down that road.", "Isn't pain just part of surgery? I can cope.", "Well… it does hurt when I cough. Does that matter?", "So how long would I need to take it?", "All right, I'll try it if you think it's best."] } },
    { id: "s2", g: "f", profession: "Nursing", title: "New diagnosis: type 2 diabetes", setting: "Community clinic",
      candidate: ["The patient (45) has just been diagnosed with type 2 diabetes and is upset.", "Find out what the patient knows about diabetes.", "Explain the condition simply (body doesn't use sugar properly).", "Discuss lifestyle changes: diet, activity, weight.", "Explain monitoring and follow-up. Address the concern about insulin injections."],
      patient: { brief: "You are shocked and worried you'll need injections like your aunt, who lost a foot. You eat takeaway often as you work long hours.",
        lines: ["I can't believe this. I feel fine.", "My aunt had diabetes. She ended up losing her foot.", "Does this mean I'll have to inject myself every day?", "I work twelve-hour days. I don't have time to cook.", "What can I actually eat?", "OK, that sounds manageable. When do I come back?"] } },
    { id: "s3", g: "m", profession: "Nursing", title: "Discharge with warfarin", setting: "Medical ward",
      candidate: ["The patient (70) is going home on warfarin for the first time.", "Explain why warfarin has been prescribed (prevent clots/stroke).", "Explain the importance of regular INR blood tests.", "Advise on bleeding signs, other medicines (avoid ibuprofen/aspirin), alcohol and diet consistency.", "Check understanding using teach-back."],
      patient: { brief: "You enjoy a few glasses of wine and take ibuprofen for arthritis. You find the information overwhelming.",
        lines: ["The doctor said something about thinning my blood?", "Blood tests? How often? I live quite far from the clinic.", "I usually take ibuprofen for my knees. Is that OK?", "And I like a glass of wine with dinner.", "There's so much to remember.", "Could you write it all down for me?"] } },
    { id: "s4", g: "f", profession: "Nursing", title: "Worried parent: child with fever", setting: "Emergency department",
      candidate: ["You are talking to the parent of a 2-year-old with a fever (38.6°C) who has been assessed and can go home.", "Find out the parent's concerns.", "Explain that fever is the body's way of fighting infection and is usually not dangerous.", "Advise on fluids, paracetamol/ibuprofen dosing by weight, light clothing.", "Explain warning signs: rash not fading under a glass, floppy, difficult breathing, fewer wet nappies, fit."],
      patient: { brief: "You are anxious because your neighbour's child had meningitis. You want antibiotics and to stay in hospital.",
        lines: ["Shouldn't she stay in overnight? She's so hot.", "My neighbour's little boy had meningitis. It started just like this.", "Can't you just give her antibiotics to be safe?", "How will I know if it's getting serious?", "What's the glass test?", "OK. I feel a bit better knowing what to look for."] } },
    { id: "s5", g: "m", profession: "Nursing", title: "Smoking cessation before surgery", setting: "Pre-admission clinic",
      candidate: ["The patient (52) is having a hip replacement in 6 weeks and smokes 20 a day.", "Find out the patient's smoking history and attitude to quitting.", "Explain the benefits of stopping before surgery (healing, infection, anaesthetic risks).", "Discuss support: nicotine replacement, quit services.", "Negotiate a realistic plan."],
      patient: { brief: "You've tried quitting twice. Smoking helps your stress. You are a bit defensive.",
        lines: ["Everyone's always telling me to quit.", "I've tried twice. It doesn't work for me.", "It's the only thing that calms me down.", "What's it got to do with my hip anyway?", "Patches? Do they actually work?", "Maybe I could try cutting down first?"] } },
    { id: "s6", g: "f", profession: "Medicine", title: "Explaining a CT scan", setting: "Outpatient clinic",
      candidate: ["The patient (38) has frequent headaches and is anxious. You want to request a CT scan to rule out other causes, although you think it's likely a tension headache.", "Find out the patient's concerns.", "Explain why the scan is being done and what it involves.", "Reassure while being honest.", "Discuss lifestyle factors: stress, screen time, sleep, painkiller overuse."],
      patient: { brief: "You are convinced you have a brain tumour after reading online. You take painkillers almost every day.",
        lines: ["I've read about brain tumours online. These are the symptoms, aren't they?", "Why do I need a scan if you don't think it's serious?", "Is the scan dangerous? Is it like an MRI?", "I take painkillers most days, they're the only thing that helps.", "What do you mean they could make it worse?", "OK, I'll try to cut down."] } },
    { id: "s7", g: "m", profession: "Medicine", title: "High blood pressure: reluctant to take tablets", setting: "General practice",
      candidate: ["The patient (55) has had high BP readings (160/100) on three occasions.", "Explain the diagnosis and risks (stroke, heart attack, kidney damage).", "Find out why the patient is reluctant to start medication.", "Discuss lifestyle changes: salt, alcohol, exercise, weight.", "Recommend starting medication and arrange follow-up."],
      patient: { brief: "You feel completely well and don't want to be 'on pills for life'. You'd prefer natural remedies.",
        lines: ["But I feel perfectly healthy.", "Once you start these tablets, you're on them forever, aren't you?", "I'd rather try something natural, like garlic.", "What kind of side effects are there?", "If I lose weight, could I come off them?", "All right, I'll give them a try."] } },
    { id: "s8", g: "f", profession: "Nursing", title: "Fall prevention at home", setting: "Community visit",
      candidate: ["The patient (79) lives alone and has fallen twice this month.", "Find out about the falls and the home environment.", "Suggest safety measures: remove rugs, night lights, grab rails, footwear.", "Discuss a personal alarm.", "Address the patient's fear of losing independence."],
      patient: { brief: "You are proud and independent. You worry that admitting to falls means being 'put in a home'.",
        lines: ["It was nothing, I just tripped on the rug.", "I've lived here forty years. I'm not changing everything now.", "You're not going to send me to a nursing home, are you?", "Those alarm things are for old people.", "Well… I suppose a light in the hallway would help.", "If it keeps me in my own house, I'll think about it."] } },
    { id: "s9", g: "f", profession: "Nursing", title: "Breastfeeding difficulties", setting: "Postnatal ward",
      candidate: ["The new mother (29) is finding breastfeeding painful and wants to switch to formula.", "Find out about the problem.", "Explain that pain often means the latch needs adjusting.", "Explain benefits of breastfeeding, without making her feel guilty.", "Offer support: lactation consultant, positions; respect her choice."],
      patient: { brief: "You are exhausted and your nipples are sore. Your mother says formula is just as good. You feel like a failure.",
        lines: ["It just hurts so much. I can't do this.", "My mum fed all of us with formula and we're fine.", "I feel like I'm failing already.", "What do you mean by the latch?", "Could someone show me?", "OK, I'll try one more day with some help."] } },
    { id: "s10", g: "m", profession: "Medicine", title: "Antibiotics request for a cold", setting: "General practice",
      candidate: ["The patient (32) has a viral upper respiratory infection for 4 days and wants antibiotics.", "Find out the patient's expectations and concerns.", "Explain why antibiotics won't help a viral infection, and resistance.", "Advise on symptom relief and expected duration (7–10 days, cough up to 3 weeks).", "Explain when to come back (safety-netting)."],
      patient: { brief: "You have an important presentation at work next week. Last time a doctor gave you antibiotics and you got better.",
        lines: ["I just need some antibiotics to clear this up.", "Last year the doctor gave me some and I got better straight away.", "I've got a huge presentation next week. I can't be ill.", "So what am I supposed to do?", "How long will this last?", "And if it gets worse?"] } }
  ]
};
