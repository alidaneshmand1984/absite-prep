export const QUESTIONS_PART_2 = [
  {
    "id": "q-bo-01",
    "domain": "breast_onc",
    "subtopic": "Axillary Management (ACOSOG Z0011)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Tumor: 2.3 cm IDC (cT2N0)",
        "abnormal": true
      },
      {
        "label": "ER+/PR+/HER2−",
        "abnormal": false
      },
      {
        "label": "SLNB: 1 of 3 Nodes + (4 mm)",
        "abnormal": true
      }
    ],
    "stem": "A 56-year-old postmenopausal woman with a 2.3-cm clinically node-negative (cT2N0) ER+/PR+/HER2− invasive ductal carcinoma undergoes lumpectomy with negative margins (\"no ink on tumor\") and sentinel lymph node biopsy (SLNB). Final pathology shows 1 of 3 sentinel lymph nodes contains a 4-mm macrometastasis without gross extranodal extension. She is scheduled for whole-breast external-beam radiation therapy and systemic adjuvant therapy.",
    "question": "What is the most appropriate management of the axilla?",
    "choices": [
      "Return to the OR for completion Level I and II axillary lymph node dissection (ALND)",
      "Omit whole-breast radiation and proceed with endocrine therapy alone",
      "No further axillary surgery (omit completion axillary lymph node dissection)",
      "Perform completion mastectomy with Level I–III axillary dissection",
      "Perform internal mammary lymph node dissection"
    ],
    "correctIndex": 2,
    "bottomLine": "ACOSOG Z0011: Women with cT1–T2 (≤5 cm), clinically N0 breast cancer undergoing lumpectomy + whole-breast radiation + systemic therapy with ONLY 1–2 positive sentinel nodes do NOT require completion ALND!",
    "explanation": "The landmark ACOSOG Z0011 trial demonstrated equivalent 10-year overall survival and regional recurrence rates without completion ALND in women meeting ALL criteria: (1) cT1–T2 (≤5 cm), (2) clinically node-negative (cN0), (3) undergoing breast-conserving surgery (lumpectomy), (4) planned whole-breast radiation therapy, (5) ≤2 positive sentinel nodes without gross extranodal extension, and (6) NO neoadjuvant chemotherapy. Omitting ALND dramatically lowers lymphedema and shoulder morbidity.",
    "distractors": [
      "A (Completion ALND): Required if ≥3 positive sentinel nodes, clinically palpable/positive axilla (cN1), T3/T4/inflammatory breast cancer, or residual positive SLN after neoadjuvant chemotherapy.",
      "B (Omit radiation): Whole-breast radiation is a core component of Z0011 regional control.",
      "D (Mastectomy): Unnecessary given negative lumpectomy margins (\"no ink on tumor\" for invasive cancer).",
      "E (Internal mammary dissection): Never routinely performed."
    ],
    "pearl": "Breast Margin Rules on ABSITE: Invasive carcinoma → \"No ink on tumor\" (SSO/ASTRO). Pure DCIS → ≥2 mm negative margin!"
  },
  {
    "id": "q-bo-02",
    "domain": "breast_onc",
    "subtopic": "Inflammatory Breast Cancer (T4d)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Diffuse Erythema >1/3 Breast",
        "abnormal": true
      },
      {
        "label": "Peau d’orange Edema",
        "abnormal": true
      },
      {
        "label": "Skin Punch Biopsy: Dermal Lymphatics +",
        "abnormal": true
      }
    ],
    "stem": "A 49-year-old woman presents with a 5-week history of rapid swelling, warmth, and erythematous thickening involving over half of her right breast with peau d’orange skin dimpling that failed a 10-day course of cephalexin. Core needle biopsy of an underlying ill-defined density confirms Grade 3 ER−/PR−/HER2+ invasive ductal carcinoma, and skin punch biopsy shows tumor emboli within dermal lymphatic channels. Staging CT/bone scan reveals right axillary adenopathy without distant metastases (cT4dN1M0).",
    "question": "What is the correct treatment sequence?",
    "choices": [
      "Lumpectomy, sentinel lymph node biopsy, and whole-breast radiation",
      "Neoadjuvant chemotherapy followed by lumpectomy and immediate breast reconstruction",
      "Definitive external-beam radiation therapy without surgery",
      "Neoadjuvant systemic chemotherapy + anti-HER2 therapy (trastuzumab/pertuzumab), followed by modified radical mastectomy (MRM), then post-mastectomy radiation",
      "Immediate modified radical mastectomy followed by adjuvant chemotherapy"
    ],
    "correctIndex": 3,
    "bottomLine": "Inflammatory Breast Cancer (T4d, dermal lymphatic invasion, peau d’orange): ALWAYS Tri-Modality Sequence = (1) Neoadjuvant systemic therapy FIRST → (2) Modified Radical Mastectomy (NO lumpectomy, NO SLNB, NO immediate reconstruction!) → (3) Post-mastectomy chest wall/nodal radiation.",
    "explanation": "Inflammatory breast cancer (T4d, Stage IIIB/IIIC minimum) is a clinical diagnosis of rapid-onset (<6 months) erythema/edema (peau d’orange) covering ≥1/3 of the breast, pathologically linked to dermal lymphatic tumor emboli. Upfront surgery is CONTRAINDICATED because of sky-high local failure and early micrometastatic spread. Standard tri-modality sequence is: (1) Neoadjuvant chemotherapy (+ HER2 blockade if HER2+), (2) Modified Radical Mastectomy (total mastectomy + Level I/II ALND — SLNB is unreliable due to clogged dermal lymphatics and breast conservation is contraindicated), and (3) Post-mastectomy radiation therapy. Reconstruction is delayed until after radiation.",
    "distractors": [
      "A (Lumpectomy + SLNB): Both breast-conserving surgery and SLNB are contraindicated in inflammatory breast cancer.",
      "B (Immediate reconstruction): Contraindicated because it risks delaying urgent post-mastectomy radiation and complicates skin-flap margin clearance.",
      "C (Radiation alone): Surgery remains essential for locoregional control after neoadjuvant response.",
      "E (Upfront MRM): Contraindicated — drastically inferior local control and survival."
    ],
    "pearl": "ABSITE High-Yield Rule: Non-lactating mastitis that does NOT resolve completely after 1–2 weeks of antibiotics MUST undergo diagnostic imaging + punch skin biopsy to exclude Inflammatory Breast Cancer!"
  },
  {
    "id": "q-bo-03",
    "domain": "breast_onc",
    "subtopic": "Cutaneous Melanoma Margins & SLNB",
    "level": "Junior",
    "vitals": [
      {
        "label": "Site: Left Upper Back",
        "abnormal": false
      },
      {
        "label": "Breslow Depth: 1.4 mm",
        "abnormal": true
      },
      {
        "label": "Ulceration: Present",
        "abnormal": true
      },
      {
        "label": "Clinically Node-Negative",
        "abnormal": false
      }
    ],
    "stem": "A 52-year-old man undergoes excisional biopsy of an asymmetric dark pigmented lesion on his upper back. Pathology demonstrates superficial spreading melanoma with a Breslow thickness of 1.4 mm, epidermal ulceration, and 3 mitoses/mm² (Stage pT2b). Physical exam reveals no palpable axillary or cervical lymphadenopathy.",
    "question": "What is the appropriate definitive surgical management?",
    "choices": [
      "Wide local excision with 0.5 cm radial margins without nodal staging",
      "Mohs micrographic surgery without nodal evaluation",
      "Wide local excision with 1 cm margins alone (omit SLNB because depth <2 mm)",
      "Wide local excision with 3 cm radial margins and elective complete axillary lymph node dissection",
      "Wide local excision with 1–2 cm radial margins AND sentinel lymph node biopsy (SLNB)"
    ],
    "correctIndex": 4,
    "bottomLine": "Melanoma surgical margins by Breslow depth: In situ = 0.5–1 cm | ≤1.0 mm = 1 cm | 1.01–2.0 mm = 1–2 cm | >2.0 mm = 2 cm. Offer SLNB for ≥0.8 mm (or <0.8 mm WITH ulceration)!",
    "explanation": "NCCN melanoma excision margins are strictly determined by Breslow thickness: In situ → 0.5–1 cm; ≤1.0 mm → 1 cm; 1.01–2.0 mm → 1–2 cm (on trunk/extremities, 2 cm is easily closed; 1 cm acceptable where anatomically constrained); >2.0 mm → 2 cm. Sentinel lymph node biopsy (SLNB) is recommended for all clinically node-negative melanomas ≥0.8 mm thick (and considered for <0.8 mm if ulcerated, T1b). Crucially, per MSLT-II, even if the SLN is positive, completion lymph node dissection is NO LONGER routinely performed — patients undergo nodal ultrasound surveillance + adjuvant immunotherapy/targeted therapy!",
    "distractors": [
      "A (0.5 cm margin, no SLNB): 0.5 cm is ONLY for melanoma in situ.",
      "B (Mohs): Not standard for invasive trunk melanoma requiring SLNB.",
      "C (Omit SLNB): At 1.4 mm with ulceration (pT2b), nodal metastasis risk exceeds 15–20% — SLNB is clearly indicated for staging and adjuvant therapy eligibility.",
      "D (3 cm margin + elective ALND): Margins >2 cm offer ZERO survival advantage, and elective lymph node dissection is obsolete."
    ],
    "pearl": "ABSITE Melanoma Memorizer: Depth margins = 0.5 (in situ) → 1 (≤1 mm) → 1–2 (1–2 mm) → 2 (>2 mm). SLNB cutoff = ≥0.8 mm (or ulcerated). MSLT-II: Positive SLN → Active nodal basin ultrasound surveillance (NO routine CLND)!"
  },
  {
    "id": "q-bo-04",
    "domain": "breast_onc",
    "subtopic": "Extremity Soft Tissue Sarcoma Biopsy & Management",
    "level": "Senior",
    "vitals": [
      {
        "label": "Mass: 8.5 cm Deep Thigh",
        "abnormal": true
      },
      {
        "label": "MRI: Subfascial, Adjacent to Femoral Vessels",
        "abnormal": true
      }
    ],
    "stem": "A 62-year-old man presents with a painless, slowly enlarging 8.5-cm deep mass in the anterior compartment of his right thigh. Contrast MRI reveals a heterogeneous subfascial mass abutting the superficial femoral artery without osseous invasion. Chest CT shows no pulmonary nodules.",
    "question": "What is the most appropriate initial diagnostic biopsy technique?",
    "choices": [
      "Image-guided core needle biopsy oriented along the longitudinal axis of the extremity (so the tract can be excised en bloc at definitive resection)",
      "Fine-needle aspiration (FNA) alone",
      "Transverse excisional biopsy with enucleation (\"shelling out\") of the pseudocapsule",
      "Immediate above-knee amputation without tissue diagnosis",
      "Transverse incisional biopsy with lateral drain exit site"
    ],
    "correctIndex": 0,
    "bottomLine": "Suspected extremity soft tissue sarcoma (>5 cm or deep to fascia): Core needle biopsy (or LONGITUDINAL incisional biopsy) placed along the future resection incision — NEVER transverse incision, NEVER shell out the pseudocapsule!",
    "explanation": "Soft tissue sarcomas >5 cm or deep to the fascia require tissue diagnosis and grading BEFORE resection (to guide neoadjuvant radiation/therapy). Core needle biopsy provides tissue architecture for histologic grading and molecular testing with minimal contamination. If open incisional biopsy is needed, it MUST be oriented LONGITUDINALLY along the limb axis (never transversely, which compromises limb-sparing skin closure and requires wider radiation fields) with meticulous hemostasis (hematoma seeds tumor cells!). Metastatic spread is primarily hematogenous to the LUNGS (so Chest CT is mandatory for staging).",
    "distractors": [
      "B (FNA alone): Insufficient tissue architecture to reliably grade and subtype primary soft tissue sarcomas.",
      "C (Shelling out / excisional): The \"pseudocapsule\" is compressed tumor cells; shelling out leaves microscopic residual tumor and causes >50% local recurrence!",
      "D (Upfront amputation): Limb-sparing wide resection + radiation achieves equivalent overall survival to amputation in >90% of extremity sarcomas.",
      "E (Transverse incision): Classic ABSITE wrong answer — contaminates multiple compartments and jeopardizes limb salvage."
    ],
    "pearl": "Sarcoma Core Rules: (1) Stage with Chest CT (hematogenous lung spread, rarely lymph nodes EXCEPT epithelioid, synovial, clear cell, angiosarcoma, rhabdomyosarcoma — \"SCARE\"); (2) Core needle or LONGITUDINAL biopsy; (3) Limb-sparing R0 resection + RT."
  },
  {
    "id": "q-bo-05",
    "domain": "breast_onc",
    "subtopic": "Phyllodes Tumor of the Breast",
    "level": "Junior",
    "vitals": [
      {
        "label": "Age: 46F",
        "abnormal": false
      },
      {
        "label": "Mass: 6.5 cm Rapidly Growing",
        "abnormal": true
      },
      {
        "label": "Core Biopsy: Leaf-like Stromal Overgrowth",
        "abnormal": true
      }
    ],
    "stem": "A 46-year-old woman presents with a painless 6.5-cm mobile right breast mass that has doubled in size over 6 months. Core needle biopsy reveals a fibroepithelial lesion with hypercellular stroma, leaf-like projections, and 12 mitoses per 10 HPF consistent with a malignant phyllodes tumor. The axilla is clinically negative.",
    "question": "What is the most appropriate surgical treatment?",
    "choices": [
      "Simple enucleation through a circumareolar incision",
      "Wide local excision with ≥1 cm gross negative margins without routine axillary lymph node staging",
      "Modified radical mastectomy with Level I–II axillary dissection",
      "Lumpectomy with sentinel lymph node biopsy and adjuvant tamoxifen",
      "Neoadjuvant doxorubicin chemotherapy followed by observation"
    ],
    "correctIndex": 1,
    "bottomLine": "Borderline/malignant phyllodes tumor: Wide local excision with ≥1 cm negative margins (mastectomy only if unable to achieve 1 cm margin with acceptable cosmesis); NO axillary staging (spreads hematogenously to lungs, NOT lymphatics!).",
    "explanation": "Phyllodes tumors are rare biphasic fibroepithelial tumors (benign, borderline, malignant) driven by stromal overgrowth. Because local recurrence is high if closely excised, borderline and malignant phyllodes tumors require wide local excision achieving ≥1 cm margins (simple mastectomy ONLY if tumor-to-breast ratio precludes 1 cm margins). Because malignant phyllodes behaves like a sarcoma and metastasizes HEMATOGENOUSLY (primarily to lungs, <1% nodal involvement), axillary SLNB/ALND is NOT indicated, and hormonal therapy has no role.",
    "distractors": [
      "A (Enucleation): Appropriate only for benign fibroadenoma — causes unacceptably high local recurrence in phyllodes.",
      "C (MRM + ALND): Axillary dissection is unnecessary without biopsy-proven palpable nodal disease.",
      "D (SLNB + tamoxifen): Phyllodes does not spread lymphatically and is not hormone-receptor driven.",
      "E (Neoadjuvant chemo/observation): Surgery with wide margins is the cornerstone of cure."
    ],
    "pearl": "ABSITE Breast Tumor Axilla Trap: Two breast malignancies that do NOT get routine SLNB/ALND = (1) Pure DCIS undergoing lumpectomy (SLNB only if mastectomy is planned!) and (2) Phyllodes tumor (hematogenous spread)!"
  },
  {
    "id": "q-bo-06",
    "domain": "breast_onc",
    "subtopic": "LCIS vs DCIS & High-Risk Breast Lesions",
    "level": "Junior",
    "vitals": [
      {
        "label": "Core Biopsy: Classic LCIS",
        "abnormal": true
      },
      {
        "label": "Mammogram: Concordant Calcifications",
        "abnormal": false
      }
    ],
    "stem": "A 48-year-old woman undergoes stereotactic core needle biopsy of clustered microcalcifications in the left breast. Pathology demonstrates classic lobular carcinoma in situ (LCIS) with E-cadherin loss, completely concordant with imaging, and no pleomorphic features, necrosis, or associated invasive cancer.",
    "question": "Which statement accurately describes the biological significance and appropriate management of classic LCIS?",
    "choices": [
      "Classic LCIS carries cancer risk exclusively in the ipsilateral breast",
      "Classic LCIS mandates bilateral prophylactic mastectomy in all patients",
      "Classic LCIS is a bilateral risk marker (NOT an obligate precursor); manage with close surveillance + chemoprevention (tamoxifen/raloxifene) — negative surgical margins and radiation are NOT needed",
      "Classic LCIS requires sentinel lymph node biopsy",
      "Classic LCIS requires immediate wide local excision to ≥2 mm margins followed by whole-breast radiation"
    ],
    "correctIndex": 2,
    "bottomLine": "Classic LCIS (E-cadherin negative) = BILATERAL breast cancer risk marker (~1%/yr, ~20–25% lifetime, equally in BOTH breasts) → Surveillance + risk-reducing endocrine therapy (tamoxifen/AI); NO margins, NO radiation! (Exception: PLEOMORPHIC LCIS is treated like DCIS with excision to negative margins!)",
    "explanation": "Unlike DCIS (which is a true localized anatomic precursor requiring excision to ≥2 mm negative margins + radiation), classic LCIS is a marker of elevated future breast cancer risk in BOTH breasts equally (typically invasive ductal or lobular carcinoma). Classic concordant LCIS on core biopsy does NOT require negative margins, radiation, or routine mastectomy — management consists of enhanced screening (annual mammogram + clinical exam ± MRI) and chemoprevention (tamoxifen premenopausal; raloxifene/exemestane/anastrozole postmenopausal). However, PLEOMORPHIC LCIS or non-concordant LCIS MUST be surgically excised to negative margins.",
    "distractors": [
      "A (Ipsilateral only): Classic LCIS confers EQUAL risk to both the ipsilateral and contralateral breasts.",
      "B (Mandatory bilateral mastectomy): Reserved only for extreme anxiety or concurrent BRCA1/2 mutation, not routine classic LCIS.",
      "D (SLNB): Never indicated for LCIS.",
      "E (≥2 mm margin + RT): That is the management of DCIS, NOT classic LCIS."
    ],
    "pearl": "Remember E-Cadherin IHC on ABSITE: Lobular lesions (LCIS / ILC) = E-cadherin NEGATIVE (single-file cells). Ductal lesions (DCIS / IDC) = E-cadherin POSITIVE!"
  },
  {
    "id": "q-va-01",
    "domain": "vascular",
    "subtopic": "EVAR Endoleaks (Types I–V)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Post-EVAR: 6 Months",
        "abnormal": false
      },
      {
        "label": "AAA Sac: Grew 5.6 → 6.4 cm",
        "abnormal": true
      },
      {
        "label": "CTA: Flow at Proximal Seal Zone",
        "abnormal": true
      }
    ],
    "stem": "A 72-year-old man underwent endovascular aneurysm repair (EVAR) for a 5.6-cm infrarenal abdominal aortic aneurysm 6 months ago. Surveillance CT angiography today shows aneurysm sac expansion to 6.4 cm with bright contrast extravasation entering the sac directly around the proximal aortic attachment site of the stent-graft.",
    "question": "What type of endoleak is this, and what is the required management?",
    "choices": [
      "Type III endoleak; coil embolize the inferior mesenteric artery",
      "Type IV endoleak; reverse anticoagulation and observe",
      "Type II endoleak; observe with repeat CTA in 6 months",
      "Type Ia endoleak; prompt intervention (balloon angioplasty, proximal cuff/extension, or EndoAnchors) because it carries high rupture risk",
      "Type Ib endoleak; observe unless the sac exceeds 7.0 cm"
    ],
    "correctIndex": 3,
    "bottomLine": "Type I (Ia proximal / Ib distal attachment leak) and Type III (modular component separation/fabric tear) endoleaks expose the AAA sac to systemic arterial pressure → ALWAYS repair promptly! Type II (retrograde lumbar/IMA — most common) → Observe UNLESS sac expands >5–10 mm.",
    "explanation": "EVAR endoleak classification is a perennial ABSITE favorite: Type I = inadequate seal at attachment site (Ia proximal, Ib distal, Ic iliac occluder); Type II = retrograde collateral flow into sac via lumbar arteries or IMA (MOST COMMON); Type III = structural graft defect or modular junction disconnection; Type IV = graft fabric porosity (rare, self-limiting); Type V = endotension (sac expansion without visible leak). Because Type I and Type III leaks directly transmit systemic aortic pressure into the aneurysm sac, they carry immediate high rupture risk and ALWAYS mandate prompt repair (proximal balloon molding, aortic cuff extension, fenestrated/chimney extension, or open conversion).",
    "distractors": [
      "A (Type III + IMA coil): Type III is modular graft separation/tear, repaired by relining with a covered stent, not IMA coiling.",
      "B (Type IV): Graft porosity seen intraoperatively during full heparinization; resolves spontaneously.",
      "C (Type II observe): Type II is collateral flow (lumbar/IMA), NOT proximal attachment seal failure — and even Type II with >5–10 mm sac expansion warrants embolization!",
      "E (Type Ib): Type Ib is a DISTAL iliac limb seal leak (also requires immediate repair, never observed)."
    ],
    "pearl": "EVAR Endoleak 5-Second Table: I = Attachment (Ia prox / Ib dist) → FIX NOW | II = Collateral (IMA/lumbar, most common) → Watch unless sac grows | III = Graft tear/junction → FIX NOW | IV = Porosity → Watch | V = Endotension (grows, no leak seen)."
  },
  {
    "id": "q-va-02",
    "domain": "vascular",
    "subtopic": "Acute Limb Ischemia & Compartment Syndrome",
    "level": "Junior",
    "vitals": [
      {
        "label": "Duration: 7 Hours",
        "abnormal": true
      },
      {
        "label": "Arterial Doppler: Absent",
        "abnormal": true
      },
      {
        "label": "Venous Doppler: Audible",
        "abnormal": false
      },
      {
        "label": "Exam: Mild Toe Weakness, Sensory Loss",
        "abnormal": true
      }
    ],
    "stem": "A 68-year-old man with atrial fibrillation presents 7 hours after sudden onset of severe pain, pallor, and coolness in his left foot. On exam, the left femoral pulse is palpable, popliteal and pedal pulses are absent, arterial Doppler signals are absent in the foot while venous Doppler signals remain audible, and he has diminished light touch over the toes with mild weakness of great-toe dorsiflexion (Rutherford Class IIb). He is started immediately on IV unfractionated heparin and taken to the OR for emergent femoral-popliteal thromboembolectomy.",
    "question": "Following successful restoration of pedal pulses after 7 hours of ischemia, which additional intraoperative procedure is strongly indicated?",
    "choices": [
      "Single-incision anterior compartment fasciotomy alone",
      "Primary below-knee amputation due to prolonged ischemia",
      "Systemic streptokinase infusion into the popliteal vein",
      "Placement of an inferior vena cava filter",
      "Prophylactic four-compartment lower extremity fasciotomy via two incisions (anterolateral and posteromedial)"
    ],
    "correctIndex": 4,
    "bottomLine": "Rutherford IIb (immediately threatened limb: motor weakness + sensory loss, inaudible arterial / audible venous Doppler) → Immediate IV heparin + emergent revascularization; if ischemia >4–6 hours → FOUR-COMPARTMENT FASCIOTOMY to prevent reperfusion compartment syndrome!",
    "explanation": "Acute limb ischemia >4–6 hours causes ischemic endothelial injury; restoring arterial inflow triggers massive reperfusion edema within the rigid fascial compartments of the calf. Prophylactic four-compartment fasciotomy (anterior, lateral, superficial posterior, deep posterior) via two longitudinal incisions (anterolateral incision halfway between fibular shaft and tibial crest — protecting the superficial peroneal nerve — and posteromedial incision 1–2 cm posterior to the medial tibial border — protecting the saphenous vein/nerve) prevents irreversible neuromuscular necrosis and myoglobinuric AKI.",
    "distractors": [
      "A (Anterior compartment only): All FOUR compartments must be released; the deep posterior compartment is notoriously missed if only one lateral compartment is opened.",
      "B (Primary amputation): Reserved for Rutherford Class III (irreversible: profound paralysis/rigor, complete anesthesia, BOTH arterial and venous Doppler signals ABSENT).",
      "C (Venous streptokinase): Not indicated after successful arterial embolectomy.",
      "D (IVC filter): Unrelated to arterial thromboembolism."
    ],
    "pearl": "Rutherford Acute Limb Ischemia: I (Viable: no deficit, arterial+venous Doppler +) → Heparin + CTA/urgent workup | IIa (Marginally threatened: minimal sensory loss, no weakness) → Heparin + prompt catheter lysis/revasc | IIb (Immediately threatened: motor deficit + rest pain, no arterial Doppler, + venous Doppler) → Emergent OR revasc | III (Irreversible: rigor, anesthesia, NO venous Doppler) → Amputation (do NOT revascularize dead limb → lethal hyperkalemia/myoglobinuria!)."
  },
  {
    "id": "q-va-03",
    "domain": "vascular",
    "subtopic": "Carotid Artery Stenosis (NASCET & ACAS)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Symptom: Right Amaurosis Fugax × 1",
        "abnormal": true
      },
      {
        "label": "Right ICA Stenosis: 78%",
        "abnormal": true
      },
      {
        "label": "Left ICA Stenosis: 65%",
        "abnormal": false
      }
    ],
    "stem": "A 66-year-old man experienced a 10-minute episode of painless monocular vision loss (\"curtain descending\") in his right eye 4 days ago, with full visual recovery. Brain MRI shows no acute infarct. Duplex ultrasound and CTA neck demonstrate 78% stenosis of the right internal carotid artery and 65% stenosis of the left internal carotid artery. He is started on aspirin, high-intensity statin, and antihypertensive therapy.",
    "question": "What is the most appropriate surgical management and timing?",
    "choices": [
      "Right carotid endarterectomy (CEA) within 14 days of the index neurologic event",
      "Left carotid endarterectomy first to treat the contralateral hemisphere",
      "Optimal medical therapy alone because symptoms resolved completely",
      "Wait 6 weeks before performing right carotid endarterectomy to allow plaque stabilization",
      "Bilateral simultaneous carotid endarterectomy during one operation"
    ],
    "correctIndex": 0,
    "bottomLine": "Symptomatic carotid stenosis (TIA/amaurosis fugax/minor stroke): CEA indicated for 50–99% stenosis (strongest benefit 70–99%, NASCET) performed EARLY (within 2 weeks of symptoms). Asymptomatic: CEA considered at ≥70–80% if life expectancy >3–5 yrs and surgeon stroke/death rate <3%.",
    "explanation": "Amaurosis fugax is an IPSILATERAL retinal TIA caused by emboli from the right internal carotid artery into the right ophthalmic artery. Per NASCET, carotid endarterectomy provides dramatic stroke-reduction benefit in symptomatic patients with 70–99% stenosis (and moderate benefit in 50–69% stenosis, especially in men). Recurrent stroke risk is highest in the first 2 weeks, so CEA should be performed within 48 hours to 14 days of a TIA or non-disabling stroke (once stable, avoiding immediate post-large-infarct hemorrhagic conversion).",
    "distractors": [
      "B (Left CEA first): Right eye amaurosis fugax localizes to the RIGHT ICA (ipsilateral ophthalmic artery).",
      "C (Medical therapy alone): Inferior to CEA + medical therapy for symptomatic 78% ICA stenosis.",
      "D (Wait 6 weeks): Outdated — delaying beyond 2 weeks forfeits the majority of stroke-prevention benefit!",
      "E (Simultaneous bilateral CEA): Contraindicated due to catastrophic risk of bilateral hypoglossal/vagus nerve injury and baroreceptor failure."
    ],
    "pearl": "ABSITE Carotid Cranial Nerve Injuries: Most common nerve injured during CEA = Vagus/SLN or Marginal mandibular (varies by series), but classic BOARD buzzwords: Hypoglossal (CN XII) → tongue deviates IPSILATERAL; Glossopharyngeal (CN IX) → dysphagia/loss of gag; Recurrent laryngeal/Vagus (CN X) → hoarseness; Marginal mandibular (CN VII) → drooping lower lip!"
  },
  {
    "id": "q-va-04",
    "domain": "vascular",
    "subtopic": "AAA Screening & Repair Thresholds",
    "level": "Junior",
    "vitals": [
      {
        "label": "Patient: 67F, Ex-Smoker",
        "abnormal": false
      },
      {
        "label": "Infrarenal AAA: 5.2 cm",
        "abnormal": true
      },
      {
        "label": "Growth: 0.4 cm over 12 mos",
        "abnormal": false
      }
    ],
    "stem": "A 67-year-old woman with a 35-pack-year smoking history undergoes abdominal duplex ultrasound for follow-up of a known infrarenal abdominal aortic aneurysm. Today the maximal transverse diameter measures 5.2 cm (up from 4.8 cm 12 months ago). She is completely asymptomatic, walks 2 miles daily, and has favorable infrarenal neck anatomy.",
    "question": "What is the most appropriate management recommendation per SVS guidelines?",
    "choices": [
      "Emergent same-day open AAA repair",
      "Elective AAA repair (EVAR or open repair) because female threshold for elective repair is ≥5.0 cm",
      "Initiate oral doxycycline to shrink the aneurysm sac",
      "Continue duplex surveillance every 12 months because annual growth is <0.5 cm/6 months",
      "Continue duplex surveillance every 6 months until diameter reaches 5.5 cm"
    ],
    "correctIndex": 1,
    "bottomLine": "Elective AAA repair thresholds (SVS guidelines): ≥5.5 cm in MEN, ≥5.0 cm in WOMEN, rapid expansion (>0.5 cm in 6 months or >1.0 cm/year), saccular morphology, or ANY symptomatic/tender AAA.",
    "explanation": "Women have smaller baseline aortic diameters and experience a 3- to 4-fold higher rupture risk at any given AAA diameter compared with men. Therefore, Society for Vascular Surgery (SVS) guidelines recommend elective repair at ≥5.0 cm in women (versus ≥5.5 cm in men). Because she is healthy and asymptomatic at 5.2 cm, elective repair (EVAR or open depending on anatomy and life expectancy) is indicated now.",
    "distractors": [
      "A (Emergent repair): Reserved for ruptured or acutely symptomatic/tender AAAs.",
      "C (Doxycycline): Randomized trials (N-TA3CT) showed doxycycline does NOT slow AAA growth.",
      "D (Watch growth rate only): Diameter threshold (≥5.0 cm in women) is already crossed regardless of growth rate.",
      "E (Wait until 5.5 cm): 5.5 cm is the threshold for MEN, not women."
    ],
    "pearl": "USPSTF AAA Screening: One-time abdominal ultrasound for MEN aged 65–75 who have EVER smoked (≥100 cigarettes). Also know: Left renal vein crosses ANTERIOR to the aorta during open AAA repair (if divided to gain proximal control, divide close to IVC to preserve left gonadal & adrenal venous collaterals!)."
  },
  {
    "id": "q-va-05",
    "domain": "vascular",
    "subtopic": "Post-AAA Repair Ischemic Colitis",
    "level": "Senior",
    "vitals": [
      {
        "label": "POD 2 post-Open Ruptured AAA",
        "abnormal": false
      },
      {
        "label": "HR 114 bpm",
        "abnormal": true
      },
      {
        "label": "WBC 20.5 K/µL",
        "abnormal": true
      },
      {
        "label": "Lactate 3.8 mmol/L",
        "abnormal": true
      },
      {
        "label": "Bloody Diarrhea",
        "abnormal": true
      }
    ],
    "stem": "Two days after emergent open repair of a ruptured infrarenal AAA (requiring inferior mesenteric artery ligation and brief hypotension), a 74-year-old man develops crampy left lower quadrant pain, bloody diarrhea, leukocytosis to 20.5 K/µL, and rising serum lactate. His abdomen is mildly tender in the LLQ without frank rebound or rigidity.",
    "question": "What is the most appropriate immediate diagnostic test?",
    "choices": [
      "Immediate Hartmann colectomy without endoscopic confirmation",
      "Abdominal duplex ultrasound of the superior mesenteric vein",
      "Bedside flexible sigmoidoscopy (limited, minimal insufflation)",
      "Barium enema contrast study",
      "Full colonoscopy with complete bowel preparation to the cecum"
    ],
    "correctIndex": 2,
    "bottomLine": "Bloody diarrhea + leukocytosis/lactate on POD 1–3 after AAA repair = Ischemic Colitis (watershed sigmoid/rectosigmoid due to IMA ligation + poor collaterals/hypotension) → Diagnose with bedside FLEXIBLE SIGMOIDOSCOPY (mucosal ischemia = supportive; transmural/gangrenous = emergent OR resection!).",
    "explanation": "Ischemic colitis complicates up to 5–10% of ruptured AAA repairs (1–2% elective) due to IMA sacrifice combined with hypoperfusion and inadequate hypogastric/marginal artery of Drummond collaterals. The gold-standard diagnostic test is bedside flexible sigmoidoscopy with minimal air insufflation (since the sigmoid/rectosigmoid is involved in >90%). If ischemia is limited to the mucosa (pale/edematous/hemorrhagic without gangrene) and the patient is stable, manage conservatively (bowel rest, IV fluids, antibiotics, serial exams + repeat scope). If full-thickness necrosis/black mucosa, peritonitis, or worsening sepsis/acidosis is found, proceed immediately to OR for colectomy + end colostomy.",
    "distractors": [
      "A (Blind laparotomy): Without peritonitis or hemodynamic collapse, flexible sigmoidoscopy distinguishes mucosal ischemia (nonoperative) from transmural necrosis (operative).",
      "B (SMV duplex): This is arterial watershed ischemia of the left colon, not mesenteric venous thrombosis.",
      "D (Barium enema): Obsolete and dangerous if perforation occurs.",
      "E (Full colonoscopy with prep): Unnecessary, delays diagnosis, and risks perforation during aggressive insufflation."
    ],
    "pearl": "Prevention tip on ABSITE: During open AAA repair, reimplant the IMA into the aortic graft if IMA stump pressure <40 mmHg, poor retrograde back-bleeding, both internal iliac arteries are occluded, or a large meandering mesenteric artery (arc of Riolan) was sacrificed!"
  },
  {
    "id": "q-va-06",
    "domain": "vascular",
    "subtopic": "Chronic Limb-Threatening Ischemia & ABI",
    "level": "Junior",
    "vitals": [
      {
        "label": "Right ABI: 0.34",
        "abnormal": true
      },
      {
        "label": "Toe Pressure: 22 mmHg",
        "abnormal": true
      },
      {
        "label": "Non-healing 1st Toe Ulcer × 6 wks",
        "abnormal": true
      }
    ],
    "stem": "A 69-year-old diabetic smoker presents with a painful, non-healing dry ulcer over the tip of his right great toe for 6 weeks and nighttime forefoot pain relieved by dangling his leg over the edge of the bed. Right ankle-brachial index (ABI) is 0.34, toe pressure is 22 mmHg, and CTA runoff shows a long 18-cm occlusion of the superficial femoral artery with reconstitution of a patent above-knee popliteal artery and three-vessel tibial runoff. He has an adequate ipsilateral great saphenous vein (4.0 mm) and good functional status.",
    "question": "What is the most appropriate definitive management strategy?",
    "choices": [
      "Primary above-knee amputation",
      "Supervised walking exercise program and cilostazol alone for 6 months",
      "Prosthetic PTFE bypass preferred over autologous great saphenous vein for superior patency",
      "Revascularization (autologous single-segment great saphenous vein femoropopliteal bypass or endovascular revascularization per BEST-CLI, with GSV bypass favored when good-quality vein is available) plus aspirin, high-intensity statin, and smoking cessation",
      "Hyperbaric oxygen therapy without arterial revascularization"
    ],
    "correctIndex": 3,
    "bottomLine": "Chronic Limb-Threatening Ischemia (rest pain, tissue loss/ulcer/gangrene, ABI <0.4, toe pressure <30 mmHg): REQUIRES revascularization for limb salvage! Per BEST-CLI, autologous single-segment great saphenous vein (GSV) bypass provides superior amputation-free survival and fewer reinterventions than endovascular therapy in suitable surgical candidates.",
    "explanation": "Rest pain relieved by dependency and non-healing ischemic toe ulceration with ABI <0.4 and toe pressure <30 mmHg define Chronic Limb-Threatening Ischemia (CLTI — Rutherford 4–6 / Fontaine III–IV). Unlike intermittent claudication (which is treated FIRST with smoking cessation, statin, antiplatelet, and supervised exercise therapy), CLTI mandates timely arterial revascularization to heal tissue and prevent limb loss. The landmark BEST-CLI trial proved that in patients with adequate single-segment great saphenous vein, surgical bypass significantly reduced major adverse limb events (MALE) and reinterventions compared to endovascular therapy.",
    "distractors": [
      "A (Primary amputation): Reserved only for non-reconstructable vessels, non-ambulatory contracted limbs, or overwhelming life-threatening gangrene.",
      "B (Exercise + cilostazol alone): First-line treatment for INTERMITTENT CLAUDICATION, completely inadequate for CLTI with rest pain/tissue loss (cilostazol is also contraindicated in heart failure!).",
      "C (PTFE over GSV): Autologous GSV ALWAYS has superior long-term patency over prosthetic PTFE, especially below the knee.",
      "E (Hyperbaric oxygen alone): Cannot heal an ischemic ulcer without adequate arterial inflow (toe pressure <30 mmHg will not heal)."
    ],
    "pearl": "ABSITE Diabetic ABI Trap: In diabetics/ESRD with calcified non-compressible tibial arteries, ABI may be falsely elevated (>1.3–1.4)! ALWAYS check TOE-BRACHIAL INDEX (TBI <0.7 abnormal) or Toe Pressure (<30 mmHg = critical ischemia) because digital arteries are spared from medial calcinosis!"
  },
  {
    "id": "q-he-01",
    "domain": "hernia",
    "subtopic": "Inguinal Hernia Anatomy & Femoral Hernias",
    "level": "Junior",
    "vitals": [
      {
        "label": "Patient: 71F",
        "abnormal": false
      },
      {
        "label": "Mass: Below Inguinal Ligament, Medial to Femoral Vein",
        "abnormal": true
      }
    ],
    "stem": "A 71-year-old multiparous woman presents to the clinic with a firm, tender 3-cm bulge in her right groin located inferior to the inguinal ligament and lateral to the pubic tubercle. Ultrasound confirms a hernia sac protruding through the femoral canal, medial to the femoral vein.",
    "question": "Which statement accurately describes the anatomy and surgical management of this hernia?",
    "choices": [
      "Femoral hernias arise medial to the inferior epigastric vessels within Hesselbach triangle",
      "Indirect inguinal hernias are less common than femoral hernias in women",
      "Watchful waiting is recommended because she is minimally symptomatic",
      "A McVay (Cooper ligament) repair should never be used for femoral hernias",
      "Femoral hernias have the highest rate of incarceration/strangulation of all groin hernias and should be repaired promptly (NOT watched); borders are inguinal ligament anteriorly, Cooper ligament posteriorly, lacunar ligament medially, and femoral vein laterally"
    ],
    "correctIndex": 4,
    "bottomLine": "Femoral hernia (below inguinal ligament, medial to femoral vein): Highest strangulation risk (~20–40%) → ALWAYS repair promptly (never watchful waiting!). Still note: INDIRECT inguinal hernia remains the #1 most common groin hernia in BOTH men and women!",
    "explanation": "The femoral canal is a rigid, narrow ring bounded by the inguinal ligament (anteriorly), Cooper/pectineal ligament (posteriorly), lacunar ligament (medially), and femoral vein (laterally). Because of these unyielding borders, femoral hernias carry the highest risk of incarceration and strangulation — so watchful waiting is CONTRAINDICATED (unlike minimally symptomatic inguinal hernias in men). Laparoscopic TEP/TAPP (covering the entire myopectineal orifice including the femoral canal) or open preperitoneal/McVay repair (suturing transversalis/conjoint tendon to Cooper ligament) repairs it cleanly.",
    "distractors": [
      "A (Hesselbach triangle): Hesselbach triangle (rectus abdominis medially, inferior epigastric vessels laterally, inguinal ligament inferiorly) is the site of DIRECT inguinal hernias.",
      "B (Most common in women): Classic ABSITE trap! Indirect inguinal hernia is STILL the most common groin hernia in women (femoral hernias are simply MORE COMMON in women than in men).",
      "C (Watchful waiting): Safe ONLY for asymptomatic/minimally symptomatic INGUINAL hernias in MEN — NEVER in women or femoral hernias!",
      "D (McVay): McVay repair specifically closes the femoral canal by suturing the transversus abdominis aponeurosis to Cooper ligament (plus transition stitch to femoral sheath and relaxing incision)."
    ],
    "pearl": "Remember NAVEL from lateral to medial in the femoral triangle: Nerve, Artery, Vein, Empty space (femoral canal — hernia site!), Lymphatics (Cloquet node)."
  },
  {
    "id": "q-he-02",
    "domain": "hernia",
    "subtopic": "Laparoscopic Inguinal Hernia Triangles (Doom & Pain)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Procedure: Laparoscopic TAPP",
        "abnormal": false
      },
      {
        "label": "Anatomic Landmark: Iliopubic Tract",
        "abnormal": false
      }
    ],
    "stem": "During a laparoscopic transabdominal preperitoneal (TAPP) right inguinal hernia repair, the resident prepares to secure the polypropylene mesh with absorbable tacks after reducing the hernia sac and skeletonizing the cord structures.",
    "question": "Where must tacks NEVER be placed to avoid catastrophic vascular injury (\"Triangle of Doom\") and chronic debilitating neuropathic pain (\"Triangle of Pain\")?",
    "choices": [
      "Never place tacks BELOW the iliopubic tract — neither between the vas deferens and spermatic vessels (Triangle of Doom: external iliac vessels) nor lateral to the spermatic vessels below the iliopubic tract (Triangle of Pain: lateral femoral cutaneous, femoral, and genitofemoral nerves)",
      "Never place tacks superior to the iliopubic tract on the anterior abdominal wall",
      "The Triangle of Doom contains the obturator nerve and internal pudendal artery",
      "Place tacks directly over the external iliac vein to anchor the inferior mesh edge",
      "Never place tacks into Cooper ligament or medial to the inferior epigastric vessels"
    ],
    "correctIndex": 0,
    "bottomLine": "Laparoscopic TEP/TAPP Tack Safety Rule: ONLY tack ABOVE the iliopubic tract (and into Cooper ligament medially)! NEVER tack BELOW the iliopubic tract (Triangle of Doom = external iliac A/V; Triangle of Pain = LFCN, genitofemoral, femoral nerves).",
    "explanation": "Viewing the preperitoneal myopectineal orifice laparoscopically: (1) Triangle of Doom lies between the vas deferens (medially) and gonadal/spermatic vessels (laterally), with apex at the internal ring — it directly overlies the EXTERNAL ILIAC ARTERY AND VEIN. (2) Triangle of Pain lies lateral to the spermatic vessels and INFERIOR to the iliopubic tract — it houses the lateral femoral cutaneous nerve (LFCN — most commonly injured in lap repair!), femoral branch of the genitofemoral nerve, and femoral nerve. Safe fixation zones are Cooper ligament and the posterior rectus / abdominal wall strictly SUPERIOR to the iliopubic tract (avoiding the inferior epigastric vessels).",
    "distractors": [
      "B (Avoid above iliopubic tract): Above the iliopubic tract is the SAFE tacking zone!",
      "C (Obturator/pudendal): External iliac vessels occupy the Triangle of Doom.",
      "D (Over external iliac vein): Catastrophic hemorrhage.",
      "E (Avoid Cooper): Cooper ligament is a classic SAFE, strong bony anchor point (watch only for the corona mortis crossing it!)."
    ],
    "pearl": "Nerve Injury Contrast: OPEN Lichtenstein repair most commonly injures the ILIOINGUINAL nerve (numbness/pain medial thigh & scrotum/labia). LAPAROSCOPIC TEP/TAPP most commonly injures the LATERAL FEMORAL CUTANEOUS NERVE (burning pain anterolateral thigh — meralgia paresthetica) or genital branch of genitofemoral nerve!"
  },
  {
    "id": "q-he-03",
    "domain": "hernia",
    "subtopic": "Necrotizing Soft Tissue Infection (NSTI)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Temp 39.2°C",
        "abnormal": true
      },
      {
        "label": "HR 130 bpm",
        "abnormal": true
      },
      {
        "label": "BP 84/50 mmHg",
        "abnormal": true
      },
      {
        "label": "Na+ 128 mEq/L, WBC 26 K",
        "abnormal": true
      },
      {
        "label": "Hemorrhagic Bullae + Dishwater Fluid",
        "abnormal": true
      }
    ],
    "stem": "A 58-year-old man with poorly controlled diabetes presents with rapidly progressing, excruciating left perineal and scrotal pain out of proportion to faint overlying erythema that now shows dusky purple patches, hemorrhagic bullae, and palpable subcutaneous crepitus. Labs reveal WBC 26.0 K/µL, sodium 128 mEq/L, creatinine 2.4 mg/dL, and glucose 380 mg/dL.",
    "question": "What is the single most critical intervention to reduce mortality, and what empiric IV antibiotic regimen should be started immediately?",
    "choices": [
      "Obtain pelvic MRI to map fascial planes before consulting surgery; Cefazolin alone",
      "Emergent aggressive surgical debridement back to healthy bleeding tissue (with planned 24-hr re-look); Vancomycin + Piperacillin-Tazobactam (or Meropenem) + Clindamycin",
      "Perform bedside needle aspiration and hyperbaric oxygen therapy first; Ciprofloxacin + Metronidazole",
      "Start IV penicillin alone and schedule non-urgent debridement tomorrow morning",
      "Start IV vancomycin and observe 24 hours for clinical demarcation before operating"
    ],
    "correctIndex": 1,
    "bottomLine": "NSTI / Fournier gangrene: CLINICAL DIAGNOSIS — NEVER delay OR for imaging (MRI/CT)! Emergent radical surgical debridement + Vancomycin + Broad Gram-neg/anaerobic coverage (Pip-Tazo/Meropenem) + CLINDAMYCIN (inhibits bacterial ribosomal exotoxin synthesis)!",
    "explanation": "Necrotizing soft tissue infections (Type I polymicrobial like Fournier gangrene; Type II monomicrobial GAS/MRSA; Type III Vibrio/Aeromonas) spread rapidly along avascular fascial planes (\"finger test\" shows lack of resistance and murky \"dishwater\" fluid). Mortality doubles with every delay in surgical debridement — imaging NEVER delays the OR when clinical suspicion is high! Empiric triple therapy covers MRSA (vancomycin or linezolid), Gram-negatives/anaerobes (piperacillin-tazobactam or meropenem), AND suppresses superantigen/exotoxin production via protein-synthesis inhibition (clindamycin or linezolid). Always plan a mandatory 24-hour second-look debridement in the OR.",
    "distractors": [
      "A (Wait for MRI / Cefazolin): Delaying surgery for MRI is a classic fatal ABSITE trap, and cefazolin misses MRSA, anaerobes, and toxin suppression.",
      "C (Hyperbaric O2 first): Hyperbaric oxygen is strictly adjunctive (at best) and must NEVER delay surgical debridement.",
      "D (Next morning / PCN alone): Fournier gangrene is typically Type I polymicrobial and a surgical emergency.",
      "E (Wait for demarcation): Waiting for skin necrosis/demarcation is fatal because fascial necrosis extends far beyond visible skin changes."
    ],
    "pearl": "Why add CLINDAMYCIN (or Linezolid) in NSTI? It binds the 50S ribosomal subunit to shut down bacterial exotoxin/M-protein synthesis (even in stationary phase — overcoming the Eagle effect of beta-lactams)!"
  },
  {
    "id": "q-he-04",
    "domain": "hernia",
    "subtopic": "Strangulated Hernia & Inadvertent Reduction",
    "level": "Senior",
    "vitals": [
      {
        "label": "Temp 38.5°C",
        "abnormal": true
      },
      {
        "label": "HR 118 bpm",
        "abnormal": true
      },
      {
        "label": "WBC 18.2 K/µL",
        "abnormal": true
      },
      {
        "label": "Lactate 3.4 mmol/L",
        "abnormal": true
      }
    ],
    "stem": "A 65-year-old man arrives in the OR for an incarcerated, erythematous, exquisitely tender right inguinal hernia with suspected strangulation. Immediately after induction of general anesthesia and muscle relaxation, the hernia spontaneously reduces into the peritoneal cavity before the skin incision is made.",
    "question": "What is the most appropriate intraoperative next step?",
    "choices": [
      "Discharge home with elective hernia scheduling in 4 weeks",
      "Cancel the operation and observe the patient on the surgical floor overnight",
      "Perform diagnostic laparoscopy (or laparotomy) to directly inspect the entire small bowel and confirm viability before proceeding with hernia repair",
      "Perform a standard open Lichtenstein mesh repair without inspecting the peritoneal cavity",
      "Order a postoperative CT scan in the PACU to evaluate bowel viability"
    ],
    "correctIndex": 2,
    "bottomLine": "Spontaneous reduction of a suspected STRANGULATED hernia upon anesthesia induction: MUST inspect the bowel (diagnostic laparoscopy or laparotomy) to rule out necrotic bowel hidden inside the abdomen!",
    "explanation": "When a patient presents with clinical signs of strangulation (fever, tachycardia, leukocytosis, elevated lactate, overlying erythema/exquisite tenderness), spontaneous reduction after muscle relaxants does NOT mean the bowel is viable — a gangrenous loop may have slipped back into the peritoneal cavity, which would rapidly perforate and cause lethal fecal peritonitis. Diagnostic laparoscopy (or lower midline laparotomy / hernioscopy through the opened sac) is mandatory to inspect the bowel and resect any non-viable segment.",
    "distractors": [
      "A & B (Cancel/discharge): Risks missing ischemic/gangrenous bowel inside the peritoneal cavity.",
      "D (Open mesh repair without inspecting bowel): Leaves potential necrotic bowel unexamined AND places synthetic mesh in a potentially contaminated field.",
      "E (PACU CT): Unreliable compared to direct intraoperative visualization when the patient is already under anesthesia in the OR."
    ],
    "pearl": "Mesh in Contaminated Groin Hernia: If non-viable bowel requires resection (gross contamination / clean-contaminated-dirty), avoid permanent synthetic mesh in open repair — perform a tissue repair (Bassini, Shouldice, or McVay) or biologic/absorbable mesh!"
  },
  {
    "id": "q-he-05",
    "domain": "hernia",
    "subtopic": "Ventral Hernia & Component Separation (TAR)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Defect Width: 11 cm Midline",
        "abnormal": true
      },
      {
        "label": "BMI 31 kg/m²",
        "abnormal": false
      },
      {
        "label": "HbA1c 6.4%, Non-smoker",
        "abnormal": false
      }
    ],
    "stem": "A 54-year-old non-smoking man with well-controlled diabetes (HbA1c 6.4%) presents with a symptomatic 11-cm-wide midline incisional hernia following a prior trauma laparotomy. Preoperative planning confirms primary midline fascial closure cannot be achieved without excessive tension. The surgeon plans a Rives-Stoppa retrorectus repair with bilateral Transversus Abdominis Release (TAR).",
    "question": "Which anatomic layer is divided during a Transversus Abdominis Release (TAR) to enter the preperitoneal/retromuscular plane laterally, and what critical structures must be preserved just lateral to the incision?",
    "choices": [
      "Peritoneum directly over the psoas muscle; preserve the ureter only",
      "Anterior rectus sheath at the midline; preserve the urachus",
      "External oblique aponeurosis lateral to the linea semilunaris; preserve the superficial epigastric artery",
      "Posterior lamella of the internal oblique and transversus abdominis muscle medial to the linea semilunaris; preserve the thoracolumbar neurovascular bundles piercing the posterior rectus sheath laterally",
      "Rectus abdominis muscle belly transversely; preserve the inferior epigastric vessels"
    ],
    "correctIndex": 3,
    "bottomLine": "Posterior Component Separation / TAR: Incise the posterior rectus sheath ~0.5–1 cm MEDIAL to the neurovascular bundles (linea semilunaris) to divide the transversus abdominis muscle and develop a huge avascular retromuscular/preperitoneal space for sublay mesh without skin-flap morbidity!",
    "explanation": "In Rives-Stoppa + TAR (posterior component separation), the retrorectus space is developed up to the linea semilunaris, where segmental thoracolumbar neurovascular bundles enter the rectus abdominis muscle. Staying 0.5–1 cm MEDIAL to those neurovascular bundles (preserving rectus innervation!), the posterior lamella of the internal oblique and underlying transversus abdominis fibers are divided, opening the broad avascular space anterior to the transversalis fascia/peritoneum all the way to the psoas. Compared with anterior component separation (external oblique release), TAR avoids creating massive subcutaneous skin flaps and drastically reduces wound breakdown/infection.",
    "distractors": [
      "A, B, E: Anatomically incorrect planes for TAR.",
      "C (External oblique aponeurosis): That describes ANTERIOR component separation (Ramirez), which requires large subcutaneous flaps (preserving periumbilical perforators if endoscopic/perforator-sparing)."
    ],
    "pearl": "ABSITE Ventral Hernia Prehabilitation Must-Knows: Smoking cessation ≥4 weeks, HbA1c <7–7.5%, and BMI optimization (<35–40) dramatically slash surgical site occurrence and recurrence rates. Sublay/retromuscular mesh placement has the lowest recurrence and infection rate!"
  },
  {
    "id": "q-he-06",
    "domain": "hernia",
    "subtopic": "Spigelian & Obturator Hernias",
    "level": "Junior",
    "vitals": [
      {
        "label": "Patient: 82F, Thin/Frail",
        "abnormal": false
      },
      {
        "label": "Pain: Medial Thigh to Knee",
        "abnormal": true
      },
      {
        "label": "CT: SBO with Loop Between Pectineus & Obturator Externus",
        "abnormal": true
      }
    ],
    "stem": "An 82-year-old thin, multiparous woman with no prior abdominal surgeries presents with small bowel obstruction and sharp pain radiating down her right medial thigh to the knee that worsens with hip extension and internal rotation (Howship-Romberg sign). CT abdomen/pelvis shows an incarcerated loop of ileum herniating between the pectineus and obturator externus muscles.",
    "question": "What is the diagnosis, and where does a SPIGELIAN hernia occur by contrast?",
    "choices": [
      "Richter hernia; Spigelian hernia occurs at the femoral ring",
      "Sciatic hernia; Spigelian hernia occurs through the linea alba above the umbilicus",
      "Littre hernia; Spigelian hernia occurs through the sciatic foramen",
      "Obturator hernia; Spigelian hernia occurs through the superior lumbar triangle of Grynfeltt",
      "Obturator hernia; Spigelian hernia occurs along the semilunar line (lateral border of rectus abdominis) typically at or below the arcuate line"
    ],
    "correctIndex": 4,
    "bottomLine": "Elderly thin woman + SBO + medial thigh pain (Howship-Romberg sign) = Obturator hernia. Spigelian hernia = interparietal hernia along the linea semilunaris at the arcuate line (lateral edge of rectus, beneath intact external oblique aponeurosis).",
    "explanation": "Obturator hernias (\"little old lady hernia\") arise through the obturator canal (between pectineus and obturator externus), compressing the obturator nerve (Howship-Romberg sign: pain along anteromedial thigh to knee worsened by extension/abduction/internal rotation). Because incarceration/strangulation and Richter-type partial wall entrapment are common, urgent operative reduction and repair are required. By contrast, a Spigelian hernia protrudes through the transversus abdominis and internal oblique aponeuroses along the linea semilunaris (usually at the semicircular/arcuate line of Douglas), remaining hidden underneath an intact external oblique aponeurosis.",
    "distractors": [
      "A (Richter): Entrapment of ONLY the antimesenteric bowel wall (can strangulate WITHOUT causing complete bowel obstruction!).",
      "B (Linea alba): Epigastric hernia.",
      "C (Littre): Hernia containing a Meckel diverticulum (Amyand = appendix in inguinal hernia; Garengeot = appendix in femoral hernia!).",
      "D (Grynfeltt): Superior lumbar triangle (bounded by 12th rib, internal oblique, quadratus lumborum); Petit is inferior lumbar triangle."
    ],
    "pearl": "ABSITE Eponymous Hernia Speed-List: Amyand = Appendix in Inguinal | De Garengeot = Appendix in Femoral | Littre = Meckel diverticulum | Richter = Antimesenteric wall only (strangulates without SBO) | Pantaloon = Both direct + indirect!"
  },
  {
    "id": "q-pt-01",
    "domain": "peds_thoracic",
    "subtopic": "Hypertrophic Pyloric Stenosis Resuscitation",
    "level": "Junior",
    "vitals": [
      {
        "label": "Age: 5-week-old Boy",
        "abnormal": false
      },
      {
        "label": "Cl− 84 mEq/L",
        "abnormal": true
      },
      {
        "label": "K+ 2.9 mEq/L",
        "abnormal": true
      },
      {
        "label": "HCO3− 36 mEq/L, pH 7.52",
        "abnormal": true
      }
    ],
    "stem": "A 5-week-old full-term boy presents with 4 days of progressive, forceful, NON-bilious projectile vomiting immediately after feeds, remaining hungry afterward. Abdominal ultrasound reveals a pyloric muscle wall thickness of 4.8 mm and channel length of 19 mm. Venous blood gas and electrolytes show hypochloremic, hypokalemic metabolic alkalosis (Cl− 84, K+ 2.9, HCO3− 36).",
    "question": "What is the MOST important step before taking this infant to the operating room for Ramstedt pyloromyotomy?",
    "choices": [
      "IV fluid resuscitation with isotonic saline (normal saline boluses followed by D5 0.45%–0.9% NaCl with KCl once voiding) until metabolic alkalosis and electrolytes normalize (Cl− ≥100, HCO3− <30, normal K+)",
      "Start oral erythromycin to accelerate gastric emptying",
      "Place an NG tube on continuous suction and proceed straight to OR despite HCO3− 36",
      "Administer IV sodium bicarbonate to correct paradoxical aciduria",
      "Immediate emergent laparotomy within 1 hour to prevent gastric perforation"
    ],
    "correctIndex": 0,
    "bottomLine": "Pyloric stenosis is a MEDICAL urgency, NOT a surgical emergency! ALWAYS correct hypochloremic, hypokalemic metabolic alkalosis (normal saline + KCl once making urine) BEFORE pyloromyotomy to prevent life-threatening postoperative apnea!",
    "explanation": "Persistent vomiting of gastric HCl causes profound loss of Cl−, H+, and volume, triggering aldosterone-driven renal Na+ reabsorption in exchange for K+ and H+ (\"paradoxical aciduria\") and severe metabolic alkalosis. Operating before correcting alkalosis causes severe respiratory depression/apnea under anesthesia and post-extubation. Resuscitate with 0.9% NaCl boluses, then D5 0.45% or 0.9% NaCl + 20–40 mEq/L KCl (once urine output is confirmed) until Cl− ≥100 mEq/L, K+ normal, and HCO3− <28–30 mEq/L — THEN perform laparoscopic Ramstedt pyloromyotomy.",
    "distractors": [
      "B (Erythromycin): Early neonatal macrolide (erythromycin) exposure actually CAUSES pyloric stenosis!",
      "C & E (Immediate OR): Operating on an unresuscitated alkalotic infant is the #1 ABSITE wrong answer for pyloric stenosis!",
      "D (Sodium bicarbonate): Worsens alkalosis catastrophically."
    ],
    "pearl": "Pyloric Stenosis Ultrasound Criteria (\"3-15\" or \"π\" rule): Muscle thickness ≥3–4 mm AND Pyloric channel length ≥15–17 mm. Classic exam: \"Olive\" mass in RUQ + non-bilious vomiting + hungry baby!"
  },
  {
    "id": "q-pt-02",
    "domain": "peds_thoracic",
    "subtopic": "Malrotation with Midgut Volvulus",
    "level": "Junior",
    "vitals": [
      {
        "label": "Age: 9-day-old Neonate",
        "abnormal": false
      },
      {
        "label": "HR 174 bpm",
        "abnormal": true
      },
      {
        "label": "Bilious Emesis",
        "abnormal": true
      },
      {
        "label": "UGI: Corkscrew Duodenum",
        "abnormal": true
      }
    ],
    "stem": "A 9-day-old full-term neonate develops sudden-onset dark-green bilious vomiting and irritability. Plain abdominal radiograph shows a paucity of distal bowel gas. An emergent upper GI contrast series demonstrates the duodenojejunal junction lying to the right of the vertebral spine with a classic \"corkscrew\" tapering of the distal duodenum.",
    "question": "What is the immediate surgical management, and which direction is the volvulus detorsed?",
    "choices": [
      "Emergent Ladd procedure: detorse CLOCKWISE and fix the cecum in the right lower quadrant",
      "Emergent Ladd procedure: detorse COUNTERCLOCKWISE (\"turn back the hands of time\"), divide Ladd bands, broaden the mesenteric root, place small bowel on the RIGHT and colon on the LEFT, and perform appendectomy",
      "NG decompression and IV antibiotics for 48 hours before elective repair",
      "Air-contrast enema reduction followed by 24-hour observation",
      "Gastroduodenostomy (diamond-shaped Kimura anastomosis)"
    ],
    "correctIndex": 1,
    "bottomLine": "Bilious emesis in a neonate = Malrotation with Midgut Volvulus until proven otherwise! Gold-standard test (if stable): Upper GI series. Emergent OR: Ladd procedure — detorse COUNTERCLOCKWISE, divide Ladd bands, widen mesentery, small bowel RIGHT / colon LEFT, appendectomy.",
    "explanation": "Malrotation with midgut volvulus is a TRUE surgical emergency (unlike pyloric stenosis!) because twisting around the narrow superior mesenteric artery pedicle can infarct the entire midgut within hours. Perform an emergent Ladd procedure: (1) Eviscerate and detorse COUNTERCLOCKWISE (\"turn back the hands of time\"), (2) Divide peritoneal Ladd bands crossing the duodenum, (3) Broaden the base of the mesentery, (4) Place the duodenum/small bowel in the RIGHT abdomen and cecum/colon in the LEFT abdomen (do NOT pexy the cecum), and (5) Perform an incidental appendectomy (so future left-sided appendicitis isn’t misdiagnosed!).",
    "distractors": [
      "A (Clockwise / cecopexy): Midgut volvulus twists clockwise, so you detorse COUNTERCLOCKWISE; cecopexy is not performed.",
      "C (Observe 48 hrs): Guarantees pan-midgut necrosis and death.",
      "D (Air enema): Treatment for ileocolic INTUSSUSCEPTION (typically 6–24 months old, currant-jelly stool, target sign on US), NOT volvulus.",
      "E (Kimura diamond duodenoduodenostomy): Repair for DUODENAL ATRESIA (\"double-bubble\" sign on X-ray, associated with Trisomy 21!)."
    ],
    "pearl": "Remember: Midgut Volvulus detorsion = COUNTERCLOCKWISE (\"Turn back the clock to save the bowel!\"). Appendectomy is performed during Ladd because the cecum ends up in the LUQ!"
  },
  {
    "id": "q-pt-03",
    "domain": "peds_thoracic",
    "subtopic": "Congenital Diaphragmatic Hernia (CDH)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Newborn, Scaphoid Abdomen",
        "abnormal": true
      },
      {
        "label": "Left Bowel Loops in Chest",
        "abnormal": true
      },
      {
        "label": "SpO2 86% Pre-ductal",
        "abnormal": true
      }
    ],
    "stem": "A full-term newborn develops immediate severe respiratory distress in the delivery room with a scaphoid abdomen, decreased left-sided breath sounds, and heart sounds shifted to the right. Chest radiograph reveals air-filled bowel loops herniating into the left hemithorax (Bochdalek hernia).",
    "question": "What is the most critical FIRST step in delivery-room stabilization and the appropriate timing of surgical repair?",
    "choices": [
      "Immediate emergent laparotomy within 2 hours of birth to re-expand the hypoplastic lung",
      "Vigorous bag-valve-mask ventilation at 100% FiO2 followed by emergent bedside chest tube placement",
      "Immediate endotracheal intubation (AVOID bag-mask ventilation!), NG tube decompression, gentle lung-protective ventilation / pulmonary hypertension stabilization, and DELAYED surgical repair once physiology stabilizes",
      "Place a left chest tube to decompress air-filled structures in the left hemithorax",
      "High-pressure ventilation (PIP >35 cmH2O) to force the contralateral lung open"
    ],
    "correctIndex": 2,
    "bottomLine": "Congenital Diaphragmatic Hernia (85% Left Posterolateral Bochdalek): NEVER bag-mask ventilate (inflates bowel in chest → worsens mediastinal shift!) → Immediate intubation + NG decompression + gentle ventilation (± iNO/ECMO) + DELAYED repair AFTER cardiopulmonary stabilization!",
    "explanation": "Mortality in CDH is driven by pulmonary hypoplasia and severe persistent pulmonary hypertension of the newborn (PPHN), NOT by the anatomic defect itself. Immediately intubate (never bag-mask!) and drop a Replogle/NG tube to prevent gastric/bowel distension in the thorax. Use gentle, low-barotrauma ventilation accepting permissive hypercapnia (pH >7.25) and pre-ductal SpO2 >85%, treating PPHN (and using ECMO if refractory). Surgical repair via subcostal laparotomy (or thoracoscopy in stable mild cases) is DELAYED until pulmonary hypertension and oxygenation stabilize (typically 24–72+ hours).",
    "distractors": [
      "A (Emergent surgery within 2 hrs): Immediate operation worsens pulmonary vascular resistance and increases mortality.",
      "B & D (Bag-mask / Chest tube): Bag-masking distends intrathoracic bowel and causes cardiovascular collapse; placing a chest tube risks perforating herniated bowel!",
      "E (High PIP >35): Causes lethal contralateral pneumothorax in hypoplastic lungs."
    ],
    "pearl": "CDH Hernia Types: Bochdalek = Back & Left (posterolateral, 85–90%, presents in newborn with severe distress). Morgagni = Anterior/Medial (retrosternal, rare, often asymptomatic until later childhood/adulthood)."
  },
  {
    "id": "q-pt-04",
    "domain": "peds_thoracic",
    "subtopic": "Necrotizing Enterocolitis (NEC)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Premature 28 wks, 1.1 kg",
        "abnormal": true
      },
      {
        "label": "Abdominal Wall Erythema",
        "abnormal": true
      },
      {
        "label": "X-Ray: Pneumoperitoneum",
        "abnormal": true
      }
    ],
    "stem": "A 12-day-old premature infant born at 28 weeks gestation (weight 1,100 g) develops feeding intolerance, bloody stools, lethargy, thrombocytopenia (platelets 42 K/µL), and metabolic acidosis. Initial abdominal X-ray showed pneumatosis intestinalis and portal venous gas; despite NPO, NG decompression, and IV broad-spectrum antibiotics, a repeat left lateral decubitus radiograph 6 hours later demonstrates free intraperitoneal air (pneumoperitoneum).",
    "question": "What is the absolute indication for surgical intervention now present, and what are the appropriate operative options?",
    "choices": [
      "Perform immediate total proctocolectomy",
      "Start enteral breast milk feeds to promote mucosal healing",
      "Pneumatosis intestinalis alone always mandates immediate laparotomy",
      "Pneumoperitoneum is the ONLY absolute indication for surgery in NEC; perform exploratory laparotomy (resection of necrotic bowel with ostomy/primary anastomosis) OR bedside peritoneal drain in critically unstable extremely low-birth-weight infants",
      "Continue medical management for another 48 hours unless portal venous gas persists"
    ],
    "correctIndex": 3,
    "bottomLine": "NEC (premature infant + bloody stools + pneumatosis intestinalis): Medical management (NPO, NG, broad-spectrum IV abx, resuscitation) first; PNEUMOPERITONEUM is the ONLY absolute indication for surgery (clinical deterioration despite max medical therapy is a relative indication).",
    "explanation": "NEC most commonly affects the terminal ileum and proximal colon of premature infants. Bell Stage II (pneumatosis intestinalis, portal venous gas) is treated medically with NPO, gastric decompression, resuscitation, and broad-spectrum IV antibiotics (e.g., ampicillin + gentamicin + metronidazole). Bell Stage IIIB — PNEUMOPERITONEUM — is the ONLY absolute surgical indication (clinical worsening, fixed dilated loop, or abdominal wall erythema are relative indications). Surgical options are exploratory laparotomy (resecting frankly necrotic bowel while conserving length to prevent short gut!) or bedside percutaneous peritoneal drainage in unstable VLBW (<1000–1500 g) infants (NEST trial showed laparotomy slightly favored over primary drain for survival without neurodevelopmental impairment when pneumoperitoneum is present).",
    "distractors": [
      "A (Total proctocolectomy): Unnecessary; preserve every centimeter of viable bowel!",
      "B (Feed now): Enteral feeds are strictly held (7–14 days) during acute NEC.",
      "C (Pneumatosis alone): Most infants with pneumatosis intestinalis resolve with medical therapy alone.",
      "E (Continue medical): Free air indicates bowel perforation and demands surgical intervention."
    ],
    "pearl": "Remember NEC radiograph position: Left Lateral Decubitus (right side UP) or cross-table lateral film detects free air rising over the liver edge!"
  },
  {
    "id": "q-pt-05",
    "domain": "peds_thoracic",
    "subtopic": "Early-Stage NSCLC Evaluation & Preop PFTs",
    "level": "Senior",
    "vitals": [
      {
        "label": "Lesion: 2.6 cm RUL Spiculated (PET Avid)",
        "abnormal": true
      },
      {
        "label": "FEV1: 72% Pred, DLCO: 68% Pred",
        "abnormal": false
      },
      {
        "label": "Mediastinal Nodes: Negative on PET/EBUS",
        "abnormal": false
      }
    ],
    "stem": "A 64-year-old former smoker has an incidentally discovered 2.6-cm spiculated, FDG-avid solid nodule in the right upper lobe confirmed as adenocarcinoma by CT-guided biopsy (cT1cN0M0). Brain MRI and PET-CT show no distant metastases or hilar/mediastinal adenopathy. Preoperative pulmonary function testing demonstrates FEV1 72% predicted and DLCO 68% predicted.",
    "question": "What is the gold-standard curative surgical operation, and what minimum predicted postoperative (ppo) FEV1 and DLCO thresholds allow safe anatomic resection without cardiopulmonary exercise testing (VO2max)?",
    "choices": [
      "Definitive stereotactic body radiation therapy (SBRT) is superior to lobectomy in healthy surgical candidates",
      "Neoadjuvant chemoradiation followed by wedge resection",
      "Right pneumonectomy; ppoFEV1 >80% required for any lung surgery",
      "Simple non-anatomic wedge resection without lymph node sampling; ppoFEV1 >20%",
      "Anatomic right upper lobectomy with systematic mediastinal lymph node dissection/sampling; ppoFEV1 and ppoDLCO >60% predicted are low-risk (if 30–60%, perform stair climb/shuttle walk; if <30%, perform formal CPET VO2max where <10 mL/kg/min precludes major resection)"
    ],
    "correctIndex": 4,
    "bottomLine": "Medically operable Stage I NSCLC (>2 cm solid): Anatomic LOBECTOMY + mediastinal lymph node dissection/sampling (note: sublobar/segmentectomy is now an option for peripheral ≤2 cm N0 tumors per CALGB 140503/JCOG0802!). Pre-op lung risk: ppoFEV1 & ppoDLCO >60% = clear; <30% = formal CPET (VO2max <10 mL/kg/min = prohibitively high risk!).",
    "explanation": "For medically operable cT1c (2.1–3.0 cm) N0M0 non-small cell lung cancer, anatomic lobectomy (VATS/robotic or open) with systematic mediastinal lymph node evaluation remains the curative gold standard (while recent CALGB 140503 showed sublobar resection is non-inferior specifically for peripheral ≤2 cm node-negative tumors). Preoperative physiologic assessment calculates predicted postoperative (ppo) FEV1 and DLCO based on the 19-segment rule (RUL = 3 segments, so ppo = preop × 16/19 ≈ 84% of baseline → ppoFEV1 ~61%, ppoDLCO ~57%). If both ppoFEV1 and ppoDLCO >60%, proceed to OR; if either is 30–60%, perform low-tech exercise test (stair climb >22 m); if <30% or failed stair climb, perform CPET (VO2max >20 low risk, 10–20 moderate, <10 prohibitive).",
    "distractors": [
      "A (SBRT): Reserved for medically INOPERABLE Stage I NSCLC patients.",
      "B (Neoadjuvant CRT): Indicated for Stage IIIA (N2) or Pancoast superior sulcus tumors, not Stage IA3.",
      "C (Pneumonectomy): Unnecessary loss of functional lung parenchyma.",
      "D (Wedge without nodes): Inadequate oncologic staging and higher local recurrence for a 2.6-cm solid tumor."
    ],
    "pearl": "Thoracic Surgery 19-Segment Count: Right lung = 10 segments (RUL 3, RML 2, RLL 5); Left lung = 9 segments (LUL 5 [3 upper div + 2 lingula], LLL 4). And remember N2 (ipsilateral mediastinal) vs N3 (contralateral mediastinal/supraclavicular → generally UNRESECTABLE!)."
  },
  {
    "id": "q-pt-06",
    "domain": "peds_thoracic",
    "subtopic": "Parapneumonic Empyema & Light Criteria",
    "level": "Junior",
    "vitals": [
      {
        "label": "Temp 38.7°C",
        "abnormal": true
      },
      {
        "label": "Pleural pH: 7.08",
        "abnormal": true
      },
      {
        "label": "Pleural Glucose: 32 mg/dL",
        "abnormal": true
      },
      {
        "label": "Pleural LDH: 1,450 U/L",
        "abnormal": true
      },
      {
        "label": "CT: Multiloculated + Thickened Pleura",
        "abnormal": true
      }
    ],
    "stem": "A 50-year-old man with community-acquired pneumonia has persistent fever and dyspnea despite 5 days of IV antibiotics. Thoracentesis yields turbid fluid with pH 7.08, glucose 32 mg/dL, LDH 1,450 U/L, and Gram-positive cocci. Chest CT shows a large multiloculated right pleural effusion with visceral pleural thickening (\"split pleura\" sign) trapping the right lower lobe. Small-bore pigtail drainage + intrapleural tPA/DNase fails to expand the lung.",
    "question": "What is the most appropriate next management step?",
    "choices": [
      "Video-assisted thoracoscopic surgery (VATS) for evacuation of loculations and complete pleural decortication",
      "Repeat simple needle thoracentesis every 48 hours",
      "Switch to oral azithromycin and observe as an outpatient",
      "Perform right lower lobectomy",
      "Instill talc slurry for chemical pleurodesis"
    ],
    "correctIndex": 0,
    "bottomLine": "Complicated parapneumonic effusion / empyema (pH <7.20, glucose <40–60, LDH >1000, frank pus, or + Gram stain/culture): Requires drainage! Multiloculated fibrinopurulent/organizing empyema failing chest tube/fibrinolytics → VATS (or open) decortication to strip the visceral peel and re-expand the lung.",
    "explanation": "Pleural fluid pH <7.20, glucose <40 mg/dL, LDH >1000 U/L, and positive Gram stain define a complicated parapneumonic effusion/empyema requiring evacuation beyond antibiotics alone. Empyema progresses through 3 stages: Stage I (Exudative — free-flowing, responds to tube thoracostomy), Stage II (Fibrinopurulent — loculations, responds to tube + tPA/DNase or early VATS), and Stage III (Organizing — dense fibrous visceral peel trapping lung, requiring surgical decortication via VATS or thoracotomy).",
    "distractors": [
      "B & C (Repeat taps / oral abx): Cannot clear multiloculated pus or liberate a trapped lung.",
      "D (Lobectomy): The underlying lung parenchyma is normal — stripping the fibrous peel (decortication) restores full lung expansion.",
      "E (Talc pleurodesis): Used for recurrent MALIGNANT pleural effusions when the lung fully expands — strictly contraindicated in active empyema/trapped lung!"
    ],
    "pearl": "Empyema Drainage Cutoffs (Memorize!): Pleural pH <7.20, Glucose <40–60 mg/dL, LDH >1,000 U/L, frank pus, or positive Gram stain/culture → MUST DRAIN!"
  },
  {
    "id": "q-pe-01",
    "domain": "periop",
    "subtopic": "Refeeding Syndrome",
    "level": "Junior",
    "vitals": [
      {
        "label": "PO4 1.1 mg/dL",
        "abnormal": true
      },
      {
        "label": "K+ 2.7 mEq/L",
        "abnormal": true
      },
      {
        "label": "Mg2+ 1.1 mg/dL",
        "abnormal": true
      },
      {
        "label": "HR 118, PVCs on Telemetry",
        "abnormal": true
      }
    ],
    "stem": "A chronically malnourished 61-year-old man with obstructing esophageal cancer (18% weight loss over 3 months) is started on aggressive full-goal total parenteral nutrition (35 kcal/kg/day) on hospital day 1. Thirty-six hours later, he develops generalized muscle weakness, respiratory distress requiring re-intubation, and frequent premature ventricular contractions on telemetry.",
    "question": "What is the pathophysiologic mechanism driving his acute electrolyte derangements and the HALLMARK deficiency of this syndrome?",
    "choices": [
      "Acute insulin deficiency causing diabetic ketoacidosis; HYPERKALEMIA is the hallmark",
      "Carbohydrate-induced insulin surge drives massive intracellular shift of electrolytes for ATP synthesis; HYPOPHOSPHATEMIA is the hallmark deficiency (with hypokalemia, hypomagnesemia, and thiamine depletion)",
      "Excess lipid emulsion causing fat overload syndrome; HYPERCALCEMIA is the hallmark",
      "Hyperaldosteronism causing renal potassium wasting; HYPERPHOSPHATEMIA is the hallmark deficiency",
      "SIADH triggered by TPN dextrose; isolated hyponatremia is the hallmark"
    ],
    "correctIndex": 1,
    "bottomLine": "Refeeding Syndrome: Starved patient abruptly given high-calorie carbs → massive INSULIN surge → intracellular uptake of PO4, K+, Mg2+ → severe HYPOPHOSPHATEMIA (hallmark!), arrhythmias, diaphragmatic weakness/respiratory failure, and Wernicke encephalopathy (give THIAMINE first!).",
    "explanation": "During starvation, the body shifts to fat/ketone oxidation and depletes total-body intracellular phosphate, potassium, magnesium, and thiamine (even when baseline serum levels look normal!). Rapid reintroduction of dextrose/carbohydrates triggers an insulin surge that drives PO4, K+, and Mg2+ into cells for glycolysis and ATP generation, plunging serum levels — especially PHOSPHATE (causing ATP depletion, decreased 2,3-DPG, hemolysis, rhabdomyolysis, heart failure, and inability to wean from the ventilator). Prevention: Check & replete electrolytes + give IV THIAMINE BEFORE starting feeds, start LOW & SLOW (10–15 kcal/kg/day or ~25% of goal), and advance gradually over 4–7 days.",
    "distractors": [
      "A, C, D, E: Do not describe the insulin-driven intracellular shift and hypophosphatemia hallmark of refeeding syndrome."
    ],
    "pearl": "ABSITE Nutrition Rapid Numbers: Respiratory Quotient (RQ) = CO2 produced / O2 consumed → Pure Fat = 0.7 | Protein = 0.8 | Pure Carb = 1.0 | Overfeeding / Lipogenesis >1.0 (causes excess CO2 production → failure to wean off ventilator!)."
  },
  {
    "id": "q-pe-02",
    "domain": "periop",
    "subtopic": "Surgical Site Infection Prophylaxis & Wound Classification",
    "level": "Junior",
    "vitals": [
      {
        "label": "Case: Elective Open Sigmoid Colectomy",
        "abnormal": false
      },
      {
        "label": "Duration: 4.5 Hours",
        "abnormal": false
      },
      {
        "label": "EBL: 1,600 mL",
        "abnormal": true
      }
    ],
    "stem": "A 62-year-old man undergoes an elective open sigmoid colectomy for non-obstructing colon cancer. Mechanical bowel prep with oral neomycin/metronidazole was completed preoperatively, and IV cefazolin + metronidazole was administered 30 minutes prior to skin incision. The operation lasts 4.5 hours with an estimated blood loss of 1,600 mL.",
    "question": "Which statement accurately describes the CDC wound classification and proper intraoperative/postoperative antibiotic management?",
    "choices": [
      "Class III (Contaminated); continue IV antibiotics for 7 days postoperatively to prevent SSI",
      "Class IV (Dirty-Infected); leave the skin open in all elective colectomies",
      "Class II (Clean-Contaminated); redose IV cefazolin intraoperatively (both for duration >4 hours AND blood loss >1,500 mL) and discontinue prophylactic antibiotics within 24 hours (or at skin closure)",
      "Class II (Clean-Contaminated); administer prophylactic antibiotics 3 hours prior to skin incision and continue until drains are removed",
      "Class I (Clean); no intraoperative redosing is ever needed"
    ],
    "correctIndex": 2,
    "bottomLine": "Elective controlled entry into GI tract without gross spillage = Class II Clean-Contaminated. Prophylactic IV abx given within 60 min of incision (120 min for vancomycin/fluoroquinolones), REDOSE every 2 half-lives (cefazolin q4h) OR if EBL >1,500 mL, and STOP within ≤24 hrs (even if drains remain!).",
    "explanation": "CDC Surgical Wound Classes: Class I Clean (no GI/GU/resp entry, ~1–2% SSI, e.g., inguinal hernia); Class II Clean-Contaminated (controlled entry into GI/GU/resp tract without unusual contamination, ~3–7%, e.g., elective colectomy/cholecystectomy); Class III Contaminated (major break in sterile technique, gross GI spillage, acute non-purulent inflammation, penetrating trauma <4h, ~10–15%); Class IV Dirty/Infected (frank pus, perforated viscus, old traumatic wound with devitalized tissue, >25%). Cefazolin has a ~2-hour half-life, so it MUST be redosed at 4 hours AND whenever blood loss exceeds 1,500 mL. Continuing prophylactic antibiotics beyond 24 hours (or for indwelling surgical drains) does NOT reduce SSI and increases C. difficile and resistance.",
    "distractors": [
      "A (Class III / 7 days): Elective controlled colectomy without spillage is Class II; prolonged prophylaxis increases C. diff.",
      "B (Class IV): Reserved for perforated viscus/frank pus.",
      "D (3 hours prior / until drains out): Must be given within 60 min prior to incision (tissue peak at incision), and drains are NOT an indication to continue prophylactic antibiotics.",
      "E (Class I / no redose): Entering the colon is Class II, and cefazolin must be redosed at 4 hours and for EBL >1.5 L."
    ],
    "pearl": "ABSITE SSI Prevention Bundle: Chlorhexidine-alcohol skin prep (superior to povidone-iodine), clippers NOT razors, normothermia (≥36°C), glycemic control (<180 mg/dL), IV abx within 60 min of incision + redose q4h (cefazolin) or EBL >1.5 L, and stop ≤24h!"
  },
  {
    "id": "q-pe-03",
    "domain": "periop",
    "subtopic": "Emergent Hyperkalemia Management",
    "level": "Junior",
    "vitals": [
      {
        "label": "K+ 7.2 mEq/L",
        "abnormal": true
      },
      {
        "label": "ECG: Widened QRS & Peaked T Waves",
        "abnormal": true
      },
      {
        "label": "BP 116/72 mmHg",
        "abnormal": false
      }
    ],
    "stem": "A 67-year-old man with acute kidney injury following rhabdomyolysis from crush trauma has a stat serum potassium of 7.2 mEq/L. Twelve-lead ECG demonstrates tall peaked T waves, flattened P waves, and QRS widening to 148 ms.",
    "question": "What is the SINGLE most important FIRST medication to administer, and what is its mechanism?",
    "choices": [
      "IV Regular insulin (10 units) + D50W; stabilizes the cardiac membrane immediately",
      "IV Furosemide 80 mg; immediately narrows the QRS complex",
      "Albuterol nebulizer; permanently excretes potassium via the lungs",
      "IV Calcium gluconate (1–2 g); stabilizes the cardiac myocyte membrane threshold potential within 1–3 minutes WITHOUT lowering serum potassium",
      "Oral sodium zirconium cyclosilicate (Lokelma); lowers serum potassium within 2 minutes"
    ],
    "correctIndex": 3,
    "bottomLine": "Severe hyperkalemia with ECG changes (peaked T, PR prolongation, widened QRS, sine wave): FIRST give IV Calcium Gluconate (membrane stabilization in 1–3 min, does NOT change serum K+), THEN shift K+ intracellularly (Insulin + D50, albuterol, NaHCO3 if acidotic), THEN eliminate K+ (loop diuretics, binders, hemodialysis).",
    "explanation": "Widened QRS in hyperkalemia is an imminent precursor to sine-wave pattern and ventricular fibrillation/asystole. IV calcium gluconate (or calcium chloride via central line) directly antagonizes hyperkalemia-induced membrane excitability by raising the cardiac action potential threshold potential within 1–3 minutes (lasting 30–60 min). It does NOT change serum K+ concentration, so it must be immediately followed by shifting agents (IV regular insulin + dextrose, nebulized albuterol) and definitive potassium removal (loop diuretics if making urine, potassium binders, or emergent hemodialysis).",
    "distractors": [
      "A (Insulin + D50): Shifts K+ intracellularly via Na+/K+-ATPase over 15–30 min, but does NOT immediately stabilize the myocardium — always give IV calcium FIRST when ECG changes exist!",
      "B (Furosemide): Takes 30–60+ min and is ineffective in oliguric AKI.",
      "C (Albuterol): Shifts K+ transiently into cells (does not excrete K+ via lungs).",
      "E (Oral binder): Takes hours to remove K+ via the GI tract."
    ],
    "pearl": "Hyperkalemia ECG Progression on ABSITE: Peaked T waves → Prolonged PR / Flattened P → Widened QRS → Sine Wave → Ventricular Fibrillation / Asystole. Remember: IV Calcium FIRST!"
  },
  {
    "id": "q-pe-04",
    "domain": "periop",
    "subtopic": "Wound Healing Physiology & Dehiscence",
    "level": "Junior",
    "vitals": [
      {
        "label": "POD 6 post-Laparotomy",
        "abnormal": false
      },
      {
        "label": "Finding: Copious Salmon-Colored Fluid",
        "abnormal": true
      }
    ],
    "stem": "On postoperative day 6 following an emergency laparotomy for perforated diverticulitis, a 68-year-old obese smoker with chronic steroid use coughs vigorously and notes a sudden gush of serosanguinous (\"salmon-colored\") fluid saturating his abdominal dressing. Bedside inspection with sterile gloves reveals an intact skin staple line with a 5-cm palpable fascial defect beneath.",
    "question": "What is the diagnosis, what is the peak tensile strength achieved by a healed surgical wound, and which collagen type predominates during the final remodeling phase?",
    "choices": [
      "Enterocutaneous fistula; maximum tensile strength reaches 95%; Type I collagen predominates",
      "Superficial seroma (observe with binder); maximum tensile strength reaches 100%; Type III collagen predominates",
      "Acute fascial dehiscence (pack with wet-to-dry gauze); maximum tensile strength reaches 50%; Type IV collagen predominates",
      "Necrotizing fasciitis; maximum tensile strength reaches 80%; Type II collagen predominates",
      "Acute fascial dehiscence (requires return to OR for fascial re-closure); maximum healed tensile strength reaches ~80% of unwounded tissue; Type I collagen predominates (4:1 ratio with Type III)"
    ],
    "correctIndex": 4,
    "bottomLine": "Copious \"salmon-colored\" serosanguinous drainage on POD 5–8 = PATHOGNOMONIC for Acute Fascial Dehiscence! Wound remodeling replaces early Type III collagen with mature Type I collagen (4:1 ratio), reaching a maximum ~80% of original tensile strength (NEVER 100%!).",
    "explanation": "Acute fascial dehiscence most commonly occurs between POD 5 and 8 (during transition from inflammatory to proliferative phase before substantial collagen cross-linking) and is heralded by sudden salmon-colored peritoneal fluid leaking through the incision. Urgent return to the OR for fascial washout and mass closure (or retention sutures / temporary closure if severely edematous) prevents evisceration. Wound healing phases: (1) Hemostasis/Inflammation (days 0–4; neutrophils peak 24–48h, MACROPHAGES peak 48–96h and are the SINGLE MOST ESSENTIAL cell!), (2) Proliferation (days 4–21; fibroblasts lay down Type III collagen, angiogenesis, myofibroblast contraction), and (3) Remodeling (week 3 to 1+ year; Type III replaced by Type I collagen to 4:1 ratio, maximal strength ~80%).",
    "distractors": [
      "A (ECF): Enteric fluid is bilious/feculent, not clear salmon-colored peritoneal fluid.",
      "B (100% / Type III): Wounds NEVER regain 100% tensile strength (max ~80%), and mature remodeled scars are predominantly Type I collagen (Type III is early granulation/proliferative phase).",
      "C (Pack / 50% / Type IV): Type IV collagen is basement membrane; acute dehiscence in an operable patient warrants operative re-closure to prevent evisceration.",
      "D (Type II): Type II collagen is found in hyaline cartilage."
    ],
    "pearl": "ABSITE Wound Healing Gold: Most essential cell = MACROPHAGE | Steroid-impaired healing antidote = VITAMIN A (25,000 IU/day restores macrophage/inflammatory phase!) | Vitamin C deficiency = impaired proline/lysine hydroxylation | Zinc deficiency = impaired epithelialization/fibroblast proliferation."
  },
  {
    "id": "q-pe-05",
    "domain": "periop",
    "subtopic": "Postoperative Hyponatremia (SIADH vs CSW)",
    "level": "Senior",
    "vitals": [
      {
        "label": "Na+ 121 mEq/L",
        "abnormal": true
      },
      {
        "label": "Serum Osm: 256 mOsm/kg",
        "abnormal": true
      },
      {
        "label": "Urine Osm: 520 mOsm/kg",
        "abnormal": true
      },
      {
        "label": "Urine Na+: 68 mEq/L",
        "abnormal": true
      },
      {
        "label": "Volume Status: Euvolemic",
        "abnormal": false
      }
    ],
    "stem": "Two days after a thoracoscopic lobectomy, a 66-year-old man is mildly lethargic without seizures. Labs reveal serum sodium 121 mEq/L, low serum osmolality (256 mOsm/kg), inappropriately concentrated urine (urine osmolality 520 mOsm/kg), and elevated urine sodium (68 mEq/L). He is clinically euvolemic with normal BUN/creatinine, normal cortisol, and normal TSH.",
    "question": "What is the diagnosis, initial management, and maximum safe sodium correction rate over 24 hours to prevent osmotic demyelination syndrome (ODS)?",
    "choices": [
      "SIADH; free water restriction (800–1,000 mL/day) ± salt tablets/loop diuretic (3% hypertonic saline ONLY if severe neuro symptoms/seizures); limit Na+ rise to ≤6–8 mEq/L in 24 hours",
      "Central diabetes insipidus; administer desmopressin (DDAVP); limit rise to ≤10 mEq/L in 24 hours",
      "SIADH; infuse 2 L of 0.9% normal saline rapidly; limit rise to ≤15 mEq/L in 24 hours",
      "Cerebral salt wasting; aggressive 0.9% NaCl bolus; correct Na+ by 18 mEq/L in 24 hours",
      "Pseudohyponatremia; no intervention needed"
    ],
    "correctIndex": 0,
    "bottomLine": "Euvolemic hypo-osmolar hyponatremia + High Urine Osm (>100) + High Urine Na (>40) = SIADH! First-line treatment = Free water restriction (0.9% saline can paradoxically WORSEN SIADH!). Max safe Na+ correction = ≤6–8 mEq/L per 24 hours (prevent ODS / central pontine myelinolysis!).",
    "explanation": "Pain, nausea, opioids, and thoracic/CNS surgery stimulate non-osmotic ADH release (SIADH). Because the patient is euvolemic with inappropriately high urine osmolality (520 mOsm/kg > 0.9% saline osmolality of 308 mOsm/kg), giving isotonic 0.9% saline can actually WORSEN hyponatremia (\"desalination\" phenomenon: kidneys excrete the NaCl load in concentrated urine and retain free water!). Treat mild-moderate SIADH with fluid restriction (and salt/urea tabs ± furosemide). Reserve 3% hypertonic saline boluses (100 mL over 10 min) for severe neurologic symptoms (seizures, coma, herniation), ALWAYS capping total correction at ≤6–8 mEq/L per 24 hours (max 8–10 in low-risk, 6–8 in high-risk) to avoid osmotic demyelination syndrome.",
    "distractors": [
      "B (DI): Diabetes insipidus causes HYPERnatremia and dilute polyuria (urine Osm <300).",
      "C (0.9% saline): Paradoxically worsens hyponatremia when urine Osm > plasma/saline Osm (520 > 308).",
      "D (CSW / 18 mEq/L): Cerebral salt wasting shares high urine Na/Osm, but patients are HYPOVOLEMIC (orthostasis, polyuria, high BUN) and need volume replacement — and 18 mEq/L correction causes catastrophic ODS!",
      "E (Pseudohyponatremia): Has NORMAL serum osmolality (e.g., severe hyperlipidemia/hyperproteinemia)."
    ],
    "pearl": "ABSITE Classic Distinction: SIADH vs Cerebral Salt Wasting (CSW) — BOTH have ↓Na, ↓Serum Osm, ↑Urine Osm, ↑Urine Na! The ONE key difference is VOLUME STATUS: SIADH = Euvolemic (restrict water); CSW = Hypovolemic (give NaCl/volume)!"
  },
  {
    "id": "q-pe-06",
    "domain": "periop",
    "subtopic": "Surgical Biostatistics (NNT, Power & Errors)",
    "level": "Junior",
    "vitals": [
      {
        "label": "Control SSI Rate: 12%",
        "abnormal": false
      },
      {
        "label": "New Bundle SSI Rate: 7%",
        "abnormal": false
      },
      {
        "label": "p = 0.02 (α = 0.05)",
        "abnormal": false
      }
    ],
    "stem": "A randomized controlled trial compares a novel surgical site infection (SSI) prevention bundle against standard care in 600 colorectal surgery patients. The incidence of 30-day SSI is 12% in the standard care group and 7% in the bundle group (p = 0.02, two-sided α = 0.05).",
    "question": "What is the Number Needed to Treat (NNT) to prevent one surgical site infection, and what does the Statistical Power (1 − β) of a study represent?",
    "choices": [
      "NNT = 50; Power (1 − β) equals the p-value",
      "NNT = 20; Power (1 − β) is the probability of correctly detecting a true difference when one truly exists (avoiding a Type II / false-negative error)",
      "NNT = 12; Power decreases as sample size increases",
      "NNT = 20; Power (1 − β) is the probability that the null hypothesis is true",
      "NNT = 5; Power (1 − β) is the probability of making a Type I (false-positive) error"
    ],
    "correctIndex": 1,
    "bottomLine": "ARR = Control Event Rate − Experimental Event Rate = 12% − 7% = 5% (0.05). NNT = 1 / ARR = 1 / 0.05 = 20! Power (1 − β) = probability of detecting a true effect (increases with larger sample size, larger effect size, less variance, or higher α).",
    "explanation": "Absolute Risk Reduction (ARR) = 0.12 − 0.07 = 0.05 (5%). Number Needed to Treat (NNT) = 1 / ARR = 1 / 0.05 = 20 patients needed to receive the bundle to prevent 1 SSI (always round up if non-integer). Relative Risk Reduction (RRR) = (12 − 7) / 12 = 41.7%. Statistical errors: Type I error (α, typically 0.05) = false positive (rejecting a true null hypothesis); Type II error (β, typically 0.20) = false negative (failing to detect a real difference). Power = 1 − β (typically ≥80%), the probability of correctly rejecting a false null hypothesis.",
    "distractors": [
      "A (NNT 50 / p-value): Math error; p-value is the probability of observing data as extreme or more extreme assuming the null hypothesis is true.",
      "C (Decreases with sample size): Larger sample size INCREASES statistical power.",
      "D (Null is true): Power is NOT the probability that H0 is true.",
      "E (NNT 5 / Type I): 5% is the ARR, not the NNT (1/0.05 = 20), and Type I error is α, not power."
    ],
    "pearl": "ABSITE Biostats Quick Picks: Continuous parametric (2 groups) = Student t-test | Continuous parametric (≥3 groups) = ANOVA | Continuous non-parametric (2 groups) = Mann-Whitney U (Wilcoxon rank-sum) | Categorical proportions = Chi-square (Fisher exact if expected cell count <5) | Time-to-event survival = Kaplan-Meier + Log-rank test / Cox proportional hazards!"
  }
];
