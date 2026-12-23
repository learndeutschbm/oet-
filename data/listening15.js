// Listening Part A consultations 41–45.
window.OET = window.OET || {};
OET.listening.partA.push(
  { id: "la41", title: "Consultation: headache red flags", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear an emergency doctor talking to a patient, Ms Karen Doyle, about a sudden headache. Complete the notes.",
    script: [
      ["Doctor", "Ms Doyle, tell me about the headache."],
      ["Patient", "It came on suddenly at the gym, about three hours ago. I was lifting weights and it felt like I'd been hit on the back of the head."],
      ["Doctor", "How quickly did it reach its worst?"],
      ["Patient", "Instantly. Within seconds. It's the worst headache I've ever had – and I get migraines, so I know headaches."],
      ["Doctor", "Is it like your usual migraines?"],
      ["Patient", "No, completely different. My migraines are on one side and build up slowly."],
      ["Doctor", "Any vomiting? Neck stiffness?"],
      ["Patient", "I was sick once in the car. And my neck feels stiff."],
      ["Doctor", "Does light bother you?"],
      ["Patient", "Yes, it's horrible."],
      ["Doctor", "Any medical problems? Blood pressure?"],
      ["Patient", "My blood pressure's a bit high, but I'm not on anything. I smoke ten a day."],
      ["Doctor", "OK. Because the headache came on so suddenly and is so severe, I need to rule out bleeding around the brain. I'm going to arrange an urgent CT scan now. If that's normal, we may need to do a lumbar puncture. I'll give you some pain relief and anti-sickness medication in the meantime."]],
    notes: OET.NT([
      ["Onset", [
        ["Sudden onset at the", "", ["gym"], "keyword", "'It came on suddenly at the gym'."],
        ["Approx.", "ago", ["3 hours", "three hours"], "predict", "'about three hours ago'."],
        ["Activity:", "", ["lifting weights", "weightlifting"], "keyword", "'I was lifting weights'."],
        ["Site:", "of head", ["back", "the back"], "keyword", "'hit on the back of the head'."],
        ["Peak intensity within", "", ["seconds"], "keyword", "'Within seconds.'"]]],
      ["Comparison", [
        ["Usual migraines: one-sided and build", "", ["slowly", "up slowly", "gradually"], "keyword", "'build up slowly'."]]],
      ["Associated", [
        ["Vomited", "", ["once", "1 time", "one time"], "keyword", "'I was sick once in the car.'"],
        ["Neck", "", ["stiffness", "stiff"], "keyword", "'my neck feels stiff'."],
        ["", "(light sensitivity)", ["photophobia"], "paraphrase", "'Does light bother you? Yes'."]]],
      ["Background & plan", [
        ["High BP – not on", "", ["treatment", "medication", "anything"], "keyword", "'I'm not on anything'."],
        ["Smokes", "per day", ["10", "ten"], "predict", "'I smoke ten a day.'"],
        ["Urgent", "scan", ["ct"], "keyword", "'an urgent CT scan'."]]]]) },

  { id: "la42", title: "Consultation: breast lump", speakers: { Doctor: "f", Patient: "f" },
    intro: "You hear a GP talking to a patient, Mrs Patricia Wells, about a breast lump. Complete the notes.",
    script: [
      ["Doctor", "Mrs Wells, you've found a lump?"],
      ["Patient", "Yes, in my left breast. I noticed it in the shower about two weeks ago. I was hoping it would go away, but it hasn't."],
      ["Doctor", "Is it painful?"],
      ["Patient", "No, not at all. That's partly why I wasn't worried at first."],
      ["Doctor", "Any changes to the skin or nipple? Any discharge?"],
      ["Patient", "The nipple looks a bit different – it's sort of pulled in. I hadn't noticed that until yesterday."],
      ["Doctor", "Is there any family history of breast or ovarian cancer?"],
      ["Patient", "My sister had breast cancer at forty-eight. She's fine now."],
      ["Doctor", "And are you taking any hormones – HRT?"],
      ["Patient", "Yes, I've been on HRT for about four years, for the menopause."],
      ["Doctor", "OK. When I examined you, there's a firm lump about two centimetres in the upper outer part of your left breast. There's also a lymph node under your arm I'd like checked. Most lumps are not cancer, but I need to refer you urgently to the breast clinic, where you'll be seen within two weeks. They'll do a mammogram and an ultrasound, and possibly a biopsy on the same day."],
      ["Patient", "Should I stop the HRT?"],
      ["Doctor", "Let's not change anything until the clinic has seen you. They'll advise you."]],
    notes: OET.NT([
      ["History", [
        ["Lump in", "breast", ["left", "l"], "keyword", "'in my left breast'."],
        ["Noticed", "ago", ["2 weeks", "two weeks"], "predict", "'about two weeks ago'."],
        ["Pain:", "", ["none", "painless", "no"], "keyword", "'No, not at all.'"],
        ["Nipple", "(noticed yesterday)", ["retraction", "pulled in", "inverted"], "paraphrase", "'it's sort of pulled in'."]]],
      ["Risk factors", [
        ["FH: sister – breast cancer aged", "", ["48", "forty-eight"], "predict", "'at forty-eight'."],
        ["On HRT for approx.", "", ["4 years", "four years"], "predict", "'about four years'."]]],
      ["Examination", [
        ["Firm lump approx.", "", ["2 cm", "two centimetres", "2cm"], "scanNum", "'about two centimetres'."],
        ["Location: upper", "quadrant", ["outer"], "keyword", "'the upper outer part'."],
        ["Palpable", "in axilla", ["lymph node", "node"], "keyword", "'a lymph node under your arm'."]]],
      ["Plan", [
        ["Urgent referral – seen within", "", ["2 weeks", "two weeks"], "predict", "'within two weeks'."],
        ["Tests: mammogram, ultrasound ±", "", ["biopsy"], "keyword", "'possibly a biopsy'."],
        ["HRT:", "until clinic review", ["no change", "continue", "unchanged"], "paraphrase", "'Let's not change anything'."]]]]) },

  { id: "la43", title: "Consultation: dental anxiety", speakers: { Dentist: "m", Patient: "m" },
    intro: "You hear a dentist talking to a new patient, Mr Sam Fletcher, who has dental anxiety. Complete the notes.",
    script: [
      ["Dentist", "Thanks for coming in, Mr Fletcher. I understand you haven't seen a dentist for a while?"],
      ["Patient", "About eight years. I had a bad experience as a kid – a dentist who didn't wait for the injection to work. I've avoided it ever since."],
      ["Dentist", "That sounds awful. What's brought you in now?"],
      ["Patient", "Toothache, bottom right. It's been throbbing for a week. Cold drinks set it off, and now hot ones too. Last night it kept me awake."],
      ["Dentist", "Have you taken anything for it?"],
      ["Patient", "Ibuprofen, but it only lasts a couple of hours."],
      ["Dentist", "What would help you feel more comfortable today?"],
      ["Patient", "Knowing what's going on. And being able to stop if I need to."],
      ["Dentist", "Absolutely. We'll agree a stop signal – just raise your left hand. I'll explain everything before I do it. Let me have a look... There's a large cavity in the lower right molar, and the X-ray shows the infection has reached the nerve. Today, I'd like to start root canal treatment to relieve the pain. If you feel very anxious, we can also offer sedation for the next appointment. Would that help?"],
      ["Patient", "Maybe. Can my wife come in with me?"],
      ["Dentist", "Of course."]],
    notes: OET.NT([
      ["Background", [
        ["Last dental visit:", "ago", ["8 years", "eight years"], "predict", "'About eight years.'"],
        ["Anxiety due to bad childhood experience –", "not given time to work", ["injection", "anaesthetic"], "keyword", "'didn't wait for the injection to work'."]]],
      ["Presenting complaint", [
        ["Toothache: bottom", "", ["right"], "keyword", "'bottom right'."],
        ["Duration:", "", ["1 week", "a week", "one week"], "keyword", "'throbbing for a week'."],
        ["Sensitive to cold and now", "", ["hot", "heat", "hot drinks"], "keyword", "'now hot ones too'."],
        ["Pain disturbed", "", ["sleep"], "keyword", "'it kept me awake'."],
        ["Ibuprofen effective for only", "", ["a couple of hours", "2 hours", "couple of hours"], "keyword", "'only lasts a couple of hours'."]]],
      ["Patient preferences", [
        ["Wants explanations and ability to", "", ["stop", "stop treatment"], "keyword", "'being able to stop if I need to'."],
        ["Stop signal: raise", "hand", ["left", "his left"], "keyword", "'raise your left hand'."]]],
      ["Findings & plan", [
        ["Large cavity in lower right", "", ["molar"], "keyword", "'the lower right molar'."],
        ["Started", "treatment", ["root canal"], "exact", "'root canal treatment'."],
        ["Next visit: wife to attend; consider", "", ["sedation"], "keyword", "'we can also offer sedation'."]]]]) },

  { id: "la44", title: "Consultation: osteoporosis results", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear a doctor discussing a bone scan result with a patient, Mrs Linda Ward. Complete the notes.",
    script: [
      ["Doctor", "Mrs Ward, your bone density scan shows osteoporosis – your bones are thinner than they should be."],
      ["Patient", "I thought so. I broke my wrist in January, just tripping on a kerb."],
      ["Doctor", "Yes, that's partly why we did the scan. Are you still taking the steroids for your arthritis?"],
      ["Patient", "Prednisolone, five milligrams a day. For about three years now."],
      ["Doctor", "Long-term steroids can weaken bones. Any other fractures, or height loss?"],
      ["Patient", "My daughter says I've shrunk a bit. I used to be five foot six."],
      ["Doctor", "Do you smoke or drink?"],
      ["Patient", "I stopped smoking in my forties. A glass of wine with dinner on Fridays."],
      ["Doctor", "And how much calcium do you get? Milk, cheese, yoghurt?"],
      ["Patient", "Not much. I'm lactose intolerant."],
      ["Doctor", "OK. I'd like to start you on alendronic acid, a weekly tablet. You take it first thing in the morning with water, and stay upright for thirty minutes. I'll also prescribe calcium and vitamin D. And I'll ask your rheumatologist whether the steroid dose can be reduced. Weight-bearing exercise, like walking, really helps too."]],
    notes: OET.NT([
      ["Diagnosis & history", [
        ["Bone scan result:", "", ["osteoporosis"], "keyword", "'shows osteoporosis'."],
        ["Fractured", "in January", ["wrist", "her wrist"], "keyword", "'I broke my wrist in January'."],
        ["Mechanism: trip on a", "", ["kerb", "curb"], "keyword", "'tripping on a kerb'."]]],
      ["Risk factors", [
        ["Prednisolone", "mg daily", ["5", "five"], "scanNum", "'five milligrams a day'."],
        ["Duration of steroids:", "", ["3 years", "three years"], "predict", "'For about three years now.'"],
        ["Possible", "loss", ["height"], "keyword", "'I've shrunk a bit'."],
        ["Low dietary calcium –", "", ["lactose intolerant", "lactose intolerance"], "keyword", "'I'm lactose intolerant.'"]]],
      ["Plan", [
        ["Start", "weekly", ["alendronic acid", "alendronate"], "exact", "'alendronic acid, a weekly tablet'."],
        ["Stay upright for", "after dose", ["30 minutes", "thirty minutes"], "predict", "'stay upright for thirty minutes'."],
        ["Also calcium and", "", ["vitamin d"], "keyword", "'calcium and vitamin D'."],
        ["Ask", "re: reducing steroid", ["rheumatologist", "rheumatology"], "keyword", "'I'll ask your rheumatologist'."],
        ["Advised", "exercise", ["weight-bearing", "weight bearing"], "keyword", "'Weight-bearing exercise'."]]]]) },

  { id: "la45", title: "Consultation: infant feeding problems", speakers: { Visitor: "f", Mother: "f" },
    intro: "You hear a health visitor talking to the mother of a 6-week-old baby, Noah, about feeding. Complete the notes.",
    script: [
      ["Visitor", "So, how's Noah feeding?"],
      ["Mother", "He's on formula. He seems hungry, but he brings up a lot after every feed. And he cries and arches his back during feeds."],
      ["Visitor", "How much is he taking each time?"],
      ["Mother", "About a hundred and twenty mils, every three hours. Sometimes more if he's still crying."],
      ["Visitor", "Is the sick forceful? Does it shoot across the room?"],
      ["Mother", "No, it just sort of dribbles out. But a lot of it."],
      ["Visitor", "Is it ever green?"],
      ["Mother", "No, just milky."],
      ["Visitor", "And his nappies?"],
      ["Mother", "Plenty of wet ones. Poos are fine."],
      ["Visitor", "Let's weigh him... He's four point eight kilos, which is following his centile line nicely. That's reassuring. It sounds like reflux, which is very common at this age. He might be taking a bit too much in one go. I'd try smaller feeds more often – say ninety mils every two to three hours – and keep him upright for twenty to thirty minutes after each feed. If it's not better in two weeks, or if he stops gaining weight, we'll ask the GP to see him."],
      ["Mother", "Should I change his milk?"],
      ["Visitor", "Not yet. Let's try these changes first."]],
    notes: OET.NT([
      ["Feeding", [
        ["Feeding method:", "", ["formula", "bottle-fed", "formula-fed"], "keyword", "'He's on formula.'"],
        ["Possets after every", "", ["feed"], "keyword", "'brings up a lot after every feed'."],
        ["Cries and", "during feeds", ["arches his back", "arches back", "arches"], "keyword", "'arches his back during feeds'."],
        ["Volume:", "ml every 3 hours", ["120"], "scanNum", "'About a hundred and twenty mils'."]]],
      ["Vomiting", [
        ["Not", "(not projectile)", ["forceful"], "keyword", "'Is the sick forceful? No'."],
        ["Colour:", "(not green)", ["milky"], "keyword", "'No, just milky.'"]]],
      ["Output & growth", [
        ["Plenty of", "nappies", ["wet"], "keyword", "'Plenty of wet ones.'"],
        ["Weight:", "", ["4.8 kg", "4.8kg", "4.8"], "scanNum", "'four point eight kilos'."],
        ["Growth: following", "", ["centile", "his centile", "centile line"], "keyword", "'following his centile line'."]]],
      ["Plan", [
        ["Smaller feeds:", "ml", ["90"], "scanNum", "'say ninety mils'."],
        ["Upright for", "after feeds", ["20-30 minutes", "20 to 30 minutes", "20–30 minutes"], "predict", "'for twenty to thirty minutes'."],
        ["GP review if no improvement in", "", ["2 weeks", "two weeks"], "predict", "'If it's not better in two weeks'."]]]]) }
);
