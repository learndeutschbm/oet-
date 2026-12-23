// Listening Part A consultations 36–40.
window.OET = window.OET || {};
OET.listening.partA.push(
  { id: "la36", title: "Consultation: child with diarrhoea and vomiting", speakers: { Nurse: "f", Mother: "f" },
    intro: "You hear a nurse talking to the mother of a 2-year-old boy, Oscar, in a children's assessment unit. Complete the notes.",
    script: [
      ["Nurse", "Hello. So Oscar's been poorly with his tummy?"],
      ["Mother", "Yes, since yesterday afternoon. He's been sick six times, and he's had diarrhoea, maybe eight times. It's very watery."],
      ["Nurse", "Any blood in the diarrhoea?"],
      ["Mother", "No, I checked. No blood."],
      ["Nurse", "Is he drinking?"],
      ["Mother", "He takes little sips, but he brings most of it back up. He's had, um, only two wet nappies since last night. Usually it's about six."],
      ["Nurse", "That's important. Is he more sleepy than usual?"],
      ["Mother", "He's quieter, but he's watching his cartoons. He did cry with no tears this morning, which scared me."],
      ["Nurse", "Has anyone else been ill?"],
      ["Mother", "Two children at his nursery had a sickness bug last week."],
      ["Nurse", "OK. He's mildly to moderately dehydrated. We'll try oral rehydration solution – five mils every five minutes from a syringe. Small amounts are less likely to make him sick. If he can't keep it down, we may need to give fluids through a tube. Please keep him off nursery for forty-eight hours after the last episode."]],
    notes: OET.NT([
      ["History", [
        ["Onset:", "", ["yesterday afternoon"], "keyword", "'since yesterday afternoon'."],
        ["Vomiting:", "times", ["6", "six"], "predict", "'He's been sick six times'."],
        ["Diarrhoea: approx.", "times, watery", ["8", "eight"], "predict", "'maybe eight times'."],
        ["No", "in stool", ["blood"], "keyword", "'No blood.'"]]],
      ["Hydration", [
        ["Takes small", "but vomits", ["sips"], "keyword", "'He takes little sips'."],
        ["Wet nappies since last night:", "(usually 6)", ["2", "two"], "distractor", "'only two wet nappies… Usually it's about six.'"],
        ["Crying with no", "", ["tears"], "keyword", "'cry with no tears'."],
        ["Alert:", "", ["watching cartoons", "watching tv", "quieter but alert"], "keyword", "'he's watching his cartoons'."]]],
      ["Contacts", [
        ["Contacts at", "with sickness bug", ["nursery"], "keyword", "'Two children at his nursery'."]]],
      ["Plan", [
        ["Oral rehydration solution", "ml every 5 minutes", ["5", "five"], "predict", "'five mils every five minutes'."],
        ["If not tolerated: fluids via", "", ["tube", "a tube", "nasogastric tube"], "keyword", "'give fluids through a tube'."],
        ["Exclude from nursery for", "after last episode", ["48 hours", "forty-eight hours"], "predict", "'for forty-eight hours'."]]]]) },

  { id: "la37", title: "Consultation: glaucoma eye drops", speakers: { Optometrist: "m", Patient: "f" },
    intro: "You hear an optometrist talking to a patient, Mrs Ruth Bailey, about her glaucoma treatment. Complete the notes.",
    script: [
      ["Optometrist", "Mrs Bailey, how are you getting on with the eye drops?"],
      ["Patient", "Not very well, to be honest. They make my eyes red and sore. And I find it hard to get them in – my hands shake a bit."],
      ["Optometrist", "How often are you managing to use them?"],
      ["Patient", "They're supposed to be every night. I'd say I miss maybe two or three nights a week."],
      ["Optometrist", "Have you noticed any changes in your vision?"],
      ["Patient", "I've been bumping into door frames on my left side. My daughter noticed it first."],
      ["Optometrist", "That's important. Do you still drive?"],
      ["Patient", "Only short trips, to the shops."],
      ["Optometrist", "Today your eye pressure is twenty-six in the left eye, and the field test shows some loss on that side. The pressure is higher than we'd like, probably because of the missed doses. There's a device called an eye drop guide that can help you aim. I'll also ask the hospital about preservative-free drops, which can be less irritating. Because of the field loss, please don't drive until the hospital has reviewed you – and you must inform the licensing authority."],
      ["Patient", "Oh dear. My husband can drive me, I suppose."]],
    notes: OET.NT([
      ["Drops", [
        ["Side effects: red and", "eyes", ["sore"], "keyword", "'They make my eyes red and sore.'"],
        ["Difficulty instilling – hand", "", ["tremor", "shake", "shaking"], "paraphrase", "'my hands shake a bit'."],
        ["Prescribed every", "", ["night", "evening"], "keyword", "'supposed to be every night'."],
        ["Missed approx.", "nights/week", ["2-3", "2 or 3", "two or three"], "predict", "'two or three nights a week'."]]],
      ["Symptoms", [
        ["Bumping into door frames on", "side", ["left", "l"], "keyword", "'on my left side'."],
        ["First noticed by", "", ["daughter", "her daughter"], "keyword", "'My daughter noticed it first.'"],
        ["Drives", "only", ["short trips", "to the shops"], "keyword", "'Only short trips'."]]],
      ["Findings", [
        ["Left eye pressure:", "", ["26", "twenty-six"], "scanNum", "'twenty-six in the left eye'."],
        ["Visual", "loss on left", ["field"], "keyword", "'the field test shows some loss'."]]],
      ["Plan", [
        ["Eye drop", "to aid aim", ["guide"], "keyword", "'an eye drop guide'."],
        ["Ask hospital about", "drops", ["preservative-free", "preservative free"], "exact", "'preservative-free drops'."],
        ["Stop driving; inform", "", ["licensing authority", "the licensing authority", "dvla"], "keyword", "'inform the licensing authority'."]]]]) },

  { id: "la38", title: "Consultation: sports concussion", speakers: { Doctor: "f", Patient: "m" },
    intro: "You hear a sports medicine doctor talking to a patient, Mr Ethan Price, a rugby player. Complete the notes.",
    script: [
      ["Doctor", "Ethan, you took a knock in Saturday's match?"],
      ["Patient", "Yeah, a tackle went wrong and my head hit his knee. I was dazed for, I don't know, maybe thirty seconds. The coach took me off."],
      ["Doctor", "Did you lose consciousness?"],
      ["Patient", "The lads say no. I don't remember the tackle itself, though. Just being on the ground."],
      ["Doctor", "How have you felt since?"],
      ["Patient", "Headaches every day. They're worse when I'm looking at my phone or laptop. And I feel a bit foggy. I'm a student, and I couldn't concentrate in my lecture yesterday."],
      ["Doctor", "Any nausea?"],
      ["Patient", "Felt sick on Saturday night, but that's gone."],
      ["Doctor", "Is this your first concussion?"],
      ["Patient", "Second. I had one last season, in October."],
      ["Doctor", "OK. This is a concussion. For the next forty-eight hours, rest your brain as well as your body – limit screen time. Then you can start light activity like walking, as long as symptoms don't get worse. No contact training or matches for at least twenty-one days, and only once you're symptom-free. Because this is your second one in a year, I'd like you to see the neurologist before you return to playing."]],
    notes: OET.NT([
      ["Injury", [
        ["Head struck opponent's", "", ["knee"], "keyword", "'my head hit his knee'."],
        ["Dazed for approx.", "", ["30 seconds", "thirty seconds"], "predict", "'maybe thirty seconds'."],
        ["No LOC; amnesia for the", "", ["tackle", "the tackle"], "keyword", "'I don't remember the tackle itself'."]]],
      ["Symptoms", [
        ["Daily headaches, worse with", "", ["screens", "screen use", "phone or laptop", "looking at screens"], "paraphrase", "'when I'm looking at my phone or laptop'."],
        ["Feels", "", ["foggy"], "keyword", "'I feel a bit foggy'."],
        ["Poor concentration (", ")", ["student", "university student"], "keyword", "'I'm a student'."],
        ["Nausea Saturday night – now", "", ["resolved", "gone"], "keyword", "'that's gone'."]]],
      ["History", [
        ["Previous concussion:", "last season", ["october"], "keyword", "'last season, in October'."]]],
      ["Plan", [
        ["Relative rest for", "", ["48 hours", "forty-eight hours"], "predict", "'For the next forty-eight hours'."],
        ["Then light activity such as", "", ["walking"], "keyword", "'light activity like walking'."],
        ["No contact for at least", "", ["21 days", "twenty-one days"], "predict", "'at least twenty-one days'."],
        ["Refer to", "before return to play", ["neurologist", "neurology"], "keyword", "'see the neurologist'."]]]]) },

  { id: "la39", title: "Consultation: anxiety and panic attacks", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear a GP talking to a patient, Ms Mia Clarke, about panic attacks. Complete the notes.",
    script: [
      ["Doctor", "Ms Clarke, what's been happening?"],
      ["Patient", "I've been having these... episodes. My heart pounds, I can't breathe, and I feel like I'm going to die. The first one was on a train, about two months ago."],
      ["Doctor", "That sounds very frightening. How often do they happen now?"],
      ["Patient", "Two or three times a week. They last about ten minutes."],
      ["Doctor", "Is there anything that triggers them?"],
      ["Patient", "Crowded places, mostly. I've stopped taking the train – I drive to work now, which takes twice as long. And I've started avoiding the supermarket."],
      ["Doctor", "Have you had any big changes or stress recently?"],
      ["Patient", "I got promoted in the spring. More responsibility. I'm managing a team of twelve now."],
      ["Doctor", "How much caffeine do you have?"],
      ["Patient", "Quite a lot. Maybe six coffees a day."],
      ["Doctor", "That could be making things worse. From what you describe, these sound like panic attacks. They're not dangerous, even though they feel terrible. I'd suggest cutting down caffeine gradually, and I'll refer you for cognitive behavioural therapy. There's also a breathing technique I'll show you to use during an attack. Let's review in four weeks."]],
    notes: OET.NT([
      ["Episodes", [
        ["Symptoms: pounding heart, breathlessness, fear of", "", ["dying", "death"], "keyword", "'I feel like I'm going to die'."],
        ["First episode on a", "", ["train"], "keyword", "'The first one was on a train'."],
        ["Started approx.", "ago", ["2 months", "two months"], "predict", "'about two months ago'."],
        ["Frequency:", "per week", ["2-3", "2 or 3", "two or three"], "predict", "'Two or three times a week.'"],
        ["Each lasts approx.", "", ["10 minutes", "ten minutes"], "predict", "'They last about ten minutes.'"]]],
      ["Triggers & avoidance", [
        ["Triggered by", "", ["crowded places", "crowds"], "keyword", "'Crowded places, mostly.'"],
        ["Now drives to work instead of taking the", "", ["train"], "keyword", "'I've stopped taking the train'."],
        ["Also avoiding the", "", ["supermarket"], "keyword", "'avoiding the supermarket'."]]],
      ["Background", [
        ["Recent", "– manages team of 12", ["promotion"], "keyword", "'I got promoted in the spring.'"],
        ["Coffee:", "per day", ["6", "six"], "predict", "'Maybe six coffees a day.'"]]],
      ["Plan", [
        ["Refer for", "", ["cbt", "cognitive behavioural therapy"], "keyword", "'cognitive behavioural therapy'."],
        ["Review in", "", ["4 weeks", "four weeks"], "predict", "'review in four weeks'."]]]]) },

  { id: "la40", title: "Consultation: hearing loss", speakers: { Audiologist: "f", Patient: "m" },
    intro: "You hear an audiologist talking to a patient, Mr Barry Cole, about his hearing. Complete the notes.",
    script: [
      ["Audiologist", "Mr Cole, your GP referred you about your hearing?"],
      ["Patient", "Well, my wife says I have the TV too loud. I don't think it's that bad, but I do struggle in restaurants – all the background noise."],
      ["Audiologist", "How long have you noticed it?"],
      ["Patient", "A couple of years, maybe. It's got worse."],
      ["Audiologist", "Is one ear worse than the other?"],
      ["Patient", "The right, I think. I always put the phone to my left ear."],
      ["Audiologist", "Any ringing or buzzing?"],
      ["Patient", "Yes, a high-pitched ringing, mostly at night when it's quiet."],
      ["Audiologist", "Any dizziness, or pain, or discharge?"],
      ["Patient", "No, none of that."],
      ["Audiologist", "What did you do for work?"],
      ["Patient", "I worked in a factory for thirty-five years. Very noisy. We didn't wear ear protection back then."],
      ["Audiologist", "That's likely contributed. Your hearing test shows a high-frequency hearing loss in both ears, worse on the right. I'd recommend hearing aids for both ears. They're quite discreet now. We'll take impressions today and fit them in about three weeks. It takes a few weeks to get used to them, so wear them for a few hours a day at first."]],
    notes: OET.NT([
      ["Symptoms", [
        ["Wife reports TV is too", "", ["loud"], "keyword", "'I have the TV too loud'."],
        ["Difficulty hearing in", "(background noise)", ["restaurants"], "keyword", "'I do struggle in restaurants'."],
        ["Duration:", "", ["a couple of years", "2 years", "couple of years"], "keyword", "'A couple of years, maybe.'"],
        ["Worse ear:", "", ["right", "r"], "keyword", "'The right, I think.'"],
        ["High-pitched", "", ["ringing", "tinnitus"], "keyword", "'a high-pitched ringing'."],
        ["Tinnitus worse at", "", ["night"], "keyword", "'mostly at night'."]]],
      ["History", [
        ["Worked in a factory for", "", ["35 years", "thirty-five years"], "predict", "'for thirty-five years'."],
        ["No ear", "used", ["protection"], "keyword", "'We didn't wear ear protection'."]]],
      ["Results & plan", [
        ["Hearing loss type:", "", ["high-frequency", "high frequency"], "keyword", "'a high-frequency hearing loss'."],
        ["Recommended:", "", ["bilateral hearing aids", "hearing aids", "hearing aids for both ears"], "keyword", "'hearing aids for both ears'."],
        ["Fitting in approx.", "", ["3 weeks", "three weeks"], "predict", "'in about three weeks'."],
        ["Initially wear for", "a day", ["a few hours", "few hours"], "keyword", "'a few hours a day at first'."]]]]) }
);
