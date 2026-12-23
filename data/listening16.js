// Listening Part A consultations 46–50.
window.OET = window.OET || {};
OET.listening.partA.push(
  { id: "la46", title: "Consultation: sore throat", speakers: { Pharmacist: "f", Patient: "m" },
    intro: "You hear a pharmacist talking to a customer, Mr Daniel Kim, about a sore throat. Complete the notes.",
    script: [
      ["Pharmacist", "Hi, what can I help with?"],
      ["Patient", "I've got a really bad sore throat. It started four days ago. It hurts to swallow, even water."],
      ["Pharmacist", "Do you have a cough?"],
      ["Patient", "No, no cough. That's the odd thing. Just the throat, and I feel hot."],
      ["Pharmacist", "Have you taken your temperature?"],
      ["Patient", "Thirty-eight point six this morning."],
      ["Pharmacist", "Can I have a look? ... Your tonsils are swollen and there are white patches on them. And the glands in your neck feel tender."],
      ["Patient", "Is it tonsillitis?"],
      ["Pharmacist", "It might be a bacterial infection. Any allergies?"],
      ["Patient", "None that I know of. Oh, I'm diabetic – type one."],
      ["Pharmacist", "OK, that's useful to know – keep a close eye on your blood sugar, as infections can push it up. Because of the fever, no cough, white patches and swollen glands, I can supply antibiotics under our sore throat service: phenoxymethylpenicillin, four times a day for five days. Take it on an empty stomach. If you find it hard to swallow saliva, or you get a muffled voice, go to A&E."]],
    notes: OET.NT([
      ["Symptoms", [
        ["Sore throat for", "", ["4 days", "four days"], "predict", "'four days ago'."],
        ["Painful to swallow even", "", ["water"], "keyword", "'even water'."],
        ["No", "", ["cough"], "keyword", "'No, no cough.'"],
        ["Temperature:", "", ["38.6", "38.6°c", "38.6 c"], "scanNum", "'Thirty-eight point six'."]]],
      ["Examination", [
        ["Swollen tonsils with white", "", ["patches"], "keyword", "'white patches on them'."],
        ["Tender neck", "", ["glands", "lymph nodes"], "keyword", "'the glands in your neck feel tender'."]]],
      ["Background", [
        ["Allergies:", "", ["none", "none known", "nkda"], "keyword", "'None that I know of.'"],
        ["PMH: type", "diabetes", ["1", "one"], "keyword", "'type one'."],
        ["Advised to monitor", "", ["blood sugar", "blood glucose", "glucose"], "keyword", "'keep a close eye on your blood sugar'."]]],
      ["Plan", [
        ["Antibiotic:", "", ["phenoxymethylpenicillin", "penicillin v"], "exact", "'phenoxymethylpenicillin'."],
        ["Frequency:", "times a day", ["4", "four"], "predict", "'four times a day'."],
        ["Go to A&E if difficulty swallowing saliva or", "voice", ["muffled", "a muffled"], "keyword", "'a muffled voice'."]]]]) },

  { id: "la47", title: "Consultation: Parkinson's review", speakers: { Nurse: "m", Patient: "f" },
    intro: "You hear a Parkinson's nurse specialist talking to a patient, Mrs Edith Lane. Complete the notes.",
    script: [
      ["Nurse", "Hello Mrs Lane. How have things been since your medication was increased?"],
      ["Patient", "Better in the mornings – I can get dressed more easily. But about an hour before each dose, I go stiff again, and my tremor comes back."],
      ["Nurse", "So the medication's wearing off before the next dose?"],
      ["Patient", "That's it. Especially in the afternoon."],
      ["Nurse", "Any involuntary movements – twisting or wriggling?"],
      ["Patient", "My husband says I fidget a lot after the lunchtime dose."],
      ["Nurse", "How about falls?"],
      ["Patient", "One fall last month, in the kitchen. My feet just froze and I tipped forward."],
      ["Nurse", "And sleep?"],
      ["Patient", "I'm up a lot at night to pass water. Three times, maybe. And I've been having very vivid dreams – shouting in my sleep, my husband says."],
      ["Nurse", "Any problems with your mood or memory?"],
      ["Patient", "I get a bit low. I used to sing in a choir, and my voice has gone very quiet."],
      ["Nurse", "That's very common. I'll speak to your consultant about splitting your doses into smaller, more frequent ones, which should help the wearing off. I'd also like to refer you to speech and language therapy for voice exercises – there's a programme called LSVT that helps a lot. And a physiotherapist can help with the freezing."]],
    notes: OET.NT([
      ["Motor symptoms", [
        ["Improvement in the", "", ["mornings", "morning"], "keyword", "'Better in the mornings'."],
        ["Wearing off approx.", "before each dose", ["1 hour", "an hour", "one hour"], "predict", "'about an hour before each dose'."],
        ["Worst in the", "", ["afternoon"], "keyword", "'Especially in the afternoon.'"],
        ["Dyskinesia after", "dose", ["lunchtime", "the lunchtime"], "keyword", "'after the lunchtime dose'."]]],
      ["Falls", [
        ["One fall last month due to", "", ["freezing", "feet froze"], "paraphrase", "'My feet just froze'."]]],
      ["Non-motor", [
        ["Nocturia approx.", "times", ["3", "three"], "predict", "'Three times, maybe.'"],
        ["Vivid dreams and", "in sleep", ["shouting"], "keyword", "'shouting in my sleep'."],
        ["Low mood; voice has become", "", ["quiet", "very quiet", "soft"], "keyword", "'my voice has gone very quiet'."],
        ["Previously sang in a", "", ["choir"], "keyword", "'I used to sing in a choir'."]]],
      ["Plan", [
        ["Consider", "doses", ["smaller, more frequent", "smaller more frequent", "split", "more frequent"], "paraphrase", "'splitting your doses into smaller, more frequent ones'."],
        ["Refer SALT for", "programme", ["lsvt"], "exact", "'a programme called LSVT'."],
        ["Physiotherapy for", "", ["freezing"], "keyword", "'help with the freezing'."]]]]) },

  { id: "la48", title: "Consultation: gestational weight and diet", speakers: { Dietitian: "f", Patient: "f" },
    intro: "You hear a dietitian talking to a pregnant woman, Ms Amina Yusuf, who has gestational diabetes. Complete the notes.",
    script: [
      ["Dietitian", "Hello Amina. Congratulations on the pregnancy. You were diagnosed with gestational diabetes last week?"],
      ["Patient", "Yes, at twenty-six weeks. I was quite shocked."],
      ["Dietitian", "It's very common. Can you tell me what you usually eat in a day?"],
      ["Patient", "Breakfast is usually white toast with jam, and orange juice. Lunch is a sandwich. Dinner is rice with curry – I make it most nights. And I snack on biscuits in the afternoon."],
      ["Dietitian", "How much rice would you have?"],
      ["Patient", "Quite a lot – two big spoons, maybe three."],
      ["Dietitian", "And how are your sugar readings?"],
      ["Patient", "Fasting is fine, about five. But after dinner it's often nine."],
      ["Dietitian", "That fits with a large portion of rice in the evening. Rather than cutting it out, try reducing it to about a fist-sized portion and adding more vegetables. Brown rice or basmati raise sugar more slowly. Swap the orange juice for whole fruit, and try oatcakes or nuts instead of biscuits."],
      ["Patient", "I fast during Ramadan. Will that be a problem?"],
      ["Dietitian", "That's an important question. Pregnant women with diabetes are usually advised not to fast, but please discuss it with your diabetes team and your imam. A ten-minute walk after meals can also help bring readings down."]],
    notes: OET.NT([
      ["Background", [
        ["Diagnosed at", "", ["26 weeks", "twenty-six weeks"], "predict", "'at twenty-six weeks'."]]],
      ["Typical diet", [
        ["Breakfast: white toast, jam and", "", ["orange juice"], "keyword", "'and orange juice'."],
        ["Lunch:", "", ["sandwich", "a sandwich"], "keyword", "'Lunch is a sandwich.'"],
        ["Dinner: rice and curry – approx.", "large spoons of rice", ["2-3", "2 or 3", "two or three"], "predict", "'two big spoons, maybe three'."],
        ["Afternoon snack:", "", ["biscuits"], "keyword", "'I snack on biscuits'."]]],
      ["Glucose readings", [
        ["Fasting approx.", "", ["5", "five", "5 mmol/l"], "scanNum", "'about five'."],
        ["After dinner often", "", ["9", "nine", "9 mmol/l"], "scanNum", "'often nine'."]]],
      ["Advice", [
        ["Rice portion:", "-sized", ["fist", "a fist"], "keyword", "'a fist-sized portion'."],
        ["Choose brown or", "rice", ["basmati"], "keyword", "'Brown rice or basmati'."],
        ["Replace juice with", "", ["whole fruit", "fruit"], "keyword", "'whole fruit'."],
        ["Replace biscuits with oatcakes or", "", ["nuts"], "keyword", "'oatcakes or nuts'."],
        ["Walk for", "after meals", ["10 minutes", "ten minutes"], "predict", "'A ten-minute walk after meals'."]]]]) },

  { id: "la49", title: "Consultation: post-operative chest pain", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear a ward doctor talking to a patient, Mrs Joanna Price, two days after knee surgery. Complete the notes.",
    script: [
      ["Doctor", "Mrs Price, the nurse said you're having some chest pain?"],
      ["Patient", "Yes, on the left side. It started about an hour ago, quite suddenly. It's sharp, and it's worse when I breathe in."],
      ["Doctor", "Are you short of breath?"],
      ["Patient", "Yes, a bit. Just sitting here. And I coughed up a little bit of blood, just a streak."],
      ["Doctor", "Any pain or swelling in your legs?"],
      ["Patient", "The operated leg's sore, obviously, but my right calf feels tight and achy too. I thought I'd just been lying awkwardly."],
      ["Doctor", "Have you been having your blood-thinning injections?"],
      ["Patient", "I had one yesterday, but I refused the one this morning. I hate needles, and it bruises."],
      ["Doctor", "OK. Your heart rate is a hundred and eight and your oxygen level is ninety-two per cent, which is lower than earlier. I'm worried you may have a blood clot in your lung. I'm going to give you oxygen and a treatment dose of blood thinner now, and arrange a CT scan of your chest. We'll also do an ultrasound of your right leg."],
      ["Patient", "Is it serious?"],
      ["Doctor", "It can be, which is why we're acting quickly. You're in the right place."]],
    notes: OET.NT([
      ["Symptoms", [
        ["Chest pain:", "side", ["left", "l"], "keyword", "'on the left side'."],
        ["Onset approx.", "ago (sudden)", ["1 hour", "an hour", "one hour"], "predict", "'about an hour ago'."],
        ["Character: sharp, worse on", "", ["inspiration", "breathing in", "inhaling"], "paraphrase", "'worse when I breathe in'."],
        ["Breathless at", "", ["rest"], "paraphrase", "'Just sitting here.'"],
        ["Haemoptysis:", "", ["streak", "a streak", "streak of blood", "small amount"], "keyword", "'just a streak'."]]],
      ["Legs", [
        ["Tight, aching", "calf", ["right", "r"], "keyword", "'my right calf feels tight and achy'."]]],
      ["Prophylaxis", [
        ["Declined this morning's", "", ["injection", "blood thinner", "anticoagulant"], "keyword", "'I refused the one this morning'."],
        ["Reason: fear of needles and", "", ["bruising"], "keyword", "'it bruises'."]]],
      ["Obs & plan", [
        ["Heart rate:", "", ["108"], "scanNum", "'a hundred and eight'."],
        ["SpO2:", "", ["92%", "92"], "scanNum", "'ninety-two per cent'."],
        ["Suspected", "", ["pulmonary embolism", "pe", "blood clot in lung"], "paraphrase", "'a blood clot in your lung'."],
        ["Investigations: CT chest and leg", "", ["ultrasound", "doppler"], "keyword", "'an ultrasound of your right leg'."]]]]) },

  { id: "la50", title: "Consultation: travel health", speakers: { Nurse: "f", Patient: "m" },
    intro: "You hear a travel clinic nurse talking to a patient, Mr Owen Harris, before a trip. Complete the notes.",
    script: [
      ["Nurse", "Hi Mr Harris. Where are you travelling to?"],
      ["Patient", "Kenya and Tanzania. Three weeks on safari, then a week on the coast. We leave in five weeks."],
      ["Nurse", "Lovely. Have you had any travel vaccines before?"],
      ["Patient", "Hepatitis A and typhoid, about four years ago, for Thailand."],
      ["Nurse", "The hepatitis A will still be covering you if you had two doses. Typhoid needs a booster after three years, so you'll need that again. Any medical conditions?"],
      ["Patient", "I've got epilepsy, but it's well controlled. I take lamotrigine."],
      ["Nurse", "That's important for malaria tablets. Some, like mefloquine, aren't suitable with epilepsy. I'd recommend atovaquone-proguanil instead – you start it two days before you go, and continue for seven days after you get back."],
      ["Patient", "OK. What about yellow fever?"],
      ["Nurse", "Tanzania may ask for a certificate if you arrive from Kenya, so yes, I'd recommend it. It needs to be given at least ten days before you travel. Have you had any problems with eggs?"],
      ["Patient", "No."],
      ["Nurse", "Good. Also, bring insect repellent with fifty per cent DEET, and sleep under a mosquito net. And please carry enough lamotrigine for the whole trip, plus a week extra, in your hand luggage."]],
    notes: OET.NT([
      ["Trip", [
        ["Destinations: Kenya and", "", ["tanzania"], "keyword", "'Kenya and Tanzania'."],
        ["Duration of safari:", "", ["3 weeks", "three weeks"], "predict", "'Three weeks on safari'."],
        ["Departure in", "", ["5 weeks", "five weeks"], "predict", "'We leave in five weeks.'"]]],
      ["Vaccines", [
        ["Previous hepatitis A and", "4 years ago", ["typhoid"], "keyword", "'Hepatitis A and typhoid'."],
        ["Typhoid booster needed after", "", ["3 years", "three years"], "predict", "'Typhoid needs a booster after three years'."],
        ["Yellow fever – give at least", "before travel", ["10 days", "ten days"], "predict", "'at least ten days before you travel'."]]],
      ["Medical", [
        ["PMH:", "(well controlled)", ["epilepsy"], "keyword", "'I've got epilepsy'."],
        ["Medication:", "", ["lamotrigine"], "exact", "'I take lamotrigine.'"]]],
      ["Malaria & advice", [
        ["Avoid", "(epilepsy)", ["mefloquine"], "exact", "'mefloquine, aren't suitable with epilepsy'."],
        ["Continue antimalarial for", "after return", ["7 days", "seven days"], "predict", "'continue for seven days after you get back'."],
        ["Repellent with", "DEET", ["50%", "50 %", "fifty per cent"], "scanNum", "'fifty per cent DEET'."],
        ["Carry extra medication for", "", ["1 week", "a week", "one week"], "keyword", "'plus a week extra'."]]]]) }
);
