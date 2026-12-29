// ============================================================================
// ScalpelIQ — Unified Clinical Visual Plate Registry (Anatomy + Radiology)
// ============================================================================

import { ANATOMY_PLATES } from './visuals-anatomy.js';
import { RADIOLOGY_PLATES } from './visuals-radiology.js';

export const VISUAL_PLATES = {
  ...ANATOMY_PLATES,
  ...RADIOLOGY_PLATES
};

export function getVisualPlate(id) {
  return VISUAL_PLATES[id] || null;
}

export function renderVisualCardHTML(plateId, { showLabels = false, canToggleLabels = false } = {}) {
  const plate = VISUAL_PLATES[plateId];
  if (!plate) return '';

  return `
    <figure class="visual-exhibit" data-visual-id="${plateId}">
      <div class="visual-exhibit-bar">
        <span class="visual-modality">${plate.modality}</span>
        <div class="visual-controls">
          ${canToggleLabels ? `
            <button type="button" class="visual-ctrl-btn ${showLabels ? 'active' : ''}" data-visual-toggle-labels>
              ${showLabels ? 'Labels: On' : 'Labels: Off'}
            </button>
          ` : `<span class="visual-exam-hint">Unlabeled Exam Plate</span>`}
          <button type="button" class="visual-ctrl-btn" data-visual-zoom="${plateId}" aria-label="Zoom clinical image">
            Zoom
          </button>
        </div>
      </div>
      <div class="visual-canvas" data-visual-zoom="${plateId}" role="button" tabindex="0" aria-label="Tap to zoom ${plate.modality}">
        ${plate.render(showLabels)}
      </div>
      <figcaption class="visual-caption">${plate.caption}</figcaption>
    </figure>
  `;
}
