// Extra Reading practice (Part A sets 3–6). Original practice material, not clinical guidance.
window.OET = window.OET || {};
OET.reading.partA.push(
  {
    id: "ra3", title: "Acute asthma in adults", topic: "Respiratory", minutes: 15,
    texts: [
      { label: "A", title: "Severity assessment", html: `
<table><tr><th>Severity</th><th>Features (any one)</th></tr>
<tr><td>Moderate</td><td>Peak expiratory flow (PEF) 50–75% of best or predicted; no features of acute severe asthma</td></tr>
<tr><td>Acute severe</td><td>PEF 33–50%; respiratory rate 25/min or more; heart rate 110/min or more; unable to complete sentences in one breath</td></tr>
<tr><td>Life-threatening</td><td>PEF below 33%; SpO<sub>2</sub> below 92%; silent chest; cyanosis; exhaustion; altered conscious level; hypotension</td></tr></table>
<p>Measure PEF before and 15–30 minutes after starting treatment. Arterial blood gases are needed if SpO<sub>2</sub> is below 92%.</p>` },
      { label: "B", title: "Initial treatment", html: `
<ul><li>Give oxygen to maintain SpO<sub>2</sub> 94–98%.</li>
<li>Salbutamol 5 mg nebulised, driven by oxygen. Repeat every 15–30 minutes, or give continuously if response is poor.</li>
<li>Add ipratropium bromide 0.5 mg nebulised every 4–6 hours in acute severe or life-threatening asthma.</li>
<li>Prednisolone 40–50 mg orally once daily for at least 5 days. If the patient cannot swallow, give hydrocortisone 100 mg IV every 6 hours.</li>
<li>Consider a single dose of magnesium sulfate 2 g IV over 20 minutes after senior review.</li></ul>` },
      { label: "C", title: "Criteria for discharge", html: `
<p>Patients may be discharged when they have been stable on their usual inhaled treatment for 12–24 hours and their PEF is above 75% of best or predicted.</p>
<p>Before discharge: check inhaler technique, provide a written personal asthma action plan, and arrange a GP review within 2 working days. Patients who needed admission should be referred to a respiratory specialist clinic within 4 weeks.</p>` },
      { label: "D", title: "Patient leaflet: your asthma action plan", html: `
<p><b>Green zone</b> – no symptoms: take your preventer inhaler every day, even when you feel well.</p>
<p><b>Amber zone</b> – waking at night, using your reliever more than 3 times a week: increase your reliever to 2–4 puffs every 4 hours and see your GP or nurse within 48 hours.</p>
<p><b>Red zone</b> – reliever not helping, too breathless to talk: take 1 puff every 30–60 seconds, up to 10 puffs, and call 999 if you don't feel better.</p>
<p>Rinse your mouth after using a steroid preventer to reduce the risk of oral thrush.</p>` }
    ],
    questions: [
      { n: 1, type: "match", q: "how often a patient should repeat their nebuliser", a: "B", m: "skim", why: "Text B is the treatment list: salbutamol 'repeat every 15–30 minutes'." },
      { n: 2, type: "match", q: "what a patient should do if symptoms wake them at night", a: "D", m: "paraphrase", why: "Text D, amber zone: 'waking at night… increase your reliever'." },
      { n: 3, type: "match", q: "which test is required when oxygen levels are low", a: "A", m: "keyword", why: "Text A: 'Arterial blood gases are needed if SpO2 is below 92%'." },
      { n: 4, type: "match", q: "follow-up appointments after a hospital stay", a: "C", m: "skim", why: "Text C: GP review within 2 working days and specialist clinic within 4 weeks." },
      { n: 5, type: "match", q: "an alternative drug for patients unable to take tablets", a: "B", m: "paraphrase", why: "Text B: 'If the patient cannot swallow, give hydrocortisone 100 mg IV'." },
      { n: 6, type: "match", q: "a way to prevent a side effect of preventer inhalers", a: "D", m: "keyword", why: "Text D: 'Rinse your mouth… to reduce the risk of oral thrush'." },
      { n: 7, type: "match", q: "signs that a patient's life may be in danger", a: "A", m: "keyword", why: "Text A, row 'Life-threatening'." },
      { n: 8, type: "short", q: "What PEF percentage indicates life-threatening asthma?", a: ["below 33%", "<33%", "less than 33%", "33%"], m: "scanNum", why: "Text A: 'PEF below 33%'." },
      { n: 9, type: "short", q: "What heart rate is a feature of acute severe asthma?", a: ["110/min or more", "110 or more", "110/min", "110", "110 or above"], m: "scanNum", why: "Text A: 'heart rate 110/min or more'." },
      { n: 10, type: "short", q: "What dose of salbutamol is nebulised?", a: ["5 mg", "5mg"], m: "scanNum", why: "Text B: 'Salbutamol 5 mg nebulised'." },
      { n: 11, type: "short", q: "How often is ipratropium bromide given?", a: ["every 4-6 hours", "every 4–6 hours", "4-6 hourly", "4-6 hours"], m: "scanNum", why: "Text B: 'every 4–6 hours'." },
      { n: 12, type: "short", q: "For how many days at least should prednisolone be taken?", a: ["5", "five", "5 days", "five days"], m: "scanNum", why: "Text B: 'for at least 5 days'." },
      { n: 13, type: "short", q: "Which IV drug may be considered after senior review?", a: ["magnesium sulfate", "magnesium sulphate", "magnesium"], m: "keyword", why: "Text B: 'Consider a single dose of magnesium sulfate 2 g IV… after senior review'." },
      { n: 14, type: "short", q: "What document must patients be given before discharge?", a: ["written personal asthma action plan", "personal asthma action plan", "asthma action plan", "a written personal asthma action plan"], m: "exact", why: "Text C: 'provide a written personal asthma action plan'." },
      { n: 15, type: "complete", q: "Magnesium sulfate should be given over ______.", a: ["20 minutes", "twenty minutes"], m: "scanNum", why: "Text B: '2 g IV over 20 minutes'." },
      { n: 16, type: "complete", q: "Before discharge, a patient's PEF should be above ______ of best or predicted.", a: ["75%", "75 %", "75"], m: "scanNum", why: "Text C: 'PEF is above 75%'. Text A uses 50–75% for moderate asthma, a trap." },
      { n: 17, type: "complete", q: "Patients must have been stable on usual treatment for ______ before going home.", a: ["12-24 hours", "12–24 hours", "12 to 24 hours"], m: "scanNum", why: "Text C: 'stable… for 12–24 hours'." },
      { n: 18, type: "complete", q: "In the red zone, patients may take up to ______ of their reliever.", a: ["10 puffs", "ten puffs", "10"], m: "scanNum", why: "Text D: '1 puff every 30–60 seconds, up to 10 puffs'." },
      { n: 19, type: "complete", q: "In the amber zone, patients should see a GP or nurse within ______.", a: ["48 hours", "forty-eight hours", "2 days"], m: "scanNum", why: "Text D: 'see your GP or nurse within 48 hours'. Don't confuse it with '2 working days' (Text C)." },
      { n: 20, type: "complete", q: "A patient who is unable to finish ______ in one breath has acute severe asthma.", a: ["sentences"], m: "exact", why: "Text A: 'unable to complete sentences in one breath'." }
    ]
  },
  {
    id: "ra4", title: "Pressure injury prevention", topic: "Wound care", minutes: 15,
    texts: [
      { label: "A", title: "Risk assessment", html: `
<p>Complete a Braden Scale assessment within 6 hours of admission and repeat it daily, or whenever the patient's condition changes.</p>
<table><tr><th>Braden score</th><th>Risk</th></tr><tr><td>19–23</td><td>Not at risk</td></tr><tr><td>15–18</td><td>Mild</td></tr><tr><td>13–14</td><td>Moderate</td></tr><tr><td>10–12</td><td>High</td></tr><tr><td>9 or below</td><td>Very high</td></tr></table>
<p>A <b>lower</b> score indicates a higher risk. Patients scoring 12 or below require a pressure-redistributing mattress.</p>` },
      { label: "B", title: "Staging pressure injuries", html: `
<p><b>Stage 1:</b> intact skin with non-blanchable redness. <b>Stage 2:</b> partial-thickness skin loss; may look like a blister. <b>Stage 3:</b> full-thickness skin loss; fat may be visible. <b>Stage 4:</b> full-thickness loss with exposed bone, tendon or muscle.</p>
<p><b>Unstageable:</b> the base is covered by slough or eschar, so the depth cannot be seen. <b>Deep tissue injury:</b> purple or maroon area of intact skin.</p>
<p>Photograph all injuries of Stage 2 or above, with the patient's consent.</p>` },
      { label: "C", title: "Prevention bundle", html: `
<ul><li>Reposition at-risk patients at least every 4 hours, and every 2 hours if high or very high risk.</li>
<li>Keep the head of the bed at 30 degrees or less unless contraindicated, to reduce shear.</li>
<li>Use heel-offloading boots for patients who cannot move their legs independently.</li>
<li>Apply barrier cream after each episode of incontinence. Do not massage reddened areas.</li>
<li>Refer patients with a Braden nutrition subscore of 2 or less to the dietitian.</li></ul>` },
      { label: "D", title: "Reporting and referral", html: `
<p>Report every Stage 2 or above pressure injury through the incident system within 24 hours. Injuries present on admission must also be reported, marked 'present on admission'.</p>
<p>Refer to the tissue viability nurse (TVN) for any Stage 3, Stage 4 or unstageable injury, and for any deep tissue injury. The TVN aims to review referrals within 2 working days.</p>` }
    ],
    questions: [
      { n: 1, type: "match", q: "what a blister-like injury is classified as", a: "B", m: "skim", why: "Text B describes the stages: Stage 2 'may look like a blister'." },
      { n: 2, type: "match", q: "injuries that existed before the patient came into hospital", a: "D", m: "paraphrase", why: "Text D: 'Injuries present on admission must also be reported'." },
      { n: 3, type: "match", q: "how often to turn a patient", a: "C", m: "paraphrase", why: "Text C: 'Reposition… every 4 hours'. Turn = reposition." },
      { n: 4, type: "match", q: "when risk should be reassessed", a: "A", m: "keyword", why: "Text A: 'repeat it daily, or whenever the patient's condition changes'." },
      { n: 5, type: "match", q: "an action to avoid on red skin", a: "C", m: "keyword", why: "Text C: 'Do not massage reddened areas'." },
      { n: 6, type: "match", q: "how quickly a specialist nurse will see the patient", a: "D", m: "keyword", why: "Text D: 'The TVN aims to review referrals within 2 working days'." },
      { n: 7, type: "match", q: "when a photograph should be taken", a: "B", m: "keyword", why: "Text B: 'Photograph all injuries of Stage 2 or above'." },
      { n: 8, type: "short", q: "Within how many hours of admission must the first Braden assessment be done?", a: ["6", "six", "6 hours", "six hours"], m: "scanNum", why: "Text A: 'within 6 hours of admission'." },
      { n: 9, type: "short", q: "What Braden score range indicates moderate risk?", a: ["13-14", "13–14", "13 to 14"], m: "scanNum", why: "Text A table: 13–14 = moderate." },
      { n: 10, type: "short", q: "What equipment is needed for a score of 12 or below?", a: ["pressure-redistributing mattress", "a pressure-redistributing mattress", "pressure redistributing mattress"], m: "exact", why: "Text A: 'require a pressure-redistributing mattress'." },
      { n: 11, type: "short", q: "What covers the base of an unstageable injury?", a: ["slough or eschar", "slough", "eschar", "slough and eschar"], m: "keyword", why: "Text B: 'covered by slough or eschar'." },
      { n: 12, type: "short", q: "What colour is a deep tissue injury?", a: ["purple or maroon", "purple", "maroon", "purple/maroon"], m: "keyword", why: "Text B: 'purple or maroon area of intact skin'." },
      { n: 13, type: "short", q: "How often should high-risk patients be repositioned?", a: ["every 2 hours", "2 hourly", "2-hourly", "2 hours", "every two hours"], m: "scanNum", why: "Text C: 'every 2 hours if high or very high risk'. Every 4 hours is for other at-risk patients." },
      { n: 14, type: "short", q: "What should be applied after each episode of incontinence?", a: ["barrier cream"], m: "keyword", why: "Text C: 'Apply barrier cream after each episode of incontinence'." },
      { n: 15, type: "complete", q: "The head of the bed should be kept at ______ or less to reduce shear.", a: ["30 degrees", "30°", "30"], m: "scanNum", why: "Text C: '30 degrees or less'." },
      { n: 16, type: "complete", q: "Patients who cannot move their legs need ______.", a: ["heel-offloading boots", "heel offloading boots"], m: "exact", why: "Text C: 'Use heel-offloading boots'." },
      { n: 17, type: "complete", q: "Patients with a nutrition subscore of 2 or less should be referred to the ______.", a: ["dietitian", "dietician"], m: "keyword", why: "Text C: 'Refer… to the dietitian'." },
      { n: 18, type: "complete", q: "Stage 2 injuries must be reported within ______.", a: ["24 hours", "twenty-four hours"], m: "scanNum", why: "Text D: 'within 24 hours'." },
      { n: 19, type: "complete", q: "In a Stage 4 injury, bone, tendon or ______ may be exposed.", a: ["muscle"], m: "exact", why: "Text B: 'exposed bone, tendon or muscle'." },
      { n: 20, type: "complete", q: "A Braden score of ______ or below means very high risk.", a: ["9", "nine"], m: "scanNum", why: "Text A table: '9 or below – Very high'. Remember: LOWER score = HIGHER risk." }
    ]
  },
  {
    id: "ra5", title: "Warfarin therapy", topic: "Anticoagulation", minutes: 15,
    texts: [
      { label: "A", title: "Target INR ranges", html: `
<table><tr><th>Indication</th><th>Target INR</th><th>Usual duration</th></tr>
<tr><td>Deep vein thrombosis (DVT), first episode</td><td>2.5 (range 2.0–3.0)</td><td>3 months</td></tr>
<tr><td>Pulmonary embolism (PE)</td><td>2.5</td><td>3–6 months</td></tr>
<tr><td>Atrial fibrillation</td><td>2.5</td><td>Long term</td></tr>
<tr><td>Mechanical mitral valve</td><td>3.5 (range 3.0–4.0)</td><td>Lifelong</td></tr></table>` },
      { label: "B", title: "Managing a high INR", html: `
<p><b>INR 5.0–8.0, no bleeding:</b> withhold 1–2 doses and reduce the maintenance dose.</p>
<p><b>INR above 8.0, no bleeding:</b> stop warfarin; give vitamin K 1–5 mg orally. Recheck INR the next day.</p>
<p><b>Major bleeding (any INR):</b> stop warfarin; give vitamin K 5–10 mg by slow IV injection and prothrombin complex concentrate. Seek urgent haematology advice.</p>` },
      { label: "C", title: "Interactions", html: `
<p>Many drugs affect warfarin. <b>Increase INR:</b> clarithromycin, erythromycin, metronidazole, fluconazole, amiodarone. <b>Decrease INR:</b> carbamazepine, rifampicin, St John's wort.</p>
<p>Check INR within 3–5 days of starting or stopping any interacting medicine. Avoid NSAIDs such as ibuprofen because of the increased risk of gastrointestinal bleeding.</p>` },
      { label: "D", title: "Patient information", html: `
<p>Take your warfarin at the same time each day, usually in the evening. If you miss a dose, take it the same day if you remember; never take a double dose the next day.</p>
<p>Keep your diet steady: sudden large changes in green leafy vegetables can affect your INR. Limit alcohol and do not binge drink.</p>
<p>Always carry your yellow anticoagulant alert card and show it to your dentist and pharmacist.</p>` }
    ],
    questions: [
      { n: 1, type: "match", q: "what to do if bleeding is serious", a: "B", m: "keyword", why: "Text B: 'Major bleeding (any INR)'." },
      { n: 2, type: "match", q: "how long a patient will need treatment", a: "A", m: "skim", why: "Text A has a column 'Usual duration'." },
      { n: 3, type: "match", q: "foods that may affect blood tests", a: "D", m: "paraphrase", why: "Text D: 'green leafy vegetables can affect your INR'." },
      { n: 4, type: "match", q: "herbal products that reduce warfarin's effect", a: "C", m: "keyword", why: "Text C: St John's wort is listed under 'Decrease INR'." },
      { n: 5, type: "match", q: "advice on forgotten tablets", a: "D", m: "paraphrase", why: "Text D: 'If you miss a dose…'." },
      { n: 6, type: "match", q: "the highest INR target", a: "A", m: "scanNum", why: "Text A: mechanical mitral valve 3.5." },
      { n: 7, type: "match", q: "when to take a blood test after a change in other medication", a: "C", m: "keyword", why: "Text C: 'Check INR within 3–5 days of starting or stopping any interacting medicine'." },
      { n: 8, type: "short", q: "What is the target INR for a first DVT?", a: ["2.5"], m: "scanNum", why: "Text A: '2.5 (range 2.0–3.0)'." },
      { n: 9, type: "short", q: "How long is warfarin usually given for PE?", a: ["3-6 months", "3–6 months", "3 to 6 months"], m: "scanNum", why: "Text A: PE = 3–6 months." },
      { n: 10, type: "short", q: "What oral dose of vitamin K is given for INR above 8.0?", a: ["1-5 mg", "1–5 mg", "1 to 5 mg", "1-5mg"], m: "scanNum", why: "Text B: 'vitamin K 1–5 mg orally'. 5–10 mg IV is for major bleeding." },
      { n: 11, type: "short", q: "What product is given with IV vitamin K in major bleeding?", a: ["prothrombin complex concentrate", "pcc"], m: "keyword", why: "Text B: 'and prothrombin complex concentrate'." },
      { n: 12, type: "short", q: "Which specialty should be contacted urgently in major bleeding?", a: ["haematology", "hematology"], m: "keyword", why: "Text B: 'Seek urgent haematology advice'." },
      { n: 13, type: "short", q: "Which antifungal increases INR?", a: ["fluconazole"], m: "keyword", why: "Text C lists fluconazole under 'Increase INR'. Your general knowledge tells you it's the antifungal." },
      { n: 14, type: "short", q: "What should patients always carry?", a: ["yellow anticoagulant alert card", "anticoagulant alert card", "alert card", "yellow alert card"], m: "exact", why: "Text D: 'carry your yellow anticoagulant alert card'." },
      { n: 15, type: "complete", q: "For INR 5.0–8.0 without bleeding, withhold ______ doses.", a: ["1-2", "1–2", "1 or 2", "one or two"], m: "scanNum", why: "Text B: 'withhold 1–2 doses'." },
      { n: 16, type: "complete", q: "NSAIDs increase the risk of ______ bleeding.", a: ["gastrointestinal", "gi"], m: "exact", why: "Text C: 'increased risk of gastrointestinal bleeding'." },
      { n: 17, type: "complete", q: "Patients should not take a ______ if they miss a dose.", a: ["double dose"], m: "exact", why: "Text D: 'never take a double dose the next day'." },
      { n: 18, type: "complete", q: "Patients with a mechanical mitral valve need warfarin ______.", a: ["lifelong", "for life"], m: "keyword", why: "Text A: 'Lifelong'." },
      { n: 19, type: "complete", q: "Warfarin is usually taken in the ______.", a: ["evening"], m: "keyword", why: "Text D: 'usually in the evening'." },
      { n: 20, type: "complete", q: "Patients should show their card to their dentist and ______.", a: ["pharmacist"], m: "exact", why: "Text D: 'show it to your dentist and pharmacist'." }
    ]
  },
  {
    id: "ra6", title: "Sepsis in adults", topic: "Emergency care", minutes: 15,
    texts: [
      { label: "A", title: "Recognising sepsis", html: `
<p>Suspect sepsis in any patient with a suspected infection and a NEWS2 score of 5 or more, or a single parameter scoring 3.</p>
<p><b>Red flags:</b> new confusion; systolic BP 90 mmHg or less; heart rate over 130/min; respiratory rate 25/min or more; needing oxygen to keep SpO<sub>2</sub> at 92% or more; non-blanching rash; no urine output in the last 18 hours; lactate 2 mmol/L or more.</p>` },
      { label: "B", title: "The Sepsis Six (complete within 1 hour)", html: `
<ol><li>Give oxygen to keep SpO<sub>2</sub> 94–98% (88–92% if at risk of CO<sub>2</sub> retention).</li>
<li>Take blood cultures – before antibiotics, if this does not delay treatment.</li>
<li>Give IV antibiotics according to local policy.</li>
<li>Give an IV fluid bolus of 500 ml crystalloid over 15 minutes if hypotensive or lactate is raised.</li>
<li>Measure lactate and full blood count.</li>
<li>Monitor urine output hourly; consider a catheter.</li></ol>` },
      { label: "C", title: "Escalation", html: `
<p>Any patient with a red flag must be reviewed by a doctor of registrar grade or above within 30 minutes.</p>
<p>Contact critical care outreach if, after 1 litre of fluid in total, systolic BP remains below 90 mmHg or lactate remains 4 mmol/L or above. Reassess the patient, including lactate, within 1 hour of completing the Sepsis Six.</p>` },
      { label: "D", title: "Information for relatives", html: `
<p>Sepsis happens when the body's response to an infection starts to damage its own organs. It can affect anyone, but babies, older people and those with weak immune systems are most at risk.</p>
<p>Many people make a full recovery. Some have problems for months afterwards, such as tiredness, poor sleep, low mood or hair loss. This is sometimes called post-sepsis syndrome. Ask the ward for a copy of the recovery booklet.</p>` }
    ],
    questions: [
      { n: 1, type: "match", q: "longer-term effects after sepsis", a: "D", m: "paraphrase", why: "Text D: 'problems for months afterwards… post-sepsis syndrome'." },
      { n: 2, type: "match", q: "who must assess a patient with a red flag", a: "C", m: "keyword", why: "Text C: 'reviewed by a doctor of registrar grade or above'." },
      { n: 3, type: "match", q: "a time limit for starting the initial treatment", a: "B", m: "keyword", why: "Text B's title: 'complete within 1 hour'." },
      { n: 4, type: "match", q: "which groups of people are most vulnerable", a: "D", m: "paraphrase", why: "Text D: 'babies, older people and those with weak immune systems are most at risk'." },
      { n: 5, type: "match", q: "a type of skin rash that is a warning sign", a: "A", m: "keyword", why: "Text A red flags: 'non-blanching rash'." },
      { n: 6, type: "match", q: "when to involve the intensive care team", a: "C", m: "paraphrase", why: "Text C: 'Contact critical care outreach if…'." },
      { n: 7, type: "match", q: "how much fluid to give initially", a: "B", m: "scanNum", why: "Text B: '500 ml crystalloid over 15 minutes'." },
      { n: 8, type: "short", q: "What NEWS2 score suggests sepsis in a patient with infection?", a: ["5 or more", "5", "five or more", "5 or above"], m: "scanNum", why: "Text A: 'NEWS2 score of 5 or more'." },
      { n: 9, type: "short", q: "What heart rate is a red flag?", a: ["over 130/min", "over 130", ">130/min", "more than 130", "130"], m: "scanNum", why: "Text A: 'heart rate over 130/min'." },
      { n: 10, type: "short", q: "No urine output for how many hours is a red flag?", a: ["18", "18 hours", "eighteen hours"], m: "scanNum", why: "Text A: 'no urine output in the last 18 hours'." },
      { n: 11, type: "short", q: "What lactate level is a red flag?", a: ["2 mmol/l or more", "2 mmol/l", "2 or more", ">2 mmol/l", "2"], m: "scanNum", why: "Text A: 'lactate 2 mmol/L or more'. In Text C, 4 mmol/L is the level for critical care, a different number." },
      { n: 12, type: "short", q: "How often should urine output be monitored?", a: ["hourly", "every hour"], m: "keyword", why: "Text B: 'Monitor urine output hourly'." },
      { n: 13, type: "short", q: "What should be taken before antibiotics if it does not delay treatment?", a: ["blood cultures"], m: "keyword", why: "Text B, step 2." },
      { n: 14, type: "short", q: "Within how many minutes must a red-flag patient be reviewed?", a: ["30", "30 minutes", "thirty minutes"], m: "scanNum", why: "Text C: 'within 30 minutes'." },
      { n: 15, type: "complete", q: "Patients at risk of CO2 retention should have an SpO2 target of ______.", a: ["88-92%", "88–92%", "88 to 92%"], m: "scanNum", why: "Text B, step 1." },
      { n: 16, type: "complete", q: "A fluid bolus is given if the patient is hypotensive or ______ is raised.", a: ["lactate"], m: "exact", why: "Text B: 'if hypotensive or lactate is raised'." },
      { n: 17, type: "complete", q: "Critical care outreach is contacted if BP stays low after ______ of fluid in total.", a: ["1 litre", "one litre", "1 l", "1l"], m: "scanNum", why: "Text C: 'after 1 litre of fluid in total'." },
      { n: 18, type: "complete", q: "Patients should be reassessed within ______ of completing the Sepsis Six.", a: ["1 hour", "one hour", "an hour"], m: "scanNum", why: "Text C: 'within 1 hour of completing the Sepsis Six'." },
      { n: 19, type: "complete", q: "Hair loss after sepsis may be part of ______.", a: ["post-sepsis syndrome", "post sepsis syndrome"], m: "exact", why: "Text D: 'This is sometimes called post-sepsis syndrome'." },
      { n: 20, type: "complete", q: "Relatives can ask the ward for a copy of the ______.", a: ["recovery booklet"], m: "exact", why: "Text D: 'Ask the ward for a copy of the recovery booklet'." }
    ]
  }
);
