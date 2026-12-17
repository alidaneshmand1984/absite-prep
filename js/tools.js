// ============================================================================
// ScalpelIQ — Interactive Surgical Calculators & High-Yield ABSITE Tables
// ============================================================================

export const REFERENCE_TABS = [
  {
    id: 'melanoma',
    label: 'Melanoma Margins',
    headers: ['Breslow Depth', 'Radial Margin', 'SLNB & Nodal Management'],
    rows: [
      ['Melanoma in situ', '0.5–1.0 cm', 'No SLNB indicated'],
      ['≤ 1.0 mm (T1a, no ulcer)', '1.0 cm', 'No SLNB if <0.8 mm non-ulcerated; consider/offer if ≥0.8 mm or ulcerated (T1b)'],
      ['1.01–2.0 mm (T2)', '1.0–2.0 cm', 'Offer SLNB (if + SLN → nodal US surveillance per MSLT-II, NOT routine CLND!)'],
      ['> 2.0 mm (T3–T4)', '2.0 cm', 'Offer SLNB + cross-sectional staging + adjuvant immunotherapy/BRAF-MEK if stage IIB–III']
    ]
  },
  {
    id: 'hinchey',
    label: 'Hinchey Diverticulitis',
    headers: ['Stage', 'CT / Operative Finding', 'First-Line Management'],
    rows: [
      ['Ia', 'Pericolic inflammation / phlegmon', 'Outpatient/inpatient antibiotics (selected healthy Ia may even avoid abx) + colonoscopy in 6–8 wks if not recent'],
      ['Ib', 'Pericolic abscess (<3 cm vs ≥3–4 cm)', '<3 cm: IV abx; ≥3–4 cm: IV abx + percutaneous CT-guided drainage + interval colonoscopy in 6–8 wks'],
      ['II', 'Pelvic, distant intra-abdominal, or retroperitoneal abscess', 'IV broad-spectrum abx + CT-guided percutaneous drainage + interval colonoscopy in 6–8 wks'],
      ['III', 'Generalized PURULENT peritonitis', 'Emergent OR: Sigmoid resection + Hartmann (or primary anastomosis + diverting loop ileostomy in stable select patients)'],
      ['IV', 'Generalized FECAL peritonitis', 'Emergent OR: Sigmoid colectomy + end colostomy (Hartmann procedure) + wide washout']
    ]
  },
  {
    id: 'strasberg',
    label: 'Strasberg BDI',
    headers: ['Type', 'Anatomic Injury', 'Definitive Management'],
    rows: [
      ['Type A', 'Cystic duct stump leak or accessory duct of Luschka (most common!)', 'ERCP sphincterotomy + biliary stent + percutaneous drain of biloma'],
      ['Type B / C', 'Occluded (B) or transected (C) aberrant right sectoral duct', 'B: Observe if asymptomatic; C: Drain + Roux-en-Y hepaticojejunostomy if major segment'],
      ['Type D', 'Lateral (partial <50%) injury to extrahepatic CBD/CHD', 'Small thermal-free: Primary suture over T-tube or ERCP stent + drain; Large/thermal → Roux-en-Y HJ'],
      ['Type E1–E5', 'Complete transection / circumferential stricture of CHD/CBD', 'Wide perihepatic drains + transfer to HPB surgeon → Tension-free Roux-en-Y hepaticojejunostomy']
    ]
  },
  {
    id: 'shock',
    label: 'Shock Profiles',
    headers: ['Shock Type', 'CVP / PCWP', 'Cardiac Output', 'SVR', 'Mixed Venous O2 (SvO2)'],
    rows: [
      ['Hypovolemic / Hemorrhagic', '↓ / ↓', '↓', '↑', '↓ (increased O2 extraction)'],
      ['Cardiogenic', '↑ / ↑', '↓', '↑', '↓'],
      ['Distributive (Early Septic)', '↓ / ↓', '↑ (hyperdynamic)', '↓', '↑ (impaired cellular extraction)'],
      ['Neurogenic (≥T6 SCI)', '↓ / ↓', '↓ (with BRADYCARDIA)', '↓', '↓'],
      ['Obstructive (Tamponade / Tension PTX)', '↑ (equalized!) / ↑', '↓', '↑', '↓']
    ]
  },
  {
    id: 'neck',
    label: 'Neck Zones',
    headers: ['Zone', 'Anatomic Borders', 'Key Structures & Modern Workup'],
    rows: [
      ['Zone I', 'Clavicles / sternal notch → Cricoid cartilage', 'Subclavian vessels, aortic arch, thoracic duct, apex of lung, trachea, esophagus (highest mortality). Hard signs → OR (median sternotomy/thoracotomy); Stable → CTA neck/chest'],
      ['Zone II', 'Cricoid cartilage → Angle of mandible', 'Carotid A, IJV, larynx, trachea, pharynx/esophagus (most common, easiest open exposure via anterior SCM). Hard signs → OR; Stable → CTA ("no-zone" approach)'],
      ['Zone III', 'Angle of mandible → Base of skull', 'Distal ICA, vertebral A, cranial nerves IX–XII, pharynx. Difficult surgical access → CTA + endovascular angioembolization/stenting if stable']
    ]
  }
];

export const TEG_PRESETS = [
  {
    id: 'r-high',
    param: 'Prolonged R Time (>9 min)',
    meaning: 'Delayed clot initiation — Coagulation factor deficiency (or heparin effect)',
    treatment: 'Fresh Frozen Plasma (FFP) — 2–4 units (or Protamine if heparinase-TEG corrects R time)',
    normal: 'Normal R: 4–9 min'
  },
  {
    id: 'k-alpha',
    param: 'Prolonged K (>3 min) / Low α-Angle (<55°)',
    meaning: 'Slow fibrin polymerization & cross-linking — Hypofibrinogenemia',
    treatment: 'Cryoprecipitate (10-pack / 1–2 pools) or Fibrinogen concentrate (target fibrinogen >150–200 mg/dL)',
    normal: 'Normal K: 1–3 min · α: 55–78°'
  },
  {
    id: 'ma-low',
    param: 'Decreased Maximum Amplitude (MA <50 mm)',
    meaning: 'Weak final clot strength — Thrombocytopenia or platelet dysfunction (80% platelet, 20% fibrin)',
    treatment: 'Platelets (1 apheresis pack) ± DDAVP (0.3 µg/kg if uremic/antiplatelet dysfunction)',
    normal: 'Normal MA: 51–69 mm'
  },
  {
    id: 'ly30-high',
    param: 'Elevated LY30 (>3% at 30 min)',
    meaning: 'Hyperfibrinolysis — Rapid premature breakdown of formed clot',
    treatment: 'Tranexamic Acid (TXA): 1 g IV over 10 min, then 1 g IV over 8 hours (give <3 hrs from injury)',
    normal: 'Normal LY30: 0–3%'
  }
];

export function renderToolsView(container, toolState, onUpdateState) {
  const activeRef = toolState.refTab || 'melanoma';
  const activeTeg = toolState.tegId || 'r-high';

  // Parkland calculations
  const wt = Math.max(1, Number(toolState.burnWeight) || 80);
  const tbsa = Math.min(100, Math.max(1, Number(toolState.burnTbsa) || 35));
  const hrsSince = Math.min(7.5, Math.max(0, Number(toolState.burnHours) || 1));
  const preFluid = Math.max(0, Number(toolState.burnGiven) || 0);
  const burnType = toolState.burnType || 'adult';

  const mult = burnType === 'aba' ? 2 : burnType === 'peds' ? 3 : 4;
  const total24 = Math.round(mult * wt * tbsa);
  const first8Total = Math.round(total24 / 2);
  const remainingFirst8 = Math.max(0, first8Total - preFluid);
  const hrsLeftFirst8 = Math.max(0.5, 8 - hrsSince);
  const rateFirst8 = Math.round(remainingFirst8 / hrsLeftFirst8);
  const rateNext16 = Math.round((total24 / 2) / 16);
  const uopTarget =
    burnType === 'electrical'
      ? `${Math.round(wt * 1.0)}–${Math.round(wt * 1.5)} mL/hr (1–1.5 mL/kg/hr)`
      : burnType === 'peds'
        ? `${Math.round(wt * 1.0)} mL/hr (1 mL/kg/hr)`
        : `${Math.round(wt * 0.5)} mL/hr (0.5 mL/kg/hr)`;

  // Child-Pugh calculations
  const cp = toolState.cp || { bili: 1, alb: 1, inr: 1, ascites: 1, enceph: 1 };
  const cpScore = cp.bili + cp.alb + cp.inr + cp.ascites + cp.enceph;
  const cpClass = cpScore <= 6 ? 'A' : cpScore <= 9 ? 'B' : 'C';
  const cpMortality = cpClass === 'A' ? '~10%' : cpClass === 'B' ? '~30%' : '~76–82%';
  const cpAdvice =
    cpClass === 'A'
      ? 'Elective abdominal/hepatic surgery generally well tolerated if no significant portal hypertension (FLR ≥40%).'
      : cpClass === 'B'
        ? 'High perioperative morbidity (~30% mortality) — optimize ascites/coagulopathy/nutrition first; avoid major hepatectomy (consider transplant for HCC).'
        : 'Prohibitively high mortality (~76–82%) — elective surgery is CONTRAINDICATED; pursue nonoperative or transplant pathways.';

  const tegObj = TEG_PRESETS.find((t) => t.id === activeTeg) || TEG_PRESETS[0];
  const refObj = REFERENCE_TABS.find((r) => r.id === activeRef) || REFERENCE_TABS[0];

  container.innerHTML = `
    <div class="page-header">
      <div>
        <div class="eyebrow">Ward &amp; Exam Utilities</div>
        <h1 class="page-title">Surgical Calculators &amp; Rapid Pearls</h1>
        <p class="page-lead">Interactive ABSITE scoring tools and high-yield classification tables — available 100% offline.</p>
      </div>
    </div>

    <div class="tools-grid">
      <!-- Burn Resuscitation Calculator -->
      <section class="surface surface-pad">
        <div class="vignette-meta">
          <h2 style="font-size:1.05rem;">Burn Resuscitation Calculator</h2>
          <span class="tag tag-teal">ATLS / ABA</span>
        </div>
        <div class="form-group">
          <label class="form-label" for="burn-type">Formula / Patient Profile</label>
          <select id="burn-type" class="select-input">
            <option value="adult" ${burnType === 'adult' ? 'selected' : ''}>Classic Parkland (4 mL/kg/%TBSA — Adult)</option>
            <option value="aba" ${burnType === 'aba' ? 'selected' : ''}>ABA Adult Thermal (2 mL/kg/%TBSA — Modern Start)</option>
            <option value="peds" ${burnType === 'peds' ? 'selected' : ''}>Pediatric Burn (3 mL/kg/%TBSA, &lt;14 yrs)</option>
            <option value="electrical" ${burnType === 'electrical' ? 'selected' : ''}>High-Voltage Electrical (4 mL/kg/%TBSA)</option>
          </select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="form-group" style="margin-bottom:10px;">
            <label class="form-label" for="burn-weight">Weight (kg)</label>
            <input id="burn-weight" type="number" min="3" max="250" value="${wt}" class="text-input mono">
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label class="form-label" for="burn-tbsa">2nd/3rd° TBSA (%)</label>
            <input id="burn-tbsa" type="number" min="1" max="100" value="${tbsa}" class="text-input mono">
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="burn-hours">Hours Since Burn</label>
            <input id="burn-hours" type="number" min="0" max="7.5" step="0.5" value="${hrsSince}" class="text-input mono">
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="burn-given">Pre-hospital LR (mL)</label>
            <input id="burn-given" type="number" min="0" max="15000" step="100" value="${preFluid}" class="text-input mono">
          </div>
        </div>
        <div class="calc-result-box" id="burn-results-box">
          <div>
            <div class="calc-stat-label">Total 24h LR</div>
            <div class="calc-stat-val" id="burn-out-total">${total24.toLocaleString()} mL</div>
          </div>
          <div>
            <div class="calc-stat-label" id="burn-out-8h-label">Next ${hrsLeftFirst8}h Rate (First 8h)</div>
            <div class="calc-stat-val" id="burn-out-8h">${rateFirst8.toLocaleString()} mL/hr</div>
          </div>
          <div>
            <div class="calc-stat-label">Hours 8–24 Rate</div>
            <div class="calc-stat-val" id="burn-out-16h">${rateNext16.toLocaleString()} mL/hr</div>
          </div>
          <div>
            <div class="calc-stat-label">Titrate to UOP</div>
            <div class="calc-stat-val" id="burn-out-uop" style="font-size:0.9rem;">${uopTarget}</div>
          </div>
        </div>
      </section>

      <!-- Child-Pugh Surgical Risk Calculator -->
      <section class="surface surface-pad">
        <div class="vignette-meta">
          <h2 style="font-size:1.05rem;">Child-Pugh &amp; Abdominal Surgery Risk</h2>
          <span class="tag ${cpClass === 'A' ? 'tag-vital' : cpClass === 'B' ? 'tag-amber' : 'tag-crimson'}">Class ${cpClass} (${cpScore} pts)</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="form-group" style="margin-bottom:8px;">
            <label class="form-label" for="cp-bili">Total Bilirubin</label>
            <select id="cp-bili" class="select-input">
              <option value="1" ${cp.bili === 1 ? 'selected' : ''}>&lt; 2.0 mg/dL (+1)</option>
              <option value="2" ${cp.bili === 2 ? 'selected' : ''}>2.0–3.0 mg/dL (+2)</option>
              <option value="3" ${cp.bili === 3 ? 'selected' : ''}>&gt; 3.0 mg/dL (+3)</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom:8px;">
            <label class="form-label" for="cp-alb">Serum Albumin</label>
            <select id="cp-alb" class="select-input">
              <option value="1" ${cp.alb === 1 ? 'selected' : ''}>&gt; 3.5 g/dL (+1)</option>
              <option value="2" ${cp.alb === 2 ? 'selected' : ''}>2.8–3.5 g/dL (+2)</option>
              <option value="3" ${cp.alb === 3 ? 'selected' : ''}>&lt; 2.8 g/dL (+3)</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom:8px;">
            <label class="form-label" for="cp-inr">INR</label>
            <select id="cp-inr" class="select-input">
              <option value="1" ${cp.inr === 1 ? 'selected' : ''}>&lt; 1.7 (+1)</option>
              <option value="2" ${cp.inr === 2 ? 'selected' : ''}>1.7–2.2 (+2)</option>
              <option value="3" ${cp.inr === 3 ? 'selected' : ''}>&gt; 2.2 (+3)</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom:8px;">
            <label class="form-label" for="cp-ascites">Ascites</label>
            <select id="cp-ascites" class="select-input">
              <option value="1" ${cp.ascites === 1 ? 'selected' : ''}>None (+1)</option>
              <option value="2" ${cp.ascites === 2 ? 'selected' : ''}>Mild / Diuretic-controlled (+2)</option>
              <option value="3" ${cp.ascites === 3 ? 'selected' : ''}>Moderate–Severe / Refractory (+3)</option>
            </select>
          </div>
        </div>
        <div class="form-group" style="margin-bottom:10px;">
          <label class="form-label" for="cp-enceph">Hepatic Encephalopathy</label>
          <select id="cp-enceph" class="select-input">
            <option value="1" ${cp.enceph === 1 ? 'selected' : ''}>None (+1)</option>
            <option value="2" ${cp.enceph === 2 ? 'selected' : ''}>Grade 1–2 (+2)</option>
            <option value="3" ${cp.enceph === 3 ? 'selected' : ''}>Grade 3–4 (+3)</option>
          </select>
        </div>
        <div class="calc-result-box">
          <div>
            <div class="calc-stat-label">Child-Pugh Class</div>
            <div class="calc-stat-val">Class ${cpClass} (${cpScore}/15)</div>
          </div>
          <div>
            <div class="calc-stat-label">Abdominal Surgery Mortality</div>
            <div class="calc-stat-val">${cpMortality}</div>
          </div>
          <div style="grid-column:1 / -1;font-size:0.83rem;color:var(--ink-primary);line-height:1.45;">
            ${cpAdvice}
          </div>
        </div>
      </section>
    </div>

    <!-- Interactive TEG Decision Matrix -->
    <section class="surface surface-pad" style="margin-top:16px;">
      <div class="vignette-meta">
        <div>
          <h2 style="font-size:1.05rem;">TEG-Guided Transfusion Matrix</h2>
          <p style="font-size:0.83rem;color:var(--ink-secondary);margin-top:3px;">Tap an abnormal TEG parameter to drill the exact coagulopathy and targeted blood product.</p>
        </div>
        <span class="tag tag-amber">Trauma Bay Must-Know</span>
      </div>
      <div class="domain-chips">
        ${TEG_PRESETS.map((t) => `
          <button class="chip ${t.id === activeTeg ? 'selected' : ''}" data-teg="${t.id}">${t.param}</button>
        `).join('')}
      </div>
      <div class="bottom-line-callout" style="margin-top:14px;margin-bottom:0;">
        <div class="bottom-line-label">${tegObj.normal}</div>
        <div class="bottom-line-text">${tegObj.treatment}</div>
        <p style="font-size:0.86rem;color:var(--ink-secondary);margin-top:5px;"><strong>Pathophysiology:</strong> ${tegObj.meaning}</p>
      </div>
    </section>

    <!-- High-Yield ABSITE Reference Tables -->
    <section class="surface surface-pad" style="margin-top:16px;">
      <div class="vignette-meta" style="margin-bottom:10px;">
        <h2 style="font-size:1.05rem;">ABSITE High-Yield Classification Tables</h2>
        <span class="tag">Rapid Review</span>
      </div>
      <div class="domain-chips" style="margin-top:0;margin-bottom:14px;">
        ${REFERENCE_TABS.map((r) => `
          <button class="chip ${r.id === activeRef ? 'selected' : ''}" data-reftab="${r.id}">${r.label}</button>
        `).join('')}
      </div>
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr>${refObj.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${refObj.rows.map((row) => `
              <tr>${row.map((cell, idx) => idx === 0 ? `<td><strong>${cell}</strong></td>` : `<td>${cell}</td>`).join('')}</tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  // Live in-place burn calculator updates (no DOM re-render -> never swallows clicks on other buttons)
  const recalcBurnInPlace = () => {
    const bType = container.querySelector('#burn-type')?.value || 'adult';
    const bWt = Math.max(1, Number(container.querySelector('#burn-weight')?.value) || 80);
    const bTbsa = Math.min(100, Math.max(1, Number(container.querySelector('#burn-tbsa')?.value) || 35));
    const bHrs = Math.min(7.5, Math.max(0, Number(container.querySelector('#burn-hours')?.value) || 0));
    const bGiven = Math.max(0, Number(container.querySelector('#burn-given')?.value) || 0);

    toolState.burnType = bType;
    toolState.burnWeight = bWt;
    toolState.burnTbsa = bTbsa;
    toolState.burnHours = bHrs;
    toolState.burnGiven = bGiven;

    const m = bType === 'aba' ? 2 : bType === 'peds' ? 3 : 4;
    const tot = Math.round(m * bWt * bTbsa);
    const rem8 = Math.max(0, Math.round(tot / 2) - bGiven);
    const hLeft = Math.max(0.5, 8 - bHrs);
    const r8 = Math.round(rem8 / hLeft);
    const r16 = Math.round((tot / 2) / 16);
    const uop =
      bType === 'electrical'
        ? `${Math.round(bWt * 1.0)}–${Math.round(bWt * 1.5)} mL/hr (1–1.5 mL/kg/hr)`
        : bType === 'peds'
          ? `${Math.round(bWt * 1.0)} mL/hr (1 mL/kg/hr)`
          : `${Math.round(bWt * 0.5)} mL/hr (0.5 mL/kg/hr)`;

    const elTot = container.querySelector('#burn-out-total');
    const elLbl = container.querySelector('#burn-out-8h-label');
    const elR8 = container.querySelector('#burn-out-8h');
    const elR16 = container.querySelector('#burn-out-16h');
    const elUop = container.querySelector('#burn-out-uop');
    if (elTot) elTot.textContent = `${tot.toLocaleString()} mL`;
    if (elLbl) elLbl.textContent = `Next ${hLeft}h Rate (First 8h)`;
    if (elR8) elR8.textContent = `${r8.toLocaleString()} mL/hr`;
    if (elR16) elR16.textContent = `${r16.toLocaleString()} mL/hr`;
    if (elUop) elUop.textContent = uop;
  };

  ['burn-type', 'burn-weight', 'burn-tbsa', 'burn-hours', 'burn-given'].forEach((id) => {
    const el = container.querySelector(`#${id}`);
    if (!el) return;
    el.addEventListener('input', recalcBurnInPlace);
    el.addEventListener('change', recalcBurnInPlace);
  });

  ['bili', 'alb', 'inr', 'ascites', 'enceph'].forEach((field) => {
    const el = container.querySelector(`#cp-${field}`);
    if (!el) return;
    el.addEventListener('change', () => {
      onUpdateState({ cp: { ...cp, [field]: Number(el.value) } });
    });
  });

  container.querySelectorAll('[data-teg]').forEach((btn) => {
    btn.addEventListener('click', () => onUpdateState({ tegId: btn.dataset.teg }));
  });
  container.querySelectorAll('[data-reftab]').forEach((btn) => {
    btn.addEventListener('click', () => onUpdateState({ refTab: btn.dataset.reftab }));
  });
}
