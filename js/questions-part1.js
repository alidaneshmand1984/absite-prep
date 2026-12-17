export const QUESTIONS_PART_1 = [
  {
    "id": "q-tr-01",
    "domain": "trauma",
    "subtopic": "Splenic Trauma & Hemodynamic Instability",
    "level": "Junior",
    "vitals": [
      {
        "label": "HR 132 bpm",
        "abnormal": true
      },
      {
        "label": "BP 78/46 mmHg",
        "abnormal": true
      },
      {
        "label": "RR 28/min",
        "abnormal": true
      },
      {
        "label": "SpO2 96% RA",
        "abnormal": false
      },
      {
        "label": "FAST: + LUQ & Pelvis",
        "abnormal": true
      }
    ],
    "stem": "A 29-year-old unrestrained driver arrives in the trauma bay after a high-speed lateral MVC. He is diaphoretic and agitated. Breath sounds are equal bilaterally, the pelvis is stable to gentle compression, and FAST shows abundant free fluid in Morison pouch and the splenorenal recess. After initiating balanced 1:1:1 massive transfusion (2 units PRBC and 2 units FFP), his blood pressure briefly rises to 92/58 mmHg before dropping back to 76/48 mmHg.",
    "question": "What is the most appropriate next step in management?",
    "choices": [
      "Place a diagnostic peritoneal lavage catheter to confirm hemoperitoneum",
      "Perform immediate exploratory laparotomy",
      "Obtain CT abdomen/pelvis with IV contrast to grade solid organ injury",
      "Transport immediately to interventional radiology for splenic artery angioembolization",
      "Administer an additional 2 L of isotonic crystalloid and reassess"
    ],
    "correctIndex": 1,
    "bottomLine": "Hemodynamically unstable blunt trauma patient with a positive FAST goes straight to the OR for exploratory laparotomy — never to CT or IR.",
    "explanation": "This patient is a transient responder in Class III–IV hemorrhagic shock with a positive FAST indicating intra-abdominal hemorrhage. Regardless of organ grade, persistent hemodynamic instability despite resuscitation with a positive FAST is an absolute indication for emergent exploratory laparotomy (and damage-control resuscitation).",
    "distractors": [
      "A (DPL): Unnecessary when FAST is already unequivocally positive for free fluid.",
      "C (CT scan): CT (\"the donut of truth\") is strictly contraindicated in hemodynamically unstable trauma patients.",
      "D (Angioembolization): Reserved for hemodynamically stable patients with active contrast extravasation (blush), pseudoaneurysm, or high-grade (AAST IV–V) splenic injury on CT.",
      "E (2 L crystalloid): Excess crystalloid worsens dilutional coagulopathy, hypothermia, and acidosis (lethal triad); resuscitation has already failed to stabilize him."
    ],
    "pearl": "Remember post-splenectomy vaccines (SHiN — S. pneumoniae, H. influenzae type b, N. meningitidis) are given 14 days post-op in trauma patients (or prior to discharge if follow-up is unreliable) to maximize antibody response."
  },
  {
    "id": "q-tr-02",
    "domain": "trauma",
    "subtopic": "Penetrating Neck Trauma (Zones)",
    "level": "Senior",
    "vitals": [
      {
        "label": "HR 108 bpm",
        "abnormal": true
      },
      {
        "label": "BP 118/74 mmHg",
        "abnormal": false
      },
      {
        "label": "RR 20/min",
        "abnormal": false
      },
      {
        "label": "Voice: Normal",
        "abnormal": false
      }
    ],
    "stem": "A 34-year-old man sustains a single stab wound to the left anterior neck between the cricoid cartilage and the angle of the mandible that clearly violates the platysma. He is hemodynamically stable, speaking in full sentences without stridor, hemoptysis, or subcutaneous emphysema. There is no expanding hematoma, active pulsatile bleeding, bruit, or focal neurologic deficit.",
    "question": "What is the most appropriate next diagnostic step?",
    "choices": [
      "Immediate mandatory operative neck exploration via left sternocleidomastoid incision",
      "Observation for 24 hours with serial physical examinations alone",
      "CT angiography (CTA) of the neck",
      "Four-vessel catheter angiography, bronchoscopy, and rigid esophagoscopy",
      "Local wound exploration in the emergency department to verify platysmal depth"
    ],
    "correctIndex": 2,
    "bottomLine": "Modern \"no-zone\" management: Hemodynamically stable penetrating neck injury with platysmal violation and NO hard signs undergoes CT angiography (CTA) of the neck.",
    "explanation": "This is a Zone II injury (cricoid cartilage to angle of mandible) without \"hard signs\" of vascular or aerodigestive injury (expanding/pulsatile hematoma, active hemorrhage, shock, bruit/thrill, airway compromise, bubbling wound, massive subcutaneous emphysema, hematemesis). Modern Western Trauma/EAST \"no-zone\" guidelines recommend CTA of the neck first in stable patients with platysmal penetration; if CTA suggests trajectory near the aerodigestive tract, targeted endoscopy/esophagram follows.",
    "distractors": [
      "A (Mandatory exploration): Historically used for Zone II, now reserved for unstable patients or those with hard signs of vascular/aerodigestive injury.",
      "B (Observation alone): Violating the platysma requires vascular/trajectory evaluation via CTA to avoid missed pseudoaneurysm or esophageal injury.",
      "D (Invasive triple workup): Invasive angiography has been superseded by high-resolution CTA as the initial screening modality.",
      "E (Local wound exploration): Contraindicated in neck wounds violating the platysma — probing can dislodge a clot and trigger catastrophic hemorrhage."
    ],
    "pearl": "Neck Zones: Zone I = clavicles to cricoid (mediastinal vessels, highest mortality); Zone II = cricoid to angle of mandible (most common, easiest surgical exposure); Zone III = angle of mandible to skull base (distal ICA, often endovascular)."
  },
  {
    "id": "q-tr-03",
    "domain": "trauma",
    "subtopic": "Thromboelastography (TEG) Guided Transfusion",
    "level": "Senior",
    "vitals": [
      {
        "label": "R time: 4.5 min (nl 4–9)",
        "abnormal": false
      },
      {
        "label": "K time: 5.8 min (nl 1–3)",
        "abnormal": true
      },
      {
        "label": "α-angle: 38° (nl 55–78°)",
        "abnormal": true
      },
      {
        "label": "MA: 58 mm (nl 51–69)",
        "abnormal": false
      },
      {
        "label": "LY30: 1.2% (nl <3%)",
        "abnormal": false
      }
    ],
    "stem": "A 46-year-old woman undergoing damage-control laparotomy after a motorcycle crash develops diffuse microvascular oozing from raw peritoneal surfaces. Core temperature is 36.8°C and ionized calcium is 1.18 mmol/L. Rapid thromboelastography (TEG) results are shown above.",
    "question": "Which blood product or hemostatic agent is specifically indicated by this TEG profile?",
    "choices": [
      "Platelets",
      "Tranexamic acid (TXA)",
      "Protamine sulfate",
      "Cryoprecipitate",
      "Fresh frozen plasma (FFP)"
    ],
    "correctIndex": 3,
    "bottomLine": "Prolonged K time and decreased α-angle reflect impaired fibrin cross-linking / hypofibrinogenemia → treat with Cryoprecipitate.",
    "explanation": "TEG isolates each phase of hemostasis: R time reflects clotting factor initiation (treat prolonged R with FFP); K time and α-angle reflect rate of clot kinetics and fibrinogen polymerization (treat prolonged K / low α-angle with Cryoprecipitate); Maximum Amplitude (MA) reflects platelet function/number (treat low MA with Platelets ± DDAVP); LY30 >3% reflects hyperfibrinolysis (treat with Tranexamic acid).",
    "distractors": [
      "A (Platelets): Indicated for reduced Maximum Amplitude (MA <50 mm), which is normal here.",
      "B (TXA): Indicated for hyperfibrinolysis (LY30 >3%) or empirically within 3 hours of severe trauma (CRASH-2).",
      "C (Protamine): Used to reverse unfractionated heparin (which markedly prolongs R time, corrected on heparinase TEG).",
      "E (FFP): Indicated for a prolonged R time (clotting factor deficiency), which is normal here at 4.5 min."
    ],
    "pearl": "ABSITE TEG Quartet: R ↑ → FFP | K ↑ / α ↓ → Cryo | MA ↓ → Platelets | LY30 ↑ (>3%) → TXA."
  },
  {
    "id": "q-tr-04",
    "domain": "trauma",
    "subtopic": "Burn Resuscitation & Inhalation Injury",
    "level": "Junior",
    "vitals": [
      {
        "label": "Weight: 80 kg",
        "abnormal": false
      },
      {
        "label": "TBSA: 40% (2nd/3rd°)",
        "abnormal": true
      },
      {
        "label": "HR 118 bpm",
        "abnormal": true
      },
      {
        "label": "BP 108/68 mmHg",
        "abnormal": false
      },
      {
        "label": "UOP: 15 mL/hr",
        "abnormal": true
      }
    ],
    "stem": "An 80-kg 42-year-old man suffers 40% TBSA partial- and full-thickness flame burns to his anterior trunk, bilateral arms, and anterior thighs in a house fire. He arrives 2 hours after the injury, intubated with carbonaceous sputum. He has received 1,000 mL of Lactated Ringer (LR) en route.",
    "question": "Using the Parkland formula (4 mL/kg/%TBSA), what hourly LR rate should be administered over the next 6 hours, and what is the primary clinical endpoint to titrate fluids?",
    "choices": [
      "1,067 mL/hr; titrate to urine output of 0.5 mL/kg/hr (40 mL/hr)",
      "1,600 mL/hr; titrate to urine output of 1.0–1.5 mL/kg/hr",
      "800 mL/hr; titrate to central venous pressure of 10–12 mmHg",
      "533 mL/hr; titrate to serum lactate normalization",
      "900 mL/hr; titrate to urine output of 0.5 mL/kg/hr (40 mL/hr)"
    ],
    "correctIndex": 4,
    "bottomLine": "Parkland 24h = 4 × kg × %TBSA; give half in the first 8 hours FROM TIME OF BURN, subtracting pre-hospital fluid, then titrate to adult UOP 0.5 mL/kg/hr.",
    "explanation": "Total 24-hour Parkland volume = 4 mL × 80 kg × 40% = 12,800 mL. Half (6,400 mL) is given in the first 8 hours from the TIME OF INJURY (not arrival). Subtracting the 1,000 mL already given leaves 5,400 mL over the remaining 6 hours = 900 mL/hr. Formulas are only starting estimates: fluids must be titrated hourly to maintain adult urine output at 0.5 mL/kg/hr (~30–50 mL/hr) to prevent both under-resuscitation and fluid creep/compartment syndrome.",
    "distractors": [
      "A (1,067 mL/hr): Forgets to subtract the 1,000 mL already infused (6,400 / 6 = 1,067).",
      "B (1.0–1.5 mL/kg/hr): High UOP target of 1–1.5 mL/kg/hr (75–100 mL/hr) is reserved for high-voltage electrical burns with myoglobinuria/rhabdomyolysis, or pediatrics (<30 kg targets 1 mL/kg/hr).",
      "C (800 mL/hr + CVP): Divides 6,400 by 8 hours instead of remaining 6 hours, and CVP is a poor static endpoint.",
      "D (533 mL/hr): Underestimates first-8h volume; also reflects ABA 2 mL/kg/%TBSA modified Brooke rate without subtracting prior fluid."
    ],
    "pearl": "Remember: Superficial (1st-degree, erythema only) burns are NEVER counted in TBSA. Always calculate the first 8 hours from TIME OF BURN, and switch to 2 mL/kg/%TBSA (Modified Brooke) if asked for ABA modern starting guidelines."
  },
  {
    "id": "q-tr-05",
    "domain": "trauma",
    "subtopic": "Abdominal Compartment Syndrome",
    "level": "Senior",
    "vitals": [
      {
        "label": "BP 84/52 mmHg",
        "abnormal": true
      },
      {
        "label": "Peak Airway P: 44 cmH2O",
        "abnormal": true
      },
      {
        "label": "UOP: 8 mL/hr",
        "abnormal": true
      },
      {
        "label": "Bladder P: 26 mmHg",
        "abnormal": true
      }
    ],
    "stem": "A 58-year-old man underwent damage-control laparotomy with primary fascial closure 18 hours ago after a ruptured AAA repair requiring massive volume resuscitation. In the SICU, his abdomen becomes tense and distended, peak inspiratory pressures climb from 26 to 44 cmH2O, cardiac output falls despite rising CVP, and urine output drops to 8 mL/hr. Bladder pressure measured at end-expiration in the supine position is 26 mmHg. Nasogastric decompression and neuromuscular blockade fail to reduce bladder pressure.",
    "question": "What is the definitive management for this condition?",
    "choices": [
      "Emergent decompressive laparotomy with temporary abdominal closure",
      "Increase PEEP to 18 cmH2O to overcome elevated intrathoracic pressure",
      "Administer IV furosemide and initiate continuous renal replacement therapy",
      "Perform percutaneous paracentesis at the left lower quadrant",
      "Bolus 1 L of 5% albumin to augment preload"
    ],
    "correctIndex": 0,
    "bottomLine": "Abdominal Compartment Syndrome (IAP >20 mmHg + new organ dysfunction) refractory to medical measures requires emergent decompressive laparotomy and open abdomen temporary closure.",
    "explanation": "Intra-abdominal hypertension (IAH) is sustained IAP ≥12 mmHg; Abdominal Compartment Syndrome (ACS) is sustained IAP >20 mmHg (or abdominal perfusion pressure MAP − IAP <60 mmHg) accompanied by new end-organ dysfunction (oliguria from renal vein compression, high peak airway pressures from cephalad diaphragmatic shift, decreased venous return/CO from IVC compression). Once medical measures (NG/rectal decompression, sedation/paralysis, limiting fluids) fail, emergent surgical decompression with temporary abdominal closure (e.g., negative-pressure AbThera/Bogota bag) is mandatory.",
    "distractors": [
      "B (Increase PEEP): Higher PEEP further impedes venous return and worsens hypotension.",
      "C (Furosemide/CRRT): Oliguria is mechanical (renal venous hypertension/compression), not primary intrinsic renal failure.",
      "D (Paracentesis): Useful only when ACS is primarily driven by large-volume free ascites/fluid (e.g., burn resuscitation or cirrhosis), not post-AAA retroperitoneal hematoma and bowel edema.",
      "E (Albumin bolus): Additional volume exacerbates bowel wall edema and worsens IAP."
    ],
    "pearl": "ACS Triad on ABSITE: Tense abdomen + High peak airway pressures + Oliguria/Hypotension with Bladder Pressure >20 mmHg (measured supine, zeroed at mid-axillary line, 25 mL saline in bladder)."
  },
  {
    "id": "q-tr-06",
    "domain": "trauma",
    "subtopic": "ARDS & Lung-Protective Ventilation",
    "level": "Junior",
    "vitals": [
      {
        "label": "PaO2: 68 mmHg",
        "abnormal": true
      },
      {
        "label": "FiO2: 0.70 (P/F = 97)",
        "abnormal": true
      },
      {
        "label": "PEEP: 12 cmH2O",
        "abnormal": true
      },
      {
        "label": "Pplat: 34 cmH2O",
        "abnormal": true
      },
      {
        "label": "IBW: 70 kg",
        "abnormal": false
      }
    ],
    "stem": "Three days after severe acute necrotizing pancreatitis, a 52-year-old man (ideal body weight 70 kg, actual weight 98 kg) develops acute hypoxemic respiratory failure with bilateral fluffy infiltrates on chest radiograph and normal bedside echocardiography. He is currently on volume-control ventilation with tidal volume 600 mL, RR 16/min, FiO2 0.70, PEEP 12 cmH2O. Plateau pressure is 34 cmH2O and ABG shows pH 7.36, PaCO2 40 mmHg, PaO2 68 mmHg.",
    "question": "Which ventilator adjustment has the strongest proven mortality benefit in this patient?",
    "choices": [
      "Increase tidal volume to 700 mL to recruit collapsed dependent alveoli",
      "Decrease tidal volume to 420 mL (6 mL/kg IBW) to achieve plateau pressure ≤30 cmH2O",
      "Administer inhaled nitric oxide to reduce pulmonary shunting",
      "Increase FiO2 to 1.00 and decrease PEEP to 5 cmH2O",
      "Switch to high-frequency oscillatory ventilation (HFOV)"
    ],
    "correctIndex": 1,
    "bottomLine": "Severe ARDS (P/F ≤100): Low tidal volume ventilation (4–6 mL/kg IDEAL body weight) keeping plateau pressure ≤30 cmH2O and prone positioning improve survival.",
    "explanation": "This patient meets Berlin criteria for severe ARDS (PaO2/FiO2 = 68/0.70 = 97 mmHg ≤100, PEEP ≥5, acute bilateral opacities not explained by cardiac failure/volume overload). The ARDSNet trial established that low tidal volume ventilation (6 mL/kg IDEAL body weight = 420 mL, NOT actual weight) maintaining plateau pressure ≤30 cmH2O significantly reduces mortality (permissive hypercapnia down to pH ~7.20 is acceptable). Prone positioning (>16 hrs/day) also reduces mortality in severe ARDS (P/F <150).",
    "distractors": [
      "A (Increase Vt): High tidal volumes cause barotrauma/volutrauma and markedly increase ARDS mortality.",
      "C (Inhaled NO): Temporarily improves oxygenation (PaO2) as salvage therapy but has NEVER demonstrated a mortality benefit.",
      "D (Lower PEEP, FiO2 1.0): Dropping PEEP causes derecruitment/atelectrauma, while prolonged FiO2 >0.6 risks oxygen toxicity.",
      "E (HFOV): OSCAR/OSCILLATE trials showed no benefit or increased mortality with HFOV."
    ],
    "pearl": "Only TWO ARDS interventions reliably decrease mortality on ABSITE: (1) Low Vt 4–6 mL/kg IBW with Pplat ≤30 cmH2O (ARDSNet) and (2) Early Prone Positioning for P/F <150 (PROSEVA)."
  },
  {
    "id": "q-al-01",
    "domain": "alimentary",
    "subtopic": "Perforated Peptic Ulcer (Graham Patch)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Temp 38.4°C",
        "abnormal": true
      },
      {
        "label": "HR 114 bpm",
        "abnormal": true
      },
      {
        "label": "BP 104/66 mmHg",
        "abnormal": false
      },
      {
        "label": "WBC 17.8 K/µL",
        "abnormal": true
      }
    ],
    "stem": "A 54-year-old man with chronic knee osteoarthritis taking daily ibuprofen presents with sudden, severe epigastric pain starting 6 hours ago. His abdomen is board-like with diffuse rebound tenderness. Upright chest radiograph reveals free subdiaphragmatic air. At laparoscopy, a 7-mm anterior perforation is identified in the first portion of the duodenum with moderate purulent contamination.",
    "question": "What is the most appropriate intraoperative management?",
    "choices": [
      "Truncal vagotomy, antrectomy, and Billroth II reconstruction",
      "Place closed-suction drains adjacent to the perforation without repair",
      "Omental (Graham) patch repair, peritoneal washout, and postoperative H. pylori eradication + PPI",
      "Distal gastrectomy with Roux-en-Y gastrojejunostomy",
      "Primary suture closure alone without omentum, followed by lifelong octreotide"
    ],
    "correctIndex": 2,
    "bottomLine": "Perforated anterior duodenal ulcer <2 cm: Omental (Graham) patch repair + washout + PPI + H. pylori testing/eradication and NSAID cessation (biopsy is mandatory for GASTRIC ulcers, not routine duodenal ulcers).",
    "explanation": "Most perforated duodenal ulcers are driven by H. pylori and/or NSAIDs and are treated definitively with omental patch repair (Graham patch), copious peritoneal irrigation, broad-spectrum antibiotics, PPI therapy, NSAID discontinuation, and H. pylori eradication. Definitive acid-reducing surgery (vagotomy/antrectomy) is rarely required today unless the patient is hemodynamically stable with intractable ulcers despite medical therapy or giant (>2–3 cm) destructive ulcers.",
    "distractors": [
      "A & D (Resection/vagotomy): Excessive morbidity in an acute contaminated setting for a routine small NSAID-related duodenal perforation.",
      "B (Drains alone): Inadequate source control for free perforation with diffuse peritonitis.",
      "E (No omentum / octreotide): Friable inflamed duodenal edges cut through primary sutures alone; omentum seals the defect reliably."
    ],
    "pearl": "ABSITE Trap: Perforated GASTRIC ulcer → ALWAYS biopsy all 4 quadrants (or excise) to rule out gastric adenocarcinoma! Perforated DUODENAL ulcer → malignancy is exceedingly rare, so biopsy is not routinely needed."
  },
  {
    "id": "q-al-02",
    "domain": "alimentary",
    "subtopic": "Gastrointestinal Stromal Tumor (GIST)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Hgb 9.4 g/dL",
        "abnormal": true
      },
      {
        "label": "BP 122/74 mmHg",
        "abnormal": false
      },
      {
        "label": "HR 82 bpm",
        "abnormal": false
      }
    ],
    "stem": "A 61-year-old woman undergoes upper endoscopy for melena and is found to have a 4.5-cm well-circumscribed submucosal mass along the greater curvature of the gastric body with central mucosal ulceration. Endoscopic ultrasound-guided FNA shows spindle cells staining strongly positive for CD117 (c-KIT) and DOG1, with 8 mitoses per 50 HPF. Staging CT shows no distant metastases and no enlarged lymph nodes.",
    "question": "What is the most appropriate surgical and adjuvant management?",
    "choices": [
      "Systemic imatinib therapy alone without surgical resection",
      "Total gastrectomy with formal D2 lymphadenectomy followed by 5-FU/oxaliplatin",
      "Endoscopic mucosal resection (EMR) followed by surveillance endoscopy",
      "Wedge gastric resection to R0 margins without lymphadenectomy, followed by adjuvant imatinib",
      "Neoadjuvant external-beam radiation therapy followed by subtotal gastrectomy"
    ],
    "correctIndex": 3,
    "bottomLine": "Resectable gastric GIST (>2 cm): Wedge resection with negative (R0) margins, avoid tumor rupture, NO routine lymphadenectomy (hematogenous spread); high-risk tumors receive 3 years of adjuvant imatinib.",
    "explanation": "GISTs arise from the interstitial cells of Cajal and characteristically express c-KIT (CD117) or PDGFRA (and DOG1). Because lymphatic spread is rare (<5%), formal anatomic gastrectomy and lymphadenectomy are NOT indicated — simple wedge resection to microscopically negative margins (avoiding capsule rupture!) is the gold standard. High-risk features (size >5 cm, or >5 mitoses/50 HPF, or non-gastric location, or tumor rupture) warrant 3 years of adjuvant imatinib (tyrosine kinase inhibitor).",
    "distractors": [
      "A (Imatinib alone): Curative therapy for localized resectable GIST is surgical resection; neoadjuvant imatinib is used only if tumor downsizing would spare an organ (e.g., GEJ, duodenum, rectum) or convert borderline-resectable disease.",
      "B (Total gastrectomy + D2): Appropriate for proximal gastric adenocarcinoma, not GIST (which rarely metastasizes to lymph nodes and is chemo-resistant to standard cytotoxics).",
      "C (EMR): High risk of perforation and tumor rupture for a 4.5-cm muscularis propria submucosal tumor.",
      "E (Radiation): GISTs are radioresistant."
    ],
    "pearl": "Remember: GIST <2 cm with low-risk EUS features in the stomach can be surveilled; >2 cm or symptomatic → wedge resection WITHOUT lymphadenectomy. PDGFRA D842V mutation is imatinib-resistant (treat with avapritinib)."
  },
  {
    "id": "q-al-03",
    "domain": "alimentary",
    "subtopic": "Acute Mesenteric Ischemia (SMA Embolus)",
    "level": "Senior",
    "vitals": [
      {
        "label": "HR 118 irreg (AFib)",
        "abnormal": true
      },
      {
        "label": "BP 112/68 mmHg",
        "abnormal": false
      },
      {
        "label": "Lactate 4.6 mmol/L",
        "abnormal": true
      },
      {
        "label": "WBC 21.2 K/µL",
        "abnormal": true
      }
    ],
    "stem": "A 74-year-old man with paroxysmal atrial fibrillation who stopped apixaban 2 weeks ago presents with sudden-onset, excruciating periumbilical abdominal pain beginning 4 hours ago accompanied by forceful vomiting and watery diarrhea. Despite writhing in pain, his abdomen is soft, non-distended, and minimally tender to palpation. CTA abdomen demonstrates an abrupt filling defect in the superior mesenteric artery (SMA) 5 cm distal to its origin, sparing the middle colic artery, without pneumatosis or free air.",
    "question": "What is the most appropriate immediate management?",
    "choices": [
      "Immediate right hemicolectomy and total small bowel resection",
      "Systemic anticoagulation alone with serial abdominal exams over 48 hours",
      "Selective catheter-directed intra-arterial papaverine infusion alone",
      "Oral warfarin initiation and outpatient vascular follow-up",
      "Systemic IV heparin, broad-spectrum antibiotics, and emergent exploratory laparotomy with SMA thromboembolectomy"
    ],
    "correctIndex": 4,
    "bottomLine": "Acute SMA embolus (AFib + pain out of proportion to exam + abrupt occlusion distal to middle colic): Immediate IV heparin + emergent operative revascularization (SMA embolectomy) + bowel viability assessment & planned second-look laparotomy.",
    "explanation": "Pain out of proportion to physical exam in a patient with atrial fibrillation is classic for acute embolic SMA occlusion (most common cause of acute mesenteric ischemia, ~50%). Emboli classically lodge 3–8 cm distal to the SMA origin (just past the middle colic takeoff), sparing the proximal jejunum and transverse colon. Immediate resuscitation, IV unfractionated heparin, broad-spectrum antibiotics, and emergent revascularization (open Fogarty embolectomy ± endovascular/hybrid) plus inspection of bowel viability (Doppler, fluorescein/ICG) with planned 24–48 hr second-look laparotomy for marginally viable bowel is required.",
    "distractors": [
      "A (Blind total resection): Revascularize FIRST before determining true bowel viability — ischemic-appearing bowel frequently recovers after restored inflow!",
      "B (Anticoagulation alone): Primary management for isolated Mesenteric Venous Thrombosis (MVT) without peritonitis, not acute arterial occlusion with elevated lactate.",
      "C (Papaverine): Intra-arterial papaverine vasodilator is the primary therapy for Non-Occlusive Mesenteric Ischemia (NOMI) from low-flow/vasopressor states, NOT mechanical embolus.",
      "D (Outpatient warfarin): Fatal delay."
    ],
    "pearl": "ALWAYS revascularize BEFORE resecting marginally viable bowel, and leave questionable segments for a planned 24–48 hour second-look laparotomy to prevent short bowel syndrome."
  },
  {
    "id": "q-al-04",
    "domain": "alimentary",
    "subtopic": "Adhesive Small Bowel Obstruction (Gastrografin)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Temp 37.1°C",
        "abnormal": false
      },
      {
        "label": "HR 86 bpm",
        "abnormal": false
      },
      {
        "label": "BP 126/78 mmHg",
        "abnormal": false
      },
      {
        "label": "WBC 9.4 K/µL",
        "abnormal": false
      },
      {
        "label": "Lactate 1.1 mmol/L",
        "abnormal": false
      }
    ],
    "stem": "A 63-year-old woman with a history of open sigmoid colectomy 5 years ago presents with 24 hours of crampy abdominal pain, bilious emesis, and obstipation. Her abdomen is moderately distended and tympanitic without rebound or guarding. CT abdomen/pelvis with IV contrast reveals dilated small bowel loops to 3.8 cm with a clear transition point in the right lower quadrant, normal bowel wall enhancement, no closed-loop configuration, and no free fluid. She is resuscitated with isotonic fluids and decompressed via nasogastric tube.",
    "question": "What is the most appropriate next evidence-based step?",
    "choices": [
      "Administer a water-soluble contrast (Gastrografin) challenge via NG tube with abdominal radiographs at 8–24 hours",
      "Administer oral barium sulfate to pinpoint the exact mucosal lesion",
      "Start IV piperacillin-tazobactam and total parenteral nutrition immediately",
      "Remove the NG tube and advance to a clear liquid diet immediately",
      "Proceed immediately to exploratory laparotomy for adhesiolysis"
    ],
    "correctIndex": 0,
    "bottomLine": "Uncomplicated adhesive SBO (no ischemia, closed-loop, or peritonitis): NG decompression + resuscitation + water-soluble contrast (Gastrografin) challenge — both diagnostic AND therapeutic.",
    "explanation": "EAST guidelines strongly recommend a water-soluble hyperosmolar contrast (Gastrografin) challenge after initial resuscitation and NG decompression in adhesive SBO without signs of strangulation/ischemia or closed-loop obstruction. Contrast reaching the colon within 24 hours predicts >95% success of nonoperative management, while its osmotic effect draws fluid into the lumen to reduce bowel wall edema and accelerate resolution. Failure to reach the colon by 24 hours predicts need for operation.",
    "distractors": [
      "B (Barium): Contraindicated in suspected obstruction/perforation — causes severe barium peritonitis if perforation occurs and concretions.",
      "C (Antibiotics + TPN): Routine antibiotics are unnecessary in simple SBO, and TPN is not started on hospital day 1 in well-nourished patients.",
      "D (Feed immediately): Premature feeding before obstruction resolves worsens emesis and aspiration risk.",
      "E (Immediate laparotomy): Reserved for peritonitis, hemodynamic instability, closed-loop obstruction, pneumatosis/portal venous gas, bowel wall hypoenhancement, or failed nonoperative trial."
    ],
    "pearl": "Gastrografin is hyperosmolar (~1900 mOsm/L): ALWAYS confirm adequate intravascular resuscitation and NG decompression before instilling to avoid vomiting/aspiration (chemical pneumonitis) or osmotic hypovolemia."
  },
  {
    "id": "q-al-05",
    "domain": "alimentary",
    "subtopic": "Achalasia Management",
    "level": "Junior",
    "vitals": [
      {
        "label": "BMI 20.8 kg/m²",
        "abnormal": false
      },
      {
        "label": "BP 118/72 mmHg",
        "abnormal": false
      }
    ],
    "stem": "A 38-year-old healthy man reports 2 years of progressive dysphagia to both solids and liquids with nocturnal regurgitation of undigested food and 7-kg weight loss. Upper endoscopy excludes a mass or stricture. Barium esophagram shows a dilated esophagus tapering smoothly to a \"bird-beak\" deformity at the gastroesophageal junction. High-resolution manometry demonstrates incomplete LES relaxation (elevated IRP) and 100% failed peristalsis with panesophageal pressurization (Type II achalasia).",
    "question": "Which intervention offers the most durable long-term symptom relief for this patient?",
    "choices": [
      "Laparoscopic Nissen (360°) fundoplication alone",
      "Laparoscopic Heller myotomy with partial (Dor or Toupet) fundoplication",
      "Transhiatal esophagectomy",
      "Oral calcium channel blocker (nifedipine) before meals",
      "Endoscopic botulinum toxin injection into the LES"
    ],
    "correctIndex": 1,
    "bottomLine": "Fit patient with Type I/II achalasia: Laparoscopic Heller myotomy + partial fundoplication (Dor anterior or Toupet posterior) — or POEM (especially Type III) — NEVER a full 360° Nissen.",
    "explanation": "Achalasia results from degeneration of inhibitory ganglion cells (Auerbach/myenteric plexus, VIP/NO loss) causing impaired LES relaxation and aperistalsis. In surgical candidates with Type I or II achalasia, laparoscopic Heller myotomy (extending 6 cm onto the esophagus and 2–3 cm onto the gastric cardia) combined with a partial fundoplication (Dor anterior 180° or Toupet posterior 270°) to prevent severe reflux provides >85–90% durable relief. (POEM is an alternative with similar dysphagia relief and is preferred for Type III spastic achalasia, though it carries higher post-procedure GERD.)",
    "distractors": [
      "A (360° Nissen): Strictly contraindicated in aperistaltic achalasia — creates severe functional obstruction and recurrent dysphagia!",
      "C (Esophagectomy): Last-resort option only for end-stage megaesophagus (\"sigmoid esophagus\") or failed myotomies.",
      "D (Nifedipine/nitrates): Weak temporary relief; bridge or non-operative frail patients only.",
      "E (Botox): Transient effect (3–6 months) and causes submucosal scarring; reserved only for frail/elderly high-risk surgical patients."
    ],
    "pearl": "ABSITE Rule: Heller myotomy length = 6 cm proximal onto esophagus + 2–3 cm distal onto gastric cardia, paired with a PARTIAL wrap (Dor preferred if mucosal perforation occurs since it buttresses the repair)."
  },
  {
    "id": "q-al-06",
    "domain": "alimentary",
    "subtopic": "Boerhaave Syndrome (Spontaneous Esophageal Perforation)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Temp 38.6°C",
        "abnormal": true
      },
      {
        "label": "HR 124 bpm",
        "abnormal": true
      },
      {
        "label": "BP 94/58 mmHg",
        "abnormal": true
      },
      {
        "label": "Left Pleural Effusion",
        "abnormal": true
      }
    ],
    "stem": "A 56-year-old man presents 8 hours after violent retching following alcohol intake with tearing substernal chest pain radiating to the back and palpable cervical crepitus. Water-soluble contrast esophagram demonstrates free extravasation from the left posterolateral distal esophagus into the left pleural cavity. He is resuscitated and started on broad-spectrum IV antibiotics and antifungals.",
    "question": "What is the most appropriate definitive operative approach?",
    "choices": [
      "Percutaneous left chest tube placement alone",
      "Right thoracotomy and immediate cervical esophagostomy with gastrostomy",
      "Left posterolateral thoracotomy, debridement, primary two-layer repair with buttressed intercostal muscle flap, and wide drainage",
      "Nonoperative management with NPO, nasogastric decompression, and antibiotics alone",
      "Laparoscopic Nissen fundoplication over the perforation"
    ],
    "correctIndex": 2,
    "bottomLine": "Early uncontained Boerhaave perforation (left posterolateral distal esophagus): Left thoracotomy (7th–8th ICS), longitudinal myotomy to expose full mucosal tear, primary repair + vascularized tissue buttress (intercostal/pleural/omentum) + wide drainage.",
    "explanation": "Boerhaave syndrome classically causes a full-thickness tear in the left posterolateral distal esophagus just above the diaphragm. Because this patient has uncontained pleural contamination with sepsis at 8 hours, emergent operative repair via left posterolateral thoracotomy is indicated. Crucially, the muscular layer must be opened proximally and distally to expose the FULL extent of the mucosal tear before two-layer closure, buttressed with an intercostal muscle (or pleural/pericardial/omental) flap, plus pleural decortication and drainage.",
    "distractors": [
      "A & D (Nonoperative / chest tube alone): Nonoperative management (Cameron criteria) applies ONLY to small, CONTAINED perforations draining back into the esophagus without sepsis or pleural contamination.",
      "B (Right thoracotomy / diversion): Right thoracotomy accesses the MID-esophagus (levels T4–T6); distal tears are approached from the LEFT. Esophageal diversion/resection is reserved for necrotic/non-salvageable esophagus or underlying malignancy.",
      "E (Nissen): Does not adequately drain/decorticate an uncontained left pleural cavity empyema."
    ],
    "pearl": "Thoracic Esophageal Exposure Rule: Upper/Middle third → RIGHT thoracotomy (4th–5th ICS); Distal third (Boerhaave) → LEFT thoracotomy (7th–8th ICS)."
  },
  {
    "id": "q-cr-01",
    "domain": "colorectal",
    "subtopic": "Acute Diverticulitis (Hinchey Classification)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Temp 38.3°C",
        "abnormal": true
      },
      {
        "label": "HR 98 bpm",
        "abnormal": false
      },
      {
        "label": "BP 124/76 mmHg",
        "abnormal": false
      },
      {
        "label": "WBC 15.6 K/µL",
        "abnormal": true
      }
    ],
    "stem": "A 59-year-old man presents with 3 days of worsening left lower quadrant pain and fever. Physical exam shows localized LLQ tenderness without diffuse peritonitis. CT abdomen/pelvis with IV and oral contrast demonstrates acute sigmoid diverticulitis with a 5.5-cm rim-enhancing fluid collection deep in the pelvis (Hinchey II), without free intraperitoneal air or diffuse free fluid.",
    "question": "What is the most appropriate initial management?",
    "choices": [
      "Emergent sigmoid colectomy with end colostomy (Hartmann procedure)",
      "Diagnostic laparoscopy with peritoneal lavage alone",
      "Urgent colonoscopy to rule out perforated sigmoid carcinoma",
      "IV broad-spectrum antibiotics and CT-guided percutaneous abscess drainage, followed by interval colonoscopy in 6–8 weeks",
      "Outpatient oral amoxicillin-clavulanate without drainage"
    ],
    "correctIndex": 3,
    "bottomLine": "Hinchey Ib/II diverticular abscess ≥3–4 cm in a stable patient without diffuse peritonitis: IV antibiotics + percutaneous CT-guided drainage + interval colonoscopy in 6–8 weeks to rule out malignancy.",
    "explanation": "Complicated diverticulitis with a well-defined abscess ≥3–4 cm (Hinchey Ib pericolic or Hinchey II pelvic/distant) is managed initially with IV antibiotics and image-guided percutaneous drainage. This cools down inflammation, avoids an emergent ostomy, and permits a safe single-stage elective resection later if indicated. An interval colonoscopy 6–8 weeks after resolution is MANDATORY after complicated diverticulitis (~8–10% underlying colorectal cancer rate).",
    "distractors": [
      "A (Emergent Hartmann): Indicated for Hinchey III (purulent) or IV (fecal) generalized peritonitis, hemodynamic instability, or failure of percutaneous drainage.",
      "B (Laparoscopic lavage): Controversial even in Hinchey III; not first-line for a drainable Hinchey II pelvic abscess.",
      "C (Urgent colonoscopy): Strictly contraindicated during acute diverticulitis due to high risk of free perforation.",
      "E (Antibiotics alone): Abscesses <3 cm often resolve with antibiotics alone, whereas ≥4–5 cm abscesses have high failure rates without drainage."
    ],
    "pearl": "Hinchey Cheat Sheet: I = Pericolic phlegmon/abscess | II = Pelvic/retroperitoneal abscess (drain if ≥3–4 cm) | III = Generalized purulent peritonitis | IV = Fecal peritonitis (OR: sigmoid resection + Hartmann OR primary anastomosis + diverting loop ileostomy in stable select patients)."
  },
  {
    "id": "q-cr-02",
    "domain": "colorectal",
    "subtopic": "Locally Advanced Rectal Cancer (TNT)",
    "level": "Senior",
    "vitals": [
      {
        "label": "CEA 8.4 ng/mL",
        "abnormal": true
      },
      {
        "label": "Distance from AV: 6 cm",
        "abnormal": false
      },
      {
        "label": "MRI: T3N1, CRM clear",
        "abnormal": true
      }
    ],
    "stem": "A 57-year-old man undergoes colonoscopy for hematochezia and is diagnosed with a mismatch-repair proficient (pMMR/MSS) adenocarcinoma of the mid-rectum located 6 cm from the anal verge. Dedicated pelvic MRI demonstrates tumor invasion 4 mm beyond the muscularis propria into the mesorectum (cT3) with two suspicious mesorectal lymph nodes (cN1) and uninvolved circumferential resection margin. CT chest/abdomen shows no distant metastases.",
    "question": "What is the standard-of-care initial management?",
    "choices": [
      "Transanal endoscopic microsurgery (TEM) full-thickness local excision",
      "Immediate low anterior resection (LAR) with TME followed by adjuvant chemotherapy alone",
      "Pembrolizumab immunotherapy monotherapy",
      "Immediate abdominoperineal resection (APR) with permanent end colostomy",
      "Total neoadjuvant therapy (systemic chemotherapy + chemoradiation) followed by restaging and Total Mesorectal Excision (TME) or watch-and-wait if complete clinical response"
    ],
    "correctIndex": 4,
    "bottomLine": "Locally advanced mid/low rectal cancer (cT3–T4 or N+): Neoadjuvant chemoradiation / Total Neoadjuvant Therapy (TNT) BEFORE Total Mesorectal Excision (TME) reduces local recurrence and enables organ preservation.",
    "explanation": "For locally advanced rectal cancer (T3–T4 or node-positive, stage II–III), modern NCCN guidelines favor Total Neoadjuvant Therapy (TNT — combining fluoropyrimidine-based chemoradiation and systemic FOLFOX/CAPOX prior to surgery) over surgery first. Neoadjuvant therapy reduces local recurrence rates, improves sphincter preservation, treats micrometastatic disease early, and achieves clinical complete response (cCR) in ~25–35% of patients (eligible for close watch-and-wait surveillance per OPRA trial). Surgical resection requires formal Total Mesorectal Excision (TME) along the avascular holy plane with ≥1–2 cm distal margin.",
    "distractors": [
      "A (Transanal local excision): Reserved strictly for highly selected cT1N0 tumors (<3 cm, <30% circumference, well/mod differentiated, no LVI/PNI, within 8 cm of anal verge).",
      "B (Upfront surgery): Misses the proven local-control and sphincter-preservation benefits of neoadjuvant chemoradiation/TNT.",
      "C (Immunotherapy alone): Anti-PD-1 (dostarlimab/pembrolizumab) achieves remarkable responses ONLY in mismatch-repair deficient (dMMR / MSI-H) rectal cancers, whereas this tumor is pMMR/MSS.",
      "D (Immediate APR): Unnecessary when tumor is 6 cm from anal verge with uninvolved levators/sphincter — sphincter-sparing LAR is typically feasible."
    ],
    "pearl": "ABSITE High-Yield Update: ALWAYS check MMR/MSI status on rectal cancer! dMMR/MSI-H locally advanced rectal cancer → neoadjuvant PD-1 blockade (dostarlimab) first! pMMR/MSS → Total Neoadjuvant Therapy (TNT)."
  },
  {
    "id": "q-cr-03",
    "domain": "colorectal",
    "subtopic": "Anal Squamous Cell Carcinoma (Nigro Protocol)",
    "level": "Junior",
    "vitals": [
      {
        "label": "2.5 cm Anal Canal Mass",
        "abnormal": true
      },
      {
        "label": "Inguinal Nodes: Negative",
        "abnormal": false
      }
    ],
    "stem": "A 53-year-old woman presents with 4 months of intermittent rectal bleeding and anal discomfort. Anoscopy reveals a 2.5-cm ulcerated mass originating at the dentate line extending into the anal canal. Biopsy confirms invasive squamous cell carcinoma (p16/HPV-positive). CT chest/abdomen/pelvis shows no distant metastases and no enlarged inguinal lymph nodes.",
    "question": "What is the primary curative treatment?",
    "choices": [
      "Definitive chemoradiation with 5-fluorouracil (5-FU), mitomycin-C, and external beam radiation (Nigro protocol)",
      "Abdominoperineal resection (APR) with bilateral inguinal lymph node dissection",
      "Neoadjuvant FOLFOX followed by low anterior resection",
      "Wide local excision with 2-cm radial margins",
      "Topical imiquimod and laser ablation"
    ],
    "correctIndex": 0,
    "bottomLine": "Anal canal squamous cell carcinoma → Definitive Nigro chemoradiation (5-FU + Mitomycin-C + radiation); APR is reserved ONLY for persistent or recurrent disease.",
    "explanation": "Anal canal SCC (above/at the dentate line) is treated primarily with definitive sphincter-preserving chemoradiation (the Nigro protocol: 5-FU + mitomycin-C + pelvic/inguinal RT), achieving ~80% cure rates without a permanent colostomy. Patients are followed serially for up to 6 months post-RT before declaring failure because anal SCC regresses slowly. Salvage APR is reserved solely for biopsy-proven persistent or recurrent local disease.",
    "distractors": [
      "B (APR + inguinal dissection): Salvage therapy only; prophylactic inguinal lymphadenectomy is NOT performed (inguinal basins are irradiated instead).",
      "C (LAR): Used for rectal adenocarcinoma, not anal SCC.",
      "D (Wide local excision): Appropriate ONLY for small (<2 cm), well-differentiated T1N0 ANAL MARGIN (perianal skin, distal to anal verge) SCC not involving the sphincter.",
      "E (Topical/laser): Used for AIN / high-grade squamous intraepithelial lesions (HSIL), not invasive SCC."
    ],
    "pearl": "Anal CANAL SCC (dentate line to anal verge) → Nigro Protocol (5-FU + Mitomycin-C + RT). Small T1N0 Anal MARGIN SCC (perianal skin outside verge, clear of sphincter) → Wide local excision (1 cm margin)."
  },
  {
    "id": "q-cr-04",
    "domain": "colorectal",
    "subtopic": "Sigmoid vs Cecal Volvulus",
    "level": "Junior",
    "vitals": [
      {
        "label": "Temp 37.0°C",
        "abnormal": false
      },
      {
        "label": "HR 92 bpm",
        "abnormal": false
      },
      {
        "label": "BP 128/78 mmHg",
        "abnormal": false
      },
      {
        "label": "WBC 10.1 K/µL",
        "abnormal": false
      }
    ],
    "stem": "A 76-year-old nursing home resident with chronic constipation presents with 24 hours of progressive severe abdominal distension and obstipation. His abdomen is markedly distended and tympanitic, with mild generalized tenderness but no rebound, guarding, or fever. Abdominal radiograph demonstrates a massive dilated loop of colon arising from the left lower quadrant pointing toward the right upper quadrant (\"coffee-bean\" sign).",
    "question": "What is the most appropriate immediate management, followed by definitive treatment during the same admission?",
    "choices": [
      "Oral polyethylene glycol bowel preparation and laxatives",
      "Flexible sigmoidoscopic detorsion with rectal tube placement, followed by semi-elective sigmoid colectomy during the same hospitalization",
      "Rigid proctoscopy followed by discharge home without surgery",
      "Barium enema reduction followed by cecopexy",
      "Emergent exploratory laparotomy with right hemicolectomy"
    ],
    "correctIndex": 1,
    "bottomLine": "Uncomplicated sigmoid volvulus (no ischemia/peritonitis): Endoscopic detorsion + rectal tube first, followed by semi-elective sigmoid resection on the SAME admission (recurrence >60%). Contrast with CECAL volvulus → straight to OR (right hemicolectomy)!",
    "explanation": "In a stable patient without peritonitis or bowel ischemia, flexible sigmoidoscopy both assesses mucosal viability and decompresses sigmoid volvulus in >80% of cases. However, because recurrence exceeds 50–70% if left unoperated, a semi-elective sigmoidectomy with primary anastomosis should be performed during the same hospitalization once resuscitated and prepped. If necrotic mucosa is seen on endoscopy or peritonitis is present, proceed immediately to emergent laparotomy (Hartmann procedure).",
    "distractors": [
      "A (Laxatives): Contraindicated in complete mechanical closed-loop large bowel obstruction.",
      "C (Discharge without surgery): Unacceptable >60% recurrence rate with high mortality on re-presentation.",
      "D (Cecopexy): Not for sigmoid volvulus; even in cecal volvulus, right hemicolectomy is superior to cecopexy.",
      "E (Emergent right hemicolectomy): That is the definitive treatment for CECAL volvulus (which fails endoscopic decompression and has high perforation risk)."
    ],
    "pearl": "ABSITE Classic Contrast: Sigmoid volvulus (stable) → Endoscopic detorsion + SAME-ADMISSION sigmoidectomy. Cecal volvulus → Straight to OR for right hemicolectomy (never waste time on colonoscopy!)."
  },
  {
    "id": "q-cr-05",
    "domain": "colorectal",
    "subtopic": "Acute Severe Ulcerative Colitis & Toxic Megacolon",
    "level": "Senior",
    "vitals": [
      {
        "label": "Temp 39.0°C",
        "abnormal": true
      },
      {
        "label": "HR 128 bpm",
        "abnormal": true
      },
      {
        "label": "BP 90/56 mmHg",
        "abnormal": true
      },
      {
        "label": "WBC 22.4 K/µL",
        "abnormal": true
      },
      {
        "label": "Transverse Colon: 8.5 cm",
        "abnormal": true
      }
    ],
    "stem": "A 32-year-old man with pan-ulcerative colitis admitted for a severe flare fails to improve after 48 hours of IV methylprednisolone and broad-spectrum antibiotics. Today he becomes hypotensive and febrile with diffuse abdominal tenderness and rebound. Plain abdominal radiograph reveals a transverse colon dilated to 8.5 cm with loss of haustrations and thumbprinting.",
    "question": "What is the most appropriate emergency operation?",
    "choices": [
      "Segmental transverse colectomy with primary colocolonic anastomosis",
      "Continue IV steroids and add rescue infliximab for 72 hours",
      "Subtotal (total abdominal) colectomy with end ileostomy and Hartmann rectal stump",
      "Total proctocolectomy with immediate ileal pouch-anal anastomosis (IPAA)",
      "Loop ileostomy alone with intraoperative colonic lavage"
    ],
    "correctIndex": 2,
    "bottomLine": "Fulminant ulcerative colitis / toxic megacolon requiring emergent surgery: Subtotal (total abdominal) colectomy with end ileostomy + preserved rectal stump (avoid pelvic dissection in the sick patient; build IPAA later!).",
    "explanation": "Toxic megacolon (colonic dilation >6 cm with systemic toxicity) failing medical therapy or developing peritonitis/hemodynamic instability requires emergent surgery. The safest and standard operation is a 3-stage approach starting with subtotal (total abdominal) colectomy, end ileostomy, and leaving the rectum in situ (Hartmann pouch or mucous fistula). This removes >95% of diseased mucosa rapidly while avoiding a difficult, high-morbidity pelvic proctectomy in a septic, malnourished, steroid-dependent patient — preserving the option for future completion proctectomy and IPAA once recovered.",
    "distractors": [
      "A (Segmental resection): Leaves severely diseased colon behind and carries high leak/recurrence risk in pan-UC.",
      "B (Rescue infliximab): Contraindicated once diffuse peritonitis/rebound and hypotension develop — immediate surgery is mandatory.",
      "D (Immediate TPC + IPAA): High risk of pelvic sepsis, anastomotic leak, and pouch failure in an acutely ill, hypotensive patient on high-dose steroids.",
      "E (Diverting loop ileostomy + lavage): Used for fulminant C. difficile colitis (Neal protocol), NOT refractory ulcerative colitis toxic megacolon."
    ],
    "pearl": "Remember the 3-stage UC emergency sequence: Stage 1 = Subtotal colectomy + end ileostomy; Stage 2 = Completion proctectomy + J-pouch (IPAA) + diverting loop ileostomy; Stage 3 = Loop ileostomy reversal."
  },
  {
    "id": "q-cr-06",
    "domain": "colorectal",
    "subtopic": "Lynch Syndrome & Hereditary Colon Cancer",
    "level": "Senior",
    "vitals": [
      {
        "label": "Age: 39 yrs",
        "abnormal": false
      },
      {
        "label": "Tumor: Ascending Colon",
        "abnormal": true
      },
      {
        "label": "IHC: Loss of MSH2/MSH6",
        "abnormal": true
      }
    ],
    "stem": "A 39-year-old man presents with iron-deficiency anemia and is diagnosed with a cT3N0 adenocarcinoma of the ascending colon. His father had cecal cancer at age 45 and his paternal aunt had endometrial cancer at age 48. Tumor immunohistochemistry shows loss of MSH2 and MSH6 proteins, and germline testing confirms a pathogenic MSH2 mutation (Lynch syndrome).",
    "question": "What is the most appropriate surgical option to discuss with this patient, and what is the most common extracolonic malignancy in Lynch syndrome?",
    "choices": [
      "Total proctocolectomy with end ileostomy; Gastric cancer",
      "Right hemicolectomy with lifelong annual barium enemas; Ovarian cancer",
      "Subtotal colectomy with ileorectal anastomosis; Duodenal periampullary cancer",
      "Subtotal (total abdominal) colectomy with ileorectal anastomosis; Endometrial cancer",
      "Segmental cecal resection alone; Thyroid cancer"
    ],
    "correctIndex": 3,
    "bottomLine": "Lynch syndrome (HNPCC — DNA mismatch repair MLH1/MSH2/MSH6/PMS2): High metachronous CRC risk → offer subtotal colectomy with ileorectal anastomosis (or segmental + annual colonoscopy); #1 extracolonic cancer is ENDOMETRIAL.",
    "explanation": "Lynch syndrome is an autosomal dominant defect in DNA mismatch repair genes (MLH1, MSH2, MSH6, PMS2, EPCAM) causing microsatellite instability (MSI-H) and predominantly right-sided colon cancers at young ages. Because metachronous colon cancer risk is ~16–40% over 10–20 years, total abdominal colectomy with ileorectal anastomosis (plus annual flexible sigmoidoscopy of the remaining rectum) is traditionally favored in young patients (alternatively, segmental colectomy with strict annual colonoscopy in older/selected patients). Endometrial cancer is the #1 extracolonic malignancy (40–60% lifetime risk in women).",
    "distractors": [
      "A (Total proctocolectomy): Standard for FAP (APC mutation, >100 polyps), not Lynch syndrome without rectal involvement.",
      "B (Ovarian): Ovarian cancer occurs in Lynch (~10%), but endometrial cancer is far more common.",
      "C (Duodenal/periampullary): Classic #1 cause of cancer death in FAP AFTER prophylactic colectomy (along with desmoid tumors).",
      "E (Thyroid): Associated with FAP (cribriform-morular papillary thyroid cancer) and Cowden syndrome (PTEN)."
    ],
    "pearl": "Amsterdam II (\"3-2-1 Rule\") for Lynch: ≥3 relatives with Lynch cancer, ≥2 successive generations, ≥1 diagnosed <50 yrs (excluding FAP). In FAP, remember #1 extracolonic malignancy is duodenal/periampullary carcinoma and #2 lethal non-malignant problem is desmoid tumor!"
  },
  {
    "id": "q-hp-01",
    "domain": "hpb",
    "subtopic": "Acute Cholangitis (Reynolds Pentad)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Temp 39.4°C",
        "abnormal": true
      },
      {
        "label": "HR 126 bpm",
        "abnormal": true
      },
      {
        "label": "BP 82/48 mmHg",
        "abnormal": true
      },
      {
        "label": "T. Bili 6.8 mg/dL",
        "abnormal": true
      },
      {
        "label": "Mental Status: Confused",
        "abnormal": true
      }
    ],
    "stem": "A 71-year-old woman presents with 24 hours of right upper quadrant pain, rigors, scleral icterus, hypotension, and new confusion. RUQ ultrasound reveals gallstones, a 13-mm dilated common bile duct, and an obstructing distal CBD stone. She is started on IV fluids, norepinephrine, and piperacillin-tazobactam.",
    "question": "What is the most appropriate urgent intervention once resuscitation is initiated?",
    "choices": [
      "Open common bile duct exploration with T-tube placement",
      "IV antibiotics alone for 72 hours prior to any biliary intervention",
      "Percutaneous cholecystostomy tube placement",
      "Emergent laparoscopic cholecystectomy with intraoperative cholangiogram",
      "Urgent endoscopic retrograde cholangiopancreatography (ERCP) for biliary decompression"
    ],
    "correctIndex": 4,
    "bottomLine": "Severe (Tokyo Grade III) acute cholangitis with Reynolds pentad requires immediate resuscitation, broad-spectrum IV antibiotics, and URGENT biliary decompression via ERCP (PTC if ERCP fails or altered anatomy).",
    "explanation": "This patient exhibits Reynolds pentad (fever, RUQ pain, jaundice = Charcot triad + hypotension + altered mental status), representing Tokyo Grade III severe acute cholangitis. While antibiotics and hemodynamic support are begun immediately, antibiotics cannot penetrate an obstructed biliary tree under pressure — urgent endoscopic biliary decompression (ERCP with sphincterotomy/stent) is lifesaving. If ERCP is unavailable or impossible (e.g., Roux-en-Y gastric bypass), percutaneous transhepatic cholangiography (PTC) drainage is second-line. Cholecystectomy is performed later during the same admission once sepsis resolves.",
    "distractors": [
      "A & D (Emergent cholecystectomy / open CBD exploration): Carry dramatically higher mortality (>20–30%) in septic shock compared to ERCP decompression.",
      "B (Antibiotics alone): Delaying decompression in Grade III cholangitis with shock is fatal.",
      "C (Percutaneous cholecystostomy): Drains the gallbladder, NOT an obstructed common bile duct reliably if the cystic duct is occluded — appropriate for severe acute cholecystitis in unstable/high-risk patients, not cholangitis."
    ],
    "pearl": "Tokyo Cholangitis Severity: Grade III = Organ dysfunction (shock, AMS, AKI, coagulopathy, ARDS) → URGENT ERCP. Remember to perform interval cholecystectomy after recovery to prevent recurrent biliary events."
  },
  {
    "id": "q-hp-02",
    "domain": "hpb",
    "subtopic": "Bile Duct Injury (Strasberg Classification)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Post-op Day: Intraop",
        "abnormal": false
      },
      {
        "label": "Injury: Complete CHD Transection",
        "abnormal": true
      }
    ],
    "stem": "During a difficult laparoscopic cholecystectomy for severe chronic cholecystitis, the surgeon encounters bile leakage and converts to an open procedure. Inspection reveals a complete transection of the common hepatic duct 1.5 cm below the hepatic ductal confluence (Strasberg Type E2) with a 1-cm segment excised. The surgeon does not routinely perform complex hepatobiliary reconstructions.",
    "question": "What is the most appropriate intraoperative decision?",
    "choices": [
      "Place closed-suction perihepatic drains, avoid further dissection, and transfer promptly to an experienced hepatobiliary surgeon for Roux-en-Y hepaticojejunostomy",
      "Perform primary end-to-end duct-to-duct anastomosis over a T-tube",
      "Ligate the proximal common hepatic duct and arrange outpatient ERCP",
      "Perform immediate choledochoduodenostomy under tension",
      "Clip the leaking stump and close without drains"
    ],
    "correctIndex": 0,
    "bottomLine": "Major complete bile duct transection (Strasberg E) by a non-HPB surgeon: Do NOT attempt tenuous primary repair — place wide drains and refer immediately to an HPB specialist for tension-free Roux-en-Y hepaticojejunostomy.",
    "explanation": "Outcomes after major bile duct injury (Strasberg E1–E5) are significantly superior when repaired by an experienced hepatobiliary surgeon (~90% long-term patency vs ~20–30% when attempted by the index surgeon). For complete transection with tissue loss, primary end-to-end ductal repair suffers extreme stricture rates (>50–80%) due to tension and axial blood supply ischemia (3 o’clock and 9 o’clock vessels). Definitive repair is a tension-free, mucosa-to-mucosa Roux-en-Y hepaticojejunostomy (frequently utilizing the left hepatic duct via the Hepp-Couinaud approach).",
    "distractors": [
      "B (End-to-end over T-tube): Acceptable ONLY for tiny, clean thermal-free partial lacerations (<50% circumference) or clean transection without tissue loss/tension; fails catastrophically with a 1-cm defect.",
      "C (Ligate duct): Causes complete biliary obstruction and cholangitis; ERCP cannot cross a ligated/transected duct.",
      "D (Choledochoduodenostomy under tension): Tension guarantees anastomotic leak and stricture.",
      "E (Clip without drains): Causes biloma, biliary peritonitis, and sepsis."
    ],
    "pearl": "Strasberg A (cystic duct stump or duct of Luschka leak — most common!) → ERCP sphincterotomy + stent (lowers sphincter of Oddi pressure). Strasberg E (major CBD/CHD transection) → Roux-en-Y hepaticojejunostomy by HPB surgeon."
  },
  {
    "id": "q-hp-03",
    "domain": "hpb",
    "subtopic": "Benign Hepatic Lesions (Adenoma vs FNH)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Age: 33F, OCP × 9 yrs",
        "abnormal": false
      },
      {
        "label": "Lesion: 6.2 cm Segment VI",
        "abnormal": true
      },
      {
        "label": "AFP: Normal",
        "abnormal": false
      }
    ],
    "stem": "A 33-year-old woman who has taken oral contraceptive pills for 9 years presents with mild right upper quadrant fullness. Triphasic liver MRI with hepatobiliary contrast (Eovist/gadoxetate) reveals a 6.2-cm hypervascular mass in segment VI with intralesional fat, absence of a central scar, and hypointensity (washout/lack of uptake) on the delayed hepatobiliary phase. Serum AFP, CEA, and CA 19-9 are normal.",
    "question": "What is the diagnosis and most appropriate management?",
    "choices": [
      "Hepatic cavernous hemangioma; embolize prior to resection",
      "Hepatic adenoma; discontinue oral contraceptives and perform surgical resection",
      "Hepatic adenoma; discontinue OCPs and repeat MRI in 2 years",
      "Focal nodular hyperplasia (FNH); reassure and observe without intervention",
      "Hepatocellular carcinoma; refer for orthotopic liver transplantation"
    ],
    "correctIndex": 1,
    "bottomLine": "Hepatic adenoma (young woman on OCPs, NO central scar, hypointense on Eovist hepatobiliary phase): Resect if ≥5 cm, symptomatic, growing, beta-catenin mutated, OR ANY size in a male!",
    "explanation": "Hepatic adenomas occur predominantly in women using estrogen-containing OCPs (and men using anabolic steroids). Unlike Focal Nodular Hyperplasia (FNH), adenomas lack bile ductules and Kupffer cells, so they fail to retain hepatobiliary contrast (Eovist) on delayed MRI (FNH is iso/hyperintense with a classic central stellate scar). Because adenomas ≥5 cm carry substantial risks of spontaneous intraperitoneal hemorrhage (~25%) and malignant transformation to HCC (especially β-catenin-activated subtype), OCP cessation AND surgical resection are indicated.",
    "distractors": [
      "A (Hemangioma): Demonstrates peripheral nodular discontinuous enhancement with centripetal fill-in on delayed phases.",
      "C (Observe 6.2 cm adenoma): Only small (<5 cm) asymptomatic adenomas in women are trialed on OCP cessation + 6-month repeat MRI.",
      "D (FNH): FNH has a central scar, retains Eovist on delayed phase (functional bile ductules), has zero malignant potential, and is observed regardless of size unless severely symptomatic.",
      "E (HCC): Exceedingly unlikely in a healthy 33-year-old with non-cirrhotic liver and normal AFP."
    ],
    "pearl": "ABSITE Liver Lesion Eovist MRI Rule: Retains contrast on delayed hepatobiliary phase + central scar = FNH (observe). Washes out/dark on delayed phase + OCPs/steroids = Adenoma (resect if ≥5 cm, symptomatic, or ANY size in men!)."
  },
  {
    "id": "q-hp-04",
    "domain": "hpb",
    "subtopic": "Acute Necrotizing Pancreatitis (Step-Up Approach)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Week 4 post-onset",
        "abnormal": false
      },
      {
        "label": "Temp 38.9°C",
        "abnormal": true
      },
      {
        "label": "HR 112 bpm",
        "abnormal": true
      },
      {
        "label": "WBC 19.4 K/µL",
        "abnormal": true
      },
      {
        "label": "CT: Gas in Walled-Off Necrosis",
        "abnormal": true
      }
    ],
    "stem": "Four weeks after admission for severe gallstone necrotizing pancreatitis, a 55-year-old man develops new spiking fevers, leukocytosis, and rising vasopressor requirement. Repeat CT abdomen with IV contrast shows a mature, encapsulated 11-cm walled-off pancreatic necrosis (WON) collection extending along the left paracolic gutter containing multiple internal gas bubbles.",
    "question": "What is the most appropriate next step in management?",
    "choices": [
      "Immediate open surgical pancreatic necrosectomy via bilateral subcostal incision",
      "CT-guided fine-needle aspiration solely to confirm infection before starting antibiotics",
      "Broad-spectrum carbapenem antibiotics and minimally invasive step-up drainage (percutaneous or endoscopic transluminal drainage), reserving VARD/necrosectomy if no improvement",
      "Immediate laparoscopic cholecystectomy and ERCP",
      "Prophylactic antifungal therapy and complete bowel rest without drainage"
    ],
    "correctIndex": 2,
    "bottomLine": "Infected walled-off pancreatic necrosis (gas on CT + sepsis at ≥4 weeks): IV carbapenem + Step-Up Approach (percutaneous/endoscopic drainage FIRST → minimally invasive VARD/endoscopic necrosectomy only if needed).",
    "explanation": "Gas bubbles within pancreatic necrosis on CT are pathognomonic for infected necrosis (making FNA unnecessary). The landmark PANTER trial established the \"Step-Up Approach\": initiate broad-spectrum antibiotics with good pancreatic penetration (e.g., meropenem/imipenem) and perform percutaneous retroperitoneal or endoscopic ultrasound-guided transluminal drainage FIRST (~35% resolve with drainage alone!). If sepsis persists, step up to minimally invasive Video-Assisted Retroperitoneal Debridement (VARD) or endoscopic necrosectomy. Open necrosectomy is a last resort due to significantly higher new-onset multiorgan failure and mortality.",
    "distractors": [
      "A (Immediate open necrosectomy): Associated with significantly higher morbidity, pancreatic fistula, and new organ failure than the step-up approach.",
      "B (FNA required first): Routine FNA is no longer needed when gas is clearly visible on CT or clinical deterioration strongly indicates infection.",
      "D (Cholecystectomy now): Cholecystectomy is delayed after severe necrotizing pancreatitis until collections resolve/stabilize (unlike mild gallstone pancreatitis, which gets SAME-ADMISSION cholecystectomy!).",
      "E (No drainage): Infected walled-off necrosis with sepsis requires source control drainage."
    ],
    "pearl": "Two Golden Pancreatitis Rules on ABSITE: (1) Mild gallstone pancreatitis → Cholecystectomy on the SAME admission; (2) Sterile necrosis → NO prophylactic antibiotics, delay intervention ≥4 weeks for walling off; Infected WON → Step-Up drainage!"
  },
  {
    "id": "q-hp-05",
    "domain": "hpb",
    "subtopic": "Intraductal Papillary Mucinous Neoplasm (IPMN)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Main PD: 12 mm",
        "abnormal": true
      },
      {
        "label": "Enhancing Nodule: 8 mm",
        "abnormal": true
      },
      {
        "label": "CA 19-9: 64 U/mL",
        "abnormal": true
      }
    ],
    "stem": "A 68-year-old man undergoes MRI/MRCP for vague epigastric discomfort and is found to have a cystic lesion in the pancreatic head communicating with the main pancreatic duct. The main pancreatic duct is diffusely dilated to 12 mm, and there is an 8-mm enhancing mural nodule within the cyst. EUS shows mucin extruding from a patulous \"fish-mouth\" ampulla of Vater.",
    "question": "What is the most appropriate management?",
    "choices": [
      "Endoscopic cystgastrostomy drainage",
      "EUS-guided ethanol cyst ablation",
      "Palliative systemic gemcitabine/nab-paclitaxel chemotherapy",
      "Pancreaticoduodenectomy (Whipple procedure) with frozen section of the pancreatic duct margin",
      "Serial MRI/MRCP surveillance every 12 months"
    ],
    "correctIndex": 3,
    "bottomLine": "Main-duct IPMN (or high-risk stigmata: main PD ≥10 mm, enhancing mural nodule ≥5 mm, or obstructive jaundice) → Surgical resection (Whipple for head lesion) due to 50–70% malignancy risk.",
    "explanation": "A patulous \"fish-mouth\" ampulla extruding mucin is pathognomonic for IPMN. Main-duct IPMNs carry a 50–70% risk of high-grade dysplasia or invasive cancer. Per Fukuoka/Kyoto guidelines, \"High-Risk Stigmata\" mandating surgical resection include: (1) obstructive jaundice with pancreatic head cyst, (2) enhancing mural nodule ≥5 mm, or (3) main pancreatic duct ≥10 mm. Intraoperative frozen section of the pancreatic neck transection margin is essential to confirm absence of high-grade dysplasia/invasive carcinoma.",
    "distractors": [
      "A (Cystgastrostomy): Treatment for mature symptomatic pancreatic pseudocysts — catastrophic if performed on a mucinous neoplasm!",
      "B (Ethanol ablation): Not standard of care for high-risk main-duct IPMN.",
      "C (Palliative chemo): This patient has a localized resectable lesion without metastasis.",
      "E (Surveillance): Reserved for asymptomatic side-branch IPMNs <3 cm without worrisome features or high-risk stigmata."
    ],
    "pearl": "Pancreatic Cyst Quick Differentiator: Serous cystadenoma (central starburst calcification, low CEA, benign → observe); MCN (ovarian stroma, women, body/tail, NO duct communication, high CEA → resect); Main-duct IPMN (duct communication, fish-mouth ampulla, high CEA/amylase → resect!)."
  },
  {
    "id": "q-hp-06",
    "domain": "hpb",
    "subtopic": "Hepatocellular Carcinoma (Milan Criteria)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Child-Pugh Class B (8)",
        "abnormal": true
      },
      {
        "label": "Platelets: 68 K/µL",
        "abnormal": true
      },
      {
        "label": "Lesions: 2.8 cm & 2.1 cm",
        "abnormal": true
      },
      {
        "label": "AFP: 240 ng/mL",
        "abnormal": true
      }
    ],
    "stem": "A 60-year-old man with Child-Pugh B (score 8) cirrhosis from treated hepatitis C and clinically significant portal hypertension (platelets 68 K/µL, esophageal varices) undergoes surveillance MRI. Imaging demonstrates two liver lesions measuring 2.8 cm in segment IV and 2.1 cm in segment VII with arterial-phase hyperenhancement and portal venous washout (LI-RADS 5). There is no vascular invasion or extrahepatic disease.",
    "question": "What is the optimal definitive curative therapy for this patient?",
    "choices": [
      "Extended right hepatectomy",
      "Transarterial chemoembolization (TACE) as definitive monotherapy",
      "Systemic atezolizumab plus bevacizumab",
      "Percutaneous core biopsy of both lesions before listing",
      "Orthotopic liver transplantation (patient meets Milan criteria)"
    ],
    "correctIndex": 4,
    "bottomLine": "HCC in Child-Pugh B/C cirrhosis or clinically significant portal hypertension within Milan Criteria (1 lesion ≤5 cm OR ≤3 lesions each ≤3 cm, no vascular invasion/mets) → Orthotopic liver transplantation (treats both tumor and underlying cirrhosis).",
    "explanation": "Because this patient has decompensated Child-Pugh B cirrhosis and clinically significant portal hypertension (thrombocytopenia <100K, varices), major hepatic resection carries prohibitively high risk of post-hepatectomy liver failure. His tumors (2 lesions, both ≤3 cm, without macrovascular invasion or extrahepatic spread) strictly fulfill the Milan Criteria, making orthotopic liver transplantation the gold-standard curative therapy (achieving >70% 5-year survival). Locoregional therapy (TACE or ablation) may be used as a bridge while awaiting transplant.",
    "distractors": [
      "A (Extended right hepatectomy): Resection is reserved for non-cirrhotic patients or well-compensated Child-Pugh A cirrhotics WITHOUT portal hypertension and with an adequate future liver remnant (≥40% in cirrhosis).",
      "B (TACE monotherapy): TACE is palliative or a bridge/downstaging therapy to transplant — not definitive cure.",
      "C (Atezolizumab + bevacizumab): First-line systemic therapy for unresectable/metastatic or macrovascular-invasive (BCLC C) HCC.",
      "D (Core biopsy): LI-RADS 5 lesions (arterial hyperenhancement + portal venous washout + capsule) in a cirrhotic liver are diagnostic of HCC WITHOUT biopsy (which risks bleeding and needle-tract tumor seeding)."
    ],
    "pearl": "Milan Criteria: 1 lesion ≤5 cm, OR ≤3 lesions each ≤3 cm, NO vascular invasion, NO extrahepatic spread. Future Liver Remnant (FLR) minimums for resection: Normal liver ≥20–25%, Chemo/steatosis ≥30%, Child-Pugh A Cirrhosis ≥40%!"
  },
  {
    "id": "q-en-01",
    "domain": "endocrine",
    "subtopic": "Pheochromocytoma Preoperative Blockade",
    "level": "Junior",
    "vitals": [
      {
        "label": "BP 194/112 mmHg",
        "abnormal": true
      },
      {
        "label": "HR 114 bpm",
        "abnormal": true
      },
      {
        "label": "Plasma Metanephrines: 8× ULN",
        "abnormal": true
      },
      {
        "label": "Left Adrenal Mass: 4.8 cm",
        "abnormal": true
      }
    ],
    "stem": "A 44-year-old woman presents with episodic severe headaches, diaphoresis, and palpitations. Plasma free metanephrines and 24-hour urinary fractionated metanephrines are markedly elevated. Abdominal MRI reveals a 4.8-cm left adrenal mass that is brightly hyperintense on T2-weighted imaging (\"lightbulb sign\"). Laparoscopic left adrenalectomy is planned in 2 weeks.",
    "question": "What is the essential preoperative pharmacologic preparation?",
    "choices": [
      "Alpha-adrenergic blockade (phenoxybenzamine or doxazosin) for 7–14 days + high-salt/volume expansion FIRST, followed by beta-blockade only if tachycardia persists",
      "Immediate selective beta-1 blockade (metoprolol) for 14 days prior to surgery",
      "Preoperative CT-guided biopsy of the adrenal mass to rule out adrenocortical carcinoma",
      "High-dose IV hydrocortisone loading for 5 days prior to resection",
      "Angiotensin-converting enzyme inhibitor monotherapy with fluid restriction"
    ],
    "correctIndex": 0,
    "bottomLine": "Pheochromocytoma pre-op rule: ALWAYS initiate ALPHA-blockade (phenoxybenzamine or doxazosin) + volume/salt expansion for 7–14 days BEFORE beta-blockade — beta-blocker first triggers unopposed α-mediated hypertensive crisis!",
    "explanation": "Blocking β2-mediated peripheral vasodilation before α1-receptors are blocked exposes vascular smooth muscle to unopposed catecholamine-driven α-vasoconstriction, precipitating catastrophic hypertensive crisis and pulmonary edema. Standard preparation starts an α-blocker (phenoxybenzamine or selective α1-blocker doxazosin) 7–14 days pre-op, paired with liberal salt/fluid intake to expand chronically contracted intravascular volume, then adds a β-blocker (e.g., propranolol/metoprolol) ONLY after adequate α-blockade if reflex tachycardia occurs.",
    "distractors": [
      "B (Beta-blocker first): Classic ABSITE lethal error — unopposed alpha stimulation causes hypertensive crisis.",
      "C (Biopsy): Strictly contraindicated in suspected pheochromocytoma (triggers lethal catecholamine storm) and generally avoided in primary adrenal masses.",
      "D (Hydrocortisone): Indicated for cortisol-secreting (Cushing) adrenal adenomas (post-op suppression of contralateral gland), not pheochromocytoma.",
      "E (Fluid restriction): Patients with pheochromocytoma are profoundly volume-depleted; volume expansion is essential to prevent severe hypotension once the adrenal vein is ligated."
    ],
    "pearl": "Pheochromocytoma \"Rule of 10s\" (classic, though modern genetics show ~30–40% are hereditary!): Remember MEN2A/2B (RET), VHL, NF1, and SDHx mutations — ALWAYS rule out pheochromocytoma BEFORE operating on medullary thyroid cancer in MEN2!"
  },
  {
    "id": "q-en-02",
    "domain": "endocrine",
    "subtopic": "Primary Hyperparathyroidism & Miami Criteria",
    "level": "Junior",
    "vitals": [
      {
        "label": "Calcium 11.4 mg/dL",
        "abnormal": true
      },
      {
        "label": "PTH 168 pg/mL",
        "abnormal": true
      },
      {
        "label": "24h Urine Ca 310 mg",
        "abnormal": false
      },
      {
        "label": "Age: 46 yrs",
        "abnormal": false
      }
    ],
    "stem": "A 46-year-old asymptomatic woman is found on routine labs to have serum calcium of 11.4 mg/dL (normal 8.5–10.2), intact PTH of 168 pg/mL, normal vitamin D, eGFR 88 mL/min, and 24-hour urinary calcium of 310 mg/day. Sestamibi scan and neck ultrasound localize a single 1.4-cm left inferior parathyroid adenoma. Baseline pre-incision intraoperative PTH is 180 pg/mL. Ten minutes after excision of the left inferior gland, PTH drops to 72 pg/mL.",
    "question": "Does this patient meet surgical indications, and has she achieved intraoperative biochemical cure per the Miami criteria?",
    "choices": [
      "Yes — surgical indication met; No — PTH must drop below 20 pg/mL to confirm cure",
      "Yes — both age <50 and Ca >1 mg/dL above ULN are indications; Yes — >50% drop from highest baseline at 10 min confirms cure",
      "No — urinary calcium excludes primary hyperparathyroidism (diagnoses FHH)",
      "Yes — surgical indication met; No — bilateral four-gland exploration is required because 72 pg/mL is still elevated",
      "No — asymptomatic patients never undergo surgery; Yes — biochemical cure achieved"
    ],
    "correctIndex": 1,
    "bottomLine": "Asymptomatic PHPT surgery triggers: Age <50, Ca >1 mg/dL above ULN, eGFR <60, T-score ≤−2.5/fragility fracture, or nephrolithiasis/24h urine Ca >250–300 mg. Miami Criteria cure: ≥50% drop in ioPTH from highest pre-incision/pre-excision baseline at 10 minutes.",
    "explanation": "This patient meets TWO surgical criteria for asymptomatic primary hyperparathyroidism: age <50 years AND serum calcium >1 mg/dL above the upper limit of normal (>11.2 mg/dL). Under the Miami Criteria, a ≥50% decrease in intraoperative PTH (half-life ~3–5 minutes) 10 minutes post-excision compared to the highest pre-incision or pre-excision value (here 180 → 72 pg/mL = 60% drop) predicts >97% single-gland cure (though many centers also like to see normalization into reference range).",
    "distractors": [
      "A & D (Not cured): The classic Miami criterion is ≥50% drop at 10 minutes; if it fails to drop ≥50%, check a 20-minute level or convert to bilateral 4-gland exploration for multigland disease/double adenoma.",
      "C (FHH): Familial Hypocalciuric Hypercalcemia presents with LOW 24-hour urine calcium (<100 mg/day) and Ca/Cr clearance ratio <0.01 — a strict DO NOT OPERATE trap on ABSITE!",
      "E (No surgery): Incorrect — asymptomatic PHPT has explicit NIH/International Workshop criteria for parathyroidectomy."
    ],
    "pearl": "ABSITE Embryology: INFERIOR parathyroids derive from the 3rd pharyngeal pouch (travel with thymus → most variable location, anterior to RLN). SUPERIOR parathyroids derive from the 4th pouch (consistent, posterior/lateral to RLN at cricothyroid junction)."
  },
  {
    "id": "q-en-03",
    "domain": "endocrine",
    "subtopic": "Medullary Thyroid Carcinoma & MEN2",
    "level": "Senior",
    "vitals": [
      {
        "label": "Calcitonin 980 pg/mL",
        "abnormal": true
      },
      {
        "label": "CEA 48 ng/mL",
        "abnormal": true
      },
      {
        "label": "Thyroid Nodule: 2.2 cm",
        "abnormal": true
      }
    ],
    "stem": "A 41-year-old man undergoes FNA of a 2.2-cm right thyroid nodule that reveals nested epithelioid cells staining positive for calcitonin and Congo red (amyloid). Serum calcitonin is 980 pg/mL and CEA is 48 ng/mL. Neck ultrasound shows no lateral neck lymphadenopathy.",
    "question": "What MUST be completed prior to surgery, and what is the minimum required thyroid operation?",
    "choices": [
      "Radioactive iodine (I-131) uptake scan; Right thyroid lobectomy alone",
      "Adrenal CT scan alone; Subtotal thyroidectomy with external-beam radiation",
      "Screen for pheochromocytoma (plasma/urine metanephrines) and primary hyperparathyroidism + RET germline testing; Total thyroidectomy + bilateral central (Level VI) neck dissection",
      "Thyroid-stimulating hormone suppression with levothyroxine; Observe 6 months",
      "Serum thyroglobulin level; Total thyroidectomy followed by radioactive iodine ablation"
    ],
    "correctIndex": 2,
    "bottomLine": "Medullary Thyroid Carcinoma (parafollicular C cells, amyloid, ↑calcitonin/CEA): ALWAYS rule out pheochromocytoma & hyperparathyroidism (MEN2) + test RET proto-oncogene FIRST; surgery = Total thyroidectomy + bilateral Level VI central neck dissection (NO radioactive iodine!).",
    "explanation": "Medullary thyroid carcinoma (MTC) arises from neural crest-derived parafollicular C cells (~25% hereditary via RET proto-oncogene in MEN2A/MEN2B/FMTC). Every patient with MTC requires RET germline testing and preoperative biochemical exclusion of pheochromocytoma (operate on pheo FIRST to avoid intraop death!) and hyperparathyroidism. Because C cells do NOT concentrate iodine or respond to TSH, radioactive iodine (I-131) and TSH suppression are USELESS. Minimum surgical therapy is total thyroidectomy with prophylactic bilateral central compartment (Level VI) lymph node dissection.",
    "distractors": [
      "A & E (I-131 / Lobectomy / Thyroglobulin): C cells do not take up iodine and do not produce thyroglobulin; papillary/follicular thyroid cancers use I-131 and thyroglobulin surveillance.",
      "B (CT alone): Biochemical screening (metanephrines) is mandatory to exclude pheochromocytoma.",
      "D (TSH suppression): MTC is not TSH-responsive; only euthyroid levothyroxine replacement is given post-op."
    ],
    "pearl": "MEN2B (RET M918T — marfanoid habitus, mucosal neuromas, aggressive MTC): Prophylactic total thyroidectomy BEFORE age 1 year! MEN2A (highest-risk codons like 634): Prophylactic total thyroidectomy by age 5 years."
  },
  {
    "id": "q-en-04",
    "domain": "endocrine",
    "subtopic": "Adrenal Incidentaloma Workup",
    "level": "Junior",
    "vitals": [
      {
        "label": "BP 152/94 mmHg",
        "abnormal": true
      },
      {
        "label": "K+ 3.1 mEq/L",
        "abnormal": true
      },
      {
        "label": "Mass: 2.4 cm, 4 HU",
        "abnormal": false
      }
    ],
    "stem": "A 51-year-old man with resistant hypertension on three medications undergoes abdominal CT for nephrolithiasis, revealing an incidental 2.4-cm homogeneous left adrenal mass with non-contrast attenuation of 4 Hounsfield units (HU). Serum potassium is 3.1 mEq/L. Overnight 1-mg dexamethasone suppression test and plasma free metanephrines are normal. Plasma aldosterone-to-renin ratio (ARR) is markedly elevated at 48, and oral salt-loading confirms autonomous aldosterone hypersecretion.",
    "question": "What is the most appropriate next step before recommending laparoscopic left adrenalectomy?",
    "choices": [
      "Repeat CT abdomen in 12 months because the mass is <4 cm and <10 HU",
      "Initiate spironolactone monotherapy without investigating lateralization",
      "Proceed directly to laparoscopic left adrenalectomy without further testing",
      "Bilateral adrenal venous sampling (AVS) to confirm unilateral aldosterone lateralization",
      "Percutaneous core needle biopsy of the left adrenal nodule"
    ],
    "correctIndex": 3,
    "bottomLine": "Primary hyperaldosteronism (Conn syndrome) in patients >35 years old: Perform Adrenal Venous Sampling (AVS) BEFORE adrenalectomy because incidental non-functioning contralateral adenomas are common!",
    "explanation": "Every adrenal incidentaloma requires hormonal evaluation (autonomous cortisol via 1-mg overnight dexamethasone suppression, pheochromocytoma via plasma/urine metanephrines, and primary aldosteronism via ARR if hypertensive or hypokalemic). Even though CT shows a benign-appearing (<10 HU, <4 cm) left nodule, up to 20–30% of patients >35 years old have discordant lateralization or bilateral adrenal hyperplasia! Therefore, bilateral adrenal venous sampling (AVS) is required to prove unilateral aldosterone excess (aldosterone/cortisol ratio ≥4:1 side-to-side) before offering curative laparoscopic adrenalectomy.",
    "distractors": [
      "A (Observe <4 cm): Observation applies ONLY to NON-FUNCTIONING benign-appearing (<10 HU, <4 cm) incidentalomas. Functioning tumors require treatment regardless of size.",
      "B (Medical therapy only): Unilateral aldosterone-producing adenoma is surgically curable; spironolactone/eplerenone is definitive therapy for bilateral idiopathic hyperplasia.",
      "C (Direct adrenalectomy): Acceptable without AVS ONLY in young patients (<35 years old) with marked hypokalemia, spontaneous hyperaldosteronism, and a solitary clear unilateral adenoma >1 cm with normal contralateral gland.",
      "E (Adrenal biopsy): Almost never indicated for primary adrenal masses; reserved strictly to prove suspected extra-adrenal metastasis after pheochromocytoma is ruled out."
    ],
    "pearl": "Adrenal Incidentaloma Surgery Rules: Operate if (1) Hormonally functional (Pheo, Cushing, unilateral Conn), (2) Size ≥4–6 cm or suspicious imaging (>10 HU, <50–60% washout, irregular/heterogeneous), or (3) Growth >1 cm on follow-up."
  },
  {
    "id": "q-en-05",
    "domain": "endocrine",
    "subtopic": "Insulinoma & Whipple Triad",
    "level": "Senior",
    "vitals": [
      {
        "label": "Glucose 38 mg/dL",
        "abnormal": true
      },
      {
        "label": "Insulin 24 µU/mL",
        "abnormal": true
      },
      {
        "label": "C-Peptide 4.8 ng/mL",
        "abnormal": true
      },
      {
        "label": "Sulfonylurea Screen: Neg",
        "abnormal": false
      }
    ],
    "stem": "A 48-year-old woman experiences recurrent morning episodes of confusion and diaphoresis relieved by orange juice. During a supervised 72-hour fast, she becomes symptomatic at 18 hours with plasma glucose 38 mg/dL, elevated serum insulin, elevated C-peptide, elevated proinsulin, and a negative sulfonylurea screen. Triphasic pancreas CT and EUS identify a solitary 1.3-cm hypervascular lesion on the anterior surface of the pancreatic body, 5 mm away from the main pancreatic duct.",
    "question": "What is the most appropriate surgical treatment?",
    "choices": [
      "Lifelong diazoxide therapy without surgical resection",
      "Pancreaticoduodenectomy (Whipple procedure)",
      "Total pancreatectomy with splenectomy",
      "En-bloc distal pancreatectomy with formal celiac lymphadenectomy",
      "Surgical enucleation of the insulinoma (with intraoperative ultrasound to confirm distance from the main pancreatic duct)"
    ],
    "correctIndex": 4,
    "bottomLine": "Insulinoma (most common functional PanNET; 90% solitary, 90% benign): Diagnose via 72-hr fast (↑insulin, ↑C-peptide, negative sulfonylurea); treat small superficial lesions >2–3 mm from main PD with ENUCLEATION.",
    "explanation": "Insulinomas are the most common functional pancreatic neuroendocrine tumors (PanNETs) and present with Whipple triad (hypoglycemic symptoms, documented low glucose <50 mg/dL, relief with glucose). Elevated C-peptide distinguishes endogenous hyperinsulinemia from surreptitious exogenous insulin injection (low C-peptide), and a negative sulfonylurea screen excludes oral hypoglycemics. Because ~90% are benign and solitary, parenchymal-sparing enucleation (guided by intraoperative ultrasound to ensure ≥2–3 mm clearance from the main pancreatic duct) is curative while preserving pancreatic endocrine/exocrine function.",
    "distractors": [
      "A (Diazoxide): Medical bridge to control hypoglycemia preoperatively or in unresectable metastatic disease, not definitive cure.",
      "B & C (Total pancreatectomy / Whipple): Grossly excessive morbidity for a benign 1.3-cm pancreatic body lesion.",
      "D (Formal resection + lymphadenectomy): Indicated only if the lesion is ≥2 cm, malignant/metastatic, or directly abutting/involving the main pancreatic duct (where enucleation risks severe pancreatic fistula)."
    ],
    "pearl": "Remember Exogenous Insulin vs Insulinoma vs Sulfonylurea: Exogenous = ↑Insulin, ↓C-peptide; Insulinoma = ↑Insulin, ↑C-peptide, (−) Sulfonylurea; Sulfonylurea = ↑Insulin, ↑C-peptide, (+) Sulfonylurea screen."
  },
  {
    "id": "q-en-06",
    "domain": "endocrine",
    "subtopic": "Post-Thyroidectomy Neck Hematoma & Hypocalcemia",
    "level": "Junior",
    "vitals": [
      {
        "label": "Post-op: 3 hours",
        "abnormal": false
      },
      {
        "label": "HR 118 bpm",
        "abnormal": true
      },
      {
        "label": "RR 30/min, Stridor",
        "abnormal": true
      },
      {
        "label": "SpO2 89%",
        "abnormal": true
      }
    ],
    "stem": "Three hours after an uneventful total thyroidectomy for a large multinodular goiter, a 58-year-old woman becomes acutely agitated with inspiratory stridor, a tense firm swelling beneath her anterior cervical incision, and dropping oxygen saturation.",
    "question": "What is the single most critical immediate bedside maneuver?",
    "choices": [
      "Immediately open the cervical incision and strap muscles at the bedside to evacuate the hematoma before proceeding to the OR",
      "Perform immediate flexible fiberoptic laryngoscopy to assess vocal cord mobility",
      "Administer racemic epinephrine nebulizer and IV dexamethasone",
      "Transport immediately to CT neck to quantify hematoma volume",
      "Administer IV calcium gluconate 2 g for suspected acute hypocalcemic laryngospasm"
    ],
    "correctIndex": 0,
    "bottomLine": "Expanding post-thyroidectomy neck hematoma with stridor/airway compromise: IMMEDIATELY open skin AND deep strap muscle sutures AT THE BEDSIDE to decompress venous congestion/trachea, secure airway, then return to OR for hemostasis.",
    "explanation": "An expanding cervical hematoma after thyroidectomy causes rapid, fatal airway obstruction — primarily through venous and lymphatic outflow obstruction leading to severe supraglottic/laryngeal edema (more than direct tracheal compression). Opening the skin AND the strap muscle closure at the bedside immediately relieves compartment pressure and restores airway patency (or makes intubation possible), followed by return to the OR for formal washout and hemostasis.",
    "distractors": [
      "B (Laryngoscopy): Delays lifesaving decompression and worsens hypoxia.",
      "C (Racemic epi/steroids): Will not relieve a mechanical pressurized cervical hematoma.",
      "D (CT scan): Fatal delay.",
      "E (IV calcium): Symptomatic hypocalcemia (Chvostek/Trousseau, perioral numbness, carpopedal spasm) typically presents 24–72 hours post-op, NOT 3 hours post-op with a tense neck mass."
    ],
    "pearl": "ABSITE Post-Thyroidectomy Complications Timeline: Hours 0–6 → Expanding neck hematoma (OPEN AT BEDSIDE!); Immediate post-extubation bilateral stridor WITHOUT hematoma → Bilateral RLN injury (intubate/trach); Hours 24–72 → Hypocalcemia (PTH/Ca check, IV Ca gluconate if symptomatic or <7.5)."
  }
];
