export const FLASHCARDS = [
  // 1. TRAUMA & SURGICAL CRITICAL CARE (5)
  {
    id: 'fc-tr-01',
    domain: 'trauma',
    tag: 'ATLS / Shock',
    front: 'What are the 4 ATLS Hemorrhagic Shock Classes by % blood volume loss, and at which class does systolic blood pressure FIRST drop?',
    back: 'Class I (<15%, <750 mL): normal vitals. Class II (15–30%, 750–1,500 mL): tachycardia + narrowed pulse pressure (normal SBP). Class III (30–40%, 1,500–2,000 mL): FIRST drop in systolic BP + oliguria + confusion. Class IV (>40%, >2,000 mL): severe hypotension, negligible UOP, lethargy.',
    pearl: 'Narrowed pulse pressure (rising DBP from vasoconstriction) in Class II is an earlier sign of hemorrhage than systolic hypotension!'
  },
  {
    id: 'fc-tr-02',
    domain: 'trauma',
    tag: 'Trauma / Thoracic',
    front: 'What are the 3 indications for emergent thoracotomy for hemothorax after tube thoracostomy?',
    back: '1) Immediate bloody output >1,500 mL upon chest tube insertion, 2) Ongoing bleeding >200 mL/hr for 2–4 consecutive hours, or 3) Hemodynamic instability / persistent transfusion requirement despite resuscitation.',
    pearl: 'Remember: For massive hemothorax, an anterolateral thoracotomy (left or right 4th–5th ICS) is standard; ensure chest tube is ≥28–32 Fr (modern EAST allows 28–32 Fr with equal efficacy to 36–40 Fr and less pain).'
  },
  {
    id: 'fc-tr-03',
    domain: 'trauma',
    tag: 'Critical Care / REBOA',
    front: 'Compare REBOA Zone 1 vs Zone 3 placement and contraindications.',
    back: 'Zone 1: Left subclavian artery to celiac trunk (non-compressible intra-abdominal hemorrhage; max ~30–45 min). Zone 3: Lowest renal artery to aortic bifurcation (severe pelvic/junctional hemorrhage; better tolerated ~60 min). Zone 2 (celiac to lowest renal) = NO inflation zone!',
    pearl: 'Absolute contraindication to REBOA: Thoracic aortic injury or severe thoracic hemorrhage (proximal balloon worsens bleeding!).'
  },
  {
    id: 'fc-tr-04',
    domain: 'trauma',
    tag: 'Neurotrauma',
    front: 'Neurogenic shock vs Spinal shock: how do they differ clinically?',
    back: 'Neurogenic shock = Hemodynamic (lesion ≥T6 → loss of sympathetic tone → hypotension + BRADYCARDIA + warm dry skin; treat with fluids + norepinephrine/phenylephrine). Spinal shock = Neurologic (temporary loss of all spinal reflexes & flaccid paralysis below injury; resolves when bulbocavernosus reflex returns!).',
    pearl: 'Only when the bulbocavernosus reflex returns (end of spinal shock) can you reliably determine if a spinal cord injury is complete vs incomplete.'
  },
  {
    id: 'fc-tr-05',
    domain: 'trauma',
    tag: 'ICU / Hemodynamics',
    front: 'What are the pulmonary artery catheter profiles (CVP, PCWP, CO, SVR) of Hypovolemic, Cardiogenic, Septic, and Tamponade shock?',
    back: 'Hypovolemic: ↓CVP, ↓PCWP, ↓CO, ↑SVR. Cardiogenic: ↑CVP, ↑PCWP, ↓CO, ↑SVR. Early Septic (distributive): ↓CVP, ↓PCWP, ↑CO, ↓SVR. Cardiac Tamponade: Equalization of diastolic pressures (CVP = RVEDP = PADP = PCWP) + ↓CO + ↑SVR.',
    pearl: 'Beck Triad for cardiac tamponade: Hypotension + Jugular venous distension (JVD) + Muffled heart sounds.'
  },

  // 2. ALIMENTARY TRACT — FOREGUT & SB (5)
  {
    id: 'fc-al-01',
    domain: 'alimentary',
    tag: 'Foregut / Barrett',
    front: 'How do you manage Barrett esophagus with: (a) No dysplasia, (b) Low-grade dysplasia, and (c) High-grade dysplasia?',
    back: '(a) No dysplasia: PPI + EGD surveillance q3–5 yrs. (b) Low-grade dysplasia (confirmed by 2 pathologists): Endoscopic eradication therapy (radiofrequency ablation — RFA) preferred (or q6–12 mo surveillance). (c) High-grade dysplasia / T1a intramucosal cancer: Endoscopic mucosal resection (EMR) of visible nodules + RFA of remaining Barrett segment!',
    pearl: 'Esophagectomy is NO LONGER first-line for HGD or T1a — it is reserved for T1b (submucosal invasion, high nodal risk) or deeper!'
  },
  {
    id: 'fc-al-02',
    domain: 'alimentary',
    tag: 'Foregut / PUD',
    front: 'What is the Johnson Classification of Gastric Ulcers (Types I–V) and which types are associated with HIGH acid secretion?',
    back: 'Type I: Lesser curvature / incisura (most common, LOW/normal acid). Type II: Gastric + duodenal ulcer (HIGH acid). Type III: Prepyloric within 2–3 cm of pylorus (HIGH acid). Type IV: High lesser curve near GEJ (LOW/normal acid). Type V: Diffuse anywhere, NSAID-induced.',
    pearl: 'Memory shortcut: Types II and III are "2 + 3 = High Acid (treat like duodenal ulcers)"; Types I and IV are low/normal acid (mucosal barrier defect)!'
  },
  {
    id: 'fc-al-03',
    domain: 'alimentary',
    tag: 'Foregut / Bariatric',
    front: 'A patient 2 years post-Roux-en-Y gastric bypass presents with acute postprandial colicky pain and a "mesenteric swirl" sign on CT. What is the diagnosis and treatment?',
    back: 'Internal hernia (through Petersen space behind the Roux limb OR the jejunojejunostomy mesenteric defect) causing closed-loop small bowel obstruction. Treat with EMERGENT diagnostic laparoscopy/laparotomy, reduction of herniated bowel, and closure of ALL mesenteric defects with non-absorbable suture!',
    pearl: 'NEVER ignore abdominal pain with normal labs in a post-RYGB patient — normal WBC/lactate does NOT exclude an internal hernia with impending strangulation!'
  },
  {
    id: 'fc-al-04',
    domain: 'alimentary',
    tag: 'Small Bowel / Meckel',
    front: 'Recite the Meckel Diverticulum "Rule of 2s" and the key rule for resecting a BLEEDING Meckel diverticulum.',
    back: '2% of population, within 2 feet of ileocecal valve, 2 inches long, 2 ectopic tissue types (gastric #1, pancreatic #2), 2:1 male:female, often presents before age 2 (adults: obstruction; kids: painless GI bleed). For BLEEDING Meckel → perform SEGMENTAL ILEAL RESECTION (not simple diverticulectomy!) because the bleeding ulcer lies in the ADJACENT ileal mucosa opposite the ectopic acid-secreting gastric mucosa!',
    pearl: 'Asymptomatic incidental Meckel in adults: Generally observe unless risk factors for complication exist (age <50, male, length >2 cm, palpable ectopic tissue/thickening, or fibrous band).'
  },
  {
    id: 'fc-al-05',
    domain: 'alimentary',
    tag: 'Foregut / ZES',
    front: 'How do you diagnose Zollinger-Ellison Syndrome (gastrinoma) and what are the anatomic borders of the Gastrinoma Triangle (Passaro)?',
    back: 'Diagnosis: Fasting serum gastrin >1,000 pg/mL with gastric pH <2 (off PPIs ≥1 week!). If gastrin is 100–1,000 pg/mL → Secretin stimulation test (paradoxical gastrin RISE >120–200 pg/mL!). Passaro Triangle borders: (1) Confluence of cystic & common hepatic duct, (2) Junction of 2nd & 3rd portion of duodenum, (3) Junction of neck & body of pancreas.',
    pearl: '25% of gastrinomas are linked to MEN1 (check Ca/PTH first — treating hyperparathyroidism lowers gastrin!). Most gastrinomas actually lie in the DUODENAL wall, not pancreas.'
  },

  // 3. COLORECTAL & ANORECTAL (5)
  {
    id: 'fc-cr-01',
    domain: 'colorectal',
    tag: 'Colorectal / Oncologic Margins',
    front: 'What are the required oncologic resection margins and minimum lymph node harvest for Colon Cancer vs Rectal Cancer?',
    back: 'Colon cancer: ≥5 cm proximal & distal margins, high vascular ligation of named feeding vessel, and ≥12 lymph nodes harvested. Rectal cancer: ≥5 cm proximal margin (TME mesorectal excision ≥5 cm below upper rectal tumor; complete TME for mid/low rectum), ≥1–2 cm distal bowel wall margin (even 1 cm acceptable post-neoadjuvant for low tumors), and negative circumferential radial margin (CRM >1 mm).',
    pearl: 'Always check for synchronous lesions with full colonoscopy (~3–5% synchronous colon cancers) and baseline CEA preoperatively!'
  },
  {
    id: 'fc-cr-02',
    domain: 'colorectal',
    tag: 'Anorectal / Goodsall Rule',
    front: 'State Goodsall’s Rule for anal fistulas and its classic exception.',
    back: 'Draw a transverse line across the mid-anus: External openings ANTERIOR to the line track STRAIGHT/radially to the nearest crypt. External openings POSTERIOR to the line curve to open at the POSTERIOR MIDLINE crypt. Exception: Anterior openings >3 cm from the anal verge may track curved to the posterior midline!',
    pearl: 'Simple intersphincteric or low transsphincteric fistula (<30% external sphincter) → Fistulotomy. High transsphincteric (>30% sphincter) or Crohn/anterior female fistula → Draining Seton / LIFT / Advancement flap (protect continence!).'
  },
  {
    id: 'fc-cr-03',
    domain: 'colorectal',
    tag: 'Anorectal / Fissures',
    front: 'Where do 90% of benign anal fissures occur, what do off-midline fissures suggest, and what is first-line vs surgical therapy?',
    back: '90% occur in the POSTERIOR midline (~10% anterior midline, especially postpartum women). Lateral / off-midline or multiple painless fissures → rule out Crohn disease, HIV, syphilis, TB, or anal cancer! First-line: Fiber, stool softeners, sitz baths + topical diltiazem/nifedipine or nitroglycerin. Refractory chronic fissure → Lateral Internal Sphincterotomy (LIS, divide internal sphincter to dentate line).',
    pearl: 'Botox injection into the internal sphincter is preferred over LIS in patients with baseline fecal incontinence or multiparous women with weak anterior sphincters.'
  },
  {
    id: 'fc-cr-04',
    domain: 'colorectal',
    tag: 'Colorectal / Malignant Polyp',
    front: 'When is polypectomy ALONE sufficient for a malignant pedunculated or sessile colon polyp (Haggitt / Kikuchi), vs when is formal colectomy required?',
    back: 'Polypectomy ALONE is sufficient ONLY if ALL favorable criteria are met: well/moderately differentiated, NO lymphovascular invasion (LVI), negative resection margin (≥1–2 mm), not piecemeal, and shallow invasion (Haggitt 1–3 for pedunculated; Kikuchi sm1 for sessile). Colectomy IS required for Haggitt Level 4 (into submucosa of bowel wall), Kikuchi sm2/sm3, poor differentiation, LVI, tumor budding, or positive/indeterminate margin!',
    pearl: 'High-yield catch: ALL sessile malignant polyps invading submucosa are automatically Haggitt Level 4 — check Kikuchi depth (sm1 vs sm2/3) and adverse histology!'
  },
  {
    id: 'fc-cr-05',
    domain: 'colorectal',
    tag: 'Colorectal / Appendiceal NET',
    front: 'How do you manage an incidentally discovered appendiceal neuroendocrine tumor (carcinoid) based on size?',
    back: '<1 cm: Appendectomy alone is curative. 1–2 cm: Appendectomy alone UNLESS high-risk features (base involvement, mesoappendiceal invasion >3 mm, LVI, high Ki-67/Grade 2–3 → Right hemicolectomy). >2 cm: Formal RIGHT HEMICOLECTOMY with lymphadenectomy!',
    pearl: 'By contrast, appendiceal ADENOCARCINOMA or goblet-cell adenocarcinoma of ANY size requires a formal Right Hemicolectomy!'
  },

  // 4. HEPATOBILIARY & PANCREAS (5)
  {
    id: 'fc-hp-01',
    domain: 'hpb',
    tag: 'Biliary / Critical View',
    front: 'What are the 3 exact components of Strasberg’s Critical View of Safety (CVS) during laparoscopic cholecystectomy?',
    back: '1) Hepatocystic triangle cleared of all fat and fibrous tissue (no need to expose the CBD!), 2) Lower one-third of the gallbladder dissected off the cystic plate (liver bed), and 3) TWO and ONLY TWO structures seen entering the gallbladder (cystic duct and cystic artery).',
    pearl: 'If CVS cannot be safely achieved in severe inflammation, use a bailout strategy: subtotal cholecystectomy (fenestrating or reconstituting) or intraoperative cholangiogram — NEVER clip blindly!'
  },
  {
    id: 'fc-hp-02',
    domain: 'hpb',
    tag: 'Biliary / Gallbladder Cancer',
    front: 'Incidental gallbladder adenocarcinoma found on cholecystectomy pathology: when is simple cholecystectomy enough vs radical re-resection?',
    back: 'Tis or T1a (lamina propria only, negative cystic duct margin): Simple cholecystectomy is curative! T1b (muscular layer) or greater (T1b, T2, T3): Radical re-resection = Liver resection of segments IVb & V + portal lymphadenectomy (hepatoduodenal ligament) ± CBD resection if cystic duct margin is positive!',
    pearl: 'Mnemonic: "T1a = All done! T1b = Back to OR (Segments IVb + V + Portal Nodes)!" Routine port-site excision is NO LONGER recommended.'
  },
  {
    id: 'fc-hp-03',
    domain: 'hpb',
    tag: 'Biliary / Gallstone Ileus',
    front: 'What is Rigler’s Triad for gallstone ileus, where does the stone usually obstruct, and what is the standard emergency operation?',
    back: 'Rigler’s Triad: (1) Pneumobilia, (2) Small bowel obstruction, and (3) Ectopic gallstone (often in RLQ). Most common site of impaction = TERMINAL ILEUM (narrowest lumen). Standard operation: Enterolithotomy ALONE (milk stone proximally to healthy bowel, longitudinal enterotomy, transverse closure, AND run the entire bowel for a 2nd stone!).',
    pearl: 'Avoid one-stage cholecystectomy + cholecystoduodenal fistula takedown in elderly/sick patients — high morbidity; enterolithotomy alone is the ABSITE answer!'
  },
  {
    id: 'fc-hp-04',
    domain: 'hpb',
    tag: 'Pancreas / Whipple',
    front: 'What is the #1 MOST COMMON complication after pancreaticoduodenectomy (Whipple), and how is a clinically relevant pancreatic fistula (POPF) diagnosed?',
    back: '#1 most common complication = Delayed Gastric Emptying (DGE, ~20–30%; treat supportively with NG/erythromycin/metoclopramide and rule out underlying intra-abdominal collection/leak!). Postoperative Pancreatic Fistula (POPF) = Drain fluid amylase >3× upper limit of normal serum amylase on or after POD 3!',
    pearl: 'Remember late sentinel bleed after Whipple (POD 7–21) = Gastroduodenal artery (GDA) stump pseudoaneurysm eroded by pancreatic leak → emergent visceral angiography & covered stent/coil embolization!'
  },
  {
    id: 'fc-hp-05',
    domain: 'hpb',
    tag: 'HPB / Liver Segments',
    front: 'What anatomic structure divides the Right and Left surgical lobes of the liver (Cantlie’s line), and why is Segment I (Caudate) unique?',
    back: 'Cantlie’s line runs from the gallbladder fossa to the IVC and corresponds to the MIDDLE HEPATIC VEIN (Segments II/III/IV left; V/VI/VII/VIII right). Segment I (Caudate lobe) has DUAL portal/arterial inflow (from both right and left branches) and drains DIRECTLY into the IVC via short hepatic veins — so it hypertrophies in Budd-Chiari syndrome!',
    pearl: 'Hepatic veins run BETWEEN segments (intersegmental); portal triads run INTO the center of segments. Left lateral section = Segments II & III (left of falciform ligament).'
  },

  // 5. ENDOCRINE SURGERY (5)
  {
    id: 'fc-en-01',
    domain: 'endocrine',
    tag: 'Thyroid / Bethesda',
    front: 'How do you manage Thyroid FNA Bethesda IV (Follicular Neoplasm), and why can FNA NEVER diagnose Follicular Thyroid Carcinoma?',
    back: 'Follicular carcinoma vs benign follicular adenoma CANNOT be distinguished on FNA cytology because carcinoma requires histologic proof of CAPSULAR OR VASCULAR INVASION! Manage Bethesda IV with molecular testing (Afirma/ThyroSeq) or diagnostic thyroid LOBECTOMY (completion thyroidectomy later if invasive cancer >4 cm or high-risk features).',
    pearl: 'Classic Papillary Thyroid Cancer histology: Orphan Annie eye nuclei, nuclear grooves, intranuclear pseudoinclusions, Psammoma bodies (spreads via LYMPHATICS; Follicular spreads HEMATOGENOUSLY!).'
  },
  {
    id: 'fc-en-02',
    domain: 'endocrine',
    tag: 'Thyroid / Nerves',
    front: 'Compare injury to the External Branch of the Superior Laryngeal Nerve (EBSLN) vs Unilateral and Bilateral Recurrent Laryngeal Nerve (RLN) injury.',
    back: 'EBSLN (runs near superior thyroid artery; innervates cricothyroid muscle): Loss of high-pitched vocal projection / vocal fatigue. Unilateral RLN (runs in tracheoesophageal groove near inferior thyroid artery): Hoarseness, breathy voice (ipsilateral cord paralyzed in paramedian position). Bilateral RLN: Acute inspiratory STRIDOR & airway obstruction upon extubation (both cords adducted at midline → emergent re-intubation/tracheostomy)!',
    pearl: 'Prevent EBSLN injury by ligating superior pole thyroid vessels INDIVIDUALLY and CLOSE to the thyroid capsule!'
  },
  {
    id: 'fc-en-03',
    domain: 'endocrine',
    tag: 'Endocrine / MEN Syndromes',
    front: 'Contrast MEN1, MEN2A, and MEN2B by gene mutation and signature tumors.',
    back: 'MEN1 (MENIN tumor suppressor, chr 11): "3 Ps" — Parathyroid hyperplasia (#1, 95% → subtotal 3.5-gland or total + autotransplant + thymectomy!), Pancreatic NET (gastrinoma #1), Pituitary adenoma (prolactinoma #1). MEN2A (RET proto-oncogene): MTC (100%), Pheochromocytoma (50%), Parathyroid hyperplasia (20%). MEN2B (RET M918T): MTC (100%, aggressive!), Pheo (50%), Mucosal neuromas & Marfanoid habitus (NO parathyroid!).',
    pearl: 'In MEN1 hyperparathyroidism, ALL 4 glands are abnormal → NEVER do single-gland excision! Do 3.5-gland subtotal parathyroidectomy + bilateral cervical thymectomy (or 4-gland + forearm autotransplant).'
  },
  {
    id: 'fc-en-04',
    domain: 'endocrine',
    tag: 'Endocrine / Cushing',
    front: 'In Cushing Syndrome workup, how do you distinguish ACTH-dependent (Cushing Disease vs Ectopic) from ACTH-independent (Adrenal) disease?',
    back: 'Confirm hypercortisolism (24h urinary free cortisol, late-night salivary cortisol, or 1-mg overnight dex suppression) → Check plasma ACTH! Suppressed ACTH = Adrenal adenoma/carcinoma (get adrenal CT → adrenalectomy + post-op steroid taper!). Elevated ACTH → High-dose (8 mg) dex suppression test: Suppresses ≥50% = Pituitary Cushing Disease (brain MRI / IPSS → transsphenoidal resection); Fails to suppress = Ectopic ACTH (small cell lung / bronchial carcinoid → Chest CT)!',
    pearl: 'Remember: After unilateral adrenalectomy for a cortisol-producing adenoma, the contralateral adrenal gland is suppressed for 6–18 months → MUST give perioperative stress-dose hydrocortisone and slow taper!'
  },
  {
    id: 'fc-en-05',
    domain: 'endocrine',
    tag: 'Endocrine / Thyroid Storm',
    front: 'What is the exact sequence of medications for Thyroid Storm (and why does order matter between PTU and Iodine)?',
    back: '1) Beta-blocker (Propranolol — blocks sympathetic surge AND peripheral T4→T3 conversion), 2) Thionamide (PTU preferred over methimazole in storm & 1st trimester pregnancy because PTU also blocks peripheral T4→T3), 3) Potassium Iodide / Lugol solution GIVEN ≥1 HOUR AFTER PTU (Wolff-Chaikoff blocks release; giving iodine BEFORE PTU fuels new hormone synthesis — Jod-Basedow!), 4) Hydrocortisone (blocks T4→T3 & treats relative adrenal insufficiency).',
    pearl: 'Mnemonic: "Blockers → PTU → wait 1 hour → Iodine → Steroids" (never give iodine BEFORE thionamide!).'
  },

  // 6. BREAST, MELANOMA & SARCOMA (5)
  {
    id: 'fc-bo-01',
    domain: 'breast_onc',
    tag: 'Breast / Axillary Nerves',
    front: 'Name the 3 key nerves encountered during Axillary Lymph Node Dissection (ALND) and the deficit caused by injuring each.',
    back: '1) Long thoracic nerve (Bell — on medial wall/serratus anterior): Winged scapula! 2) Thoracodorsal nerve (runs with subscapular/thoracodorsal vessels to latissimus dorsi): Weak arm adduction/internal rotation (cannot climb/push off chair). 3) Intercostobrachial nerve (T2 sensory): Numbness along medial upper arm & axilla (most commonly sacrificed).',
    pearl: 'Anatomic Boundaries of ALND: Superior = Axillary vein; Medial = Chest wall / Long thoracic nerve; Lateral = Latissimus dorsi / Thoracodorsal bundle. Level I = lateral to pec minor, Level II = behind pec minor, Level III = medial to pec minor.'
  },
  {
    id: 'fc-bo-02',
    domain: 'breast_onc',
    tag: 'Breast / Contraindications to BCS',
    front: 'What are the classic absolute contraindications to Breast-Conserving Surgery (Lumpectomy + Radiation)?',
    back: '1) Prior therapeutic chest wall/breast radiation, 2) Active pregnancy (radiation contraindicated — though lumpectomy in 3rd trimester with postpartum RT is possible), 3) Diffuse suspicious/malignant microcalcifications or multicentric disease in ≥2 quadrants preventing single-incision cosmetic clear margins, 4) Persistently positive margins after re-excision, 5) Inflammatory breast cancer (T4d), and 6) Active scleroderma/SLE (relative/strong contraindication to RT).',
    pearl: 'Remember: Axillary node positivity, tumor size alone (if breast-to-tumor ratio allows good cosmesis or after neoadjuvant shrinkage), and subareolar location are NOT absolute contraindications to BCS!'
  },
  {
    id: 'fc-bo-03',
    domain: 'breast_onc',
    tag: 'Breast / Paget Disease',
    front: 'What is Paget disease of the nipple, what percentage have an underlying breast carcinoma, and how is it diagnosed and treated?',
    back: 'Eczematous, scaling, erythematous crusting of the nipple-areolar complex (often misdiagnosed as dermatitis) with intraepidermal malignant Paget cells. >85–95% have an underlying invasive ductal cancer or DCIS! Diagnose via full-thickness nipple wedge/punch biopsy + mammogram/MRI. Treat with central lumpectomy (excising NAC) + whole-breast RT OR mastectomy (plus SLNB if invasive cancer or mastectomy).',
    pearl: 'Unlike benign nipple eczema (which starts on the areola, responds to topical steroids, and is often bilateral), Paget disease starts on the NIPPLE, spreads outward, is unilateral, and fails steroids!'
  },
  {
    id: 'fc-bo-04',
    domain: 'breast_onc',
    tag: 'Breast / Pregnancy',
    front: 'Which breast cancer treatments are SAFE vs CONTRAINDICATED during pregnancy?',
    back: 'SAFE: Modified radical mastectomy (any trimester), lumpectomy (3rd trimester if RT delayed postpartum), SLNB with Technetium-99m sulfur colloid ALONE (NO blue dye!), and anthracycline/taxane chemo in 2nd & 3rd trimesters! CONTRAINDICATED: Radiation therapy, 1st-trimester chemo, Tamoxifen/endocrine therapy, Trastuzumab (HER2 blockade → oligohydramnios), and Isosulfan/Methylene BLUE dye (anaphylaxis/teratogenicity)!',
    pearl: 'High-yield ABSITE detail: SLNB in pregnancy = Radiocolloid (Tc-99m) ONLY — NEVER isosulfan blue or methylene blue dye!'
  },
  {
    id: 'fc-bo-05',
    domain: 'breast_onc',
    tag: 'Oncology / Retroperitoneal Sarcoma',
    front: 'What is the #1 most common retroperitoneal sarcoma, what is its primary cause of mortality, and what is the surgical goal?',
    back: '#1 subtype = Liposarcoma (followed by leiomyosarcoma). Unlike extremity sarcomas (which kill via pulmonary metastases), retroperitoneal sarcomas primarily kill via LOCAL RECURRENCE! Surgical goal = En-bloc R0 complete resection (often requiring multivisceral resection of adjacent kidney/colon) WITHOUT violating the tumor capsule.',
    pearl: 'Always confirm a normal functioning contralateral kidney BEFORE resecting a retroperitoneal sarcoma in case ipsilateral nephrectomy is needed!'
  },

  // 7. VASCULAR SURGERY (5)
  {
    id: 'fc-va-01',
    domain: 'vascular',
    tag: 'Vascular / Aortic Dissection',
    front: 'Stanford Type A vs Type B Aortic Dissection: primary management and target heart rate / blood pressure?',
    back: 'Stanford Type A (involves ascending aorta): EMERGENT open surgical repair! Stanford Type B (distal to left subclavian): Uncomplicated → Anti-impulse medical therapy FIRST (IV beta-blocker esmolol/labetalol BEFORE vasodilators to reduce dP/dt! Target HR <60 bpm, SBP 100–120 mmHg). Complicated Type B (malperfusion, rupture, refractory pain/HTN, rapid expansion) → Emergent TEVAR!',
    pearl: 'ALWAYS start the IV beta-blocker BEFORE nitroprusside/nicardipine — vasodilator first triggers reflex tachycardia that increases shear stress (dP/dt) and propagates the dissection tear!'
  },
  {
    id: 'fc-va-02',
    domain: 'vascular',
    tag: 'Vascular / AV Fistula',
    front: 'What are the "Rule of 6s" maturity criteria for a hemodialysis arteriovenous fistula (AVF), and what is the treatment for severe Dialysis-Associated Steal Syndrome (DASS)?',
    back: 'Rule of 6s (at 6 weeks post-creation): Flow ≥600 mL/min, Vein diameter ≥6 mm, Depth ≤6 mm from skin surface (and ≥6 cm straight cannulation segment). Severe DASS (hand rest pain, neurologic deficit, digital ulceration): DRIL procedure (Distal Revascularization and Interval Ligation — gold standard preserving the fistula) or banding/ligation.',
    pearl: 'Always choose distal-to-proximal, non-dominant arm first: Radiocephalic (Brescia-Cimino) → Brachiocephalic → Brachiobasilic transposition → Prosthetic AVG.'
  },
  {
    id: 'fc-va-03',
    domain: 'vascular',
    tag: 'Vascular / Thoracic Outlet',
    front: 'What are the 3 types of Thoracic Outlet Syndrome (TOS), which is most common, and how is Paget-Schroetter (effort thrombosis) managed?',
    back: '1) Neurogenic TOS (>90%, brachial plexus C8–T1 compression → first-line PT; refractory → 1st rib resection + scalenectomy). 2) Venous TOS / Paget-Schroetter (subclavian vein compression between clavicle & 1st rib in young athletes → Anticoagulation + catheter-directed thrombolysis + prompt FIRST RIB RESECTION!). 3) Arterial TOS (<1%, cervical rib causing subclavian aneurysm/emboli → 1st/cervical rib resection + arterial repair).',
    pearl: 'Order of structures passing over the 1st rib (anterior to posterior): Subclavian Vein (anterior to anterior scalene) → Anterior Scalene muscle → Subclavian Artery & Brachial Plexus (interscalene triangle) → Middle Scalene.'
  },
  {
    id: 'fc-va-04',
    domain: 'vascular',
    tag: 'Vascular / HIT',
    front: 'How do you recognize and manage Heparin-Induced Thrombocytopenia (HIT Type II)?',
    back: 'Immune-mediated anti-PF4/heparin IgG antibodies occurring 5–10 days after heparin exposure (sooner if exposed within 100 days): ≥50% drop in platelets + PARADOXICAL arterial/venous THROMBOSIS! Management: IMMEDIATELY stop ALL heparin (including flushes/coated lines!) and start a non-heparin anticoagulant (Argatroban [hepatic clearance] or Bivalirudin [renal] or Fondaparinux). NEVER transfuse platelets and NEVER start warfarin until platelets recover >150K (risk of venous limb gangrene)!',
    pearl: '4Ts Score >3 → Stop heparin & start Argatroban/Bivalirudin immediately while awaiting PF4 ELISA + Serotonin Release Assay (gold standard confirmatory test)!'
  },
  {
    id: 'fc-va-05',
    domain: 'vascular',
    tag: 'Vascular / Popliteal Aneurysm',
    front: 'What is the most common peripheral arterial aneurysm, its #1 complication (rupture vs thrombosis?), and repair threshold?',
    back: 'Popliteal artery aneurysm (#1 peripheral aneurysm; 50% bilateral, 40–50% associated with AAA — ALWAYS screen both legs and the abdominal aorta with ultrasound!). Unlike AAA (which ruptures), popliteal aneurysms most commonly present with THROMBOSIS / distal thromboembolism causing acute limb ischemia! Repair asymptomatic popliteal aneurysms at ≥2.0 cm (or if mural thrombus is present).',
    pearl: 'Classic ABSITE screening link: Find a popliteal aneurysm → ultrasound the CONTRALATERAL popliteal artery AND the ABDOMINAL AORTA!'
  },

  // 8. HERNIA, ABDOMINAL WALL & SOFT TISSUE (5)
  {
    id: 'fc-he-01',
    domain: 'hernia',
    tag: 'Hernia / Anatomy',
    front: 'What are the 3 borders of Hesselbach’s Triangle, and how do Direct vs Indirect inguinal hernias relate to the Inferior Epigastric Vessels?',
    back: 'Borders of Hesselbach’s Triangle: Medial = Lateral border of rectus abdominis; Lateral = Inferior epigastric vessels; Inferior = Inguinal ligament (Poupart). DIRECT inguinal hernia protrudes MEDIAL to the inferior epigastric vessels (acquired weakness of transversalis fascia). INDIRECT inguinal hernia enters the internal ring LATERAL to the inferior epigastric vessels (patent processus vaginalis).',
    pearl: 'Mnemonic: "MD — Medial is Direct!" (Lateral = Indirect).'
  },
  {
    id: 'fc-he-02',
    domain: 'hernia',
    tag: 'Hernia / Cord Contents',
    front: 'What structures run inside the spermatic cord, and which nerve travels OUTSIDE the cremasteric fascia on top of the cord?',
    back: 'Inside the cord: Vas deferens (with deferential artery), testicular artery, cremasteric artery, pampiniform venous plexus, genital branch of the genitofemoral nerve, lymphatics, and processus vaginalis remnant. Running ANTERIOR/ON TOP of the cord inside the inguinal canal (NOT inside the internal ring) = ILIOINGUINAL NERVE!',
    pearl: 'Ischemic orchitis (tender swollen testicle post-repair) results from thrombosis of the pampiniform venous plexus due to excessive dissection of a large distal hernia sac — NOT just arterial ligation! Manage conservatively with NSAIDs/elevation (do NOT re-explore!).'
  },
  {
    id: 'fc-he-03',
    domain: 'hernia',
    tag: 'Soft Tissue / Pressure Injury',
    front: 'How do you stage Pressure Injuries (Stages 1–4) and which stage requires flap reconstruction after optimizing nutrition and osteomyelitis?',
    back: 'Stage 1: Non-blanchable erythema, intact skin. Stage 2: Partial-thickness skin loss (dermis exposed, blister). Stage 3: Full-thickness skin loss exposing subcutaneous fat (no bone/tendon). Stage 4: Full-thickness tissue loss exposing BONE, tendon, or muscle. Stage 3–4 failing conservative care → optimize albumin/nutrition, offload pressure, debride infected bone (rule out osteomyelitis), then cover with myocutaneous flap (e.g., gluteus maximus for sacral, posterior thigh/gracilis for ischial)!',
    pearl: 'Key rule for surgical flap closure of pressure ulcers: ALWAYS resect the underlying bony prominence (ostectomy) and treat osteomyelitis BEFORE rotating a muscle flap!'
  },
  {
    id: 'fc-he-04',
    domain: 'hernia',
    tag: 'Soft Tissue / Marjolin Ulcer',
    front: 'What is a Marjolin ulcer and what is its histologic type and management?',
    back: 'An aggressive Squamous Cell Carcinoma (SCC) arising in a chronic non-healing burn scar, chronic osteomyelitis sinus tract, or chronic venous/pressure ulcer (often 20–30 years later). Diagnose with punch/incisional biopsy of ulcer edges. Manage with wide local excision (≥2 cm margins) + nodal evaluation/SLNB (higher metastatic rate ~20–30% than typical sun-induced cutaneous SCC)!',
    pearl: 'Any chronic wound/burn scar that suddenly develops rolled edges, induration, bleeding, or fails to heal → BIOPSY to exclude Marjolin ulcer!'
  },
  {
    id: 'fc-he-05',
    domain: 'hernia',
    tag: 'Hernia / Pediatric Hydrocele',
    front: 'Compare management of a Communicating vs Non-communicating Hydrocele and Pediatric Umbilical Hernia.',
    back: 'Pediatric inguinal hernia = ALWAYS repair promptly (high incarceration risk) via HIGH LIGATION of the hernia sac (NO mesh!). Communicating hydrocele (fluctuates in size) → repair if persists >1 year. Pediatric UMBILICAL hernia → Observe until age 4–5 years (>85% close spontaneously unless incarcerated or defect >1.5–2 cm persisting past age 4–5)!',
    pearl: 'In pediatric inguinal hernias, NEVER place mesh and NEVER disrupt the floor — high ligation of the patent processus vaginalis at the internal ring is curative!'
  },

  // 9. PEDIATRIC & THORACIC SURGERY (5)
  {
    id: 'fc-pt-01',
    domain: 'peds_thoracic',
    tag: 'Pediatric / Abdominal Wall',
    front: 'Gastroschisis vs Omphalocele: list the 4 classic ABSITE distinctions.',
    back: 'Gastroschisis: Defect to the RIGHT of intact umbilicus, NO covering sac, bowel exposed/thickened in amniotic fluid, RARE associated congenital anomalies (except ~10% intestinal atresia!). Omphalocele: Central midline defect AT umbilicus, COVERED by peritoneal/amnion sac, HIGH (~50%+) rate of associated cardiac & chromosomal anomalies (Beckwith-Wiedemann, Trisomy 13/18/21)!',
    pearl: 'Mnemonic: "O = Omphalocele = Over the cord + Outer sac + Other anomalies!" "G = Gastroschisis = Guts naked on the riGht!"'
  },
  {
    id: 'fc-pt-02',
    domain: 'peds_thoracic',
    tag: 'Pediatric / TEF & EA',
    front: 'What is the most common type of Esophageal Atresia / Tracheoesophageal Fistula (EA/TEF), its classic X-ray finding, and what MUST be screened before repair?',
    back: 'Type C (~85%): Proximal esophageal atresia (blind upper pouch — coiled NG tube on CXR!) + DISTAL tracheoesophageal fistula (causing AIR in the stomach/bowel!). Before repair, screen for VACTERL anomalies — specifically ECHOCARDIOGRAM (to rule out congenital heart disease AND confirm left vs RIGHT aortic arch, which determines thoracotomy side!).',
    pearl: 'Left aortic arch (normal) → Right thoracotomy (4th ICS, extrapleural). Right aortic arch → Left thoracotomy! Pure EA without fistula (Type A) shows a GASLESS abdomen.'
  },
  {
    id: 'fc-pt-03',
    domain: 'peds_thoracic',
    tag: 'Pediatric / Hirschsprung',
    front: 'How do you diagnose Hirschsprung disease (gold-standard test), what is the pathophysiology, and what life-threatening complication must you watch for?',
    back: 'Pathophysiology: Failure of craniocaudal migration of neural crest cells → absence of ganglion cells in BOTH Auerbach (myenteric) and Meissner (submucosal) plexuses (always starts at internal anal sphincter and extends proximally, causing functional obstruction and proximal megacolon). Gold-standard diagnosis: FULL-THICKNESS (or suction) RECTAL BIOPSY showing absent ganglion cells + hypertrophied acetylcholinesterase-positive nerve trunks. Complication: Hirschsprung-associated enterocolitis (foul explosive diarrhea + fever → rectal irrigations + IV metronidazole/broad abx)!',
    pearl: 'Classic presentation: Full-term newborn who fails to pass meconium within 48 hours + explosive expulsion of stool/gas on digital rectal exam ("squirt sign").'
  },
  {
    id: 'fc-pt-04',
    domain: 'peds_thoracic',
    tag: 'Thoracic / Mediastinal Masses',
    front: 'What are the "4 Ts" of the Anterior Mediastinum, and what must you check BEFORE resecting a suspected thymoma?',
    back: 'Anterior Mediastinum ("4 Ts"): Thymoma (#1 in adults!), Teratoma / Germ cell tumors (check AFP & β-hCG — if elevated, treat with chemo FIRST, NOT surgery!), (Terrible) Lymphoma, and substernal Thyroid. Before operating on a thymoma, screen for MYASTHENIA GRAVIS (anti-AChR antibodies) so anesthesia avoids neuromuscular blockade complications / myasthenic crisis!',
    pearl: 'Middle mediastinum = Bronchogenic/pericardial cysts, lymphadenopathy. Posterior mediastinum = Neurogenic tumors (schwannoma, neurofibroma, neuroblastoma in children)!'
  },
  {
    id: 'fc-pt-05',
    domain: 'peds_thoracic',
    tag: 'Thoracic / Pneumothorax',
    front: 'When is surgical VATS blebectomy + pleurodesis indicated for Primary Spontaneous Pneumothorax (PSP)?',
    back: 'Indications for VATS surgical intervention: (1) Persistent air leak >3–5 days or failure of lung to re-expand, (2) Second ipsilateral pneumothorax, (3) First CONTRALATERAL pneumothorax, (4) Bilateral simultaneous pneumothorax, (5) Spontaneous hemopneumothorax, or (6) High-risk occupation after 1st episode (commercial pilot, scuba diver)!',
    pearl: 'High-yield detail: Even a FIRST episode in a pilot or scuba diver warrants VATS apical bleb resection + mechanical pleurodesis!'
  },

  // 10. PERIOPERATIVE CARE, FLUIDS, NUTRITION & STATS (5)
  {
    id: 'fc-pe-01',
    domain: 'periop',
    tag: 'Perioperative / Post-Op Fever',
    front: 'Recite the "5 Ws" timeline of postoperative fever and the #1 cause of fever within the first 24 hours.',
    back: 'POD 0–1 (Wind / Inflammatory): Cytokine stress response to surgery (and atelectasis — though modern data emphasizes surgical cytokine surge; ALSO rule out early lethal causes: Malignant Hyperthermia, Group A Strep/Clostridium necrotizing wound infection, transfusion reaction!). POD 2–3 (Water): UTI. POD 3–5 (Walking): DVT/PE. POD 5–7 (Wound): SSI / Anastomotic leak / intra-abdominal abscess. POD 7+ (Wonder drugs): Drug fever / C. difficile.',
    pearl: 'Classic ABSITE Trap: Fever + excruciating wound pain + thin brown/dishwater drainage <24–48 hours post-op = Group A Strep or Clostridium perfringens necrotizing wound infection → IMMEDIATELY open wound & take to OR!'
  },
  {
    id: 'fc-pe-02',
    domain: 'periop',
    tag: 'Perioperative / RCRI',
    front: 'What are the 6 risk factors in the Revised Cardiac Risk Index (RCRI / Lee Index), and when is preoperative pharmacologic cardiac stress testing indicated?',
    back: '6 RCRI Factors (1 pt each): (1) High-risk surgery (intraperitoneal, intrathoracic, suprainguinal vascular), (2) Ischemic heart disease, (3) Heart failure, (4) Cerebrovascular disease, (5) Insulin-dependent diabetes, (6) Preop Creatinine >2.0 mg/dL. Stress testing is indicated ONLY if elevated cardiac risk (RCRI ≥2 / MACE ≥1%) AND poor/unknown functional capacity (<4 METs) AND results will actually change management!',
    pearl: 'If a patient can climb 1–2 flights of stairs or walk briskly (≥4 METs) without symptoms, proceed straight to surgery WITHOUT cardiac stress testing! Never start a brand-new beta-blocker on the day of surgery (POISE trial → ↑ stroke/mortality!).'
  },
  {
    id: 'fc-pe-03',
    domain: 'periop',
    tag: 'Fluids / GI Losses',
    front: 'Which metabolic acid-base disorder results from: (1) High-output NG suction/pyloric obstruction, (2) Pancreatic/biliary fistula or severe diarrhea, and (3) Massive 0.9% NaCl resuscitation?',
    back: '1) Gastric/NG loss → Hypochloremic, hypokalemic METABOLIC ALKALOSIS (loss of HCl). 2) Pancreatic/biliary fistula, small bowel fistula, or diarrhea → Non-anion-gap (hyperchloremic) METABOLIC ACIDOSIS (loss of HCO3−; pancreatic juice has ~115 mEq/L HCO3−!). 3) Massive 0.9% Normal Saline (Cl− 154 mEq/L) → Hyperchloremic non-anion-gap METABOLIC ACIDOSIS!',
    pearl: 'Lactated Ringer (Na 130, Cl 109, K 4, Ca 3, Lactate 28) is balanced and causes less hyperchloremic acidosis than 0.9% NaCl — just avoid infusing LR through the SAME tubing as citrated PRBCs because its calcium chelates citrate and causes microclotting!'
  },
  {
    id: 'fc-pe-04',
    domain: 'periop',
    tag: 'Perioperative / Malignant Hyperthermia',
    front: 'What triggers Malignant Hyperthermia (MH), what is its EARLIEST intraoperative sign, and what is the specific antidote & mechanism?',
    back: 'Triggers: Volatile inhaled anesthetics (sevoflurane, desflurane, isoflurane) and SUCCINYLCHOLINE (autosomal dominant RYR1 ryanodine receptor mutation). EARLIEST sign = Rapidly rising End-Tidal CO2 (ETCO2) + masseter muscle rigidity + unexplained tachycardia (hyperthermia is a LATE sign!). Antidote: IV DANTROLENE (2.5 mg/kg IV bolus, repeat q5min) — blocks RYR1 sarcoplasmic reticulum Ca2+ release!',
    pearl: 'Immediately stop volatile agents, hyperventilate with 100% O2, give IV Dantrolene, actively cool, and treat hyperkalemia/acidosis/myoglobinuria (avoid calcium channel blockers with dantrolene → severe hyperkalemia!).'
  },
  {
    id: 'fc-pe-05',
    domain: 'periop',
    tag: 'Biostatistics / Diagnostic Tests',
    front: 'How does Disease Prevalence affect Sensitivity, Specificity, Positive Predictive Value (PPV), and Negative Predictive Value (NPV)?',
    back: 'Sensitivity (TP / [TP+FN]) and Specificity (TN / [TN+FP]) are INTRINSIC test properties and DO NOT CHANGE with prevalence! PPV INCREASES as prevalence rises (fewer false positives relative to true positives); NPV DECREASES as prevalence rises (and rises when prevalence falls)!',
    pearl: 'SnNout = High Sensitivity rules OUT disease when Negative. SpPin = High Specificity rules IN disease when Positive. ROC curve plots Sensitivity (y-axis) vs 1 − Specificity (x-axis)!'
  },

  // =========================================================================
  // 11. SURGICAL ANATOMY HIGH-YIELD FLASHCARDS (10)
  // =========================================================================
  {
    id: 'fc-an-01',
    domain: 'hpb',
    tag: 'Anatomy / Pringle & Winslow',
    front: 'What are the 4 exact anatomic borders of the Foramen of Winslow (Epiploic Foramen), and which 3 structures are occluded during a Pringle maneuver?',
    back: 'Foramen of Winslow borders: ANTERIOR = Hepatoduodenal ligament (containing Portal Triad: CBD right-anterior, Hepatic Artery left-anterior, Portal Vein posterior!); POSTERIOR = IVC & right crus of diaphragm; SUPERIOR = Caudate lobe (Segment I); INFERIOR = 1st portion of duodenum. A Pringle maneuver clamps the hepatoduodenal ligament (Portal Vein + Hepatic Artery inflow; persistent dark bleeding despite Pringle = RETROHEPATIC IVC or HEPATIC VEIN injury!).',
    pearl: 'If a Pringle maneuver slows liver bleeding significantly → Portal/arterial injury. If dark venous hemorrhage continues unabated despite Pringle → Retrohepatic IVC or Hepatic Vein avulsion!'
  },
  {
    id: 'fc-an-02',
    domain: 'hpb',
    tag: 'Anatomy / Hepatic Arterial Variants',
    front: 'Where do a Replaced Right Hepatic Artery and a Replaced Left Hepatic Artery arise from, and where does each travel surgically?',
    back: 'Replaced RIGHT Hepatic Artery (~11–18%): Arises from the SMA, courses POSTERIOR/LATERAL to the portal vein and CBD (watch for it during Whipple uncinate dissection & cholecystectomy!). Replaced LEFT Hepatic Artery (~10–15%): Arises from the LEFT GASTRIC ARTERY, courses through the gastrohepatic ligament / pars flaccida (watch for it during hiatal hernia / fundoplication / gastrectomy!).',
    pearl: 'Before dividing an aberrant left hepatic artery in the gastrohepatic ligament, ALWAYS test-clamp it and inspect the left lateral liver (Segments II/III) — if it turns dusky/ischemic, it is a REPLACED LHA and must be preserved!'
  },
  {
    id: 'fc-an-03',
    domain: 'alimentary',
    tag: 'Anatomy / Vagus & Latarjet',
    front: 'As the vagi pass through the esophageal hiatus, which trunk lies ANTERIOR vs POSTERIOR, and what is the "Crow’s Foot" of the Nerve of Latarjet?',
    back: 'Mnemonic "LARP": LEFT vagus rotates ANTERIOR (gives off hepatic branch + anterior nerve of Latarjet); RIGHT vagus rotates POSTERIOR (gives off celiac branch + posterior nerve of Latarjet + criminal nerve of Grassi to fundus!). The "Crow’s foot" is the terminal antral/pyloric branching of the nerves of Latarjet ~5–7 cm proximal to the pylorus (preserved in Highly Selective Vagotomy so pyloroplasty is not needed!).',
    pearl: 'Missing the posterior Criminal Nerve of Grassi is the classic ABSITE cause of recurrent peptic ulcer after vagotomy!'
  },
  {
    id: 'fc-an-04',
    domain: 'peds_thoracic',
    tag: 'Anatomy / Thoracic Duct Course',
    front: 'Describe the exact anatomic course of the Thoracic Duct from abdomen to neck, at what vertebral level it crosses midline, and which chest develops chylothorax if injured above vs below that level?',
    back: 'Begins at cisterna chyli (L1–L2), enters thorax through aortic hiatus (T12) on the RIGHT of the aorta (between aorta & azygos vein), CROSSES from RIGHT to LEFT at T4–T5 (behind esophagus!), ascends on the LEFT of the esophagus, and empties into the LEFT jugulosubclavian venous angle (Pirogoff angle)! Injury BELOW T5 → RIGHT chylothorax; injury ABOVE T5 → LEFT chylothorax!',
    pearl: 'Chylothorax fluid hallmarks: Milky white fluid, Triglycerides >110 mg/dL, chylomicrons positive, lymphocyte-predominant! Refractory high-output chylothorax (>1 L/day) → Mass ligation of thoracic duct right above the diaphragm via RIGHT thoracotomy/VATS (or IR lymphangiography + embolization)!'
  },
  {
    id: 'fc-an-05',
    domain: 'vascular',
    tag: 'Anatomy / Artery of Adamkiewicz',
    front: 'What is the Artery of Adamkiewicz, where does it most commonly originate, and what clinical syndrome results from injuring it during thoracic/TAAA repair?',
    back: 'The great anterior radicular artery (arteria radicularis magna) supplying the anterior 2/3 of the thoracolumbar spinal cord. Originates on the LEFT side between T8 and L2 (~75% T9–T12) from a posterior intercostal/lumbar artery. Injury causes Anterior Spinal Cord Syndrome: bilateral lower extremity flaccid paralysis + loss of pain/temperature WITH PRESERVED proprioception & vibration (dorsal columns spared)!',
    pearl: 'Spinal cord protection bundle during TEVAR / TAAA repair: Lumbar CSF drain (keep CSF pressure ≤10 mmHg), maintain MAP ≥80–90 mmHg, preserve left subclavian & internal iliac collaterals!'
  },
  {
    id: 'fc-an-06',
    domain: 'hernia',
    tag: 'Anatomy / Corona Mortis',
    front: 'What is the Corona Mortis ("Crown of Death"), where does it cross, and during which hernia repairs can injuring it cause severe retroperitoneal hemorrhage?',
    back: 'An aberrant arterial or venous vascular anastomosis between the OBTURATOR vessels (internal iliac system) and the EXTERNAL ILIAC / INFERIOR EPIGASTRIC vessels, crossing directly over the superior pubic ramus / COOPER LIGAMENT (~20–30% of patients)! Watch for it when dissecting Cooper ligament during laparoscopic TEP/TAPP or open McVay femoral hernia repairs!',
    pearl: 'Venous corona mortis is more common than arterial, and if avulsed it retracts deep into the pelvis behind the pubic ramus causing torrential pelvic bleeding!'
  },
  {
    id: 'fc-an-07',
    domain: 'trauma',
    tag: 'Anatomy / Mattox vs Cattell-Braasch',
    front: 'Contrast the Mattox maneuver vs the Cattell-Braasch maneuver: which side is mobilized and which major retroperitoneal vessels does each expose?',
    back: 'MATTOX (Left-to-Right medial visceral rotation): Incise white line of Toldt on LEFT, reflect descending colon, spleen, pancreas tail, stomach (± left kidney) medially → exposes ENTIRE abdominal AORTA (supraceliac, celiac, SMA, left renal hilum, left iliac!). CATTELL-BRAASCH (Right-to-Left medial visceral rotation + Kocher): Reflect right colon, cecum, small bowel root, and duodenum medially → exposes INFRARENAL IVC, right renal hilum, SMV/SMA base, and infrarenal aorta!',
    pearl: 'Remember: "Mattox = Left-to-Right = Aorta" | "Cattell-Braasch = Right-to-Left = IVC (+ Kocher exposes duodenum/pancreas head)!"'
  },
  {
    id: 'fc-an-08',
    domain: 'colorectal',
    tag: 'Anatomy / Pelvic Autonomic Nerves',
    front: 'During Total Mesorectal Excision (TME) for rectal cancer, contrast injury to the Superior Hypogastric Plexus (sympathetic) vs Pelvic Splanchnic Nerves (Nervi Erigentes, parasympathetic).',
    back: 'Superior Hypogastric Plexus (Sympathetic, near aortic bifurcation & IMA origin / sacral promontory): Injury causes RETROGRADE EJACULATION / impaired bladder neck closure! Pelvic Splanchnic Nerves (Parasympathetic, S2–S4, anterolateral pelvic sidewalls near Denonvilliers fascia & lateral stalks): Injury causes ERECTILE DYSFUNCTION ("Point" = Parasympathetic!) and bladder detrusor atony/urinary retention!',
    pearl: 'Mnemonic: "P = Parasympathetic = Point (erection, S2–S4 pelvic splanchnics); S = Sympathetic = Shoot (ejaculation, superior hypogastric plexus at IMA/promontory)!" Stay strictly inside the avascular holy plane of Heald to preserve both!'
  },
  {
    id: 'fc-an-09',
    domain: 'trauma',
    tag: 'Anatomy / Left Renal Vein',
    front: 'What is the anatomic relationship of the Left Renal Vein to the abdominal aorta, and if you MUST divide it for proximal aortic control, WHERE do you divide it and WHY?',
    back: 'The Left Renal Vein crosses ANTERIOR to the abdominal aorta (just inferior to the SMA origin — where compression causes Nutcracker syndrome!). If division is needed during ruptured AAA or trauma aortic exposure, divide it as CLOSE TO THE IVC AS POSSIBLE (MEDIAL to the left gonadal and left adrenal veins!) so left kidney venous outflow continues smoothly via left adrenal, gonadal, and lumbar collaterals!',
    pearl: 'Never divide the right renal vein (short, NO gonadal/adrenal collaterals → right kidney venous infarction!) — only the LEFT renal vein has collateral drainage!'
  },
  {
    id: 'fc-an-10',
    domain: 'hernia',
    tag: 'Anatomy / Lumbar Triangles',
    front: 'Compare the Superior Lumbar Triangle (Grynfeltt-Lesshaft) vs the Inferior Lumbar Triangle (Petit) — borders and which hernia is MORE common?',
    back: 'GRYNFELTT (Superior — MORE COMMON!): Inverted triangle bounded by 12th rib (superior), Quadratus lumborum / erector spinae (medial), Internal oblique (lateral); floor = transversalis fascia/TA. PETIT (Inferior): Upright triangle bounded by Iliac crest (inferior), Latissimus dorsi (posterior/medial), External oblique (anterior/lateral); floor = internal oblique.',
    pearl: 'Memory hook: "Grynfeltt is Greater (bigger, superior, more common)" — "Petit is Petite (smaller, inferior, rests on iliac crest)!"'
  },

  // =========================================================================
  // 12. SURGICAL RADIOLOGY HIGH-YIELD FLASHCARDS (10)
  // =========================================================================
  {
    id: 'fc-rad-01',
    domain: 'alimentary',
    tag: 'Radiology / Portal Venous Gas vs Pneumobilia',
    front: 'On abdominal CT, how do you distinguish Hepatic Portal Venous Gas (HPVG) from Pneumobilia at a glance?',
    back: 'PORTAL VENOUS GAS extends all the way to the PERIPHERY (<2 cm of the liver capsule, especially anterior left lobe) because portal blood flows centrifugally outward — classic sign of transmural bowel necrosis! PNEUMOBILIA stays CENTRAL near the porta hepatis because bile flows centripetally inward — classic after ERCP/sphincterotomy, bilioenteric anastomosis, or gallstone ileus!',
    pearl: 'Peripheral liver air (<2 cm from capsule) = Portal Venous Gas (check bowel wall for pneumatosis & lactate!). Central hilar air = Pneumobilia!'
  },
  {
    id: 'fc-rad-02',
    domain: 'trauma',
    tag: 'Radiology / Blunt Thoracic Aortic Injury',
    front: 'Name the 5 classic CXR findings of Blunt Thoracic Aortic Injury (BTAI), the #1 anatomic site of rupture, and the initial bedside medical therapy BEFORE TEVAR.',
    back: 'CXR signs: (1) Widened mediastinum (>8 cm on upright PA), (2) Loss of aortic knob contour, (3) Left apical pleural cap, (4) Deviation of NG tube/trachea to the RIGHT, (5) Depression of left mainstem bronchus >40° (plus 1st/2nd rib fractures). #1 site = AORTIC ISTHMUS just distal to left subclavian artery (at ligamentum arteriosum!). First step = Anti-impulse IV beta-blocker (esmolol: HR <80, SBP <100–120) → Urgent TEVAR for Grade II–IV!',
    pearl: 'Remember BTAI CT Grading: Grade I (intimal tear) → Medical anti-impulse + repeat CTA; Grade II (intramural hematoma), Grade III (pseudoaneurysm), Grade IV (free rupture) → TEVAR!'
  },
  {
    id: 'fc-rad-03',
    domain: 'alimentary',
    tag: 'Radiology / Supine Pneumoperitoneum Signs',
    front: 'Name 3 classic signs of free pneumoperitoneum on a SUPINE abdominal radiograph (when an upright CXR or left lateral decubitus film cannot be taken).',
    back: '1) Rigler Sign ("Double-Wall Sign"): Air outlining BOTH the luminal (inner) AND serosal (outer) walls of bowel loops! 2) Falciform Ligament Sign: Free anterior air sharply delineating the linear falciform ligament over the RUQ. 3) Football Sign (especially neonates): Large oval central collection of anterior free air bisected by the falciform ligament!',
    pearl: 'Don’t confuse Rigler SIGN (double bowel wall = pneumoperitoneum!) with Rigler TRIAD (pneumobilia + SBO + ectopic gallstone = gallstone ileus)!'
  },
  {
    id: 'fc-rad-04',
    domain: 'hpb',
    tag: 'Radiology / Liver MRI Triphasic Patterns',
    front: 'Contrast the classic Triphasic CT/MRI enhancement patterns of: (1) Cavernous Hemangioma, (2) FNH, (3) Hepatic Adenoma, and (4) HCC.',
    back: '1) Hemangioma: Peripheral nodular discontinuous arterial enhancement with progressive CENTRIPETAL fill-in on delayed phases. 2) FNH: Homogeneous arterial hyperenhancement + CENTRAL SCAR + RETAINS Eovist contrast on hepatobiliary phase (benign → observe!). 3) Adenoma: Arterial enhancement, NO central scar, DARK/WASHOUT on Eovist delayed phase (OCPs → resect ≥5 cm or any male!). 4) HCC (LI-RADS 5): Arterial hyperenhancement + PORTAL VENOUS WASHOUT + enhancing pseudocapsule in a cirrhotic liver!',
    pearl: 'Never biopsy a classic cavernous hemangioma or LI-RADS 5 HCC — imaging is diagnostic and biopsy risks severe bleeding or needle-tract seeding!'
  },
  {
    id: 'fc-rad-05',
    domain: 'peds_thoracic',
    tag: 'Radiology / Intussusception Imaging',
    front: 'What is the diagnostic test of choice (and its classic sign) for pediatric ileocolic intussusception, what is the therapeutic sign on enema, and what are the absolute contraindications to pneumatic reduction?',
    back: 'Diagnostic test of choice = Abdominal ULTRASOUND showing the "TARGET" or "DONUT" sign (concentric alternating echogenic/hypoechoic bowel rings in RLQ, >98% sensitive!). Therapeutic pneumatic air enema reduces the "claw/coiled-spring" defect until air freely refluxes into the terminal ileum. Absolute contraindications to enema = PERITONITIS, HEMODYNAMIC INSTABILITY, or PNEUMOPERITONEUM (go straight to OR)!',
    pearl: 'In children >2–3 years old or with recurrent intussusception, suspect a pathologic lead point (Meckel diverticulum #1, Burkitt lymphoma, HSP, Peutz-Jeghers polyp)!'
  },
  {
    id: 'fc-rad-06',
    domain: 'endocrine',
    tag: 'Radiology / Adrenal Washout & Hounsfield Units',
    front: 'On CT/MRI of an adrenal incidentaloma, what non-contrast Hounsfield Unit (HU) cutoff and contrast washout thresholds identify a benign lipid-rich adenoma vs suspicious malignancy?',
    back: 'Non-contrast CT ≤10 HU = Benign lipid-rich adenoma (~98% specificity!). If >10 HU → Dedicated adrenal-protocol washout CT (15-min delay): Absolute washout ≥60% OR Relative washout ≥40% = Benign lipid-poor adenoma! Washout <60% absolute / <40% relative (or size ≥4–6 cm, irregular borders, necrosis) = Suspicious for Adrenocortical Carcinoma (ACC), Pheochromocytoma, or Metastasis!',
    pearl: 'Remember: On T2-weighted MRI, Pheochromocytoma glows brightly ("Lightbulb Sign")! Always rule out pheo biochemically BEFORE touching or biopsying any >10 HU adrenal lesion!'
  },
  {
    id: 'fc-rad-07',
    domain: 'colorectal',
    tag: 'Radiology / Rectal MRI Staging (CRM & EMVI)',
    front: 'What is the gold-standard imaging modality for local staging of rectal cancer (T/N stage & surgical margin), and what defines a threatened Circumferential Resection Margin (CRM)?',
    back: 'Dedicated high-resolution PELVIC MRI is the gold standard for local rectal cancer staging (T3/T4 depth, mesorectal lymph nodes, extramural vascular invasion [EMVI], and mesorectal fascia). A threatened/involved CRM = Tumor or suspicious mesorectal lymph node/deposit within ≤1 mm of the mesorectal fascia — strongly mandating neoadjuvant chemoradiation / Total Neoadjuvant Therapy (TNT) before TME!',
    pearl: 'Use Endorectal Ultrasound (ERUS) specifically when differentiating early cT1 vs cT2 tumors (deciding if transanal local excision is an option); Pelvic MRI is superior for T3/T4, CRM, and lateral pelvic nodes!'
  },
  {
    id: 'fc-rad-08',
    domain: 'vascular',
    tag: 'Radiology / Carotid Duplex PSV Thresholds',
    front: 'What Internal Carotid Artery Peak Systolic Velocity (PSV) threshold on Duplex Ultrasound corresponds to ≥70% ICA stenosis (NASCET criteria), and when is CTA/MRA indicated?',
    back: 'SRU Consensus Duplex Criteria: <50% stenosis = PSV <125 cm/s | 50–69% stenosis = PSV 125–230 cm/s (ICA/CCA ratio 2.0–4.0) | ≥70% stenosis (to near-occlusion) = PSV >230 cm/s (ICA/CCA ratio >4.0, EDV >100 cm/s)! Obtain confirmatory CTA/MRA when duplex is equivocal, heavily calcified, shows suspected near-occlusion ("string sign"), or to map arch/intracranial anatomy for TCAR/stenting.',
    pearl: 'Watch out for "False High PSV" on the contralateral ICA when one ICA is 100% occluded (compensatory hyperdynamic flow elevates velocity!).'
  },
  {
    id: 'fc-rad-09',
    domain: 'hpb',
    tag: 'Radiology / MRCP vs ERCP & Mirizzi',
    front: 'What is Mirizzi Syndrome, how is it recognized on MRCP/imaging, and why is recognizing it preoperatively critical before laparoscopic cholecystectomy?',
    back: 'Mirizzi Syndrome = Extrinsic compression (Type I) or cholecystobiliary fistula erosion (Types II–IV) of the common hepatic duct by a large gallstone impacted in the gallbladder neck / Hartmann pouch! Imaging shows a large impacted infundibular stone + dilated intrahepatic/proximal CHD WITH a NORMAL-caliber distal CBD! Critical surgical trap: Severe obliteration of the hepatocystic triangle carries an extreme risk of catastrophic CBD transection — perform open/bailout subtotal cholecystectomy (± choledochoplasty or Roux-en-Y HJ for large fistulas) and rule out gallbladder cancer!',
    pearl: 'Mirizzi = Impacted Hartmann pouch stone + dilated proximal CHD + NORMAL distal CBD! Always check CA 19-9 / biopsy wall because ~5–28% harbor occult gallbladder carcinoma!'
  },
  {
    id: 'fc-rad-10',
    domain: 'peds_thoracic',
    tag: 'Radiology / Solitary Pulmonary Nodule (Fleischner)',
    front: 'Which radiographic features of a Solitary Pulmonary Nodule (SPN) strongly suggest BENIGN vs MALIGNANT etiology, and what is the gold-standard FIRST step when a new SPN is found?',
    back: 'FIRST step = ALWAYS compare with PRIOR CHEST IMAGING (a solid nodule unchanged in size for ≥2 years is benign and needs NO further workup!). Benign calcifications: Diffuse, Central, Laminar/concentric (granuloma), or "Popcorn" (hamartoma) — plus intralesional fat. Malignant features: Spiculated/corona radiata borders, upper lobe location, >8 mm solid growth, eccentric/stippled calcification, volume doubling time 30–400 days!',
    pearl: 'Classic ABSITE Benign SPN Calcifications: "Popcorn" = Pulmonary Hamartoma; Central/Laminar/Diffuse = Benign Granuloma (Histoplasma/TB). Eccentric or Stippled = Suspicious for Lung Cancer!'
  }
];

