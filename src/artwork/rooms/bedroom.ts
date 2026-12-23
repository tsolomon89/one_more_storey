import type { RoomArtDefinition, SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  contactShadowEllipse,
  linGrad,
  paperToothPattern,
  radGrad,
  round2,
  seededRng,
  storybookRoomFrameMarkup,
  velvetToothPattern,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

/* ============================================================================
 * 04 · Bedroom — Storybook Colored-Pencil Room & Pair Artwork (Pass 2)
 * Look A: Rose Quilt        (04-Bedroom.png left frame)
 * Look B: Bluebell Cottage  (04-Bedroom.png right frame)
 *
 * Shared 3/4 Bed & Linen Geometry Contract (1000×800 room space):
 *   bed slot   : x=344, y=224, width=604, height=484 (viewBox 0 0 604 484)
 *   linen slot : x=356, y=318, width=584, height=368 (viewBox 0 0 584 368)
 *   Room-to-bed   offset: bx = rx - 344, by = ry - 224
 *   Room-to-linen offset: lx = rx - 356, ly = ry - 318
 *   Canonical 4 posts (room space):
 *     Back-left   : cx=374, finialY=246, footY=636
 *     Back-right  : cx=776, finialY=246, down to y=492
 *     Front-left  : cx=556, finialY=444 (r=17), shaft x=544..568, footY=696
 *     Front-right : cx=912, finialY=436 (r=17), shaft x=900..924, footY=682
 *   Shared front footboard arch curve (room space):
 *     M 567 562 Q 650 520 734 518 Q 818 520 901 554
 *   Shared lower footboard rail top (room space):
 *     M 567 632 L 901 622
 *
 * Both beds keep clean ivory linen mattress & neutral back bolsters only.
 * Both linens wrap pillows + quilts inside exact post-clearance <mask> cutouts
 * so front brass/blue spindle finials and shafts stand crisply in front of
 * both pillows and quilts across all four bed × linen combinations.
 * ========================================================================== */

const INK = STORYBOOK_INK.wood;
const INK_SOFT = STORYBOOK_INK.woodSoft;
const INK_BLUE = '#3B4863';
const INK_ROSE = '#5C2224';

/* ---------- Botanical & Storybook Surface Helpers ---------- */

/** Layered storybook garden rose with spiral inner petals and optional serrated leaves. */
function gardenRoseMarkup(
  cx: number,
  cy: number,
  scale = 1,
  variant: 'pink' | 'crimson' | 'blush' | 'fabric' | 'damask' = 'pink',
  withLeaves = true,
): string {
  const pal =
    variant === 'crimson'
      ? { outer: '#9E2A2F', mid: '#C84448', inner: '#EA7472', hi: '#FAD0C4', stroke: '#5F181C', leaf: '#5C7B3C' }
      : variant === 'damask'
        ? { outer: '#881E22', mid: '#A82E32', inner: '#CF5454', hi: '#F29A92', stroke: '#5B1418', leaf: '#6F1E22' }
        : variant === 'blush'
          ? { outer: '#E57F8A', mid: '#F4A6AE', inner: '#FDD0D2', hi: '#FFF3EC', stroke: '#7D3B44', leaf: '#6A8E46' }
          : variant === 'fabric'
            ? { outer: '#BD4648', mid: '#D96B68', inner: '#EE9B92', hi: '#FBE1D4', stroke: '#7A2A2D', leaf: '#748E4D' }
            : { outer: '#D85A6C', mid: '#EF8493', inner: '#FBB4BE', hi: '#FFE8E6', stroke: '#6E2734', leaf: '#5A7D38' };

  const leaves = withLeaves
    ? `<path d="M -17 4 C -24 -2 -20 -11 -11 -7 C -10 -1 -12 3 -17 4 Z" fill="${pal.leaf}" stroke="${pal.stroke}" stroke-width="0.85"/>
       <path d="M 16 5 C 24 0 21 -10 12 -6 C 11 0 12 4 16 5 Z" fill="${pal.leaf}" stroke="${pal.stroke}" stroke-width="0.85"/>
       <path d="M -5 13 C -11 20 0 23 5 15 Z" fill="${pal.leaf}" stroke="${pal.stroke}" stroke-width="0.8"/>`
    : '';

  return `<g transform="translate(${round2(cx)} ${round2(cy)}) scale(${round2(scale)})">
    ${leaves}
    <circle cx="-6" cy="-4" r="7.5" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="6.5" cy="-3.5" r="7.2" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="-5" cy="5.5" r="7.4" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="5.5" cy="5.5" r="7.2" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <circle cx="0" cy="-6.8" r="6.8" fill="${pal.mid}" stroke="${pal.stroke}" stroke-width="0.88"/>
    <circle cx="0" cy="0.5" r="8.2" fill="${pal.mid}" stroke="${pal.stroke}" stroke-width="0.88"/>
    <path d="M -6.2 -1.2 C -5.5 -6.5 4.8 -7.2 6.4 -1.8 C 7.6 3.5 2.4 7.4 -3.2 6.2 C -6.8 5.2 -7.4 1.6 -5 -1.4"
          fill="${pal.inner}" stroke="${pal.stroke}" stroke-width="0.88"/>
    <path d="M -3.4 0.4 C -2.8 -3.4 2.8 -3.6 3.5 0 C 3.8 2.6 0.6 4 -1.8 2.6 C -3 1.8 -2.2 -1 0.4 -1"
          fill="none" stroke="${pal.stroke}" stroke-width="0.95" stroke-linecap="round"/>
    <path d="M -4.2 -3.4 C -1.5 -5.4 2.5 -5.2 4.5 -2.8" fill="none" stroke="${pal.hi}" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
  </g>`;
}

/** Graceful nodding woodland bluebell sprig with arching stem, grass blades, and tri-tipped bells. */
function bluebellSprigMarkup(
  x: number,
  y: number,
  scale = 1,
  flip = false,
  tone: 'vivid' | 'soft' | 'ceramic' = 'vivid',
): string {
  const sx = flip ? -scale : scale;
  const pal =
    tone === 'ceramic'
      ? { stem: '#4B6398', leaf: '#5C77B2', bell: '#5A75B6', hi: '#A8BFE8', stroke: '#32446E' }
      : tone === 'soft'
        ? { stem: '#687FA8', leaf: '#8299C2', bell: '#7B92C4', hi: '#CFDDF5', stroke: '#4A5B82' }
        : { stem: '#54733D', leaf: '#6E914C', bell: '#6882C2', hi: '#B9CBF2', stroke: '#394B76' };

  const bell = (bx: number, by: number, rot: number, s = 1) => `
    <g transform="translate(${round2(bx)} ${round2(by)}) rotate(${rot}) scale(${round2(s)})">
      <path d="M 0 -5 C 4.5 -4.5 6.4 0.5 7.4 6.2 C 5.2 5.4 3.4 6.8 2.4 8.2 C 1 6.4 -1 6.4 -2.4 8.2 C -3.4 6.8 -5.2 5.4 -7.4 6.2 C -6.4 0.5 -4.5 -4.5 0 -5 Z"
            fill="${pal.bell}" stroke="${pal.stroke}" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M -2.2 -2.6 C -3 0.2 -3.2 2.8 -3.8 4.8" fill="none" stroke="${pal.hi}" stroke-width="1.2" stroke-linecap="round" opacity="0.82"/>
      <ellipse cx="0" cy="-5" rx="2.4" ry="1.3" fill="${pal.stem}"/>
    </g>`;

  return `<g transform="translate(${round2(x)} ${round2(y)}) scale(${round2(sx)} ${round2(scale)})">
    <path d="M 0 22 C -6 8 -14 -4 -22 -11 C -12 -6 -4 2 0 14 Z" fill="${pal.leaf}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <path d="M 1 22 C 9 10 18 0 24 -7 C 14 -2 6 6 2 15 Z" fill="${pal.leaf}" stroke="${pal.stroke}" stroke-width="0.9"/>
    <path d="M 0 22 C -1 3 4 -15 20 -24" fill="none" stroke="${pal.stem}" stroke-width="2" stroke-linecap="round"/>
    <path d="M 0 21 C -4 4 -11 -10 -18 -17" fill="none" stroke="${pal.stem}" stroke-width="1.5" stroke-linecap="round"/>
    ${bell(20, -19, 24, 0.96)}
    ${bell(12, -13, 18, 0.92)}
    ${bell(4, -5, 10, 0.88)}
    ${bell(-18, -13, -24, 0.84)}
  </g>`;
}

/** Delicate repeating damask/foliate pattern for wallpaper & velvet drapes. */
function damaskPattern(id: string, motifColor: string, accentColor: string, opacity = 0.26): string {
  return `
  <pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse">
    <g fill="none" stroke="${motifColor}" stroke-width="1.05" opacity="${opacity}">
      <path d="M32 6 C38 14 44 22 44 32 C44 42 38 50 32 58 C26 50 20 42 20 32 C20 22 26 14 32 6 Z"/>
      <path d="M32 16 C35 22 38 26 38 32 C38 38 35 42 32 48 C29 42 26 38 26 32 C26 26 29 22 32 16 Z" fill="${accentColor}" fill-opacity="0.35"/>
      <path d="M18 32 C12 26 8 28 10 34 C12 38 16 36 18 32 Z M46 32 C52 26 56 28 54 34 C52 38 48 36 46 32 Z"/>
      <path d="M0 0 C6 8 12 16 12 26 M64 0 C58 8 52 16 52 26 M0 64 C6 56 12 48 12 38 M64 64 C58 56 52 48 52 38"/>
      <circle cx="32" cy="32" r="2.8" fill="${motifColor}"/>
      <circle cx="0" cy="32" r="2.2" fill="${motifColor}"/>
      <circle cx="64" cy="32" r="2.2" fill="${motifColor}"/>
    </g>
  </pattern>`;
}

/** Lush continuous trailing terracotta-rose chintz fabric pattern for Look A curtains. */
function roseChintzPattern(id: string): string {
  return `
  <pattern id="${id}" width="84" height="118" patternUnits="userSpaceOnUse">
    <g stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
      <!-- Graceful intertwining botanical vine stems -->
      <path d="M 18 0 C 32 24 10 56 28 84 C 38 98 28 110 18 118" fill="none" stroke="#8C995C" stroke-width="1.6"/>
      <path d="M 64 0 C 50 28 74 62 56 92 C 48 104 56 112 64 118" fill="none" stroke="#8C995C" stroke-width="1.6"/>
      <path d="M 22 44 C 38 38 48 48 62 42 M 26 92 C 42 86 50 96 60 90" fill="none" stroke="#9EA86E" stroke-width="1.25"/>
      <!-- Soft botanical sage & terracotta foliage leaves -->
      <g fill="#A8AF70" stroke="#6B7842" stroke-width="0.8">
        <path d="M 14 26 C 4 20 8 10 18 16 Z"/>
        <path d="M 34 32 C 44 26 42 16 32 22 Z"/>
        <path d="M 52 62 C 42 54 46 46 56 52 Z"/>
        <path d="M 74 68 C 82 60 78 52 70 58 Z"/>
        <path d="M 16 78 C 6 72 10 62 20 68 Z"/>
        <path d="M 46 106 C 36 100 40 92 48 98 Z"/>
      </g>
      <!-- Clustered cottage roses & dainty rosebuds filling the chintz print densely -->
      ${gardenRoseMarkup(24, 28, 0.72, 'fabric', true)}
      ${gardenRoseMarkup(62, 62, 0.76, 'fabric', true)}
      ${gardenRoseMarkup(26, 90, 0.68, 'fabric', true)}
      ${gardenRoseMarkup(64, 14, 0.56, 'blush', false)}
      ${gardenRoseMarkup(44, 50, 0.48, 'blush', false)}
      ${gardenRoseMarkup(62, 104, 0.52, 'fabric', false)}
      <circle cx="42" cy="18" r="2.6" fill="#D26966"/>
      <circle cx="14" cy="58" r="2.4" fill="#D26966"/>
      <circle cx="76" cy="36" r="2.6" fill="#D87B74"/>
      <circle cx="42" cy="82" r="2.5" fill="#D26966"/>
    </g>
  </pattern>`;
}

/** Lush continuous trailing bluebell & willow-leaf fabric pattern for Look B curtains. */
function bluebellChintzPattern(id: string): string {
  return `
  <pattern id="${id}" width="88" height="124" patternUnits="userSpaceOnUse">
    <g stroke-linecap="round" stroke-linejoin="round" opacity="0.84">
      <!-- Sweeping arching botanical cottage stems -->
      <path d="M 20 0 C 36 28 12 62 30 92 C 40 108 30 118 20 124" fill="none" stroke="#687FA8" stroke-width="1.7"/>
      <path d="M 68 0 C 52 32 76 66 58 98 C 48 112 58 118 68 124" fill="none" stroke="#687FA8" stroke-width="1.7"/>
      <!-- Slender curling blue-slate botanical willow leaves -->
      <g fill="#8DA1CA" stroke="#536892" stroke-width="0.85">
        <path d="M 22 18 C 8 12 6 2 18 8 Z"/>
        <path d="M 28 34 C 42 26 44 16 32 22 Z"/>
        <path d="M 64 26 C 50 18 52 8 62 16 Z"/>
        <path d="M 70 44 C 84 36 82 26 72 32 Z"/>
        <path d="M 18 66 C 4 58 6 48 18 56 Z"/>
        <path d="M 26 84 C 40 76 42 66 30 72 Z"/>
        <path d="M 62 84 C 48 76 50 66 60 74 Z"/>
        <path d="M 66 104 C 80 96 78 86 68 92 Z"/>
      </g>
      <!-- Graceful nodding bluebell sprigs woven seamlessly across the fabric -->
      ${bluebellSprigMarkup(26, 44, 0.78, false, 'soft')}
      ${bluebellSprigMarkup(62, 72, 0.8, true, 'soft')}
      ${bluebellSprigMarkup(28, 108, 0.72, true, 'soft')}
      ${bluebellSprigMarkup(66, 22, 0.68, false, 'soft')}
    </g>
  </pattern>`;
}

/** Full-bleed bedroom floorboards (`0 0 920 148`) with molded baseboard, grain, bevels & nails. */
function bedroomFloorMarkup(p: string, tone: 'oak' | 'pale'): string {
  const isOak = tone === 'oak';
  const r = seededRng(isOak ? 4109 : 4127);
  const plankYs = [16, 36, 58, 82, 108, 136, 148];
  const fills = isOak
    ? ['#B67A44', '#C4884E', '#AD713D', '#C98E54', '#B97C44', '#A86C39']
    : ['#C9975E', '#D7A76E', '#C18F57', '#DCB078', '#CC9B62', '#BA8850'];
  const seamColor = isOak ? '#6D3E1C' : '#7E4E24';
  const hiColor = isOak ? '#EAC28C' : '#F8DCA8';
  const grainStroke = isOak ? '#7E4B23' : '#966432';

  const planks: string[] = [];
  for (let row = 0; row < plankYs.length - 1; row += 1) {
    const y0 = plankYs[row]!;
    const y1 = plankYs[row + 1]!;
    const h = y1 - y0;
    const baseFill = fills[row % fills.length]!;
    planks.push(`<rect x="0" y="${y0}" width="920" height="${h}" fill="${baseFill}"/>`);

    for (let g = 0; g < 3; g += 1) {
      const gy = round2(y0 + 3 + (g + 0.5) * ((h - 6) / 3));
      const wave = round2((r() - 0.5) * 3.2);
      planks.push(
        `<path d="M 0 ${gy} Q 230 ${round2(gy + wave)} 460 ${gy} T 920 ${round2(gy - wave * 0.6)}" fill="none" stroke="${grainStroke}" stroke-width="0.95" opacity="${round2(0.18 + r() * 0.14)}"/>`,
      );
    }

    const jointBase = (row * 168 + 112) % 260;
    for (let jx = jointBase; jx < 900; jx += 252) {
      const x = round2(jx + (r() - 0.5) * 24);
      planks.push(`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${seamColor}" stroke-width="1.3" opacity="0.65"/>`);
      planks.push(`<line x1="${round2(x + 1.5)}" y1="${y0 + 1}" x2="${round2(x + 1.5)}" y2="${y1 - 1}" stroke="${hiColor}" stroke-width="0.9" opacity="0.4"/>`);
      planks.push(`<circle cx="${round2(x - 6)}" cy="${round2(y0 + h * 0.34)}" r="1.15" fill="${seamColor}" opacity="0.6"/>`);
      planks.push(`<circle cx="${round2(x - 6)}" cy="${round2(y0 + h * 0.72)}" r="1.15" fill="${seamColor}" opacity="0.6"/>`);
    }

    planks.push(`<line x1="0" y1="${round2(y0 + 1.4)}" x2="920" y2="${round2(y0 + 1.4)}" stroke="${hiColor}" stroke-width="1.15" opacity="0.48"/>`);
    planks.push(`<line x1="0" y1="${y1}" x2="920" y2="${y1}" stroke="${seamColor}" stroke-width="1.45" opacity="0.72"/>`);
  }

  return `
  <defs>
    ${linGrad(`${p}-skirt`, isOak
      ? [[0, '#DDA264'], [0.35, '#BD7F44'], [0.8, '#975D2B'], [1, '#75441D']]
      : [[0, '#E9BE84'], [0.35, '#CE9B60'], [0.8, '#AA7842'], [1, '#84592B']], 0, 0, 0, 1)}
    ${radGrad(`${p}-sunwash`, [[0, '#FFF4CE', isOak ? 0.2 : 0.3], [0.65, '#FFE8B0', isOak ? 0.08 : 0.14], [1, '#FFE8B0', 0]], isOak ? 0.42 : 0.65, 0.45, 0.56)}
    ${linGrad(`${p}-edge-ao`, [[0, '#441E09', 0.34], [0.12, '#441E09', 0], [0.88, '#441E09', 0], [1, '#441E09', 0.34]], 0, 0, 1, 0)}
    ${linGrad(`${p}-top-ao`, [[0, '#3D1B08', 0.38], [0.4, '#3D1B08', 0.1], [1, '#3D1B08', 0]], 0, 0, 0, 1)}
    ${paperToothPattern(`${p}-tooth`, '#FFF0C6', '#56290D', isOak ? 4153 : 4177, 0.16, 0.15)}
  </defs>
  <g id="${p}-floor">
    <g id="${p}-planks">
      ${planks.join('\n      ')}
      <rect x="0" y="16" width="920" height="132" fill="url(#${p}-tooth)" opacity="0.72"/>
      <rect x="0" y="16" width="920" height="132" fill="url(#${p}-sunwash)"/>
      <rect x="0" y="16" width="920" height="22" fill="url(#${p}-top-ao)"/>
      <rect x="0" y="16" width="920" height="132" fill="url(#${p}-edge-ao)"/>
    </g>
    <g id="${p}-baseboard">
      <rect x="0" y="0" width="920" height="16" fill="url(#${p}-skirt)" stroke="${INK}" stroke-width="1.6"/>
      <line x1="0" y1="3.2" x2="920" y2="3.2" stroke="${hiColor}" stroke-width="1.35" opacity="0.75"/>
      <line x1="0" y1="11.5" x2="920" y2="11.5" stroke="${seamColor}" stroke-width="1.15" opacity="0.55"/>
    </g>
  </g>`;
}

/** Carved honey-gold scalloped cottage baroque landscape frame (`0 0 288 158`). */
function bedroomPictureFrameMarkup(
  p: string,
  artDefs: string,
  artContent: string,
  seed: number,
): string {
  const outer =
    'M 20 14 C 54 17 104 16 144 6 C 184 16 234 17 268 14 C 279 13 283 20 280 34 C 277 56 278 68 281 79 C 278 90 277 102 280 124 C 283 138 279 145 268 144 C 234 141 184 142 144 150 C 104 142 54 141 20 144 C 9 145 5 138 8 124 C 11 102 10 90 7 79 C 10 68 11 56 8 34 C 5 20 9 13 20 14 Z';
  const groove =
    'M 26 20 C 58 22 106 21 144 13 C 182 21 230 22 262 20 C 270 19 274 24 272 35 C 269 56 270 68 273 79 C 270 90 269 102 272 123 C 274 134 270 139 262 138 C 230 136 182 137 144 143 C 106 137 58 136 26 138 C 18 139 14 134 16 123 C 19 102 18 90 15 79 C 18 68 19 56 16 35 C 14 24 18 19 26 20 Z';

  return `
  <defs>
    ${linGrad(`${p}-gold`, [[0, '#FCE398'], [0.22, '#E9B958'], [0.58, '#CE9032'], [0.88, '#AE6F1F'], [1, '#8A5114']], 0, 0, 0.2, 1)}
    ${woodGrainPatterns(p, 'oak', seed)}
    ${paperToothPattern(`${p}-canvas-tooth`, '#FFF6DF', '#5D3D24', seed + 19, 0.16, 0.14)}
    <clipPath id="${p}-canvas-clip">
      <rect x="28" y="26" width="232" height="106" rx="3"/>
    </clipPath>
    ${artDefs}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="${p}-shadow">
      <path d="${outer}" transform="translate(3 5)" fill="#3D1A09" opacity="0.24"/>
    </g>
    <g id="${p}-frame">
      <path d="${outer}" fill="url(#${p}-gold)" stroke="${INK}" stroke-width="2.1"/>
      <path d="${outer}" fill="url(#${p}-wg-h)" opacity="0.45"/>
      <path d="${groove}" fill="none" stroke="${INK_SOFT}" stroke-width="1.35" opacity="0.72"/>
      <path d="M 24 16 C 58 19 106 18 144 9 C 182 18 230 19 264 16" fill="none" stroke="#FFF4C8" stroke-width="1.5" opacity="0.86"/>
      <path d="M 122 14 Q 144 6 166 14 Q 144 21 122 14 Z" fill="#F8D47C" stroke="${INK_SOFT}" stroke-width="1.05"/>
      <circle cx="144" cy="13.5" r="3" fill="#FFF3C2" stroke="${INK_SOFT}" stroke-width="0.9"/>
      <circle cx="19" cy="21" r="4.2" fill="#FBE094" stroke="${INK_SOFT}" stroke-width="1.1"/>
      <circle cx="269" cy="21" r="4.2" fill="#FBE094" stroke="${INK_SOFT}" stroke-width="1.1"/>
      <circle cx="19" cy="137" r="4.2" fill="#DFAA49" stroke="${INK_SOFT}" stroke-width="1.1"/>
      <circle cx="269" cy="137" r="4.2" fill="#DFAA49" stroke="${INK_SOFT}" stroke-width="1.1"/>
      <rect x="24" y="22" width="240" height="114" rx="4" fill="#AE7122" stroke="${INK}" stroke-width="1.6"/>
    </g>
    <g id="${p}-artwork" clip-path="url(#${p}-canvas-clip)">
      ${artContent}
      <rect x="28" y="26" width="232" height="106" fill="url(#${p}-canvas-tooth)" opacity="0.72"/>
      <rect x="28" y="26" width="232" height="6" fill="#3B1A08" opacity="0.18"/>
      <rect x="28" y="26" width="5" height="106" fill="#3B1A08" opacity="0.14"/>
    </g>
    <rect x="28" y="26" width="232" height="106" rx="3" fill="none" stroke="${INK}" stroke-width="1.55"/>
  </g>`;
}

/** Shared antique brass turned post (in bed-local coordinates: bx = rx - 344, by = ry - 224). */
function brassPostMarkup(p: string, cx: number, finialY: number, footY: number, isFront: boolean): string {
  const rBall = isFront ? 17 : 15.5;
  const hw = isFront ? 11.5 : 10;
  const collarY = finialY + rBall + 5;
  const collar2Y = collarY + 13;
  const railRingY = footY - (isFront ? 56 : 48);
  const footTopY = footY - 19;

  return `
  <g>
    ${isFront ? contactShadowEllipse(cx, footY + 2, 22, 6, 0.32) : contactShadowEllipse(cx, footY + 1, 18, 5, 0.24)}
    <rect x="${round2(cx - hw)}" y="${round2(collarY + 2)}" width="${round2(hw * 2)}" height="${round2(footTopY - collarY)}" rx="3"
          fill="url(#${p}-brass-v)" stroke="${INK}" stroke-width="2"/>
    <line x1="${round2(cx - hw * 0.42)}" y1="${round2(collar2Y + 4)}" x2="${round2(cx - hw * 0.42)}" y2="${round2(footTopY - 4)}"
          stroke="#FFF7CC" stroke-width="2.1" opacity="0.74"/>
    <ellipse cx="${cx}" cy="${round2(footY - 7)}" rx="${round2(hw + 1.5)}" ry="9" fill="url(#${p}-brass-ball)" stroke="${INK}" stroke-width="1.9"/>
    <rect x="${round2(cx - hw - 2.5)}" y="${round2(footTopY - 5)}" width="${round2((hw + 2.5) * 2)}" height="8.5" rx="4"
          fill="url(#${p}-brass-h)" stroke="${INK}" stroke-width="1.8"/>
    <rect x="${round2(cx - hw - 2.5)}" y="${round2(railRingY)}" width="${round2((hw + 2.5) * 2)}" height="9" rx="4"
          fill="url(#${p}-brass-h)" stroke="${INK}" stroke-width="1.8"/>
    <rect x="${round2(cx - hw - 2.5)}" y="${round2(collar2Y)}" width="${round2((hw + 2.5) * 2)}" height="8" rx="3.8"
          fill="url(#${p}-brass-h)" stroke="${INK}" stroke-width="1.8"/>
    <ellipse cx="${cx}" cy="${round2(collarY + 4)}" rx="${round2(hw + 2.5)}" ry="6" fill="url(#${p}-brass-h)" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="${cx}" cy="${finialY}" r="${rBall}" fill="url(#${p}-brass-ball)" stroke="${INK}" stroke-width="2.1"/>
    <ellipse cx="${round2(cx - rBall * 0.34)}" cy="${round2(finialY - rBall * 0.32)}" rx="${round2(rBall * 0.28)}" ry="${round2(rBall * 0.2)}"
             transform="rotate(-28 ${round2(cx - rBall * 0.34)} ${round2(finialY - rBall * 0.32)})" fill="#FFFBE2" opacity="0.88"/>
  </g>`;
}

/** Shared weathered slate-blue turned wooden spindle post matching exact brass post footprint! */
function blueSpindlePostMarkup(p: string, cx: number, finialY: number, footY: number, isFront: boolean): string {
  const rBall = isFront ? 17 : 15.5;
  const hw = isFront ? 11.8 : 10.5;
  const collarY = finialY + rBall + 4;
  const blockTopY = isFront ? 298 : 226;
  const footTopY = footY - 22;

  const beadYs: number[] = [];
  for (let by = collarY + 8; by < blockTopY - 10; by += 19) {
    beadYs.push(by);
  }
  const beads = beadYs
    .map(
      (by) => `
      <ellipse cx="${cx}" cy="${round2(by)}" rx="${round2(hw + 1.2)}" ry="8.4" fill="url(#${p}-blue-v)" stroke="${INK_BLUE}" stroke-width="1.9"/>
      <path d="M ${round2(cx - hw * 0.6)} ${round2(by - 3.5)} Q ${round2(cx - hw * 0.15)} ${round2(by - 5.2)} ${round2(cx + hw * 0.25)} ${round2(by - 3.2)}"
            fill="none" stroke="#E4EEF9" stroke-width="1.4" opacity="0.72"/>
      <ellipse cx="${cx}" cy="${round2(by + 9.2)}" rx="${round2(hw - 1.6)}" ry="3.2" fill="#5D7294" stroke="${INK_BLUE}" stroke-width="1.35"/>`,
    )
    .join('');

  return `
  <g>
    ${isFront ? contactShadowEllipse(cx, footY + 2, 22, 6, 0.32) : contactShadowEllipse(cx, footY + 1, 18, 5, 0.24)}
    <path d="M ${round2(cx - hw + 1)} ${footTopY} L ${round2(cx + hw - 1)} ${footTopY} L ${round2(cx + 7.5)} ${round2(footY - 3)} Q ${cx} ${round2(footY + 2)} ${round2(cx - 7.5)} ${round2(footY - 3)} Z"
          fill="url(#${p}-blue-v)" stroke="${INK_BLUE}" stroke-width="2"/>
    <ellipse cx="${cx}" cy="${round2(footTopY + 3)}" rx="${round2(hw + 1.5)}" ry="5.5" fill="url(#${p}-blue-v)" stroke="${INK_BLUE}" stroke-width="1.7"/>
    <rect x="${round2(cx - hw)}" y="${round2(blockTopY - 6)}" width="${round2(hw * 2)}" height="${round2(footTopY - blockTopY + 8)}" rx="2.5"
          fill="url(#${p}-blue-v)" stroke="${INK_BLUE}" stroke-width="2.1"/>
    <rect x="${round2(cx - hw)}" y="${round2(blockTopY - 6)}" width="${round2(hw * 2)}" height="${round2(footTopY - blockTopY + 8)}" rx="2.5"
          fill="url(#${p}-tooth)" opacity="0.62"/>
    <line x1="${round2(cx - hw + 4)}" y1="${round2(blockTopY)}" x2="${round2(cx - hw + 4)}" y2="${round2(footTopY - 4)}"
          stroke="#DCE7F5" stroke-width="1.8" opacity="0.65"/>
    <rect x="${round2(cx - hw + 1.5)}" y="${round2(collarY)}" width="${round2((hw - 1.5) * 2)}" height="${round2(blockTopY - collarY)}"
          fill="url(#${p}-blue-v)" stroke="${INK_BLUE}" stroke-width="1.7"/>
    ${beads}
    <ellipse cx="${cx}" cy="${round2(collarY + 1)}" rx="${round2(hw)}" ry="4.5" fill="#7D93B8" stroke="${INK_BLUE}" stroke-width="1.6"/>
    <circle cx="${cx}" cy="${finialY}" r="${rBall}" fill="url(#${p}-blue-ball)" stroke="${INK_BLUE}" stroke-width="2.1"/>
    <ellipse cx="${round2(cx - rBall * 0.34)}" cy="${round2(finialY - rBall * 0.32)}" rx="${round2(rBall * 0.28)}" ry="${round2(rBall * 0.2)}"
             transform="rotate(-28 ${round2(cx - rBall * 0.34)} ${round2(finialY - rBall * 0.32)})" fill="#EFF5FC" opacity="0.84"/>
  </g>`;
}

/** Shared plush neutral cream back bolsters & fitted ivory mattress (`0 0 604 484`). */
function neutralMattressAndPillowsMarkup(p: string): string {
  return `
  <g id="${p}-neutral-mattress">
    <!-- Grounded under-bed shadow onto floor -->
    <ellipse cx="328" cy="428" rx="236" ry="30" fill="#3B1A09" opacity="0.22"/>
    <!-- Plush softly pinched neutral cream back bolsters nestled against the headboard -->
    <g id="${p}-back-pillows">
      <!-- Far-left angled bolster pillow -->
      <path d="M 48 256 C 40 226 30 188 34 166 C 54 156 108 154 146 162 C 158 176 168 214 168 248 Z"
            fill="url(#${p}-ivory-pillow)" stroke="${INK_SOFT}" stroke-width="1.9"/>
      <path d="M 42 174 C 72 166 108 164 140 168" fill="none" stroke="#FFFFFF" stroke-width="1.8" opacity="0.68"/>
      <path d="M 52 246 C 46 218 42 192 44 176" fill="none" stroke="#D1B790" stroke-width="1.4" opacity="0.55"/>
      <!-- Center-left tall plump ivory bolster leaning softly left -->
      <path d="M 104 248 C 96 206 84 162 92 142 C 128 134 218 130 258 136 C 276 146 284 196 284 244 Z"
            fill="url(#${p}-ivory-pillow)" stroke="${INK_SOFT}" stroke-width="2"/>
      <path d="M 100 148 C 146 140 212 138 252 144" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.72"/>
      <path d="M 110 242 C 102 204 94 166 100 150" fill="none" stroke="#D5BC96" stroke-width="1.3" opacity="0.55"/>
      <!-- Right-side tall plump ivory bolster leaning softly right -->
      <path d="M 270 244 C 266 196 268 150 282 136 C 328 134 402 142 440 154 C 456 166 468 208 472 248 Z"
            fill="url(#${p}-ivory-pillow)" stroke="${INK_SOFT}" stroke-width="2"/>
      <path d="M 290 146 C 336 144 398 152 434 162" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.72"/>
    </g>
    <!-- Soft ivory fitted mattress & neat box valance (NO colored blanket baked in!) -->
    <path d="M 38 298 C 40 264 62 246 122 238 C 218 226 392 226 488 242 C 538 252 564 274 568 312 L 568 398 L 214 408 L 54 366 C 36 346 34 324 38 298 Z"
          fill="url(#${p}-ivory-sheet)" stroke="${INK_SOFT}" stroke-width="2"/>
    <path d="M 38 298 C 40 264 62 246 122 238 C 218 226 392 226 488 242 C 538 252 564 274 568 312 L 568 398 L 214 408 L 54 366 C 36 346 34 324 38 298 Z"
          fill="url(#${p}-tooth)" opacity="0.45"/>
    <path d="M 52 288 C 122 260 398 258 524 282" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.65"/>
    <path d="M 68 278 C 52 308 48 338 56 364 M 102 272 C 86 306 82 342 90 374 M 142 268 C 128 308 126 348 134 384"
          fill="none" stroke="#C7B293" stroke-width="1.4" opacity="0.62"/>
  </g>`;
}

/** Shared post-clearance `<mask>` for `bedroom-linen-a` and `bedroom-linen-b` (`0 0 584 368`).
 *  Wraps BOTH pillows AND quilts so front-left `(cx=200, finialY=126)` & front-right `(cx=556, finialY=118)`
 *  finials and shafts stand 100% cleanly IN FRONT in all 4 combinations!
 */
function linenPostClearanceMask(p: string): string {
  return `
  <mask id="${p}-post-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="584" height="368">
    <rect x="0" y="0" width="584" height="368" fill="#FFFFFF"/>
    <!-- Front-left footboard post (cx=200, finial cy=126 r=17.5, shaft x=188.5..211.5) -->
    <circle cx="200" cy="126" r="17.5" fill="#000000"/>
    <rect x="188.5" y="140" width="23" height="228" rx="3" fill="#000000"/>
    <!-- Front-right footboard post (cx=556, finial cy=118 r=17.5, shaft x=544.5..567.5) -->
    <circle cx="556" cy="118" r="17.5" fill="#000000"/>
    <rect x="544.5" y="132" width="23" height="236" rx="3" fill="#000000"/>
  </mask>`;
}

/* ============================================================================
 * 1. Architectural Shell & Foreground Frame Overlay
 * ========================================================================== */

const bedroomShell: SvgAssetDef = {
  id: 'bedroom-shell',
  name: 'Bedroom arched garden window',
  ariaLabel: 'Sunlit arched honey-oak cottage window opening onto leafy golden morning garden foliage',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 4201)}
    ${linGrad('{{id}}-sky', [[0, '#FFFDF0'], [0.4, '#FCF6D4'], [0.76, '#E7F0C2'], [1, '#CFE2A6']], 0, 0, 0.25, 1)}
    ${radGrad('{{id}}-sun', [[0, '#FFFCE8', 0.94], [0.55, '#FFF5C4', 0.38], [1, '#FFF5C4', 0]], 0.38, 0.3, 0.62)}
    ${linGrad('{{id}}-pane-shine', [[0, '#FFFFFF', 0.34], [0.45, '#FFFFFF', 0.08], [1, '#FFFFFF', 0]], 0, 0, 1, 1)}
    <clipPath id="{{id}}-glass-clip">
      <path d="M 102 414 L 102 222 C 102 152 136 124 178 124 C 220 124 252 152 252 222 L 252 414 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-arched-window" stroke-linecap="round" stroke-linejoin="round">
    <!-- Cast shadows around window frame & sill -->
    <path d="M 88 432 L 274 432 L 274 452 L 88 452 Z" fill="#462010" opacity="0.22"/>
    <path d="M 94 420 L 94 220 C 94 142 132 112 180 112 C 228 112 264 142 264 220 L 264 420 Z"
          fill="#4A2412" opacity="0.16" transform="translate(4 4)"/>

    <!-- Outer arched honey-oak window casing -->
    <path d="M 90 422 L 90 220 C 90 140 130 110 178 110 C 226 110 264 140 264 220 L 264 422 Z"
          fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M 90 422 L 90 220 C 90 140 130 110 178 110 C 226 110 264 140 264 220 L 264 422 Z"
          fill="url(#{{id}}-wg-v)" opacity="0.48"/>
    <path d="M 96 418 L 96 222 C 96 146 134 117 178 117 C 222 117 258 146 258 222 L 258 418"
          fill="none" stroke="#FBE5B0" stroke-width="1.5" opacity="0.72"/>

    <!-- Sunlit layered garden foliage clipped inside arched panes -->
    <g id="{{id}}-garden-vista" clip-path="url(#{{id}}-glass-clip)">
      <rect x="98" y="120" width="158" height="298" fill="url(#{{id}}-sky)"/>
      <rect x="98" y="120" width="158" height="298" fill="url(#{{id}}-sun)"/>

      <!-- Soft painterly background garden canopy & hedgerows -->
      <path d="M 96 290 C 122 270 156 278 184 264 C 212 252 234 260 256 272 L 256 418 L 96 418 Z" fill="#D2E4A2" opacity="0.65"/>
      <path d="M 96 342 C 128 320 170 332 204 316 C 228 308 244 316 256 326 L 256 418 L 96 418 Z" fill="#AFCE78" opacity="0.72"/>
      <path d="M 96 382 C 134 366 178 372 216 358 C 234 352 246 358 256 368 L 256 418 L 96 418 Z" fill="#8DB456" opacity="0.74"/>

      <!-- Dappled sunlit climbing garden ivy sprays & pointed foliage -->
      <g id="{{id}}-garden-vines">
        <!-- Soft backlit chartreuse canopy clusters -->
        <g fill="#C6E088" opacity="0.78">
          <ellipse cx="122" cy="176" rx="22" ry="14"/>
          <ellipse cx="228" cy="186" rx="24" ry="16"/>
          <ellipse cx="182" cy="152" rx="20" ry="12"/>
          <ellipse cx="128" cy="288" rx="24" ry="15"/>
          <ellipse cx="222" cy="296" rx="22" ry="14"/>
        </g>
        <!-- Slender curling vine stems -->
        <path d="M 104 148 C 132 182 142 224 128 272 C 118 310 134 348 118 394" fill="none" stroke="#64863C" stroke-width="1.9" opacity="0.82"/>
        <path d="M 248 158 C 218 194 206 238 220 284 C 230 318 214 358 226 402" fill="none" stroke="#5A7C34" stroke-width="1.9" opacity="0.82"/>
        <path d="M 160 124 C 176 160 192 190 174 236 C 166 258 178 276 170 300" fill="none" stroke="#769A4A" stroke-width="1.5" opacity="0.72"/>
        <!-- Pointed storybook garden leaves -->
        ${[
          [124, 174, -28, 1.0, '#A8CC66'], [142, 196, 32, 0.9, '#C0DE7E'], [114, 224, -40, 1.05, '#8FB752'],
          [138, 250, 26, 0.95, '#B7D674'], [120, 286, -24, 1.0, '#96BE58'], [142, 318, 38, 0.92, '#AED06C'],
          [118, 356, -32, 1.0, '#84AC4A'], [138, 384, 24, 0.9, '#9DC35E'],
          [226, 182, 152, 1.0, '#B8D876'], [208, 206, 212, 0.92, '#95BC58'], [234, 238, 146, 1.02, '#C2DF82'],
          [214, 268, 206, 0.95, '#8CB450'], [230, 304, 158, 1.0, '#A8CC68'], [212, 342, 214, 0.94, '#88B04C'],
          [178, 162, 26, 0.88, '#CBE48E'], [166, 198, -32, 0.85, '#AED16B'], [184, 232, 30, 0.82, '#C2DE82'],
        ]
          .map(
            ([lx, ly, rot, sc, fill]) =>
              `<path d="M 0 0 C 8 -8 18 -6 22 0 C 16 7 7 8 0 0 Z" transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})" fill="${fill}" stroke="#4E6D2B" stroke-width="1.05"/>`,
          )
          .join('\n        ')}
      </g>

      <!-- Diagonal golden morning light glints across panes -->
      <polygon points="102,140 168,124 252,256 252,324 102,196" fill="url(#{{id}}-pane-shine)"/>
      <polygon points="102,256 238,414 188,414 102,306" fill="url(#{{id}}-pane-shine)" opacity="0.65"/>
    </g>

    <!-- Wooden arched cottage window mullions (2 vertical × 4 horizontal panes) -->
    <g id="{{id}}-mullions">
      <rect x="148" y="124" width="8" height="292" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="200" y="126" width="8" height="290" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="102" y="196" width="150" height="8" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="102" y="264" width="150" height="8" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="102" y="334" width="150" height="8" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.5"/>
      <line x1="150" y1="130" x2="150" y2="412" stroke="#FCE8B4" stroke-width="1.1" opacity="0.72"/>
      <line x1="202" y1="132" x2="202" y2="412" stroke="#FCE8B4" stroke-width="1.1" opacity="0.72"/>
      <line x1="106" y1="198" x2="248" y2="198" stroke="#FCE8B4" stroke-width="1.1" opacity="0.72"/>
      <line x1="106" y1="266" x2="248" y2="266" stroke="#FCE8B4" stroke-width="1.1" opacity="0.72"/>
      <line x1="106" y1="336" x2="248" y2="336" stroke="#FCE8B4" stroke-width="1.1" opacity="0.72"/>
    </g>

    <path d="M 102 414 L 102 222 C 102 152 136 124 178 124 C 220 124 252 152 252 222 L 252 414 Z"
          fill="none" stroke="${INK}" stroke-width="2.1"/>

    <!-- Projecting honey-oak molded window sill -->
    <g id="{{id}}-sill">
      <path d="M 80 412 L 274 412 L 278 424 L 76 424 Z" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.1"/>
      <rect x="78" y="423" width="198" height="12" rx="3" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="2"/>
      <rect x="86" y="434" width="182" height="7" rx="2" fill="#A66A32" stroke="${INK}" stroke-width="1.6"/>
      <line x1="86" y1="416.5" x2="268" y2="416.5" stroke="#FFF2C6" stroke-width="1.6" opacity="0.82"/>
    </g>
  </g>`,
};

const bedroomOverlay: SvgAssetDef = {
  id: 'bedroom-frame-overlay',
  name: 'Bedroom carved oak arch frame',
  ariaLabel: 'Carved honey-oak storybook bedroom doorway frame with botanical acanthus scrolls and floor sill',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}'),
};

/* ============================================================================
 * 2. Wallpapers & Floorboards
 * ========================================================================== */

const bedroomWallRose: SvgAssetDef = {
  id: 'bedroom-wall-rose',
  name: 'Dusty rose damask wall',
  ariaLabel: 'Warm dusty-rose vintage damask storybook wallpaper with gentle sunlit glow',
  viewBox: '0 0 920 590',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-bg', [[0, '#BC7C79'], [0.24, '#D2968F'], [0.58, '#DCA39B'], [0.88, '#C68983'], [1, '#B0706E']], 0, 0, 1, 0.35)}
    ${radGrad('{{id}}-glow', [[0, '#F7D7C2', 0.44], [0.55, '#E4B0A4', 0.16], [1, '#844645', 0.26]], 0.52, 0.46, 0.62)}
    ${linGrad('{{id}}-top-ao', [[0, '#663031', 0.28], [0.24, '#663031', 0.06], [1, '#663031', 0]], 0, 0, 0, 1)}
    ${damaskPattern('{{id}}-damask', '#945251', '#EBB8AE', 0.3)}
    ${paperToothPattern('{{id}}-tooth', '#FCE4D6', '#7A3E3D', 4301, 0.22, 0.18)}
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="920" height="590" fill="url(#{{id}}-bg)"/>
    <rect x="0" y="0" width="920" height="590" fill="url(#{{id}}-damask)"/>
    <rect x="0" y="0" width="920" height="590" fill="url(#{{id}}-tooth)"/>
    <rect x="0" y="0" width="920" height="590" fill="url(#{{id}}-glow)"/>
    <rect x="0" y="0" width="920" height="160" fill="url(#{{id}}-top-ao)"/>
  </g>`,
};

const bedroomWallBluebell: SvgAssetDef = {
  id: 'bedroom-wall-bluebell',
  name: 'Bluebell mist wall',
  ariaLabel: 'Soft periwinkle-grey cottage plaster wallpaper washed by diagonal golden morning sunbeams',
  viewBox: '0 0 920 590',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-bg', [[0, '#969FB4'], [0.35, '#B0B8CB'], [0.72, '#BCC3D4'], [1, '#A4ADC2']], 0, 0, 1, 0.4)}
    ${radGrad('{{id}}-vignette', [[0, '#DCE2EE', 0.28], [0.65, '#B3BBCF', 0.05], [1, '#6B748B', 0.28]], 0.56, 0.44, 0.64)}
    ${linGrad('{{id}}-beam', [[0, '#FFF5CE', 0.62], [0.46, '#FCE9B6', 0.34], [0.82, '#F7DFAC', 0.1], [1, '#F7DFAC', 0]], 1, 0, 0.08, 0.92)}
    ${linGrad('{{id}}-beam-soft', [[0, '#FFF7D8', 0.46], [0.55, '#FAE7B8', 0.2], [1, '#FAE7B8', 0]], 1, 0, 0.08, 0.92)}
    ${linGrad('{{id}}-top-ao', [[0, '#5A6278', 0.24], [0.22, '#5A6278', 0.05], [1, '#5A6278', 0]], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#EEF2FA', '#5E6880', 4327, 0.24, 0.2)}
    <filter id="{{id}}-beam-blur" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="920" height="590" fill="url(#{{id}}-bg)"/>
    <rect x="0" y="0" width="920" height="590" fill="url(#{{id}}-tooth)"/>
    <rect x="0" y="0" width="920" height="590" fill="url(#{{id}}-vignette)"/>
    <rect x="0" y="0" width="920" height="148" fill="url(#{{id}}-top-ao)"/>
    <!-- Three parallel soft-blurred golden morning sunbeams entering continuously from upper right -->
    <g filter="url(#{{id}}-beam-blur)">
      <polygon points="940,-18 980,46 694,256 654,192" fill="url(#{{id}}-beam)"/>
      <polygon points="940,86 984,162 678,386 634,310" fill="url(#{{id}}-beam)"/>
      <polygon points="940,218 982,292 714,488 672,414" fill="url(#{{id}}-beam-soft)"/>
    </g>
  </g>`,
};

const bedroomFloorOak: SvgAssetDef = {
  id: 'bedroom-floor-oak',
  name: 'Honey oak bedroom planks',
  ariaLabel: 'Warm honey-oak bedroom floorboards with molded skirting board',
  viewBox: '0 0 920 148',
  group: 'room-support',
  body: bedroomFloorMarkup('{{id}}', 'oak'),
};

const bedroomFloorPale: SvgAssetDef = {
  id: 'bedroom-floor-pale',
  name: 'Sunlit pine bedroom planks',
  ariaLabel: 'Sunlit golden-honey cottage floorboards with molded skirting board',
  viewBox: '0 0 920 148',
  group: 'room-support',
  body: bedroomFloorMarkup('{{id}}', 'pale'),
};

/* ============================================================================
 * 3. Curtains (Dense botanical rose-chintz & bluebell linen drapes)
 * ========================================================================== */

const bedroomCurtainRose: SvgAssetDef = {
  id: 'bedroom-curtain-rose',
  name: 'Rose floral & velvet drapes',
  ariaLabel: 'Lush rose-vine chintz curtains tied beside the arched window and a deep crimson velvet canopy drape on the right',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-chintz-base', [[0, '#E9C9B3'], [0.28, '#FDF0DC'], [0.55, '#F2D8C2'], [0.82, '#FBEBD6'], [1, '#DEB9A4']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-fold-shade', [[0, '#7A3A34', 0.34], [0.16, '#FFFFFF', 0.14], [0.32, '#86423B', 0.28], [0.5, '#FFF4E2', 0.18], [0.68, '#8B463F', 0.28], [0.85, '#FFF2DE', 0.14], [1, '#6F332E', 0.34]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-velvet', [[0, '#66181B'], [0.18, '#A93235'], [0.36, '#781D20'], [0.54, '#C44444'], [0.74, '#882225'], [0.9, '#AE373A'], [1, '#581316']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-tie', [[0, '#F7DFC6'], [0.45, '#DC9A8D'], [1, '#AE635C']], 0, 0, 0, 1)}
    ${roseChintzPattern('{{id}}-chintz-pat')}
    ${damaskPattern('{{id}}-velvet-damask', '#591215', '#D65B59', 0.36)}
    ${velvetToothPattern('{{id}}-vtooth', '#E77470', '#4A0E10', 4409)}
    ${paperToothPattern('{{id}}-ctooth', '#FFF5E6', '#8E5A50', 4423, 0.2, 0.17)}
    <clipPath id="{{id}}-left-clip">
      <path d="M 52 60 L 178 60 C 166 156 144 252 108 340 C 132 426 146 534 150 644 C 126 654 114 646 98 654 C 82 660 66 652 52 648 Z"/>
    </clipPath>
    <clipPath id="{{id}}-mid-clip">
      <path d="M 194 58 L 328 58 L 318 232 C 312 268 308 286 312 304 C 324 378 332 456 330 554 C 304 562 276 558 258 548 C 260 458 262 378 274 304 C 242 230 210 150 194 58 Z"/>
    </clipPath>
    <clipPath id="{{id}}-right-clip">
      <path d="M 738 56 L 948 56 L 948 538 C 912 544 854 538 820 518 C 818 424 812 332 790 250 C 768 176 752 114 738 56 Z"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadows" opacity="0.24" fill="#461A18">
      <path d="M 58 64 L 184 64 C 172 162 150 258 114 344 C 138 430 152 536 156 648 L 58 648 Z"/>
      <path d="M 200 62 L 334 62 L 324 236 C 318 272 314 290 318 308 C 330 382 338 458 336 556 L 264 552 C 266 462 268 382 280 308 C 248 234 216 154 200 62 Z"/>
      <path d="M 732 60 L 948 60 L 948 540 L 814 522 C 810 426 804 334 782 252 C 760 178 746 116 732 60 Z"/>
    </g>

    <!-- Left window lush rose-chintz panel -->
    <g id="{{id}}-left-panel">
      <g clip-path="url(#{{id}}-left-clip)">
        <rect x="48" y="56" width="136" height="608" fill="url(#{{id}}-chintz-base)"/>
        <rect x="48" y="56" width="136" height="608" fill="url(#{{id}}-chintz-pat)"/>
        <rect x="48" y="56" width="136" height="608" fill="url(#{{id}}-fold-shade)"/>
        <!-- Rich hand-drawn pleat creases radiating from tieback -->
        <path d="M 74 62 C 84 158 82 248 74 342 C 84 432 86 538 82 650" fill="none" stroke="#7A3C36" stroke-width="2.6" opacity="0.56"/>
        <path d="M 106 62 C 108 158 100 252 90 340 C 104 432 114 538 112 648" fill="none" stroke="#7A3C36" stroke-width="2.4" opacity="0.54"/>
        <path d="M 140 62 C 132 156 118 248 102 338 C 124 426 134 534 134 644" fill="none" stroke="#FFF6E6" stroke-width="2.4" opacity="0.48"/>
        <rect x="48" y="56" width="136" height="608" fill="url(#{{id}}-ctooth)" opacity="0.68"/>
      </g>
      <path d="M 52 60 L 178 60 C 166 156 144 252 108 340 C 132 426 146 534 150 644 C 126 654 114 646 98 654 C 82 660 66 652 52 648 Z"
            fill="none" stroke="${INK_ROSE}" stroke-width="2.1"/>
      <path d="M 52 332 Q 84 352 114 334 L 112 354 Q 82 372 52 352 Z" fill="url(#{{id}}-tie)" stroke="${INK_ROSE}" stroke-width="1.9"/>
      <path d="M 56 340 Q 84 356 110 342" fill="none" stroke="#FFF2E4" stroke-width="1.4" opacity="0.72"/>
    </g>

    <!-- Right-of-window lush rose-chintz panel -->
    <g id="{{id}}-mid-panel">
      <g clip-path="url(#{{id}}-mid-clip)">
        <rect x="190" y="54" width="146" height="512" fill="url(#{{id}}-chintz-base)"/>
        <rect x="190" y="54" width="146" height="512" fill="url(#{{id}}-chintz-pat)" transform="translate(22 18)"/>
        <rect x="190" y="54" width="146" height="512" fill="url(#{{id}}-fold-shade)"/>
        <path d="M 232 62 C 250 152 268 228 284 304 C 286 394 288 476 286 552" fill="none" stroke="#7A3C36" stroke-width="2.4" opacity="0.54"/>
        <path d="M 272 60 C 286 150 294 226 300 304 C 308 394 312 476 310 554" fill="none" stroke="#7A3C36" stroke-width="2.3" opacity="0.5"/>
        <path d="M 298 62 C 302 152 304 228 306 302" fill="none" stroke="#FFF6E6" stroke-width="2.2" opacity="0.46"/>
        <rect x="190" y="54" width="146" height="512" fill="url(#{{id}}-ctooth)" opacity="0.68"/>
      </g>
      <path d="M 194 58 L 328 58 L 318 232 C 312 268 308 286 312 304 C 324 378 332 456 330 554 C 304 562 276 558 258 548 C 260 458 262 378 274 304 C 242 230 210 150 194 58 Z"
            fill="none" stroke="${INK_ROSE}" stroke-width="2.1"/>
      <path d="M 268 296 Q 294 312 318 296 L 316 314 Q 294 330 270 314 Z" fill="url(#{{id}}-tie)" stroke="${INK_ROSE}" stroke-width="1.9"/>
      <path d="M 272 304 Q 294 318 314 304" fill="none" stroke="#FFF2E4" stroke-width="1.4" opacity="0.72"/>
    </g>

    <!-- Rich deep crimson-burgundy velvet canopy drape framing right side (Look A) -->
    <g id="{{id}}-right-velvet-drape">
      <g clip-path="url(#{{id}}-right-clip)">
        <rect x="734" y="52" width="218" height="494" fill="url(#{{id}}-velvet)"/>
        <rect x="734" y="52" width="218" height="494" fill="url(#{{id}}-velvet-damask)"/>
        <rect x="734" y="52" width="218" height="494" fill="url(#{{id}}-vtooth)" opacity="0.78"/>
        <path d="M 776 58 C 796 156 820 264 834 522" fill="none" stroke="#4D0F12" stroke-width="3.2" opacity="0.68"/>
        <path d="M 812 58 C 832 162 852 272 862 532" fill="none" stroke="#E0625E" stroke-width="2.4" opacity="0.4"/>
        <path d="M 848 58 C 864 170 878 286 886 534" fill="none" stroke="#4D0F12" stroke-width="3" opacity="0.66"/>
        <path d="M 884 58 C 896 178 906 298 912 536" fill="none" stroke="#DF5F5B" stroke-width="2.1" opacity="0.38"/>
        <path d="M 918 58 C 926 186 932 308 934 536" fill="none" stroke="#4D0F12" stroke-width="2.8" opacity="0.66"/>
      </g>
      <path d="M 738 56 L 948 56 L 948 538 C 912 544 854 538 820 518 C 818 424 812 332 790 250 C 768 176 752 114 738 56 Z"
            fill="none" stroke="#491013" stroke-width="2.2"/>
    </g>
  </g>`,
};

const bedroomCurtainBluebell: SvgAssetDef = {
  id: 'bedroom-curtain-bluebell',
  name: 'Bluebell tied drapes',
  ariaLabel: 'Pale cream-periwinkle linen curtains densely printed with bluebell vines and tied with soft ribbon bows',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-fabric-base', [[0, '#C7D3E6'], [0.28, '#F2F5FA'], [0.56, '#DCE4F2'], [0.82, '#F4F7FC'], [1, '#B8C6DE']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-fold-shade', [[0, '#586A8F', 0.3], [0.18, '#FFFFFF', 0.16], [0.36, '#66789E', 0.25], [0.54, '#FFFFFF', 0.16], [0.72, '#62759B', 0.25], [0.88, '#F6F8FC', 0.14], [1, '#53648A', 0.32]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-ribbon', [[0, '#C9D6EC'], [0.45, '#9FB2D4'], [1, '#798CB4']], 0, 0, 0, 1)}
    ${bluebellChintzPattern('{{id}}-chintz-pat')}
    ${paperToothPattern('{{id}}-tooth', '#F6F8FD', '#5E6E92', 4451, 0.2, 0.18)}
    <clipPath id="{{id}}-left-clip">
      <path d="M 52 60 L 182 60 C 170 156 146 250 108 336 C 134 422 148 530 150 644 C 126 654 110 644 96 652 C 80 658 64 650 52 646 Z"/>
    </clipPath>
    <clipPath id="{{id}}-mid-clip">
      <path d="M 196 58 L 332 58 L 322 232 C 316 268 312 286 316 304 C 328 378 334 456 332 552 C 306 560 278 556 260 546 C 262 456 264 378 276 304 C 244 230 212 150 196 58 Z"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadows" opacity="0.22" fill="#3B455E">
      <path d="M 58 64 L 188 64 C 176 162 152 256 114 340 C 140 426 154 534 156 648 L 58 648 Z"/>
      <path d="M 202 62 L 338 62 L 328 236 C 322 272 318 290 322 308 C 334 382 340 458 338 554 L 266 550 C 268 460 270 382 282 308 C 250 234 218 154 202 62 Z"/>
    </g>

    <!-- Left lush bluebell-vine window panel -->
    <g id="{{id}}-left-panel">
      <g clip-path="url(#{{id}}-left-clip)">
        <rect x="48" y="56" width="140" height="608" fill="url(#{{id}}-fabric-base)"/>
        <rect x="48" y="56" width="140" height="608" fill="url(#{{id}}-chintz-pat)"/>
        <rect x="48" y="56" width="140" height="608" fill="url(#{{id}}-fold-shade)"/>
        <path d="M 76 62 C 86 158 84 248 76 338 C 86 430 88 536 84 648" fill="none" stroke="#5B6E94" stroke-width="2.4" opacity="0.56"/>
        <path d="M 108 62 C 110 158 102 250 92 336 C 106 428 114 534 112 646" fill="none" stroke="#5B6E94" stroke-width="2.2" opacity="0.52"/>
        <path d="M 142 62 C 134 156 120 248 102 334 C 124 424 134 532 134 644" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.54"/>
        <rect x="48" y="56" width="140" height="608" fill="url(#{{id}}-tooth)" opacity="0.68"/>
      </g>
      <path d="M 52 60 L 182 60 C 170 156 146 250 108 336 C 134 422 148 530 150 644 C 126 654 110 644 96 652 C 80 658 64 650 52 646 Z"
            fill="none" stroke="${INK_BLUE}" stroke-width="2.1"/>
      <!-- Soft blue cloth bow tieback with hanging ribbon tails -->
      <g id="{{id}}-left-bow">
        <path d="M 52 328 Q 84 344 112 328 L 110 348 Q 84 364 52 348 Z" fill="url(#{{id}}-ribbon)" stroke="${INK_BLUE}" stroke-width="1.9"/>
        <path d="M 86 346 L 76 376 L 88 370 L 94 348 Z M 96 346 L 110 374 L 98 370 L 90 348 Z" fill="url(#{{id}}-ribbon)" stroke="${INK_BLUE}" stroke-width="1.5"/>
        <path d="M 88 338 C 72 320 56 324 58 340 C 56 356 74 358 88 344 Z" fill="url(#{{id}}-ribbon)" stroke="${INK_BLUE}" stroke-width="1.7"/>
        <path d="M 94 338 C 112 320 128 326 124 342 C 126 358 110 360 94 344 Z" fill="url(#{{id}}-ribbon)" stroke="${INK_BLUE}" stroke-width="1.7"/>
        <ellipse cx="91" cy="341" rx="7.5" ry="9" fill="#B5C5E2" stroke="${INK_BLUE}" stroke-width="1.7"/>
      </g>
    </g>

    <!-- Right-of-window lush bluebell-vine panel -->
    <g id="{{id}}-mid-panel">
      <g clip-path="url(#{{id}}-mid-clip)">
        <rect x="192" y="54" width="146" height="510" fill="url(#{{id}}-fabric-base)"/>
        <rect x="192" y="54" width="146" height="510" fill="url(#{{id}}-chintz-pat)" transform="translate(26 16)"/>
        <rect x="192" y="54" width="146" height="510" fill="url(#{{id}}-fold-shade)"/>
        <path d="M 234 62 C 252 152 270 228 286 304 C 288 394 290 476 288 550" fill="none" stroke="#5B6E94" stroke-width="2.3" opacity="0.54"/>
        <path d="M 274 60 C 288 150 296 226 302 304 C 310 394 314 476 312 552" fill="none" stroke="#5B6E94" stroke-width="2.1" opacity="0.5"/>
        <path d="M 300 62 C 304 152 306 228 308 302" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.5"/>
        <rect x="192" y="54" width="146" height="510" fill="url(#{{id}}-tooth)" opacity="0.68"/>
      </g>
      <path d="M 196 58 L 332 58 L 322 232 C 316 268 312 286 316 304 C 328 378 334 456 332 552 C 306 560 278 556 260 546 C 262 456 264 378 276 304 C 244 230 212 150 196 58 Z"
            fill="none" stroke="${INK_BLUE}" stroke-width="2.1"/>
      <path d="M 270 294 Q 296 312 322 294 L 320 314 Q 296 330 272 314 Z" fill="url(#{{id}}-ribbon)" stroke="${INK_BLUE}" stroke-width="1.9"/>
      <path d="M 276 302 Q 296 316 316 302" fill="none" stroke="#EEF3FA" stroke-width="1.4" opacity="0.72"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 4. Painterly Storybook Wall Paintings (Sunset Valley & Woodland Bluebells)
 * ========================================================================== */

const bedroomPictureLandscape: SvgAssetDef = {
  id: 'bedroom-picture-landscape',
  name: 'Sunset valley painting',
  ariaLabel: 'Carved gold-framed painterly landscape of lavender mountains, sunlit wooded hills, and a blooming valley',
  viewBox: '0 0 288 158',
  anchor: { x: 144, y: 79 },
  subAnchorKey: 'landscape',
  group: 'room-support',
  body: bedroomPictureFrameMarkup(
    '{{id}}',
    `
    ${linGrad('{{id}}-sky', [[0, '#A5AFD2'], [0.4, '#D6C2D4'], [0.74, '#F5D2B6'], [1, '#FCE2BE']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-mtn-far', [[0, '#7E8CB8'], [0.55, '#929EC2'], [1, '#ABB0CA']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-mtn-near', [[0, '#5D6C9A'], [0.55, '#7280AA'], [1, '#8C95B6']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-meadow', [[0, '#B5C264'], [0.52, '#CEC766'], [1, '#849A48']], 0, 0, 1, 0.8)}
    ${linGrad('{{id}}-flowers', [[0, '#ECAF7B'], [0.5, '#D87F68'], [1, '#B36350']], 0, 0, 1, 0.6)}
    `,
    `
    <rect x="28" y="26" width="232" height="106" fill="url(#{{id}}-sky)"/>
    <!-- Painterly layered blush & cream sunset clouds -->
    <g opacity="0.88">
      <path d="M 42 56 C 50 44 68 42 80 48 C 92 38 116 40 124 50 C 136 46 148 52 146 60 C 122 64 68 64 42 56 Z" fill="#FDEBD4"/>
      <path d="M 140 52 C 154 36 180 34 196 46 C 212 38 238 42 252 54 C 228 60 170 60 140 52 Z" fill="#FCE2C6"/>
      <path d="M 80 68 C 106 58 148 58 176 66 C 152 72 110 72 80 68 Z" fill="#F7C7A8" opacity="0.74"/>
    </g>
    <!-- Far misty alpine silhouettes & craggy shaded peaks -->
    <path d="M 28 96 L 68 82 L 106 88 L 154 66 L 182 70 L 216 54 L 244 60 L 260 52 L 260 132 L 28 132 Z" fill="url(#{{id}}-mtn-far)"/>
    <path d="M 118 92 L 160 72 L 186 78 L 218 60 L 240 68 L 260 58 L 260 104 L 118 104 Z" fill="url(#{{id}}-mtn-near)"/>
    <!-- Sunlit mountain snow/ridge catchlights -->
    <path d="M 154 66 L 168 74 L 160 76 Z M 216 54 L 230 64 L 218 66 Z M 186 76 L 200 84 L 190 86 Z" fill="#F9DCC6" opacity="0.58"/>
    <!-- Rolling sunlit olive-gold hills -->
    <path d="M 28 94 Q 88 86 154 98 Q 208 90 260 98 L 260 132 L 28 132 Z" fill="url(#{{id}}-meadow)"/>
    <path d="M 96 106 Q 152 94 212 104" fill="none" stroke="#E4D778" stroke-width="4" opacity="0.65"/>
    <!-- Painterly irregular cottage woodland tree clusters (multi-tone foliage puffs, NOT round blobs!) -->
    <g id="{{id}}-trees">
      <path d="M 28 102 C 30 84 40 70 50 74 C 54 62 68 62 72 72 C 80 68 92 74 90 86 C 98 84 106 90 104 98 L 122 96 C 128 90 136 92 138 100 L 28 106 Z" fill="#3E5C2C"/>
      <path d="M 176 96 C 180 84 192 80 200 86 C 206 72 222 70 228 80 C 236 68 252 68 260 80 L 260 102 L 176 102 Z" fill="#3E5C2C"/>
      <!-- Sunlit foliage crown brushwork -->
      <g fill="#6E8E40" opacity="0.86">
        <ellipse cx="48" cy="80" rx="11" ry="7"/><ellipse cx="64" cy="72" rx="10" ry="7"/><ellipse cx="80" cy="82" rx="10" ry="6"/>
        <ellipse cx="212" cy="80" rx="11" ry="7"/><ellipse cx="236" cy="76" rx="12" ry="7"/><ellipse cx="250" cy="84" rx="9" ry="6"/>
      </g>
      <g fill="#A8BD58" opacity="0.72">
        <ellipse cx="52" cy="76" rx="6" ry="4"/><ellipse cx="68" cy="69" rx="6" ry="3.5"/><ellipse cx="218" cy="76" rx="6" ry="3.5"/><ellipse cx="240" cy="73" rx="7" ry="4"/>
      </g>
    </g>
    <!-- Winding rose-terracotta wildflower valley foreground with painterly brush speckles -->
    <path d="M 28 118 Q 100 108 160 103 Q 214 99 260 106 L 260 132 L 28 132 Z" fill="url(#{{id}}-flowers)"/>
    <path d="M 62 128 Q 134 112 222 107 Q 242 106 260 110" fill="none" stroke="#FDE2A8" stroke-width="3.2" opacity="0.78"/>
    <path d="M 28 124 Q 98 118 164 123 Q 220 124 260 116 L 260 132 L 28 132 Z" fill="#5D7A36" opacity="0.86"/>
    <!-- Wildflower petal brush dots -->
    <g fill="#FDE4B8" opacity="0.88">
      <circle cx="88" cy="119" r="1.6"/><circle cx="104" cy="116" r="1.8"/><circle cx="122" cy="114" r="1.5"/><circle cx="144" cy="113" r="1.9"/>
      <circle cx="164" cy="111" r="1.6"/><circle cx="184" cy="110" r="1.8"/><circle cx="206" cy="111" r="1.5"/><circle cx="228" cy="112" r="1.7"/>
    </g>
    <g fill="#F29E94" opacity="0.84">
      <circle cx="96" cy="121" r="1.7"/><circle cx="132" cy="118" r="1.8"/><circle cx="174" cy="114" r="1.7"/><circle cx="216" cy="115" r="1.8"/>
    </g>
    `,
    4501,
  ),
};

const bedroomPictureBluebells: SvgAssetDef = {
  id: 'bedroom-picture-bluebells',
  name: 'Woodland bluebells painting',
  ariaLabel: 'Carved gold-framed painterly woodland glade filled with dappled sunlight and arching wild bluebells',
  viewBox: '0 0 288 158',
  anchor: { x: 144, y: 79 },
  subAnchorKey: 'bluebells',
  group: 'room-support',
  body: bedroomPictureFrameMarkup(
    '{{id}}',
    `
    ${linGrad('{{id}}-glade', [[0, '#F7F0B2'], [0.4, '#C8DA82'], [0.76, '#769848'], [1, '#44632C']], 0, 0, 0.25, 1)}
    ${radGrad('{{id}}-sun', [[0, '#FFFDD8', 0.88], [0.58, '#EFE69E', 0.36], [1, '#EFE69E', 0]], 0.56, 0.24, 0.56)}
    `,
    `
    <rect x="28" y="26" width="232" height="106" fill="url(#{{id}}-glade)"/>
    <rect x="28" y="26" width="232" height="106" fill="url(#{{id}}-sun)"/>
    <!-- Painterly branching woodland trunks & misty distant trees -->
    <g fill="none" stroke-linecap="round">
      <path d="M 48 114 C 50 82 48 54 44 26 M 48 64 L 64 42 M 47 52 L 34 36" stroke="#685038" stroke-width="6.5" opacity="0.78"/>
      <path d="M 86 108 C 88 80 86 54 90 26 M 88 60 L 104 38" stroke="#7A6248" stroke-width="4.8" opacity="0.68"/>
      <path d="M 122 102 C 120 76 124 50 118 26" stroke="#8C7858" stroke-width="3.4" opacity="0.56"/>
      <path d="M 228 114 C 224 84 228 54 234 26 M 227 58 L 208 36 M 230 68 L 248 48" stroke="#624C34" stroke-width="7.2" opacity="0.76"/>
    </g>
    <!-- Dappled sunlit olive & chartreuse woodland leaf canopy -->
    <g opacity="0.82">
      <ellipse cx="52" cy="40" rx="26" ry="15" fill="#5B7E34"/>
      <ellipse cx="96" cy="36" rx="28" ry="14" fill="#7EA448"/>
      <ellipse cx="144" cy="32" rx="26" ry="12" fill="#B2CE68" opacity="0.72"/>
      <ellipse cx="216" cy="42" rx="30" ry="16" fill="#63863A"/>
      <ellipse cx="246" cy="52" rx="22" ry="14" fill="#4D6E2C"/>
      <ellipse cx="74" cy="48" rx="18" ry="10" fill="#A6C65E" opacity="0.7"/>
      <ellipse cx="196" cy="36" rx="18" ry="10" fill="#BBD670" opacity="0.75"/>
    </g>
    <!-- Soft misty carpet of distant bluebells across forest floor -->
    <path d="M 28 102 Q 112 92 260 106 L 260 132 L 28 132 Z" fill="#5A72AD" opacity="0.74"/>
    <path d="M 28 112 Q 144 102 260 114 L 260 132 L 28 132 Z" fill="#486830" opacity="0.9"/>
    <!-- Expressive foreground drooping woodland bluebell clusters (large graceful right-side cascade matching 04-Bedroom.png!) -->
    ${bluebellSprigMarkup(58, 114, 0.96, false, 'vivid')}
    ${bluebellSprigMarkup(94, 112, 1.04, true, 'vivid')}
    ${bluebellSprigMarkup(132, 114, 0.94, false, 'vivid')}
    ${bluebellSprigMarkup(178, 92, 1.56, false, 'vivid')}
    ${bluebellSprigMarkup(216, 98, 1.48, true, 'vivid')}
    ${bluebellSprigMarkup(244, 110, 1.18, false, 'vivid')}
    <!-- Expressive tall grass blade brushwork -->
    <path d="M 42 132 Q 50 104 38 92 M 114 132 Q 124 104 114 88 M 156 132 Q 168 100 156 80 M 196 132 Q 190 98 206 78 M 234 132 Q 246 104 254 90"
          fill="none" stroke="#365420" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>
    `,
    4523,
  ),
};

/* ============================================================================
 * 5. Nightstands, Right Stand, Roses Vase & Lace Doily
 * ========================================================================== */

const bedroomNightstandCherry: SvgAssetDef = {
  id: 'bedroom-nightstand-cherry',
  name: 'Cherrywood nightstand',
  ariaLabel: 'Warm cherrywood two-drawer bedside nightstand in three-quarter view with brass knobs',
  viewBox: '0 0 232 198',
  anchor: { x: 116, y: 186 },
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-front', [[0, '#C7854E'], [0.45, '#BA7742'], [1, '#9E5F30']], 0, 0, 1, 0.25)}
    ${linGrad('{{id}}-side', [[0, '#854B24'], [1, '#6C3B1A']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-top', [[0, '#E8AD72'], [0.52, '#D39256'], [1, '#B3703B']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-drawer', [[0, '#CE8B52'], [0.55, '#BE7B44'], [1, '#A66533']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-knob', [[0, '#FFF4C2'], [0.42, '#E9B954'], [1, '#9B651D']], 0.36, 0.32, 0.7)}
    ${woodGrainPatterns('{{id}}', 'oak', 4601)}
    ${paperToothPattern('{{id}}-tooth', '#F7D3A4', '#5A2D12', 4619, 0.16, 0.15)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(118, 186, 94, 11, 0.28)}
      ${contactShadowEllipse(44, 178, 14, 4.5, 0.24)}
      ${contactShadowEllipse(72, 189, 16, 5, 0.3)}
      ${contactShadowEllipse(196, 188, 16, 5, 0.3)}
    </g>
    <g id="{{id}}-cabinet">
      <path d="M 38 134 L 52 134 L 50 176 L 40 176 Z" fill="#6F3D1C" stroke="${INK}" stroke-width="2"/>
      <path d="M 164 134 L 176 134 L 174 172 L 165 172 Z" fill="#633517" stroke="${INK}" stroke-width="1.8"/>
      <polygon points="34,26 62,32 62,158 34,148" fill="url(#{{id}}-side)" stroke="${INK}" stroke-width="2.1"/>
      <polygon points="34,26 62,32 62,158 34,148" fill="url(#{{id}}-wg-v)" opacity="0.45"/>
      <path d="M 62 32 L 204 32 L 204 158 L 190 158 Q 133 148 76 158 L 62 158 Z"
            fill="url(#{{id}}-front)" stroke="${INK}" stroke-width="2.2"/>
      <path d="M 62 32 L 204 32 L 204 158 L 190 158 Q 133 148 76 158 L 62 158 Z"
            fill="url(#{{id}}-wg-h)" opacity="0.42"/>
      <path d="M 62 32 L 204 32 L 204 158 L 190 158 Q 133 148 76 158 L 62 158 Z"
            fill="url(#{{id}}-tooth)" opacity="0.58"/>
      <path d="M 62 146 L 78 146 L 76 188 L 64 188 Z" fill="url(#{{id}}-front)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M 188 146 L 204 146 L 202 186 L 190 186 Z" fill="url(#{{id}}-front)" stroke="${INK}" stroke-width="2.1"/>
      <line x1="66.5" y1="150" x2="66.5" y2="184" stroke="#EAB882" stroke-width="1.4" opacity="0.62"/>
      <line x1="192.5" y1="150" x2="192.5" y2="182" stroke="#EAB882" stroke-width="1.4" opacity="0.58"/>
      <polygon points="62,32 204,32 204,41 62,41" fill="#4A210A" opacity="0.28"/>
      <rect x="78" y="45" width="110" height="44" rx="2.5" fill="url(#{{id}}-drawer)" stroke="${INK}" stroke-width="1.9"/>
      <rect x="85" y="51" width="96" height="32" rx="2" fill="none" stroke="#854B23" stroke-width="1.35"/>
      <line x1="87" y1="53" x2="179" y2="53" stroke="#ECC08C" stroke-width="1.2" opacity="0.62"/>
      <circle cx="133" cy="67" r="7.2" fill="url(#{{id}}-knob)" stroke="${INK}" stroke-width="1.7"/>
      <rect x="78" y="98" width="110" height="44" rx="2.5" fill="url(#{{id}}-drawer)" stroke="${INK}" stroke-width="1.9"/>
      <rect x="85" y="104" width="96" height="32" rx="2" fill="none" stroke="#854B23" stroke-width="1.35"/>
      <line x1="87" y1="106" x2="179" y2="106" stroke="#ECC08C" stroke-width="1.2" opacity="0.62"/>
      <circle cx="133" cy="120" r="7.2" fill="url(#{{id}}-knob)" stroke="${INK}" stroke-width="1.7"/>
      <polygon points="18,12 184,12 216,25 54,25" fill="url(#{{id}}-top)" stroke="${INK}" stroke-width="2.2"/>
      <polygon points="18,12 54,25 54,34 20,21" fill="#92552B" stroke="${INK}" stroke-width="2"/>
      <rect x="54" y="25" width="162" height="9" rx="2" fill="#B5723D" stroke="${INK}" stroke-width="2.1"/>
      <line x1="28" y1="15.5" x2="182" y2="15.5" stroke="#FCE0B2" stroke-width="1.6" opacity="0.78"/>
      <line x1="58" y1="28.5" x2="212" y2="28.5" stroke="#F6CE9A" stroke-width="1.4" opacity="0.72"/>
    </g>
  </g>`,
};

const bedroomNightstandBlue: SvgAssetDef = {
  id: 'bedroom-nightstand-blue',
  name: 'Bluebell painted nightstand',
  ariaLabel: 'Painted pale slate-blue two-drawer cottage nightstand with cream botanical flourishes and brass knobs',
  viewBox: '0 0 232 198',
  anchor: { x: 116, y: 186 },
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-front', [[0, '#A5B8D4'], [0.45, '#92A6C4'], [1, '#798EAE']], 0, 0, 1, 0.25)}
    ${linGrad('{{id}}-side', [[0, '#6B80A0'], [1, '#546888']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-top', [[0, '#D4E1F2'], [0.55, '#B6C7DF'], [1, '#92A6C5']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-drawer', [[0, '#ADBFD9'], [0.55, '#99ADC9'], [1, '#8297B6']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-knob', [[0, '#FFF5C4'], [0.44, '#E8B852'], [1, '#96621C']], 0.36, 0.32, 0.7)}
    ${paperToothPattern('{{id}}-tooth', '#EAF1FA', '#4B5D7C', 4649, 0.22, 0.18)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(118, 186, 94, 11, 0.28)}
      ${contactShadowEllipse(44, 178, 14, 4.5, 0.24)}
      ${contactShadowEllipse(72, 189, 16, 5, 0.3)}
      ${contactShadowEllipse(196, 188, 16, 5, 0.3)}
    </g>
    <g id="{{id}}-cabinet">
      <path d="M 38 134 L 52 134 L 50 176 L 40 176 Z" fill="#5B7090" stroke="${INK_BLUE}" stroke-width="2"/>
      <path d="M 164 134 L 176 134 L 174 172 L 165 172 Z" fill="#516483" stroke="${INK_BLUE}" stroke-width="1.8"/>
      <polygon points="34,26 62,32 62,158 34,148" fill="url(#{{id}}-side)" stroke="${INK_BLUE}" stroke-width="2.1"/>
      <polygon points="34,26 62,32 62,158 34,148" fill="url(#{{id}}-tooth)" opacity="0.55"/>
      <path d="M 62 32 L 204 32 L 204 158 L 190 158 Q 133 146 76 158 L 62 158 Z"
            fill="url(#{{id}}-front)" stroke="${INK_BLUE}" stroke-width="2.2"/>
      <path d="M 62 32 L 204 32 L 204 158 L 190 158 Q 133 146 76 158 L 62 158 Z"
            fill="url(#{{id}}-tooth)" opacity="0.68"/>
      <path d="M 62 146 L 78 146 L 76 188 L 64 188 Z" fill="url(#{{id}}-front)" stroke="${INK_BLUE}" stroke-width="2.1"/>
      <path d="M 188 146 L 204 146 L 202 186 L 190 186 Z" fill="url(#{{id}}-front)" stroke="${INK_BLUE}" stroke-width="2.1"/>
      <line x1="66.5" y1="150" x2="66.5" y2="184" stroke="#DCE7F6" stroke-width="1.4" opacity="0.68"/>
      <line x1="192.5" y1="150" x2="192.5" y2="182" stroke="#DCE7F6" stroke-width="1.4" opacity="0.62"/>
      <polygon points="62,32 204,32 204,41 62,41" fill="#32405B" opacity="0.24"/>
      <rect x="78" y="45" width="110" height="44" rx="2.5" fill="url(#{{id}}-drawer)" stroke="${INK_BLUE}" stroke-width="1.9"/>
      <rect x="84" y="50" width="98" height="34" rx="2" fill="none" stroke="#6B80A2" stroke-width="1.25"/>
      <g fill="#F8EFD8" stroke="#6B7E9E" stroke-width="0.65">
        <path d="M 122 67 C 112 60 100 58 92 64 C 102 68 112 68 122 67 Z"/>
        <path d="M 118 68 C 108 74 98 76 92 71 C 100 68 110 68 118 68 Z"/>
        <path d="M 114 66 C 108 58 106 54 112 54 C 117 56 117 62 114 66 Z"/>
        <path d="M 144 67 C 154 60 166 58 174 64 C 164 68 154 68 144 67 Z"/>
        <path d="M 148 68 C 158 74 168 76 174 71 C 166 68 156 68 148 68 Z"/>
        <path d="M 152 66 C 158 58 160 54 154 54 C 149 56 149 62 152 66 Z"/>
      </g>
      <circle cx="133" cy="67" r="7.2" fill="url(#{{id}}-knob)" stroke="${INK}" stroke-width="1.7"/>
      <rect x="78" y="98" width="110" height="44" rx="2.5" fill="url(#{{id}}-drawer)" stroke="${INK_BLUE}" stroke-width="1.9"/>
      <rect x="84" y="103" width="98" height="34" rx="2" fill="none" stroke="#6B80A2" stroke-width="1.25"/>
      <g fill="#F8EFD8" stroke="#6B7E9E" stroke-width="0.65">
        <path d="M 122 120 C 112 113 100 111 92 117 C 102 121 112 121 122 120 Z"/>
        <path d="M 118 121 C 108 127 98 129 92 124 C 100 121 110 121 118 121 Z"/>
        <path d="M 114 119 C 108 111 106 107 112 107 C 117 109 117 115 114 119 Z"/>
        <path d="M 144 120 C 154 113 166 111 174 117 C 164 121 154 121 144 120 Z"/>
        <path d="M 148 121 C 158 127 168 129 174 124 C 166 121 156 121 148 121 Z"/>
        <path d="M 152 119 C 158 111 160 107 154 107 C 149 109 149 115 152 119 Z"/>
      </g>
      <circle cx="133" cy="120" r="7.2" fill="url(#{{id}}-knob)" stroke="${INK}" stroke-width="1.7"/>
      <polygon points="18,12 184,12 216,25 54,25" fill="url(#{{id}}-top)" stroke="${INK_BLUE}" stroke-width="2.2"/>
      <polygon points="18,12 54,25 54,34 20,21" fill="#7085A6" stroke="${INK_BLUE}" stroke-width="2"/>
      <rect x="54" y="25" width="162" height="9" rx="2" fill="#8B9FC0" stroke="${INK_BLUE}" stroke-width="2.1"/>
      <line x1="28" y1="15.5" x2="182" y2="15.5" stroke="#F0F5FC" stroke-width="1.6" opacity="0.82"/>
      <line x1="58" y1="28.5" x2="212" y2="28.5" stroke="#DDE8F7" stroke-width="1.4" opacity="0.72"/>
    </g>
  </g>`,
};

const bedroomRightStand: SvgAssetDef = {
  id: 'bedroom-right-stand',
  name: 'Oak bedside table',
  ariaLabel: 'Compact warm honey-oak right-hand bedside table tucked discreetly behind the right edge of the bed',
  viewBox: '0 0 118 164',
  anchor: { x: 59, y: 156 },
  group: 'room-support',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${paperToothPattern('{{id}}-tooth', '#F4CE98', '#4F240C', 4691, 0.16, 0.15)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(59, 155, 44, 6.5, 0.22)}
    </g>
    <g id="{{id}}-stand">
      <rect x="14" y="22" width="11" height="132" rx="2" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="1.8"/>
      <rect x="93" y="22" width="11" height="132" rx="2" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="1.8"/>
      <rect x="22" y="22" width="74" height="96" fill="#874F25" stroke="${INK}" stroke-width="1.8"/>
      <rect x="22" y="22" width="74" height="96" fill="url(#{{id}}-tooth)" opacity="0.55"/>
      <rect x="30" y="34" width="58" height="34" rx="2" fill="#A06233" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="59" cy="51" r="4" fill="#EAC163" stroke="${INK}" stroke-width="1.3"/>
      <!-- Compact tabletop tucked strictly inside x=792..906 so zero sliver peeks right of front-right bedpost! -->
      <polygon points="8,6 110,6 114,18 4,18" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.9"/>
      <rect x="4" y="17" width="110" height="8.5" rx="2" fill="#92572A" stroke="${INK}" stroke-width="1.8"/>
      <line x1="12" y1="10.5" x2="106" y2="10.5" stroke="#F8D8A4" stroke-width="1.3" opacity="0.7"/>
    </g>
  </g>`,
};

const bedroomRosesVase: SvgAssetDef = {
  id: 'bedroom-roses-vase',
  name: 'Pink roses glass vase',
  ariaLabel: 'Clear rounded glass vase filled with lush pink storybook garden roses and green leaves',
  viewBox: '0 0 166 164',
  anchor: { x: 83, y: 156 },
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-glass', [[0, '#FFFFFF', 0.9], [0.42, '#DFEBE8', 0.56], [0.8, '#A9C3BE', 0.62], [1, '#78958F', 0.72]], 0.34, 0.32, 0.68)}
    ${linGrad('{{id}}-water', [[0, '#D4E9E5', 0.52], [1, '#98BBB4', 0.68]], 0, 0, 0, 1)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(83, 155, 34, 6.5, 0.28)}
    </g>
    <g id="{{id}}-leaves">
      <path d="M 28 84 C 14 68 28 48 54 62 C 48 76 38 84 28 84 Z" fill="#5A7D38" stroke="${INK_SOFT}" stroke-width="1.4"/>
      <path d="M 138 84 C 152 68 138 48 112 62 C 118 76 128 84 138 84 Z" fill="#5A7D38" stroke="${INK_SOFT}" stroke-width="1.4"/>
      <path d="M 38 104 C 18 96 22 76 46 82 C 44 92 42 100 38 104 Z" fill="#729747" stroke="${INK_SOFT}" stroke-width="1.35"/>
      <path d="M 128 104 C 148 96 144 76 120 82 C 122 92 124 100 128 104 Z" fill="#729747" stroke="${INK_SOFT}" stroke-width="1.35"/>
      <path d="M 62 34 C 66 14 88 14 92 34 C 82 42 72 42 62 34 Z" fill="#6F9446" stroke="${INK_SOFT}" stroke-width="1.35"/>
      <path d="M 94 38 C 108 20 126 28 114 48 C 104 48 98 44 94 38 Z" fill="#567834" stroke="${INK_SOFT}" stroke-width="1.35"/>
      <path d="M 48 48 C 36 30 56 20 66 40 C 58 46 52 48 48 48 Z" fill="#7CA050" stroke="${INK_SOFT}" stroke-width="1.3"/>
      <path d="M 32 78 L 50 64 M 134 78 L 116 64 M 38 96 L 48 84 M 128 96 L 118 84" fill="none" stroke="#9FC272" stroke-width="1" opacity="0.72"/>
    </g>
    <g id="{{id}}-glass-vase">
      <path d="M 68 94 L 84 148 M 78 92 L 74 148 M 88 92 L 96 148 M 98 94 L 82 146"
            stroke="#4E7334" stroke-width="2.6" opacity="0.72"/>
      <path d="M 52 122 C 48 136 56 148 64 152 L 102 152 C 110 148 118 136 114 122 Q 83 128 52 122 Z"
            fill="url(#{{id}}-water)"/>
      <ellipse cx="83" cy="122" rx="31" ry="5.5" fill="#E8F5F3" opacity="0.62" stroke="#9EB9B4" stroke-width="0.9"/>
      <path d="M 68 94 C 44 106 42 138 62 152 L 104 152 C 124 138 122 106 98 94 Z"
            fill="url(#{{id}}-glass)" stroke="${INK_SOFT}" stroke-width="2"/>
      <ellipse cx="83" cy="94" rx="18" ry="4.5" fill="#DCECE9" stroke="${INK_SOFT}" stroke-width="1.5"/>
      <ellipse cx="83" cy="152" rx="24" ry="5.2" fill="#BBD2CE" stroke="${INK_SOFT}" stroke-width="1.7"/>
      <path d="M 58 108 C 51 120 53 136 62 145" fill="none" stroke="#FFFFFF" stroke-width="3.8" opacity="0.82"/>
      <path d="M 106 112 C 112 122 110 134 104 142" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.62"/>
    </g>
    <g id="{{id}}-roses">
      ${gardenRoseMarkup(48, 64, 1.15, 'blush', false)}
      ${gardenRoseMarkup(118, 64, 1.15, 'pink', false)}
      ${gardenRoseMarkup(76, 40, 1.24, 'pink', false)}
      ${gardenRoseMarkup(102, 46, 1.14, 'blush', false)}
      ${gardenRoseMarkup(42, 82, 0.98, 'pink', false)}
      ${gardenRoseMarkup(124, 82, 1.0, 'blush', false)}
      ${gardenRoseMarkup(64, 82, 1.18, 'blush', false)}
      ${gardenRoseMarkup(102, 82, 1.18, 'pink', false)}
      ${gardenRoseMarkup(83, 66, 1.38, 'pink', false)}
      <path d="M 56 96 C 64 90 72 94 68 102 C 62 102 58 98 56 96 Z" fill="#6D9444" stroke="${INK_SOFT}" stroke-width="1"/>
      <path d="M 110 96 C 102 90 94 94 98 102 C 104 102 108 98 110 96 Z" fill="#6D9444" stroke="${INK_SOFT}" stroke-width="1"/>
    </g>
  </g>`,
};

const bedroomTabletopDoily: SvgAssetDef = {
  id: 'bedroom-tabletop-doily',
  name: 'Cream lace nightstand doily',
  ariaLabel: 'Delicate hand-crocheted scalloped cream lace doily mat resting flat on the bedside table',
  viewBox: '0 0 156 42',
  anchor: { x: 78, y: 24 },
  subAnchorKey: 'lampBase',
  group: 'room-support',
  body: (() => {
    const lobes: string[] = [];
    for (let i = 0; i < 22; i += 1) {
      const a = (i / 22) * Math.PI * 2;
      const lx = round2(78 + Math.cos(a) * 63);
      const ly = round2(22 + Math.sin(a) * 11.5);
      lobes.push(`<ellipse cx="${lx}" cy="${ly}" rx="7.2" ry="3.2" fill="#FBF2DF" stroke="#B79E7C" stroke-width="1.05"/>`);
    }
    return `
    <g id="{{id}}-doily" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="78" cy="24.5" rx="68" ry="13.5" fill="#463222" opacity="0.14"/>
      ${lobes.join('\n      ')}
      <ellipse cx="78" cy="22" rx="60" ry="10.8" fill="#FCF5E6" stroke="#C5AE8D" stroke-width="1.15"/>
      <ellipse cx="78" cy="22" rx="48" ry="8.4" fill="none" stroke="#CBB696" stroke-width="1.1" stroke-dasharray="4 3"/>
      <ellipse cx="78" cy="22" rx="34" ry="5.6" fill="none" stroke="#D7C3A6" stroke-width="0.95" stroke-dasharray="3 2.5"/>
    </g>`;
  })(),
};

/* ============================================================================
 * 6. Foreshortened Heirloom Bedroom Rugs (`0 0 816 102`)
 * ========================================================================== */

const bedroomRugRose: SvgAssetDef = {
  id: 'bedroom-rug-rose',
  name: 'Rose runner rug',
  ariaLabel: 'Foreshortened heirloom crimson and cream floral scrolling vine woven runner rug with cream end fringe',
  viewBox: '0 0 816 102',
  anchor: { x: 408, y: 52 },
  group: 'room-support',
  body: (() => {
    const fringes: string[] = [];
    for (let i = 0; i <= 16; i += 1) {
      const t = i / 16;
      const ly = round2(17 + t * 68);
      const lx = round2(52 - t * 34);
      const rx = round2(764 + t * 34);
      fringes.push(`<line x1="${lx}" y1="${ly}" x2="${round2(lx - 14)}" y2="${round2(ly + 0.8)}" stroke="#F1E2C4" stroke-width="2" stroke-linecap="round"/>`);
      fringes.push(`<line x1="${lx}" y1="${round2(ly + 1.4)}" x2="${round2(lx - 13)}" y2="${round2(ly + 2)}" stroke="#A08564" stroke-width="0.85" opacity="0.6"/>`);
      fringes.push(`<line x1="${rx}" y1="${ly}" x2="${round2(rx + 14)}" y2="${round2(ly + 0.8)}" stroke="#F1E2C4" stroke-width="2" stroke-linecap="round"/>`);
      fringes.push(`<line x1="${rx}" y1="${round2(ly + 1.4)}" x2="${round2(rx + 13)}" y2="${round2(ly + 2)}" stroke="#A08564" stroke-width="0.85" opacity="0.6"/>`);
    }

    // Continuous intertwined scrolling cream-and-rose cottage tapestry vine across the runner field!
    const scrollingFloral = [118, 192, 266, 340, 414, 488, 562, 636, 704]
      .map(
        (mx, i) => `
      <g transform="translate(${mx} ${i % 2 === 0 ? 50 : 54}) scale(1 0.44)">
        <path d="M -38 0 C -22 -24 22 -24 38 0 C 22 24 -22 24 -38 0 Z" fill="#F8E9CA" opacity="0.64" stroke="#F6E5C6" stroke-width="2"/>
        <path d="M -42 -12 Q -18 -26 0 -14 Q 18 -26 42 -12 M -42 12 Q -18 26 0 14 Q 18 26 42 12" fill="none" stroke="#FCEAD0" stroke-width="2.4" opacity="0.82"/>
        ${gardenRoseMarkup(0, 0, i % 2 === 0 ? 1.15 : 0.96, i % 2 === 0 ? 'crimson' : 'fabric', true)}
        <circle cx="-26" cy="${i % 2 === 0 ? -8 : 8}" r="4.5" fill="#EA7F7D" stroke="#8C2629" stroke-width="1"/>
        <circle cx="26" cy="${i % 2 === 0 ? 8 : -8}" r="4.5" fill="#F6E6C8" stroke="#9B3234" stroke-width="1"/>
      </g>`,
      )
      .join('');

    return `
    <defs>
      ${linGrad('{{id}}-crimson', [[0, '#AC3235'], [0.48, '#C84748'], [0.85, '#B13638'], [1, '#8C2528']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-cream', [[0, '#F8EBD4'], [0.55, '#EED8B6'], [1, '#D5B890']], 0, 0, 0, 1)}
      ${paperToothPattern('{{id}}-weave', '#FFF2D6', '#691D1F', 4703, 0.28, 0.22)}
    </defs>
    <g id="{{id}}-runner" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="48,22 768,22 806,92 10,92" fill="#3B1A09" opacity="0.26"/>
      <g id="{{id}}-fringe">${fringes.join('\n        ')}</g>
      <!-- Ornate cream outer floral frame -->
      <polygon points="52,16 764,16 798,86 18,86" fill="url(#{{id}}-cream)" stroke="${INK_ROSE}" stroke-width="2.1"/>
      <polygon points="59,20.5 757,20.5 788,81 28,81" fill="none" stroke="#B63A3C" stroke-width="2.6"/>
      <polygon points="65,24 751,24 779,77 37,77" fill="none" stroke="#D96B68" stroke-width="1.4" stroke-dasharray="6 4"/>
      <!-- Lush woven crimson field filled with scrolling cream & rose tapestry motifs -->
      <polygon points="72,27 744,27 768,74 48,74" fill="url(#{{id}}-crimson)" stroke="${INK_ROSE}" stroke-width="1.5"/>
      <polygon points="79,31 737,31 758,70 58,70" fill="none" stroke="#F8E7C8" stroke-width="1.6" opacity="0.72"/>
      ${scrollingFloral}
      <polygon points="52,16 764,16 798,86 18,86" fill="url(#{{id}}-weave)" opacity="0.76"/>
      <polygon points="52,16 764,16 798,86 18,86" fill="none" stroke="${INK_ROSE}" stroke-width="2"/>
    </g>`;
  })(),
};

const bedroomRugBluebell: SvgAssetDef = {
  id: 'bedroom-rug-bluebell',
  name: 'Bluebell braided rug',
  ariaLabel: 'Foreshortened oval cornflower-blue, periwinkle, and warm cream hand-braided country cottage rug',
  viewBox: '0 0 816 102',
  anchor: { x: 408, y: 52 },
  group: 'room-support',
  body: (() => {
    const cx = 396;
    const cy = 54;
    const bands: ReadonlyArray<{ rx: number; ry: number; fill: string; hi: string; dark: string }> = [
      { rx: 356, ry: 42, fill: '#6D80B4', hi: '#9FB1DC', dark: '#485A88' },
      { rx: 332, ry: 38.2, fill: '#8E9FCC', hi: '#BFCBE6', dark: '#5B6E9E' },
      { rx: 306, ry: 34.4, fill: '#EEDEC2', hi: '#FFF6E4', dark: '#B49C7B' },
      { rx: 280, ry: 30.8, fill: '#7E91C2', hi: '#B0C0E4', dark: '#516494' },
      { rx: 252, ry: 27.2, fill: '#E8D4B4', hi: '#FCF0DA', dark: '#AE9474' },
      { rx: 222, ry: 23.4, fill: '#97A8D2', hi: '#C7D3EC', dark: '#6074A4' },
      { rx: 190, ry: 19.6, fill: '#F3E5CA', hi: '#FFF8EA', dark: '#BCA482' },
      { rx: 156, ry: 15.8, fill: '#7F93C4', hi: '#B2C2E6', dark: '#526594' },
      { rx: 118, ry: 11.8, fill: '#DFC9A8', hi: '#F8EAD0', dark: '#A68D6D' },
      { rx: 74, ry: 7.4, fill: '#8A9ECA', hi: '#BCCAE8', dark: '#566A9A' },
    ];

    // Tactile repeating twisted oval yarn-braid loops around every ring!
    const braidMarkup: string[] = [];
    bands.forEach((b, idx) => {
      braidMarkup.push(
        `<ellipse cx="${cx}" cy="${cy}" rx="${b.rx}" ry="${b.ry}" fill="${b.fill}" stroke="${idx === 0 ? INK_BLUE : b.dark}" stroke-width="${idx === 0 ? 2.2 : 1.5}"/>`,
      );
      const midRx = b.rx - 12;
      const midRy = Math.max(2, b.ry - 1.9);
      // Alternating light & dark braided yarn twist dashes along each coil centerline
      braidMarkup.push(
        `<ellipse cx="${cx}" cy="${cy}" rx="${round2(midRx)}" ry="${round2(midRy)}" fill="none" stroke="${b.hi}" stroke-width="3.2" stroke-dasharray="7 6" opacity="0.72"/>`,
      );
      braidMarkup.push(
        `<ellipse cx="${cx}" cy="${cy}" rx="${round2(midRx)}" ry="${round2(midRy)}" fill="none" stroke="${b.dark}" stroke-width="1.6" stroke-dasharray="5 8" stroke-dashoffset="5" opacity="0.68"/>`,
      );
      if (idx < 8) {
        const ticks = Math.max(20, Math.round(midRx * 0.19));
        for (let k = 0; k < ticks; k += 1) {
          const a = (k / ticks) * Math.PI * 2;
          const x0 = round2(cx + Math.cos(a) * midRx);
          const y0 = round2(cy + Math.sin(a) * midRy);
          const dx = round2(Math.cos(a) * 6.5 - Math.sin(a) * 4.5);
          const dy = round2(Math.sin(a) * 1.4 + Math.cos(a) * 1.0);
          braidMarkup.push(
            `<line x1="${round2(x0 - dx * 0.5)}" y1="${round2(y0 - dy * 0.5)}" x2="${round2(x0 + dx * 0.5)}" y2="${round2(y0 + dy * 0.5)}" stroke="${b.dark}" stroke-width="1.15" opacity="0.54"/>`,
          );
        }
      }
    });

    return `
    <defs>
      ${radGrad('{{id}}-sun', [[0, '#FFF6DA', 0.24], [0.7, '#FFF6DA', 0.06], [1, '#3B4866', 0.16]], 0.58, 0.44, 0.6)}
      ${paperToothPattern('{{id}}-yarn', '#FFF4DE', '#4B5B82', 4733, 0.26, 0.22)}
    </defs>
    <g id="{{id}}-braided-rug" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="${cx}" cy="${cy + 4.8}" rx="362" ry="44.5" fill="#351B0B" opacity="0.28"/>
      <ellipse cx="${cx}" cy="${cy + 2.4}" rx="356" ry="42" fill="#526491" stroke="${INK_BLUE}" stroke-width="1.8"/>
      ${braidMarkup.join('\n      ')}
      <ellipse cx="${cx}" cy="${cy}" rx="356" ry="42" fill="url(#{{id}}-yarn)" opacity="0.72"/>
      <ellipse cx="${cx}" cy="${cy}" rx="356" ry="42" fill="url(#{{id}}-sun)"/>
      <ellipse cx="${cx}" cy="${cy}" rx="356" ry="42" fill="none" stroke="${INK_BLUE}" stroke-width="2.1"/>
    </g>`;
  })(),
};

/* ============================================================================
 * 7. Pair 1: 3/4 Perspective Beds (`bedroom-bed-a`, `bedroom-bed-b`)
 * ========================================================================== */

const bedroomBedA: SvgAssetDef = {
  id: 'bedroom-bed-a',
  name: 'Brass bed',
  ariaLabel: 'Antique brass spindle bed in three-quarter perspective with arched headboard, matching brass footboard, and cream fitted linen',
  viewBox: '0 0 604 484',
  anchor: { x: 302, y: 468 },
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-brass-v', [[0, '#8A5816'], [0.22, '#E5B44A'], [0.46, '#FFF1AA'], [0.76, '#C98E29'], [1, '#784A10']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-brass-h', [[0, '#FFF1AE'], [0.35, '#E4B147'], [0.75, '#B97E22'], [1, '#764910']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-brass-ball', [[0, '#FFFBE0'], [0.32, '#F7D272'], [0.72, '#C88D2A'], [1, '#764810']], 0.34, 0.3, 0.72)}
    ${linGrad('{{id}}-ivory-pillow', [[0, '#FFFDF7'], [0.65, '#F4E5CE'], [1, '#D8C09C']], 0, 0, 0.2, 1)}
    ${linGrad('{{id}}-ivory-sheet', [[0, '#FFFDF6'], [0.52, '#F2E3CC'], [0.88, '#DFCAAD'], [1, '#CBB18E']], 0, 0, 0.25, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFF7E4', '#7C5736', 4801, 0.16, 0.14)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-headboard">
      <rect x="76" y="64" width="10" height="148" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.6"/>
      <rect x="124" y="54" width="10" height="158" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.6"/>
      <rect x="174" y="48" width="10" height="164" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.6"/>
      <rect x="226" y="46" width="12" height="166" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.7"/>
      <rect x="278" y="48" width="10" height="164" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.6"/>
      <rect x="328" y="54" width="10" height="158" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.6"/>
      <rect x="378" y="64" width="10" height="148" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.6"/>

      <path d="M 32 76 C 120 34 342 34 430 76 L 430 90 C 342 48 120 48 32 90 Z"
            fill="url(#{{id}}-brass-h)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M 46 77 C 128 40 334 40 416 77" fill="none" stroke="#FFF9D6" stroke-width="1.8" opacity="0.82"/>
      <circle cx="232" cy="52" r="12" fill="url(#{{id}}-brass-ball)" stroke="${INK}" stroke-width="2"/>
      <circle cx="228" cy="48" r="3.4" fill="#FFFBE4" opacity="0.85"/>

      ${brassPostMarkup('{{id}}', 30, 32, 412, false)}
      ${brassPostMarkup('{{id}}', 432, 32, 274, false)}
      <path d="M 40 356 L 204 416 L 204 428 L 40 368 Z" fill="url(#{{id}}-brass-h)" stroke="${INK}" stroke-width="1.9"/>
    </g>

    ${neutralMattressAndPillowsMarkup('{{id}}')}

    <g id="{{id}}-footboard-arch">
      <rect x="260" y="318" width="9" height="102" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="306" y="304" width="9" height="115" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="352" y="296" width="9" height="122" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="398" y="296" width="9" height="121" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="444" y="302" width="9" height="114" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="490" y="312" width="9" height="102" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.5"/>
      <rect x="528" y="322" width="9" height="90" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.5"/>
      <path d="M 222 338 Q 306 296 390 294 Q 474 296 558 330 L 558 342 Q 474 308 390 306 Q 306 308 222 350 Z"
            fill="url(#{{id}}-brass-h)" stroke="${INK}" stroke-width="2"/>
      <path d="M 228 340 Q 308 300 390 298 Q 472 300 552 332" fill="none" stroke="#FFF9D6" stroke-width="1.6" opacity="0.8"/>
      <circle cx="390" cy="300" r="8.5" fill="url(#{{id}}-brass-ball)" stroke="${INK}" stroke-width="1.7"/>
    </g>

    <g id="{{id}}-footboard-frame">
      <path d="M 222 418 L 558 408 L 558 422 L 222 432 Z" fill="url(#{{id}}-brass-h)" stroke="${INK}" stroke-width="2.1"/>
      <line x1="226" y1="422" x2="554" y2="412" stroke="#FFF8D2" stroke-width="1.7" opacity="0.8"/>
      ${brassPostMarkup('{{id}}', 212, 220, 474, true)}
      ${brassPostMarkup('{{id}}', 568, 212, 460, true)}
    </g>
  </g>`,
};

const bedroomBedB: SvgAssetDef = {
  id: 'bedroom-bed-b',
  name: 'Blue spindle bed',
  ariaLabel: 'Painted weathered slate-blue wooden spindle bed in three-quarter view with arched bluebell-painted headboard and footboard',
  viewBox: '0 0 604 484',
  anchor: { x: 302, y: 468 },
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-blue-v', [[0, '#6A7FA2'], [0.26, '#A8BBD8'], [0.56, '#8FA4C5'], [0.85, '#7288AB'], [1, '#586B8C']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-blue-h', [[0, '#C2D2EA'], [0.32, '#9CB0CF'], [0.76, '#7E93B5'], [1, '#607596']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-blue-ball', [[0, '#E8F0FA'], [0.36, '#B0C2DE'], [0.76, '#798EB0'], [1, '#546685']], 0.34, 0.3, 0.72)}
    ${radGrad('{{id}}-cartouche', [[0, '#FAF0DA', 0.96], [0.72, '#F0E0BF', 0.92], [1, '#DFC8A0', 0.85]], 0.5, 0.52, 0.58)}
    ${linGrad('{{id}}-ivory-pillow', [[0, '#FFFDF7'], [0.65, '#F4E5CE'], [1, '#D8C09C']], 0, 0, 0.2, 1)}
    ${linGrad('{{id}}-ivory-sheet', [[0, '#FFFDF6'], [0.52, '#F2E3CC'], [0.88, '#DFCAAD'], [1, '#CBB18E']], 0, 0, 0.25, 1)}
    ${paperToothPattern('{{id}}-tooth', '#ECF2FA', '#485978', 4831, 0.24, 0.2)}
    <pattern id="{{id}}-blue-grain" width="70" height="22" patternUnits="userSpaceOnUse">
      <path d="M 0 6 Q 22 4 44 7 T 70 6 M 0 15 Q 24 17 48 14 T 70 15" fill="none" stroke="#53688A" stroke-width="0.9" opacity="0.22"/>
      <path d="M 8 10 Q 30 9 54 11" fill="none" stroke="#E4EEF9" stroke-width="0.75" opacity="0.26"/>
    </pattern>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-headboard">
      <path d="M 38 110 C 78 106 106 86 146 62 C 186 40 278 40 318 62 C 358 86 386 106 424 110 L 424 236 L 38 236 Z"
            fill="url(#{{id}}-blue-h)" stroke="${INK_BLUE}" stroke-width="2.3"/>
      <path d="M 38 110 C 78 106 106 86 146 62 C 186 40 278 40 318 62 C 358 86 386 106 424 110 L 424 236 L 38 236 Z"
            fill="url(#{{id}}-blue-grain)"/>
      <path d="M 38 110 C 78 106 106 86 146 62 C 186 40 278 40 318 62 C 358 86 386 106 424 110 L 424 236 L 38 236 Z"
            fill="url(#{{id}}-tooth)" opacity="0.72"/>
      <path d="M 48 118 C 84 114 112 94 152 72 C 188 52 276 52 312 72 C 352 94 380 114 414 118 L 414 226 L 48 226 Z"
            fill="none" stroke="${INK_BLUE}" stroke-width="1.5" opacity="0.72"/>
      <path d="M 48 112 C 86 108 114 88 152 66 C 188 46 276 46 312 66 C 350 88 378 108 416 112"
            fill="none" stroke="#E4EEF9" stroke-width="1.7" opacity="0.8"/>
      <!-- Softly integrated scalloped botanical cream cartouche with bluebell bouquet -->
      <path d="M 140 144 C 156 104 186 72 232 68 C 278 72 308 104 324 144 C 284 156 180 156 140 144 Z"
            fill="url(#{{id}}-cartouche)" stroke="#7F92B2" stroke-width="1.15" opacity="0.92"/>
      ${bluebellSprigMarkup(232, 126, 1.32, false, 'vivid')}
      ${bluebellSprigMarkup(192, 132, 0.9, true, 'vivid')}
      ${bluebellSprigMarkup(272, 132, 0.9, false, 'vivid')}

      ${blueSpindlePostMarkup('{{id}}', 30, 50, 412, false)}
      ${blueSpindlePostMarkup('{{id}}', 432, 50, 274, false)}
      <path d="M 40 356 L 204 416 L 204 430 L 40 370 Z" fill="url(#{{id}}-blue-h)" stroke="${INK_BLUE}" stroke-width="2"/>
    </g>

    ${neutralMattressAndPillowsMarkup('{{id}}')}

    <g id="{{id}}-footboard-panel">
      <path d="M 222 338 Q 306 296 390 294 Q 474 296 558 330 L 558 422 L 222 432 Z"
            fill="url(#{{id}}-blue-h)" stroke="${INK_BLUE}" stroke-width="2.3"/>
      <path d="M 222 338 Q 306 296 390 294 Q 474 296 558 330 L 558 422 L 222 432 Z"
            fill="url(#{{id}}-blue-grain)"/>
      <path d="M 222 338 Q 306 296 390 294 Q 474 296 558 330 L 558 422 L 222 432 Z"
            fill="url(#{{id}}-tooth)" opacity="0.72"/>
      <path d="M 226 341 Q 308 300 390 298 Q 472 300 554 333" fill="none" stroke="#E4EEF9" stroke-width="1.8" opacity="0.82"/>
      <path d="M 232 348 Q 310 310 390 308 Q 470 310 548 340 L 548 410 L 232 420 Z"
            fill="none" stroke="${INK_BLUE}" stroke-width="1.45" opacity="0.72"/>
      <!-- Soft botanical painted oval cartouche & bluebells on footboard -->
      <path d="M 282 390 C 312 342 348 322 390 322 C 432 322 468 342 498 386 C 448 400 332 402 282 390 Z"
            fill="url(#{{id}}-cartouche)" stroke="#7F92B2" stroke-width="1.15" opacity="0.92"/>
      ${bluebellSprigMarkup(390, 374, 1.38, false, 'vivid')}
      ${bluebellSprigMarkup(338, 380, 0.96, true, 'vivid')}
      ${bluebellSprigMarkup(442, 378, 0.96, false, 'vivid')}
      <path d="M 222 418 L 558 408 L 558 424 L 222 434 Z" fill="#788DB0" stroke="${INK_BLUE}" stroke-width="2"/>
      <line x1="228" y1="422" x2="552" y2="412" stroke="#D7E4F6" stroke-width="1.4" opacity="0.72"/>
    </g>

    <g id="{{id}}-front-posts">
      ${blueSpindlePostMarkup('{{id}}', 212, 220, 474, true)}
      ${blueSpindlePostMarkup('{{id}}', 568, 212, 460, true)}
    </g>
  </g>`,
};

/* ============================================================================
 * 8. Pair 2: Bedside Lamps (`bedroom-bedside-a`, `bedroom-bedside-b`)
 * ========================================================================== */

const bedroomBedsideA: SvgAssetDef = {
  id: 'bedroom-bedside-a',
  name: 'Pleated lamp',
  ariaLabel: 'Warm cream pleated-shade table lamp on a turned antique-brass baluster base with cozy golden glow',
  viewBox: '0 0 180 280',
  anchor: { x: 90, y: 266 },
  subAnchorKey: 'right',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-halo', [[0, '#FFF5BC', 0.68], [0.5, '#FBD97E', 0.25], [1, '#FBD97E', 0]], 0.5, 0.42, 0.54)}
    ${linGrad('{{id}}-shade', [[0, '#E8C582'], [0.22, '#FFF4CC'], [0.54, '#FCE6A4'], [0.84, '#E8C078'], [1, '#C59650']], 0, 0, 1, 0.15)}
    ${linGrad('{{id}}-brass', [[0, '#7A4C10'], [0.24, '#E4B14A'], [0.46, '#FFF1AC'], [0.76, '#C48826'], [1, '#6C420E']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-brass-orb', [[0, '#FFFBE0'], [0.35, '#F4CB6A'], [0.75, '#BE8222'], [1, '#6E420E']], 0.34, 0.32, 0.72)}
    ${paperToothPattern('{{id}}-tooth', '#FFF8DF', '#9C6B2E', 4901, 0.16, 0.14)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <circle cx="90" cy="112" r="88" fill="url(#{{id}}-halo)"/>
    ${contactShadowEllipse(90, 266, 46, 8, 0.3)}
    <g id="{{id}}-brass-base">
      <ellipse cx="90" cy="262" rx="42" ry="10.5" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M 52 260 C 56 245 72 240 90 240 C 108 240 124 245 128 260 C 110 268 70 268 52 260 Z"
            fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="90" cy="242" rx="22" ry="6.5" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 78 240 C 78 228 70 222 68 208 C 66 192 78 182 80 170 L 100 170 C 102 182 114 192 112 208 C 110 222 102 228 102 240 Z"
            fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="2.1"/>
      <ellipse cx="90" cy="174" rx="18" ry="6.2" fill="url(#{{id}}-brass-orb)" stroke="${INK}" stroke-width="1.9"/>
      <rect x="82" y="142" width="16" height="30" rx="3" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 78 196 C 75 204 76 212 80 218" fill="none" stroke="#FFFCE2" stroke-width="2.8" opacity="0.82"/>
      <path d="M 64 252 C 74 247 86 247 94 248" fill="none" stroke="#FFFBE0" stroke-width="2.1" opacity="0.72"/>
    </g>
    <g id="{{id}}-pleated-shade">
      <ellipse cx="90" cy="146" rx="76" ry="12" fill="#FFF3BD" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="90" cy="145" rx="64" ry="8.5" fill="#FDE38A" opacity="0.85"/>
      <path d="M 48 34 C 66 29 114 29 132 34 L 166 144 C 134 156 46 156 14 144 Z"
            fill="url(#{{id}}-shade)" stroke="${INK}" stroke-width="2.2"/>
      <path d="M 48 34 C 66 29 114 29 132 34 L 166 144 C 134 156 46 156 14 144 Z"
            fill="url(#{{id}}-tooth)" opacity="0.58"/>
      <g fill="none">
        <path d="M 55 34 L 30 146 M 64 33 L 48 149 M 74 32 L 66 151 M 84 32 L 83 152 M 94 32 L 100 152 M 104 32 L 116 151 M 114 33 L 134 149 M 124 34 L 151 146"
              stroke="#BD8B46" stroke-width="1.55" opacity="0.78"/>
        <path d="M 59 34 L 38 147 M 69 33 L 57 150 M 79 32 L 75 151 M 89 32 L 92 152 M 99 32 L 108 151 M 109 33 L 125 149 M 119 34 L 143 147"
              stroke="#FFFBE6" stroke-width="1.6" opacity="0.76"/>
      </g>
      <path d="M 46 35 C 68 30 112 30 134 35" fill="none" stroke="#E2B262" stroke-width="4" opacity="0.9"/>
      <path d="M 46 35 C 68 30 112 30 134 35" fill="none" stroke="${INK}" stroke-width="1.4"/>
      <path d="M 15 143 C 48 155 132 155 165 143" fill="none" stroke="#E2B262" stroke-width="4.4" opacity="0.92"/>
      <path d="M 15 143 C 48 155 132 155 165 143" fill="none" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="90" cy="24" r="7.2" fill="url(#{{id}}-brass-orb)" stroke="${INK}" stroke-width="1.9"/>
    </g>
  </g>`,
};

const bedroomBedsideB: SvgAssetDef = {
  id: 'bedroom-bedside-b',
  name: 'Bluebell lamp',
  ariaLabel: 'Cream glazed ceramic ginger-jar lamp painted with bluebell vines beneath a matching floral linen shade',
  viewBox: '0 0 210 240',
  anchor: { x: 105, y: 228 },
  subAnchorKey: 'left',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-halo', [[0, '#FFF5C4', 0.58], [0.55, '#FBE4A0', 0.22], [1, '#FBE4A0', 0]], 0.5, 0.36, 0.54)}
    ${linGrad('{{id}}-shade', [[0, '#E9D6B0'], [0.24, '#FFF8E4'], [0.54, '#FBECC8'], [0.84, '#E8D3AC'], [1, '#CCA97C']], 0, 0, 1, 0.14)}
    ${radGrad('{{id}}-jar', [[0, '#FFFDF6'], [0.46, '#F4E8D2'], [0.82, '#D9C4A4'], [1, '#B89E7C']], 0.36, 0.32, 0.72)}
    ${linGrad('{{id}}-brass', [[0, '#8A5A18'], [0.35, '#F2CA6B'], [0.72, '#C88E2B'], [1, '#7A4D12']], 0, 0, 1, 0)}
    ${paperToothPattern('{{id}}-tooth', '#FFF9EA', '#876B4B', 4933, 0.16, 0.14)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <circle cx="105" cy="86" r="88" fill="url(#{{id}}-halo)"/>
    ${contactShadowEllipse(105, 228, 44, 7.5, 0.28)}
    <g id="{{id}}-ceramic-base">
      <ellipse cx="105" cy="224" rx="34" ry="7.2" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 77 221 C 52 204 48 168 62 146 C 72 130 84 124 88 118 L 122 118 C 126 124 138 130 148 146 C 162 168 158 204 133 221 Z"
            fill="url(#{{id}}-jar)" stroke="${INK_BLUE}" stroke-width="2.2"/>
      <path d="M 77 221 C 52 204 48 168 62 146 C 72 130 84 124 88 118 L 122 118 C 126 124 138 130 148 146 C 162 168 158 204 133 221 Z"
            fill="url(#{{id}}-tooth)" opacity="0.5"/>
      <g id="{{id}}-jar-foliage">
        <path d="M 96 212 C 80 194 74 166 86 142 M 106 214 C 106 188 114 164 106 138 M 114 212 C 130 194 138 168 126 144"
              fill="none" stroke="#4D669C" stroke-width="2" opacity="0.88"/>
        <g fill="#5D78B4" stroke="#374B78" stroke-width="0.9">
          <path d="M 80 184 C 66 178 64 168 74 170 C 80 172 82 178 80 184 Z"/>
          <path d="M 84 160 C 70 152 72 142 82 146 C 86 150 86 156 84 160 Z"/>
          <path d="M 94 174 C 102 162 100 152 92 158 C 88 164 90 170 94 174 Z"/>
          <path d="M 106 158 C 118 148 122 154 114 164 C 110 166 106 164 106 158 Z"/>
          <path d="M 124 186 C 138 180 142 170 132 172 C 126 174 124 180 124 186 Z"/>
          <path d="M 128 164 C 142 154 140 144 130 148 C 126 152 126 158 128 164 Z"/>
          <path d="M 114 198 C 124 192 126 184 118 186 C 114 188 112 194 114 198 Z"/>
          <path d="M 94 198 C 84 194 82 186 90 188 C 94 190 96 194 94 198 Z"/>
        </g>
      </g>
      <ellipse cx="78" cy="162" rx="9" ry="18" transform="rotate(-18 78 162)" fill="#FFFFFF" opacity="0.54"/>
      <ellipse cx="105" cy="118" rx="20" ry="5.5" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.9"/>
      <rect x="96" y="106" width="18" height="12" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.7"/>
    </g>
    <g id="{{id}}-shade-body">
      <ellipse cx="105" cy="112" rx="84" ry="12" fill="#FFF3C8" stroke="${INK}" stroke-width="1.9"/>
      <path d="M 60 28 C 82 23 128 23 150 28 L 188 110 C 154 122 56 122 22 110 Z"
            fill="url(#{{id}}-shade)" stroke="${INK}" stroke-width="2.2"/>
      <path d="M 60 28 C 82 23 128 23 150 28 L 188 110 C 154 122 56 122 22 110 Z"
            fill="url(#{{id}}-tooth)" opacity="0.58"/>
      <g id="{{id}}-shade-wreath">
        <path d="M 38 86 C 64 76 86 90 108 82 C 130 74 152 88 172 82" fill="none" stroke="#536CA2" stroke-width="1.9"/>
        <g fill="#6B85BE" stroke="#3D5280" stroke-width="0.85">
          <path d="M 52 82 C 44 72 52 66 58 74 Z"/>
          <path d="M 66 84 C 74 94 64 98 60 88 Z"/>
          <path d="M 86 84 C 78 72 88 68 92 78 Z"/>
          <path d="M 104 84 C 112 94 102 98 98 88 Z"/>
          <path d="M 124 80 C 118 68 128 66 132 76 Z"/>
          <path d="M 142 84 C 150 94 140 96 136 86 Z"/>
          <path d="M 160 82 C 156 70 166 68 168 78 Z"/>
        </g>
        <circle cx="74" cy="76" r="2.2" fill="#7D96CE"/>
        <circle cx="114" cy="74" r="2.2" fill="#7D96CE"/>
        <circle cx="150" cy="76" r="2.2" fill="#7D96CE"/>
      </g>
      <path d="M 58 29 C 82 24 128 24 152 29" fill="none" stroke="#D9A85B" stroke-width="3.6"/>
      <path d="M 58 29 C 82 24 128 24 152 29" fill="none" stroke="${INK}" stroke-width="1.3"/>
      <path d="M 23 109 C 58 121 152 121 187 109" fill="none" stroke="#D9A85B" stroke-width="4"/>
      <path d="M 23 109 C 58 121 152 121 187 109" fill="none" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="105" cy="19" r="7" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.9"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 9. Pair 3: 3/4 Perspective Bed Linens (`bedroom-linen-a`, `bedroom-linen-b`)
 *    BOTH pillows AND quilts are wrapped in `mask="url(#{{id}}-post-mask)"` so
 *    both front finials and shafts stand crisply IN FRONT in every swap!
 * ========================================================================== */

const bedroomLinenA: SvgAssetDef = {
  id: 'bedroom-linen-a',
  name: 'Rose quilt',
  ariaLabel: 'Heirloom crimson and cream floral patchwork rose quilt with folded ivory sheet and lush pillows',
  viewBox: '0 0 584 368',
  anchor: { x: 292, y: 344 },
  group: 'room-pair',
  body: (() => {
    /** Lush heirloom patchwork square filled richly with either rose-damask scrollwork (red) or multi-rose chintz bouquet (cream). */
    const patchQuad = (
      pts: readonly [readonly [number, number], readonly [number, number], readonly [number, number], readonly [number, number]],
      isRed: boolean,
      roseScale = 0.78,
    ): string => {
      const [p0, p1, p2, p3] = pts;
      const cx = (p0[0] + p1[0] + p2[0] + p3[0]) / 4;
      const cy = (p0[1] + p1[1] + p2[1] + p3[1]) / 4;
      const fill = isRed ? 'url(#{{id}}-patch-red)' : 'url(#{{id}}-patch-cream)';
      const pStr = `${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`;
      const ornament = isRed
        ? `
          <g opacity="0.8">
            <path d="M ${round2(cx - 22)} ${round2(cy - 14)} Q ${round2(cx)} ${round2(cy - 24)} ${round2(cx + 22)} ${round2(cy - 12)} M ${round2(cx - 20)} ${round2(cy + 16)} Q ${round2(cx)} ${round2(cy + 24)} ${round2(cx + 20)} ${round2(cy + 14)}"
                  fill="none" stroke="#E47A76" stroke-width="1.25" opacity="0.72"/>
            ${gardenRoseMarkup(cx, cy, roseScale * 1.15, 'damask', true)}
            <circle cx="${round2(cx - 18)}" cy="${round2(cy - 12)}" r="3.4" fill="#DC6866" opacity="0.72"/>
            <circle cx="${round2(cx + 18)}" cy="${round2(cy + 12)}" r="3.4" fill="#DC6866" opacity="0.72"/>
            <circle cx="${round2(cx + 16)}" cy="${round2(cy - 14)}" r="2.6" fill="#F29E96" opacity="0.62"/>
            <circle cx="${round2(cx - 16)}" cy="${round2(cy + 14)}" r="2.6" fill="#F29E96" opacity="0.62"/>
          </g>`
        : `
          <g opacity="0.94">
            <path d="M ${round2(cx - 22)} ${round2(cy + 14)} Q ${round2(cx - 4)} ${round2(cy)} ${round2(cx + 20)} ${round2(cy - 14)} M ${round2(cx - 18)} ${round2(cy - 14)} Q ${round2(cx + 2)} ${round2(cy + 2)} ${round2(cx + 18)} ${round2(cy + 14)}"
                  fill="none" stroke="#859A55" stroke-width="1.45" opacity="0.78"/>
            ${gardenRoseMarkup(cx, cy, roseScale * 0.96, 'fabric', true)}
            ${gardenRoseMarkup(cx - 17, cy - 13, roseScale * 0.56, 'blush', false)}
            ${gardenRoseMarkup(cx + 17, cy + 13, roseScale * 0.56, 'fabric', false)}
            <ellipse cx="${round2(cx + 16)}" cy="${round2(cy - 12)}" rx="5.5" ry="2.6" transform="rotate(-32 ${round2(cx + 16)} ${round2(cy - 12)})" fill="#7C9650" opacity="0.82"/>
            <ellipse cx="${round2(cx - 16)}" cy="${round2(cy + 12)}" rx="5.5" ry="2.6" transform="rotate(28 ${round2(cx - 16)} ${round2(cy + 12)})" fill="#7C9650" opacity="0.82"/>
          </g>`;

      return `
      <polygon points="${pStr}" fill="${fill}" stroke="#732527" stroke-width="1.35"/>
      ${ornament}`;
    };

    const frontCols = [204, 274, 344, 414, 484, 552];
    const frontYs = [164, 244, 328];
    const frontPatches: string[] = [];
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 5; c += 1) {
        const x0 = frontCols[c]!;
        const x1 = frontCols[c + 1]!;
        const slope0 = (c / 5) * -6;
        const slope1 = ((c + 1) / 5) * -6;
        frontPatches.push(
          patchQuad(
            [
              [x0, round2(frontYs[r]! + slope0)],
              [x1, round2(frontYs[r]! + slope1)],
              [x1, round2(frontYs[r + 1]! + slope1)],
              [x0, round2(frontYs[r + 1]! + slope0)],
            ],
            (r + c) % 2 === 1,
            0.86,
          ),
        );
      }
    }

    const topBack = [166, 238, 312, 386, 456, 522];
    const topFront = [204, 274, 344, 414, 484, 552];
    const topPatches: string[] = [];
    for (let c = 0; c < 5; c += 1) {
      const bx0 = topBack[c]!;
      const bx1 = topBack[c + 1]!;
      const fx0 = topFront[c]!;
      const fx1 = topFront[c + 1]!;
      const by0 = round2(116 + Math.abs(c - 2.3) * 3.5);
      const by1 = round2(116 + Math.abs(c + 1 - 2.3) * 3.5);
      const fy0 = round2(164 + (c / 5) * -6);
      const fy1 = round2(164 + ((c + 1) / 5) * -6);
      topPatches.push(
        patchQuad(
          [
            [bx0, by0],
            [bx1, by1],
            [fx1, fy1],
            [fx0, fy0],
          ],
          c % 2 === 0,
          0.66,
        ),
      );
    }

    const leftPatches: string[] = [
      patchQuad([[118, 144], [172, 120], [206, 164], [148, 198]], true, 0.72),
      patchQuad([[88, 192], [148, 198], [134, 266], [74, 258]], false, 0.76),
      patchQuad([[148, 198], [206, 164], [204, 248], [134, 266]], true, 0.78),
      patchQuad([[74, 258], [134, 266], [122, 334], [62, 310]], true, 0.72),
      patchQuad([[134, 266], [204, 248], [202, 366], [122, 334]], false, 0.8),
      patchQuad([[548, 160], [574, 184], [578, 252], [550, 240]], false, 0.58),
      patchQuad([[550, 240], [578, 252], [574, 318], [548, 316]], true, 0.58),
    ];

    const quiltOuterPath =
      'M 120 138 C 176 110 382 104 492 124 C 538 134 566 156 574 196 L 576 308 C 572 316 560 318 546 315 L 210 326 C 204 350 194 366 176 365 C 154 355 134 344 114 334 C 94 324 80 312 64 300 C 66 244 82 174 120 138 Z';

    return `
    <defs>
      ${linGrad('{{id}}-patch-red', [[0, '#CA4443'], [0.5, '#AF3032'], [1, '#851E21']], 0, 0, 0.2, 1)}
      ${linGrad('{{id}}-patch-cream', [[0, '#FDF4E2'], [0.55, '#F3E0C2'], [1, '#DFC49C']], 0, 0, 0.2, 1)}
      ${linGrad('{{id}}-sheet', [[0, '#FFFDF7'], [0.45, '#F4E5CE'], [0.85, '#E2CCA9'], [1, '#CCB28D']], 0, 0, 1, 0.35)}
      ${linGrad('{{id}}-crimson-pillow', [[0, '#DF5E59'], [0.48, '#BD3A38'], [1, '#871F21']], 0, 0, 0.2, 1)}
      ${linGrad('{{id}}-cream-pillow', [[0, '#FFFDF6'], [0.65, '#F4E4CB'], [1, '#DAC09C']], 0, 0, 0.2, 1)}
      ${linGrad('{{id}}-drape-shade', [[0, '#4E1A18', 0.26], [0.22, '#FFFFFF', 0.08], [0.58, '#FFF4DE', 0.14], [0.86, '#4E1A18', 0.14], [1, '#3E1412', 0.28]], 0, 0, 1, 0.4)}
      ${linGrad('{{id}}-turn-ao', [[0, '#3C1414', 0], [0.55, '#3C1414', 0.04], [0.88, '#3C1414', 0.22], [1, '#2D0D0D', 0.36]], 0, 0, 0, 1)}
      ${paperToothPattern('{{id}}-tooth', '#FFF4DE', '#6B2828', 5101, 0.2, 0.17)}
      ${linenPostClearanceMask('{{id}}')}
      <clipPath id="{{id}}-quilt-clip">
        <path d="${quiltOuterPath}"/>
      </clipPath>
    </defs>

    <!-- BOTH pillows AND quilt masked cleanly around front finials & shafts! -->
    <g id="{{id}}-draped-bedding" mask="url(#{{id}}-post-mask)" stroke-linecap="round" stroke-linejoin="round">
      <!-- Plump softly fluffed cottage front pillows angled naturally against back bolsters -->
      <g id="{{id}}-pillows">
        <!-- Soft drop shadows behind front pillows -->
        <path d="M 122 134 C 110 102 100 66 108 50 C 144 46 226 42 260 44 C 276 58 282 94 278 126 Z" fill="#542822" opacity="0.16" transform="translate(5 3)"/>
        <path d="M 272 124 C 260 94 252 62 260 48 C 296 46 368 48 402 52 C 418 66 426 96 430 124 Z" fill="#4A1A1A" opacity="0.16" transform="translate(4 3)"/>
        <!-- Tall plush floral-embroidered cream pillow with pinched corners & gentle tilt -->
        <path d="M 124 134 C 114 102 102 68 106 52 C 140 50 220 44 254 38 C 270 52 278 90 278 124 C 232 132 164 138 124 134 Z"
              fill="url(#{{id}}-cream-pillow)" stroke="${INK_ROSE}" stroke-width="2.1"/>
        <path d="M 124 134 C 114 102 102 68 106 52 C 140 50 220 44 254 38 C 270 52 278 90 278 124 C 232 132 164 138 124 134 Z"
              fill="url(#{{id}}-tooth)" opacity="0.48"/>
        <path d="M 114 58 C 154 54 214 48 248 44" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.72"/>
        <path d="M 134 114 C 164 88 202 82 246 72 M 156 64 C 174 88 206 106 244 108" fill="none" stroke="#8C9E5C" stroke-width="1.35" opacity="0.76"/>
        ${gardenRoseMarkup(166, 88, 0.86, 'fabric', true)}
        ${gardenRoseMarkup(220, 74, 0.72, 'fabric', true)}
        ${gardenRoseMarkup(202, 108, 0.64, 'blush', false)}
        ${gardenRoseMarkup(142, 70, 0.52, 'blush', false)}

        <!-- Plush quilted crimson square throw cushion tucked gently right -->
        <path d="M 274 124 C 264 94 254 64 260 50 C 296 50 364 52 396 50 C 412 64 422 94 428 122 C 380 128 314 130 274 124 Z"
              fill="url(#{{id}}-crimson-pillow)" stroke="${INK_ROSE}" stroke-width="2.1"/>
        <path d="M 274 124 C 264 94 254 64 260 50 C 296 50 364 52 396 50 C 412 64 422 94 428 122 C 380 128 314 130 274 124 Z"
              fill="url(#{{id}}-tooth)" opacity="0.54"/>
        <g stroke="#F5AAA0" stroke-width="1.05" opacity="0.58" fill="none">
          <path d="M 278 54 L 332 122 M 310 52 L 366 120 M 344 52 L 400 118 M 378 52 L 418 104"/>
          <path d="M 272 108 L 324 52 M 298 122 L 358 52 M 332 122 L 392 52 M 368 122 L 412 72"/>
        </g>
        <path d="M 270 57 C 310 55 362 56 392 56" fill="none" stroke="#F8B8AE" stroke-width="1.6" opacity="0.68"/>
      </g>

      <!-- Warm folded cream linen turn-down sheet draping along left mattress side -->
      <g id="{{id}}-left-folded-sheet">
        <path d="M 50 136 C 78 120 126 114 176 116 L 136 142 C 98 180 82 238 74 282 L 40 268 C 20 232 18 164 50 136 Z"
              fill="url(#{{id}}-sheet)" stroke="${INK_SOFT}" stroke-width="2"/>
        <path d="M 52 154 C 38 184 36 226 44 266 M 76 146 C 60 182 56 228 62 274 M 100 140 C 82 178 74 224 74 276"
              fill="none" stroke="#C5AB88" stroke-width="1.6" opacity="0.68"/>
        <path d="M 44 152 C 64 136 96 128 132 126" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.72"/>
      </g>

      <!-- Heirloom Rose Patchwork Quilt -->
      <g id="{{id}}-patchwork-quilt">
        <g clip-path="url(#{{id}}-quilt-clip)">
          <rect x="54" y="104" width="528" height="264" fill="#F6E6CA"/>
          ${topPatches.join('\n          ')}
          ${frontPatches.join('\n          ')}
          ${leftPatches.join('\n          ')}
          <rect x="54" y="104" width="528" height="264" fill="url(#{{id}}-tooth)" opacity="0.68"/>
          <rect x="54" y="104" width="528" height="264" fill="url(#{{id}}-drape-shade)"/>
          <rect x="54" y="104" width="528" height="264" fill="url(#{{id}}-turn-ao)"/>
          <!-- Hand-quilted seam stitch marks & soft left drapery folds -->
          <path d="M 118 164 C 98 206 88 256 84 308 M 156 176 C 142 224 134 278 132 338 M 184 204 C 176 254 174 306 174 360"
                fill="none" stroke="#5A1719" stroke-width="2.2" opacity="0.46"/>
          <path d="M 164 150 C 266 132 434 132 532 154" fill="none" stroke="#FFF6DE" stroke-width="5.5" opacity="0.34"/>
          <!-- Contact shadows cast by the two front bedposts onto the quilt -->
          <rect x="179" y="138" width="10" height="226" fill="#3B1212" opacity="0.26"/>
          <rect x="211" y="138" width="10" height="190" fill="#3B1212" opacity="0.26"/>
          <rect x="535" y="132" width="10" height="186" fill="#3B1212" opacity="0.26"/>
        </g>
        <path d="${quiltOuterPath}" fill="none" stroke="${INK_ROSE}" stroke-width="2.2"/>
        <path d="M 120 138 C 178 110 380 104 492 124" fill="none" stroke="#FFF9EC" stroke-width="4.2" opacity="0.88"/>
        <path d="M 120 138 C 178 110 380 104 492 124" fill="none" stroke="${INK_ROSE}" stroke-width="1.5"/>
        <path d="M 212 320 L 544 310" fill="none" stroke="#F8E2C4" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.72"/>
      </g>
    </g>`;
  })(),
};

const bedroomLinenB: SvgAssetDef = {
  id: 'bedroom-linen-b',
  name: 'Blue striped quilt',
  ariaLabel: 'Cornflower-blue and oatmeal-cream woven striped cottage quilt with bluebell embroidered pillows',
  viewBox: '0 0 584 368',
  anchor: { x: 292, y: 344 },
  group: 'room-pair',
  body: (() => {
    const quiltOuterPath =
      'M 64 132 C 138 108 388 104 496 124 C 542 134 568 156 576 196 L 578 288 C 570 296 558 294 548 286 L 545 236 Q 462 202 378 200 Q 294 202 211 244 L 194 334 C 168 338 148 320 120 318 C 90 308 54 294 18 268 C 14 214 28 154 64 132 Z';

    return `
    <defs>
      ${linGrad('{{id}}-cream', [[0, '#FFFDF7'], [0.55, '#F4E8D4'], [1, '#DFCCA8']], 0, 0, 0.2, 1)}
      ${linGrad('{{id}}-stripe', [[0, '#99ACD6'], [0.52, '#8296C6'], [1, '#687DB0']], 0, 0, 0.15, 1)}
      ${linGrad('{{id}}-blue-pillow', [[0, '#9EB0DC'], [0.5, '#7D90C4'], [1, '#5D70A4']], 0, 0, 0.2, 1)}
      ${linGrad('{{id}}-cream-pillow', [[0, '#FFFDF7'], [0.65, '#F5E8D2'], [1, '#DCC7A8']], 0, 0, 0.2, 1)}
      ${linGrad('{{id}}-drape-shade', [[0, '#2B3756', 0.24], [0.22, '#FFFFFF', 0.12], [0.58, '#FFF7E4', 0.14], [0.88, '#2C3858', 0.14], [1, '#26324E', 0.26]], 0, 0, 1, 0.4)}
      ${linGrad('{{id}}-tuck-ao', [[0, '#2A3654', 0], [0.7, '#2A3654', 0.04], [1, '#24304C', 0.28]], 0, 0, 0, 1)}
      ${paperToothPattern('{{id}}-tooth', '#FFF9EC', '#4C5E88', 5147, 0.22, 0.19)}
      <pattern id="{{id}}-weave" width="24" height="8" patternUnits="userSpaceOnUse">
        <line x1="0" y1="3" x2="24" y2="3" stroke="#FFFFFF" stroke-width="0.7" opacity="0.22"/>
        <line x1="0" y1="6.5" x2="24" y2="6.5" stroke="#536694" stroke-width="0.7" opacity="0.16"/>
      </pattern>
      ${linenPostClearanceMask('{{id}}')}
      <clipPath id="{{id}}-quilt-clip">
        <path d="${quiltOuterPath}"/>
      </clipPath>
    </defs>

    <!-- BOTH pillows AND quilt masked cleanly around front finials & shafts! -->
    <g id="{{id}}-draped-bedding" mask="url(#{{id}}-post-mask)" stroke-linecap="round" stroke-linejoin="round">
      <!-- Plump softly fluffed bluebell-embroidered cream pillow & periwinkle cushion -->
      <g id="{{id}}-pillows">
        <path d="M 122 134 C 110 102 100 66 108 50 C 144 46 226 42 260 44 C 276 58 282 94 278 126 Z" fill="#2A3654" opacity="0.14" transform="translate(5 3)"/>
        <path d="M 272 124 C 260 94 252 62 260 48 C 296 46 368 48 402 52 C 418 66 426 96 430 124 Z" fill="#26324E" opacity="0.16" transform="translate(4 3)"/>
        <path d="M 124 134 C 114 102 102 68 106 52 C 140 50 220 44 254 38 C 270 52 278 90 278 124 C 232 132 164 138 124 134 Z"
              fill="url(#{{id}}-cream-pillow)" stroke="${INK_BLUE}" stroke-width="2.1"/>
        <path d="M 124 134 C 114 102 102 68 106 52 C 140 50 220 44 254 38 C 270 52 278 90 278 124 C 232 132 164 138 124 134 Z"
              fill="url(#{{id}}-tooth)" opacity="0.5"/>
        <path d="M 114 58 C 154 54 214 48 248 44" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.72"/>
        ${bluebellSprigMarkup(184, 98, 1.18, false, 'vivid')}
        ${bluebellSprigMarkup(214, 96, 0.96, true, 'vivid')}
        <path d="M 134 118 C 170 124 214 124 250 116" fill="none" stroke="#CCB696" stroke-width="1.2" opacity="0.58"/>

        <path d="M 274 124 C 264 94 254 64 260 50 C 296 50 364 52 396 50 C 412 64 422 94 428 122 C 380 128 314 130 274 124 Z"
              fill="url(#{{id}}-blue-pillow)" stroke="${INK_BLUE}" stroke-width="2.1"/>
        <path d="M 274 124 C 264 94 254 64 260 50 C 296 50 364 52 396 50 C 412 64 422 94 428 122 C 380 128 314 130 274 124 Z"
              fill="url(#{{id}}-tooth)" opacity="0.6"/>
        <g stroke="#CFD9F2" stroke-width="1.05" opacity="0.58" fill="none" stroke-dasharray="5 3">
          <path d="M 278 62 Q 338 58 402 64"/>
          <path d="M 274 78 Q 338 74 408 80"/>
          <path d="M 272 94 Q 338 90 414 96"/>
          <path d="M 274 108 Q 340 104 418 112"/>
        </g>
        <path d="M 270 57 C 310 55 362 56 392 56" fill="none" stroke="#E2E9FA" stroke-width="1.6" opacity="0.68"/>
      </g>

      <!-- Soft woven cornflower-blue & oatmeal ticking striped quilt -->
      <g id="{{id}}-striped-quilt">
        <g clip-path="url(#{{id}}-quilt-clip)">
          <rect x="8" y="102" width="574" height="242" fill="url(#{{id}}-cream)"/>

          <g fill="url(#{{id}}-stripe)">
            <path d="M 64 128 C 44 166 30 212 24 274 L 46 286 C 52 222 66 172 88 126 Z"/>
            <path d="M 110 120 C 88 166 72 218 64 298 L 90 310 C 100 226 114 172 136 118 Z"/>
            <path d="M 160 114 C 140 164 128 222 120 322 L 148 330 C 158 226 168 168 186 114 Z"/>
            <path d="M 210 112 C 196 164 186 224 178 334 L 204 334 C 212 224 220 164 234 112 Z"/>
            <path d="M 258 110 C 248 158 244 196 244 234 L 272 224 C 272 190 276 154 286 110 Z"/>
            <path d="M 312 110 C 308 152 308 182 308 214 L 336 208 C 336 178 338 150 342 110 Z"/>
            <path d="M 368 110 C 372 150 376 178 378 206 L 406 208 C 402 178 398 150 396 112 Z"/>
            <path d="M 424 114 C 434 152 442 184 448 218 L 476 224 C 468 188 460 154 450 118 Z"/>
            <path d="M 478 122 C 498 160 512 198 520 242 L 544 250 C 536 202 522 162 502 126 Z"/>
            <path d="M 526 134 C 546 172 560 210 564 268 L 578 274 C 574 214 562 172 544 140 Z"/>
          </g>

          <!-- Delicate double cottage ticking pinstripes -->
          <g stroke="#5C71A6" stroke-width="1.15" opacity="0.52" fill="none">
            <path d="M 98 122 C 78 168 62 220 54 292 M 148 116 C 128 166 116 224 108 318"/>
            <path d="M 244 110 C 234 160 230 198 230 238 M 298 110 C 296 152 296 184 296 218"/>
            <path d="M 354 110 C 356 150 360 180 362 208 M 410 112 C 420 152 428 184 434 214"/>
            <path d="M 464 118 C 482 156 496 192 504 234 M 514 128 C 534 166 548 202 554 252"/>
          </g>

          <!-- Woven fabric cross-grain + colored-pencil tooth + drapery folds -->
          <rect x="8" y="102" width="574" height="242" fill="url(#{{id}}-weave)"/>
          <rect x="8" y="102" width="574" height="242" fill="url(#{{id}}-tooth)" opacity="0.72"/>
          <rect x="8" y="102" width="574" height="242" fill="url(#{{id}}-drape-shade)"/>
          <rect x="8" y="102" width="574" height="242" fill="url(#{{id}}-tuck-ao)"/>
          <path d="M 96 144 C 218 124 422 126 532 150" fill="none" stroke="#FFFDF6" stroke-width="5.2" opacity="0.42"/>
          <path d="M 60 196 C 48 228 44 260 44 288 M 114 198 C 102 238 96 276 96 312 M 166 206 C 158 248 154 288 154 328"
                fill="none" stroke="#475A86" stroke-width="2" opacity="0.4"/>
          <rect x="179" y="138" width="10" height="198" fill="#2A3654" opacity="0.24"/>
          <rect x="211" y="138" width="10" height="114" fill="#2A3654" opacity="0.22"/>
          <rect x="535" y="132" width="10" height="112" fill="#2A3654" opacity="0.22"/>
          <path d="M 211 244 Q 294 202 378 200 Q 462 202 545 236" fill="none" stroke="#304064" stroke-width="6" opacity="0.28"/>
        </g>

        <path d="${quiltOuterPath}" fill="none" stroke="${INK_BLUE}" stroke-width="2.1"/>
        <path d="M 64 132 C 138 108 388 104 496 124" fill="none" stroke="#FFFDF6" stroke-width="4.2" opacity="0.88"/>
        <path d="M 64 132 C 138 108 388 104 496 124" fill="none" stroke="${INK_BLUE}" stroke-width="1.45"/>
      </g>
    </g>`;
  })(),
};

/* ============================================================================
 * 10. Room Art Definition, Calibrated Slots, Catalogue & Presets
 * ========================================================================== */

export const bedroomArt: RoomArtDefinition = {
  roomId: 'bedroom',
  name: 'Bedroom',
  storey: 2,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['Rose Quilt', 'Bluebell Cottage'],
  shell: bedroomShell,
  shellOverlay: bedroomOverlay,
  supportingAssets: [
    bedroomOverlay,
    bedroomWallRose,
    bedroomWallBluebell,
    bedroomFloorOak,
    bedroomFloorPale,
    bedroomCurtainRose,
    bedroomCurtainBluebell,
    bedroomPictureLandscape,
    bedroomPictureBluebells,
    bedroomNightstandCherry,
    bedroomNightstandBlue,
    bedroomRightStand,
    bedroomRosesVase,
    bedroomTabletopDoily,
    bedroomRugRose,
    bedroomRugBluebell,
  ],
  pairAssets: [
    bedroomBedA,
    bedroomBedB,
    bedroomBedsideA,
    bedroomBedsideB,
    bedroomLinenA,
    bedroomLinenB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wallpaper',
      slotType: 'wallpaper',
      x: 40,
      y: 44,
      width: 920,
      height: 590,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 416, y: 120 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 40,
      y: 616,
      width: 920,
      height: 148,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 868, y: 716 },
    },
    {
      slotId: 'curtain',
      label: 'Curtains',
      slotType: 'curtain',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 30,
      editable: true,
      hotspot: { x: 162, y: 186 },
    },
    {
      slotId: 'wall-art',
      label: 'Picture',
      slotType: 'wall-art',
      x: 432,
      y: 98,
      width: 288,
      height: 162,
      zIndex: 32,
      subAnchors: {
        landscape: { x: 424, y: 100, width: 278, height: 158, zIndex: 32 },
        bluebells: { x: 448, y: 96, width: 302, height: 170, zIndex: 32 },
      },
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 568, y: 178 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 92,
      y: 644,
      width: 816,
      height: 102,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 356, y: 702 },
    },
    {
      slotId: 'right-stand',
      label: 'Right bedside table',
      slotType: 'feature',
      x: 792,
      y: 440,
      width: 112,
      height: 196,
      zIndex: 45,
      editable: false,
    },
    {
      slotId: 'nightstand',
      label: 'Nightstand',
      slotType: 'furniture',
      x: 122,
      y: 462,
      width: 232,
      height: 198,
      zIndex: 48,
      editable: true,
      hotspot: { x: 238, y: 568 },
    },
    {
      slotId: 'bed',
      label: 'Bed frame',
      slotType: 'bed',
      x: 344,
      y: 224,
      width: 604,
      height: 484,
      zIndex: 50,
      editable: true,
      hotspot: { x: 640, y: 318 },
    },
    {
      slotId: 'linen',
      label: 'Quilt & pillows',
      slotType: 'linen',
      x: 356,
      y: 318,
      width: 584,
      height: 368,
      zIndex: 60,
      editable: true,
      hotspot: { x: 650, y: 504 },
    },
    {
      slotId: 'tabletop',
      label: 'Nightstand flowers',
      slotType: 'plant',
      x: 150,
      y: 326,
      width: 166,
      height: 164,
      zIndex: 68,
      subAnchors: {
        lampBase: { x: 166, y: 454, width: 156, height: 42, zIndex: 68 },
      },
      editable: true,
      acceptsSharedTypes: ['plant', 'tabletop'],
      hotspot: { x: 233, y: 408 },
    },
    {
      slotId: 'bedside',
      label: 'Bedside lamp',
      slotType: 'lamp',
      x: 162,
      y: 302,
      width: 164,
      height: 188,
      zIndex: 70,
      subAnchors: {
        left: { x: 162, y: 302, width: 164, height: 188, zIndex: 70 },
        right: { x: 786, y: 258, width: 138, height: 192, zIndex: 49 },
      },
      editable: true,
      acceptsSharedTypes: ['lamp', 'side-light'],
      hotspot: { x: 855, y: 354 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'bedroom-bed-a',
      slotId: 'bed',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      stripOrder: 1,
    },
    {
      assetId: 'bedroom-bed-b',
      slotId: 'bed',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
      stripOrder: 2,
    },
    {
      assetId: 'bedroom-bedside-a',
      slotId: 'bedside',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
      stripOrder: 3,
    },
    {
      assetId: 'bedroom-bedside-b',
      slotId: 'bedside',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Fairy Garden'],
      stripOrder: 4,
    },
    {
      assetId: 'bedroom-linen-a',
      slotId: 'linen',
      slotType: 'linen',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      stripOrder: 5,
    },
    {
      assetId: 'bedroom-linen-b',
      slotId: 'linen',
      slotType: 'linen',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
      stripOrder: 6,
    },
    // Supporting room finishes & accents
    {
      assetId: 'bedroom-wall-rose',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
    },
    {
      assetId: 'bedroom-wall-bluebell',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
    {
      assetId: 'bedroom-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'bedroom-floor-pale',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'bedroom-curtain-rose',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
    },
    {
      assetId: 'bedroom-curtain-bluebell',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
    {
      assetId: 'bedroom-picture-landscape',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
    },
    {
      assetId: 'bedroom-picture-bluebells',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
    {
      assetId: 'bedroom-nightstand-cherry',
      slotId: 'nightstand',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'bedroom-nightstand-blue',
      slotId: 'nightstand',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
    {
      assetId: 'bedroom-roses-vase',
      slotId: 'tabletop',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
    },
    {
      assetId: 'bedroom-tabletop-doily',
      slotId: 'tabletop',
      slotType: 'plant',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      freeStarterAlt: true,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
    {
      assetId: 'bedroom-rug-rose',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
    },
    {
      assetId: 'bedroom-rug-bluebell',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
  ],
  lookA: {
    wallpaper: 'bedroom-wall-rose',
    floor: 'bedroom-floor-oak',
    curtain: 'bedroom-curtain-rose',
    'wall-art': 'bedroom-picture-landscape',
    rug: 'bedroom-rug-rose',
    'right-stand': 'bedroom-right-stand',
    nightstand: 'bedroom-nightstand-cherry',
    bed: 'bedroom-bed-a',
    linen: 'bedroom-linen-a',
    tabletop: 'bedroom-roses-vase',
    bedside: 'bedroom-bedside-a',
  },
  lookB: {
    wallpaper: 'bedroom-wall-bluebell',
    floor: 'bedroom-floor-pale',
    curtain: 'bedroom-curtain-bluebell',
    'wall-art': 'bedroom-picture-bluebells',
    rug: 'bedroom-rug-bluebell',
    'right-stand': 'bedroom-right-stand',
    nightstand: 'bedroom-nightstand-blue',
    bed: 'bedroom-bed-b',
    linen: 'bedroom-linen-b',
    tabletop: 'bedroom-tabletop-doily',
    bedside: 'bedroom-bedside-b',
  },
  starterLayout: {
    wallpaper: 'bedroom-wall-rose',
    floor: 'bedroom-floor-oak',
    curtain: 'bedroom-curtain-rose',
    'wall-art': 'bedroom-picture-landscape',
    rug: 'bedroom-rug-rose',
    'right-stand': 'bedroom-right-stand',
    nightstand: 'bedroom-nightstand-cherry',
    bed: 'bedroom-bed-a',
    linen: 'bedroom-linen-a',
    tabletop: 'bedroom-roses-vase',
    bedside: 'bedroom-bedside-a',
  },
};
