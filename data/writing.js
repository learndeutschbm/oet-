// OET Writing practice: case notes, task and model letter for each case.
window.OET = window.OET || {};
OET.writing = {
  criteria: [
    ["Purpose", "Is the reason for writing clear in the first 1–2 sentences? Is it expanded (e.g. 'for assessment and management of…')?"],
    ["Content", "Did you include all information the reader NEEDS, and leave out what they don't?"],
    ["Conciseness & Clarity", "About 180–200 words in the body. Information summarised, no repetition."],
    ["Genre & Style", "Formal, objective, no contractions (don't → do not). Professional terms, but the reader's level considered."],
    ["Organisation & Layout", "Logical paragraphs: purpose → background/history → current situation → requests. Correct letter format."],
    ["Language", "Accurate grammar, spelling, punctuation. Full sentences, not note form."]
  ],
  cases: [
    {
      id: "w1", profession: "Nursing", type: "Discharge letter", topic: "Diabetes / foot ulcer",
      notes: `<b>Patient:</b> Mr George Mitchell, 68 y.o., retired bus driver. Lives with wife (Margaret, 66, arthritis – limited help).
<b>Admitted:</b> 12/11 – infected ulcer R heel. Discharge: 19/11.
<b>PMH:</b> Type 2 diabetes (15 yrs), insulin since 2022. Hypertension. Peripheral neuropathy both feet. Ex-smoker (quit 2015).
<b>Hospital course:</b> IV antibiotics 5 days → oral flucloxacillin 500 mg QID, 5 more days. Wound swab: Staph aureus. Ulcer 2 cm × 1.5 cm, granulating, mild exudate. BGLs erratic on admission (4–19 mmol/L), now 6–11.
Insulin regimen changed: glargine 20 units nocte (was 16).
Pt admits poor foot checks at home – "can't see underneath my feet".
Educated: daily foot inspection with mirror, appropriate footwear. Pt still unsure about new insulin dose.
<b>Mobility:</b> walks with frame, offloading boot R foot – must wear when walking.
<b>Plan:</b> wound dressing (silver alginate + foam) every 2 days; BGL monitoring QID; reinforce insulin education; podiatry appt 26/11; GP review 1 week.`,
      task: "Using the information in the case notes, write a letter to Ms Sarah Lewis, Community Nurse, Riverside Community Health Centre, 14 Park Road, Newtown, who will visit the patient at home.",
      model: `Ms Sarah Lewis
Community Nurse
Riverside Community Health Centre
14 Park Road
Newtown

19 November 2026

Dear Ms Lewis,

Re: Mr George Mitchell, aged 68

I am writing to refer Mr Mitchell, who is being discharged home today following treatment for an infected right heel ulcer, for wound care and diabetes support.

Mr Mitchell was admitted on 12 November. A wound swab grew Staphylococcus aureus, and he received five days of intravenous antibiotics. He will complete a further five days of oral flucloxacillin 500 mg four times daily. The ulcer currently measures 2 cm by 1.5 cm, is granulating and has mild exudate. It requires a silver alginate and foam dressing every second day.

He has type 2 diabetes with peripheral neuropathy. His blood glucose levels were erratic on admission but have stabilised at 6–11 mmol/L. His glargine dose has been increased to 20 units at night, and he remains unsure about this change, so further education would be appreciated, together with four-times-daily glucose monitoring.

Mr Mitchell admits that he has not been checking his feet as he cannot see the soles. He has been taught to use a mirror, but this needs reinforcing. He mobilises with a frame and must wear his offloading boot when walking. His wife has limited capacity to assist him.

He has a podiatry appointment on 26 November and a GP review in one week.

Yours sincerely,

Charge Nurse
Surgical Ward`
    },
    {
      id: "w2", profession: "Medicine", type: "Referral letter", topic: "Cardiology / chest pain",
      notes: `<b>Patient:</b> Mrs Elena Rossi, 57 y.o., accountant. Married, 2 adult children.
<b>Visit 1 (03/12):</b> c/o central chest tightness on exertion × 6 weeks – walking uphill, climbing stairs. Relieved by rest within 5 min. No pain at rest. Occasional breathlessness.
Obs: BP 152/94, HR 78 reg, BMI 31.
<b>PMH:</b> Hypercholesterolaemia (not on treatment – declined statin 2023). Gestational diabetes (1998).
<b>FH:</b> Father – MI aged 52. Brother – CABG aged 60.
<b>Social:</b> Smokes 15/day × 30 yrs. Alcohol 10 units/wk. Sedentary job, no exercise.
<b>Ix:</b> ECG – normal sinus rhythm, no acute changes. Total cholesterol 7.2 mmol/L, LDL 4.9. HbA1c 44 mmol/mol (pre-diabetic range).
<b>Mx:</b> Started aspirin 75 mg daily, atorvastatin 40 mg nocte, GTN spray PRN. Smoking cessation advice – pt keen, referred to quit service.
Advised to call ambulance if pain at rest or > 15 min.
<b>Plan:</b> Urgent referral – rapid access chest pain clinic for assessment (?stable angina).`,
      task: "Using the information in the case notes, write a letter of referral to Dr Michael Chen, Cardiologist, Rapid Access Chest Pain Clinic, City Hospital, Hill Street, Newtown.",
      model: `Dr Michael Chen
Cardiologist
Rapid Access Chest Pain Clinic
City Hospital
Hill Street
Newtown

3 December 2026

Dear Dr Chen,

Re: Mrs Elena Rossi, aged 57

I am writing to refer Mrs Rossi for urgent assessment of exertional chest pain, which I suspect is stable angina.

Mrs Rossi presented today with a six-week history of central chest tightness when walking uphill or climbing stairs, relieved by rest within five minutes. She has had occasional breathlessness but no pain at rest.

She has several cardiovascular risk factors. She has smoked 15 cigarettes a day for 30 years and has untreated hypercholesterolaemia, having declined a statin in 2023. Her father had a myocardial infarction at 52, and her brother underwent coronary artery bypass grafting at 60. She is sedentary and her BMI is 31.

On examination, her blood pressure was 152/94 mmHg and her pulse 78 and regular. Her ECG showed normal sinus rhythm with no acute changes. Total cholesterol was 7.2 mmol/L (LDL 4.9) and HbA1c 44 mmol/mol, which is in the pre-diabetic range.

I have started aspirin 75 mg daily, atorvastatin 40 mg at night and a GTN spray as required. She is motivated to stop smoking and has been referred to the quit service. She has been advised to call an ambulance if she experiences pain at rest or lasting more than 15 minutes.

I would be grateful for your assessment and further management.

Yours sincerely,

Dr
General Practitioner`
    },
    {
      id: "w3", profession: "Pharmacy", type: "Letter to GP", topic: "Drug interaction / warfarin",
      notes: `<b>Patient:</b> Mr Arthur Bennett, 74 y.o., widower, lives alone. Regular customer.
<b>Today (10/12):</b> presented new prescription from out-of-hours doctor: clarithromycin 500 mg BD × 7 days (chest infection).
<b>Current meds:</b> warfarin (AF) – dose per INR clinic, last INR 2.6 (target 2–3) on 28/11; bisoprolol 5 mg OD; ramipril 5 mg OD; omeprazole 20 mg OD.
<b>Concern:</b> clarithromycin ↑ warfarin effect → bleeding risk. Pt not aware. Out-of-hours service closed – unable to contact prescriber.
Pt reports: no bruising/bleeding currently. Mild cough, no fever today, eating normally.
Pharmacist action: discussed with pt; dispensed (infection needs treating) – advised signs of bleeding (bruising, blood in urine/stools, nosebleeds). Pt to attend INR clinic within 3–5 days. Pt agreed.
Pt also asks about OTC ibuprofen for back pain – advised to avoid (warfarin) – paracetamol instead.
<b>Request:</b> GP to arrange INR check; consider alternative antibiotic e.g. doxycycline if appropriate.`,
      task: "Write a letter to the patient's GP, Dr Fiona Grant, Oak Tree Surgery, 8 Elm Avenue, Newtown, explaining your concerns and requesting action.",
      model: `Dr Fiona Grant
Oak Tree Surgery
8 Elm Avenue
Newtown

10 December 2026

Dear Dr Grant,

Re: Mr Arthur Bennett, aged 74

I am writing regarding a potential interaction between warfarin and clarithromycin in Mr Bennett, and to request an urgent INR check.

Today, Mr Bennett presented a prescription from the out-of-hours service for clarithromycin 500 mg twice daily for seven days to treat a chest infection. As you know, he takes warfarin for atrial fibrillation, and his last INR on 28 November was 2.6. Clarithromycin can significantly increase the effect of warfarin and therefore his risk of bleeding. Unfortunately, I was unable to contact the prescriber as the service had closed.

As the infection required treatment, I dispensed the antibiotic. I explained the interaction to Mr Bennett and advised him to watch for bruising, nosebleeds or blood in his urine or stools. He currently has no signs of bleeding, a mild cough and no fever. He has agreed to have his INR checked within three to five days.

In addition, he asked about ibuprofen for back pain. I advised him to avoid it because of his warfarin and to use paracetamol instead.

I would be grateful if you could arrange an INR check and consider whether an alternative antibiotic, such as doxycycline, would be more appropriate. As he lives alone, close monitoring would be advisable.

Yours sincerely,

Pharmacist`
    },
    {
      id: "w4", profession: "Physiotherapy", type: "Referral letter", topic: "Orthopaedics / knee",
      notes: `<b>Patient:</b> Ms Chloe Turner, 34 y.o., primary school PE teacher. Plays netball (competitive, weekly).
<b>Referred by GP:</b> 15/10 – L knee pain after netball injury 01/10 (twisted landing).
<b>Initial ax:</b> swelling ++ within 2 hrs of injury. Locking × 3 episodes, giving way on stairs. Pain 6/10.
<b>Treatment (6 sessions, 15/10 – 26/11):</b> quads strengthening, balance, swelling management. Swelling ↓ (mild now). Pain 3/10.
<b>Today (03/12):</b> ongoing locking (2 episodes past fortnight), giving way during sideways movements. Positive McMurray's test (medial). Lachman's – increased laxity vs R knee.
<b>Function:</b> unable to return to netball; modified duties at work – can't demonstrate activities. Very frustrated.
<b>Impression:</b> ?medial meniscus tear ± ACL injury. Not responding fully to conservative management.
<b>Plan:</b> refer orthopaedic surgeon for assessment ± MRI. Continue home exercise programme. Advised avoid pivoting sports.`,
      task: "Write a letter to Mr David Okoye, Orthopaedic Surgeon, Sports Injury Clinic, Northside Hospital, 22 Bridge Street, Newtown, referring the patient for further assessment.",
      model: `Mr David Okoye
Orthopaedic Surgeon
Sports Injury Clinic
Northside Hospital
22 Bridge Street
Newtown

3 December 2026

Dear Mr Okoye,

Re: Ms Chloe Turner, aged 34

I am writing to refer Ms Turner, a PE teacher, for assessment of a suspected medial meniscus tear and possible anterior cruciate ligament (ACL) injury of her left knee, which has not responded fully to physiotherapy.

Ms Turner twisted her knee on landing while playing netball on 1 October. The knee swelled significantly within two hours, and she subsequently experienced locking and giving way on stairs.

She has attended six physiotherapy sessions, focusing on quadriceps strengthening, balance and swelling management. Although the swelling is now mild and her pain has reduced from 6/10 to 3/10, she has had two further episodes of locking in the past fortnight and her knee gives way during sideways movements.

On examination today, McMurray's test was positive medially, and Lachman's test showed increased laxity compared with the right knee.

Ms Turner is unable to return to netball and is on modified duties at work, as she cannot demonstrate activities to her pupils. She is understandably frustrated. She will continue her home exercise programme and has been advised to avoid pivoting sports.

I would be grateful for your assessment and consideration of an MRI scan.

Yours sincerely,

Physiotherapist`
    },
    {
      id: "w5", profession: "Dentistry", type: "Referral letter", topic: "Oral surgery / wisdom tooth",
      notes: `<b>Patient:</b> Mr Samuel Adeyemi, 26 y.o., software engineer.
<b>Dental hx:</b> regular attender. Good oral hygiene.
<b>Presenting (08/12):</b> pain lower R back × 10 days, swelling of gum, bad taste, difficulty opening mouth (mouth opening 25 mm – reduced). 3rd episode this year (Feb, July).
<b>Exam:</b> 48 partially erupted, mesioangular impaction. Operculum inflamed, pus on pressure. Submandibular lymph node R – tender, enlarged. Temp 37.9°C.
<b>X-ray (OPG):</b> 48 – roots close to inferior alveolar canal. Distal caries 47 (early).
<b>Medical hx:</b> asthma (salbutamol PRN). Allergy: penicillin (rash).
<b>Tx today:</b> irrigation chlorhexidine, metronidazole 400 mg TDS × 5 days. Pt advised warm saltwater rinses, paracetamol.
<b>Plan:</b> refer oral surgery – surgical removal 48 (recurrent pericoronitis, proximity to nerve – needs specialist). Restore 47 at practice after.`,
      task: "Write a letter to Dr Laura Kim, Oral Surgeon, Department of Oral and Maxillofacial Surgery, Central Dental Hospital, 5 King Street, Newtown, referring the patient.",
      model: `Dr Laura Kim
Oral Surgeon
Department of Oral and Maxillofacial Surgery
Central Dental Hospital
5 King Street
Newtown

8 December 2026

Dear Dr Kim,

Re: Mr Samuel Adeyemi, aged 26

I am writing to refer Mr Adeyemi for surgical removal of his lower right third molar (48) due to recurrent pericoronitis. Because of the tooth's proximity to the inferior alveolar canal, I believe specialist care is required.

Mr Adeyemi presented today with a ten-day history of pain, gum swelling and a bad taste in the lower right posterior region. This is his third episode this year, following similar infections in February and July.

On examination, 48 was partially erupted and mesioangularly impacted, with an inflamed operculum discharging pus on pressure. His right submandibular lymph node was tender and enlarged, his mouth opening was reduced to 25 mm and his temperature was 37.9°C. A panoramic radiograph showed that the roots of 48 are close to the inferior alveolar canal. Early distal caries was also noted on 47, which I will restore after the extraction.

Today I irrigated the area with chlorhexidine and prescribed metronidazole 400 mg three times daily for five days. Please note that he is allergic to penicillin and has asthma, managed with salbutamol as required.

I would be grateful if you could assess him and arrange removal of 48.

Yours sincerely,

Dentist`
    },
    {
      id: "w6", profession: "Nursing", type: "Transfer letter", topic: "Aged care / dementia",
      notes: `<b>Patient:</b> Mrs Dorothy Hughes, 84 y.o., widow. Daughter (Anne) – next of kin, visits daily.
<b>Admitted:</b> 28/11 – fall at home, # L wrist (cast, 6 weeks – ortho clinic 09/01). Transfer to residential aged care: 18/12.
<b>PMH:</b> Alzheimer's dementia (moderate). Osteoporosis. Hypothyroidism.
<b>Meds:</b> donepezil 10 mg nocte, levothyroxine 75 mcg mane (30 min before breakfast), alendronate 70 mg weekly (Mondays), calcium + vit D daily, paracetamol 1 g QID PRN.
<b>Cognition/behaviour:</b> oriented to person only. Becomes agitated late afternoon – responds well to calm voice, family photos, music (1950s songs). Wanders at night – sensor mat used.
<b>ADLs:</b> needs assistance with dressing, showering (cast cover). Eats independently with set-up; soft diet – has dentures (upper).
<b>Continence:</b> occasional urinary incontinence at night – pads.
<b>Mobility:</b> walks with 4-wheeled frame + 1 assist. High falls risk.
<b>Skin:</b> intact. Check cast edges daily.`,
      task: "Write a letter to Ms Rachel Green, Nurse Unit Manager, Greenfields Aged Care Home, 30 Valley Road, Newtown, who will be responsible for Mrs Hughes's care.",
      model: `Ms Rachel Green
Nurse Unit Manager
Greenfields Aged Care Home
30 Valley Road
Newtown

18 December 2026

Dear Ms Green,

Re: Mrs Dorothy Hughes, aged 84

I am writing regarding Mrs Hughes, who is being transferred to your facility today, to provide information for her continuing care.

Mrs Hughes was admitted on 28 November after a fall at home, in which she fractured her left wrist. Her arm is in a cast for six weeks, and she has an orthopaedic appointment on 9 January. Please check the cast edges daily.

She has moderate Alzheimer's dementia and is oriented to person only. She becomes agitated in the late afternoon but responds well to a calm voice, family photographs and 1950s music. She wanders at night, and a sensor mat has been effective.

She requires assistance with dressing and showering, using a cast cover. She eats independently once set up and has a soft diet, as she wears an upper denture. She has occasional night-time urinary incontinence, managed with pads. She walks with a four-wheeled frame and the assistance of one person, and is at high risk of falls.

Her medications are donepezil 10 mg at night, levothyroxine 75 mcg 30 minutes before breakfast, alendronate 70 mg every Monday, daily calcium and vitamin D, and paracetamol as required.

Her daughter, Anne, is her next of kin and visits daily.

Yours sincerely,

Registered Nurse
Orthopaedic Ward`
    }
  ]
};
