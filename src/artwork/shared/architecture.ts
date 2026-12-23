import type { RoomId, SvgAssetDef } from '../types';
import {
  PALETTE,
  brassStarMarkup,
  oakFrameDefs,
} from '../tokens';
import {
  STORYBOOK_INK,
  carvedOakBookcaseMarkup,
  contactShadowEllipse,
  handDrawnStarPath,
  linGrad,
  paperToothPattern,
  radGrad,
  round2,
  seededRng,
  sparkleGlintPath,
  storybookRoomFrameMarkup,
  velvetToothPattern,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

/* ============================================================================
 * Phase 5 · Track 1 — Storybook Dollhouse Architecture Assets (12 SVGs)
 * References: One-More-Storey.png, 07-House-on-a-laptop.png,
 *             01-Welcome-Home.png, 10-Reading-Log.png, 01-Living-Room.png
 *
 * Preserved Contracts:
 *   - HOUSE_BAY_RECTS: exact 5×3 330×264 bay geometry inside 1200×1600 shell
 *   - architecture-room-frame: storybookRoomFrameMarkup
 *   - architecture-bookshelf-empty & architecture-bookshelf-spines:
 *     carvedOakBookcaseMarkup (SHELF_BASELINES [151, 253, 355, 457, 559])
 * Performance Discipline:
 *   - Zero SVG blur filters on cutaway layers so all 15 bays render briskly.
 * ========================================================================== */

const INK = STORYBOOK_INK.wood;
const INK_DEEP = STORYBOOK_INK.woodDeep;
const INK_SOFT = STORYBOOK_INK.woodSoft;

/**
 * Exact bay geometry inside `architecture-house-shell` (viewBox 0 0 1200 1600).
 * Every bay is 330x264 (exact 5:4 aspect ratio matching every 1000x800 RoomScene).
 */
export const HOUSE_BAY_RECTS: Record<
  RoomId,
  { x: number; y: number; width: number; height: number; storey: number; column: number }
> = {
  // Storey 5 (top)
  conservatory: { x: 72, y: 52, width: 330, height: 264, storey: 5, column: 0 },
  observatory: { x: 435, y: 52, width: 330, height: 264, storey: 5, column: 1 },
  'rooftop-garden': { x: 798, y: 52, width: 330, height: 264, storey: 5, column: 2 },
  // Storey 4
  playroom: { x: 72, y: 350, width: 330, height: 264, storey: 4, column: 0 },
  'secret-garden': { x: 435, y: 350, width: 330, height: 264, storey: 4, column: 1 },
  'music-room': { x: 798, y: 350, width: 330, height: 264, storey: 4, column: 2 },
  // Storey 3
  kitchen: { x: 72, y: 648, width: 330, height: 264, storey: 3, column: 0 },
  'potion-kitchen': { x: 435, y: 648, width: 330, height: 264, storey: 3, column: 1 },
  'art-studio': { x: 798, y: 648, width: 330, height: 264, storey: 3, column: 2 },
  // Storey 2
  bedroom: { x: 72, y: 946, width: 330, height: 264, storey: 2, column: 0 },
  'cloud-bedroom': { x: 435, y: 946, width: 330, height: 264, storey: 2, column: 1 },
  'dream-bedroom': { x: 798, y: 946, width: 330, height: 264, storey: 2, column: 2 },
  // Storey 1 (ground)
  'living-room': { x: 72, y: 1244, width: 330, height: 264, storey: 1, column: 0 },
  'enchanted-library': { x: 435, y: 1244, width: 330, height: 264, storey: 1, column: 1 },
  'reading-room': { x: 798, y: 1244, width: 330, height: 264, storey: 1, column: 2 },
};

/* ---------- Shared Storybook Botanical & Architectural Helpers ---------- */

/** Layered multi-petal storybook garden cabbage rose for plinth and front door borders. */
function gardenRoseMarkup(
  cx: number,
  cy: number,
  scale = 1,
  tone: 'pink' | 'coral' | 'blush' = 'pink',
  withLeaves = true,
): string {
  const pal =
    tone === 'coral'
      ? { deep: '#B84452', outer: '#DF6972', mid: '#F49495', inner: '#FCC4BC', hi: '#FFF2EA', stroke: '#6A232C', leaf: '#537C3A' }
      : tone === 'blush'
        ? { deep: '#C25F76', outer: '#E5889C', mid: '#F6B2C1', inner: '#FDD9E1', hi: '#FFF5F7', stroke: '#723042', leaf: '#5D8440' }
        : { deep: '#B44562', outer: '#DC6985', mid: '#F194AA', inner: '#FCC5D2', hi: '#FFF2F6', stroke: '#682135', leaf: '#4E7636' };

  const leaves = withLeaves
    ? `<g stroke="#2F461E" stroke-width="1">
         <path d="M -16 3 C -28 -1 -31 -13 -17 -12 C -13 -10 -11 -4 -16 3 Z" fill="${pal.leaf}"/>
         <path d="M 16 3 C 28 -1 31 -13 17 -12 C 13 -10 11 -4 16 3 Z" fill="${pal.leaf}"/>
         <path d="M -9 13 C -18 23 -4 26 0 16 Z" fill="#41642B"/>
         <path d="M 9 13 C 18 23 4 26 0 16 Z" fill="${pal.leaf}"/>
       </g>`
    : '';

  return `<g transform="translate(${round2(cx)} ${round2(cy)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    ${leaves}
    <path d="M -15 -2 C -19 -12 -9 -17 0 -12 C 9 -17 19 -12 15 -2 C 20 7 13 17 2 14 C -7 19 -18 13 -15 2 Z"
          fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="1"/>
    <circle cx="-8.5" cy="-5" r="6.4" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="8.5" cy="-4.5" r="6.2" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="-6" cy="7.2" r="6.4" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="6.8" cy="7.2" r="6.2" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="0" cy="-8.8" r="6" fill="${pal.mid}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <path d="M -10 -1 C -10 -8.5 0 -11.5 8.5 -6 C 12.5 0 10.5 9.5 1 10.5 C -8.5 10.5 -11.5 4 -10 -1 Z"
          fill="${pal.mid}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <path d="M -7 -1 C -6 -6.8 4.8 -7.8 7 -2 C 8.2 3.8 2.6 7.6 -3.5 6.4 C -7.4 5.4 -8 1.5 -5.4 -1.4"
          fill="${pal.inner}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="0" cy="0.2" r="3.4" fill="${pal.deep}" opacity="0.45"/>
    <path d="M -3.6 0.4 C -3 -3.6 3 -3.8 3.8 0 C 4.2 2.8 0.7 4.4 -2 2.8 C -3.2 1.8 -2.4 -1.2 0.6 -1.1"
          fill="none" stroke="${pal.stroke}" stroke-width="1"/>
    <path d="M -9 -6.2 C -5 -9.8 1 -10.4 5 -8.2 M -4.8 -3.4 C -1.6 -5.8 2.8 -5.4 4.8 -2.8"
          fill="none" stroke="${pal.hi}" stroke-width="1.2" opacity="0.85"/>
  </g>`;
}

/** Graceful tapering lavender flower spire with tiered violet florets & pale sunlit crown. */
function lavenderSpireMarkup(x: number, y: number, tiltDeg = 0, scale = 1): string {
  return `<g transform="translate(${round2(x)} ${round2(y)}) rotate(${tiltDeg}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0 104 Q -2 52 0 4" fill="none" stroke="#4D7434" stroke-width="2.6"/>
    <path d="M 0 92 C -12 80 -16 66 -8 58 M 0 86 C 12 74 16 62 8 54" fill="none" stroke="#5D8640" stroke-width="1.9"/>
    <g stroke="#44306A" stroke-width="0.9">
      <ellipse cx="-6.5" cy="56" rx="5.2" ry="7.4" transform="rotate(-18 -6.5 56)" fill="#7858BC"/>
      <ellipse cx="6.5" cy="54" rx="5.2" ry="7.4" transform="rotate(18 6.5 54)" fill="#8B6CD0"/>
      <ellipse cx="0" cy="48" rx="5.6" ry="7.6" fill="#9A7CE0"/>
      <ellipse cx="-6" cy="40" rx="5" ry="7" transform="rotate(-16 -6 40)" fill="#8667CA"/>
      <ellipse cx="6" cy="38" rx="5" ry="7" transform="rotate(16 6 38)" fill="#A488E8"/>
      <ellipse cx="0" cy="32" rx="5.2" ry="7" fill="#B296F2"/>
      <ellipse cx="-5" cy="24" rx="4.4" ry="6.2" transform="rotate(-14 -5 24)" fill="#9678DA"/>
      <ellipse cx="5" cy="22" rx="4.4" ry="6.2" transform="rotate(14 5 22)" fill="#BEA5F8"/>
      <ellipse cx="0" cy="14" rx="4.2" ry="6.2" fill="#CAB6FA"/>
      <ellipse cx="0" cy="4" rx="3.2" ry="5" fill="#DFD0FE"/>
    </g>
    <path d="M -2 6 L -1 14 M 2 24 L 3 34" fill="none" stroke="#F4ECFF" stroke-width="1" opacity="0.72"/>
  </g>`;
}

/** Crisp 8-petal storybook cottage daisy with warm golden center & delicate petal shading. */
function storybookDaisyMarkup(cx: number, cy: number, scale = 1, tint = '#FFFDF6'): string {
  const petals: string[] = [];
  for (let i = 0; i < 8; i += 1) {
    const deg = i * 45;
    petals.push(
      `<ellipse cx="0" cy="-9.5" rx="3.6" ry="7" transform="rotate(${deg})" fill="${tint}" stroke="#6B5342" stroke-width="0.9"/>`,
    );
  }
  return `<g transform="translate(${round2(cx)} ${round2(cy)}) scale(${round2(scale)})">
    ${petals.join('')}
    <circle cx="0" cy="0" r="4.8" fill="#F2BE42" stroke="${INK}" stroke-width="1.05"/>
    <circle cx="-1.3" cy="-1.3" r="1.7" fill="#FFF3B8" opacity="0.88"/>
  </g>`;
}

/** Plush theatrical locked-room velvet curtains matching 07-House-on-a-laptop.png (full-bleed 0..1000×0..800, zero blur filters). */
function makeLockedCurtainSvg(
  id: string,
  name: string,
  ariaLabel: string,
  palette: {
    bright: string;
    light: string;
    mid: string;
    deep: string;
    shadow: string;
    trimLight: string;
    trimMid: string;
    trimDeep: string;
    toothHi: string;
    toothDark: string;
  },
  seed: number,
): SvgAssetDef {
  // Build 10 organically tapered velvet drapery pleats filling the entire 1000×800 bay seamlessly (no dark side gaps!)
  const folds: string[] = [];
  const foldEdges = [0, 92, 188, 286, 390, 500, 610, 714, 812, 908, 1000];
  for (let i = 0; i < foldEdges.length - 1; i += 1) {
    const x0 = foldEdges[i]!;
    const x1 = foldEdges[i + 1]!;
    const xm = round2((x0 + x1) / 2);
    const flare = i < 5 ? -6 : 6;
    folds.push(
      `<path d="M ${x0} 20 L ${x1} 20 L ${round2(x1 + flare)} 800 L ${round2(x0 + flare)} 800 Z" fill="url(#{{id}}-fold)"/>`,
    );
    folds.push(
      `<path d="M ${xm} 40 C ${round2(xm - 3)} 280 ${round2(xm + 4)} 520 ${round2(xm + flare * 0.7)} 788" fill="none" stroke="${palette.bright}" stroke-width="3.6" opacity="0.28"/>`,
    );
    if (i > 0) {
      folds.push(
        `<line x1="${x0}" y1="24" x2="${round2(x0 + flare)}" y2="800" stroke="${palette.shadow}" stroke-width="5" opacity="0.72"/>`,
      );
    }
  }

  // Scalloped bullion gold fringe along left & right swooping swags
  const fringeLeft: string[] = [];
  const fringeRight: string[] = [];
  for (let i = 0; i <= 14; i += 1) {
    const t = i / 14;
    // Cubic curve from (0, 396) -> (265, 344) -> (424, 214) -> (500, 56)
    const u = 1 - t;
    const lx = round2(u * u * u * 0 + 3 * u * u * t * 255 + 3 * u * t * t * 422 + t * t * t * 500);
    const ly = round2(u * u * u * 392 + 3 * u * u * t * 356 + 3 * u * t * t * 218 + t * t * t * 52);
    const rx = round2(1000 - lx);
    fringeLeft.push(`<circle cx="${lx}" cy="${round2(ly + 10)}" r="6.5" fill="${palette.trimMid}" stroke="${INK_DEEP}" stroke-width="1.3"/>`);
    fringeRight.push(`<circle cx="${rx}" cy="${round2(ly + 10)}" r="6.5" fill="${palette.trimMid}" stroke="${INK_DEEP}" stroke-width="1.3"/>`);
  }

  return {
    id,
    name,
    ariaLabel,
    viewBox: '0 0 1000 800',
    group: 'architecture',
    body: `
  <defs>
    ${linGrad('{{id}}-bg', [[0, palette.shadow], [0.35, palette.deep], [1, palette.shadow]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-fold', [[0, palette.shadow], [0.22, palette.mid], [0.46, palette.light], [0.72, palette.mid], [1, palette.shadow]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-swag-l', [[0, palette.light], [0.35, palette.mid], [0.78, palette.deep], [1, palette.shadow]], 0.15, 0, 0.85, 1)}
    ${linGrad('{{id}}-swag-r', [[0, palette.light], [0.35, palette.mid], [0.78, palette.deep], [1, palette.shadow]], 0.85, 0, 0.15, 1)}
    ${radGrad('{{id}}-brass', [[0, '#FFF8CC'], [0.36, palette.trimLight], [0.75, palette.trimMid], [1, palette.trimDeep]], 0.36, 0.28, 0.72)}
    ${linGrad('{{id}}-brass-v', [[0, '#FFF8CC'], [0.45, palette.trimMid], [1, palette.trimDeep]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-top-ao', [[0, '#0C0814', 0.62], [0.35, '#0C0814', 0.18], [1, '#0C0814', 0]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-bot-ao', [[0, '#0C0814', 0], [0.72, '#0C0814', 0.12], [1, '#0C0814', 0.52]], 0, 0, 0, 1)}
    ${velvetToothPattern('{{id}}-vtooth', palette.toothHi, palette.toothDark, seed, 0.24, 0.22)}
    <pattern id="{{id}}-embroidery" width="96" height="96" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="${palette.trimLight}" stroke-width="1.35" opacity="0.28">
        <path d="M48 12 C56 24 64 34 64 48 C64 62 56 72 48 84 C40 72 32 62 32 48 C32 34 40 24 48 12 Z"/>
        <path d="M18 48 Q30 34 48 48 Q66 62 78 48 M18 48 Q30 62 48 48 Q66 34 78 48"/>
        <circle cx="48" cy="48" r="3.5" fill="${palette.trimLight}"/>
        <circle cx="12" cy="14" r="2.2" fill="${palette.trimLight}"/>
        <circle cx="84" cy="82" r="2.2" fill="${palette.trimLight}"/>
      </g>
    </pattern>
  </defs>

  <g id="{{id}}-curtain-body" stroke-linecap="round" stroke-linejoin="round">
    <!-- Full-bleed pleated velvet curtain panels filling the entire 1000×800 bay -->
    <rect x="0" y="0" width="1000" height="800" fill="url(#{{id}}-bg)"/>
    ${folds.join('\n    ')}
    <rect x="0" y="0" width="1000" height="800" fill="url(#{{id}}-embroidery)"/>
    <rect x="0" y="0" width="1000" height="800" fill="url(#{{id}}-vtooth)" opacity="0.82"/>

    <!-- Deep centre meeting seam shadow & recessed bay ambient occlusion -->
    <rect x="488" y="20" width="24" height="780" fill="#0B0712" opacity="0.46"/>
    <line x1="500" y1="20" x2="500" y2="800" stroke="#08050E" stroke-width="5"/>
    <rect x="0" y="0" width="1000" height="160" fill="url(#{{id}}-top-ao)"/>
    <rect x="0" y="620" width="1000" height="180" fill="url(#{{id}}-bot-ao)"/>
    <!-- Subtle inner-edge bay shadow frames so curtains nestle deeply inside oak pilasters -->
    <rect x="0" y="0" width="22" height="800" fill="#0B0712" opacity="0.34"/>
    <rect x="978" y="0" width="22" height="800" fill="#0B0712" opacity="0.34"/>

    <!-- Opulent lower ornate woven gold hem braid -->
    <rect x="0" y="742" width="1000" height="24" fill="${palette.trimDeep}" opacity="0.72"/>
    <line x1="0" y1="744" x2="1000" y2="744" stroke="${palette.trimLight}" stroke-width="3.5" opacity="0.84"/>
    <line x1="0" y1="754" x2="1000" y2="754" stroke="${palette.trimMid}" stroke-width="4" stroke-dasharray="14 8" opacity="0.86"/>
    <line x1="0" y1="764" x2="1000" y2="764" stroke="${palette.trimLight}" stroke-width="3" opacity="0.78"/>
  </g>

  <!-- Sweeping double-draped theatrical upper velvet swags with golden bullion trim & tassels -->
  <g id="{{id}}-swags" stroke-linecap="round" stroke-linejoin="round">
    <!-- Cast shadows beneath left & right swags -->
    <path d="M 0 38 L 500 38 C 424 234 268 386 0 420 Z" fill="#090610" opacity="0.42"/>
    <path d="M 1000 38 L 500 38 C 576 234 732 386 1000 420 Z" fill="#090610" opacity="0.42"/>

    <!-- Left sculpted velvet swag -->
    <path d="M 0 24 L 500 24 L 500 52 C 422 218 255 356 0 392 Z"
          fill="url(#{{id}}-swag-l)" stroke="${INK_DEEP}" stroke-width="3.4"/>
    <path d="M 0 24 L 500 24 L 500 52 C 422 218 255 356 0 392 Z"
          fill="url(#{{id}}-embroidery)" opacity="0.9"/>
    <path d="M 0 24 L 500 24 L 500 52 C 422 218 255 356 0 392 Z"
          fill="url(#{{id}}-vtooth)" opacity="0.72"/>
    <!-- Sculpted curved swag fold valleys & silk highlight ridges -->
    <g fill="none">
      <path d="M 28 74 C 156 178 308 214 468 72" stroke="${palette.shadow}" stroke-width="7" opacity="0.62"/>
      <path d="M 22 142 C 158 242 296 254 446 116" stroke="${palette.shadow}" stroke-width="6.5" opacity="0.58"/>
      <path d="M 16 226 C 166 298 286 286 420 170" stroke="${palette.shadow}" stroke-width="6" opacity="0.54"/>
      <path d="M 40 52 C 168 152 316 186 474 52" stroke="${palette.bright}" stroke-width="4.5" opacity="0.46"/>
      <path d="M 30 116 C 164 214 302 228 454 94" stroke="${palette.bright}" stroke-width="4" opacity="0.42"/>
      <path d="M 24 196 C 166 272 288 264 430 144" stroke="${palette.bright}" stroke-width="3.6" opacity="0.38"/>
    </g>

    <!-- Right sculpted velvet swag -->
    <path d="M 1000 24 L 500 24 L 500 52 C 578 218 745 356 1000 392 Z"
          fill="url(#{{id}}-swag-r)" stroke="${INK_DEEP}" stroke-width="3.4"/>
    <path d="M 1000 24 L 500 24 L 500 52 C 578 218 745 356 1000 392 Z"
          fill="url(#{{id}}-embroidery)" opacity="0.9"/>
    <path d="M 1000 24 L 500 24 L 500 52 C 578 218 745 356 1000 392 Z"
          fill="url(#{{id}}-vtooth)" opacity="0.72"/>
    <g fill="none">
      <path d="M 972 74 C 844 178 692 214 532 72" stroke="${palette.shadow}" stroke-width="7" opacity="0.62"/>
      <path d="M 978 142 C 842 242 704 254 554 116" stroke="${palette.shadow}" stroke-width="6.5" opacity="0.58"/>
      <path d="M 984 226 C 834 298 714 286 580 170" stroke="${palette.shadow}" stroke-width="6" opacity="0.54"/>
      <path d="M 960 52 C 832 152 684 186 526 52" stroke="${palette.bright}" stroke-width="4.5" opacity="0.46"/>
      <path d="M 970 116 C 836 214 698 228 546 94" stroke="${palette.bright}" stroke-width="4" opacity="0.42"/>
      <path d="M 976 196 C 834 272 712 264 570 144" stroke="${palette.bright}" stroke-width="3.6" opacity="0.38"/>
    </g>

    <!-- Gold scalloped bullion fringe & braided cord edging on both swags -->
    ${fringeLeft.join('')}
    ${fringeRight.join('')}
    <path d="M 0 392 C 255 356 422 218 500 52" fill="none" stroke="${INK_DEEP}" stroke-width="11"/>
    <path d="M 0 392 C 255 356 422 218 500 52" fill="none" stroke="${palette.trimLight}" stroke-width="6.5"/>
    <path d="M 1000 392 C 745 356 578 218 500 52" fill="none" stroke="${INK_DEEP}" stroke-width="11"/>
    <path d="M 1000 392 C 745 356 578 218 500 52" fill="none" stroke="${palette.trimLight}" stroke-width="6.5"/>

    <!-- Plush golden hanging corner tassels on left & right -->
    <g transform="translate(36 392)">
      <circle cx="0" cy="12" r="13" fill="url(#{{id}}-brass)" stroke="${INK_DEEP}" stroke-width="2.4"/>
      <path d="M -12 22 L 12 22 L 20 82 C 8 90 -8 90 -20 82 Z" fill="url(#{{id}}-brass-v)" stroke="${INK_DEEP}" stroke-width="2.4"/>
      <line x1="-6" y1="26" x2="-10" y2="82" stroke="${palette.trimDeep}" stroke-width="1.8"/>
      <line x1="0" y1="26" x2="0" y2="84" stroke="${palette.trimDeep}" stroke-width="1.8"/>
      <line x1="6" y1="26" x2="10" y2="82" stroke="${palette.trimDeep}" stroke-width="1.8"/>
    </g>
    <g transform="translate(964 392)">
      <circle cx="0" cy="12" r="13" fill="url(#{{id}}-brass)" stroke="${INK_DEEP}" stroke-width="2.4"/>
      <path d="M -12 22 L 12 22 L 20 82 C 8 90 -8 90 -20 82 Z" fill="url(#{{id}}-brass-v)" stroke="${INK_DEEP}" stroke-width="2.4"/>
      <line x1="-6" y1="26" x2="-10" y2="82" stroke="${palette.trimDeep}" stroke-width="1.8"/>
      <line x1="0" y1="26" x2="0" y2="84" stroke="${palette.trimDeep}" stroke-width="1.8"/>
      <line x1="6" y1="26" x2="10" y2="82" stroke="${palette.trimDeep}" stroke-width="1.8"/>
    </g>

    <!-- Carved oak curtain pelmet rail & central gilded rosette -->
    <rect x="0" y="0" width="1000" height="32" fill="${PALETTE.oakDeep}" stroke="${INK_DEEP}" stroke-width="2.6"/>
    <line x1="0" y1="10" x2="1000" y2="10" stroke="${PALETTE.oakHighlight}" stroke-width="2.6" opacity="0.65"/>
    <circle cx="500" cy="48" r="22" fill="url(#{{id}}-brass)" stroke="${INK_DEEP}" stroke-width="3"/>
    <circle cx="500" cy="48" r="11" fill="none" stroke="#FFF9D6" stroke-width="1.8" opacity="0.72"/>
  </g>

  <!-- Subtle starry sparkle glints woven into the velvet drapes -->
  <g id="{{id}}-ornament" opacity="0.42">
    <path d="${sparkleGlintPath(210, 505, 16)}" fill="${palette.trimLight}"/>
    <path d="${sparkleGlintPath(336, 636, 12)}" fill="${palette.trimLight}"/>
    <path d="${sparkleGlintPath(790, 505, 16)}" fill="${palette.trimLight}"/>
    <path d="${sparkleGlintPath(664, 636, 12)}" fill="${palette.trimLight}"/>
    <path d="${sparkleGlintPath(180, 180, 14)}" fill="${palette.trimLight}"/>
    <path d="${sparkleGlintPath(820, 180, 14)}" fill="${palette.trimLight}"/>
  </g>

  <!-- Sculpted antique brass storybook keyhole escutcheon dead-centre -->
  <g id="{{id}}-keyhole" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="500" cy="458" rx="68" ry="102" fill="#0A0610" opacity="0.42"/>
    <!-- Ornate Baroque brass backplate -->
    <path d="M 500 344 C 542 344 564 374 554 414 C 548 440 568 474 556 508 C 546 534 526 548 500 548 C 474 548 454 534 444 508 C 432 474 452 440 446 414 C 436 374 458 344 500 344 Z"
          fill="url(#{{id}}-brass)" stroke="${INK_DEEP}" stroke-width="4.2"/>
    <path d="M 500 359 C 530 359 546 382 538 416 C 533 438 549 470 540 498 C 532 520 518 532 500 532 C 482 532 468 520 460 498 C 451 470 467 438 462 416 C 454 382 470 359 500 359 Z"
          fill="none" stroke="#FFF9D6" stroke-width="2.4" opacity="0.82"/>
    <!-- Top & bottom embossed brass screw rivets -->
    <circle cx="500" cy="374" r="6" fill="${palette.trimDeep}" stroke="${INK_DEEP}" stroke-width="1.5"/>
    <circle cx="500" cy="522" r="6" fill="${palette.trimDeep}" stroke="${INK_DEEP}" stroke-width="1.5"/>
    <!-- Crisp bevelled keyhole recess -->
    <circle cx="500" cy="422" r="24" fill="#140D12" stroke="${palette.trimDeep}" stroke-width="2.4"/>
    <path d="M 487 434 L 478 500 C 478 508 487 512 500 512 C 513 512 522 508 522 500 L 513 434 Z" fill="#140D12" stroke="${palette.trimDeep}" stroke-width="2.2"/>
    <path d="M 486 412 A 16 16 0 0 1 514 412" fill="none" stroke="#FFF6C4" stroke-width="2.2" opacity="0.34"/>
  </g>`,
  };
}

export const architectureAssets: SvgAssetDef[] = [
  /* ==========================================================================
   * 1. architecture-house-shell (1200×1600)
   *    Carved honey-oak 5-storey dollhouse cutaway timber frame with turned
   *    pilasters, scrolled brackets, woodgrain, warm bay recesses & brass stars
   * ======================================================================== */
  {
    id: 'architecture-house-shell',
    name: 'Five-storey honey-oak house shell',
    ariaLabel: 'Carved honey-oak five-storey dollhouse cutaway frame with fifteen room bays, fluted turned pilasters, scroll brackets, and brass star medallions',
    viewBox: '0 0 1200 1600',
    group: 'architecture',
    body: (() => {
      const storeyBeamsY = [316, 614, 912, 1210];
      const pilasterCols = [
        { x: 34, w: 38, outer: true },
        { x: 402, w: 33, outer: false },
        { x: 765, w: 33, outer: false },
        { x: 1128, w: 38, outer: true },
      ];
      const bayTops = [52, 350, 648, 946, 1244];

      // Sculpted honey-oak turned pilaster collars/capitals at the top & bottom of every storey bay!
      const capitals = pilasterCols
        .flatMap(({ x, w }) =>
          bayTops.map(
            (by) => `
      <g>
        <!-- Upper carved capital & necking ring -->
        <rect x="${x - 3}" y="${by}" width="${w + 6}" height="12" rx="3" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2"/>
        <line x1="${x}" y1="${by + 4}" x2="${x + w}" y2="${by + 4}" stroke="#FFF2C4" stroke-width="1.5" opacity="0.76"/>
        <rect x="${x - 1}" y="${by + 11}" width="${w + 2}" height="7" rx="2.5" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="1.6"/>
        <!-- Lower moulded plinth base -->
        <rect x="${x - 1}" y="${by + 247}" width="${w + 2}" height="7" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.6"/>
        <rect x="${x - 3}" y="${by + 253}" width="${w + 6}" height="11" rx="3" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2"/>
        <line x1="${x}" y1="${by + 256.5}" x2="${x + w}" y2="${by + 256.5}" stroke="#FFF2C4" stroke-width="1.4" opacity="0.72"/>
      </g>`,
          ),
        )
        .join('');

      // Dressed cottage foundation stone blocks along the bottom base plinth (y=1546..1580)
      const stoneJoints: string[] = [];
      for (let sx = 94; sx < 1120; sx += 76) {
        stoneJoints.push(`<line x1="${sx}" y1="1546" x2="${sx}" y2="1576" stroke="#5A4838" stroke-width="1.8" opacity="0.65"/>`);
      }

      return `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 8101)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C8', '#5E3010', 8117, 0.14, 0.12)}
    ${linGrad('{{id}}-beam', [[0, '#FDE29B'], [0.22, '#ECB259'], [0.64, '#CE8432'], [0.92, '#9D5B1C'], [1, '#753F12']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-back', [[0, '#4E311E'], [0.5, '#3A2315'], [1, '#29170E']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-stone', [[0, '#D4C5AE'], [0.45, '#B7A58C'], [1, '#8C7B66']], 0, 0, 0, 1)}
  </defs>

  <g id="{{id}}-structure" stroke-linecap="round" stroke-linejoin="round">
    <!-- Warm timber dollhouse outer backing box -->
    <rect x="40" y="34" width="1120" height="1508" rx="8" fill="url(#{{id}}-back)" stroke="${INK_DEEP}" stroke-width="4"/>
    <!-- Warm oak bay surrounds matching storybookRoomFrameMarkup outer edge tone for seamless bay registration -->
    ${Object.values(HOUSE_BAY_RECTS)
      .map(
        (b) =>
          `<rect x="${b.x - 1}" y="${b.y - 1}" width="${b.width + 2}" height="${b.height + 2}" fill="#B47334" stroke="${INK_DEEP}" stroke-width="1.4"/>` +
          `<rect x="${b.x + 8}" y="${b.y + 8}" width="${b.width - 16}" height="${b.height - 16}" rx="10" fill="#2F1F18"/>`,
      )
      .join('\n    ')}
  </g>

  <!-- Fluted honey-oak vertical pilasters with turned capitals, woodgrain & plinth collars -->
  <g id="{{id}}-pilasters" stroke-linecap="round" stroke-linejoin="round">
    ${pilasterCols
      .map(
        ({ x, w, outer }) => `
    <g>
      <rect x="${x}" y="${outer ? 26 : 36}" width="${w}" height="${outer ? 1514 : 1492}" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="${outer ? 2.8 : 2.5}"/>
      <rect x="${x}" y="${outer ? 26 : 36}" width="${w}" height="${outer ? 1514 : 1492}" fill="url(#{{id}}-wg-v)" opacity="0.52"/>
      <!-- Crisp classical vertical fluting grooves & warm sunlight catchlight -->
      <line x1="${round2(x + w * 0.28)}" y1="44" x2="${round2(x + w * 0.28)}" y2="1526" stroke="#FFF4C8" stroke-width="1.7" opacity="0.72"/>
      <line x1="${round2(x + w * 0.5)}" y1="44" x2="${round2(x + w * 0.5)}" y2="1526" stroke="#85481A" stroke-width="1.4" opacity="0.48"/>
      <line x1="${round2(x + w * 0.74)}" y1="44" x2="${round2(x + w * 0.74)}" y2="1526" stroke="#783F14" stroke-width="1.6" opacity="0.58"/>
    </g>`,
      )
      .join('')}
    ${capitals}
  </g>

  <!-- Moulded honey-oak inter-storey beams, scrolled outer corbel brackets & carved eaves cornice -->
  <g id="{{id}}-storey-beams" stroke-linecap="round" stroke-linejoin="round">
    <!-- Top eaves cornice meeting roof cleanly -->
    <path d="M 10 26 L 1190 26 L 1184 52 L 16 52 Z" fill="url(#{{id}}-beam)" stroke="${INK}" stroke-width="2.8"/>
    <rect x="16" y="18" width="1168" height="12" rx="4" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.5"/>
    <rect x="16" y="18" width="1168" height="34" fill="url(#{{id}}-wg-h)" opacity="0.44"/>
    <line x1="26" y1="23" x2="1174" y2="23" stroke="#FFF5CA" stroke-width="2" opacity="0.82"/>
    <!-- Carved top eaves outer scroll brackets -->
    <path d="M 14 52 L 42 52 L 38 72 C 30 70 22 62 14 58 Z" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="2"/>
    <path d="M 1186 52 L 1158 52 L 1162 72 C 1170 70 1178 62 1186 58 Z" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="2"/>

    <!-- Inter-storey carved oak beams with subtle cast shadows & scrolled S-corbels -->
    ${storeyBeamsY
      .map(
        (by) => `
    <g>
      <rect x="34" y="${by + 33}" width="1132" height="6" fill="#2A1307" opacity="0.34"/>
      <rect x="12" y="${by}" width="1176" height="34" rx="4.5" fill="url(#{{id}}-beam)" stroke="${INK}" stroke-width="2.7"/>
      <rect x="12" y="${by}" width="1176" height="34" rx="4.5" fill="url(#{{id}}-wg-h)" opacity="0.48"/>
      <!-- Stepped upper cornice lip & bevel highlights -->
      <rect x="6" y="${by - 2}" width="1188" height="9" rx="3.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.2"/>
      <line x1="16" y1="${by + 2}" x2="1184" y2="${by + 2}" stroke="#FFF6CE" stroke-width="1.9" opacity="0.85"/>
      <line x1="24" y1="${by + 25}" x2="1176" y2="${by + 25}" stroke="#7B4115" stroke-width="1.8" opacity="0.58"/>
      <!-- Sculpted S-curved honey-oak eaves corbel brackets on left & right -->
      <path d="M 12 ${by + 34} L 42 ${by + 34} L 38 ${by + 58} C 28 ${by + 54} 24 ${by + 44} 14 ${by + 42} Z"
            fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="2"/>
      <path d="M 20 ${by + 38} C 24 ${by + 44} 28 ${by + 48} 34 ${by + 50}" fill="none" stroke="#F8D690" stroke-width="1.4" opacity="0.62"/>
      <path d="M 1188 ${by + 34} L 1158 ${by + 34} L 1162 ${by + 58} C 1172 ${by + 54} 1176 ${by + 44} 1186 ${by + 42} Z"
            fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="2"/>
      <path d="M 1180 ${by + 38} C 1176 ${by + 44} 1172 ${by + 48} 1166 ${by + 50}" fill="none" stroke="#F8D690" stroke-width="1.4" opacity="0.62"/>
      <!-- Carved circular wooden bosses at outer column junctions -->
      <circle cx="53" cy="${by + 18}" r="11" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="53" cy="${by + 18}" r="5.2" fill="#FBE19C" stroke="${INK_SOFT}" stroke-width="1.1"/>
      <circle cx="1147" cy="${by + 18}" r="11" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="1147" cy="${by + 18}" r="5.2" fill="#FBE19C" stroke="${INK_SOFT}" stroke-width="1.1"/>
    </g>`,
      )
      .join('')}

    <!-- Moulded honey-oak ground foundation beam & dressed stone plinth sill -->
    <rect x="8" y="1508" width="1184" height="40" rx="6" fill="url(#{{id}}-beam)" stroke="${INK}" stroke-width="2.9"/>
    <rect x="8" y="1508" width="1184" height="40" rx="6" fill="url(#{{id}}-wg-h)" opacity="0.48"/>
    <line x1="20" y1="1516" x2="1180" y2="1516" stroke="#FFF6CE" stroke-width="2.2" opacity="0.82"/>
    <line x1="20" y1="1538" x2="1180" y2="1538" stroke="#783E14" stroke-width="1.8" opacity="0.6"/>
    <!-- Dressed limestone cottage foundation blocks -->
    <rect x="22" y="1546" width="1156" height="30" rx="4" fill="url(#{{id}}-stone)" stroke="${INK}" stroke-width="2.4"/>
    <rect x="22" y="1546" width="1156" height="30" rx="4" fill="url(#{{id}}-tooth)" opacity="0.58"/>
    ${stoneJoints.join('')}
    <line x1="28" y1="1551" x2="1172" y2="1551" stroke="#F4ECE0" stroke-width="1.5" opacity="0.68"/>
  </g>

  <!-- Signature gleaming embossed brass star medallions at every interior storey-column junction -->
  <g id="{{id}}-medallions">
    ${[333, 631, 929, 1227]
      .flatMap((cy) => [
        brassStarMarkup(418.5, cy, 17, '{{id}}', true),
        brassStarMarkup(781.5, cy, 17, '{{id}}', true),
      ])
      .join('\n    ')}
    ${brassStarMarkup(418.5, 1528, 14, '{{id}}', true)}
    ${brassStarMarkup(781.5, 1528, 14, '{{id}}', true)}
  </g>`;
    })(),
  },

  /* ==========================================================================
   * 2. architecture-house-roof (1200×280)
   *    Storybook pitched hand-shaded slate shingle roof, weathered brick
   *    chimneys, iron ridge cresting, cathedral conservatory glass gable, and
   *    starry brass-ribbed observatory dome (matching One-More-Storey.png!)
   * ======================================================================== */
  {
    id: 'architecture-house-roof',
    name: 'Dollhouse slate roof and observatory dome',
    ariaLabel: 'Storybook hand-shaded slate shingle roof with twin weathered brick chimneys, iron cresting, Victorian conservatory glass gable, and starry brass-ribbed observatory dome',
    viewBox: '0 0 1200 280',
    group: 'architecture',
    body: (() => {
      const r = seededRng(8201);
      // Individual hand-toned slate roof shingles across 6 pitched courses (clipped neatly to roof polygon!)
      const slateTones = ['#5A6484', '#4F5978', '#667194', '#464F6D', '#5E6888', '#525C7B', '#6E7A9C'];
      const shingles: string[] = [];
      const rowH = 24;
      for (let row = 0; row < 6; row += 1) {
        const y0 = 116 + row * rowH;
        const offset = (row % 2) * 18;
        for (let sx = 12 - offset; sx < 1190; sx += 36) {
          const fill = slateTones[Math.floor(r() * slateTones.length)]!;
          const sw = round2(34.5 + (r() - 0.5) * 2);
          shingles.push(
            `<rect x="${round2(sx)}" y="${y0}" width="${sw}" height="${rowH - 1}" rx="2" fill="${fill}" stroke="#2A3046" stroke-width="1.35"/>` +
              `<line x1="${round2(sx + 2)}" y1="${y0 + 2}" x2="${round2(sx + sw - 2)}" y2="${y0 + 2}" stroke="#9BA8CC" stroke-width="0.9" opacity="0.42"/>`,
          );
        }
      }

      // Weathered hand-laid brick chimney courses helper
      const brickChimney = (x: number, y: number, w: number, h: number, seedOffset: number) => {
        const br = seededRng(8240 + seedOffset);
        const bricks = ['#B85E44', '#CC7356', '#A54E37', '#D68262', '#9C4832', '#C2674C'];
        const rows: string[] = [];
        const bh = 13;
        for (let row = 0; row * bh < h; row += 1) {
          const by = y + row * bh;
          const off = (row % 2) * 11;
          for (let bx = x - off; bx < x + w; bx += 22) {
            const rx = Math.max(x, bx);
            const rw = Math.min(x + w, bx + 22) - rx;
            if (rw < 4) continue;
            const col = bricks[Math.floor(br() * bricks.length)]!;
            rows.push(`<rect x="${round2(rx)}" y="${by}" width="${round2(rw)}" height="${bh}" fill="${col}" stroke="#683022" stroke-width="0.95"/>`);
          }
        }
        return `
        <g>
          <!-- Twin terracotta chimney pots -->
          <rect x="${x + 8}" y="${y - 26}" width="18" height="22" rx="2.5" fill="#C46A4E" stroke="${INK}" stroke-width="2"/>
          <rect x="${x + 5}" y="${y - 30}" width="24" height="7" rx="2.5" fill="#DA8364" stroke="${INK}" stroke-width="1.8"/>
          <rect x="${x + 32}" y="${y - 22}" width="18" height="18" rx="2.5" fill="#B55B40" stroke="${INK}" stroke-width="2"/>
          <rect x="${x + 29}" y="${y - 26}" width="24" height="7" rx="2.5" fill="#CF7658" stroke="${INK}" stroke-width="1.8"/>
          <!-- Main weathered brick stack -->
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#A8523A" stroke="${INK}" stroke-width="2.5"/>
          ${rows.join('')}
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#{{id}}-chimney-shade)"/>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="2.4"/>
          <!-- Stepped corbelled brick cornice crown -->
          <rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="12" rx="3" fill="#CE7658" stroke="${INK}" stroke-width="2.2"/>
          <rect x="${x - 5}" y="${y + 3}" width="${w + 10}" height="8" rx="2" fill="#B0593F" stroke="${INK}" stroke-width="1.9"/>
          <line x1="${x - 4}" y1="${y - 4}" x2="${x + w + 4}" y2="${y - 4}" stroke="#F8C4A4" stroke-width="1.4" opacity="0.72"/>
        </g>`;
      };

      // Ornate wrought-iron roof ridge fleur-de-lis cresting
      const crestPoints = (startX: number, endX: number) => {
        const items: string[] = [];
        for (let cx = startX; cx <= endX; cx += 22) {
          items.push(
            `<path d="M ${cx} 112 Q ${cx + 5.5} 95 ${cx + 11} 112 Q ${cx + 16.5} 95 ${cx + 22} 112" fill="none" stroke="#26293C" stroke-width="1.9"/>` +
              `<line x1="${cx + 11}" y1="112" x2="${cx + 11}" y2="91" stroke="#26293C" stroke-width="1.7"/>` +
              `<circle cx="${cx + 11}" cy="90" r="2.4" fill="#F2C864" stroke="#26293C" stroke-width="0.9"/>`,
          );
        }
        return items.join('');
      };

      return `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 8211)}
    ${paperToothPattern('{{id}}-tooth', '#DCE4F8', '#20263A', 8229, 0.16, 0.14)}
    ${linGrad('{{id}}-slate-shade', [[0, '#96A4C8', 0.24], [0.45, '#3E4662', 0.08], [1, '#1A1F33', 0.45]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-chimney-shade', [[0, '#FFF0D8', 0.18], [0.55, '#4A1F14', 0.06], [1, '#3A160E', 0.34]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-dome-l', [[0, '#9AA0CC'], [0.4, '#606694'], [0.85, '#3D426C'], [1, '#262A4C']], 0, 0, 1, 1)}
    ${linGrad('{{id}}-dome-r', [[0, '#7E84B2'], [0.45, '#4E5380'], [0.88, '#30345B'], [1, '#1F2242']], 1, 0, 0, 1)}
    ${radGrad('{{id}}-night-slit', [[0, '#3C46A6'], [0.58, '#232974'], [1, '#131647']], 0.5, 0.42, 0.68)}
    ${linGrad('{{id}}-glass-gable', [[0, '#F5FBF0', 0.92], [0.55, '#DDF0D2', 0.86], [1, '#BDDCA8', 0.84]], 0, 0, 0.2, 1)}
    ${linGrad('{{id}}-brass', [[0, '#FFF8CC'], [0.38, '#ECC052'], [0.78, '#BD8222'], [1, '#784A10']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-roof-clip">
      <path d="M 24 260 L 138 116 L 1062 116 L 1176 260 Z"/>
    </clipPath>
    <clipPath id="{{id}}-gable-clip">
      <path d="M 60 256 L 238 112 L 412 256 Z"/>
    </clipPath>
  </defs>

  <!-- Twin weathered brick chimneys rising proudly behind the slate roof -->
  <g id="{{id}}-chimneys" stroke-linecap="round" stroke-linejoin="round">
    ${brickChimney(94, 52, 58, 128, 1)}
    ${brickChimney(1048, 52, 58, 128, 2)}
  </g>

  <!-- Pitched hand-shaded slate shingle roof with ornate wrought-iron cresting -->
  <g id="{{id}}-slate-roof" stroke-linecap="round" stroke-linejoin="round">
    <g clip-path="url(#{{id}}-roof-clip)">
      <rect x="20" y="114" width="1160" height="150" fill="#4C5574"/>
      ${shingles.join('')}
      <rect x="20" y="114" width="1160" height="150" fill="url(#{{id}}-tooth)" opacity="0.65"/>
      <rect x="20" y="114" width="1160" height="150" fill="url(#{{id}}-slate-shade)"/>
    </g>
    <path d="M 24 260 L 138 116 L 1062 116 L 1176 260 Z" fill="none" stroke="${INK_DEEP}" stroke-width="3"/>
    <!-- Slate ridge cap & wrought-iron cresting -->
    <rect x="136" y="110" width="928" height="10" rx="3" fill="#687396" stroke="${INK_DEEP}" stroke-width="2.2"/>
    <line x1="142" y1="113" x2="1058" y2="113" stroke="#B6C2E2" stroke-width="1.3" opacity="0.72"/>
    <g id="{{id}}-cresting">
      ${crestPoints(158, 378)}
      ${crestPoints(802, 1022)}
    </g>
    <!-- Turned golden ridge finials -->
    <line x1="238" y1="84" x2="238" y2="112" stroke="${INK_DEEP}" stroke-width="3.2"/>
    <circle cx="238" cy="88" r="7.5" fill="url(#{{id}}-brass-disc)" stroke="${INK_DEEP}" stroke-width="1.8"/>
    <line x1="948" y1="84" x2="948" y2="112" stroke="${INK_DEEP}" stroke-width="3.2"/>
    <circle cx="948" cy="88" r="7.5" fill="url(#{{id}}-brass-disc)" stroke="${INK_DEEP}" stroke-width="1.8"/>
  </g>

  <!-- Left Victorian Conservatory Cathedral Glass Gable Peak (matching One-More-Storey.png!) -->
  <g id="{{id}}-conservatory-gable" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 52 258 L 238 106 L 418 258 Z" fill="#2A3E24" opacity="0.28" transform="translate(3 4)"/>
    <!-- Translucent sunlit glass panes with warm sunlit garden & orange-tree canopy behind -->
    <g clip-path="url(#{{id}}-gable-clip)">
      <rect x="56" y="108" width="360" height="152" fill="url(#{{id}}-glass-gable)"/>
      <path d="M 70 254 C 102 192 152 178 198 214 C 232 168 286 172 324 212 C 358 188 386 208 408 254 Z" fill="#8FB962" opacity="0.52"/>
      <path d="M 102 254 C 136 212 176 206 216 232 C 254 198 302 204 342 238 L 386 254 Z" fill="#6F9A46" opacity="0.44"/>
      <circle cx="192" cy="222" r="5.5" fill="#F29B34" opacity="0.65"/>
      <circle cx="256" cy="214" r="5.5" fill="#F29B34" opacity="0.65"/>
      <circle cx="282" cy="232" r="5" fill="#F5AE46" opacity="0.62"/>
      <polygon points="104,254 218,128 274,128 168,254" fill="#FFFFFF" opacity="0.38"/>
      <polygon points="246,254 316,174 344,196 286,254" fill="#FFFFFF" opacity="0.28"/>
    </g>
    <!-- Ornate Victorian sage-green ironwork gothic fanlight mullions & sunburst ribs -->
    <g fill="none" stroke="#4D6E45" stroke-linecap="round">
      <path d="M 60 256 L 238 112 L 412 256 Z" stroke-width="6.5"/>
      <path d="M 60 256 L 238 112 L 412 256 Z" stroke="#8EB07D" stroke-width="2"/>
      <path d="M 98 256 C 122 184 176 154 238 154 C 300 154 354 184 378 256" stroke-width="4.2"/>
      <path d="M 142 256 C 164 206 198 188 238 188 C 278 188 312 206 334 256" stroke-width="3.2"/>
      <!-- Radial cathedral fanlight spokes -->
      <line x1="238" y1="116" x2="238" y2="256" stroke-width="3.8"/>
      <line x1="238" y1="256" x2="156" y2="178" stroke-width="2.6"/>
      <line x1="238" y1="256" x2="320" y2="178" stroke-width="2.6"/>
      <line x1="238" y1="256" x2="196" y2="146" stroke-width="2.4"/>
      <line x1="238" y1="256" x2="280" y2="146" stroke-width="2.4"/>
      <line x1="238" y1="256" x2="112" y2="214" stroke-width="2.4"/>
      <line x1="238" y1="256" x2="364" y2="214" stroke-width="2.4"/>
    </g>
    <!-- Carved honey-oak gable bargeboard trim & brass finial spire -->
    <path d="M 50 258 L 238 104 L 420 258" fill="none" stroke="${INK}" stroke-width="7.5"/>
    <path d="M 50 258 L 238 104 L 420 258" fill="none" stroke="#ECC06E" stroke-width="3.4"/>
    <line x1="238" y1="74" x2="238" y2="106" stroke="${INK_DEEP}" stroke-width="3.2"/>
    <circle cx="238" cy="82" r="7.5" fill="url(#{{id}}-brass-disc)" stroke="${INK_DEEP}" stroke-width="1.8"/>
    <circle cx="238" cy="70" r="3.5" fill="#FFF2B4" stroke="${INK_DEEP}" stroke-width="1.3"/>
  </g>

  <!-- Central Starry Brass-Ribbed Observatory Dome Cupola -->
  <g id="{{id}}-observatory-dome" stroke-linecap="round" stroke-linejoin="round">
    <!-- Left & right curved metallic twilight dome quarters -->
    <path d="M 412 260 C 414 108 486 38 600 38 L 600 260 Z" fill="url(#{{id}}-dome-l)" stroke="${INK_DEEP}" stroke-width="3"/>
    <path d="M 788 260 C 786 108 714 38 600 38 L 600 260 Z" fill="url(#{{id}}-dome-r)" stroke="${INK_DEEP}" stroke-width="3"/>
    <path d="M 412 260 C 414 108 486 38 600 38 C 714 38 786 108 788 260 Z" fill="url(#{{id}}-tooth)" opacity="0.5"/>
    <!-- Curved specular moonlit dome catchlight -->
    <path d="M 442 246 C 448 148 492 78 564 52" fill="none" stroke="#C8CEEC" stroke-width="7" opacity="0.26"/>

    <!-- Open midnight-sapphire starry viewing slit -->
    <path d="M 552 48 C 578 39 622 39 648 48 C 674 118 692 192 698 258 L 502 258 C 508 192 526 118 552 48 Z"
          fill="url(#{{id}}-night-slit)" stroke="${INK_DEEP}" stroke-width="3"/>
    <!-- Rich twinkling golden stars & constellation glints inside open observatory aperture -->
    <path d="${handDrawnStarPath(600, 94, 9.5, 4.2, 8)}" fill="#FFF6B8" stroke="#D89E28" stroke-width="0.9"/>
    <path d="${handDrawnStarPath(558, 152, 7, 3.2, -12)}" fill="#FFEFA6"/>
    <path d="${handDrawnStarPath(642, 166, 8, 3.5, 16)}" fill="#FFF6B8"/>
    <path d="${handDrawnStarPath(592, 210, 7.5, 3.3, -6)}" fill="#FFEFA6"/>
    <path d="${sparkleGlintPath(626, 122, 6.5)}" fill="#FFFBE0"/>
    <path d="${sparkleGlintPath(568, 224, 5.5)}" fill="#FFFBE0"/>
    <path d="${sparkleGlintPath(652, 222, 6)}" fill="#FFFBE0"/>
    ${[
      [576, 114, 2.2], [616, 74, 1.9], [546, 190, 2.1], [662, 198, 2.0],
      [608, 156, 2.4], [534, 236, 1.8], [624, 240, 2.0], [584, 72, 1.8],
    ]
      .map(([sx, sy, sr]) => `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#FFF9D2" opacity="0.9"/>`)
      .join('')}

    <!-- Heavy sculpted golden brass dome meridian ribs with warm specular highlights -->
    <g fill="none">
      <path d="M 502 258 C 508 192 526 118 552 48" stroke="${INK_DEEP}" stroke-width="9"/>
      <path d="M 502 258 C 508 192 526 118 552 48" stroke="url(#{{id}}-brass)" stroke-width="5.2"/>
      <path d="M 698 258 C 692 192 674 118 648 48" stroke="${INK_DEEP}" stroke-width="9"/>
      <path d="M 698 258 C 692 192 674 118 648 48" stroke="url(#{{id}}-brass)" stroke-width="5.2"/>

      <path d="M 456 258 C 464 148 512 68 584 42" stroke="${INK_DEEP}" stroke-width="8"/>
      <path d="M 456 258 C 464 148 512 68 584 42" stroke="url(#{{id}}-brass)" stroke-width="4.4"/>
      <path d="M 744 258 C 736 148 688 68 616 42" stroke="${INK_DEEP}" stroke-width="8"/>
      <path d="M 744 258 C 736 148 688 68 616 42" stroke="url(#{{id}}-brass)" stroke-width="4.4"/>

      <!-- Outer honey-oak & brass dome arch frame + lower brass collar molding -->
      <path d="M 412 260 C 414 108 486 38 600 38 C 714 38 786 108 788 260" stroke="${INK_DEEP}" stroke-width="8.5"/>
      <path d="M 412 260 C 414 108 486 38 600 38 C 714 38 786 108 788 260" stroke="#EAB85A" stroke-width="4.2"/>
      <path d="M 414 246 Q 600 236 786 246" stroke="${INK_DEEP}" stroke-width="6.5"/>
      <path d="M 414 246 Q 600 236 786 246" stroke="url(#{{id}}-brass)" stroke-width="3.2"/>
    </g>
    <!-- Delicate golden rivets along brass dome ribs -->
    <g fill="#FFF5C2" stroke="${INK_DEEP}" stroke-width="0.9">
      <circle cx="534" cy="96" r="2.6"/><circle cx="518" cy="154" r="2.6"/><circle cx="508" cy="210" r="2.6"/>
      <circle cx="666" cy="96" r="2.6"/><circle cx="682" cy="154" r="2.6"/><circle cx="692" cy="210" r="2.6"/>
    </g>

    <!-- Ornate brass dome cupola collar & celestial pinnacle spire -->
    <path d="M 572 44 Q 600 24 628 44 Z" fill="url(#{{id}}-brass-disc)" stroke="${INK_DEEP}" stroke-width="2.4"/>
    <line x1="600" y1="4" x2="600" y2="34" stroke="${INK_DEEP}" stroke-width="3.6"/>
    <circle cx="600" cy="20" r="10.5" fill="url(#{{id}}-brass-disc)" stroke="${INK_DEEP}" stroke-width="2.1"/>
    <circle cx="597" cy="17" r="3" fill="#FFFCE0" opacity="0.88"/>
    <circle cx="600" cy="6" r="3.6" fill="#FCE088" stroke="${INK_DEEP}" stroke-width="1.4"/>
  </g>

  <!-- Outer left & right carved honey-oak corner finial posts framing the 5th storey roofline -->
  <g id="{{id}}-corner-posts" stroke-linecap="round" stroke-linejoin="round">
    <rect x="40" y="198" width="22" height="58" rx="3" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="51" cy="192" r="9.5" fill="url(#{{id}}-brass-disc)" stroke="${INK}" stroke-width="2"/>
    <rect x="1138" y="198" width="22" height="58" rx="3" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="1149" cy="192" r="9.5" fill="url(#{{id}}-brass-disc)" stroke="${INK}" stroke-width="2"/>
  </g>

  <!-- Moulded honey-oak lower roof eaves fascia connecting seamlessly into architecture-house-shell -->
  <g id="{{id}}-eaves-trim">
    <rect x="16" y="250" width="1168" height="26" rx="5.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.8"/>
    <rect x="16" y="250" width="1168" height="26" rx="5.5" fill="url(#{{id}}-wg-h)" opacity="0.48"/>
    <line x1="28" y1="257" x2="1172" y2="257" stroke="#FFF4C8" stroke-width="2" opacity="0.82"/>
  </g>`;
    })(),
  },

  /* ==========================================================================
   * 3. architecture-house-plinth (1200×240)
   *    Storybook cottage garden plinth with mossy stepping stones, lush purple
   *    lavender spires, blooming pink cabbage roses, white daisies & grassy tufts
   *    CRITICAL: HouseCutaway mounts plinth at y=1768, h=292 with `slice`
   *    (visible X inside 0..1200 is 107..1093; solid meadow starts at y=44 so
   *    the shell's carved honey-oak foundation sill stays 100% visible!).
   * ======================================================================== */
  {
    id: 'architecture-house-plinth',
    name: 'Garden plinth with roses and lavender',
    ariaLabel: 'Storybook cottage garden plinth overflowing with blooming pink cabbage roses, purple lavender spires, white daisies, and mossy stepping stones',
    viewBox: '0 0 1200 240',
    group: 'architecture',
    body: (() => {
      const grassTufts: string[] = [];
      const r = seededRng(8301);
      for (let gx = 120; gx <= 1080; gx += 34) {
        const gy = round2(52 + (r() - 0.5) * 18);
        const h = round2(10 + r() * 11);
        grassTufts.push(
          `<path d="M ${gx} ${gy} Q ${gx - 5} ${gy - h} ${gx - 9} ${gy - h + 2} M ${gx} ${gy} Q ${gx + 1} ${gy - h - 3} ${gx + 2} ${gy - h - 2} M ${gx} ${gy} Q ${gx + 6} ${gy - h + 1} ${gx + 10} ${gy - h + 3}" fill="none" stroke="${r() > 0.5 ? '#8FB856' : '#4C732F'}" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>`,
        );
      }

      return `
  <defs>
    ${linGrad('{{id}}-grass', [[0, '#84AC4E'], [0.28, '#668F3B'], [0.72, '#4A6E2C'], [1, '#335020']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-meadow-glow', [[0, '#B2D472', 0.42], [0.55, '#7EA448', 0.1], [1, '#335020', 0]], 0.5, 0.25, 0.55)}
    ${linGrad('{{id}}-stone', [[0, '#EBE0CE'], [0.5, '#D2C3AB'], [1, '#A3927B']], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#EEF5D0', '#283F18', 8317, 0.16, 0.14)}
  </defs>

  <g id="{{id}}-meadow" stroke-linecap="round" stroke-linejoin="round">
    <!-- Lush rolling cottage lawn starting cleanly at y=44 (leaving shell's oak foundation sill visible!) -->
    <path d="M 0 46 Q 280 38 600 44 Q 920 38 1200 46 L 1200 240 L 0 240 Z" fill="url(#{{id}}-grass)"/>
    <path d="M 0 46 Q 280 38 600 44 Q 920 38 1200 46 L 1200 240 L 0 240 Z" fill="url(#{{id}}-tooth)" opacity="0.72"/>
    <path d="M 0 46 Q 280 38 600 44 Q 920 38 1200 46 L 1200 240 L 0 240 Z" fill="url(#{{id}}-meadow-glow)"/>
    <!-- Soft house foundation cast shadow along lawn edge -->
    <rect x="64" y="42" width="1072" height="18" rx="9" fill="#233916" opacity="0.34"/>
    ${grassTufts.join('')}

    <!-- Winding chiseled mossy sandstone stepping stones leading up to the house -->
    <g id="{{id}}-stepping-stones">
      <ellipse cx="600" cy="96" rx="70" ry="17" fill="#2B441C" opacity="0.3"/>
      <path d="M 534 90 C 544 74 656 74 666 90 C 672 104 646 112 600 112 C 554 112 528 104 534 90 Z"
            fill="url(#{{id}}-stone)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M 552 84 Q 600 79 648 84" fill="none" stroke="#FFFBF0" stroke-width="1.6" opacity="0.72"/>

      <ellipse cx="556" cy="144" rx="58" ry="15" fill="#2B441C" opacity="0.3"/>
      <path d="M 502 138 C 510 125 602 125 610 138 C 614 150 592 156 556 156 C 520 156 498 150 502 138 Z"
            fill="url(#{{id}}-stone)" stroke="${INK}" stroke-width="2"/>

      <ellipse cx="628" cy="196" rx="64" ry="16" fill="#2B441C" opacity="0.3"/>
      <path d="M 568 190 C 578 176 678 176 688 190 C 694 202 668 210 628 210 C 588 210 562 202 568 190 Z"
            fill="url(#{{id}}-stone)" stroke="${INK}" stroke-width="2"/>
    </g>
  </g>

  <!-- Lush organic English cottage garden flower borders hugging BOTH corners & weaving along the front meadow! -->
  <g id="{{id}}-foliage" stroke-linecap="round" stroke-linejoin="round">
    <!-- Billowy layered emerald & olive foliage clouds (no hard diagonal cut lines!) -->
    <g fill="#3A6025" stroke="#233B16" stroke-width="1.8">
      <circle cx="48" cy="140" r="88"/><circle cx="132" cy="160" r="86"/><circle cx="222" cy="186" r="78"/>
      <circle cx="312" cy="212" r="66"/><circle cx="396" cy="232" r="56"/>
      <circle cx="1152" cy="140" r="88"/><circle cx="1068" cy="160" r="86"/><circle cx="978" cy="186" r="78"/>
      <circle cx="888" cy="212" r="66"/><circle cx="804" cy="232" r="56"/>
      <ellipse cx="600" cy="234" rx="260" ry="30"/>
    </g>
    <g fill="#568034" stroke="#2C461B" stroke-width="1.4">
      <ellipse cx="116" cy="134" rx="56" ry="34"/><ellipse cx="198" cy="156" rx="58" ry="34"/>
      <ellipse cx="286" cy="184" rx="56" ry="30"/><ellipse cx="372" cy="208" rx="52" ry="26"/>
      <ellipse cx="454" cy="222" rx="46" ry="20"/>
      <ellipse cx="1084" cy="134" rx="56" ry="34"/><ellipse cx="1002" cy="156" rx="58" ry="34"/>
      <ellipse cx="914" cy="184" rx="56" ry="30"/><ellipse cx="828" cy="208" rx="52" ry="26"/>
      <ellipse cx="746" cy="222" rx="46" ry="20"/>
      <ellipse cx="600" cy="226" rx="140" ry="18"/>
    </g>

    <!-- Dense, painterly violet-purple lavender spires framing BOTH house corners & sweeping richly inward! -->
    <g id="{{id}}-lavender-left">
      ${lavenderSpireMarkup(92, 46, -18, 0.96)}
      ${lavenderSpireMarkup(126, 30, -14, 1.05)}
      ${lavenderSpireMarkup(158, 22, -6, 1.12)}
      ${lavenderSpireMarkup(190, 34, 2, 1.06)}
      ${lavenderSpireMarkup(222, 46, 8, 1.02)}
      ${lavenderSpireMarkup(256, 62, 14, 0.98)}
      ${lavenderSpireMarkup(292, 82, 18, 0.92)}
      ${lavenderSpireMarkup(328, 108, 22, 0.84)}
      ${lavenderSpireMarkup(366, 128, 20, 0.76)}
    </g>
    <g id="{{id}}-lavender-right">
      ${lavenderSpireMarkup(1108, 46, 18, 0.96)}
      ${lavenderSpireMarkup(1074, 30, 14, 1.05)}
      ${lavenderSpireMarkup(1042, 22, 6, 1.12)}
      ${lavenderSpireMarkup(1010, 34, -2, 1.06)}
      ${lavenderSpireMarkup(978, 46, -8, 1.02)}
      ${lavenderSpireMarkup(944, 62, -14, 0.98)}
      ${lavenderSpireMarkup(908, 82, -18, 0.92)}
      ${lavenderSpireMarkup(872, 108, -22, 0.84)}
      ${lavenderSpireMarkup(834, 128, -20, 0.76)}
    </g>
  </g>

  <!-- Exuberant pink & coral storybook cabbage roses + rich white & blush cottage daisy meadow framing the ribbon -->
  <g id="{{id}}-roses-daisies">
    <!-- Left cottage rose clusters (well inside x=107..1093 slice AND edge-to-edge!) -->
    ${gardenRoseMarkup(146, 148, 1.76, 'pink', true)}
    ${gardenRoseMarkup(202, 192, 1.52, 'blush', true)}
    ${gardenRoseMarkup(116, 204, 1.42, 'coral', false)}
    ${gardenRoseMarkup(62, 174, 1.44, 'pink', true)}
    ${gardenRoseMarkup(266, 208, 1.24, 'pink', true)}
    ${gardenRoseMarkup(334, 218, 1.02, 'blush', true)}

    <!-- Right cottage rose clusters -->
    ${gardenRoseMarkup(1054, 148, 1.76, 'pink', true)}
    ${gardenRoseMarkup(998, 192, 1.52, 'blush', true)}
    ${gardenRoseMarkup(1084, 204, 1.42, 'coral', false)}
    ${gardenRoseMarkup(1138, 174, 1.44, 'pink', true)}
    ${gardenRoseMarkup(934, 208, 1.24, 'pink', true)}
    ${gardenRoseMarkup(866, 218, 1.02, 'blush', true)}

    <!-- Rich foreground meadow border of white daisies, blush wild roses & tiny lavender buds -->
    ${[
      [182, 122, 0.94, '#FFFDF6'], [224, 144, 1.08, '#FFFDF6'], [264, 168, 1.04, '#FFFDF6'],
      [308, 174, 0.96, '#FFF8EE'], [354, 196, 1.0, '#FFFDF6'], [396, 208, 0.92, '#FFEAF0'],
      [438, 214, 0.88, '#FFFDF6'], [484, 222, 0.84, '#FFFDF6'], [534, 226, 0.82, '#FFEAF0'],
      [1018, 122, 0.94, '#FFFDF6'], [976, 144, 1.08, '#FFFDF6'], [936, 168, 1.04, '#FFFDF6'],
      [892, 174, 0.96, '#FFF8EE'], [846, 196, 1.0, '#FFFDF6'], [804, 208, 0.92, '#FFEAF0'],
      [762, 214, 0.88, '#FFFDF6'], [716, 222, 0.84, '#FFFDF6'], [666, 226, 0.82, '#FFEAF0'],
      [584, 226, 0.78, '#FFFDF6'], [624, 226, 0.78, '#FFFDF6'],
    ]
      .map(([dx, dy, sc, tint]) => storybookDaisyMarkup(dx as number, dy as number, sc as number, tint as string))
      .join('\n    ')}
  </g>`;
    })(),
  },

  /* ==========================================================================
   * 4. architecture-house-twilight (1200×1800)
   *    Dreamy periwinkle-indigo storybook twilight sky with stars, glowing
   *    crescent moon, misty distant garden tree silhouettes, and lush overhanging
   *    leafy boughs (key accents composed inside x=76..1124 for cutaway slice!)
   * ======================================================================== */
  {
    id: 'architecture-house-twilight',
    name: 'Twilight sky and garden framing',
    ariaLabel: 'Soft periwinkle and lavender twilight sky filled with twinkling golden stars, glowing crescent moon, distant twilight forest silhouettes, and lush overhanging leafy tree boughs',
    viewBox: '0 0 1200 1800',
    group: 'architecture',
    body: (() => {
      // Lush layered storybook overhanging oak/garden boughs top-left & top-right (visible BOTH inside slice x=76..1124 and standalone!)
      const leafSpecLeft: ReadonlyArray<readonly [number, number, number, number, string]> = [
        [86, 26, 24, 1.4, '#4C7430'], [134, 18, 16, 1.35, '#6C943E'], [184, 14, 8, 1.3, '#84AC4C'],
        [232, 22, 18, 1.22, '#628B3A'], [278, 16, -8, 1.15, '#96BC58'], [324, 24, 14, 1.05, '#749C42'],
        [102, 64, 34, 1.36, '#7DA446'], [156, 56, 26, 1.28, '#588236'], [208, 48, 38, 1.18, '#8CB452'],
        [258, 52, 16, 1.08, '#6B923E'], [82, 108, 42, 1.3, '#5E8838'], [126, 98, 32, 1.24, '#8AB250'],
        [168, 92, 48, 1.12, '#6E9640'], [90, 152, 36, 1.22, '#78A044'], [124, 144, 52, 1.1, '#527B32'],
        [84, 198, 44, 1.15, '#68903C'], [108, 232, 54, 1.0, '#84AC4C'],
        // Far outer leaves for wide standalone renders
        [26, 40, 22, 1.4, '#446A2B'], [46, 92, 36, 1.35, '#668E3C'], [32, 150, 40, 1.28, '#547D32'],
      ];
      const leafSpecRight: ReadonlyArray<readonly [number, number, number, number, string]> = leafSpecLeft.map(
        ([lx, ly, rot, sc, fill]) => [1200 - lx, ly, 180 - rot, sc, fill] as const,
      );

      const renderBranchLeaves = (list: ReadonlyArray<readonly [number, number, number, number, string]>) =>
        list
          .map(
            ([lx, ly, rot, sc, fill]) =>
              `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">` +
              `<path d="M 0 0 C 10 -10 26 -9 34 0 C 24 10 10 11 0 0 Z" fill="${fill}" stroke="#273D18" stroke-width="1.15"/>` +
              `<path d="M 4 0 L 25 0" stroke="#D2E892" stroke-width="0.9" opacity="0.58"/>` +
              `</g>`,
          )
          .join('\n      ');

      return `
  <defs>
    ${linGrad('{{id}}-sky', [[0, '#364486'], [0.22, '#5764A8'], [0.48, '#8382BF'], [0.74, '#B09ACC'], [0.9, '#8E8EB2'], [1, '#4E6B3C']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-moon-glow', [[0, '#FFF8C4', 0.82], [0.42, '#FCE07A', 0.3], [0.78, '#EBC058', 0.08], [1, '#EBC058', 0]], 0.5, 0.5, 0.52)}
    ${radGrad('{{id}}-horizon-glow', [[0, '#F5C9CE', 0.28], [0.55, '#B494C8', 0.1], [1, '#4C5594', 0]], 0.5, 0.68, 0.56)}
    ${paperToothPattern('{{id}}-tooth', '#EAE4FF', '#222854', 8401, 0.14, 0.14)}
  </defs>

  <g id="{{id}}-sky-layer">
    <rect x="0" y="0" width="1200" height="1800" fill="url(#{{id}}-sky)"/>
    <rect x="0" y="0" width="1200" height="1800" fill="url(#{{id}}-horizon-glow)"/>
    <rect x="0" y="0" width="1200" height="1800" fill="url(#{{id}}-tooth)" opacity="0.68"/>
    <!-- Soft painterly pastel twilight cloud streaks -->
    <path d="M 70 218 C 148 188 264 190 342 214 C 282 232 146 238 70 218 Z" fill="#C4B6E4" opacity="0.26"/>
    <path d="M 820 198 C 918 168 1036 174 1134 202 C 1046 222 910 222 820 198 Z" fill="#C9BCE8" opacity="0.24"/>
    <path d="M 60 560 C 170 532 280 544 370 572 C 260 594 140 590 60 560 Z" fill="#DFC2DC" opacity="0.2"/>
    <path d="M 850 540 C 960 512 1068 524 1148 552 C 1048 574 934 570 850 540 Z" fill="#DFC2DC" opacity="0.2"/>

    <!-- Dreamy misty dusk woodland tree silhouettes along far left & right garden margins -->
    <g fill="#4E568E" opacity="0.54">
      <path d="M 0 1800 L 0 920 C 32 908 58 936 74 970 C 94 942 128 964 134 1020 C 156 1040 164 1110 156 1190 L 180 1800 Z"/>
      <path d="M 1200 1800 L 1200 910 C 1168 898 1140 928 1126 966 C 1106 942 1072 966 1066 1024 C 1044 1046 1036 1114 1044 1196 L 1020 1800 Z"/>
    </g>
    <g fill="#3E5844" opacity="0.62">
      <path d="M 0 1800 L 0 1280 C 48 1262 96 1296 124 1348 C 148 1342 174 1384 186 1440 L 210 1800 Z"/>
      <path d="M 1200 1800 L 1200 1274 C 1152 1256 1104 1294 1076 1346 C 1052 1340 1026 1384 1014 1440 L 990 1800 Z"/>
    </g>
    <!-- Rolling dusk meadow hill behind house foundation -->
    <ellipse cx="600" cy="1540" rx="640" ry="180" fill="#4B663D" opacity="0.62"/>
  </g>

  <!-- Glowing crescent moon & scattered hand-drawn golden storybook stars -->
  <g id="{{id}}-stars-moon">
    <!-- Glowing golden crescent moon shining clearly in open dusk sky right of the observatory dome & left of the right chimney! -->
    <circle cx="912" cy="56" r="54" fill="url(#{{id}}-moon-glow)"/>
    <path d="M 920 28 C 899 31 888 52 895 72 C 902 90 926 96 942 83 C 924 85 910 72 909 56 C 908 42 912 34 920 28 Z"
          fill="#FFF7BE" stroke="#DFA834" stroke-width="1.8"/>
    <!-- Hand-drawn 5-point golden stars & 4-point sparkles across upper twilight sky -->
    ${[
      [352, 62, 11], [442, 46, 8.5], [752, 48, 12.5], [836, 68, 9.5],
      [278, 86, 9], [164, 152, 7.5], [1082, 198, 7.5], [984, 72, 8],
    ]
      .map(([sx, sy, sr]) => `<path d="${handDrawnStarPath(sx, sy, sr, sr * 0.44, (sx % 23) - 10)}" fill="#FFF6B8" stroke="#D89E28" stroke-width="0.9"/>`)
      .join('\n    ')}
    ${[
      [310, 44, 7], [404, 82, 6.5], [684, 34, 7.5], [798, 42, 6.5],
      [866, 92, 6], [964, 42, 6.5], [220, 128, 6], [104, 286, 6.5], [1096, 294, 6.5],
    ]
      .map(([sx, sy, sr]) => `<path d="${sparkleGlintPath(sx, sy, sr)}" fill="#FFFBE0" opacity="0.9"/>`)
      .join('\n    ')}
    <!-- Warm twinkling twilight garden lantern fireflies tucked in left/right woodland margins -->
    <circle cx="94" cy="1180" r="16" fill="url(#{{id}}-moon-glow)" opacity="0.72"/>
    <circle cx="94" cy="1180" r="3.6" fill="#FFF9CE"/>
    <circle cx="1106" cy="1210" r="16" fill="url(#{{id}}-moon-glow)" opacity="0.72"/>
    <circle cx="1106" cy="1210" r="3.6" fill="#FFF9CE"/>
    ${[
      [194, 74], [386, 36], [492, 28], [648, 24], [716, 66], [826, 28], [948, 102], [1048, 48],
      [96, 390], [1106, 412], [92, 680], [1108, 710],
    ]
      .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="2.6" fill="#FFF9D6" opacity="0.86"/>`)
      .join('\n    ')}
  </g>

  <!-- Lush overhanging storybook leafy oak & garden branches framing top corners -->
  <g id="{{id}}-framing-boughs" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle shadow silhouettes beneath leafy canopy -->
    <path d="M 0 0 L 340 0 C 264 56 172 114 96 220 L 0 264 Z" fill="#20381C" opacity="0.52"/>
    <path d="M 1200 0 L 860 0 C 936 56 1028 114 1104 220 L 1200 264 Z" fill="#20381C" opacity="0.52"/>
    <!-- Organic curving dark-wood branches -->
    <g fill="none" stroke="#3D2618" stroke-width="5.5">
      <path d="M 0 28 C 96 36 196 32 318 22"/>
      <path d="M 28 74 C 98 86 154 78 226 56"/>
      <path d="M 1200 28 C 1104 36 1004 32 882 22"/>
      <path d="M 1172 74 C 1102 86 1046 78 974 56"/>
    </g>
    ${renderBranchLeaves(leafSpecLeft)}
    ${renderBranchLeaves(leafSpecRight)}
  </g>`;
    })(),
  },

  /* ==========================================================================
   * 5. Locked-Room Velvet Curtains (3 family variants, full-bleed 1000×800)
   *    Matching 07-House-on-a-laptop.png (twilight indigo, emerald, claret)
   * ======================================================================== */
  makeLockedCurtainSvg(
    'architecture-house-shutters',
    'Locked room twilight velvet curtains',
    'Closed twilight blue velvet curtains with embroidered gold filigree, bullion fringe, tassels, and an antique brass keyhole sealing an unopened room',
    {
      bright: '#8C97D2',
      light: '#646FA8',
      mid: '#444E84',
      deep: '#2B3260',
      shadow: '#191E40',
      trimLight: '#FCE288',
      trimMid: '#E2AF3E',
      trimDeep: '#966518',
      toothHi: '#A8B2E6',
      toothDark: '#121632',
    },
    8501,
  ),
  makeLockedCurtainSvg(
    'architecture-curtain-emerald',
    'Locked room emerald velvet curtains',
    'Closed forest emerald velvet curtains with embroidered gold filigree, bullion fringe, tassels, and an antique brass keyhole sealing an unopened room',
    {
      bright: '#7FA87E',
      light: '#5A855C',
      mid: '#3B633F',
      deep: '#254429',
      shadow: '#152A18',
      trimLight: '#FCE288',
      trimMid: '#E2AF3E',
      trimDeep: '#966518',
      toothHi: '#9AC298',
      toothDark: '#0E1F11',
    },
    8537,
  ),
  makeLockedCurtainSvg(
    'architecture-curtain-claret',
    'Locked room claret velvet curtains',
    'Closed deep claret velvet curtains with embroidered gold filigree, bullion fringe, tassels, and an antique brass keyhole sealing an unopened room',
    {
      bright: '#D26A78',
      light: '#A84A5A',
      mid: '#7E2E3E',
      deep: '#5A1D2A',
      shadow: '#38101A',
      trimLight: '#FCE288',
      trimMid: '#E2AF3E',
      trimDeep: '#966518',
      toothHi: '#E88A96',
      toothDark: '#260A11',
    },
    8573,
  ),

  /* ==========================================================================
   * 6–8. PRESERVED Living Room Frame & Working/Populated Bookcases
   *      (Exact Living Room shelf baselines [151, 253, 355, 457, 559] preserved!)
   * ======================================================================== */
  {
    id: 'architecture-room-frame',
    name: 'Carved honey-oak room frame',
    ariaLabel: 'Carved honey-oak cutaway room border with side pilasters and decorative botanical crown',
    viewBox: '0 0 1000 800',
    group: 'architecture',
    body: storybookRoomFrameMarkup('{{id}}'),
  },
  {
    id: 'architecture-bookshelf-empty',
    name: 'Empty honey-oak working bookshelf',
    ariaLabel: 'Tall carved honey-oak five-tier bookcase ready to hold finished books',
    viewBox: '0 0 320 620',
    group: 'architecture',
    body: carvedOakBookcaseMarkup('{{id}}', false),
  },
  {
    id: 'architecture-bookshelf-spines',
    name: 'Populated honey-oak bookshelf',
    ariaLabel: 'Tall carved honey-oak bookcase packed with colourful illustrated cloth and leather book spines',
    viewBox: '0 0 320 620',
    group: 'architecture',
    body: carvedOakBookcaseMarkup('{{id}}', true),
  },

  /* ==========================================================================
   * 9. architecture-door-arch (600×720)
   *    Storybook wisteria & ivy arched cottage front door (01-Welcome-Home.png!)
   * ======================================================================== */
  {
    id: 'architecture-door-arch',
    name: 'Wisteria arched cottage front door',
    ariaLabel: 'Planked sage-green arched wooden front door framed by rustic stonework, cascading purple wisteria, glowing wrought-iron lantern, terracotta pink hydrangea pot, lavender, and stepping stones',
    viewBox: '0 0 600 720',
    group: 'architecture',
    body: (() => {
      // Layered cascading lavender-violet wisteria raceme cluster helper
      const wisteriaRaceme = (wx: number, wy: number, lenScale = 1, swing = 0) => {
        const drops: ReadonlyArray<readonly [number, number, number, string]> = [
          [0, 14, 15, '#B284DC'], [-12, 26, 13, '#9869C6'], [11, 28, 13.5, '#C49BE8'],
          [-7, 46, 12.5, '#A678D4'], [9, 48, 12, '#CFB0F0'], [-11, 64, 10.5, '#9262C0'],
          [4, 68, 11, '#B88EE2'], [-3, 86, 9.5, '#A87AD6'], [7, 94, 8.5, '#D2B5F2'],
          [-2, 108, 7.5, '#BE96E6'], [2, 120, 6, '#DFC8F8'],
        ];
        return `<g transform="translate(${wx} ${wy}) rotate(${swing}) scale(1 ${round2(lenScale)})">
          <path d="M 0 0 Q 2 62 0 120" fill="none" stroke="#537836" stroke-width="2.2"/>
          ${drops
            .map(
              ([dx, dy, dr, col]) =>
                `<circle cx="${dx}" cy="${dy}" r="${dr}" fill="${col}" stroke="#4D306E" stroke-width="1.2"/>` +
                `<circle cx="${round2(dx - dr * 0.25)}" cy="${round2(dy - dr * 0.25)}" r="${round2(dr * 0.34)}" fill="#F5EBFF" opacity="0.58"/>`,
            )
            .join('')}
        </g>`;
      };

      // Lush full pink hydrangea bouquet cloud sitting in the left terracotta pot (matching 01-Welcome-Home.png!)
      const hydrangeaPts: ReadonlyArray<readonly [number, number, number, string]> = [
        [36, 476, 13, '#CC5A7C'], [62, 456, 14, '#DC6888'], [94, 444, 15, '#E27090'], [126, 454, 14, '#D66284'], [150, 474, 13, '#CA5678'],
        [32, 502, 13, '#DA6888'], [56, 484, 15, '#EE84A2'], [84, 474, 16, '#F494B0'], [114, 478, 15, '#EE82A0'], [142, 492, 14, '#DF6C8C'],
        [48, 514, 14, '#E47494'], [78, 504, 15, '#F8A4BC'], [108, 506, 15, '#F292AE'], [134, 514, 13, '#DF6E8E'],
        [72, 452, 14, '#F8A6BE'], [104, 454, 14, '#F69EB8'], [92, 474, 15, '#FDBAD0'], [66, 496, 14, '#FAAEC4'],
      ];

      // Individually shaded stone arch voussoirs around the arched doorway
      const voussoirs: string[] = [];
      const stoneCols = ['#D6C4A7', '#C7B393', '#DFCCB2', '#BEAB8C', '#D0BD9F'];
      for (let i = 0; i <= 10; i += 1) {
        const a0 = Math.PI + (i / 11) * Math.PI;
        const a1 = Math.PI + ((i + 1) / 11) * Math.PI;
        const rIn = 138;
        const rOut = 180;
        const cx = 300;
        const cy = 352;
        const p1x = round2(cx + Math.cos(a0) * rIn);
        const p1y = round2(cy + Math.sin(a0) * rIn);
        const p2x = round2(cx + Math.cos(a0) * rOut);
        const p2y = round2(cy + Math.sin(a0) * rOut);
        const p3x = round2(cx + Math.cos(a1) * rOut);
        const p3y = round2(cy + Math.sin(a1) * rOut);
        const p4x = round2(cx + Math.cos(a1) * rIn);
        const p4y = round2(cy + Math.sin(a1) * rIn);
        voussoirs.push(
          `<path d="M ${p1x} ${p1y} L ${p2x} ${p2y} A ${rOut} ${rOut} 0 0 1 ${p3x} ${p3y} L ${p4x} ${p4y} A ${rIn} ${rIn} 0 0 0 ${p1x} ${p1y} Z" fill="${stoneCols[i % stoneCols.length]}" stroke="${INK}" stroke-width="2.1"/>`,
        );
      }

      // Connected climbing cottage ivy vines & dense overlapping pointed foliage framing the entire arch & side masonry!
      const denseCanopyLeaves: ReadonlyArray<readonly [number, number, number, number, string]> = [
        [36, 44, 24, 1.35, '#4A742E'], [82, 34, 14, 1.4, '#6A943E'], [134, 28, 6, 1.38, '#7EA846'],
        [188, 24, 12, 1.35, '#588234'], [246, 22, -6, 1.38, '#88B24C'], [304, 22, 4, 1.4, '#648E3A'],
        [362, 24, -10, 1.35, '#7EA846'], [418, 28, 8, 1.38, '#588234'], [472, 34, -14, 1.4, '#88B24C'],
        [524, 42, -22, 1.36, '#648E3A'], [566, 54, -34, 1.3, '#4A742E'],
        [58, 82, 30, 1.32, '#7EA846'], [114, 72, 18, 1.3, '#588234'], [172, 66, 8, 1.28, '#8AB44E'],
        [232, 62, -6, 1.25, '#66903C'], [300, 60, 0, 1.28, '#84AE4A'], [368, 62, 6, 1.25, '#66903C'],
        [428, 66, -8, 1.28, '#8AB44E'], [486, 74, -18, 1.3, '#588234'], [542, 86, -32, 1.32, '#7EA846'],
        [40, 126, 42, 1.26, '#588234'], [86, 114, 28, 1.24, '#86B04C'], [516, 116, 152, 1.24, '#86B04C'], [558, 128, 138, 1.26, '#588234'],
        // Connected left climbing ivy stems along stone wall (zero floating leaves!)
        [36, 174, 48, 1.22, '#628C38'], [62, 206, 36, 1.18, '#84AE4A'], [38, 246, 52, 1.2, '#4E7830'],
        [54, 288, 38, 1.16, '#7CA644'], [34, 326, 48, 1.22, '#5C8636'], [68, 356, 26, 1.18, '#8EB852'],
        [42, 388, 44, 1.2, '#527C32'], [84, 412, 22, 1.15, '#7EA846'], [48, 436, 38, 1.18, '#66903C'],
        // Connected right climbing ivy stems along stone wall
        [562, 178, 132, 1.22, '#628C38'], [532, 212, 144, 1.18, '#84AE4A'], [560, 252, 128, 1.2, '#4E7830'],
        [526, 294, 142, 1.18, '#7CA644'], [558, 336, 134, 1.22, '#5C8636'], [518, 368, 154, 1.16, '#8EB852'],
        [554, 402, 138, 1.2, '#527C32'], [510, 426, 156, 1.14, '#7EA846'], [550, 452, 140, 1.16, '#66903C'],
      ];

      // Rustic dressed cottage stone courses for the garden wall behind the vines
      const wallMasonry: string[] = [];
      for (let row = 0; row < 12; row += 1) {
        const y = 36 + row * 48;
        wallMasonry.push(`<line x1="16" y1="${y}" x2="584" y2="${y}" stroke="#5A4B38" stroke-width="1.3" opacity="0.34"/>`);
        const off = (row % 2) * 34;
        for (let x = 24 + off; x < 576; x += 68) {
          wallMasonry.push(`<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 48}" stroke="#5A4B38" stroke-width="1.2" opacity="0.3"/>`);
        }
      }

      return `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 8601)}
    ${paperToothPattern('{{id}}-tooth', '#FFF5DC', '#3E2B1C', 8619, 0.18, 0.16)}
    ${linGrad('{{id}}-wall', [[0, '#5A6D44'], [0.38, '#8B896E'], [0.78, '#7A7D5E'], [1, '#4E6538']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-door-wood', [[0, '#4E7440'], [0.28, '#759F5E'], [0.68, '#5E864B'], [1, '#3D6033']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-porthole-glow', [[0, '#FFFEE8'], [0.48, '#FFE38C'], [0.84, '#E8A83A'], [1, '#C47E22']], 0.5, 0.46, 0.58)}
    ${radGrad('{{id}}-lantern-halo', [[0, '#FFF6BC', 0.86], [0.44, '#FBD268', 0.38], [0.8, '#F0B642', 0.08], [1, '#F0B642', 0]], 0.5, 0.5, 0.52)}
    ${linGrad('{{id}}-terracotta', [[0, '#E69666'], [0.42, '#C87246'], [0.85, '#A0522D'], [1, '#783B1E']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-stone-step', [[0, '#E8DAC2'], [0.5, '#C9B698'], [1, '#9A866B']], 0, 0, 0, 1)}
    <clipPath id="{{id}}-card-clip">
      <rect x="14" y="14" width="572" height="692" rx="34"/>
    </clipPath>
  </defs>

  <g clip-path="url(#{{id}}-card-clip)" stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-backdrop">
      <rect x="14" y="14" width="572" height="692" fill="url(#{{id}}-wall)"/>
      ${wallMasonry.join('')}
      <rect x="14" y="14" width="572" height="692" fill="url(#{{id}}-tooth)" opacity="0.68"/>

      <!-- Deep shaded ivy hedge hugging outer left, right & top masonry edges -->
      <path d="M 14 14 L 586 14 L 586 588 L 502 588 C 514 480 500 350 478 242 C 446 154 388 124 300 122 C 212 124 154 154 122 242 C 100 350 86 480 98 588 L 14 588 Z"
            fill="#345824" opacity="0.62"/>

      <!-- Lush mossy cottage lawn & winding sandstone stepping stones at bottom -->
      <path d="M 14 580 Q 300 554 586 580 L 586 706 L 14 706 Z" fill="#5B8438" stroke="#345220" stroke-width="2"/>
      <path d="M 14 600 Q 300 578 586 600 L 586 706 L 14 706 Z" fill="#466E2A" opacity="0.56"/>
      <ellipse cx="300" cy="634" rx="90" ry="18" fill="#294218" opacity="0.32"/>
      <path d="M 216 628 C 228 612 372 612 384 628 C 390 642 356 650 300 650 C 244 650 210 642 216 628 Z"
            fill="url(#{{id}}-stone-step)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M 188 666 C 198 654 282 654 292 666 C 296 678 274 684 240 684 C 206 684 184 678 188 666 Z"
            fill="url(#{{id}}-stone-step)" stroke="${INK}" stroke-width="2"/>
      <path d="M 304 674 C 314 662 414 662 424 674 C 428 686 402 692 364 692 C 326 692 300 686 304 674 Z"
            fill="url(#{{id}}-stone-step)" stroke="${INK}" stroke-width="2"/>
    </g>

    <!-- Dressed rustic stonework arch surround with individual shaded voussoirs -->
    <g id="{{id}}-stone-arch">
      ${[352, 412, 472, 532]
        .map(
          (sy, i) => `
        <rect x="122" y="${sy}" width="40" height="60" rx="3" fill="${stoneCols[i % stoneCols.length]}" stroke="${INK}" stroke-width="2.2"/>
        <rect x="438" y="${sy}" width="40" height="60" rx="3" fill="${stoneCols[(i + 2) % stoneCols.length]}" stroke="${INK}" stroke-width="2.2"/>`,
        )
        .join('')}
      ${voussoirs.join('\n      ')}
      <g fill="#6B9440" opacity="0.72">
        <ellipse cx="142" cy="412" rx="14" ry="4.5"/><ellipse cx="458" cy="472" rx="14" ry="4.5"/>
        <ellipse cx="218" cy="196" rx="12" ry="5" transform="rotate(-32 218 196)"/>
        <ellipse cx="384" cy="198" rx="12" ry="5" transform="rotate(32 384 198)"/>
      </g>
      <rect x="114" y="590" width="372" height="24" rx="5" fill="url(#{{id}}-stone-step)" stroke="${INK}" stroke-width="2.4"/>
      <line x1="124" y1="595" x2="476" y2="595" stroke="#FAF2E4" stroke-width="1.5" opacity="0.72"/>
    </g>

    <!-- Planked sage-green arched cottage timber front door with glowing porthole & golden star knocker -->
    <g id="{{id}}-wooden-door">
      <path d="M 162 590 L 162 352 C 162 246 222 194 300 194 C 378 194 438 246 438 352 L 438 590 Z"
            fill="url(#{{id}}-door-wood)" stroke="${INK_DEEP}" stroke-width="3"/>
      <path d="M 162 590 L 162 352 C 162 246 222 194 300 194 C 378 194 438 246 438 352 L 438 590 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.48"/>
      <path d="M 162 590 L 162 352 C 162 246 222 194 300 194 C 378 194 438 246 438 352 L 438 590 Z"
            fill="url(#{{id}}-tooth)" opacity="0.6"/>
      ${[216, 272, 328, 384]
        .map(
          (px) =>
            `<line x1="${px}" y1="${px === 216 || px === 384 ? 222 : 197}" x2="${px}" y2="590" stroke="#2A4422" stroke-width="2.2" opacity="0.65"/>` +
            `<line x1="${px + 2.5}" y1="${px === 216 || px === 384 ? 226 : 200}" x2="${px + 2.5}" y2="588" stroke="#A6C886" stroke-width="1.1" opacity="0.44"/>`,
        )
        .join('')}
      <path d="M 166 588 L 166 352 C 166 250 224 198 300 198 C 376 198 434 250 434 352 L 434 588"
            fill="none" stroke="#1E3218" stroke-width="6" opacity="0.34"/>

      <!-- Warm candlelit 4-pane circular brass-and-oak porthole window -->
      <circle cx="300" cy="304" r="62" fill="#2A4220" opacity="0.34" transform="translate(2 4)"/>
      <circle cx="300" cy="304" r="60" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="300" cy="304" r="48" fill="url(#{{id}}-porthole-glow)" stroke="${INK}" stroke-width="2.2"/>
      <line x1="300" y1="256" x2="300" y2="352" stroke="${INK}" stroke-width="6.5"/>
      <line x1="252" y1="304" x2="348" y2="304" stroke="${INK}" stroke-width="6.5"/>
      <line x1="300" y1="256" x2="300" y2="352" stroke="#E4A84C" stroke-width="3.2"/>
      <line x1="252" y1="304" x2="348" y2="304" stroke="#E4A84C" stroke-width="3.2"/>
      <path d="M 268 278 A 38 38 0 0 1 320 268" fill="none" stroke="#FFFFFF" stroke-width="3.2" opacity="0.65"/>

      <!-- Sculpted golden brass star knocker & hanging ring -->
      <circle cx="300" cy="448" r="24" fill="none" stroke="#24381C" stroke-width="11" opacity="0.32" transform="translate(2 4)"/>
      <circle cx="300" cy="448" r="24" fill="none" stroke="${INK_DEEP}" stroke-width="12"/>
      <circle cx="300" cy="448" r="24" fill="none" stroke="url(#{{id}}-brass-disc)" stroke-width="7.5"/>
      <path d="${handDrawnStarPath(300, 412, 22, 9.5, 0)}" fill="url(#{{id}}-brass-disc)" stroke="${INK_DEEP}" stroke-width="2.2"/>
      <path d="${handDrawnStarPath(300, 412, 12, 5.2, 0)}" fill="#FFF6C4" opacity="0.58"/>

      <!-- Turned antique brass doorknob -->
      <circle cx="394" cy="448" r="20" fill="#24381C" opacity="0.3" transform="translate(2 3)"/>
      <circle cx="394" cy="448" r="18" fill="url(#{{id}}-brass-disc)" stroke="${INK_DEEP}" stroke-width="2.4"/>
      <circle cx="389" cy="442" r="5.2" fill="#FFFBE0" opacity="0.82"/>
    </g>

    <!-- Connected organic climbing ivy vines, lush canopy leaves & cascading wisteria racemes -->
    <g id="{{id}}-wisteria-and-flowers">
      <g fill="none" stroke="#365624" stroke-width="4.2">
        <path d="M 14 78 C 120 44 210 38 300 42 C 390 38 480 44 586 78"/>
        <path d="M 48 82 C 32 184 62 284 44 388 C 40 434 56 462 72 486"/>
        <path d="M 76 114 C 54 182 88 264 68 358 C 60 398 76 426 96 446"/>
        <path d="M 552 82 C 568 184 538 284 556 388 C 560 434 544 466 528 492"/>
        <path d="M 524 114 C 546 182 512 264 532 358 C 540 398 524 426 504 452"/>
      </g>
      ${denseCanopyLeaves
        .map(
          ([lx, ly, rot, sc, fill]) =>
            `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">` +
            `<path d="M 0 0 C 9 -10 24 -9 32 0 C 22 10 9 11 0 0 Z" fill="${fill}" stroke="#253C16" stroke-width="1.05"/>` +
            `<path d="M 4 0 L 23 0" stroke="#D4EC96" stroke-width="0.85" opacity="0.58"/>` +
            `</g>`,
        )
        .join('')}

      ${wisteriaRaceme(96, 86, 1.04, 6)}
      ${wisteriaRaceme(158, 66, 1.08, 3)}
      ${wisteriaRaceme(222, 54, 0.92, 2)}
      ${wisteriaRaceme(286, 48, 0.72, 0)}
      ${wisteriaRaceme(354, 52, 0.88, -2)}
      ${wisteriaRaceme(420, 64, 1.06, -3)}
      ${wisteriaRaceme(484, 86, 1.18, -5)}
      ${wisteriaRaceme(538, 128, 1.1, -8)}

      <!-- Hanging warm glowing wrought-iron cottage porch lantern on left -->
      <g id="{{id}}-lantern">
        <circle cx="96" cy="280" r="84" fill="url(#{{id}}-lantern-halo)"/>
        <path d="M 28 248 C 34 184 94 176 96 222" fill="none" stroke="${INK_DEEP}" stroke-width="5.2"/>
        <path d="M 32 226 C 52 210 74 216 82 232" fill="none" stroke="${INK_DEEP}" stroke-width="3.2"/>
        <path d="M 70 242 L 122 242 L 114 306 L 78 306 Z" fill="url(#{{id}}-porthole-glow)" stroke="${INK_DEEP}" stroke-width="2.8"/>
        <path d="M 62 242 Q 96 208 130 242 Z" fill="#463128" stroke="${INK_DEEP}" stroke-width="2.4"/>
        <circle cx="96" cy="218" r="5" fill="#463128" stroke="${INK_DEEP}" stroke-width="2"/>
        <rect x="76" y="306" width="40" height="9" rx="3" fill="#463128" stroke="${INK_DEEP}" stroke-width="2.2"/>
        <line x1="96" y1="242" x2="96" y2="306" stroke="${INK_DEEP}" stroke-width="2"/>
        <path d="M 80 250 L 84 298" stroke="#FFFFFF" stroke-width="2.6" opacity="0.6"/>
      </g>

      ${storybookDaisyMarkup(68, 374, 0.94)}
      ${storybookDaisyMarkup(96, 408, 0.88)}
      ${storybookDaisyMarkup(524, 386, 0.96)}
      ${storybookDaisyMarkup(548, 428, 0.88)}
      ${storybookDaisyMarkup(502, 434, 0.82)}

      <g id="{{id}}-hydrangea-pot">
        ${contactShadowEllipse(96, 622, 56, 10, 0.34)}
        <path d="M 46 534 L 146 534 L 130 622 L 62 622 Z" fill="url(#{{id}}-terracotta)" stroke="${INK}" stroke-width="2.5"/>
        <rect x="40" y="516" width="112" height="22" rx="5" fill="url(#{{id}}-terracotta)" stroke="${INK}" stroke-width="2.4"/>
        <line x1="48" y1="522" x2="144" y2="522" stroke="#F8C6A2" stroke-width="1.6" opacity="0.72"/>
        <g fill="#4E7832" stroke="#273F18" stroke-width="1.35">
          <path d="M 48 522 C 18 510 18 478 56 492 Z"/>
          <path d="M 144 522 C 174 510 174 478 136 492 Z"/>
          <path d="M 96 518 C 70 494 122 494 96 518 Z"/>
        </g>
        ${hydrangeaPts
          .map(
            ([hx, hy, hr, col]) => `
          <g transform="translate(${hx} ${hy})">
            <circle cx="-4" cy="-3" r="${round2(hr * 0.56)}" fill="${col}" stroke="#782C46" stroke-width="0.85"/>
            <circle cx="4" cy="-3" r="${round2(hr * 0.56)}" fill="${col}" stroke="#782C46" stroke-width="0.85"/>
            <circle cx="-3.5" cy="4" r="${round2(hr * 0.54)}" fill="${col}" stroke="#782C46" stroke-width="0.85"/>
            <circle cx="3.5" cy="4" r="${round2(hr * 0.54)}" fill="${col}" stroke="#782C46" stroke-width="0.85"/>
            <circle cx="0" cy="0" r="${round2(hr * 0.28)}" fill="#FFEAF2"/>
          </g>`,
          )
          .join('')}
      </g>

      <g id="{{id}}-right-border">
        ${lavenderSpireMarkup(486, 466, -12, 1.18)}
        ${lavenderSpireMarkup(520, 452, 2, 1.26)}
        ${lavenderSpireMarkup(552, 474, 14, 1.12)}
        ${lavenderSpireMarkup(458, 498, -18, 0.98)}
        ${storybookDaisyMarkup(472, 578, 1.08)}
        ${storybookDaisyMarkup(514, 598, 1.14)}
        ${storybookDaisyMarkup(552, 574, 1.0)}
        ${storybookDaisyMarkup(442, 608, 0.94)}
        ${storybookDaisyMarkup(166, 586, 1.06)}
        ${storybookDaisyMarkup(138, 616, 0.98)}
        ${storybookDaisyMarkup(78, 636, 0.92)}
      </g>
    </g>
  </g>
  <rect x="14" y="14" width="572" height="692" rx="34" fill="none" stroke="${INK}" stroke-width="3.2"/>`;
    })(),
  },

  /* ==========================================================================
   * 10. architecture-open-book-panel (800×420)
   *     Heirloom open crimson-leather hardcover storybook resting on a grained
   *     honey-oak shelf ledge with illuminated left prose page, framed pastel
   *     Willow-Wood meadow vignette on right page & green silk bookmark ribbon
   * ======================================================================== */
  {
    id: 'architecture-open-book-panel',
    name: 'Open storybook reading panel',
    ariaLabel: 'Heirloom open crimson hardcover storybook resting on a grained honey-oak ledge with curved cream parchment pages, gilt filigree borders, illuminated storybook meadow vignette, and a forest-green silk bookmark ribbon',
    viewBox: '0 0 800 420',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 8701)}
    ${paperToothPattern('{{id}}-tooth', '#FFF9EC', '#84653E', 8719, 0.16, 0.14)}
    ${linGrad('{{id}}-leather', [[0, '#C44B40'], [0.45, '#9F342D'], [1, '#6E1E1A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-page-l', [[0, '#F5E4C2'], [0.36, '#FFFDF2'], [0.82, '#F9EBD0'], [1, '#CFAF7D']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-page-r', [[0, '#C8A372'], [0.18, '#FAF0D6'], [0.64, '#FFFDF4'], [1, '#F2DFBC']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-ribbon-grad', [[0, '#4E7A42'], [0.48, '#3B6334'], [1, '#264422']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-vig-sky', [[0, '#C4D9EE'], [0.55, '#F9EAD2'], [1, '#FDE3B8']], 0, 0, 0, 1)}
    <clipPath id="{{id}}-vig-clip">
      <path d="M 442 250 L 444 134 Q 530 110 612 130 L 620 246 Q 532 232 442 250 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-shelf-ledge" stroke-linecap="round" stroke-linejoin="round">
    <rect x="20" y="334" width="760" height="60" rx="8" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.8"/>
    <rect x="20" y="334" width="760" height="60" rx="8" fill="url(#{{id}}-wg-h)" opacity="0.5"/>
    <line x1="34" y1="344" x2="766" y2="344" stroke="#FFF4C6" stroke-width="2.2" opacity="0.82"/>
    <line x1="34" y1="382" x2="766" y2="382" stroke="#7A4216" stroke-width="1.8" opacity="0.55"/>
    <ellipse cx="400" cy="340" rx="318" ry="22" fill="#32180A" opacity="0.28"/>
  </g>

  <g id="{{id}}-hardcover" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 86 334 L 114 82 Q 258 62 400 100 Q 542 62 686 82 L 714 334 Q 550 314 400 348 Q 250 314 86 334 Z"
          fill="url(#{{id}}-leather)" stroke="${INK_DEEP}" stroke-width="3"/>
    <path d="M 96 324 L 112 308 M 704 324 L 688 308 M 118 90 L 130 98 M 682 90 L 670 98" stroke="#F4CE6E" stroke-width="2.2" opacity="0.78"/>

    <path d="M 106 320 L 128 94 Q 262 72 400 104 Q 538 72 672 94 L 694 320 Q 544 298 400 334 Q 256 298 106 320 Z"
          fill="#E8D2A8" stroke="${INK}" stroke-width="2.2"/>
    <path d="M 114 312 Q 258 290 400 326 Q 542 290 686 312" fill="none" stroke="#B69462" stroke-width="1.2" opacity="0.75"/>
    <path d="M 118 306 Q 260 284 400 320 Q 540 284 682 306" fill="none" stroke="#B69462" stroke-width="1.1" opacity="0.65"/>

    <path d="M 122 300 L 140 80 Q 264 52 400 92 L 400 316 Q 264 278 122 300 Z"
          fill="url(#{{id}}-page-l)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M 678 300 L 660 80 Q 536 52 400 92 L 400 316 Q 536 278 678 300 Z"
          fill="url(#{{id}}-page-r)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M 122 300 L 140 80 Q 264 52 400 92 Q 536 52 660 80 L 678 300 Q 536 278 400 316 Q 264 278 122 300 Z"
          fill="url(#{{id}}-tooth)" opacity="0.74"/>

    <path d="M 150 276 L 164 102 Q 268 80 376 108 L 376 288 Q 268 260 150 276 Z"
          fill="none" stroke="#C9983A" stroke-width="1.6" opacity="0.78"/>
    <path d="M 650 276 L 636 102 Q 532 80 424 108 L 424 288 Q 532 260 650 276 Z"
          fill="none" stroke="#C9983A" stroke-width="1.6" opacity="0.78"/>

    <!-- Left page: illuminated gilded chapter drop-cap, fine storybook typography lines & botanical tailpiece -->
    <g id="{{id}}-left-prose">
      <rect x="184" y="116" width="32" height="32" rx="4" fill="#F2D78A" stroke="#A67422" stroke-width="1.4"/>
      <path d="M 192 140 L 200 123 L 208 140 M 195 135 L 205 135" fill="none" stroke="#7A2A22" stroke-width="2.2"/>
      <g fill="none" stroke="#8C6E48" stroke-width="1.35" opacity="0.62">
        <path d="M 226 122 Q 290 116 356 126"/>
        <path d="M 226 135 Q 290 129 354 139"/>
        <path d="M 226 148 Q 288 142 350 152"/>
        <path d="M 182 164 Q 268 152 356 166"/>
        <path d="M 180 178 Q 268 166 354 180"/>
        <path d="M 178 192 Q 268 180 356 194"/>
        <path d="M 176 206 Q 266 194 348 208"/>
        <path d="M 174 220 Q 260 210 338 220"/>
        <path d="M 174 234 Q 238 226 300 234"/>
      </g>
      <path d="M 232 252 Q 268 244 304 252" fill="none" stroke="#729644" stroke-width="1.5" opacity="0.72"/>
      ${storybookDaisyMarkup(268, 250, 0.56)}
    </g>

    <!-- Right page: framed pastel storybook Willow-Wood meadow vignette (echoing 10-Reading-Log.png!) -->
    <g id="{{id}}-right-vignette">
      <g clip-path="url(#{{id}}-vig-clip)">
        <rect x="438" y="112" width="188" height="142" fill="url(#{{id}}-vig-sky)"/>
        <path d="M 438 192 C 474 172 512 174 548 186 C 578 172 604 174 626 184 L 626 254 L 438 254 Z" fill="#A6A4C8" opacity="0.75"/>
        <path d="M 438 202 Q 530 186 626 204 L 626 254 L 438 254 Z" fill="#8FB458"/>
        <path d="M 520 202 C 508 214 542 222 574 232 C 546 244 494 242 478 232 C 506 222 496 212 520 202 Z" fill="#A6CFE8" opacity="0.86"/>
        <path d="M 438 134 C 482 114 558 112 624 134 C 588 152 544 140 520 144 C 492 140 462 156 438 134 Z" fill="#5D863A"/>
        <g stroke="#78A246" stroke-width="2" opacity="0.82">
          <path d="M 464 136 Q 460 164 468 184"/><path d="M 488 132 Q 486 158 492 174"/>
          <path d="M 578 134 Q 582 162 574 182"/><path d="M 600 138 Q 604 166 596 188"/>
        </g>
        ${storybookDaisyMarkup(472, 224, 0.52)}
        ${storybookDaisyMarkup(586, 222, 0.54)}
        <path d="${handDrawnStarPath(534, 152, 6, 2.7, 10)}" fill="#FFF6B8" stroke="#D49B2A" stroke-width="0.7"/>
      </g>
      <path d="M 442 250 L 444 134 Q 530 110 612 130 L 620 246 Q 532 232 442 250 Z"
            fill="none" stroke="#B6822A" stroke-width="1.8"/>
      <path d="M 484 264 Q 532 258 580 264" fill="none" stroke="#9B7C54" stroke-width="1.4" opacity="0.58"/>
    </g>

    <line x1="400" y1="92" x2="400" y2="320" stroke="${INK_SOFT}" stroke-width="2.4" opacity="0.74"/>
  </g>

  <g id="{{id}}-ribbon" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 392 316 L 414 316 L 424 406 L 404 388 L 386 406 Z"
          fill="#26140A" opacity="0.28" transform="translate(3 3)"/>
    <path d="M 390 314 L 414 314 L 422 404 L 402 386 L 384 404 Z"
          fill="url(#{{id}}-ribbon-grad)" stroke="${INK_DEEP}" stroke-width="2.2"/>
    <line x1="395" y1="318" x2="391" y2="392" stroke="#F4D278" stroke-width="1.35" opacity="0.78"/>
    <line x1="409" y1="318" x2="414" y2="392" stroke="#F4D278" stroke-width="1.35" opacity="0.78"/>
  </g>`,
  },
];
