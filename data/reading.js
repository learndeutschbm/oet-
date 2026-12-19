// OET Reading practice. All texts are original practice material written for
// language learning. They are NOT clinical guidelines.
window.OET = window.OET || {};
OET.reading = {
  partA: [
    {
      id: "ra1",
      title: "Community-acquired pneumonia",
      topic: "Respiratory",
      minutes: 15,
      texts: [
        { label: "A", title: "Severity assessment", html: `
<p>Assess every adult with suspected community-acquired pneumonia (CAP) using the <b>CURB-65</b> score. Award one point for each of the following:</p>
<table><tr><th>Letter</th><th>Criterion</th></tr>
<tr><td>C</td><td>New confusion</td></tr>
<tr><td>U</td><td>Urea above 7 mmol/L</td></tr>
<tr><td>R</td><td>Respiratory rate of 30 breaths/min or more</td></tr>
<tr><td>B</td><td>Systolic BP below 90 mmHg or diastolic BP of 60 mmHg or less</td></tr>
<tr><td>65</td><td>Age 65 years or over</td></tr></table>
<p><b>Score 0–1:</b> low severity; consider treatment at home. <b>Score 2:</b> moderate severity; consider hospital admission. <b>Score 3–5:</b> high severity; urgent admission. For a score of 4 or 5, assess for transfer to the intensive care unit.</p>
<p>Obtain a chest X-ray within 4 hours of admission. In moderate and high severity CAP, take sputum and blood cultures <i>before</i> the first antibiotic dose.</p>` },
        { label: "B", title: "Empirical antibiotic choice", html: `
<table><tr><th>Severity</th><th>First choice</th><th>Penicillin allergy</th></tr>
<tr><td>Low</td><td>Amoxicillin 500 mg orally three times daily for 5 days</td><td>Doxycycline 200 mg on day 1, then 100 mg once daily (5 days in total) or clarithromycin 500 mg twice daily</td></tr>
<tr><td>Moderate</td><td>Amoxicillin 500 mg–1 g orally three times daily <b>plus</b> clarithromycin 500 mg twice daily</td><td>Doxycycline as above</td></tr>
<tr><td>High</td><td>Co-amoxiclav 1.2 g IV three times daily <b>plus</b> clarithromycin 500 mg IV twice daily</td><td>Discuss with microbiology</td></tr></table>
<p>Give the first dose within 4 hours of diagnosis. Review IV therapy at 48 hours and switch to oral therapy once the patient has been afebrile for 24 hours and can swallow safely.</p>` },
        { label: "C", title: "Monitoring and discharge", html: `
<p>Record observations every 4 hours using NEWS2. A NEWS2 score of 5 or more must be escalated to the medical team, who should review the patient within 30 minutes.</p>
<p>Target oxygen saturation is 94–98%. For patients with COPD at risk of hypercapnic respiratory failure, the target is 88–92%.</p>
<p><b>Do not discharge</b> if, in the previous 24 hours, the patient has had two or more of the following: temperature above 37.5°C, respiratory rate 24/min or more, heart rate over 100/min, systolic BP 90 mmHg or less, SpO<sub>2</sub> below 90% on room air, abnormal mental status, or inability to eat without assistance.</p>` },
        { label: "D", title: "Patient information: recovering from pneumonia", html: `
<p>Most people recover well. As a guide:</p>
<ul><li>1 week – your fever should have gone</li><li>4 weeks – chest pain and phlegm should be much better</li><li>6 weeks – cough and breathlessness should have eased</li><li>3 months – most symptoms gone, but you may still feel tired</li><li>6 months – most people feel back to normal</li></ul>
<p>Finish your antibiotics even if you feel better. Drink plenty of fluids and do not smoke. <b>Get urgent help</b> if your breathing gets worse, you cough up blood, have chest pain or feel confused.</p>
<p>If you smoke or are over 50, you may be offered a follow-up chest X-ray after 6 weeks if symptoms continue.</p>` }
      ],
      questions: [
        { n: 1, type: "match", q: "advice on how long tiredness may last", a: "D", m: "skim", why: "Text D's recovery timeline says that at 3 months 'you may still feel tired'. Only the patient leaflet talks about recovery time." },
        { n: 2, type: "match", q: "which drug to give a patient who cannot take penicillin", a: "B", m: "skim", why: "Text B is the antibiotic table and has a column 'Penicillin allergy'." },
        { n: 3, type: "match", q: "signs that a patient is not yet ready to go home", a: "C", m: "skim", why: "Text C contains 'Do not discharge if…'. 'Go home' is a paraphrase of 'discharge'." },
        { n: 4, type: "match", q: "which samples to take before treatment starts", a: "A", m: "keyword", why: "Text A says take sputum and blood cultures before the first antibiotic dose. 'Samples' is a synonym of 'cultures'." },
        { n: 5, type: "match", q: "different oxygen targets for different patient groups", a: "C", m: "keyword", why: "Text C gives 94–98% generally and 88–92% for COPD patients." },
        { n: 6, type: "match", q: "when to stop giving antibiotics intravenously", a: "B", m: "paraphrase", why: "Text B: 'switch to oral therapy once afebrile for 24 hours'. Stopping IV = switching to oral." },
        { n: 7, type: "match", q: "symptoms that mean a patient should get help quickly", a: "D", m: "keyword", why: "Text D: 'Get urgent help if your breathing gets worse…'. 'Quickly' paraphrases 'urgent'." },
        { n: 8, type: "short", q: "What tool is used to assess the severity of CAP?", a: ["curb-65", "curb 65", "the curb-65 score", "curb-65 score"], m: "keyword", why: "Text A, first line: 'using the CURB-65 score'." },
        { n: 9, type: "short", q: "What level of urea scores a point?", a: ["above 7 mmol/l", ">7 mmol/l", "over 7 mmol/l", "more than 7 mmol/l", "7 mmol/l"], m: "scanNum", why: "Text A table: 'Urea above 7 mmol/L'. Keep the unit." },
        { n: 10, type: "short", q: "Within how many hours of admission should a chest X-ray be done?", a: ["4", "4 hours", "four", "four hours", "within 4 hours"], m: "scanNum", why: "Text A: 'Obtain a chest X-ray within 4 hours of admission.' Careful: Text B also says 4 hours, but that is for the first antibiotic dose." },
        { n: 11, type: "short", q: "What dose of amoxicillin is given for low-severity CAP?", a: ["500 mg", "500mg", "500 mg orally three times daily", "500 mg three times daily"], m: "scanNum", why: "Text B, row 'Low': amoxicillin 500 mg orally three times daily." },
        { n: 12, type: "short", q: "Which IV antibiotic is given with clarithromycin in high-severity CAP?", a: ["co-amoxiclav", "coamoxiclav", "co amoxiclav"], m: "keyword", why: "Text B, row 'High': co-amoxiclav 1.2 g IV plus clarithromycin. Spelling counts." },
        { n: 13, type: "short", q: "How often should observations be recorded?", a: ["every 4 hours", "4 hourly", "4-hourly", "every four hours", "4 hours"], m: "scanNum", why: "Text C: 'Record observations every 4 hours using NEWS2.'" },
        { n: 14, type: "short", q: "What NEWS2 score must be escalated to the medical team?", a: ["5", "5 or more", "five", "5 or above", "five or more"], m: "scanNum", why: "Text C: 'A NEWS2 score of 5 or more must be escalated'." },
        { n: 15, type: "complete", q: "Patients with a CURB-65 score of 4 or 5 should be assessed for transfer to the ______.", a: ["intensive care unit", "icu", "intensive care"], m: "exact", why: "Text A: 'For a score of 4 or 5, assess for transfer to the intensive care unit.'" },
        { n: 16, type: "complete", q: "In patients with COPD at risk of hypercapnia, oxygen saturation should be kept at ______.", a: ["88-92%", "88–92%", "88 to 92%", "88-92"], m: "scanNum", why: "Text C: 'For patients with COPD… the target is 88–92%.'" },
        { n: 17, type: "complete", q: "On the first day, patients with penicillin allergy may receive ______ of doxycycline.", a: ["200 mg", "200mg"], m: "scanNum", why: "Text B: 'Doxycycline 200 mg on day 1, then 100 mg'. 100 mg is the daily dose AFTER day 1, so it's the trap." },
        { n: 18, type: "complete", q: "Patients should be told that their cough may take up to ______ to ease.", a: ["6 weeks", "six weeks"], m: "scanNum", why: "Text D: '6 weeks – cough and breathlessness should have eased'." },
        { n: 19, type: "complete", q: "A follow-up X-ray may be offered to smokers and to patients aged over ______.", a: ["50", "fifty"], m: "scanNum", why: "Text D: 'If you smoke or are over 50…'. Don't confuse with 65 (CURB-65 in Text A)." },
        { n: 20, type: "complete", q: "Patients should not be discharged if they cannot ______ without assistance.", a: ["eat"], m: "exact", why: "Text C: 'inability to eat without assistance'. One word copied from the text." }
      ]
    },
    {
      id: "ra2",
      title: "Hypoglycaemia in adults with diabetes",
      topic: "Endocrine",
      minutes: 15,
      texts: [
        { label: "A", title: "Recognition and risk", html: `
<p>Hypoglycaemia is a blood glucose (BG) below <b>4.0 mmol/L</b>. Symptoms may be:</p>
<ul><li><b>Autonomic:</b> sweating, tremor, palpitations, hunger, anxiety</li><li><b>Neuroglycopenic</b> (glucose shortage in the brain): confusion, drowsiness, slurred speech, unusual behaviour, seizures</li></ul>
<p>Patients at higher risk include those on insulin or sulfonylureas (e.g. gliclazide), those with renal impairment, older adults, and patients who have missed meals or drunk alcohol.</p>` },
        { label: "B", title: "Treatment flowchart", html: `
<p><b>1. Conscious, able to swallow:</b> give 15–20 g fast-acting carbohydrate, e.g. 150–200 ml pure fruit juice or 4–5 glucose tablets. Recheck BG after 15 minutes. Repeat up to 3 times.</p>
<p><b>2. Conscious but uncooperative:</b> squeeze 1.5–2 tubes of glucose gel into the mouth between the teeth and gums.</p>
<p><b>3. Unconscious or fitting:</b> call for help. Give IV glucose 10%, 200 ml over 15 minutes. If there is no IV access, give glucagon 1 mg IM. Glucagon may be less effective in patients taking sulfonylureas or after prolonged starvation.</p>
<p>If BG is still below 4.0 mmol/L after 3 cycles, consider IV glucose. <b>Once BG is above 4.0 mmol/L</b>, give 20 g of long-acting carbohydrate (e.g. two biscuits or one slice of bread) or the next meal if due.</p>` },
        { label: "C", title: "After the episode", html: `
<p>Never omit insulin in patients with type 1 diabetes, even after a hypoglycaemic episode; the dose may need review instead.</p>
<p>For patients on an IV insulin infusion, stop the infusion for 20 minutes, treat as above, then restart at a reduced rate once BG is above 4.0 mmol/L.</p>
<p>Document the episode in the notes. Refer to the diabetes specialist nurse if there has been more than one episode in 24 hours, if IV glucose or glucagon was needed, or if the cause is unclear.</p>` },
        { label: "D", title: "Patient leaflet: driving and hypos", html: `
<p>Always check your glucose before driving. It must be <b>above 5 mmol/L</b> – remember "five to drive".</p>
<p>If you feel a hypo while driving: stop safely, switch off the engine, remove the keys from the ignition and move to the passenger seat. Treat the hypo and wait <b>45 minutes</b> after your glucose is back to normal before driving again.</p>
<p>Keep glucose in the car. You must tell the licensing authority if you have more than one severe hypo (needing help from another person) within 12 months.</p>` }
      ],
      questions: [
        { n: 1, type: "match", q: "what to do if the patient is receiving insulin through a drip", a: "C", m: "paraphrase", why: "Text C covers the 'IV insulin infusion'. 'Drip' paraphrases 'infusion'." },
        { n: 2, type: "match", q: "signs that the brain is not receiving enough glucose", a: "A", m: "paraphrase", why: "Text A: 'Neuroglycopenic (glucose shortage in the brain)'." },
        { n: 3, type: "match", q: "how long a person must wait before getting back behind the wheel", a: "D", m: "skim", why: "Text D is about driving: wait 45 minutes." },
        { n: 4, type: "match", q: "the dose of an intramuscular injection", a: "B", m: "keyword", why: "Text B: glucagon 1 mg IM (IM = intramuscular)." },
        { n: 5, type: "match", q: "medicines that make low glucose more likely", a: "A", m: "paraphrase", why: "Text A: 'Patients at higher risk include those on insulin or sulfonylureas'." },
        { n: 6, type: "match", q: "when to involve a specialist colleague", a: "C", m: "keyword", why: "Text C: 'Refer to the diabetes specialist nurse if…'." },
        { n: 7, type: "match", q: "the lowest safe glucose level before a journey", a: "D", m: "scanNum", why: "Text D: 'above 5 mmol/L – five to drive'." },
        { n: 8, type: "short", q: "Below what level is a blood glucose classed as hypoglycaemia?", a: ["4.0 mmol/l", "4 mmol/l", "4.0", "4"], m: "scanNum", why: "Text A, first line: 'below 4.0 mmol/L'." },
        { n: 9, type: "short", q: "How much pure fruit juice should a conscious patient be given?", a: ["150-200 ml", "150–200 ml", "150 to 200 ml", "150-200ml"], m: "scanNum", why: "Text B, step 1: '150–200 ml pure fruit juice'." },
        { n: 10, type: "short", q: "How long after treatment should BG be rechecked?", a: ["15 minutes", "fifteen minutes", "15 mins", "after 15 minutes"], m: "scanNum", why: "Text B: 'Recheck BG after 15 minutes.' Note that IV glucose is also given 'over 15 minutes' but that's a different question." },
        { n: 11, type: "short", q: "What should be given to a patient who is conscious but uncooperative?", a: ["glucose gel", "1.5-2 tubes of glucose gel", "1.5–2 tubes of glucose gel"], m: "keyword", why: "Text B, step 2: 'squeeze 1.5–2 tubes of glucose gel'." },
        { n: 12, type: "short", q: "What strength of IV glucose is recommended?", a: ["10%", "10 %", "glucose 10%"], m: "scanNum", why: "Text B, step 3: 'IV glucose 10%'." },
        { n: 13, type: "short", q: "For how long should an IV insulin infusion be stopped?", a: ["20 minutes", "twenty minutes", "20 mins"], m: "scanNum", why: "Text C: 'stop the infusion for 20 minutes'." },
        { n: 14, type: "short", q: "In which patients must insulin never be omitted?", a: ["type 1 diabetes", "patients with type 1 diabetes", "type 1", "type 1 diabetics"], m: "keyword", why: "Text C: 'Never omit insulin in patients with type 1 diabetes'." },
        { n: 15, type: "complete", q: "Glucagon may not work as well in patients who take ______.", a: ["sulfonylureas", "sulphonylureas"], m: "exact", why: "Text B: 'less effective in patients taking sulfonylureas'. ('Prolonged starvation' is the other cause, but it isn't something patients 'take'.)" },
        { n: 16, type: "complete", q: "When BG rises above 4.0 mmol/L, the patient should have ______ of long-acting carbohydrate.", a: ["20 g", "20g", "20 grams"], m: "scanNum", why: "Text B: 'give 20 g of long-acting carbohydrate'. 15–20 g is the FAST-acting dose – a trap." },
        { n: 17, type: "complete", q: "Glucose gel should be placed between the teeth and the ______.", a: ["gums"], m: "exact", why: "Text B: 'between the teeth and gums'." },
        { n: 18, type: "complete", q: "The oral treatment can be repeated a maximum of ______ times.", a: ["3", "three"], m: "scanNum", why: "Text B: 'Repeat up to 3 times.'" },
        { n: 19, type: "complete", q: "A driver who has a hypo should take out the keys and sit in the ______.", a: ["passenger seat"], m: "exact", why: "Text D: 'move to the passenger seat'." },
        { n: 20, type: "complete", q: "Drivers must report more than one severe hypo within a period of ______.", a: ["12 months", "twelve months", "a year", "one year"], m: "scanNum", why: "Text D: 'more than one severe hypo… within 12 months'." }
      ]
    }
  ],

  partB: [
    { id: "rb1", topic: "Infection control", title: "Memo: hand hygiene audit", text: `All ward staff. The latest audit shows compliance with hand hygiene before patient contact has fallen to 71%. From Monday, alcohol hand rub dispensers will be fitted at every bed space. Staff are reminded that gloves do not replace hand hygiene; hands must be cleaned before putting gloves on and after removing them. Spot checks will be carried out by the infection control team each week.`,
      q: "What is the main purpose of this memo?", o: ["to announce the result of an infection control inspection", "to remind staff of correct hand hygiene practice", "to explain when gloves should be worn"], a: 1, m: "purpose",
      why: "The audit figure is only the reason for writing. Most of the memo tells staff what they must do (clean hands before and after gloves). Gloves are mentioned, but the memo doesn't explain WHEN to wear them." },
    { id: "rb2", topic: "Medication safety", title: "Policy extract: vaccine fridge", text: `Vaccine refrigerators must be kept between 2°C and 8°C. The minimum and maximum temperatures must be read and recorded each working day, and the thermometer reset afterwards. If a reading falls outside this range, do not use the vaccines. Label them 'Do not use', keep them refrigerated and contact the pharmacy for advice before discarding anything.`,
      q: "If the fridge temperature is found to be 10°C, staff should", o: ["throw the vaccines away immediately", "keep the vaccines in the fridge until pharmacy advises", "move the vaccines to another fridge and continue using them"], a: 1, m: "eliminate",
      why: "The text says 'keep them refrigerated and contact the pharmacy for advice before discarding anything'. 'Throw them away immediately' is the opposite (discard only AFTER advice). 'Move them and continue using them' is wrong because the text says 'do not use'." },
    { id: "rb3", topic: "Patient safety", title: "Guideline: falls after a fall", text: `Following an inpatient fall, do not move the patient until they have been assessed for injury. If a head injury is suspected or the patient is on anticoagulants, neurological observations must be started and continued for at least 24 hours. Use a hoist or flat-lifting equipment if a hip fracture or spinal injury cannot be ruled out. Complete an incident report before the end of the shift.`,
      q: "Neurological observations are required when a patient who has fallen", o: ["is taking blood-thinning medication", "has been lifted using a hoist", "is found to have a hip fracture"], a: 0, m: "paraphrase",
      why: "'Anticoagulants' = 'blood-thinning medication'. The hoist and hip fracture are mentioned in the text, but they don't trigger neuro observations." },
    { id: "rb4", topic: "Clinical governance", title: "Email: incident reporting system", text: `From 1 March, the paper incident form will no longer be accepted. All incidents, including near misses, must be reported through the online system within 24 hours. Reports can be made anonymously, but staff are encouraged to give their name so that the investigating team can follow up. Training sessions are available on the intranet.`,
      q: "What does the email say about near misses?", o: ["They should be discussed with a manager before being reported.", "They must be recorded in the same way as other incidents.", "They can only be reported anonymously."], a: 1, m: "keyword",
      why: "'All incidents, including near misses, must be reported through the online system'. Anonymity is optional for ALL reports, not only near misses." },
    { id: "rb5", topic: "Blood transfusion", title: "Procedure: bedside check", text: `The final identity check must take place at the patient's side, immediately before the transfusion starts. Ask the patient to state their full name and date of birth, and compare these with the wristband and the blood component label. Do not rely on checking against the patient's notes or the bed number. If the patient is unable to respond, the wristband check alone is acceptable.`,
      q: "According to the procedure, the identity check", o: ["can be completed using the bed number if the patient is asleep", "should be done before the blood leaves the fridge", "may depend only on the wristband in some cases"], a: 2, m: "eliminate",
      why: "Last sentence: if the patient can't respond, 'the wristband check alone is acceptable'. The bed number is explicitly NOT to be relied on; the check happens at the bedside, not at the fridge." },
    { id: "rb6", topic: "Pressure injury", title: "Notice: repositioning charts", text: `Patients identified as high risk on the Waterlow score must be repositioned at least every 2 hours. Each change of position must be recorded on the new repositioning chart, which replaces the section in the nursing care plan. Where a patient declines repositioning, record the discussion and the reasons given, and inform the nurse in charge.`,
      q: "The notice informs staff that", o: ["a new document should be used to record repositioning", "high-risk patients should be repositioned more often than before", "patients cannot refuse to be repositioned"], a: 0, m: "purpose",
      why: "The key new information is that the 'new repositioning chart replaces the section in the care plan'. There's no mention of a change in frequency, and the text describes what to do when a patient declines, so patients CAN refuse." },
    { id: "rb7", topic: "Controlled drugs", title: "Policy: controlled drug register", text: `Entries in the controlled drug register must be made in ink and witnessed by a second registered practitioner. Errors must not be crossed out or corrected with fluid; instead, bracket the incorrect entry, sign and date it, and make a new entry on the next line. Stock balances should be checked at every shift handover.`,
      q: "If an error is made in the register, staff should", o: ["cover the mistake and rewrite the entry neatly", "mark the wrong entry and write the correct one below", "ask the second practitioner to correct the entry"], a: 1, m: "paraphrase",
      why: "'Bracket the incorrect entry… make a new entry on the next line' = mark it and write the correct one below. Covering with fluid is forbidden." },
    { id: "rb8", topic: "Professional conduct", title: "Guidance: social media", text: `Staff must not post any information or images from which a patient could be identified, even if names are removed. Discussing work in general terms is acceptable, but criticism of colleagues or the organisation should be raised through the proper channels. Staff should check their privacy settings regularly, although these do not guarantee that posts will remain private.`,
      q: "What point does the guidance make about privacy settings?", o: ["They are not a reliable protection.", "They must be checked by a manager.", "They allow staff to discuss patients safely."], a: 0, m: "paraphrase",
      why: "'these do not guarantee that posts will remain private' = not a reliable protection. The word 'although' signals the key point." },
    { id: "rb9", topic: "Communication", title: "Policy: using interpreters", text: `Where a patient has limited English, a professional interpreter should be booked for all clinical discussions, including consent. Family members, particularly children, should not be used to interpret except in an emergency where delay would cause harm. Telephone interpreting is available 24 hours a day and should be used if a face-to-face interpreter cannot attend.`,
      q: "A patient's teenage son may act as interpreter", o: ["when a telephone interpreter is not available", "if waiting would put the patient at risk", "for routine conversations that do not involve consent"], a: 1, m: "eliminate",
      why: "Family can be used only 'in an emergency where delay would cause harm'. Telephone interpreting is always available (24 hours), and professional interpreters are for ALL discussions, not just consent." },
    { id: "rb10", topic: "Occupational health", title: "Procedure: needlestick injury", text: `Following a needlestick injury, encourage the wound to bleed gently and wash it under running water. Do not suck or scrub the wound. Report the injury immediately to your line manager and contact Occupational Health or, out of hours, the Emergency Department. Post-exposure prophylaxis for HIV, if needed, is most effective when started within one hour.`,
      q: "Why should the injury be reported without delay?", o: ["so that preventive treatment can begin quickly", "so that the source patient can be tested", "so that the manager can complete an incident form"], a: 0, m: "keyword",
      why: "The last sentence explains the urgency: prophylaxis 'is most effective when started within one hour'. Testing the source patient isn't mentioned at all." },
    { id: "rb11", topic: "Equipment", title: "Safety notice: oxygen cylinders", text: `Several oxygen cylinders have been found on wards lying unsecured on the floor. Cylinders must always be stored upright in a designated rack or trolley. Patients using oxygen must be reminded that smoking, including e-cigarettes, is strictly prohibited, and that hand creams containing oil or petroleum should be avoided.`,
      q: "The notice was written because", o: ["patients have been smoking near oxygen", "cylinders have been stored unsafely", "oil-based creams have caused injuries"], a: 1, m: "purpose",
      why: "The first sentence gives the reason: cylinders found 'lying unsecured on the floor'. Smoking and creams are general reminders, not the reason for the notice." },
    { id: "rb12", topic: "Vascular access", title: "Guideline: PICC line dressings", text: `Transparent semi-permeable dressings on PICC lines should be changed every 7 days, or sooner if the dressing is damp, loose or visibly soiled. Clean the site with 2% chlorhexidine in 70% alcohol and allow it to dry completely for at least 30 seconds before applying the new dressing. Gauze dressings, if used, must be changed every 48 hours.`,
      q: "A transparent dressing that has come loose after 3 days should be", o: ["left until the 7-day change", "replaced with gauze for 48 hours", "changed straight away"], a: 2, m: "keyword",
      why: "'or sooner if the dressing is damp, loose or visibly soiled'. Gauze is an alternative dressing type, not a rule for loose dressings." }
  ],

  partC: [
    {
      id: "rc1",
      title: "The 'just in case' antibiotic",
      topic: "Antimicrobial resistance",
      minutes: 22,
      paras: [
        "Every clinician knows the scene: a tired parent, a feverish child, and a waiting room that is filling up. The examination suggests a viral illness, yet the request comes anyway – could they have some antibiotics, just in case? For decades, saying yes was the path of least resistance. It ended the consultation quickly and sent everyone home satisfied, at least in the short term.",
        "The long-term cost of that habit is now impossible to ignore. Bacteria that survive a course of antibiotics pass on their resistance, and each unnecessary prescription adds a little to the pressure that selects for them. Researchers estimate that drug-resistant infections already contribute to over a million deaths a year worldwide. It is tempting to blame agriculture or poor prescribing in other countries, but that framing lets individual prescribers off too lightly.",
        "Why, then, do clinicians continue to prescribe when they know the evidence? Part of the answer is fear. A doctor who withholds antibiotics from a patient who later deteriorates may face a complaint, whereas no one has ever been sued for contributing to resistance. The risk to the individual clinician is visible; the risk to society is diffuse and delayed. This imbalance makes 'just in case' prescribing feel like the safer option, even when it is not.",
        "Another factor is the belief that patients expect a prescription. Interestingly, studies of consultations suggest that clinicians frequently overestimate this expectation. What many patients want is reassurance, an explanation and a clear plan for what to do if things get worse. When these are provided, satisfaction scores are largely unaffected by whether an antibiotic was given.",
        "This has led to growing interest in 'delayed prescribing', in which the patient is given a prescription to collect only if symptoms do not improve after a set number of days. Trials show that most such prescriptions are never collected, and that patient outcomes are similar to those of immediate prescribing. Critics argue that the approach sends a mixed message – if the drug is not needed, why provide it at all? – but in practice it gives anxious patients a sense of control without the harms of routine use.",
        "None of this will matter, however, unless the conversation itself changes. Clinicians need time, and phrases that work. Telling a patient that 'antibiotics won't help' can sound dismissive; explaining which symptoms to watch for and how long the illness usually lasts is far more persuasive. Training in these skills is cheap compared with the cost of new antibiotics, of which very few are in development.",
        "Ultimately, the 'just in case' antibiotic is a symptom of a system that rewards speed over explanation. Shortening appointment times while asking clinicians to prescribe more carefully is a contradiction that policymakers have yet to address. Until they do, individual good intentions will only go so far."
      ],
      questions: [
        { q: "In the first paragraph, the writer suggests that prescribing antibiotics on request has traditionally been", o: ["a decision based on clinical findings", "an easy way to end an appointment", "a source of conflict with parents", "a response to overcrowded hospitals"], a: 1, m: "paraphrase", why: "'the path of least resistance… ended the consultation quickly' = an easy way to end an appointment. The examination actually suggested a virus, so it wasn't based on clinical findings." },
        { q: "What does the writer imply about blaming agriculture for resistance?", o: ["It is supported by research estimates.", "It is the main cause of the problem.", "It avoids the responsibility of individual doctors.", "It explains the high number of deaths."], a: 2, m: "opinion", why: "'that framing lets individual prescribers off too lightly' – the writer thinks it lets doctors escape responsibility. 'Tempting… but' signals the writer's view." },
        { q: "In paragraph 3, 'this imbalance' refers to the difference between", o: ["the risks a clinician faces personally and the risks to the wider public", "the number of complaints and the number of court cases", "the safety of antibiotics and the safety of other treatments", "patients who deteriorate and patients who recover"], a: 0, m: "reference", why: "The previous sentence: 'The risk to the individual clinician is visible; the risk to society is diffuse and delayed.' That contrast is the imbalance." },
        { q: "According to paragraph 4, patients' satisfaction depends mainly on", o: ["receiving a prescription", "the length of the consultation", "the information and guidance they are given", "whether their expectations were overestimated"], a: 2, m: "paraphrase", why: "Reassurance, an explanation and a clear plan = information and guidance. Satisfaction is 'largely unaffected by whether an antibiotic was given'." },
        { q: "What is said about delayed prescribing in paragraph 5?", o: ["Most patients use the prescription in the end.", "It leads to worse results than prescribing immediately.", "It has been rejected by most critics.", "It can reduce patients' worry without increasing antibiotic use much."], a: 3, m: "eliminate", why: "'gives anxious patients a sense of control without the harms of routine use', and most prescriptions are never collected. 'Most patients use it' and 'worse results' contradict the text; 'critics argue' doesn't mean it was rejected." },
        { q: "The writer mentions the phrase 'antibiotics won't help' as an example of", o: ["advice that patients find convincing", "language that may seem unsympathetic", "a phrase recommended in training", "a common misunderstanding among patients"], a: 1, m: "vocab", why: "It 'can sound dismissive' – dismissive ≈ unsympathetic." },
        { q: "Why does the writer mention the development of new antibiotics?", o: ["to argue that training is good value", "to suggest that resistance will soon be solved", "to criticise pharmaceutical companies", "to explain why antibiotics are expensive"], a: 0, m: "purpose", why: "'Training… is cheap compared with the cost of new antibiotics, of which very few are in development' – the comparison supports training as good value." },
        { q: "In the final paragraph, the writer's attitude towards policymakers is", o: ["sympathetic", "critical", "optimistic", "neutral"], a: 1, m: "opinion", why: "Calling their policy 'a contradiction that policymakers have yet to address' is a criticism." }
      ]
    },
    {
      id: "rc2",
      title: "Night shifts and the tired clinician",
      topic: "Staff wellbeing",
      minutes: 22,
      paras: [
        "Healthcare has always run through the night, and for many staff the night shift is simply part of the job. Yet the human body was not designed to be alert at four in the morning. Our internal clock, regulated by light and by a small region of the brain called the suprachiasmatic nucleus, drives a natural dip in alertness in the early hours that no amount of coffee entirely overcomes.",
        "The consequences for patient safety have been studied for years. After 17 hours without sleep, performance on attention tests is comparable to that of a person with a blood alcohol level at the legal driving limit in many countries. Errors in drug calculations and documentation become more frequent, and staff are often poor judges of their own impairment. Feeling 'fine' is no guarantee of being safe.",
        "The effects on staff themselves are less visible but no less serious. Long-term shift work has been associated with higher rates of cardiovascular disease, type 2 diabetes and depression. The commute home is a particular hazard: a significant number of junior doctors report having fallen asleep at the wheel after a night shift, and several have been involved in fatal accidents.",
        "One widely promoted remedy is the strategic nap. A sleep of around 20 minutes during a break can improve alertness for several hours, although longer naps risk 'sleep inertia' – a period of grogginess on waking that may temporarily worsen performance. For this reason, staff who nap for longer should allow time to recover before returning to clinical tasks.",
        "However, napping is only possible if there is somewhere to do it. Many hospitals removed on-call rooms during refurbishments, leaving staff to rest in their cars or on chairs in corridors. Restoring rest facilities is a relatively simple step, yet it has been slow to happen, perhaps because the benefits are hard to measure on a balance sheet.",
        "Rota design matters too. Rapidly rotating from day shifts to nights and back again gives the body no chance to adapt; forward-rotating patterns (days, then evenings, then nights) are generally better tolerated. Limiting the number of consecutive nights and guaranteeing adequate rest afterwards are measures that cost little but are often sacrificed when departments are short-staffed.",
        "Above all, there needs to be a change in culture. The image of the heroic clinician who works on regardless of exhaustion is deeply rooted, and admitting tiredness can still be seen as weakness. Until it is accepted that a tired clinician is a potential risk to patients, rather than a dedicated one, individual strategies such as napping will remain only a partial solution."
      ],
      questions: [
        { q: "In the first paragraph, the writer makes the point that", o: ["coffee is an effective way to stay alert at night", "tiredness in the early morning is a natural process", "the suprachiasmatic nucleus is damaged by night work", "most staff dislike working night shifts"], a: 1, m: "paraphrase", why: "'Our internal clock… drives a natural dip in alertness in the early hours.' Coffee 'no amount… entirely overcomes' it." },
        { q: "Why does the writer compare lack of sleep to alcohol?", o: ["to show how seriously tiredness can affect performance", "to suggest staff should be tested before shifts", "to explain the legal limits for driving", "to argue that alcohol causes more errors"], a: 0, m: "purpose", why: "The comparison illustrates how impaired a tired person is." },
        { q: "What does the writer say about staff assessing their own tiredness?", o: ["They tend to overestimate it.", "They are usually accurate.", "They cannot be relied upon to do it well.", "They should use attention tests."], a: 2, m: "paraphrase", why: "'staff are often poor judges of their own impairment. Feeling fine is no guarantee of being safe.'" },
        { q: "The journey home after a night shift is mentioned as", o: ["a cause of depression", "a time when staff relax", "a reason to avoid working nights", "a specific danger for tired staff"], a: 3, m: "keyword", why: "'The commute home is a particular hazard' – hazard = danger." },
        { q: "According to paragraph 4, staff who have a long nap should", o: ["limit the nap to 20 minutes next time", "wait a while before resuming patient care", "avoid napping during their break", "expect improved alertness straight away"], a: 1, m: "keyword", why: "'staff who nap for longer should allow time to recover before returning to clinical tasks'." },
        { q: "What reason does the writer suggest for the slow return of rest facilities?", o: ["Their value is difficult to show in financial terms.", "Staff prefer to rest in their cars.", "Refurbishment is too expensive.", "There is no evidence that they help."], a: 0, m: "opinion", why: "'perhaps because the benefits are hard to measure on a balance sheet'. 'Perhaps' signals the writer's suggestion." },
        { q: "In paragraph 6, the writer argues that improvements to rotas", o: ["are too expensive for most departments", "are only useful for junior doctors", "are inexpensive but often not prioritised", "make day shifts more tiring"], a: 2, m: "paraphrase", why: "'measures that cost little but are often sacrificed when departments are short-staffed'." },
        { q: "What is the writer's main conclusion?", o: ["Napping is the best solution to fatigue.", "Attitudes to tiredness in healthcare must change.", "Heroic clinicians deliver the best care.", "Night shifts should be abolished."], a: 1, m: "opinion", why: "'Above all, there needs to be a change in culture.' 'Above all' signals the main point." }
      ]
    }
  ]
};
