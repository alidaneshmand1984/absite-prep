// ============================================================================
// ScalpelIQ — 12 High-Yield Surgical Radiology PACS SVG Plates
// Realistic CT/CTA/CXR/AXR/UGI plates; unlabeled in stem, annotated on reveal.
// ============================================================================

function wrapRadLabel(text, maxChars = 22) {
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

function radCallout(x1, y1, x2, y2, text, color = '#38BDF8', anchor = 'start') {
  const lines = wrapRadLabel(text, 22);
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

  const ty = Math.max(24, Math.min(316 - totalH, y2));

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
      <line x1="${x1}" y1="${y1}" x2="${lx2.toFixed(1)}" y2="${ly2.toFixed(1)}" stroke="${color}" stroke-width="1.5" stroke-dasharray="3 2"/>
      <circle cx="${x1}" cy="${y1}" r="3.4" fill="${color}"/>
      <text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" fill="${color}" font-family="'Plus Jakarta Sans',sans-serif" font-size="11" font-weight="600" text-anchor="${anchor}" paint-order="stroke" stroke="#05080C" stroke-width="3.8" stroke-linejoin="round">${tspans}</text>
    </g>
  `;
}

function pacsMarkers(left = 'R', right = 'L', top = 'A', bottom = 'P', meta = '') {
  return `
    <g fill="#64748B" font-family="'JetBrains Mono',monospace" font-size="10.5" font-weight="600">
      <text x="14" y="172">${left}</text>
      <text x="546" y="172" text-anchor="end">${right}</text>
      ${top ? `<text x="280" y="20" text-anchor="middle">${top}</text>` : ''}
      ${bottom ? `<text x="280" y="330" text-anchor="middle">${bottom}</text>` : ''}
      ${meta ? `<text x="14" y="22" fill="#94A3B8" font-size="10">${meta}</text>` : ''}
    </g>
  `;
}

export const RADIOLOGY_PLATES = {
  // 13. Gallstone Ileus (Rigler Triad on CT/AXR composite)
  'rad-rigler-gallstone': {
    modality: 'Radiology · Coronal CT / AXR Abdomen',
    caption: 'Classic triad of pneumobilia, dilated small bowel loops, and calcified RLQ ectopic stone',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gallstone ileus Rigler triad imaging">
          <rect width="560" height="340" fill="#06090E"/>
          <!-- Abdominal trunk silhouette -->
          <path d="M124 28 C110 116 114 232 134 316 L426 316 C446 232 450 116 436 28 Z" fill="#18202B" stroke="#2D394A" stroke-width="2"/>
          <!-- Spine & Pelvis bones -->
          <rect x="262" y="36" width="36" height="220" rx="6" fill="#475569" opacity="0.55"/>
          <path d="M148 242 C180 296 380 296 412 242" fill="none" stroke="#64748B" stroke-width="14" opacity="0.45"/>
          <!-- Liver (RUQ = viewer left) -->
          <path d="M132 46 C188 42 248 54 252 108 C220 132 152 138 134 114 Z" fill="#334155"/>
          <!-- CENTRAL Pneumobilia (branching dark air within central porta hepatis!) -->
          <g stroke="#04070B" stroke-width="5" stroke-linecap="round">
            <path d="M214 104 L196 84 M206 96 L222 76 M196 84 L182 72 M196 84 L204 68"/>
          </g>
          <!-- Dilated gas-filled Small Bowel loops with valvulae conniventes -->
          <g fill="#0A0F16" stroke="#64748B" stroke-width="2.2">
            <rect x="192" y="138" width="166" height="34" rx="16"/>
            <rect x="218" y="176" width="174" height="36" rx="16"/>
            <rect x="198" y="216" width="154" height="32" rx="15"/>
          </g>
          <!-- Valvulae conniventes striations -->
          <g stroke="#475569" stroke-width="1.4">
            <line x1="224" y1="140" x2="224" y2="170"/><line x1="252" y1="140" x2="252" y2="170"/><line x1="280" y1="140" x2="280" y2="170"/><line x1="308" y1="140" x2="308" y2="170"/>
            <line x1="248" y1="178" x2="248" y2="210"/><line x1="280" y1="178" x2="280" y2="210"/><line x1="312" y1="178" x2="312" y2="210"/><line x1="344" y1="178" x2="344" y2="210"/>
          </g>
          <!-- Ectopic Calcified Gallstone impacted in RLQ (Terminal Ileum!) -->
          <circle cx="176" cy="248" r="14" fill="#E2E8F0" stroke="#F8FAFC" stroke-width="2.5"/>
          <circle cx="176" cy="248" r="8" fill="#94A3B8"/>
          ${pacsMarkers('R', 'L', '', '', 'CORONAL ABDOMEN · W:400 L:40')}
          ${showLabels ? `
            ${radCallout(202, 82, 42, 62, '1. Central Pneumobilia', '#38BDF8', 'start')}
            ${radCallout(340, 192, 404, 152, '2. Dilated SBO Loops', '#FDE047', 'start')}
            ${radCallout(176, 252, 42, 286, '3. Ectopic Stone (Terminal Ileum)', '#FCA5A5', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 14. Sigmoid Volvulus ("Coffee-Bean" Sign on AXR)
  'rad-sigmoid-volvulus': {
    modality: 'Radiology · Supine Abdominal Radiograph (AXR)',
    caption: 'Massive dilated ahaustral colonic loop rising out of the pelvis toward the RUQ',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sigmoid volvulus coffee-bean sign radiograph">
          <rect width="560" height="340" fill="#06090E"/>
          <path d="M126 24 C112 118 116 226 138 318 L422 318 C444 226 448 118 434 24 Z" fill="#1C2430" stroke="#334155" stroke-width="2"/>
          <!-- Spine & Pelvic rim -->
          <rect x="264" y="34" width="32" height="218" rx="5" fill="#475569" opacity="0.48"/>
          <ellipse cx="280" cy="274" rx="112" ry="38" fill="none" stroke="#64748B" stroke-width="10" opacity="0.35"/>
          <!-- Massive Coffee-Bean Loop angled from LLQ (viewer right-bottom) up to RUQ (viewer left-top) -->
          <g transform="rotate(-28 272 178)">
            <ellipse cx="272" cy="172" rx="78" ry="126" fill="#05080C" stroke="#94A3B8" stroke-width="4.5"/>
            <!-- Apposed inner colonic walls forming classic central coffee-bean cleft! -->
            <line x1="272" y1="60" x2="272" y2="288" stroke="#CBD5E1" stroke-width="4.5" stroke-linecap="round"/>
          </g>
          ${pacsMarkers('R', 'L', '', '', 'SUPINE KUB / AXR')}
          ${showLabels ? `
            ${radCallout(202, 108, 42, 74, 'Apex Pointing to RUQ (Above T10)', '#FDE047', 'start')}
            ${radCallout(274, 178, 392, 148, 'Central Cleft (Apposed Walls)', '#38BDF8', 'start')}
            ${radCallout(328, 266, 384, 274, 'Point of Twist in LLQ Pelvis', '#FCA5A5', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 15. Closed-Loop SBO / Internal Hernia Post-RYGB ("Mesenteric Swirl" on CT)
  'rad-mesenteric-swirl': {
    modality: 'Radiology · Axial CT Abdomen (IV Contrast)',
    caption: 'Post-RYGB patient showing swirled mesenteric vessels and clustered fluid-filled bowel loops',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CT mesenteric swirl sign internal hernia">
          <rect width="560" height="340" fill="#06090E"/>
          <!-- Axial torso -->
          <ellipse cx="280" cy="174" rx="196" ry="134" fill="#18202C" stroke="#334155" stroke-width="2.5"/>
          <!-- Vertebral body & Aorta/IVC -->
          <circle cx="280" cy="242" r="24" fill="#E2E8F0"/>
          <circle cx="280" cy="242" r="10" fill="#1E293B"/>
          <circle cx="294" cy="204" r="10" fill="#F8FAFC"/>
          <circle cx="264" cy="206" r="11" fill="#94A3B8"/>
          <!-- C-shaped engorged closed-loop dilated small bowel (left abdomen = viewer right) -->
          <path d="M324 102 C398 94 432 146 418 196 C404 240 356 242 332 212" fill="none" stroke="#475569" stroke-width="34" stroke-linecap="round"/>
          <path d="M324 102 C398 94 432 146 418 196 C404 240 356 242 332 212" fill="none" stroke="#1E293B" stroke-width="24" stroke-linecap="round"/>
          <!-- Thickened edematous bowel wall & mesenteric haziness -->
          <circle cx="272" cy="144" r="46" fill="#334155" opacity="0.58"/>
          <!-- Classic MESENTERIC SWIRL / WHIRLPOOL SIGN (spiraling vessels + fat!) -->
          <path d="M272 144 m -30 0 a 30 30 0 1 1 56 14 a 22 22 0 1 1 -40 -10 a 14 14 0 1 1 24 6" fill="none" stroke="#F8FAFC" stroke-width="4" stroke-linecap="round"/>
          <path d="M272 144 m 28 -10 a 28 28 0 1 1 -50 18 a 18 18 0 1 1 32 -12" fill="none" stroke="#94A3B8" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Decompressed bowel loops (viewer left) -->
          <circle cx="176" cy="166" r="16" fill="#293548" stroke="#64748B" stroke-width="1.5"/>
          <circle cx="164" cy="204" r="14" fill="#293548" stroke="#64748B" stroke-width="1.5"/>
          ${pacsMarkers('R', 'L', 'A', 'P', 'CT ABD + IV CONTRAST · AXIAL')}
          ${showLabels ? `
            ${radCallout(272, 144, 52, 72, 'Mesenteric Swirl Sign (Twisted SMA/SMV)', '#FDE047', 'start')}
            ${radCallout(414, 152, 412, 66, 'C-Shaped Closed-Loop SBO', '#FCA5A5', 'start')}
            ${radCallout(176, 166, 38, 224, 'Decompressed Distal Loops', '#38BDF8', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 16. Blunt Splenic Injury with Active Arterial Blush (Axial CT)
  'rad-splenic-blush': {
    modality: 'Radiology · Axial CT Abdomen (Trauma Portal/Arterial)',
    caption: 'Hemodynamically stable blunt trauma patient with high-grade splenic injury and contrast extravasation',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blunt splenic laceration with active arterial contrast blush on CT">
          <rect width="560" height="340" fill="#06090E"/>
          <ellipse cx="280" cy="172" rx="198" ry="132" fill="#171F2A" stroke="#334155" stroke-width="2.5"/>
          <!-- Spine & Aorta -->
          <circle cx="280" cy="238" r="24" fill="#E2E8F0"/>
          <circle cx="280" cy="238" r="9" fill="#1E293B"/>
          <circle cx="294" cy="198" r="11" fill="#F8FAFC"/>
          <!-- Liver (viewer left) -->
          <path d="M110 172 C108 106 168 68 256 76 C264 118 242 178 192 204 C144 226 112 212 110 172 Z" fill="#475569"/>
          <!-- Perihepatic free fluid (Morison pouch / subcapsular hemoperitoneum) -->
          <path d="M104 176 C100 112 138 74 172 68 C134 94 112 142 116 196 Z" fill="#334155" stroke="#64748B" stroke-width="1.2"/>
          <!-- Stomach (anterior midline-left) -->
          <ellipse cx="322" cy="116" rx="42" ry="26" fill="#090D12" stroke="#475569" stroke-width="2"/>
          <!-- Spleen (viewer right posterior) with deep Grade IV laceration clefts! -->
          <path d="M388 128 C432 130 452 174 434 218 C416 248 372 246 356 212 C348 184 358 138 388 128 Z" fill="#64748B"/>
          <!-- Deep laceration clefts (dark hypodense fracture lines extending to hilum) -->
          <path d="M362 176 L418 164 L440 186" fill="none" stroke="#1E293B" stroke-width="9" stroke-linecap="round"/>
          <path d="M372 206 L422 206" fill="none" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
          <!-- Perisplenic hemoperitoneum crescent -->
          <path d="M438 142 C464 166 462 214 434 238 C448 206 448 172 438 142 Z" fill="#334155" stroke="#94A3B8" stroke-width="1"/>
          <!-- BRIGHT ACTIVE ARTERIAL CONTRAST BLUSH (Isointense to Aorta!) -->
          <circle cx="394" cy="176" r="10" fill="#FFFFFF"/>
          <circle cx="394" cy="176" r="16" fill="#F8FAFC" opacity="0.35"/>
          ${pacsMarkers('R', 'L', 'A', 'P', 'CT ABD TRAUMA · IV CONTRAST')}
          ${showLabels ? `
            ${radCallout(396, 174, 412, 72, 'Active Arterial Blush (→ IR Angioembolize!)', '#FDE047', 'start')}
            ${radCallout(414, 206, 444, 274, 'Grade IV Splenic Laceration', '#FCA5A5', 'start')}
            ${radCallout(118, 126, 32, 86, 'Perihepatic Hemoperitoneum', '#38BDF8', 'start')}
            ${radCallout(294, 198, 210, 294, 'Aorta (Same Density as Blush)', '#E2E8F0', 'end')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 17. Tension Pneumothorax (Upright CXR)
  'rad-tension-ptx': {
    modality: 'Radiology · Upright Portable Chest Radiograph',
    caption: 'Classic radiographic tension pneumothorax (note: diagnose clinically — never delay decompression for CXR!)',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left tension pneumothorax chest radiograph">
          <rect width="560" height="340" fill="#06090E"/>
          <!-- Rib cage outline -->
          <path d="M126 300 C112 198 124 88 188 46 L372 46 C436 88 448 198 434 300 Z" fill="#18202B" stroke="#334155" stroke-width="2"/>
          <!-- Right lung (viewer left — compressed slightly by shifted mediastinum, normal vascular markings) -->
          <path d="M142 256 C132 178 144 92 204 62 L242 66 L228 248 Z" fill="#101720" stroke="#475569" stroke-width="1.5"/>
          <g stroke="#334155" stroke-width="1.6" opacity="0.8">
            <path d="M226 154 L164 128 M224 176 L156 172 M222 196 L160 220"/>
          </g>
          <!-- LEFT HEMITHORAX (viewer right — JET BLACK HYPERLUCENT, ZERO LUNG MARKINGS!) -->
          <path d="M294 62 L356 62 C416 92 430 186 420 286 L296 278 Z" fill="#030508"/>
          <!-- Collapsed Left Lung stump at hilum -->
          <path d="M286 132 C318 142 324 188 302 214 L276 208 Z" fill="#334155" stroke="#94A3B8" stroke-width="2"/>
          <!-- Mediastinum + Trachea + Heart markedly SHIFTED TO RIGHT (viewer left!) -->
          <path d="M276 32 C264 68 250 108 240 144" fill="none" stroke="#04070B" stroke-width="12"/>
          <path d="M276 32 C264 68 250 108 240 144" fill="none" stroke="#94A3B8" stroke-width="1.6"/>
          <path d="M226 136 C268 134 292 184 280 246 C244 252 206 238 202 198 C198 164 210 142 226 136 Z" fill="#64748B" opacity="0.82"/>
          <!-- Depressed/Flattened Left Hemidiaphragm vs normal Right dome -->
          <path d="M136 258 Q186 230 232 254" fill="none" stroke="#CBD5E1" stroke-width="3"/>
          <path d="M294 282 Q358 294 422 284" fill="none" stroke="#CBD5E1" stroke-width="3"/>
          ${pacsMarkers('R', 'L', '', '', 'AP PORTABLE CXR')}
          ${showLabels ? `
            ${radCallout(374, 144, 434, 82, 'Hyperlucent Space (No Lung Markings)', '#FCA5A5', 'start')}
            ${radCallout(310, 174, 422, 168, 'Collapsed Left Lung Edge', '#FDE047', 'start')}
            ${radCallout(254, 92, 46, 86, 'Contralateral Tracheal/Mediastinal Shift', '#38BDF8', 'start')}
            ${radCallout(358, 288, 396, 314, 'Flattened Left Hemidiaphragm', '#FDE047', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 18. Pneumoperitoneum (Free Subdiaphragmatic Air on Upright CXR)
  'rad-pneumoperitoneum': {
    modality: 'Radiology · Upright PA Chest Radiograph',
    caption: 'Patient with sudden severe epigastric pain and board-like abdomen',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pneumoperitoneum free air under right hemidiaphragm">
          <rect width="560" height="340" fill="#06090E"/>
          <path d="M126 306 C114 198 124 88 188 44 L372 44 C436 88 446 198 434 306 Z" fill="#1A222E" stroke="#334155" stroke-width="2"/>
          <!-- Both lungs normal -->
          <path d="M144 204 C138 144 152 78 214 58 L254 62 L248 198 Z" fill="#0E141D"/>
          <path d="M306 62 L346 58 C408 78 422 144 416 210 L312 204 Z" fill="#0E141D"/>
          <!-- Heart shadow midline-left -->
          <path d="M250 116 C284 114 334 152 332 204 C292 212 252 204 246 174 Z" fill="#64748B" opacity="0.8"/>
          <!-- Liver opacity beneath right diaphragm -->
          <path d="M142 224 Q196 204 252 222 L252 296 L142 296 Z" fill="#475569"/>
          <!-- Thin sharp white right hemidiaphragm line -->
          <path d="M140 206 Q196 174 254 202" fill="none" stroke="#E2E8F0" stroke-width="3.2"/>
          <!-- CRESCENTIC FREE SUBDIAPHRAGMATIC AIR (pure jet black between diaphragm and liver!) -->
          <path d="M144 208 Q196 178 250 204 Q198 206 144 222 Z" fill="#020406"/>
          <!-- Left hemidiaphragm + free air above gastric bubble -->
          <path d="M308 210 Q362 184 418 212" fill="none" stroke="#E2E8F0" stroke-width="3.2"/>
          <path d="M312 213 Q362 190 412 214 Q362 212 312 224 Z" fill="#020406"/>
          <!-- Gastric fundus fluid level below left free air -->
          <path d="M332 246 C332 228 386 228 386 246 Z" fill="#0A0E14" stroke="#64748B" stroke-width="1.5"/>
          ${pacsMarkers('R', 'L', '', '', 'UPRIGHT CXR')}
          ${showLabels ? `
            ${radCallout(196, 198, 26, 134, 'Free Subdiaphragmatic Air (Right)', '#FDE047', 'start')}
            ${radCallout(196, 256, 26, 268, 'Homogeneous Liver Dome (No Haustra!)', '#38BDF8', 'start')}
            ${radCallout(364, 204, 428, 146, 'Left Subdiaphragmatic Air', '#FDE047', 'start')}
            ${radCallout(364, 240, 428, 246, 'Gastric Air-Fluid Bubble', '#94A3B8', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 19. Neonatal Duodenal Atresia ("Double-Bubble" Sign)
  'rad-double-bubble': {
    modality: 'Radiology · Neonatal Upright Abdominal X-Ray',
    caption: '24-hour-old newborn with Trisomy 21 and bilious vomiting — gasless distal abdomen',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Neonatal duodenal atresia double bubble radiograph">
          <rect width="560" height="340" fill="#06090E"/>
          <!-- Infant torso -->
          <path d="M162 28 C144 126 146 232 168 312 L392 312 C414 232 416 126 398 28 Z" fill="#1E2734" stroke="#334155" stroke-width="2"/>
          <!-- Infant lungs at top -->
          <path d="M180 86 L256 86 L248 36 L186 36 Z" fill="#0B1017"/>
          <path d="M304 86 L380 86 L374 36 L312 36 Z" fill="#0B1017"/>
          <!-- Spine -->
          <rect x="268" y="42" width="24" height="236" rx="4" fill="#475569" opacity="0.48"/>
          <!-- BUBBLE 1: Massively Dilated Stomach (LUQ = viewer right) with crisp air-fluid level! -->
          <ellipse cx="328" cy="148" rx="54" ry="38" fill="#04070B" stroke="#94A3B8" stroke-width="2.5"/>
          <path d="M276 156 L380 156 A54 38 0 0 1 276 156 Z" fill="#334155" opacity="0.72"/>
          <line x1="276" y1="156" x2="380" y2="156" stroke="#CBD5E1" stroke-width="2"/>
          <!-- BUBBLE 2: Dilated Proximal Duodenal Bulb (Right of midline = viewer left) with air-fluid level! -->
          <ellipse cx="226" cy="156" rx="34" ry="28" fill="#04070B" stroke="#94A3B8" stroke-width="2.5"/>
          <path d="M194 162 L258 162 A34 28 0 0 1 194 162 Z" fill="#334155" opacity="0.72"/>
          <line x1="194" y1="162" x2="258" y2="162" stroke="#CBD5E1" stroke-width="2"/>
          <!-- COMPLETELY GASLESS DISTAL ABDOMEN (homogeneous mid-gray) -->
          <rect x="176" y="206" width="208" height="86" rx="14" fill="#2A3544" opacity="0.65"/>
          ${pacsMarkers('R', 'L', '', '', 'NEONATAL UPRIGHT AXR')}
          ${showLabels ? `
            ${radCallout(332, 130, 412, 92, 'Bubble 1: Dilated Stomach', '#FDE047', 'start')}
            ${radCallout(222, 144, 34, 114, 'Bubble 2: Proximal Duodenum', '#FDE047', 'start')}
            ${radCallout(280, 250, 396, 266, 'Complete Absence of Distal Gas', '#FCA5A5', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 20. Malrotation with Midgut Volvulus ("Corkscrew" Duodenum on UGI)
  'rad-corkscrew-ugi': {
    modality: 'Radiology · Pediatric Upper GI Contrast Series',
    caption: '10-day-old neonate with sudden bilious emesis — abnormal DJ junction and spiraling duodenum',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Upper GI corkscrew duodenum in midgut volvulus">
          <rect width="560" height="340" fill="#06090E"/>
          <!-- Spine midline reference -->
          <rect x="260" y="28" width="40" height="284" rx="6" fill="#263140" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
          <!-- Contrast-filled Stomach (white barium/water-soluble contrast in LUQ = viewer right) -->
          <path d="M358 46 C418 52 438 118 394 156 C352 190 294 180 256 156 C236 144 236 120 264 118 C306 116 322 72 358 46 Z" fill="#E2E8F0" stroke="#F8FAFC" stroke-width="2"/>
          <!-- Duodenal C-loop fails to cross midline! Spirals downward on RIGHT of spine (viewer left) -->
          <path d="M248 134 C204 134 196 164 228 174 C254 182 246 204 214 206 C188 208 194 228 224 234 C246 238 236 258 212 262 C196 264 204 282 222 292" fill="none" stroke="#F8FAFC" stroke-width="10" stroke-linecap="round"/>
          <!-- Expected NORMAL DJ junction position (dotted ghost on left of spine at level of duodenal bulb!) -->
          <circle cx="318" cy="134" r="10" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="3 2" opacity="${showLabels ? '0.95' : '0'}"/>
          ${pacsMarkers('R', 'L', '', '', 'PEDIATRIC UPPER GI SERIES (AP)')}
          ${showLabels ? `
            ${radCallout(222, 212, 34, 218, 'Corkscrew Volvulus (Right of Spine!)', '#FCA5A5', 'start')}
            ${radCallout(280, 74, 48, 74, 'Vertebral Midline (DJ Fails to Cross)', '#94A3B8', 'start')}
            ${radCallout(318, 134, 412, 206, 'Normal DJ Site (Empty!)', '#38BDF8', 'start')}
            ${radCallout(390, 108, 434, 72, 'Contrast-Filled Stomach', '#E2E8F0', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 21. Achalasia ("Bird-Beak" Esophagram)
  'rad-bird-beak': {
    modality: 'Radiology · Timed Barium Esophagram',
    caption: 'Progressive solid & liquid dysphagia with massively dilated esophagus tapering smoothly at GEJ',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barium esophagram bird beak sign in achalasia">
          <rect width="560" height="340" fill="#06090E"/>
          <!-- Subtle thoracic silhouette -->
          <rect x="148" y="24" width="264" height="292" rx="18" fill="#141B25" stroke="#283445" stroke-width="1.8"/>
          <!-- Diaphragm line -->
          <path d="M148 258 Q280 232 412 258" fill="none" stroke="#64748B" stroke-width="2.5" stroke-dasharray="6 3"/>
          <!-- Massively dilated, contrast-retained tortuous esophagus -->
          <path d="M244 36 C230 104 224 172 246 218 C258 242 280 258 294 274 C298 278 300 282 296 286 C292 284 290 278 294 274 C308 254 328 232 332 198 C338 148 326 88 310 36 Z" fill="#E2E8F0" stroke="#F8FAFC" stroke-width="2"/>
          <!-- Air-fluid/barium column meniscus inside dilated upper esophagus -->
          <path d="M240 88 L318 88 L310 36 L244 36 Z" fill="#1E293B" opacity="0.72"/>
          <line x1="238" y1="88" x2="320" y2="88" stroke="#F8FAFC" stroke-width="2.5"/>
          <!-- Tiny trickle into stomach -->
          <path d="M296 286 C306 296 322 302 342 304" fill="none" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
          ${pacsMarkers('R', 'L', '', '', 'BARIUM ESOPHAGRAM (5 MIN)')}
          ${showLabels ? `
            ${radCallout(280, 152, 42, 138, 'Markedly Dilated Aperistaltic Esophagus', '#38BDF8', 'start')}
            ${radCallout(280, 88, 396, 86, 'Retained Air-Barium Level', '#E2E8F0', 'start')}
            ${radCallout(294, 276, 384, 286, 'Smooth "Bird-Beak" GEJ Tapering', '#FDE047', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 22. EVAR Type Ia Endoleak on Axial CTA
  'rad-evar-endoleak': {
    modality: 'Radiology · Axial CTA Aorta (Post-EVAR)',
    caption: '6-month surveillance CTA after EVAR showing expanding AAA sac and extraluminal contrast at proximal seal zone',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CTA showing Type Ia endoleak post EVAR">
          <rect width="560" height="340" fill="#06090E"/>
          <ellipse cx="280" cy="172" rx="196" ry="132" fill="#161E29" stroke="#334155" stroke-width="2.4"/>
          <!-- Vertebral body -->
          <circle cx="280" cy="246" r="26" fill="#E2E8F0"/>
          <circle cx="280" cy="246" r="10" fill="#1E293B"/>
          <!-- IVC (right of aorta = viewer left) -->
          <ellipse cx="226" cy="198" rx="15" ry="12" fill="#64748B"/>
          <!-- Expanded 6.4 cm AAA Sac with calcified wall rim & mural thrombus -->
          <circle cx="288" cy="166" r="56" fill="#334155" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="16 6 10 4"/>
          <!-- Bright EVAR Stent-Graft lumen (metallic wire struts + bright IV contrast inside) -->
          <circle cx="288" cy="168" r="24" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3.5" stroke-dasharray="5 3"/>
          <!-- TYPE Ia ENDOLEAK: Bright high-pressure contrast pool wrapping OUTSIDE stent-graft at proximal attachment zone! -->
          <path d="M254 142 C272 114 322 118 334 152 C320 144 304 140 288 142 C274 144 264 148 254 142 Z" fill="#FFFFFF"/>
          <path d="M254 142 C272 114 322 118 334 152" fill="none" stroke="#FACC15" stroke-width="2" opacity="${showLabels ? '0.95' : '0'}"/>
          <!-- Bilateral kidneys for axial orientation -->
          <ellipse cx="152" cy="196" rx="28" ry="38" fill="#475569"/>
          <ellipse cx="408" cy="196" rx="28" ry="38" fill="#475569"/>
          ${pacsMarkers('R', 'L', 'A', 'P', 'CTA AORTA · PROXIMAL NECK SLICE')}
          ${showLabels ? `
            ${radCallout(294, 128, 392, 68, 'Type Ia Endoleak (Proximal Seal Failure!)', '#FDE047', 'start')}
            ${radCallout(288, 168, 42, 114, 'EVAR Stent-Graft Main Body', '#38BDF8', 'start')}
            ${radCallout(244, 186, 40, 276, 'Expanding 6.4 cm AAA Sac + Mural Thrombus', '#FCA5A5', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 23. Pneumatosis Intestinalis & Portal Venous Gas (Axial CT)
  'rad-pvg-pneumatosis': {
    modality: 'Radiology · Axial CT Abdomen (Mesenteric Ischemia)',
    caption: 'Peripheral branching hepatic air reaching within 2 cm of liver capsule with intramural bowel gas',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CT portal venous gas reaching liver periphery and pneumatosis intestinalis">
          <rect width="560" height="340" fill="#06090E"/>
          <ellipse cx="280" cy="172" rx="198" ry="132" fill="#161E29" stroke="#334155" stroke-width="2.4"/>
          <!-- Spine & Aorta -->
          <circle cx="280" cy="242" r="24" fill="#E2E8F0"/>
          <circle cx="294" cy="202" r="10" fill="#F8FAFC"/>
          <!-- Liver (viewer left) -->
          <path d="M104 166 C104 94 176 58 272 68 C278 118 250 184 192 208 C138 228 104 206 104 166 Z" fill="#475569"/>
          <!-- PERIPHERAL BRANCHING PORTAL VENOUS GAS (extending ALL the way to <2 cm of anterior/lateral liver capsule!) -->
          <g stroke="#020406" stroke-width="3.6" stroke-linecap="round">
            <path d="M196 140 L152 108 L124 94 M152 108 L138 124 M196 140 L146 148 L114 152 M146 148 L126 172 M196 140 L186 96 L176 76 M228 112 L218 82"/>
          </g>
          <!-- Ischemic Bowel Loop with PNEUMATOSIS INTESTINALIS (beaded black air bubbles inside bowel wall!) -->
          <ellipse cx="364" cy="164" rx="48" ry="34" fill="#293548" stroke="#64748B" stroke-width="4"/>
          <g fill="#020406">
            <circle cx="322" cy="158" r="4"/><circle cx="328" cy="144" r="3.5"/><circle cx="342" cy="134" r="4"/>
            <circle cx="364" cy="132" r="4.2"/><circle cx="386" cy="136" r="3.8"/><circle cx="402" cy="148" r="4"/>
            <circle cx="408" cy="166" r="4"/><circle cx="400" cy="182" r="3.8"/><circle cx="380" cy="194" r="4"/>
            <circle cx="354" cy="196" r="3.8"/><circle cx="332" cy="186" r="4"/>
          </g>
          ${pacsMarkers('R', 'L', 'A', 'P', 'CT ABD · PORTAL VENOUS PHASE')}
          ${showLabels ? `
            ${radCallout(126, 98, 22, 66, 'Peripheral Portal Venous Gas (<2 cm of Capsule!)', '#FDE047', 'start')}
            ${radCallout(398, 146, 404, 72, 'Pneumatosis Intestinalis (Wall Gas)', '#FCA5A5', 'start')}
            ${radCallout(364, 198, 384, 286, 'Transmural Bowel Ischemia → Emergent OR', '#38BDF8', 'start')}
          ` : ''}
        </svg>
      `;
    }
  },

  // 24. Pancreatic Ductal Adenocarcinoma — Arterial Encasement (>180° SMA) on Triphasic CT
  'rad-pdac-sma': {
    modality: 'Radiology · Triphasic Pancreas-Protocol CT (Axial)',
    caption: 'Hypodense pancreatic uncinate/head mass and its circumferential relationship to SMA and SMV',
    render(showLabels) {
      return `
        <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pancreatic ductal adenocarcinoma encasing SMA more than 180 degrees">
          <rect width="560" height="340" fill="#06090E"/>
          <ellipse cx="280" cy="172" rx="198" ry="132" fill="#161E29" stroke="#334155" stroke-width="2.4"/>
          <!-- Spine & Aorta & IVC -->
          <circle cx="280" cy="244" r="24" fill="#E2E8F0"/>
          <circle cx="294" cy="202" r="12" fill="#F8FAFC"/>
          <ellipse cx="246" cy="204" rx="14" ry="11" fill="#64748B"/>
          <!-- Liver edge (viewer left) -->
          <path d="M104 166 C108 104 158 72 214 78 C210 132 184 186 128 206 Z" fill="#475569"/>
          <!-- Pancreas tail (normal enhancing parenchyma extending viewer right) -->
          <path d="M316 146 C356 140 398 150 426 168 C422 186 382 186 322 174 Z" fill="#64748B"/>
          <!-- Hypodense Pancreatic Head / Uncinate Mass COMPLETELY ENCASING (>270°) the SMA! -->
          <path d="M236 126 C264 114 316 120 326 154 C332 182 308 198 274 194 C240 190 222 162 236 126 Z" fill="#2A3340" stroke="#94A3B8" stroke-width="2"/>
          <!-- SMA (bright white arterial dot COMPLETELY surrounded >270° by hypodense tumor!) -->
          <circle cx="292" cy="162" r="8.5" fill="#FFFFFF"/>
          <!-- SMV (to the right of SMA = viewer left, partially compressed/abutted) -->
          <ellipse cx="256" cy="154" rx="9" ry="11" fill="#CBD5E1"/>
          ${pacsMarkers('R', 'L', 'A', 'P', 'PANCREAS CT · ARTERIAL PHASE')}
          ${showLabels ? `
            ${radCallout(292, 162, 396, 86, 'SMA Encased >180° (UNRESECTABLE!)', '#FCA5A5', 'start')}
            ${radCallout(256, 154, 42, 92, 'SMV (Right of SMA)', '#38BDF8', 'start')}
            ${radCallout(266, 186, 42, 268, 'Hypodense PDAC Mass', '#FDE047', 'start')}
            ${radCallout(382, 164, 424, 244, 'Normal Pancreas Tail', '#94A3B8', 'start')}
          ` : ''}
        </svg>
      `;
    }
  }
};
