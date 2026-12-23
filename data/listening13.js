// Listening Part A consultations 31–35.
window.OET = window.OET || {};
OET.listening.partA.push(
  { id: "la31", title: "Consultation: rash after new medication", speakers: { Doctor: "f", Patient: "m" },
    intro: "You hear a doctor talking to a patient, Mr Tariq Hussain, about a rash. Complete the notes.",
    script: [
      ["Doctor", "Hello Mr Hussain. Tell me about this rash."],
      ["Patient", "It started on my chest, three days ago, and now it's on my back and arms. Red, blotchy, and really itchy."],
      ["Doctor", "Have you started any new medicines recently?"],
      ["Patient", "Yes, the antibiotic for my tooth. Amoxicillin. I started it, um, last Monday. So a week ago."],
      ["Doctor", "Any swelling of your lips or tongue? Any difficulty breathing?"],
      ["Patient", "No, nothing like that. My lips are fine."],
      ["Doctor", "Any blisters, or sores in your mouth or eyes?"],
      ["Patient", "No blisters. My eyes are OK."],
      ["Doctor", "Have you had penicillin before?"],
      ["Patient", "As a child, I think. My mum never mentioned a problem."],
      ["Doctor", "OK. This looks like a drug rash from the amoxicillin. Please stop taking it. I'll prescribe a different antibiotic for your tooth – clarithromycin – and an antihistamine, cetirizine, for the itch. I'll record a penicillin allergy on your notes, so make sure you tell your dentist and pharmacist. If you get any swelling of your face or difficulty breathing, call an ambulance."]],
    notes: OET.NT([
      ["Rash", [
        ["Started on", "", ["chest", "his chest"], "keyword", "'It started on my chest'."],
        ["Onset", "ago", ["3 days", "three days"], "predict", "'three days ago'."],
        ["Now on back and", "", ["arms"], "keyword", "'now it's on my back and arms'."],
        ["Description: red, blotchy and", "", ["itchy"], "keyword", "'really itchy'."]]],
      ["Medication", [
        ["Started", "for dental infection", ["amoxicillin"], "exact", "'Amoxicillin.'"],
        ["Started", "ago", ["1 week", "a week", "one week"], "signpost", "'last Monday. So a week ago.'"]]],
      ["Negatives", [
        ["No angioedema or", "", ["breathing difficulty", "difficulty breathing", "shortness of breath"], "keyword", "'Any difficulty breathing? No'."],
        ["No", "or mucosal involvement", ["blisters", "blistering"], "keyword", "'No blisters.'"],
        ["Previous penicillin as a", "", ["child"], "keyword", "'As a child, I think.'"]]],
      ["Plan", [
        ["Switch antibiotic to", "", ["clarithromycin"], "exact", "'clarithromycin'."],
        ["Antihistamine:", "", ["cetirizine"], "exact", "'an antihistamine, cetirizine'."],
        ["Record", "allergy", ["penicillin"], "keyword", "'I'll record a penicillin allergy'."]]]]) },

  { id: "la32", title: "Consultation: fertility concerns", speakers: { Doctor: "m", Patient: "f" },
    intro: "You hear a GP talking to a patient, Mrs Hana Sato, who is trying to conceive. Complete the notes.",
    script: [
      ["Doctor", "Mrs Sato, you'd like to talk about getting pregnant?"],
      ["Patient", "Yes. We've been trying for about fourteen months now, and nothing. I'm thirty-six, so I'm starting to worry."],
      ["Doctor", "Are your periods regular?"],
      ["Patient", "Not really. Sometimes every five weeks, sometimes I go two months without one."],
      ["Doctor", "Have you noticed any other changes? Skin, hair?"],
      ["Patient", "I've had some acne, which I never had as a teenager. And a bit of extra hair on my chin."],
      ["Doctor", "Any previous pregnancies or infections?"],
      ["Patient", "No pregnancies. I had chlamydia when I was at university, but it was treated."],
      ["Doctor", "And your husband – has he had any tests?"],
      ["Patient", "Not yet. He's a bit reluctant, to be honest."],
      ["Doctor", "It's really important that both of you are checked, as problems can be on either side. Are you taking folic acid?"],
      ["Patient", "Yes, every day."],
      ["Doctor", "Good. I'd like to do some blood tests, including hormones, and a pelvic ultrasound. Your husband will need a semen analysis. Given your age and how long you've been trying, I'll refer you both to the fertility clinic now rather than waiting."]],
    notes: OET.NT([
      ["History", [
        ["Trying to conceive for", "", ["14 months", "fourteen months"], "predict", "'about fourteen months now'."],
        ["Age:", "", ["36", "thirty-six"], "predict", "'I'm thirty-six'."],
        ["Irregular cycle: up to", "without a period", ["2 months", "two months"], "predict", "'sometimes I go two months without one'."]]],
      ["Symptoms", [
        ["New-onset", "", ["acne"], "keyword", "'I've had some acne'."],
        ["Excess hair on", "", ["chin", "her chin"], "keyword", "'extra hair on my chin'."]]],
      ["PMH", [
        ["Previous", "(treated)", ["chlamydia"], "keyword", "'I had chlamydia when I was at university'."],
        ["Taking", "daily", ["folic acid"], "keyword", "'Are you taking folic acid? Yes'."]]],
      ["Partner", [
        ["Husband:", "about testing", ["reluctant"], "keyword", "'He's a bit reluctant'."]]],
      ["Plan", [
        ["Bloods incl.", "", ["hormones", "hormone tests"], "keyword", "'blood tests, including hormones'."],
        ["Pelvic", "", ["ultrasound"], "keyword", "'a pelvic ultrasound'."],
        ["Husband:", "analysis", ["semen"], "keyword", "'a semen analysis'."],
        ["Refer both to", "clinic", ["fertility"], "keyword", "'refer you both to the fertility clinic'."]]]]) },

  { id: "la33", title: "Consultation: elderly patient after a fall", speakers: { Nurse: "f", Patient: "m" },
    intro: "You hear a falls clinic nurse talking to a patient, Mr Arthur Price, aged 84. Complete the notes.",
    script: [
      ["Nurse", "Mr Price, you were referred after your fall. Can you tell me what happened?"],
      ["Patient", "I got up in the night to go to the toilet, and the next thing I knew I was on the floor. I didn't trip on anything."],
      ["Nurse", "Did you feel dizzy when you stood up?"],
      ["Patient", "A bit light-headed, yes. I often feel like that when I get up quickly."],
      ["Nurse", "How long were you on the floor?"],
      ["Patient", "About an hour. I couldn't get up, so I shuffled to the phone and called my son."],
      ["Nurse", "Have you fallen before?"],
      ["Patient", "Twice this year. Once in the garden in March."],
      ["Nurse", "How often do you get up at night?"],
      ["Patient", "Three or four times. The water tablets don't help."],
      ["Nurse", "What medicines do you take?"],
      ["Patient", "Water tablet, blood pressure tablet, and a sleeping tablet my old doctor gave me."],
      ["Nurse", "OK. Your blood pressure drops by twenty-five when you stand, which explains the light-headedness. I'll ask the doctor to review your medicines, especially the sleeping tablet. I'd also suggest a commode by the bed at night, and a personal alarm you wear around your neck. And our strength and balance class runs on Tuesday mornings."]],
    notes: OET.NT([
      ["Recent fall", [
        ["Fell at night going to the", "", ["toilet"], "keyword", "'to go to the toilet'."],
        ["Felt", "on standing", ["light-headed", "lightheaded", "dizzy"], "keyword", "'A bit light-headed, yes.'"],
        ["On floor for approx.", "", ["1 hour", "an hour", "one hour"], "predict", "'About an hour.'"],
        ["Called his", "for help", ["son"], "keyword", "'called my son'."]]],
      ["Falls history", [
        ["Previous falls this year:", "", ["2", "two", "twice"], "keyword", "'Twice this year.'"],
        ["Nocturia:", "times/night", ["3-4", "3 or 4", "three or four"], "predict", "'Three or four times.'"]]],
      ["Medication", [
        ["Diuretic, antihypertensive and", "", ["sleeping tablet", "a sleeping tablet", "hypnotic"], "keyword", "'a sleeping tablet'."]]],
      ["Assessment & plan", [
        ["Postural BP drop:", "mmHg", ["25", "twenty-five"], "scanNum", "'drops by twenty-five'."],
        ["Doctor to review medication, esp.", "", ["sleeping tablet", "the sleeping tablet"], "keyword", "'especially the sleeping tablet'."],
        ["", "by bed at night", ["commode", "a commode"], "keyword", "'a commode by the bed'."],
        ["Personal", "", ["alarm"], "keyword", "'a personal alarm'."],
        ["Strength and balance class on", "", ["tuesday mornings", "tuesdays", "tuesday"], "keyword", "'Tuesday mornings'."]]]]) },

  { id: "la34", title: "Consultation: contraception", speakers: { Nurse: "f", Patient: "f" },
    intro: "You hear a sexual health nurse talking to a patient, Ms Chloe Barnes, about contraception. Complete the notes.",
    script: [
      ["Nurse", "Hi Chloe. You'd like to talk about contraception?"],
      ["Patient", "Yes. I've been on the combined pill for about three years, but I keep forgetting it. I missed three last month."],
      ["Nurse", "That's very common. Have you had any side effects?"],
      ["Patient", "Headaches, sometimes. Not migraines, though – no flashing lights or anything."],
      ["Nurse", "OK. Do you smoke?"],
      ["Patient", "I vape. Not cigarettes."],
      ["Nurse", "Any family history of blood clots?"],
      ["Patient", "My aunt had a clot in her leg after a long flight."],
      ["Nurse", "Thanks. Since remembering a daily pill is hard, you might prefer something long-acting. The implant lasts three years, and the hormonal coil lasts up to eight. Both are more than ninety-nine per cent effective."],
      ["Patient", "I don't like the idea of a coil. The implant sounds better. Does it hurt?"],
      ["Nurse", "We numb the arm first, so most people just feel a little pressure. Some people get irregular bleeding with it, especially in the first few months."],
      ["Patient", "I can live with that. Can I have it today?"],
      ["Nurse", "We can. You'll need to use condoms for seven days as well. And condoms are still important to protect against infections."]],
    notes: OET.NT([
      ["Current contraception", [
        ["Combined pill for", "", ["3 years", "three years"], "predict", "'about three years'."],
        ["Missed", "pills last month", ["3", "three"], "predict", "'I missed three last month.'"],
        ["Side effect:", "(no aura)", ["headaches", "headache"], "keyword", "'Headaches, sometimes.'"]]],
      ["Risk factors", [
        ["Smoking status:", "only", ["vapes", "vaping", "vape"], "keyword", "'I vape. Not cigarettes.'"],
        ["FH: DVT in", "after a flight", ["aunt", "her aunt"], "keyword", "'My aunt had a clot in her leg'."]]],
      ["Options discussed", [
        ["Implant lasts", "", ["3 years", "three years"], "predict", "'The implant lasts three years'."],
        ["Hormonal coil lasts up to", "", ["8 years", "eight years"], "predict", "'up to eight'."],
        ["Patient declined", "", ["coil", "the coil"], "keyword", "'I don't like the idea of a coil.'"]]],
      ["Plan", [
        ["Chosen method:", "", ["implant"], "keyword", "'The implant sounds better.'"],
        ["Possible side effect: irregular", "", ["bleeding"], "keyword", "'irregular bleeding'."],
        ["Condoms for", "after insertion", ["7 days", "seven days"], "predict", "'condoms for seven days'."],
        ["Condoms also advised to prevent", "", ["infections", "stis", "sexually transmitted infections"], "keyword", "'protect against infections'."]]]]) },

  { id: "la35", title: "Consultation: kidney stone follow-up", speakers: { Doctor: "m", Patient: "m" },
    intro: "You hear a urologist talking to a patient, Mr Luis Mendes, after a kidney stone. Complete the notes.",
    script: [
      ["Doctor", "Mr Mendes, you passed the stone two weeks ago, is that right?"],
      ["Patient", "Yes. Worst pain of my life. It was in my left side and went down to my groin."],
      ["Doctor", "Did you manage to catch it?"],
      ["Patient", "I did. My wife made me use a sieve. Here it is."],
      ["Doctor", "Great, we'll send it for analysis. Is this your first one?"],
      ["Patient", "No, my second. The first was about five years ago."],
      ["Doctor", "How much do you drink in a day?"],
      ["Patient", "Not much water. Mainly coffee – maybe five cups. And I'm a chef, so the kitchen's very hot. I sweat a lot."],
      ["Doctor", "What about your diet?"],
      ["Patient", "I eat a lot of red meat, and I like salty food."],
      ["Doctor", "Any family history?"],
      ["Patient", "My father had stones too."],
      ["Doctor", "OK. The most important thing is to drink more – aim for two and a half to three litres a day, enough that your urine is pale. Reduce salt and red meat. Don't cut out calcium, though – that's a common mistake. I'll arrange a blood test and a twenty-four-hour urine collection, and see you in three months."]],
    notes: OET.NT([
      ["Recent episode", [
        ["Passed stone", "ago", ["2 weeks", "two weeks"], "predict", "'two weeks ago'."],
        ["Pain in", "side radiating to groin", ["left", "l"], "keyword", "'in my left side'."],
        ["Stone caught using a", "– sent for analysis", ["sieve"], "keyword", "'use a sieve'."]]],
      ["History", [
        ["This is his", "stone", ["second", "2nd"], "signpost", "'No, my second.'"],
        ["First approx.", "ago", ["5 years", "five years"], "predict", "'about five years ago'."],
        ["Occupation:", "(hot environment)", ["chef"], "keyword", "'I'm a chef'."],
        ["Coffee:", "cups/day", ["5", "five"], "predict", "'maybe five cups'."],
        ["Diet: red meat and", "food", ["salty"], "keyword", "'I like salty food'."],
        ["FH:", "", ["father", "father had stones"], "keyword", "'My father had stones too.'"]]],
      ["Plan", [
        ["Fluid target:", "litres/day", ["2.5-3", "2.5 to 3", "2.5–3"], "predict", "'two and a half to three litres a day'."],
        ["Do not reduce", "", ["calcium"], "keyword", "'Don't cut out calcium'."],
        ["24-hour urine and review in", "", ["3 months", "three months"], "predict", "'see you in three months'."]]]]) }
);
