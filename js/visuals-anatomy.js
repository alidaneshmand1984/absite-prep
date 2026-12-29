// ============================================================================
// ScalpelIQ — 12 High-Yield Surgical Anatomy SVG Plates
// Unlabeled in exam view; landmark callouts illuminate after answer reveal.
// ============================================================================

function wrapLabel(text, maxChars = 22) {
  if (text.length <= maxChars || !text.includes(' ')) return [text];
  const mid = Math.floor(text.length / 2);
  let best = -1;
  let bestDist = Infinity;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ' ') {
      const dist = Math.abs(i - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
  }
  if (best <= 0) return [text];
  return [text.slice(0, best), text.slice(best + 1)];
}

function callout(x1, y1, x2, y2, text, color = '#F8FAFC', anchor = 'start') {
  const lines = wrapLabel(text, 22);
  const estW = Math.max(...lines.map((l) => l.length * 6.5));
  const lineH = 13;
  const totalH = (lines.length - 1) * lineH;

  let tx;
  let textLeft;
  let textRight;

  if (anchor === 'end') {
    tx = Math.min(548, Math.max(12 + estW, x2 - 6));
    textLeft = tx - estW;
    textRight = tx;
  } else if (anchor === 'middle') {
    tx = Math.max(12 + estW / 2, Math.min(548 - estW / 2, x2));
    textLeft = tx - estW / 2;
    textRight = tx + estW / 2;
  } else {
    tx = Math.max(12, Math.min(548 - estW, x2 + 6));
    textLeft = tx;
    textRight = tx + estW;
  }

  const ty = Math.max(18, Math.min(324 - totalH, y2));

  let lx2;
  let ly2 = ty;
  if (x1 < textLeft - 7) {
    lx2 = textLeft - 5;
  } else if (x1 > textRight + 7) {
    lx2 = textRight + 5;
  } else {
    lx2 = Math.max(textLeft + 6, Math.min(textRight - 6, x1));
    ly2 = y1 < ty ? ty - 11 : ty + totalH + 6;
  }

  const tspans = lines
    .map((ln, idx) => `<tspan x="${tx.toFixed(1)}" dy="${idx === 0 ? 0 : lineH}">${ln}</tspan>`)
    .join('');

  return `
    <g class="svg-callout">
      <line x1="${x1}" y1="${y1}" x2="${lx2.toFixed(1)}" y2="${ly2.toFixed(1)}" stroke="${color}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.9"/>
      <circle cx="${x1}" cy="${y1}" r="3.2" fill="${color}"/>
      <text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" fill="${color}" font-family="'Plus Jakarta Sans',sans-serif" font-size="11" font-weight="600" text-anchor="${anchor}" paint-order="stroke" stroke="#090F16" stroke-width="3.6" stroke-linejoin="round">${tspans}</text>
    </g>
  `;
}

function examArrow(x1, y1, x2, y2) {
  return `
    <g class="exam-pointer">
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FACC15" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="${x2}" cy="${y2}" r="4.5" fill="#FACC15"/>
    </g>
  `;
}

export const ANATOMY_PLATES = {
  // 1. Hepatocystic Triangle & Replaced Right Hepatic Artery (posterior to PV/CBD)
  'anat-hepatocystic-rrha': {
    modality: 'Surgical Anatomy · Porta Hepatis',
    caption: 'Anterior view of hepatocystic triangle and aberrant arterial supply from SMA',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hepatocystic triangle and replaced right hepatic artery diagram">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Liver inferior edge -->
          <path d="M40 20 Q200 10 380 32 Q470 46 520 75 L520 20 Z" fill="#5C2626" opacity="0.72"/>
          <path d="M40 20 Q200 72 340 80 Q440 84 520 75 L520 20 Z" fill="#6E2E2E" opacity="0.55"/>
          <!-- Portal vein (deep posterior blue) -->
          <path d="M250 325 C255 250 265 180 268 118 L242 78 M268 118 L315 76" fill="none" stroke="#2563EB" stroke-width="22" stroke-linecap="round" opacity="0.65"/>
          <!-- Replaced Right Hepatic Artery arising from SMA, running POSTERIOR/LATERAL to PV & CBD -->
          <path d="M292 328 C312 272 318 220 296 175 C276 135 288 100 322 72" fill="none" stroke="#EF4444" stroke-width="7.5" stroke-linecap="round"/>
          <!-- Proper hepatic artery & Left hepatic artery (anterior-medial to PV) -->
          <path d="M225 322 C230 250 232 195 235 128 C236 105 224 85 208 66" fill="none" stroke="#DC2626" stroke-width="7" stroke-linecap="round"/>
          <!-- Gallbladder -->
          <path d="M368 92 C412 84 446 112 436 154 C428 188 386 196 364 176 C348 162 340 132 368 92 Z" fill="#15803D" stroke="#4ADE80" stroke-width="2"/>
          <!-- Cystic duct & CHD/CBD (bright biliary green) -->
          <path d="M352 162 C332 178 308 188 286 194" fill="none" stroke="#22C55E" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M286 80 L286 298" fill="none" stroke="#16A34A" stroke-width="10" stroke-linecap="round"/>
          <path d="M286 112 L252 72 M286 112 L322 74" fill="none" stroke="#16A34A" stroke-width="7.5" stroke-linecap="round"/>
          <!-- Cystic artery branching from replaced RHA -->
          <path d="M298 134 C324 132 346 136 366 130" fill="none" stroke="#F87171" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Hepatocystic triangle highlight -->
          <polygon points="290,94 358,108 352,158 290,190" fill="#FACC15" opacity="0.11" stroke="#FACC15" stroke-width="1.2" stroke-dasharray="4 3"/>
          ${!showLabels ? examArrow(382, 232, 314, 212) : ''}
          ${showLabels ? `
            ${callout(312, 212, 382, 236, 'Replaced RHA (from SMA)', '#FCA5A5', 'start')}
            ${callout(324, 134, 396, 200, 'Cystic Artery (branch of rRHA)', '#F87171', 'start')}
            ${callout(286, 155, 168, 152, 'Common Hepatic Duct', '#4ADE80', 'end')}
            ${callout(234, 185, 158, 198, 'Proper Hepatic / LHA (Celiac)', '#FCA5A5', 'end')}
            ${callout(260, 265, 160, 268, 'Portal Vein (posterior)', '#93C5FD', 'end')}
            ${callout(406, 125, 456, 118, 'Gallbladder', '#86EFAC', 'start')}
            ${callout(325, 114, 444, 68, 'Hepatocystic Triangle', '#FDE047', 'start')}
          ` : `
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">R ◀ ANTERIOR PORTA HEPATIS ▶ L</text>
          `}
        </svg>
      `;
    }
  },

  // 2. Couinaud Liver Segments & Cantlie Line (Middle Hepatic Vein)
  'anat-couinaud-liver': {
    modality: 'Surgical Anatomy · Couinaud Liver Segments',
    caption: 'Anterior surgical view illustrating portal bifurcation, hepatic veins, and Cantlie line',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Couinaud liver segments and Cantlie line diagram">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- IVC behind liver -->
          <rect x="276" y="24" width="28" height="288" rx="8" fill="#1D4ED8" opacity="0.55"/>
          <!-- Liver silhouette -->
          <path d="M90 142 C96 74 166 44 268 46 C348 48 432 70 468 104 C484 120 472 152 436 168 C392 188 338 202 292 222 C240 246 184 282 132 272 C92 264 84 206 90 142 Z" fill="#7C2D2D" stroke="#B91C1C" stroke-width="2" opacity="0.88"/>
          <!-- Three Hepatic Veins dividing vertical planes -->
          <path d="M286 58 C242 98 188 158 144 246" fill="none" stroke="#60A5FA" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M292 58 C294 114 298 168 300 222" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M298 58 C346 84 388 118 424 166" fill="none" stroke="#60A5FA" stroke-width="5.5" stroke-linecap="round"/>
          <!-- Portal vein transverse plane (horizontal division) -->
          <path d="M102 168 C195 162 290 158 446 144" fill="none" stroke="#A78BFA" stroke-width="3.5" stroke-dasharray="6 4" opacity="0.85"/>
          <!-- Falciform ligament -->
          <path d="M352 60 L368 184" fill="none" stroke="#E2E8F0" stroke-width="2.5" stroke-dasharray="4 3"/>
          <!-- Gallbladder fossa -->
          <ellipse cx="298" cy="232" rx="16" ry="22" fill="#16A34A" stroke="#4ADE80" stroke-width="1.8"/>
          <!-- Target Tumor Lesion in Segment IVb / II-III? Let's place lesion in Segment II/III (Left Lateral Section) OR Segment VIII/IVa -> Place lesion clearly in Segment IVb right next to Cantlie line or Segment VI! Let's put tumor clearly in Segment II/III vs VIII: let's mark Cantlie line with dashed highlight & lesion in Segment VII/VIII or IVa -->
          <circle cx="404" cy="116" r="14" fill="#FACC15" opacity="0.28" stroke="#FACC15" stroke-width="2.2"/>
          <circle cx="404" cy="116" r="5" fill="#FACC15"/>
          <!-- Cantlie Line emphasis -->
          <line x1="292" y1="54" x2="298" y2="232" stroke="#FACC15" stroke-width="2" stroke-dasharray="5 4" opacity="0.85"/>
          ${!showLabels ? `
            ${examArrow(232, 294, 294, 204)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">R LOBE ◀ ANTERIOR LIVER ▶ L LOBE</text>
          ` : `
            <!-- Segment numbers -->
            <g fill="#F8FAFC" font-family="'JetBrains Mono',monospace" font-size="14" font-weight="700" text-anchor="middle">
              <text x="148" y="132">VII</text>
              <text x="234" y="118">VIII</text>
              <text x="326" y="116">IVa</text>
              <text x="404" y="102">II</text>
              <text x="136" y="216">VI</text>
              <text x="228" y="198">V</text>
              <text x="332" y="182">IVb</text>
              <text x="408" y="156">III</text>
            </g>
            ${callout(296, 200, 215, 294, 'Cantlie Line = Middle Hepatic Vein', '#FDE047', 'end')}
            ${callout(360, 128, 434, 224, 'Falciform Ligament (II/III vs IV)', '#E2E8F0', 'start')}
            ${callout(414, 116, 466, 62, 'Left Lateral Section (II/III)', '#FDE047', 'start')}
            ${callout(186, 178, 56, 296, 'Right Hepatic Vein', '#93C5FD', 'start')}
            ${callout(298, 242, 344, 296, 'GB Fossa → IVC Plane', '#4ADE80', 'start')}
          `}
        </svg>
      `;
    }
  },

  // 3. Laparoscopic Inguinal Preperitoneal Anatomy (Myopectineal Orifice — Right Groin)
  'anat-lap-inguinal': {
    modality: 'Surgical Anatomy · Laparoscopic TAPP/TEP (Right Groin)',
    caption: 'Posterior preperitoneal view of right myopectineal orifice, iliopubic tract, and danger triangles',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Laparoscopic inguinal hernia triangles of doom and pain">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Cooper Ligament (medial-inferior white band) -->
          <path d="M52 214 L238 190" stroke="#E2E8F0" stroke-width="11" stroke-linecap="round" opacity="0.82"/>
          <!-- Iliopubic Tract (transverse horizon) -->
          <path d="M58 182 L512 154" stroke="#CBD5E1" stroke-width="6.5" stroke-linecap="round" opacity="0.88"/>
          <!-- Inferior Epigastric Vessels (rising medially from external iliac) -->
          <path d="M276 176 L248 34" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
          <path d="M284 176 L256 34" stroke="#3B82F6" stroke-width="5" stroke-linecap="round"/>
          <!-- External Iliac Artery & Vein (inside Triangle of Doom) -->
          <path d="M276 176 L262 326" stroke="#DC2626" stroke-width="13" stroke-linecap="round"/>
          <path d="M254 182 L238 326" stroke="#2563EB" stroke-width="14" stroke-linecap="round"/>
          <!-- Corona Mortis crossing Cooper ligament -->
          <path d="M244 202 C214 198 192 212 178 242" fill="none" stroke="#F87171" stroke-width="3.5" stroke-dasharray="4 2"/>
          <!-- Vas Deferens (medial-inferior from internal ring) -->
          <path d="M308 164 C282 210 218 258 158 310" fill="none" stroke="#F8FAFC" stroke-width="5.5" stroke-linecap="round"/>
          <!-- Gonadal / Spermatic Vessels (lateral-inferior from internal ring) -->
          <path d="M312 164 C324 218 338 272 356 322" fill="none" stroke="#93C5FD" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M316 164 C329 218 343 272 361 322" fill="none" stroke="#F87171" stroke-width="3" stroke-linecap="round"/>
          <!-- Triangle of Doom Fill (between Vas & Spermatic Vessels) -->
          <polygon points="310,168 196,308 352,308" fill="#EF4444" opacity="0.20" stroke="#F87171" stroke-width="1.5" stroke-dasharray="4 3"/>
          <!-- Triangle of Pain Fill (lateral to Spermatic Vessels, inferior to Iliopubic Tract) -->
          <polygon points="316,166 502,156 496,308 358,308" fill="#F59E0B" opacity="0.18" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="4 3"/>
          <!-- Nerves inside Triangle of Pain (LFCN, Femoral branch of GF, Femoral N) -->
          <path d="M474 176 L432 296" stroke="#FACC15" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M420 182 L392 302" stroke="#FDE047" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M376 196 L368 304" stroke="#FACC15" stroke-width="3.8" stroke-linecap="round"/>
          <!-- Internal Ring & Direct Space outlines -->
          <ellipse cx="310" cy="152" rx="22" ry="15" fill="none" stroke="#2DD4BF" stroke-width="2" stroke-dasharray="3 2"/>
          <ellipse cx="192" cy="144" rx="26" ry="18" fill="none" stroke="#2DD4BF" stroke-width="2" stroke-dasharray="3 2"/>
          <!-- Safe Tacking Zone banner (above iliopubic tract) -->
          <rect x="336" y="64" width="144" height="54" rx="8" fill="#10B981" opacity="0.13" stroke="#34D399" stroke-width="1.2" stroke-dasharray="4 3"/>
          ${!showLabels ? `
            ${examArrow(444, 240, 412, 224)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">MEDIAL (PUBIS) ◀ RIGHT GROIN ▶ LATERAL (ASIS)</text>
          ` : `
            ${callout(256, 86, 178, 56, 'Inferior Epigastric Vessels', '#FCA5A5', 'end')}
            ${callout(192, 134, 144, 96, 'Direct Space (Medial)', '#5EEAD4', 'end')}
            ${callout(310, 142, 342, 92, 'Indirect Ring (Lateral)', '#5EEAD4', 'start')}
            ${callout(138, 206, 110, 244, 'Cooper Ligament', '#E2E8F0', 'end')}
            ${callout(204, 206, 134, 278, 'Corona Mortis', '#FCA5A5', 'end')}
            ${callout(274, 266, 198, 318, 'Triangle of Doom (Ext. Iliac A/V)', '#FCA5A5', 'middle')}
            ${callout(438, 234, 492, 272, 'Triangle of Pain (LFCN/GF/Fem N)', '#FDE047', 'end')}
            ${callout(408, 88, 408, 44, 'SAFE Fixation Above Iliopubic Tract', '#6EE7B7', 'middle')}
          `}
        </svg>
      `;
    }
  },

  // 4. Retroperitoneal Trauma Hematoma Zones (I, II, III)
  'anat-rp-zones': {
    modality: 'Surgical Anatomy · Retroperitoneal Trauma Zones',
    caption: 'Anterior intraoperative view of retroperitoneal vascular zones I, II, and III',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Retroperitoneal trauma hematoma zones I, II, III">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Kidneys -->
          <ellipse cx="164" cy="144" rx="34" ry="52" fill="#7F1D1D" stroke="#F87171" stroke-width="1.8"/>
          <ellipse cx="396" cy="144" rx="34" ry="52" fill="#7F1D1D" stroke="#F87171" stroke-width="1.8"/>
          <!-- IVC (right = viewer left) & Aorta (left = viewer right) -->
          <path d="M256 30 L256 218 L206 286 M256 218 L302 286" fill="none" stroke="#2563EB" stroke-width="18" stroke-linecap="round" opacity="0.8"/>
          <path d="M294 30 L294 210 L234 292 M294 210 L344 292" fill="none" stroke="#DC2626" stroke-width="16" stroke-linecap="round" opacity="0.9"/>
          <!-- Left Renal Vein crossing ANTERIOR to Aorta -->
          <path d="M196 144 L256 144 M256 144 L364 144" fill="none" stroke="#60A5FA" stroke-width="10" stroke-linecap="round"/>
          <!-- Zone I (Central Midline) -->
          <rect x="224" y="34" width="108" height="178" rx="12" fill="#EF4444" opacity="0.18" stroke="#F87171" stroke-width="2" stroke-dasharray="5 3"/>
          <!-- Zone II (Flank / Perirenal bilateral) -->
          <rect x="108" y="72" width="102" height="148" rx="12" fill="#F59E0B" opacity="0.16" stroke="#FBBF24" stroke-width="2" stroke-dasharray="5 3"/>
          <rect x="346" y="72" width="102" height="148" rx="12" fill="#F59E0B" opacity="0.16" stroke="#FBBF24" stroke-width="2" stroke-dasharray="5 3"/>
          <!-- Zone III (Pelvic) -->
          <path d="M174 226 L384 226 L422 308 L138 308 Z" fill="#38BDF8" opacity="0.18" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5 3"/>
          <!-- Zone numbers always subtly visible or highlighted -->
          <g fill="#F8FAFC" font-family="'JetBrains Mono',monospace" font-size="18" font-weight="700" text-anchor="middle" opacity="0.9">
            <text x="278" y="92">I</text>
            <text x="158" y="98">II</text>
            <text x="398" y="98">II</text>
            <text x="280" y="276">III</text>
          </g>
          ${!showLabels ? `
            ${examArrow(440, 276, 362, 276)}
            <text x="16" y="328" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">R ◀ RETROPERITONEAL ZONES ▶ L</text>
          ` : `
            ${callout(278, 60, 358, 42, 'Zone I: ALWAYS Explore (Aorta/IVC)', '#FCA5A5', 'start')}
            ${callout(140, 148, 22, 148, 'Zone II (Renal): Selectively Watch Blunt', '#FDE047', 'start')}
            ${callout(338, 144, 456, 134, 'L Renal Vein (Ant. to Aorta)', '#93C5FD', 'start')}
            ${callout(344, 278, 422, 278, 'Zone III (Pelvis): IR Embo (Blunt!)', '#7DD3FC', 'start')}
            ${callout(218, 278, 26, 278, 'Penetrating III → Explore Iliacs', '#7DD3FC', 'start')}
          `}
        </svg>
      `;
    }
  },

  // 5. Axillary Lymph Node Dissection & Nerves
  'anat-axilla': {
    modality: 'Surgical Anatomy · Right Axillary Dissection',
    caption: 'Axillary boundaries showing axillary vein, long thoracic nerve, and thoracodorsal bundle',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Axillary dissection nerves and lymph node levels">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Chest wall / Serratus anterior (medial = right side of right axilla view) -->
          <path d="M354 88 C374 148 386 226 374 304 L490 304 L490 88 Z" fill="#7C2D12" opacity="0.45"/>
          <!-- Latissimus dorsi border (lateral = left side of view) -->
          <path d="M72 96 L154 96 C142 164 136 236 148 304 L72 304 Z" fill="#9A3412" opacity="0.45"/>
          <!-- Pectoralis minor (oblique muscle strap across medial-superior axilla) -->
          <path d="M312 46 L422 214 L366 234 L274 62 Z" fill="#991B1B" opacity="0.6" stroke="#F87171" stroke-width="1.5"/>
          <!-- Axillary Vein (superior boundary) -->
          <path d="M84 92 C192 84 316 74 472 64" fill="none" stroke="#2563EB" stroke-width="20" stroke-linecap="round"/>
          <!-- Subscapular -> Thoracodorsal Vein + Artery + Nerve (lateral wall to latissimus) -->
          <path d="M188 86 C184 148 164 218 152 292" fill="none" stroke="#60A5FA" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M196 86 C192 148 172 218 160 292" fill="none" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
          <!-- Long Thoracic Nerve of Bell (hugging medial chest wall / serratus anterior) -->
          <path d="M362 84 C368 152 374 222 368 296" fill="none" stroke="#FDE047" stroke-width="4.2" stroke-linecap="round"/>
          <!-- Intercostobrachial Nerve (transverse across middle axilla) -->
          <path d="M368 166 C298 158 228 152 142 146" fill="none" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5 3"/>
          <!-- Lymph Node Levels I, II, III -->
          <circle cx="238" cy="186" r="14" fill="#10B981" opacity="0.32" stroke="#34D399" stroke-width="1.6"/>
          <circle cx="332" cy="136" r="14" fill="#10B981" opacity="0.32" stroke="#34D399" stroke-width="1.6"/>
          <circle cx="408" cy="100" r="14" fill="#10B981" opacity="0.32" stroke="#34D399" stroke-width="1.6"/>
          ${!showLabels ? `
            ${examArrow(448, 224, 376, 224)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">LATERAL (LATISSIMUS) ◀ RIGHT AXILLA ▶ MEDIAL (CHEST WALL)</text>
          ` : `
            ${callout(248, 78, 176, 36, 'Axillary Vein (Superior Border)', '#93C5FD', 'end')}
            ${callout(178, 212, 16, 216, 'Thoracodorsal N (Latissimus)', '#FDE047', 'start')}
            ${callout(370, 228, 412, 246, 'Long Thoracic N (Serratus → Wing)', '#FDE047', 'start')}
            ${callout(266, 156, 248, 286, 'Intercostobrachial N (T2 Sensory)', '#FBBF24', 'middle')}
            ${callout(346, 184, 412, 186, 'Pec Minor (Divides Levels I–III)', '#FCA5A5', 'start')}
            <g fill="#6EE7B7" font-family="'JetBrains Mono',monospace" font-size="12" font-weight="700" text-anchor="middle">
              <text x="238" y="190">I</text>
              <text x="332" y="140">II</text>
              <text x="408" y="104">III</text>
            </g>
          `}
        </svg>
      `;
    }
  },

  // 6. Carotid Bifurcation & Cranial Nerves (CEA)
  'anat-carotid-cn': {
    modality: 'Surgical Anatomy · Left Carotid Endarterectomy',
    caption: 'Carotid bifurcation showing ICA, ECA, hypoglossal nerve (CN XII), ansa cervicalis, and vagus',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carotid bifurcation and cranial nerves">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- IJV retracted posteriorly (right in left neck) -->
          <path d="M358 32 C354 134 352 224 356 320" fill="none" stroke="#2563EB" stroke-width="24" opacity="0.65"/>
          <!-- Vagus Nerve (posterior between CCA/ICA & IJV) -->
          <path d="M326 32 C322 138 320 226 322 320" fill="none" stroke="#F59E0B" stroke-width="4.2"/>
          <!-- CCA -> ICA (posterior/lateral, NO branches) & ECA (anterior/medial, HAS branches) -->
          <path d="M266 322 L266 196" fill="none" stroke="#DC2626" stroke-width="20" stroke-linecap="round"/>
          <!-- ICA (posterolateral, smooth, no neck branches) -->
          <path d="M270 198 C294 166 300 108 294 34" fill="none" stroke="#DC2626" stroke-width="14" stroke-linecap="round"/>
          <!-- ECA (anteromedial, superior thyroid & occipital branches) -->
          <path d="M262 198 C236 164 232 108 234 34" fill="none" stroke="#EF4444" stroke-width="13" stroke-linecap="round"/>
          <!-- ECA Superior Thyroid Artery -->
          <path d="M242 162 C214 176 192 204 178 242" fill="none" stroke="#F87171" stroke-width="5.5" stroke-linecap="round"/>
          <!-- ECA Occipital Artery + Sternocleidomastoid sling looping CN XII -->
          <path d="M236 112 C272 104 316 98 358 76" fill="none" stroke="#F87171" stroke-width="5" stroke-linecap="round"/>
          <!-- Hypoglossal Nerve (CN XII) sweeping anteriorly across ICA & ECA! -->
          <path d="M322 66 C306 96 278 104 232 104 C186 104 146 92 114 78" fill="none" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
          <!-- Ansa Cervicalis descending off CN XII -->
          <path d="M254 104 C248 158 248 214 252 268" fill="none" stroke="#FDE047" stroke-width="2.6" stroke-dasharray="4 2"/>
          <!-- Digastric posterior belly (superior border) -->
          <path d="M132 42 L386 78" stroke="#9A3412" stroke-width="14" stroke-linecap="round" opacity="0.55"/>
          ${!showLabels ? `
            ${examArrow(178, 146, 214, 108)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">ANTERIOR ◀ LEFT NECK (CEA) ▶ POSTERIOR</text>
          ` : `
            ${callout(206, 104, 136, 136, 'Hypoglossal N (CN XII)', '#FDE047', 'end')}
            ${callout(250, 224, 152, 276, 'Ansa Cervicalis (can divide)', '#FDE047', 'end')}
            ${callout(296, 128, 396, 138, 'ICA (No Neck Branches)', '#FCA5A5', 'start')}
            ${callout(236, 140, 148, 178, 'ECA (Sup. Thyroid Branch)', '#FCA5A5', 'end')}
            ${callout(322, 212, 398, 212, 'Vagus N (CN X — Posterior)', '#FBBF24', 'start')}
            ${callout(356, 266, 398, 266, 'Internal Jugular Vein', '#93C5FD', 'start')}
            ${callout(314, 86, 398, 72, 'Occipital A. Sling', '#F87171', 'start')}
          `}
        </svg>
      `;
    }
  },

  // 7. Thyroid, RLN, EBSLN & Parathyroids (Posterior/Lateral Thyroidectomy View)
  'anat-thyroid-rln': {
    modality: 'Surgical Anatomy · Thyroidectomy Landmarks',
    caption: 'Medially retracted right thyroid lobe exposing RLN, inferior thyroid artery, and parathyroids',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thyroid recurrent laryngeal nerve and parathyroid anatomy">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Trachea rings (left of retracted lobe) -->
          <rect x="208" y="42" width="66" height="260" rx="14" fill="#334155" stroke="#64748B" stroke-width="2"/>
          <g stroke="#94A3B8" stroke-width="2" opacity="0.5">
            <line x1="214" y1="84" x2="268" y2="84"/>
            <line x1="214" y1="114" x2="268" y2="114"/>
            <line x1="214" y1="144" x2="268" y2="144"/>
            <line x1="214" y1="174" x2="268" y2="174"/>
            <line x1="214" y1="204" x2="268" y2="204"/>
            <line x1="214" y1="234" x2="268" y2="234"/>
            <line x1="214" y1="264" x2="268" y2="264"/>
          </g>
          <!-- Cricothyroid muscle (superior) -->
          <path d="M214 54 L274 54 L288 86 L214 86 Z" fill="#991B1B" opacity="0.6"/>
          <!-- Thyroid lobe retracted medially (viewer left) -->
          <path d="M126 112 C122 86 154 78 184 96 C214 114 218 196 196 232 C172 266 130 246 124 202 Z" fill="#9F1239" stroke="#FB7185" stroke-width="2" opacity="0.82"/>
          <!-- Superior Thyroid Artery + EBSLN near upper pole -->
          <path d="M168 28 L164 88" stroke="#DC2626" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M196 32 C188 54 198 66 224 72" fill="none" stroke="#FACC15" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Inferior Thyroid Artery crossing transversely from lateral -->
          <path d="M412 192 C354 188 308 186 206 182" fill="none" stroke="#EF4444" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Recurrent Laryngeal Nerve ascending in TE groove entering at cricothyroid joint (Ligament of Berry) -->
          <path d="M312 318 C298 256 290 198 282 146 C276 112 272 98 266 86" fill="none" stroke="#FACC15" stroke-width="4.8" stroke-linecap="round"/>
          <!-- Ligament of Berry highlight -->
          <ellipse cx="272" cy="112" rx="18" ry="12" fill="#E2E8F0" opacity="0.28" stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="3 2"/>
          <!-- Superior Parathyroid (4th pouch: POSTERIOR/LATERAL to RLN, superior to ITA) -->
          <ellipse cx="304" cy="146" rx="9" ry="7" fill="#D97706" stroke="#FDE047" stroke-width="1.8"/>
          <!-- Inferior Parathyroid (3rd pouch: ANTERIOR/MEDIAL to RLN, inferior to ITA) -->
          <ellipse cx="252" cy="218" rx="9" ry="7" fill="#D97706" stroke="#FDE047" stroke-width="1.8"/>
          ${!showLabels ? `
            ${examArrow(364, 144, 316, 146)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">MEDIAL (RETRACTED LOBE) ◀ RIGHT NECK ▶ LATERAL</text>
          ` : `
            ${callout(186, 56, 30, 52, 'EBSLN (Superior Pole → Pitch)', '#FDE047', 'start')}
            ${callout(274, 112, 342, 86, 'Ligament of Berry (RLN Entry)', '#E2E8F0', 'start')}
            ${callout(308, 146, 356, 136, 'Superior PT (4th Pouch · Post. to RLN)', '#FDE047', 'start')}
            ${callout(346, 188, 372, 188, 'Inferior Thyroid Artery', '#FCA5A5', 'start')}
            ${callout(252, 224, 344, 244, 'Inferior PT (3rd Pouch · Ant. to RLN)', '#FDE047', 'start')}
            ${callout(298, 286, 356, 294, 'Recurrent Laryngeal N (TE Groove)', '#FACC15', 'start')}
          `}
        </svg>
      `;
    }
  },

  // 8. Foregut / Gastric Conduit Arterial Blood Supply (Celiac Trunk)
  'anat-foregut-celiac': {
    modality: 'Surgical Anatomy · Gastric Arterial Supply',
    caption: 'Celiac trunk branches supplying the stomach — conduit preservation during esophagectomy',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gastric blood supply and right gastroepiploic artery">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Stomach silhouette -->
          <path d="M292 42 L292 84 C346 72 418 106 426 176 C432 238 378 286 292 282 C226 278 186 254 148 228 L128 248 L112 222 L152 192 C194 202 228 202 252 178 C272 156 266 112 262 84 L262 42 Z" fill="#7C2D2D" stroke="#F87171" stroke-width="2" opacity="0.58"/>
          <!-- Spleen -->
          <ellipse cx="472" cy="148" rx="34" ry="48" fill="#581C87" opacity="0.45" stroke="#A78BFA" stroke-width="1.5"/>
          <!-- Celiac Trunk origin -->
          <circle cx="232" cy="134" r="10" fill="#DC2626"/>
          <!-- Left Gastric Artery (up to lesser curve) -->
          <path d="M236 128 C252 98 264 82 280 96 C290 106 278 148 254 176" fill="none" stroke="#EF4444" stroke-width="5.5" stroke-linecap="round"/>
          <!-- Splenic Artery -> Left Gastroepiploic + Short Gastrics -->
          <path d="M240 134 C312 130 390 134 446 144" fill="none" stroke="#EF4444" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="6 3"/>
          <path d="M440 146 C428 196 404 246 352 276" fill="none" stroke="#F87171" stroke-width="4.5"/>
          <!-- Common Hepatic -> Proper Hepatic & GDA -> Right Gastroepiploic (HIGHLIGHTED!) -->
          <path d="M224 134 C194 136 174 146 154 142 L134 110" fill="none" stroke="#DC2626" stroke-width="6.5" stroke-linecap="round"/>
          <!-- GDA descending behind 1st duodenum -->
          <path d="M168 144 L168 238" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
          <!-- Right Gastric Artery -->
          <path d="M158 142 C178 166 206 186 244 184" fill="none" stroke="#F87171" stroke-width="3.8"/>
          <!-- Right Gastroepiploic Artery along greater curvature (BOLD BRIGHT CRIMSON/GOLD) -->
          <path d="M168 238 C206 278 272 296 354 278" fill="none" stroke="#FACC15" stroke-width="6.5" stroke-linecap="round"/>
          ${!showLabels ? `
            ${examArrow(254, 326, 266, 294)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">R ◀ STOMACH &amp; CELIAC ARCADES ▶ L</text>
          ` : `
            ${callout(266, 288, 284, 322, 'Right Gastroepiploic A. (Conduit Lifeblood!)', '#FDE047', 'start')}
            ${callout(168, 206, 124, 298, 'GDA (from Common Hepatic)', '#FCA5A5', 'end')}
            ${callout(262, 92, 344, 52, 'Left Gastric A. (Divided in Esophagectomy)', '#FCA5A5', 'start')}
            ${callout(138, 118, 112, 74, 'Proper Hepatic A.', '#FCA5A5', 'end')}
            ${callout(356, 134, 412, 82, 'Splenic A. (Posterior)', '#FCA5A5', 'start')}
            ${callout(448, 168, 456, 256, 'Short Gastrics & LGEA', '#E2E8F0', 'middle')}
          `}
        </svg>
      `;
    }
  },

  // 9. Colonic Arterial Supply & Watersheds (Griffith & Sudeck Points)
  'anat-colon-watershed': {
    modality: 'Surgical Anatomy · Colonic Watershed Zones',
    caption: 'SMA/IMA collateral circulation highlighting Marginal Artery of Drummond and watershed points',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Colonic arterial supply Griffith and Sudeck watershed points">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Colon Frame -->
          <path d="M138 264 L138 112 C138 82 162 74 202 74 L378 66 C418 66 432 82 432 114 L432 232 C432 268 382 284 328 286 L296 318" fill="none" stroke="#475569" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" opacity="0.52"/>
          <!-- Marginal Artery of Drummond hugging mesenteric border -->
          <path d="M158 258 L158 114 C158 96 174 92 204 92 L374 86 C402 86 410 96 410 116 L410 232 C410 254 368 266 322 268" fill="none" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>
          <!-- SMA Origin & Branches (Ileocolic, Right Colic, Middle Colic) -->
          <circle cx="268" cy="144" r="9" fill="#DC2626"/>
          <path d="M268 144 L276 90 M268 144 L162 152 M268 144 L162 236" fill="none" stroke="#DC2626" stroke-width="5.5" stroke-linecap="round"/>
          <!-- IMA Origin & Branches (Left Colic, Sigmoidal, Superior Rectal) -->
          <circle cx="294" cy="212" r="8" fill="#F87171"/>
          <path d="M294 212 L408 134 M294 212 L404 226 M294 212 L308 308" fill="none" stroke="#F87171" stroke-width="5" stroke-linecap="round"/>
          <!-- Griffith Point highlight (Splenic Flexure) -->
          <circle cx="424" cy="78" r="22" fill="#FACC15" opacity="0.24" stroke="#FACC15" stroke-width="2.2" stroke-dasharray="4 3"/>
          <!-- Sudeck Point highlight (Rectosigmoid Junction) -->
          <circle cx="332" cy="284" r="18" fill="#38BDF8" opacity="0.22" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/>
          ${!showLabels ? `
            ${examArrow(490, 52, 444, 70)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">R COLON (SMA) ◀ MESENTERIC ARCADES ▶ L COLON (IMA)</text>
          ` : `
            ${callout(426, 78, 398, 36, 'Griffith Point (Splenic Flexure · SMA/IMA)', '#FDE047', 'end')}
            ${callout(338, 286, 396, 306, 'Sudeck Point (Rectosigmoid)', '#7DD3FC', 'start')}
            ${callout(268, 144, 212, 128, 'SMA (Middle/Right/Ileocolic)', '#FCA5A5', 'end')}
            ${callout(294, 212, 214, 214, 'IMA (Left Colic/Sigmoid/Sup Rectal)', '#FCA5A5', 'end')}
            ${callout(410, 178, 448, 178, 'Marginal A. of Drummond', '#F87171', 'start')}
          `}
        </svg>
      `;
    }
  },

  // 10. Lower Extremity 4-Compartment Cross-Section & Two-Incision Fasciotomy
  'anat-calf-compartments': {
    modality: 'Surgical Anatomy · Mid-Calf Cross Section',
    caption: 'Right lower leg compartments and two-incision four-compartment fasciotomy approaches',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lower leg four compartments cross-section and fasciotomy incisions">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Calf outer skin contour -->
          <ellipse cx="280" cy="172" rx="126" ry="118" fill="#1E293B" stroke="#94A3B8" stroke-width="2.5"/>
          <!-- Anterior Compartment (top-left of right leg) -->
          <path d="M274 62 C214 66 176 102 172 146 L254 146 L274 114 Z" fill="#DC2626" opacity="0.28" stroke="#F87171" stroke-width="1.5"/>
          <!-- Lateral Compartment (far left) -->
          <path d="M172 146 C158 182 172 222 204 238 L224 166 L254 146 Z" fill="#F59E0B" opacity="0.28" stroke="#FBBF24" stroke-width="1.5"/>
          <!-- Deep Posterior Compartment (center-posterior behind interosseous membrane) -->
          <path d="M224 166 L296 146 L342 184 L318 228 L218 226 Z" fill="#0D9488" opacity="0.34" stroke="#2DD4BF" stroke-width="1.6"/>
          <!-- Superficial Posterior Compartment (gastroc/soleus — large posterior) -->
          <path d="M204 238 C246 286 346 288 386 226 C402 194 398 148 358 134 L342 184 L318 228 L218 226 Z" fill="#3B82F6" opacity="0.24" stroke="#60A5FA" stroke-width="1.5"/>
          <!-- Tibia (large anteromedial bone) & Fibula (lateral bone) -->
          <path d="M282 96 L336 116 L316 154 L276 138 Z" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>
          <circle cx="218" cy="164" r="14" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>
          <!-- Interosseous membrane -->
          <line x1="230" y1="160" x2="276" y2="138" stroke="#E2E8F0" stroke-width="3"/>
          <!-- Two Fasciotomy Incision Arrows (Anterolateral + Posteromedial) -->
          <path d="M126 114 L182 152" stroke="#2DD4BF" stroke-width="3.5" stroke-dasharray="5 3"/>
          <path d="M430 156 L362 174" stroke="#2DD4BF" stroke-width="3.5" stroke-dasharray="5 3"/>
          <!-- Superficial peroneal nerve (lateral septum!) & Saphenous vein/nerve (posteromedial) -->
          <circle cx="176" cy="158" r="4.5" fill="#FACC15"/>
          <circle cx="372" cy="144" r="4.5" fill="#60A5FA"/>
          ${!showLabels ? `
            ${examArrow(102, 162, 168, 158)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">LATERAL (FIBULA) ◀ RIGHT CALF AXIAL ▶ MEDIAL (TIBIA)</text>
          ` : `
            ${callout(226, 108, 134, 62, 'Anterior (Deep Peroneal N · Ant Tib A)', '#FCA5A5', 'end')}
            ${callout(176, 158, 118, 178, 'Lateral (Superficial Peroneal N!)', '#FDE047', 'end')}
            ${callout(274, 194, 152, 274, 'Deep Posterior (Tibial N · Post Tib A)', '#5EEAD4', 'end')}
            ${callout(322, 256, 398, 286, 'Superficial Posterior (Soleus/Gastroc)', '#93C5FD', 'start')}
            ${callout(156, 134, 118, 114, 'Anterolateral Incision', '#5EEAD4', 'end')}
            ${callout(396, 166, 434, 144, 'Posteromedial Incision (Protect Saphenous)', '#5EEAD4', 'start')}
          `}
        </svg>
      `;
    }
  },

  // 11. Abdominal Wall Above vs Below the Arcuate Line & TAR Plane
  'anat-rectus-arcuate': {
    modality: 'Surgical Anatomy · Rectus Sheath & Arcuate Line',
    caption: 'Cross-sectional composition of anterior and posterior rectus sheath above vs below the arcuate line',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectus sheath anatomy above and below arcuate line">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- Panel divider -->
          <line x1="28" y1="168" x2="532" y2="168" stroke="#334155" stroke-width="1.2" stroke-dasharray="4 4"/>
          <!-- TOP PANEL: ABOVE ARCUATE LINE -->
          <text x="28" y="34" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11" font-weight="600">A. ABOVE ARCUATE LINE (UPPER 2/3)</text>
          <!-- Rectus muscle pair -->
          <rect x="192" y="68" width="80" height="36" rx="12" fill="#991B1B" stroke="#F87171" stroke-width="1.6"/>
          <rect x="288" y="68" width="80" height="36" rx="12" fill="#991B1B" stroke="#F87171" stroke-width="1.6"/>
          <!-- Lateral obliques (EO, IO, TA) -->
          <path d="M52 60 L176 64 M384 64 L508 60" stroke="#FBBF24" stroke-width="5"/>
          <path d="M52 84 L176 84 M384 84 L508 84" stroke="#34D399" stroke-width="5"/>
          <path d="M52 108 L176 106 M384 106 L508 108" stroke="#60A5FA" stroke-width="5"/>
          <!-- Anterior sheath (EO + ant IO) & Posterior sheath (post IO + TA) splitting cleanly! -->
          <path d="M176 64 C220 56 340 56 384 64" fill="none" stroke="#FBBF24" stroke-width="3.5"/>
          <path d="M176 84 C184 68 220 62 280 64 C340 62 376 68 384 84" fill="none" stroke="#34D399" stroke-width="3"/>
          <path d="M176 84 C184 104 220 112 280 110 C340 112 376 104 384 84" fill="none" stroke="#34D399" stroke-width="3"/>
          <path d="M176 106 C220 118 340 118 384 106" fill="none" stroke="#60A5FA" stroke-width="3.5"/>
          <!-- Transversalis fascia + Peritoneum -->
          <path d="M52 126 L508 126" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 3"/>

          <!-- BOTTOM PANEL: BELOW ARCUATE LINE -->
          <text x="28" y="196" fill="#FDE047" font-family="'JetBrains Mono',monospace" font-size="11" font-weight="600">B. BELOW ARCUATE LINE (LOWER 1/3)</text>
          <rect x="192" y="232" width="80" height="36" rx="12" fill="#991B1B" stroke="#F87171" stroke-width="1.6"/>
          <rect x="288" y="232" width="80" height="36" rx="12" fill="#991B1B" stroke="#F87171" stroke-width="1.6"/>
          <!-- Lateral obliques ALL passing ANTERIOR to rectus! -->
          <path d="M52 218 L176 220 C220 210 340 210 384 220 L508 218" fill="none" stroke="#FBBF24" stroke-width="4.5"/>
          <path d="M52 238 L176 226 C220 218 340 218 384 226 L508 238" fill="none" stroke="#34D399" stroke-width="4.5"/>
          <path d="M52 258 L176 232 C220 225 340 225 384 232 L508 258" fill="none" stroke="#60A5FA" stroke-width="4.5"/>
          <!-- ONLY Transversalis Fascia + Peritoneum posteriorly! -->
          <path d="M52 282 L508 282" stroke="#FACC15" stroke-width="2.5" stroke-dasharray="5 3"/>
          <!-- Inferior epigastric vessels entering posterior to rectus -->
          <circle cx="210" cy="272" r="4.5" fill="#EF4444"/>
          <circle cx="350" cy="272" r="4.5" fill="#EF4444"/>
          ${!showLabels ? `
            ${examArrow(280, 326, 280, 288)}
          ` : `
            ${callout(86, 60, 128, 44, 'EO (Yellow) · IO (Green) · TA (Blue)', '#E2E8F0', 'start')}
            ${callout(280, 114, 344, 148, 'Posterior Sheath = Post. IO + TA', '#6EE7B7', 'start')}
            ${callout(280, 218, 356, 200, 'ALL 3 Aponeuroses Pass ANTERIOR', '#FDE047', 'start')}
            ${callout(280, 282, 280, 318, 'NO Posterior Sheath (Only Transversalis Fascia + Peritoneum!)', '#FDE047', 'middle')}
            ${callout(350, 272, 412, 294, 'Inf. Epigastric Vessels', '#FCA5A5', 'start')}
          `}
        </svg>
      `;
    }
  },

  // 12. Thoracic Outlet Anatomy Over First Rib (Anterior-to-Posterior Order)
  'anat-thoracic-outlet': {
    modality: 'Surgical Anatomy · Right Thoracic Outlet (1st Rib)',
    caption: 'Anterior-to-posterior relationship of scalene muscles, subclavian vessels, phrenic nerve, and brachial plexus',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thoracic outlet structures over the first rib">
          <rect width="560" height="340" fill="#0D151D"/>
          <!-- First Rib (horizontal bony floor arch) -->
          <path d="M58 258 C178 232 374 232 496 258 L484 288 C368 264 184 264 70 288 Z" fill="#CBD5E1" stroke="#94A3B8" stroke-width="2" opacity="0.88"/>
          <!-- Clavicle shadow anteriorly (top-left) -->
          <path d="M62 178 C126 164 188 164 232 184" fill="none" stroke="#E2E8F0" stroke-width="14" stroke-linecap="round" opacity="0.32"/>
          <!-- Subclavian Vein (MOST ANTERIOR, in front of Anterior Scalene!) -->
          <path d="M76 232 C126 210 174 212 204 242" fill="none" stroke="#2563EB" stroke-width="24" stroke-linecap="round"/>
          <!-- Anterior Scalene Muscle inserting on scalene tubercle of 1st rib -->
          <path d="M214 54 L268 54 L288 242 L212 242 Z" fill="#991B1B" stroke="#F87171" stroke-width="1.8" opacity="0.82"/>
          <!-- Phrenic Nerve running vertically on ANTERIOR surface of Anterior Scalene! -->
          <path d="M234 46 C242 126 248 188 244 256" fill="none" stroke="#FACC15" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Subclavian Artery (POSTERIOR to Anterior Scalene, inside Interscalene Triangle) -->
          <path d="M294 236 C330 202 364 202 396 232" fill="none" stroke="#DC2626" stroke-width="20" stroke-linecap="round"/>
          <!-- Brachial Plexus trunks (C5–T1) emerging WITH Subclavian Artery posterior to Anterior Scalene -->
          <path d="M312 64 C324 128 342 178 368 208" fill="none" stroke="#FDE047" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M332 68 C346 132 364 176 390 204" fill="none" stroke="#FDE047" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M352 74 C366 136 382 176 408 206" fill="none" stroke="#FACC15" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Middle Scalene Muscle (POSTERIOR to artery & plexus) -->
          <path d="M392 58 L448 58 L472 248 L412 246 Z" fill="#7C2D12" stroke="#FB923C" stroke-width="1.8" opacity="0.72"/>
          ${!showLabels ? `
            ${examArrow(148, 124, 152, 206)}
            <text x="16" y="324" fill="#94A3B8" font-family="'JetBrains Mono',monospace" font-size="11">ANTERIOR ◀ RIGHT 1ST RIB (THORACIC OUTLET) ▶ POSTERIOR</text>
          ` : `
            ${callout(148, 214, 18, 138, 'Subclavian Vein (Costoclavicular · Paget-Schroetter)', '#93C5FD', 'start')}
            ${callout(242, 138, 16, 86, 'Phrenic N (On Ant. Scalene!)', '#FDE047', 'start')}
            ${callout(252, 198, 248, 314, 'Anterior Scalene', '#FCA5A5', 'middle')}
            ${callout(344, 210, 390, 314, 'Subclavian Artery (Interscalene)', '#FCA5A5', 'start')}
            ${callout(356, 132, 464, 96, 'Brachial Plexus (C5–T1)', '#FDE047', 'start')}
            ${callout(446, 178, 484, 178, 'Mid. Scalene', '#FDBA74', 'start')}
          `}
        </svg>
      `;
    }
  }
};
