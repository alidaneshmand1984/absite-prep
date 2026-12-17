export const DOMAINS = [
  {
    id: 'trauma',
    name: 'Trauma & Surgical Critical Care',
    short: 'Trauma & SCC',
    weight: 14,
    description: 'ATLS resuscitation, shock, burns, solid organ injury, ARDS, TEG, and ICU hemodynamics.'
  },
  {
    id: 'alimentary',
    name: 'Alimentary Tract (Foregut & SB)',
    short: 'Foregut & SB',
    weight: 12,
    description: 'Esophagus, stomach, PUD, GIST, bariatric complications, SBO, and mesenteric ischemia.'
  },
  {
    id: 'colorectal',
    name: 'Colorectal & Anorectal',
    short: 'Colorectal',
    weight: 11,
    description: 'Diverticulitis, colon & rectal oncology, IBD, volvulus, and benign/malignant anorectal disease.'
  },
  {
    id: 'hpb',
    name: 'Hepatobiliary & Pancreas',
    short: 'HPB',
    weight: 12,
    description: 'Biliary disease, Strasberg BDI, hepatic lesions, HCC, acute pancreatitis, IPMN, and PDAC.'
  },
  {
    id: 'endocrine',
    name: 'Endocrine Surgery',
    short: 'Endocrine',
    weight: 9,
    description: 'Thyroid malignancy, hyperparathyroidism, adrenal incidentaloma, pheochromocytoma, and MEN.'
  },
  {
    id: 'breast_onc',
    name: 'Breast, Melanoma & Sarcoma',
    short: 'Breast & Onc',
    weight: 10,
    description: 'Breast cancer staging & axillary management, melanoma Breslow margins, and soft tissue sarcoma.'
  },
  {
    id: 'vascular',
    name: 'Vascular Surgery',
    short: 'Vascular',
    weight: 9,
    description: 'AAA & EVAR endoleaks, carotid disease, acute limb ischemia, compartment syndrome, and VTE.'
  },
  {
    id: 'hernia',
    name: 'Hernia, Abdominal Wall & SST',
    short: 'Hernia & SST',
    weight: 8,
    description: 'Groin anatomy & nerve injuries, minimally invasive hernia triangles, component separation, and NSTI.'
  },
  {
    id: 'peds_thoracic',
    name: 'Pediatric & Thoracic Surgery',
    short: 'Peds & Thoracic',
    weight: 8,
    description: 'Neonatal emergencies, malrotation, NEC, CDH, solitary pulmonary nodule, NSCLC, and empyema.'
  },
  {
    id: 'periop',
    name: 'Perioperative, Fluids & Stats',
    short: 'Periop & Stats',
    weight: 7,
    description: 'Fluids/electrolytes, nutrition, wound healing, SSI prophylaxis, cardiac risk, and biostatistics.'
  }
];

export const DOMAIN_MAP = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));
