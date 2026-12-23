import { CONFIG } from '../game/config.js';

/**
 * Sizes the fixed-width #stage so the tree fills the whole play area on every
 * device, then anchors it to the bottom (the ground).
 *
 * The stage height used to be a hand-picked design canvas (1040px) that was
 * taller than the tree itself (6 logs = 960px). The extra padding made the
 * uniform scale smaller, which shrank the tree and left an empty gap above it
 * every time a log was added. Now the scale is derived from the real tree
 * height plus the visible ground strip, so the tree always reaches the top of
 * the play area and the trunk stays exactly on the grass line.
 */

/* Grass line of the background art (row 685 of the 721px image) sits this far
   above the bottom edge, so the trunk stops on the grass instead of sinking
   into the dirt. */
const GROUND_RATIO = 0.052;

/* The trunk sits this many screen pixels below the grass line; negative lifts
   it. Kept in whole pixels so the requested nudges stay exact. */
const TRUNK_OFFSET_PX = 0;

export function fitStage(stage, container) {
  const rootStyle = getComputedStyle(document.documentElement);
  const trunkW = parseFloat(rootStyle.getPropertyValue('--trunk-w')) || 100;
  const trunkH = parseFloat(rootStyle.getPropertyValue('--trunk-h')) || 160;
  const branchW = parseFloat(rootStyle.getPropertyValue('--branch-w')) || 150;
  const treeH = CONFIG.initialPieces * trunkH;

  // Widest thing the tree can draw: the trunk plus a branch on either side.
  // This (not the old 480px design canvas) is what has to fit horizontally,
  // otherwise narrower phones get an unnecessary empty gap on top.
  const treeW = trunkW + branchW * 2;

  const apply = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w < 1 || h < 1) return;

    const viewportH = document.documentElement.clientHeight || h;
    const groundPx = viewportH * GROUND_RATIO + TRUNK_OFFSET_PX;

    // Fit both the real tree size and the ground strip, so nothing is wasted
    // on an empty top gap.
    const scale = Math.min(w / treeW, (h - groundPx) / treeH);
    if (!(scale > 0)) return;

    stage.style.setProperty('--scale', String(scale));

    // The stage is exactly as tall as the tree plus the ground strip, so its
    // top edge lands on the top of the play area.
    stage.style.width = `${treeW}px`;
    stage.style.height = `${treeH + groundPx / scale}px`;
    stage.style.setProperty('--ground-inset', `${groundPx / scale}px`);
  };

  apply();

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(apply).observe(container);
  }

  window.addEventListener('resize', apply, { passive: true });
  window.addEventListener('orientationchange', apply, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', apply, { passive: true });
  }

  return apply;
}
