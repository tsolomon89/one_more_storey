import {
  contactShadowEllipse,
  linGrad,
  paperToothPattern,
  radGrad,
  round2,
  seededRng,
  sparkleGlintPath,
  storybookRoomFrameMarkup,
  woodGrainPatterns,
} from '../storybook';
import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';

/**
 * Storybook artwork for Storey 4, Centre — Secret Garden (Magical).
 * Looks: "The Hidden Door" / "Waterlily Wishes".
 * Calibrated directly to docs/sprints/OMS-Full-Graphics/reference/boards/11-Secret-Garden.png.
 */

const GARDEN_INK = '#43321E';
const LEAF_INK = '#31461A';
const STONE_INK = '#5C4A34';
const GOLD_INK = '#6C4212';
const FLOWER_INK = '#593B52';

/* ============================================================================
 * Shared Botanical, Floral & Material Primitives (strictly unique IDs / pure SVG)
 * ============================================================================ */

/**
 * Organic 3-lobed tapered English ivy leaf with natural heart base, shaded half-blade,
 * and delicate sunlit veins (never geometric hexagons).
 */
function painterlyIvyLeaf(
  cx: number,
  cy: number,
  rot: number,
  scale = 1,
  fill = '#77A442',
  shade = '#4B7126',
  vein = '#D5EC8E',
  stroke = LEAF_INK,
  opacity = 1,
  variant: 0 | 1 = 0,
): string {
  const opAttr = opacity < 1 ? ` opacity="${round2(opacity)}"` : '';
  const bodyPath =
    variant === 0
      ? 'M 0 -24 C 5 -16 10 -10 18 -6 C 14 2 14 9 11 15 C 6 19 2 16 0 13 C -2 16 -6 19 -11 15 C -14 9 -14 2 -18 -6 C -10 -10 -5 -16 0 -24 Z'
      : 'M 0 -23 C 8 -14 16 -5 14 7 C 12 15 5 18 0 13 C -5 18 -12 15 -14 7 C -16 -5 -8 -14 0 -23 Z';
  const shadeHalf =
    variant === 0
      ? 'M 0 -23 C 5 -16 10 -10 17 -6 C 13 2 13 9 10 14 C 5 18 2 15 0 12 Z'
      : 'M 0 -22 C 8 -13 15 -4 13 7 C 11 14 5 17 0 12 Z';
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})"${opAttr} stroke-linecap="round" stroke-linejoin="round">
    <path d="${bodyPath}" fill="#182A10" opacity="0.24" transform="translate(1.8 2.6)"/>
    <path d="${bodyPath}" fill="${fill}" stroke="${stroke}" stroke-width="1.35"/>
    <path d="${shadeHalf}" fill="${shade}" opacity="0.44"/>
    <path d="M 0 -19 L 0 12 M 0 -6 L -10 -2 M 0 -6 L 10 -2 M 0 3 L -8 8 M 0 3 L 8 8"
          fill="none" stroke="${vein}" stroke-width="1.0" opacity="0.72"/>
    <path d="M -2 -17 C -6 -12 -10 -8 -14 -5" fill="none" stroke="#F6FBC8" stroke-width="1.15" opacity="0.48"/>
  </g>`;
}

/**
 * Connected compound pinnate wisteria leaf spray (5–7 leaflets radiating along a curved stem).
 */
function wisteriaLeafSpray(
  ox: number,
  oy: number,
  rotDeg: number,
  scale = 1,
  tone: 'dark' | 'mid' | 'sun' = 'mid',
): string {
  const fills =
    tone === 'dark'
      ? ['#4C7526', '#5F8B32']
      : tone === 'sun'
        ? ['#B8DB64', '#D4EA7E']
        : ['#7EA93E', '#9BC552'];
  const vein = tone === 'sun' ? '#F8FCCB' : '#D9EE98';
  const leafAt = (x: number, y: number, r: number, s: number, f: string) => `
    <g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
      <path d="M 0 -17 C 7 -9 8 3 0 15 C -8 3 -7 -9 0 -17 Z" fill="${f}" stroke="${LEAF_INK}" stroke-width="1.2"/>
      <path d="M 0 -13 L 0 11" fill="none" stroke="${vein}" stroke-width="0.85" opacity="0.72"/>
    </g>`;
  return `
  <g transform="translate(${round2(ox)} ${round2(oy)}) rotate(${round2(rotDeg)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0 0 Q 2 -28 0 -58" fill="none" stroke="${LEAF_INK}" stroke-width="2.1"/>
    ${leafAt(-14, -14, -58, 0.85, fills[0]!)}
    ${leafAt(14, -14, 58, 0.85, fills[1]!)}
    ${leafAt(-15, -34, -48, 0.95, fills[1]!)}
    ${leafAt(15, -34, 48, 0.95, fills[0]!)}
    ${leafAt(-11, -52, -34, 0.88, fills[0]!)}
    ${leafAt(11, -52, 34, 0.88, fills[1]!)}
    ${leafAt(0, -68, 0, 0.92, fills[1]!)}
  </g>`;
}

function wisteriaLeaflet(
  cx: number,
  cy: number,
  rot: number,
  scale = 1,
  fill = '#89B448',
  vein = '#D9EE9A',
): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0 -20 C 9 -11 11 3 0 18 C -11 3 -9 -11 0 -20 Z" fill="${fill}" stroke="${LEAF_INK}" stroke-width="1.35"/>
    <path d="M 0 -15 L 0 14 M 0 -4 L -5 1 M 0 -1 L 5 4" fill="none" stroke="${vein}" stroke-width="0.95" opacity="0.72"/>
  </g>`;
}

function jasmineBlossom(
  cx: number,
  cy: number,
  r = 9,
  petalFill = '#FFFDF5',
  shadeFill = '#EAE0D8',
  centerFill = '#F6C648',
  rot = 0,
): string {
  const petals: string[] = [];
  for (let i = 0; i < 5; i += 1) {
    const deg = rot + i * 72;
    petals.push(
      `<path d="M 0 -1.5 C ${round2(-r * 0.44)} ${round2(-r * 0.45)} ${round2(-r * 0.4)} ${round2(-r * 1.18)} 0 ${round2(-r * 1.24)} C ${round2(r * 0.4)} ${round2(-r * 1.18)} ${round2(r * 0.44)} ${round2(-r * 0.45)} 0 -1.5 Z" transform="rotate(${deg})" fill="${i % 2 === 0 ? petalFill : shadeFill}" stroke="${FLOWER_INK}" stroke-width="0.95"/>`,
    );
  }
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)})" stroke-linejoin="round">
    ${petals.join('')}
    <circle cx="0" cy="0" r="${round2(r * 0.34)}" fill="${centerFill}" stroke="#9C6B18" stroke-width="0.8"/>
    <circle cx="${round2(-r * 0.08)}" cy="${round2(-r * 0.08)}" r="${round2(r * 0.13)}" fill="#FFFCE0" opacity="0.85"/>
  </g>`;
}

function periwinkleBloom(cx: number, cy: number, r = 8, tint: 'blue' | 'lilac' | 'pink' = 'blue', rot = 0): string {
  const palette =
    tint === 'blue'
      ? ['#BCCCF8', '#98AEE8', '#FFF0A0']
      : tint === 'lilac'
        ? ['#DEC5F8', '#BD9CE4', '#FFEFA0']
        : ['#F8D0E4', '#E2A6C8', '#FCE692'];
  return jasmineBlossom(cx, cy, r, palette[0], palette[1], palette[2], rot);
}

/**
 * Painterly cascading wisteria raceme built from organic scalloped butterfly-like pea petals.
 */
function painterlyWisteriaRaceme(
  cx: number,
  cy: number,
  scale = 1,
  swayDeg = 0,
  p = '{{id}}',
): string {
  const florets: Array<[number, number, number, number, string]> = [
    [-17, 10, 1.06, -28, 'a'],
    [16, 12, 1.06, 26, 'b'],
    [0, 16, 1.14, 4, 'c'],
    [-21, 26, 1.02, -32, 'b'],
    [19, 28, 1.02, 30, 'a'],
    [-6, 32, 1.08, -12, 'c'],
    [9, 36, 1.04, 14, 'a'],
    [-18, 46, 0.96, -24, 'a'],
    [17, 48, 0.96, 22, 'b'],
    [-1, 52, 1.02, -4, 'c'],
    [-14, 64, 0.9, -20, 'b'],
    [13, 66, 0.9, 20, 'a'],
    [0, 72, 0.94, 6, 'c'],
    [-10, 82, 0.84, -16, 'a'],
    [9, 84, 0.84, 16, 'b'],
    [-1, 92, 0.86, -6, 'c'],
    [-7, 102, 0.74, -12, 'b'],
    [6, 104, 0.74, 12, 'a'],
    [0, 114, 0.7, 2, 'c'],
    [0, 125, 0.56, 0, 'a'],
  ];
  const body = florets
    .map(([x, y, s, rot, k]) => {
      const grad = k === 'a' ? `url(#${p}-wist-hi)` : k === 'b' ? `url(#${p}-wist-mid)` : `url(#${p}-wist-deep)`;
      return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
        <path d="M 0 -9 C 8 -8 12 0 7 9 C 3 13 -3 13 -7 9 C -12 0 -8 -8 0 -9 Z" fill="${grad}" stroke="#593B72" stroke-width="1.05"/>
        <path d="M -3 -5 C 0 -7 4 -5 5 0" fill="none" stroke="#FFF7FF" stroke-width="1.1" opacity="0.62" stroke-linecap="round"/>
      </g>`;
    })
    .join('');

  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(swayDeg)}) scale(${round2(scale)})" stroke-linejoin="round">
    <path d="M 0 -4 C -3 38 -2 86 0 122" fill="none" stroke="#5E466E" stroke-width="2.2" stroke-linecap="round"/>
    ${body}
  </g>`;
}

/**
 * Generates an arching pinnate woodland fern frond with lush paired shaded leaflets.
 */
function fernFrond(
  ox: number,
  oy: number,
  tx: number,
  ty: number,
  ctrlX: number,
  ctrlY: number,
  pairs: number,
  maxLen: number,
  fillDark: string,
  fillLight: string,
): string {
  const leaflets: string[] = [];
  const evalQ = (t: number) => {
    const mt = 1 - t;
    return {
      x: mt * mt * ox + 2 * mt * t * ctrlX + t * t * tx,
      y: mt * mt * oy + 2 * mt * t * ctrlY + t * t * ty,
      dx: 2 * mt * (ctrlX - ox) + 2 * t * (tx - ctrlX),
      dy: 2 * mt * (ctrlY - oy) + 2 * t * (ty - ctrlY),
    };
  };
  for (let i = 1; i <= pairs; i += 1) {
    const t = i / (pairs + 1.05);
    const pt = evalQ(t);
    const ang = Math.atan2(pt.dy, pt.dx);
    const env = Math.sin(t * Math.PI * 0.94);
    const len = maxLen * (0.3 + 0.7 * env);
    const wid = len * 0.29;
    for (const side of [-1, 1]) {
      const a = ang + side * 1.04;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const tipX = pt.x + cos * len;
      const tipY = pt.y + sin * len;
      const perpX = -sin * wid;
      const perpY = cos * wid;
      const mx = pt.x + cos * (len * 0.54);
      const my = pt.y + sin * (len * 0.54);
      const fill = side < 0 ? fillLight : fillDark;
      leaflets.push(
        `<path d="M ${round2(pt.x)} ${round2(pt.y)} Q ${round2(mx + perpX)} ${round2(my + perpY)} ${round2(tipX)} ${round2(tipY)} Q ${round2(mx - perpX * 0.85)} ${round2(my - perpY * 0.85)} ${round2(pt.x)} ${round2(pt.y)} Z" fill="${fill}" stroke="${LEAF_INK}" stroke-width="1.15" stroke-linejoin="round"/>`,
      );
    }
  }
  return `
  <g stroke-linecap="round">
    ${leaflets.join('')}
    <path d="M ${round2(ox)} ${round2(oy)} Q ${round2(ctrlX)} ${round2(ctrlY)} ${round2(tx)} ${round2(ty)}" fill="none" stroke="${LEAF_INK}" stroke-width="2.7"/>
    <path d="M ${round2(ox)} ${round2(oy)} Q ${round2(ctrlX)} ${round2(ctrlY)} ${round2(tx)} ${round2(ty)}" fill="none" stroke="#E4F298" stroke-width="1.4" opacity="0.85"/>
  </g>`;
}

/**
 * Builds a lush multi-floret hydrangea globe (not a plain flat circle!).
 */
function hydrangeaGlobe(cx: number, cy: number, r: number, seed: number, p: string): string {
  const rng = seededRng(seed);
  const florets: string[] = [];
  const tones = ['#DCE6FF', '#BCCDF8', '#A2B8F0', '#8DA3E2', '#C5B8F2', '#EEF3FF'];
  const count = 26;
  for (let i = 0; i < count; i += 1) {
    const ring = i < 7 ? 0.34 : i < 16 ? 0.68 : 0.94;
    const ang = (i / (i < 7 ? 7 : i < 16 ? 9 : 10)) * Math.PI * 2 + rng() * 0.45;
    const fx = cx + Math.cos(ang) * r * ring * (0.85 + rng() * 0.2);
    const fy = cy + Math.sin(ang) * r * ring * (0.82 + rng() * 0.2);
    const fr = r * (0.21 + rng() * 0.08);
    const toneIdx = fy < cy - r * 0.15 ? (i % 2 === 0 ? 0 : 5) : fy > cy + r * 0.25 ? 3 : 1 + (i % 4);
    const fill = tones[toneIdx]!;
    const rot = round2(rng() * 90);
    florets.push(`
      <g transform="translate(${round2(fx)} ${round2(fy)}) rotate(${rot})">
        <ellipse cx="0" cy="${round2(-fr * 0.58)}" rx="${round2(fr * 0.44)}" ry="${round2(fr * 0.56)}" fill="${fill}" stroke="#57689E" stroke-width="0.85"/>
        <ellipse cx="${round2(fr * 0.58)}" cy="0" rx="${round2(fr * 0.56)}" ry="${round2(fr * 0.44)}" fill="${fill}" stroke="#57689E" stroke-width="0.85"/>
        <ellipse cx="0" cy="${round2(fr * 0.58)}" rx="${round2(fr * 0.44)}" ry="${round2(fr * 0.56)}" fill="${fill}" stroke="#57689E" stroke-width="0.85"/>
        <ellipse cx="${round2(-fr * 0.58)}" cy="0" rx="${round2(fr * 0.56)}" ry="${round2(fr * 0.44)}" fill="${fill}" stroke="#57689E" stroke-width="0.85"/>
        <circle cx="0" cy="0" r="${round2(fr * 0.2)}" fill="#F6F1C8"/>
      </g>`);
  }
  return `
  <g>
    <circle cx="${round2(cx)}" cy="${round2(cy)}" r="${round2(r)}" fill="url(#${p}-hydra-base)" stroke="#4E5F92" stroke-width="1.6"/>
    ${florets.join('')}
  </g>`;
}

/* ============================================================================
 * 1. Architectural Shell & Carved Honey-Oak Cutaway Frame
 *    Door arch calibrated to 11-Secret-Garden.png: cx=540, outer x=326..754, y=178..602
 * ============================================================================ */

const secretGardenShell: SvgAssetDef = {
  id: 'secret-garden-shell',
  name: 'Secret garden shell',
  ariaLabel:
    'Enchanted mossy stone garden archway opening with carved limestone voussoirs and doorstep threshold',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${linGrad('{{id}}-stone-arch', [[0, '#E8DAC0'], [0.38, '#CCB997'], [0.76, '#AB9572'], [1, '#857051']], 0.15, 0, 0.85, 1)}
    ${linGrad('{{id}}-threshold', [[0, '#EFE4CC'], [0.55, '#D1BE9B'], [1, '#A18D6B']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-nook-vignette', [[0.58, '#1B2D16', 0], [0.86, '#172713', 0.16], [1, '#12200E', 0.34]], 0.52, 0.48, 0.6)}
    ${paperToothPattern('{{id}}-stone-tooth', '#FFF9EA', '#5E4B32', 701, 0.22, 0.2)}
  </defs>
  <g id="{{id}}-garden-arch" stroke-linecap="round" stroke-linejoin="round">
    <rect x="44" y="48" width="912" height="712" fill="url(#{{id}}-nook-vignette)" pointer-events="none"/>

    <!-- Permanent carved limestone hobbit-arch surround centered at cx=540 (matches door-a & door-b 1:1) -->
    <path d="M 374 600 C 344 552 326 496 326 434 C 326 292 422 178 540 178 C 658 178 754 292 754 434 C 754 496 736 552 706 600 L 656 600 C 692 556 712 498 712 434 C 712 315 635 218 540 218 C 445 218 368 315 368 434 C 368 498 388 556 424 600 Z"
          fill="url(#{{id}}-stone-arch)" stroke="${STONE_INK}" stroke-width="2.4"/>
    <path d="M 374 600 C 344 552 326 496 326 434 C 326 292 422 178 540 178 C 658 178 754 292 754 434 C 754 496 736 552 706 600 L 656 600 C 692 556 712 498 712 434 C 712 315 635 218 540 218 C 445 218 368 315 368 434 C 368 498 388 556 424 600 Z"
          fill="url(#{{id}}-stone-tooth)" opacity="0.88" stroke="none"/>
    <g stroke="${STONE_INK}" stroke-width="1.65" opacity="0.72">
      <line x1="342" y1="530" x2="386" y2="516"/>
      <line x1="328" y1="444" x2="370" y2="444"/>
      <line x1="344" y1="354" x2="384" y2="366"/>
      <line x1="384" y1="274" x2="416" y2="300"/>
      <line x1="448" y1="212" x2="468" y2="246"/>
      <line x1="540" y1="178" x2="540" y2="218"/>
      <line x1="632" y1="212" x2="612" y2="246"/>
      <line x1="696" y1="274" x2="664" y2="300"/>
      <line x1="736" y1="354" x2="696" y2="366"/>
      <line x1="752" y1="444" x2="710" y2="444"/>
      <line x1="738" y1="530" x2="694" y2="516"/>
    </g>
    <path d="M 384 596 L 696 596 L 708 614 L 372 614 Z"
          fill="url(#{{id}}-threshold)" stroke="${STONE_INK}" stroke-width="2.1"/>
    <line x1="388" y1="600" x2="692" y2="600" stroke="#FFF9E6" stroke-width="1.5" opacity="0.7"/>
  </g>`,
};

const secretGardenShellOverlay: SvgAssetDef = {
  id: 'secret-garden-shell-overlay',
  name: 'Secret garden carved oak frame',
  ariaLabel:
    'Carved honey-oak cutaway frame with botanical scrolls and seamless mossy floor corners surrounding the secret garden',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}', { floorCornerTone: '#5E7830' }),
};

/* ============================================================================
 * 2. Deep Layered Botanical Walls (Organic Trailing Ivy & Compound Wisteria!)
 * ============================================================================ */

function buildIvyWallFoliage(): string {
  const rng = seededRng(719);
  const deepLeaves: string[] = [];
  const midLeaves: string[] = [];
  const brightLeaves: string[] = [];

  // Organic dense forest shadows behind vines (no grid alignment!)
  const deepPts: Array<[number, number, number, number]> = [
    [32, 42, -32, 1.55], [96, 26, 22, 1.7], [174, 48, -14, 1.6], [248, 30, 34, 1.65],
    [326, 44, -22, 1.55], [408, 26, 18, 1.5], [486, 38, -28, 1.58], [568, 28, 24, 1.62],
    [646, 42, -16, 1.64], [724, 28, 28, 1.68], [802, 46, -24, 1.6], [872, 54, 38, 1.55],
    [22, 128, 52, 1.55], [88, 114, -28, 1.6], [166, 126, 26, 1.52], [238, 108, -18, 1.5],
    [314, 124, 30, 1.46], [398, 98, -22, 1.4], [602, 102, 24, 1.42], [682, 118, -26, 1.5],
    [758, 112, 22, 1.56], [834, 126, -36, 1.54], [890, 142, 48, 1.48],
    [30, 218, 62, 1.5], [98, 204, -34, 1.48], [172, 214, 30, 1.42], [244, 198, -24, 1.38],
    [296, 222, 42, 1.32], [26, 306, 56, 1.52], [94, 294, -26, 1.44], [164, 308, 32, 1.36],
    [232, 294, -30, 1.32], [282, 324, 46, 1.28], [28, 398, 48, 1.48], [96, 388, -32, 1.4],
    [170, 404, 22, 1.34], [254, 410, -38, 1.28], [34, 486, 40, 1.46], [112, 478, -28, 1.38],
    [208, 492, 26, 1.32], [282, 498, -32, 1.24],
    [688, 208, -38, 1.38], [752, 202, 28, 1.44], [826, 212, -32, 1.5], [888, 226, 48, 1.48],
    [720, 302, -40, 1.36], [788, 296, 26, 1.44], [854, 304, -30, 1.48], [894, 324, 52, 1.46],
    [734, 398, -32, 1.36], [804, 392, 30, 1.42], [872, 404, -36, 1.46],
    [738, 488, -28, 1.36], [818, 484, 24, 1.42], [884, 492, -42, 1.44],
  ];
  for (let i = 0; i < deepPts.length; i += 1) {
    const [x, y, rot, sc] = deepPts[i]!;
    const jx = x + (rng() - 0.5) * 18;
    const jy = y + (rng() - 0.5) * 14;
    const tone = i % 2 === 0 ? '#2A4B1F' : '#375C27';
    deepLeaves.push(painterlyIvyLeaf(jx, jy, rot + (rng() - 0.5) * 20, sc, tone, '#1E3816', '#5A8438', '#1C3214', 0.96, i % 2 === 0 ? 0 : 1));
  }

  // Sweeping draped ivy garland clusters along upper arch & side curtains
  const midPts: Array<[number, number, number, number]> = [
    [52, 68, -26, 1.42], [126, 56, 20, 1.5], [204, 76, -18, 1.46], [284, 58, 28, 1.42],
    [364, 72, -20, 1.34], [442, 60, 16, 1.32], [522, 68, -18, 1.36], [604, 58, 24, 1.4],
    [686, 74, -26, 1.44], [764, 62, 18, 1.48], [842, 78, -30, 1.44],
    [40, 162, 52, 1.36], [114, 152, -30, 1.38], [188, 166, 22, 1.34], [264, 154, -24, 1.28],
    [638, 148, 28, 1.3], [716, 160, -24, 1.36], [792, 158, 32, 1.4], [866, 174, -38, 1.36],
    [54, 258, 44, 1.3], [130, 252, -36, 1.28], [206, 260, 26, 1.24],
    [744, 258, -28, 1.28], [824, 260, 36, 1.34], [876, 276, -44, 1.3],
    [48, 354, 52, 1.28], [122, 346, -28, 1.24], [834, 352, 30, 1.28], [880, 366, -42, 1.26],
    [56, 448, 38, 1.24], [856, 448, -34, 1.24],
  ];
  for (let i = 0; i < midPts.length; i += 1) {
    const [x, y, rot, sc] = midPts[i]!;
    const jx = x + (rng() - 0.5) * 16;
    const jy = y + (rng() - 0.5) * 12;
    const tone = i % 2 === 0 ? '#578631' : '#6F9F3C';
    midLeaves.push(painterlyIvyLeaf(jx, jy, rot + (rng() - 0.5) * 22, sc, tone, '#3E6520', '#BBE074', LEAF_INK, 1, i % 3 === 0 ? 1 : 0));
  }

  // Warm sunlit golden-lime foreground canopy leaves catching firefly light!
  const brightPts: Array<[number, number, number, number]> = [
    [98, 94, 26, 1.28], [174, 108, -20, 1.32], [248, 98, 32, 1.24], [344, 104, -24, 1.2],
    [484, 92, 18, 1.2], [568, 98, -16, 1.22], [656, 102, 26, 1.28], [734, 108, -22, 1.3],
    [814, 110, 30, 1.26], [74, 196, -32, 1.22], [158, 198, 24, 1.2], [228, 188, -18, 1.18],
    [682, 188, 22, 1.2], [766, 200, -28, 1.24], [848, 206, 32, 1.2],
    [90, 286, 28, 1.16], [786, 286, -26, 1.18], [76, 404, -24, 1.14],
  ];
  for (let i = 0; i < brightPts.length; i += 1) {
    const [x, y, rot, sc] = brightPts[i]!;
    const jx = x + (rng() - 0.5) * 14;
    const jy = y + (rng() - 0.5) * 12;
    const tone = i % 2 === 0 ? '#91BD4A' : '#ABD15A';
    brightLeaves.push(painterlyIvyLeaf(jx, jy, rot + (rng() - 0.5) * 20, sc, tone, '#648F2E', '#F4FBB4', LEAF_INK, 1, i % 2 === 0 ? 0 : 1));
  }

  return `${deepLeaves.join('')}${midLeaves.join('')}${brightLeaves.join('')}`;
}

const secretGardenWallIvy: SvgAssetDef = {
  id: 'secret-garden-wall-ivy',
  name: 'Ivy canopy wall',
  ariaLabel:
    'Deep multi-layered woodland secret garden canopy woven with organic English ivy vines, golden dappled light, and white jasmine blossoms',
  viewBox: '0 0 912 592',
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-garden-bg', [[0, '#4E7434'], [0.48, '#2B491F'], [0.85, '#1B3315'], [1, '#12240E']], 0.52, 0.36, 0.72)}
    ${radGrad('{{id}}-sun-dapple', [[0, '#FFF8BA', 0.44], [0.55, '#DDF088', 0.14], [1, '#DDF088', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-warm-glow', [[0, '#FFE97D', 0.38], [0.58, '#F6C644', 0.12], [1, '#F6C644', 0]], 0.5, 0.5, 0.5)}
    ${paperToothPattern('{{id}}-tooth', '#F6F4D2', '#1B3014', 709, 0.2, 0.18)}
  </defs>
  <g id="{{id}}-ivy-wall">
    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-garden-bg)"/>

    <!-- Woodland canopy bokeh & warm golden pools around hanging fairy lights -->
    <circle cx="196" cy="148" r="138" fill="url(#{{id}}-sun-dapple)"/>
    <circle cx="518" cy="108" r="124" fill="url(#{{id}}-sun-dapple)"/>
    <circle cx="754" cy="176" r="148" fill="url(#{{id}}-sun-dapple)"/>
    <circle cx="144" cy="230" r="94" fill="url(#{{id}}-warm-glow)"/>
    <circle cx="242" cy="224" r="94" fill="url(#{{id}}-warm-glow)"/>
    <circle cx="722" cy="172" r="102" fill="url(#{{id}}-warm-glow)"/>
    <circle cx="792" cy="240" r="94" fill="url(#{{id}}-warm-glow)"/>

    <!-- Deep shadowed woody vine boughs climbing up both garden walls -->
    <g fill="none" stroke="#3B2B1B" stroke-width="8.5" stroke-linecap="round" opacity="0.74">
      <path d="M 112 560 C 118 430 144 316 176 204 C 194 140 230 90 294 64"/>
      <path d="M 836 560 C 824 426 798 312 762 204 C 740 138 696 88 634 62"/>
      <path d="M 14 148 C 122 184 226 112 362 114"/>
      <path d="M 898 152 C 792 186 688 116 558 118"/>
    </g>
    <g fill="none" stroke="#6E5233" stroke-width="3.2" stroke-linecap="round" opacity="0.62">
      <path d="M 110 560 C 116 430 142 316 174 204 C 192 140 228 90 292 64"/>
      <path d="M 834 560 C 822 426 796 312 760 204"/>
    </g>

    <!-- Organic multi-depth storybook ivy tapestry -->
    <g id="{{id}}-canopy-leaves">
      ${buildIvyWallFoliage()}
    </g>

    <!-- Cascading upper-left white jasmine vine blooms matching 11-Secret-Garden.png Look A -->
    <g id="{{id}}-jasmine-spray">
      ${jasmineBlossom(346, 126, 10.5, '#FFFDF6', '#EDE5DA', '#F4C446', -14)}
      ${jasmineBlossom(316, 152, 11.5, '#FFFDF6', '#EDE5DA', '#F4C446', 18)}
      ${jasmineBlossom(280, 158, 12.0, '#FFFDF6', '#EDE5DA', '#F4C446', -8)}
      ${jasmineBlossom(344, 186, 11.2, '#FFFDF6', '#EDE5DA', '#F4C446', 24)}
      ${jasmineBlossom(294, 206, 11.0, '#FFFDF6', '#EDE5DA', '#F4C446', 6)}
      ${jasmineBlossom(252, 184, 9.5, '#FFFDF6', '#EDE5DA', '#F4C446', -22)}
      ${jasmineBlossom(644, 146, 8.5, '#FFFDF6', '#EDE5DA', '#F4C446', 10)}
      ${jasmineBlossom(688, 166, 9.0, '#FFFDF6', '#EDE5DA', '#F4C446', -18)}
    </g>

    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-tooth)" opacity="0.72" pointer-events="none"/>
  </g>`,
};

function buildWisteriaWallCanopy(p: string): string {
  // Lush connected compound pinnate wisteria foliage sprays filling the entire upper arch & sunlit right bower!
  const sprays = [
    wisteriaLeafSpray(46, 154, 42, 1.25, 'dark'),
    wisteriaLeafSpray(102, 122, -26, 1.35, 'mid'),
    wisteriaLeafSpray(188, 118, 22, 1.38, 'mid'),
    wisteriaLeafSpray(276, 114, -20, 1.35, 'mid'),
    wisteriaLeafSpray(364, 104, 18, 1.28, 'dark'),
    wisteriaLeafSpray(454, 100, -14, 1.26, 'mid'),
    wisteriaLeafSpray(546, 102, 18, 1.3, 'mid'),
    wisteriaLeafSpray(636, 112, -22, 1.38, 'sun'),
    wisteriaLeafSpray(718, 118, 26, 1.44, 'sun'),
    wisteriaLeafSpray(804, 134, -20, 1.44, 'sun'),
    wisteriaLeafSpray(872, 178, -42, 1.38, 'sun'),
    // Sunlit right garden background foliage sprays framing the golden garden peek
    wisteriaLeafSpray(792, 262, -28, 1.32, 'sun'),
    wisteriaLeafSpray(868, 286, 22, 1.34, 'mid'),
    wisteriaLeafSpray(808, 358, -18, 1.26, 'mid'),
    wisteriaLeafSpray(882, 378, 30, 1.26, 'dark'),
    // Left climbing branch leaf sprays hugging the gnarled wisteria bough
    wisteriaLeafSpray(126, 274, -48, 1.18, 'mid'),
    wisteriaLeafSpray(216, 232, 34, 1.15, 'mid'),
    wisteriaLeafSpray(286, 202, -16, 1.14, 'sun'),
    wisteriaLeafSpray(68, 362, 54, 1.12, 'dark'),
  ];

  // Abundant cascading lavender/amethyst/periwinkle wisteria racemes
  const racemes = [
    painterlyWisteriaRaceme(74, 158, 1.04, 6, p),
    painterlyWisteriaRaceme(144, 48, 1.32, -5, p),
    painterlyWisteriaRaceme(192, 92, 1.16, 4, p),
    painterlyWisteriaRaceme(244, 74, 1.26, -4, p),
    painterlyWisteriaRaceme(320, 42, 1.24, 5, p),
    painterlyWisteriaRaceme(370, 62, 1.16, -6, p),
    painterlyWisteriaRaceme(488, 52, 1.08, 4, p),
    painterlyWisteriaRaceme(534, 66, 1.04, -5, p),
    painterlyWisteriaRaceme(674, 102, 1.28, -6, p),
    painterlyWisteriaRaceme(728, 134, 1.24, 5, p),
    painterlyWisteriaRaceme(778, 70, 1.32, -4, p),
    painterlyWisteriaRaceme(836, 98, 1.22, 6, p),
  ];

  return `${sprays.join('')}${racemes.join('')}`;
}

const secretGardenWallWisteria: SvgAssetDef = {
  id: 'secret-garden-wall-wisteria',
  name: 'Wisteria twilight wall',
  ariaLabel:
    'Enchanted twilight stone garden wall with a gnarled climbing wisteria trunk, sunlit right garden bower, compound foliage sprays, and cascading lavender wisteria',
  viewBox: '0 0 912 592',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-twilight', [[0, '#2E2848'], [0.42, '#493F68'], [0.76, '#625680'], [1, '#786D8C']], 0, 0, 0.85, 1)}
    ${radGrad('{{id}}-sun-garden', [[0, '#FFFAD0', 0.94], [0.4, '#E8F29C', 0.72], [0.76, '#A6C862', 0.32], [1, '#7CA048', 0]], 0.5, 0.45, 0.54)}
    ${radGrad('{{id}}-left-nook', [[0, '#D4B8F0', 0.24], [1, '#D4B8F0', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-wist-hi', [[0, '#FAF2FF'], [0.52, '#D8B8F6'], [1, '#A47BD2']], 0.38, 0.3, 0.7)}
    ${radGrad('{{id}}-wist-mid', [[0, '#EFE0FF'], [0.52, '#C298EA'], [1, '#8A5FBA']], 0.4, 0.32, 0.7)}
    ${radGrad('{{id}}-wist-deep', [[0, '#DFC4FA'], [0.54, '#AA7CD8'], [1, '#7248A0']], 0.42, 0.34, 0.72)}
    ${linGrad('{{id}}-bark', [[0, '#A87D56'], [0.42, '#7D5738'], [0.85, '#583A22'], [1, '#3E2716']], 0, 0, 1, 0)}
    ${paperToothPattern('{{id}}-tooth', '#F6EEFF', '#28203E', 727, 0.2, 0.18)}
  </defs>
  <g id="{{id}}-wisteria-wall">
    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-twilight)"/>

    <!-- Subtle weathered twilight garden stone blocks -->
    <g stroke="#261F3B" stroke-width="1.35" opacity="0.28">
      <line x1="0" y1="138" x2="912" y2="138"/><line x1="0" y1="212" x2="912" y2="212"/>
      <line x1="0" y1="286" x2="912" y2="286"/><line x1="0" y1="360" x2="912" y2="360"/>
      <line x1="0" y1="434" x2="912" y2="434"/><line x1="0" y1="508" x2="912" y2="508"/>
      <line x1="168" y1="138" x2="168" y2="212"/><line x1="284" y1="212" x2="284" y2="286"/>
      <line x1="142" y1="286" x2="142" y2="360"/><line x1="256" y1="360" x2="256" y2="434"/>
      <line x1="762" y1="212" x2="762" y2="286"/><line x1="818" y1="360" x2="818" y2="434"/>
    </g>

    <!-- Warm golden sunlit garden glimpse filtering through upper-right wisteria bower -->
    <ellipse cx="836" cy="222" rx="154" ry="214" fill="url(#{{id}}-sun-garden)"/>
    <circle cx="854" cy="152" r="82" fill="#FFFCE2" opacity="0.52"/>
    <circle cx="204" cy="336" r="142" fill="url(#{{id}}-left-nook)"/>

    <!-- Gnarled twisting woody wisteria vine trunk climbing up left wall & overarching top -->
    <g id="{{id}}-wisteria-trunk" stroke="${GARDEN_INK}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 96 544 C 74 446 66 362 94 294 C 122 226 178 178 242 138 C 288 110 342 88 408 76 C 324 72 246 88 182 128 C 126 164 78 220 56 296 C 36 368 48 456 68 544 Z"
            fill="url(#{{id}}-bark)" stroke-width="2.2"/>
      <path d="M 92 332 C 138 274 202 238 286 210 C 314 200 338 190 356 176"
            fill="none" stroke="${GARDEN_INK}" stroke-width="15"/>
      <path d="M 92 332 C 138 274 202 238 286 210 C 314 200 338 190 356 176"
            fill="none" stroke="url(#{{id}}-bark)" stroke-width="10.5"/>
      <path d="M 68 394 C 34 338 26 266 56 202 C 74 162 106 132 146 112"
            fill="none" stroke="${GARDEN_INK}" stroke-width="12"/>
      <path d="M 68 394 C 34 338 26 266 56 202 C 74 162 106 132 146 112"
            fill="none" stroke="url(#{{id}}-bark)" stroke-width="8"/>
      <path d="M 80 518 C 66 436 66 356 96 292 C 128 224 188 176 264 132"
            fill="none" stroke="#CFA67C" stroke-width="2.2" opacity="0.58"/>
      <path d="M 106 318 C 154 268 214 236 294 208"
            fill="none" stroke="#CFA67C" stroke-width="1.8" opacity="0.54"/>
    </g>

    <!-- Lush compound leaf sprays & abundant cascading wisteria racemes -->
    <g id="{{id}}-wisteria-canopy">
      ${buildWisteriaWallCanopy('{{id}}')}
    </g>

    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-tooth)" opacity="0.72" pointer-events="none"/>
  </g>`,
};

/* ============================================================================
 * 3. Fitted Natural Ground Surfaces & Stepping-Stone Paths (NO grass poking through stone!)
 * ============================================================================ */

const PATH_STONES: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [502, 36, 48, 10, -2],
  [554, 68, 68, 15, 2],
  [496, 108, 84, 19, -2.5],
  [422, 152, 88, 21, 1.5],
];

function steppingStone(cx: number, cy: number, rx: number, ry: number, rot: number, p: string): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)})" stroke-linejoin="round">
    <ellipse cx="0" cy="6" rx="${round2(rx * 1.02)}" ry="${round2(ry * 1.04)}" fill="#324B1B" opacity="0.34"/>
    <path d="M ${round2(-rx)} 0 C ${round2(-rx)} ${round2(ry * 0.92)} ${round2(-rx * 0.4)} ${round2(ry * 1.25)} 0 ${round2(ry * 1.22)} C ${round2(rx * 0.45)} ${round2(ry * 1.24)} ${round2(rx)} ${round2(ry * 0.88)} ${round2(rx)} 0 L ${round2(rx)} -5 L ${round2(-rx)} -5 Z"
          fill="#A08B69" stroke="${STONE_INK}" stroke-width="1.8"/>
    <ellipse cx="0" cy="-4" rx="${round2(rx)}" ry="${round2(ry)}" fill="url(#${p}-flagstone)" stroke="${STONE_INK}" stroke-width="2.0"/>
    <ellipse cx="${round2(-rx * 0.14)}" cy="${round2(-ry * 0.34)}" rx="${round2(rx * 0.62)}" ry="${round2(ry * 0.42)}" fill="#FFF8E2" opacity="0.34"/>
    <path d="M ${round2(-rx * 0.56)} ${round2(-ry * 0.12)} Q ${round2(-rx * 0.1)} ${round2(ry * 0.2)} ${round2(rx * 0.42)} ${round2(-ry * 0.08)}"
          fill="none" stroke="#9C8767" stroke-width="1.15" opacity="0.46"/>
  </g>`;
}

function grassBlades(seed: number): string {
  const rng = seededRng(seed);
  const strokes: string[] = [];
  for (let i = 0; i < 82; i += 1) {
    const x = 18 + rng() * 876;
    const y = 32 + rng() * 140;
    // Strictly avoid placing grass blades inside any stepping stone ellipse!
    const onStone = PATH_STONES.some(([sx, sy, rx, ry]) => {
      const dx = (x - sx) / (rx + 12);
      const dy = (y - sy) / (ry + 12);
      return dx * dx + dy * dy < 1;
    });
    if (onStone) continue;
    const h = 8 + rng() * 14;
    const lean = (rng() - 0.5) * 10;
    const col = i % 3 === 0 ? '#3E6020' : i % 3 === 1 ? '#6A9436' : '#A4C754';
    strokes.push(
      `<path d="M ${round2(x)} ${round2(y)} Q ${round2(x + lean * 0.5)} ${round2(y - h * 0.6)} ${round2(x + lean)} ${round2(y - h)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round" opacity="0.82"/>`,
    );
  }
  return strokes.join('');
}

const secretGardenPathMoss: SvgAssetDef = {
  id: 'secret-garden-path-moss',
  name: 'Mossy stepping stones',
  ariaLabel:
    'Velvety sunlit emerald-moss garden floor with chiseled sandstone stepping stones, woodland grass tufts, and clover blossoms',
  viewBox: '0 0 912 184',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-moss-ground', [[0, '#466824'], [0.28, '#6B9236'], [0.68, '#8FB248'], [1, '#688B32']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sun-pool', [[0, '#D4E478', 0.52], [0.58, '#A9C656', 0.24], [1, '#84A840', 0]], 0.52, 0.58, 0.42)}
    ${linGrad('{{id}}-flagstone', [[0, '#F5ECD4'], [0.46, '#E2D2B2'], [0.86, '#C4AE88'], [1, '#AD9670']], 0.2, 0, 0.8, 1)}
    ${paperToothPattern('{{id}}-tooth', '#F4F6C6', '#334E1A', 739, 0.22, 0.2)}
  </defs>
  <g id="{{id}}-moss-path">
    <rect x="0" y="0" width="912" height="184" fill="url(#{{id}}-moss-ground)"/>
    <ellipse cx="486" cy="108" rx="340" ry="72" fill="url(#{{id}}-sun-pool)"/>
    <ellipse cx="148" cy="128" rx="164" ry="44" fill="#3B5C1E" opacity="0.34"/>
    <ellipse cx="776" cy="128" rx="164" ry="44" fill="#3B5C1E" opacity="0.34"/>
    <rect x="0" y="0" width="912" height="184" fill="url(#{{id}}-tooth)" opacity="0.72"/>

    <g id="{{id}}-grass">${grassBlades(743)}</g>

    <g id="{{id}}-stepping-stones">
      ${PATH_STONES.map(([cx, cy, rx, ry, rot]) => steppingStone(cx, cy, rx, ry, rot, '{{id}}')).join('')}
    </g>

    <g id="{{id}}-ground-flowers">
      ${periwinkleBloom(56, 128, 7.5, 'lilac', 12)}
      ${periwinkleBloom(84, 146, 8.0, 'blue', -18)}
      ${periwinkleBloom(116, 134, 7.0, 'lilac', 26)}
      ${jasmineBlossom(138, 156, 6.8)}
      ${periwinkleBloom(288, 142, 7.5, 'blue', 14)}
      ${periwinkleBloom(314, 124, 7.2, 'lilac', -12)}
      ${periwinkleBloom(648, 146, 7.0, 'lilac', 16)}
      ${jasmineBlossom(698, 154, 6.8)}
      ${periwinkleBloom(742, 144, 7.5, 'blue', -14)}
      ${jasmineBlossom(814, 136, 6.8)}
      ${periwinkleBloom(852, 148, 7.2, 'lilac', 20)}
    </g>
  </g>`,
};

const secretGardenPathBlossom: SvgAssetDef = {
  id: 'secret-garden-path-blossom',
  name: 'Periwinkle mossy path',
  ariaLabel:
    'Sunlit mossy garden floor edged with periwinkle blossoms, clover tufts, and chiseled sandstone stepping stones',
  viewBox: '0 0 912 184',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-moss-ground', [[0, '#4E702E'], [0.3, '#769B42'], [0.72, '#9BB854'], [1, '#709038']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sun-pool', [[0, '#E8EE92', 0.56], [0.56, '#B8CE66', 0.25], [1, '#8DAE4A', 0]], 0.56, 0.58, 0.44)}
    ${linGrad('{{id}}-flagstone', [[0, '#F7EFE0'], [0.46, '#E6D6B8'], [0.86, '#C8B28E'], [1, '#B19A76']], 0.2, 0, 0.8, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FBF8D2', '#385220', 751, 0.22, 0.2)}
  </defs>
  <g id="{{id}}-blossom-path">
    <rect x="0" y="0" width="912" height="184" fill="url(#{{id}}-moss-ground)"/>
    <ellipse cx="510" cy="108" rx="356" ry="74" fill="url(#{{id}}-sun-pool)"/>
    <ellipse cx="186" cy="130" rx="180" ry="44" fill="#3B5A24" opacity="0.32"/>
    <ellipse cx="786" cy="134" rx="156" ry="42" fill="#466828" opacity="0.28"/>
    <rect x="0" y="0" width="912" height="184" fill="url(#{{id}}-tooth)" opacity="0.72"/>

    <g id="{{id}}-grass">${grassBlades(757)}</g>

    <g id="{{id}}-stepping-stones">
      ${PATH_STONES.map(([cx, cy, rx, ry, rot]) => steppingStone(cx, cy, rx, ry, rot, '{{id}}')).join('')}
    </g>

    <g id="{{id}}-periwinkle-drifts">
      ${periwinkleBloom(36, 118, 9.0, 'blue', 10)}
      ${periwinkleBloom(62, 136, 8.5, 'lilac', -18)}
      ${periwinkleBloom(92, 126, 9.2, 'blue', 22)}
      ${periwinkleBloom(118, 148, 8.0, 'lilac', -8)}
      ${periwinkleBloom(152, 144, 7.8, 'blue', 14)}
      ${periwinkleBloom(308, 146, 8.0, 'lilac', 18)}
      ${periwinkleBloom(622, 148, 7.8, 'lilac', 14)}
      ${periwinkleBloom(768, 146, 8.2, 'blue', -16)}
      ${periwinkleBloom(804, 136, 8.6, 'lilac', 24)}
      ${periwinkleBloom(838, 148, 8.4, 'blue', -10)}
      ${periwinkleBloom(872, 134, 8.0, 'lilac', 16)}
      ${jasmineBlossom(74, 154, 6.8)}
      ${jasmineBlossom(654, 138, 6.8)}
      ${jasmineBlossom(820, 156, 6.6)}
    </g>
    <g fill="#CBB898" stroke="${STONE_INK}" stroke-width="1.2">
      <ellipse cx="596" cy="154" rx="16" ry="6.5"/>
      <ellipse cx="622" cy="160" rx="9" ry="4"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 4. Midground & Foreground Garden Plants (Ruffled Foxgloves, Lush Ferns, Delft Ginger-Jar Pots!)
 * ============================================================================ */

/**
 * True botanical drooping ruffled foxglove trumpet bell hanging gracefully from its calyx on the spire stem.
 */
function foxgloveBell(cx: number, cy: number, scale: number, dir: -1 | 1, rot: number, p: string): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(dir * scale)} ${round2(scale)})" stroke-linejoin="round" stroke-linecap="round">
    <!-- Small green calyx stem attaching cleanly to central spire -->
    <path d="M -8 -18 Q -2 -14 2 -10" fill="none" stroke="#4D7426" stroke-width="2.4"/>
    <path d="M -3 -16 L 5 -12 L -1 -7 Z" fill="#6F9A3A" stroke="${LEAF_INK}" stroke-width="1.0"/>
    <!-- Curved drooping tubular bell silhouette with 3-lobed ruffled lower skirt -->
    <path d="M 0 -13 C 10 -12 20 -2 24 14 C 28 22 25 28 19 28 C 14 28 13 33 6 32 C 0 31 -4 26 -8 24 C -13 21 -12 13 -7 4 C -4 -4 -4 -11 0 -13 Z"
          fill="url(#${p}-foxglove)" stroke="#7A314E" stroke-width="1.5"/>
    <!-- Soft sunlit highlight crest along upper tube -->
    <path d="M 2 -8 C 10 -5 16 4 19 16" fill="none" stroke="#FFE9F2" stroke-width="2.4" opacity="0.68"/>
    <!-- Lower ruffled bell rim & soft cream-speckled throat opening -->
    <path d="M -6 22 C -1 27 8 30 18 26 C 14 21 4 19 -6 22 Z" fill="#A63D62" opacity="0.82"/>
    <path d="M -4 22 C 1 25 8 26 14 24" fill="none" stroke="#FCE2EC" stroke-width="1.3" opacity="0.72"/>
    <g fill="#731F3E">
      <circle cx="1" cy="24" r="1.2"/><circle cx="6" cy="25.5" r="1.3"/><circle cx="11" cy="24.5" r="1.2"/>
    </g>
  </g>`;
}

const secretGardenFoliageFoxgloves: SvgAssetDef = {
  id: 'secret-garden-foliage-foxgloves',
  name: 'Ferns and pink foxgloves',
  ariaLabel:
    'Lush sweeping woodland fern fronds with blush wild cosmos on the left and tall shingled pink foxglove spires on the right',
  viewBox: '0 0 912 544',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-foxglove', [[0, '#FFDCE8'], [0.36, '#F4A2BF'], [0.78, '#D66D92'], [1, '#A44468']], 0.25, 0, 0.8, 1)}
    ${linGrad('{{id}}-fox-leaf', [[0, '#AED55E'], [0.55, '#6F9938'], [1, '#446822']], 0.2, 0, 0.8, 1)}
  </defs>
  <g id="{{id}}-garden-borders">
    <!-- LEFT MIDGROUND: Woodland cosmos flowers + tall sweeping lush woodland fern fan -->
    <g id="{{id}}-left-woodland">
      <g fill="none" stroke="#456A26" stroke-width="3.0" stroke-linecap="round">
        <path d="M 152 362 C 154 274 162 204 176 138"/>
        <path d="M 166 362 C 176 286 196 230 218 182"/>
        <path d="M 134 364 C 122 294 114 240 104 192"/>
        <path d="M 142 364 C 138 300 144 252 152 212"/>
      </g>
      ${jasmineBlossom(176, 134, 16, '#FFF7F6', '#F2D6E4', '#F4C44A', 12)}
      ${jasmineBlossom(144, 178, 18, '#FFF5F8', '#EBD0E6', '#F4C44A', -18)}
      ${jasmineBlossom(218, 180, 15, '#FFF8F4', '#F0D8E4', '#F4C44A', 26)}
      ${periwinkleBloom(106, 206, 14, 'lilac', -12)}
      ${periwinkleBloom(182, 224, 15, 'pink', 16)}
      ${periwinkleBloom(130, 248, 14, 'lilac', 8)}
      ${periwinkleBloom(164, 250, 13, 'lilac', -24)}

      <!-- Lush 9-frond arching pinnate woodland fern fan sweeping dramatically behind left water feature -->
      <g id="{{id}}-ferns">
        ${fernFrond(164, 450, 24, 242, 80, 276, 13, 38, '#466F24', '#79A73F')}
        ${fernFrond(166, 452, 12, 326, 74, 330, 12, 36, '#527E2A', '#8CB94A')}
        ${fernFrond(170, 448, 124, 214, 130, 304, 12, 34, '#56832E', '#97C350')}
        ${fernFrond(176, 448, 260, 228, 194, 286, 13, 40, '#629034', '#A8D258')}
        ${fernFrond(180, 452, 340, 286, 244, 314, 13, 40, '#6F9C3B', '#B8DC64')}
        ${fernFrond(178, 458, 354, 366, 262, 366, 12, 36, '#5E8B32', '#A1CC54')}
        ${fernFrond(174, 464, 342, 434, 254, 412, 10, 30, '#547F2B', '#92BE4C')}
        ${fernFrond(158, 464, 18, 424, 82, 392, 10, 32, '#4A7326', '#83B044')}
        ${fernFrond(156, 470, 24, 486, 86, 452, 9, 26, '#3F6520', '#739F3A')}
      </g>

      <!-- Dainty low white daisy cluster nestled beside left doorstep -->
      <g id="{{id}}-door-daisies">
        <path d="M 382 468 C 374 422 368 386 364 358 M 396 468 C 398 424 406 392 414 366 M 412 468 C 424 434 438 408 450 388"
              fill="none" stroke="#4D7428" stroke-width="2.6" stroke-linecap="round"/>
        ${wisteriaLeaflet(368, 444, -44, 1.05, '#78A540')}
        ${wisteriaLeaflet(408, 448, 32, 1.05, '#8EB94E')}
        ${wisteriaLeaflet(432, 436, 52, 0.95, '#689336')}
        ${jasmineBlossom(364, 356, 11)}
        ${jasmineBlossom(388, 352, 11.5)}
        ${jasmineBlossom(414, 362, 11)}
        ${jasmineBlossom(398, 396, 10.5)}
        ${jasmineBlossom(428, 398, 10)}
        ${jasmineBlossom(452, 386, 9.5)}
      </g>
    </g>

    <!-- RIGHT FOREGROUND/MIDGROUND: Woodland daisies + TWO lush shingled blush-pink Foxglove spires -->
    <g id="{{id}}-right-foxgloves">
      <g id="{{id}}-right-daisies">
        ${wisteriaLeaflet(682, 438, -38, 1.05, '#6E9A3A')}
        ${wisteriaLeaflet(724, 446, 26, 1.05, '#86B248')}
        ${jasmineBlossom(704, 376, 10.5, '#F8F4FF', '#DFD4F2', '#F4C446', 12)}
        ${jasmineBlossom(732, 392, 11.0, '#FFFDF8', '#E5DAF4', '#F4C446', -14)}
        ${jasmineBlossom(680, 410, 10.5, '#F2ECFF', '#D4C6EE', '#F4C446', 22)}
        ${jasmineBlossom(712, 422, 10.8, '#FFFDF8', '#E5DAF4', '#F4C446', 4)}
        ${jasmineBlossom(746, 426, 10.2, '#F2ECFF', '#D4C6EE', '#F4C446', -18)}
      </g>

      <!-- Broad velvety basal foxglove leaves -->
      <g stroke="${LEAF_INK}" stroke-width="2.0" stroke-linejoin="round">
        <path d="M 818 518 C 776 472 746 432 728 386 C 766 408 802 446 824 504 Z" fill="url(#{{id}}-fox-leaf)"/>
        <path d="M 836 518 C 864 470 886 430 902 394 C 896 446 876 488 844 522 Z" fill="#5D8730"/>
        <path d="M 822 522 C 790 486 742 470 714 480 C 742 508 784 526 828 526 Z" fill="#7CA840"/>
        <path d="M 828 524 C 858 492 886 476 906 480 C 892 508 866 524 834 528 Z" fill="#6F9A3A"/>
        <path d="M 824 514 C 814 456 816 406 832 368 C 846 406 846 456 834 514 Z" fill="#8BB74A"/>
      </g>
      <g fill="none" stroke="#DCEB94" stroke-width="1.35" opacity="0.65">
        <path d="M 818 510 C 788 468 762 432 742 402"/>
        <path d="M 830 510 C 856 470 878 438 892 412"/>
        <path d="M 828 506 C 826 456 828 416 832 384"/>
      </g>

      <!-- Sturdy foxglove flower stalks -->
      <path d="M 816 502 C 804 390 792 276 774 166" fill="none" stroke="#456B24" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M 836 506 C 846 382 862 246 882 104" fill="none" stroke="#456B24" stroke-width="5.6" stroke-linecap="round"/>

      <!-- Tightly tapering buds at spire tips -->
      <g fill="#E688AA" stroke="#7A314E" stroke-width="1.25">
        <ellipse cx="772" cy="144" rx="5" ry="9" transform="rotate(-12 772 144)"/>
        <ellipse cx="777" cy="160" rx="6.5" ry="10.5" transform="rotate(-8 777 160)"/>
        <ellipse cx="884" cy="76" rx="5" ry="9" transform="rotate(14 884 76)"/>
        <ellipse cx="878" cy="94" rx="7" ry="11" transform="rotate(10 878 94)"/>
      </g>

      <!-- Tightly shingled overlapping drooping foxglove bells on LEFT spire (bottom-to-top for natural overlap!) -->
      ${foxgloveBell(796, 386, 1.12, -1, 14, '{{id}}')}
      ${foxgloveBell(788, 356, 1.08, 1, -14, '{{id}}')}
      ${foxgloveBell(792, 326, 1.04, -1, 16, '{{id}}')}
      ${foxgloveBell(782, 298, 1.0, 1, -14, '{{id}}')}
      ${foxgloveBell(786, 268, 0.94, -1, 16, '{{id}}')}
      ${foxgloveBell(778, 240, 0.88, 1, -12, '{{id}}')}
      ${foxgloveBell(782, 212, 0.8, -1, 14, '{{id}}')}
      ${foxgloveBell(775, 186, 0.72, 1, -10, '{{id}}')}

      <!-- Tightly shingled overlapping drooping foxglove bells on TALL RIGHT spire -->
      ${foxgloveBell(862, 360, 1.16, -1, 14, '{{id}}')}
      ${foxgloveBell(864, 326, 1.12, 1, -14, '{{id}}')}
      ${foxgloveBell(862, 294, 1.08, -1, 16, '{{id}}')}
      ${foxgloveBell(866, 260, 1.02, 1, -14, '{{id}}')}
      ${foxgloveBell(864, 228, 0.96, -1, 16, '{{id}}')}
      ${foxgloveBell(870, 196, 0.9, 1, -14, '{{id}}')}
      ${foxgloveBell(868, 164, 0.82, -1, 14, '{{id}}')}
      ${foxgloveBell(874, 134, 0.74, 1, -12, '{{id}}')}
      ${foxgloveBell(874, 110, 0.64, -1, 10, '{{id}}')}
    </g>
  </g>`,
};

const secretGardenFoliageHydrangea: SvgAssetDef = {
  id: 'secret-garden-foliage-hydrangea',
  name: 'Blue hydrangea ceramic pots',
  ariaLabel:
    'Woodland periwinkle undergrowth on the left and a pair of rounded blue-and-white Delft porcelain planters brimming with blue hydrangeas and white daisies on the right',
  viewBox: '0 0 912 544',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-ceramic', [[0, '#C4B9A6'], [0.3, '#FCF8EE'], [0.7, '#EAE1CE'], [1, '#B2A690']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-hydra-base', [[0, '#D2E0FF'], [0.55, '#8DA6E2'], [1, '#5D74B2']], 0.42, 0.34, 0.68)}
    ${paperToothPattern('{{id}}-pot-tooth', '#FFFDF4', '#5A4E3C', 769, 0.2, 0.16)}
    <clipPath id="{{id}}-tall-pot-clip">
      <path d="M 16 46 C -4 88 2 146 24 186 C 46 198 90 198 112 186 C 134 146 140 88 120 46 Z"/>
    </clipPath>
    <clipPath id="{{id}}-small-pot-clip">
      <path d="M 16 48 C -2 78 2 114 20 130 C 34 138 58 138 72 130 C 90 114 94 78 76 48 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-hydrangea-corner">
    <!-- LEFT UNDERGROWTH behind water feature -->
    <g id="{{id}}-left-undergrowth">
      ${wisteriaLeafSpray(44, 392, -18, 1.05, 'dark')}
      ${wisteriaLeafSpray(134, 368, 22, 1.0, 'mid')}
      ${wisteriaLeafSpray(376, 398, -14, 1.0, 'mid')}
      ${periwinkleBloom(46, 294, 13.5, 'lilac', -12)}
      ${periwinkleBloom(74, 322, 13.5, 'pink', 18)}
      ${periwinkleBloom(36, 360, 12.5, 'lilac', 8)}
      ${periwinkleBloom(106, 304, 12, 'pink', -20)}
      ${periwinkleBloom(392, 344, 12.5, 'pink', 10)}
      ${periwinkleBloom(426, 336, 12, 'lilac', -14)}
      ${periwinkleBloom(414, 378, 12, 'pink', 22)}
      ${periwinkleBloom(452, 372, 11, 'lilac', -8)}
      ${periwinkleBloom(446, 408, 10.5, 'pink', 14)}
      ${periwinkleBloom(472, 412, 10, 'lilac', -18)}
    </g>

    <!-- RIGHT TALL ROUNDED DELFT GINGER-JAR HYDRANGEA PLANTER -->
    <g id="{{id}}-tall-hydrangea-pot" transform="translate(754 270)">
      ${contactShadowEllipse(68, 198, 72, 15, 0.3, '#2E4618')}

      <!-- Rich serrated dark-green hydrangea foliage halo -->
      <g stroke="${LEAF_INK}" stroke-width="1.9" stroke-linejoin="round">
        <path d="M 24 38 C -18 28 -52 6 -66 -12 C -34 -24 6 -12 34 22 Z" fill="#6F9A3A"/>
        <path d="M 32 54 C -16 58 -48 48 -68 38 C -40 20 -4 20 34 40 Z" fill="#8BB74B"/>
        <path d="M 102 42 C 132 24 152 0 156 -22 C 128 -26 102 -8 86 24 Z" fill="#628C32"/>
        <path d="M 106 54 C 134 50 154 38 160 22 C 136 12 110 20 92 42 Z" fill="#7EA942"/>
        <path d="M 68 36 C 54 6 62 -28 74 -48 C 88 -26 94 6 82 36 Z" fill="#5B842D"/>
      </g>
      <g fill="none" stroke="#D2E888" stroke-width="1.25" opacity="0.68">
        <path d="M 22 30 C -12 16 -38 2 -54 -8"/>
        <path d="M 28 46 C -10 42 -36 40 -54 36"/>
        <path d="M 100 34 C 122 18 138 0 146 -14"/>
      </g>

      <!-- Three lush multi-floret blue-periwinkle hydrangea globes -->
      ${hydrangeaGlobe(86, -74, 42, 773, '{{id}}')}
      ${hydrangeaGlobe(20, -26, 46, 787, '{{id}}')}
      ${hydrangeaGlobe(92, -14, 48, 797, '{{id}}')}

      <!-- Classic rounded-shoulder Delft porcelain planter (matching ref-grid-b.png!) -->
      <path d="M 16 46 C -4 88 2 146 24 186 C 46 198 90 198 112 186 C 134 146 140 88 120 46 Z"
            fill="url(#{{id}}-ceramic)" stroke="${STONE_INK}" stroke-width="2.3" stroke-linejoin="round"/>
      <!-- Flowing hand-painted cobalt floral brushwork clipped strictly inside pot -->
      <g clip-path="url(#{{id}}-tall-pot-clip)">
        <g fill="#5476B4" stroke="#3F5D96" stroke-width="0.85" opacity="0.82">
          <!-- Graceful curving cobalt vine scrolls -->
          <path d="M 20 170 C 42 142 54 106 68 78 C 82 108 98 140 120 164" fill="none" stroke="#4D6CA6" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M 14 114 C 36 122 52 138 66 164 M 122 114 C 102 122 86 138 72 164" fill="none" stroke="#4D6CA6" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Painted cobalt 5-petal peony blossoms & leaves -->
          <g transform="translate(68 106)">
            <ellipse cx="0" cy="-12" rx="6.5" ry="10"/><ellipse cx="11" cy="-3" rx="10" ry="6.5" transform="rotate(14 11 -3)"/>
            <ellipse cx="-11" cy="-3" rx="10" ry="6.5" transform="rotate(-14 -11 -3)"/>
            <ellipse cx="7" cy="10" rx="6.5" ry="9" transform="rotate(-24 7 10)"/>
            <ellipse cx="-7" cy="10" rx="6.5" ry="9" transform="rotate(24 -7 10)"/>
            <circle cx="0" cy="0" r="4.2" fill="#F2ECE0"/>
          </g>
          <g transform="translate(26 144) scale(0.75)">
            <ellipse cx="0" cy="-10" rx="6" ry="9"/><ellipse cx="9" cy="0" rx="9" ry="6"/><ellipse cx="-9" cy="0" rx="9" ry="6"/>
            <ellipse cx="0" cy="10" rx="6" ry="9"/><circle cx="0" cy="0" r="3.5" fill="#F2ECE0"/>
          </g>
          <g transform="translate(108 144) scale(0.75)">
            <ellipse cx="0" cy="-10" rx="6" ry="9"/><ellipse cx="9" cy="0" rx="9" ry="6"/><ellipse cx="-9" cy="0" rx="9" ry="6"/>
            <ellipse cx="0" cy="10" rx="6" ry="9"/><circle cx="0" cy="0" r="3.5" fill="#F2ECE0"/>
          </g>
          <ellipse cx="44" cy="86" rx="10" ry="4.5" transform="rotate(-36 44 86)"/>
          <ellipse cx="92" cy="86" rx="10" ry="4.5" transform="rotate(36 92 86)"/>
          <ellipse cx="46" cy="160" rx="10" ry="4.5" transform="rotate(-26 46 160)"/>
          <ellipse cx="90" cy="160" rx="10" ry="4.5" transform="rotate(26 90 160)"/>
        </g>
        <path d="M 16 46 C -4 88 2 146 24 186 C 46 198 90 198 112 186 C 134 146 140 88 120 46 Z"
              fill="url(#{{id}}-pot-tooth)" opacity="0.72" stroke="none"/>
      </g>
      <path d="M 16 46 C -4 88 2 146 24 186 C 46 198 90 198 112 186 C 134 146 140 88 120 46 Z"
            fill="none" stroke="${STONE_INK}" stroke-width="2.3"/>
      <!-- Moulded rolled rim collar & ceramic base trim -->
      <ellipse cx="68" cy="46" rx="56" ry="11.5" fill="url(#{{id}}-ceramic)" stroke="${STONE_INK}" stroke-width="2.2"/>
      <ellipse cx="68" cy="45" rx="44" ry="6.5" fill="#5A4532" opacity="0.72"/>
      <path d="M 24 182 C 44 194 92 194 112 182" fill="none" stroke="#5474AE" stroke-width="2.4" opacity="0.72"/>
    </g>

    <!-- SMALLER ROUNDED BLUE-AND-WHITE WHITE DAISY POT positioned cleanly right of the accent slot -->
    <g id="{{id}}-daisy-pot" transform="translate(690 366)">
      ${contactShadowEllipse(46, 134, 48, 10, 0.28, '#2E4618')}

      <g stroke="${LEAF_INK}" stroke-width="1.65" stroke-linejoin="round">
        <ellipse cx="14" cy="28" rx="26" ry="10" transform="rotate(-28 14 28)" fill="#6C9838"/>
        <ellipse cx="78" cy="28" rx="26" ry="10" transform="rotate(28 78 28)" fill="#7CA742"/>
        <ellipse cx="46" cy="12" rx="28" ry="12" fill="#59832C"/>
        <ellipse cx="24" cy="40" rx="22" ry="8.5" transform="rotate(-12 24 40)" fill="#89B44B"/>
        <ellipse cx="68" cy="40" rx="22" ry="8.5" transform="rotate(12 68 40)" fill="#89B44B"/>
      </g>

      ${jasmineBlossom(22, 14, 12.5, '#FFFDF6', '#EAE4DA', '#F6C23E', -16)}
      ${jasmineBlossom(46, 0, 13.5, '#FFFDF6', '#EAE4DA', '#F6C23E', 10)}
      ${jasmineBlossom(72, 12, 12.5, '#FFFDF6', '#EAE4DA', '#F6C23E', 24)}
      ${jasmineBlossom(10, 34, 11.5, '#FFFDF6', '#EAE4DA', '#F6C23E', 8)}
      ${jasmineBlossom(38, 26, 13, '#FFFDF6', '#EAE4DA', '#F6C23E', -10)}
      ${jasmineBlossom(62, 28, 12, '#FFFDF6', '#EAE4DA', '#F6C23E', 18)}
      ${jasmineBlossom(84, 34, 11, '#FFFDF6', '#EAE4DA', '#F6C23E', -22)}
      ${jasmineBlossom(48, 42, 11, '#FFFDF6', '#EAE4DA', '#F6C23E', 6)}

      <path d="M 16 48 C -2 78 2 114 20 130 C 34 138 58 138 72 130 C 90 114 94 78 76 48 Z"
            fill="url(#{{id}}-ceramic)" stroke="${STONE_INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <g clip-path="url(#{{id}}-small-pot-clip)">
        <g fill="#5476B4" opacity="0.82">
          <path d="M 16 114 C 32 96 42 78 46 66 C 50 78 60 96 76 114" fill="none" stroke="#4D6CA6" stroke-width="2.2"/>
          <g transform="translate(46 92) scale(0.82)">
            <ellipse cx="0" cy="-10" rx="6" ry="9"/><ellipse cx="10" cy="-2" rx="9" ry="6"/><ellipse cx="-10" cy="-2" rx="9" ry="6"/>
            <ellipse cx="6" cy="9" rx="6" ry="8.5" transform="rotate(-20 6 9)"/><ellipse cx="-6" cy="9" rx="6" ry="8.5" transform="rotate(20 -6 9)"/>
            <circle cx="0" cy="0" r="3.6" fill="#F2ECE0"/>
          </g>
          <ellipse cx="22" cy="86" rx="8.5" ry="4" transform="rotate(-32 22 86)"/>
          <ellipse cx="70" cy="86" rx="8.5" ry="4" transform="rotate(32 70 86)"/>
        </g>
        <path d="M 16 48 C -2 78 2 114 20 130 C 34 138 58 138 72 130 C 90 114 94 78 76 48 Z"
              fill="url(#{{id}}-pot-tooth)" opacity="0.7" stroke="none"/>
      </g>
      <path d="M 16 48 C -2 78 2 114 20 130 C 34 138 58 138 72 130 C 90 114 94 78 76 48 Z"
            fill="none" stroke="${STONE_INK}" stroke-width="2.2"/>
      <ellipse cx="46" cy="48" rx="34" ry="7.8" fill="url(#{{id}}-ceramic)" stroke="${STONE_INK}" stroke-width="2"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 5. Ambient Magical Lights (Anchored strictly around canopy/frame — NEVER blocking door!)
 * ============================================================================ */

const secretGardenGlowFireflies: SvgAssetDef = {
  id: 'secret-garden-glow-fireflies',
  name: 'Golden glowworms',
  ariaLabel:
    'Five glowing warm golden fairy light orbs suspended from delicate ivy tendrils around the upper garden arch',
  viewBox: '0 0 912 460',
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-orb-halo', [[0, '#FFFEE8', 0.96], [0.24, '#FFE976', 0.72], [0.58, '#F6C23E', 0.24], [1, '#F6C23E', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-orb-core', [[0, '#FFFFFF'], [0.45, '#FFF8BA'], [0.85, '#F8CB48'], [1, '#CF8C1C']], 0.42, 0.36, 0.66)}
  </defs>
  <g id="{{id}}-glowworms" stroke-linecap="round">
    ${[
      [136, 226, 48, 'M 136 184 Q 142 204 136 212'],
      [242, 218, 54, 'M 248 168 Q 238 192 242 204'],
      [528, 102, 52, 'M 520 56 Q 532 76 528 88'],
      [722, 166, 56, 'M 714 114 Q 726 138 722 152'],
      [786, 232, 50, 'M 778 182 Q 792 204 786 218'],
    ]
      .map(
        ([cx, cy, r, stem]) => `
      <g>
        <path d="${stem}" fill="none" stroke="#5A4224" stroke-width="2.1"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#{{id}}-orb-halo)"/>
        <circle cx="${cx}" cy="${cy}" r="13.5" fill="url(#{{id}}-orb-core)" stroke="#C6841A" stroke-width="1.5"/>
        <circle cx="${Number(cx) - 3}" cy="${Number(cy) - 3}" r="4.6" fill="#FFFFFF" opacity="0.92"/>
        <path d="M ${Number(cx) - 4} ${Number(cy) - 13} L ${Number(cx) + 4} ${Number(cy) - 13} L ${Number(cx) + 2} ${Number(cy) - 17} L ${Number(cx) - 2} ${Number(cy) - 17} Z"
              fill="#B97B1E" stroke="${GOLD_INK}" stroke-width="1"/>
      </g>`,
      )
      .join('')}
    <g fill="#FFF7BA" stroke="#D19426" stroke-width="0.55">
      ${[
        [98, 186, 6.2], [192, 182, 5.4], [286, 174, 5.0],
        [480, 128, 5.2], [656, 134, 6.0], [766, 194, 5.6], [834, 198, 5.0],
      ]
        .map(([cx, cy, r]) => `<path d="${sparkleGlintPath(cx!, cy!, r!)}"/>`)
        .join('')}
    </g>
    <g fill="#FFFCE0" opacity="0.9">
      <circle cx="164" cy="242" r="2.2"/><circle cx="212" cy="240" r="2.0"/>
      <circle cx="556" cy="122" r="2.1"/><circle cx="690" cy="186" r="2.2"/><circle cx="816" cy="256" r="2.0"/>
    </g>
  </g>`,
};

function goldenDragonfly(cx: number, cy: number, rotDeg: number, scale: number, p: string): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rotDeg)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="0" cy="0" r="46" fill="url(#${p}-dfly-halo)"/>
    <g fill="url(#${p}-wing-grad)" stroke="#C98D26" stroke-width="1.25">
      <path d="M -2 -8 C -16 -22 -42 -22 -48 -10 C -44 -2 -20 -1 -2 -5 Z"/>
      <path d="M -2 -1 C -16 -2 -36 4 -38 14 C -30 18 -12 10 -2 2 Z"/>
      <path d="M 2 -8 C 16 -22 42 -22 48 -10 C 44 -2 20 -1 2 -5 Z"/>
      <path d="M 2 -1 C 16 -2 36 4 38 14 C 30 18 12 10 2 2 Z"/>
    </g>
    <g fill="none" stroke="#FFFCE6" stroke-width="1.05" opacity="0.78">
      <path d="M -6 -8 L -38 -11 M -6 1 L -30 9 M 6 -8 L 38 -11 M 6 1 L 30 9"/>
    </g>
    <path d="M 0 -14 C 3.5 -10 4 4 2.2 26 C 1.2 32 -1.2 32 -2.2 26 C -4 4 -3.5 -10 0 -14 Z"
          fill="#FAD05A" stroke="${GOLD_INK}" stroke-width="1.35"/>
    <circle cx="0" cy="-14" r="4.6" fill="#FFF2A4" stroke="${GOLD_INK}" stroke-width="1.3"/>
    <circle cx="-1.8" cy="-15.2" r="1.3" fill="${GOLD_INK}"/>
    <circle cx="1.8" cy="-15.2" r="1.3" fill="${GOLD_INK}"/>
    <circle cx="0" cy="-13" r="1.6" fill="#FFFFFF" opacity="0.85"/>
  </g>`;
}

const secretGardenGlowDragonflies: SvgAssetDef = {
  id: 'secret-garden-glow-dragonflies',
  name: 'Glowing dragonflies',
  ariaLabel:
    'Two luminous golden dragonflies hovering gracefully beside the wisteria bower with sparkling golden fairy dust',
  viewBox: '0 0 912 460',
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-dfly-halo', [[0, '#FFFCE0', 0.8], [0.42, '#FFE478', 0.3], [1, '#FFE478', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-wing-grad', [[0, '#FFFEE8', 0.94], [0.55, '#FDE690', 0.8], [1, '#E8B848', 0.72]], 0, 0, 1, 1)}
  </defs>
  <g id="{{id}}-dragonflies">
    ${goldenDragonfly(156, 362, -24, 0.88, '{{id}}')}
    ${goldenDragonfly(242, 298, 28, 1.0, '{{id}}')}
    <g fill="#FFF8C8" stroke="#D19628" stroke-width="0.5">
      <path d="${sparkleGlintPath(122, 330, 5.2)}"/>
      <path d="${sparkleGlintPath(214, 342, 4.8)}"/>
      <path d="${sparkleGlintPath(286, 268, 5.8)}"/>
      <path d="${sparkleGlintPath(226, 260, 4.4)}"/>
      <path d="${sparkleGlintPath(280, 354, 4.8)}"/>
    </g>
    <g fill="#FFFCE2" opacity="0.9">
      <circle cx="144" cy="390" r="2.0"/><circle cx="192" cy="382" r="2.2"/><circle cx="234" cy="372" r="1.9"/>
      <circle cx="268" cy="336" r="2.3"/><circle cx="222" cy="316" r="1.8"/><circle cx="298" cy="318" r="2.0"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 6. Pair 1: Circular Garden Doors (`door-a` Ivy & `door-b` Wisteria)
 *    Exact shared elliptical hobbit arch: cx=260, cy=314 (room cx=540, cy=434!)
 * ============================================================================ */

function roundGardenDoorBody(variant: 'ivy' | 'wisteria', p = '{{id}}'): string {
  const isIvy = variant === 'ivy';
  const woodStops: readonly [number, string][] = isIvy
    ? [[0, '#59783B'], [0.24, '#799951'], [0.56, '#8FAE62'], [0.84, '#6B8B46'], [1, '#4C6830']]
    : [[0, '#27535B'], [0.26, '#3D757B'], [0.58, '#538E92'], [0.84, '#366970'], [1, '#214850']];
  const plankSeam = isIvy ? '#3E5727' : '#1B3D44';
  const grainStroke = isIvy ? '#4A6830' : '#244D54';

  const garland = isIvy
    ? `
      ${painterlyIvyLeaf(64, 444, -56, 1.05, '#689538', '#446822')}
      ${painterlyIvyLeaf(46, 386, -78, 1.12, '#84B048', '#547B2B', '#D5EC8E', LEAF_INK, 1, 1)}
      ${painterlyIvyLeaf(36, 322, -88, 1.18, '#5E8A32', '#3F631F')}
      ${painterlyIvyLeaf(42, 256, -74, 1.2, '#8EB94E', '#5D872D', '#D5EC8E', LEAF_INK, 1, 1)}
      ${painterlyIvyLeaf(64, 192, -56, 1.24, '#6E9B3C', '#476D23')}
      ${painterlyIvyLeaf(100, 134, -40, 1.26, '#96C154', '#638C2F', '#E2F39B', LEAF_INK, 1, 0)}
      ${painterlyIvyLeaf(148, 86, -24, 1.24, '#638F36', '#426620', '#C8E282', LEAF_INK, 1, 1)}
      ${painterlyIvyLeaf(202, 56, -10, 1.24, '#88B44B', '#58822B')}
      ${painterlyIvyLeaf(260, 44, 4, 1.28, '#73A03E', '#4C7326', '#D5EC8E', LEAF_INK, 1, 0)}
      ${painterlyIvyLeaf(318, 56, 16, 1.24, '#92BD52', '#60892E', '#E2F39B', LEAF_INK, 1, 1)}
      ${painterlyIvyLeaf(372, 86, 30, 1.26, '#659138', '#426620')}
      ${painterlyIvyLeaf(420, 134, 44, 1.24, '#8BB74D', '#5A842C', '#D5EC8E', LEAF_INK, 1, 1)}
      ${painterlyIvyLeaf(456, 192, 60, 1.22, '#6E9A3C', '#476D23')}
      ${painterlyIvyLeaf(478, 256, 76, 1.18, '#95C054', '#638C2F', '#E2F39B', LEAF_INK, 1, 0)}
      ${painterlyIvyLeaf(484, 322, 86, 1.16, '#5D8832', '#3D601E', '#C8E282', LEAF_INK, 1, 1)}
      ${painterlyIvyLeaf(474, 386, 74, 1.12, '#84B048', '#547B2B')}
      ${painterlyIvyLeaf(456, 444, 54, 1.05, '#689538', '#446822', '#C8E282', LEAF_INK, 1, 1)}
      ${painterlyIvyLeaf(86, 164, -48, 0.94, '#A8CF5C', '#719A34', '#F4FBB4')}
      ${painterlyIvyLeaf(174, 70, -18, 0.96, '#A8CF5C', '#719A34', '#F4FBB4')}
      ${painterlyIvyLeaf(346, 70, 22, 0.96, '#A8CF5C', '#719A34', '#F4FBB4')}
      ${painterlyIvyLeaf(434, 164, 52, 0.94, '#A8CF5C', '#719A34', '#F4FBB4')}
      ${jasmineBlossom(114, 118, 11)}
      ${jasmineBlossom(162, 82, 11.5)}
      ${jasmineBlossom(216, 56, 10.5)}
      ${jasmineBlossom(346, 86, 10.5)}
      ${jasmineBlossom(424, 152, 10)}
      ${jasmineBlossom(64, 274, 9.5)}
      ${jasmineBlossom(78, 412, 9)}`
    : `
      <path d="M 78 468 C 46 396 34 304 54 218 C 78 118 158 56 260 54 C 362 56 442 118 466 218 C 484 298 474 390 442 468"
            fill="none" stroke="${GARDEN_INK}" stroke-width="14" stroke-linecap="round"/>
      <path d="M 78 468 C 46 396 34 304 54 218 C 78 118 158 56 260 54 C 362 56 442 118 466 218 C 484 298 474 390 442 468"
            fill="none" stroke="#8A613E" stroke-width="9.5" stroke-linecap="round"/>
      <path d="M 76 462 C 48 392 38 304 58 220 C 82 124 160 64 260 60"
            fill="none" stroke="#CCA47C" stroke-width="2" opacity="0.58" stroke-linecap="round"/>
      ${wisteriaLeafSpray(102, 134, -46, 0.96, 'mid')}
      ${wisteriaLeafSpray(210, 82, -12, 0.98, 'sun')}
      ${wisteriaLeafSpray(316, 84, 16, 0.98, 'mid')}
      ${wisteriaLeafSpray(422, 138, 48, 0.96, 'sun')}
      ${wisteriaLeaflet(78, 444, -46, 1.12, '#7AA640')}
      ${wisteriaLeaflet(442, 444, 46, 1.12, '#7AA640')}
      ${wisteriaLeaflet(98, 456, -24, 1.04, '#98C154')}
      ${wisteriaLeaflet(422, 456, 24, 1.04, '#98C154')}
      <!-- Wisteria racemes crowning outer arch (staying strictly outside hinges, porthole, and knob!) -->
      ${painterlyWisteriaRaceme(116, 78, 0.88, 6, p)}
      ${painterlyWisteriaRaceme(182, 48, 0.78, -4, p)}
      ${painterlyWisteriaRaceme(260, 36, 0.68, 2, p)}
      ${painterlyWisteriaRaceme(342, 50, 0.8, 5, p)}
      ${painterlyWisteriaRaceme(410, 84, 0.9, -6, p)}
      ${painterlyWisteriaRaceme(456, 178, 0.9, -4, p)}
      ${painterlyWisteriaRaceme(60, 186, 0.86, 8, p)}
      ${painterlyWisteriaRaceme(58, 310, 0.72, 5, p)}
      ${painterlyWisteriaRaceme(460, 304, 0.74, -5, p)}`;

  return `
  <defs>
    ${linGrad(`${p}-door-wood`, woodStops, 0, 0, 1, 0.25)}
    ${linGrad(`${p}-stone-ring`, [[0, '#ECE0C6'], [0.4, '#CBB896'], [0.8, '#A99370'], [1, '#826E4F']], 0.14, 0, 0.86, 1)}
    ${radGrad(`${p}-brass`, [[0, '#FFF8CA'], [0.36, '#F4CB5E'], [0.78, '#C88D26'], [1, '#845414']], 0.38, 0.32, 0.7)}
    ${linGrad(`${p}-brass-v`, [[0, '#FCE590'], [0.46, '#E2AB3A'], [0.88, '#AD731B'], [1, '#7B4E12']], 0, 0, 1, 0)}
    ${radGrad(`${p}-porthole-glow`, [[0, '#FFFEE8'], [0.48, '#FFF09E'], [0.84, '#E8BA46'], [1, '#C58E24']], 0.46, 0.44, 0.62)}
    ${radGrad(`${p}-porthole-spill`, [[0, '#FFF5AA', 0.26], [0.6, '#F4CF5E', 0.08], [1, '#F4CF5E', 0]], 0.5, 0.5, 0.5)}
    ${radGrad(`${p}-wist-hi`, [[0, '#FAF2FF'], [0.52, '#D8B8F6'], [1, '#A47BD2']], 0.38, 0.3, 0.7)}
    ${radGrad(`${p}-wist-mid`, [[0, '#EFE0FF'], [0.52, '#C298EA'], [1, '#8A5FBA']], 0.4, 0.32, 0.7)}
    ${radGrad(`${p}-wist-deep`, [[0, '#DFC4FA'], [0.54, '#AA7CD8'], [1, '#7248A0']], 0.42, 0.34, 0.72)}
    ${woodGrainPatterns(p, 'oak', isIvy ? 771 : 779)}
    ${paperToothPattern(`${p}-stone-tooth`, '#FFF9E8', '#5E4B32', isIvy ? 781 : 787, 0.22, 0.18)}
    <clipPath id="${p}-door-opening">
      <path d="M 144 478 C 108 436 88 378 88 314 C 88 195 165 98 260 98 C 355 98 432 195 432 314 C 432 378 412 436 376 478 Z"/>
    </clipPath>
    <clipPath id="${p}-porthole-glass">
      <circle cx="268" cy="216" r="50"/>
    </clipPath>
  </defs>

  <g id="${p}-garden-door" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(260, 486, 174, 12, 0.24, '#2A3D18')}

    <!-- Carved limestone circular arch surround (exact 1:1 registration with shell arch!) -->
    <path d="M 94 480 C 64 432 46 376 46 314 C 46 172 142 58 260 58 C 378 58 474 172 474 314 C 474 376 456 432 426 480 Z"
          fill="url(#${p}-stone-ring)" stroke="${STONE_INK}" stroke-width="2.5"/>
    <path d="M 94 480 C 64 432 46 376 46 314 C 46 172 142 58 260 58 C 378 58 474 172 474 314 C 474 376 456 432 426 480 Z"
          fill="url(#${p}-stone-tooth)" opacity="0.86" stroke="none"/>
    <g stroke="${STONE_INK}" stroke-width="1.6" opacity="0.72">
      <line x1="62" y1="410" x2="106" y2="396"/>
      <line x1="48" y1="324" x2="90" y2="324"/>
      <line x1="64" y1="234" x2="104" y2="246"/>
      <line x1="104" y1="154" x2="136" y2="180"/>
      <line x1="168" y1="92" x2="188" y2="126"/>
      <line x1="260" y1="58" x2="260" y2="98"/>
      <line x1="352" y1="92" x2="332" y2="126"/>
      <line x1="416" y1="154" x2="384" y2="180"/>
      <line x1="456" y1="234" x2="416" y2="246"/>
      <line x1="472" y1="324" x2="430" y2="324"/>
      <line x1="458" y1="410" x2="414" y2="396"/>
    </g>
    <path d="M 102 472 C 74 428 56 374 56 314 C 56 180 148 68 260 68 C 372 68 464 180 464 314"
          fill="none" stroke="#FFF9E6" stroke-width="2.0" opacity="0.46"/>

    <!-- Recessed planked wooden door -->
    <g clip-path="url(#${p}-door-opening)">
      <rect x="86" y="96" width="348" height="384" fill="url(#${p}-door-wood)"/>
      <rect x="86" y="96" width="348" height="384" fill="url(#${p}-wg-v)" opacity="0.44"/>
      <g stroke="${plankSeam}" stroke-width="2.1" opacity="0.78">
        <line x1="138" y1="96" x2="138" y2="480"/>
        <line x1="196" y1="96" x2="196" y2="480"/>
        <line x1="254" y1="96" x2="254" y2="480"/>
        <line x1="312" y1="96" x2="312" y2="480"/>
        <line x1="370" y1="96" x2="370" y2="480"/>
      </g>
      <g stroke="#FFF8DC" stroke-width="1.2" opacity="0.24">
        <line x1="141" y1="98" x2="141" y2="478"/>
        <line x1="199" y1="98" x2="199" y2="478"/>
        <line x1="257" y1="98" x2="257" y2="478"/>
        <line x1="315" y1="98" x2="315" y2="478"/>
        <line x1="373" y1="98" x2="373" y2="478"/>
      </g>
      <g stroke="${grainStroke}" stroke-width="1.15" opacity="0.36" fill="none">
        <path d="M 164 148 Q 168 238 162 328 M 224 276 Q 228 364 222 448 M 286 284 Q 282 372 288 456 M 340 166 Q 344 252 338 336"/>
        <ellipse cx="166" cy="368" rx="4.5" ry="9"/><ellipse cx="342" cy="404" rx="4" ry="8"/>
      </g>
      <!-- Warm golden sunlight wash radiating gently onto planks around porthole -->
      <circle cx="268" cy="216" r="108" fill="url(#${p}-porthole-spill)"/>
      <path d="M 88 314 C 88 195 165 98 260 98 C 355 98 432 195 432 314"
            fill="none" stroke="#182414" stroke-width="16" opacity="0.28"/>
      <rect x="86" y="458" width="348" height="22" fill="#2A3E18" opacity="0.22"/>
    </g>
    <path d="M 144 478 C 108 436 88 378 88 314 C 88 195 165 98 260 98 C 355 98 432 195 432 314 C 432 378 412 436 376 478 Z"
          fill="none" stroke="${GARDEN_INK}" stroke-width="2.6"/>

    <!-- Glowing 4-pane round brass porthole window with sunlit leaves inside -->
    <g id="${p}-porthole">
      <circle cx="268" cy="216" r="64" fill="#253418" opacity="0.28" transform="translate(2 4)"/>
      <circle cx="268" cy="216" r="62" fill="url(#${p}-brass)" stroke="${GOLD_INK}" stroke-width="2.5"/>
      <circle cx="268" cy="216" r="55" fill="none" stroke="#FFF8CC" stroke-width="1.8" opacity="0.72"/>
      <circle cx="268" cy="216" r="50" fill="url(#${p}-porthole-glow)" stroke="${GOLD_INK}" stroke-width="1.8"/>
      <g clip-path="url(#${p}-porthole-glass)" opacity="0.58">
        <path d="M 222 194 C 236 184 252 188 258 202 C 244 210 230 206 222 194 Z" fill="#C4CC46"/>
        <path d="M 278 186 C 292 174 308 178 312 194 C 298 202 284 198 278 186 Z" fill="#B8C440"/>
        <path d="M 232 238 C 244 226 260 228 264 244 C 250 250 238 248 232 238 Z" fill="#C4CC46"/>
        <path d="M 282 232 C 296 222 312 228 314 244 C 298 252 286 246 282 232 Z" fill="#B2BE3A"/>
        <circle cx="256" cy="204" r="24" fill="#FFFEE8" opacity="0.46"/>
      </g>
      <rect x="263.5" y="165" width="9" height="102" fill="url(#${p}-brass-v)" stroke="${GOLD_INK}" stroke-width="1.5"/>
      <rect x="217" y="211.5" width="102" height="9" fill="url(#${p}-brass-v)" stroke="${GOLD_INK}" stroke-width="1.5"/>
      <circle cx="268" cy="216" r="5.5" fill="url(#${p}-brass)" stroke="${GOLD_INK}" stroke-width="1.2"/>
      <path d="M 234 186 C 244 176 254 174 260 176" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.72"/>
    </g>

    <!-- Two antique brass T-strap hinges on left inner edge -->
    <g id="${p}-hinges" stroke="${GOLD_INK}" stroke-width="2.0">
      <rect x="88" y="264" width="42" height="22" rx="4" fill="url(#${p}-brass-v)"/>
      <rect x="112" y="246" width="18" height="58" rx="4" fill="url(#${p}-brass-v)"/>
      <circle cx="121" cy="256" r="2.8" fill="${GOLD_INK}" stroke="none"/>
      <circle cx="121" cy="294" r="2.8" fill="${GOLD_INK}" stroke="none"/>
      <circle cx="101" cy="275" r="2.6" fill="${GOLD_INK}" stroke="none"/>

      <rect x="96" y="374" width="40" height="22" rx="4" fill="url(#${p}-brass-v)"/>
      <rect x="118" y="356" width="18" height="58" rx="4" fill="url(#${p}-brass-v)"/>
      <circle cx="127" cy="366" r="2.8" fill="${GOLD_INK}" stroke="none"/>
      <circle cx="127" cy="404" r="2.8" fill="${GOLD_INK}" stroke="none"/>
      <circle cx="108" cy="385" r="2.6" fill="${GOLD_INK}" stroke="none"/>
    </g>

    <!-- Gleaming sculpted round brass doorknob & backplate on right -->
    <g id="${p}-knob">
      <circle cx="384" cy="316" r="25" fill="#1D2B14" opacity="0.28" transform="translate(2 4)"/>
      <circle cx="384" cy="316" r="24" fill="url(#${p}-brass)" stroke="${GOLD_INK}" stroke-width="2.2"/>
      <circle cx="384" cy="316" r="18" fill="url(#${p}-brass)" stroke="${GOLD_INK}" stroke-width="1.9"/>
      <circle cx="378" cy="309" r="5.6" fill="#FFFDE2" opacity="0.86"/>
    </g>

    <g id="${p}-garland">
      ${garland}
    </g>
  </g>`;
}

const secretGardenDoorA: SvgAssetDef = {
  id: 'secret-garden-door-a',
  name: 'Ivy garden door',
  ariaLabel:
    'Circular sage-green planked garden door with backlit brass porthole window framed by limestone voussoirs, ivy, and white jasmine',
  viewBox: '0 0 520 500',
  anchor: { x: 260, y: 478 },
  group: 'room-pair',
  body: roundGardenDoorBody('ivy', '{{id}}'),
};

const secretGardenDoorB: SvgAssetDef = {
  id: 'secret-garden-door-b',
  name: 'Wisteria door',
  ariaLabel:
    'Circular deep-teal planked garden door with backlit brass porthole window framed by limestone voussoirs and cascading lilac wisteria',
  viewBox: '0 0 520 500',
  anchor: { x: 260, y: 478 },
  group: 'room-pair',
  body: roundGardenDoorBody('wisteria', '{{id}}'),
};

/* ============================================================================
 * 7. Pair 2: Water Features (`water-a` Bird Bath & `water-b` Lily Fountain)
 * ============================================================================ */

const secretGardenWaterA: SvgAssetDef = {
  id: 'secret-garden-water-a',
  name: 'Bird bath',
  ariaLabel:
    'Classical scalloped carved limestone garden bird bath entwined with ivy and a warm russet songbird perched on the rim',
  viewBox: '0 0 280 296',
  anchor: { x: 140, y: 274 },
  subAnchorKey: 'birdbath',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-stone', [[0, '#AE9A79'], [0.32, '#F4E9D2'], [0.68, '#D8C5A2'], [1, '#988362']], 0, 0, 1, 0.14)}
    ${linGrad('{{id}}-stone-v', [[0, '#F5EBDA'], [0.55, '#D4C19E'], [1, '#9D8868']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-water', [[0, '#EEF9FF'], [0.46, '#A2D4EC'], [0.85, '#609AC0'], [1, '#43789C']], 0.46, 0.48, 0.56)}
    ${linGrad('{{id}}-bird', [[0, '#E8BE88'], [0.55, '#B67F48'], [1, '#7A4F26']], 0.2, 0, 0.85, 1)}
    ${paperToothPattern('{{id}}-stone-tooth', '#FFFDF4', '#6E5B3E', 809, 0.22, 0.18)}
  </defs>
  <g id="{{id}}-bird-bath" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(140, 276, 84, 14, 0.28, '#293E18')}

    <ellipse cx="140" cy="268" rx="68" ry="17" fill="url(#{{id}}-stone)" stroke="${STONE_INK}" stroke-width="2.3"/>
    <path d="M 80 264 C 86 244 106 234 140 234 C 174 234 194 244 200 264 C 180 276 100 276 80 264 Z"
          fill="url(#{{id}}-stone)" stroke="${STONE_INK}" stroke-width="2.2"/>
    <ellipse cx="140" cy="236" rx="48" ry="11" fill="url(#{{id}}-stone)" stroke="${STONE_INK}" stroke-width="2.0"/>
    <g fill="#7EA940" stroke="${LEAF_INK}" stroke-width="1.2">
      <path d="M 74 270 Q 88 258 104 268 Q 124 260 144 272 Q 168 260 192 270 Q 204 262 210 272 C 194 282 90 282 74 270 Z"/>
    </g>

    <path d="M 114 134 L 166 134 C 160 162 178 188 172 216 C 168 228 174 234 182 238 L 98 238 C 106 234 112 228 108 216 C 102 188 120 162 114 134 Z"
          fill="url(#{{id}}-stone)" stroke="${STONE_INK}" stroke-width="2.3"/>
    <path d="M 114 134 L 166 134 C 160 162 178 188 172 216 C 168 228 174 234 182 238 L 98 238 C 106 234 112 228 108 216 C 102 188 120 162 114 134 Z"
          fill="url(#{{id}}-stone-tooth)" opacity="0.72" stroke="none"/>
    <path d="M 122 142 C 126 168 114 196 120 226" fill="none" stroke="#FFF9E8" stroke-width="2.4" opacity="0.54"/>

    <path d="M 114 234 C 132 212 162 192 150 164 C 142 150 132 142 142 132"
          fill="none" stroke="#4D7328" stroke-width="2.6"/>
    ${painterlyIvyLeaf(126, 218, -36, 0.56, '#7CA842', '#4E7526')}
    ${painterlyIvyLeaf(154, 196, 38, 0.58, '#93BE52', '#5F872D')}
    ${painterlyIvyLeaf(132, 178, -42, 0.52, '#6A9538', '#456B22')}
    ${painterlyIvyLeaf(150, 158, 28, 0.5, '#89B44A', '#59822B')}

    <path d="M 30 82 C 36 118 76 140 140 140 C 204 140 244 118 250 82 Z"
          fill="url(#{{id}}-stone)" stroke="${STONE_INK}" stroke-width="2.4"/>
    <path d="M 30 82 C 36 118 76 140 140 140 C 204 140 244 118 250 82 Z"
          fill="url(#{{id}}-stone-tooth)" opacity="0.74" stroke="none"/>
    <g stroke="${STONE_INK}" stroke-width="1.5" opacity="0.62" fill="none">
      <path d="M 52 94 Q 68 122 92 132"/>
      <path d="M 80 100 Q 92 126 112 136"/>
      <path d="M 110 104 Q 116 128 126 138"/>
      <path d="M 140 105 L 140 139"/>
      <path d="M 170 104 Q 164 128 154 138"/>
      <path d="M 200 100 Q 188 126 168 136"/>
      <path d="M 228 94 Q 212 122 188 132"/>
    </g>

    <ellipse cx="140" cy="78" rx="114" ry="28" fill="url(#{{id}}-stone-v)" stroke="${STONE_INK}" stroke-width="2.4"/>
    <ellipse cx="140" cy="77" rx="94" ry="19" fill="url(#{{id}}-water)" stroke="${STONE_INK}" stroke-width="1.9"/>
    <ellipse cx="132" cy="77" rx="46" ry="9" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.74"/>
    <ellipse cx="132" cy="77" rx="22" ry="4.6" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.88"/>
    <circle cx="132" cy="73" r="3.0" fill="#FFFFFF" opacity="0.94"/>
    <path d="M 64 78 C 82 68 118 64 148 64" fill="none" stroke="#FFFBF0" stroke-width="1.8" opacity="0.62"/>

    <g id="{{id}}-songbird" transform="translate(184 52)">
      <path d="M 14 -6 L 42 -15 L 38 -5 L 16 3 Z" fill="#8C5B30" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <ellipse cx="0" cy="0" rx="21" ry="13.5" transform="rotate(-12 0 0)" fill="url(#{{id}}-bird)" stroke="${GARDEN_INK}" stroke-width="2.0"/>
      <path d="M -6 -2 C 4 -7 16 -4 19 4 C 10 9 -2 7 -6 -2 Z" fill="#9A6838" stroke="${GARDEN_INK}" stroke-width="1.35"/>
      <path d="M -2 -2 C 6 -4 12 -2 15 2" fill="none" stroke="#F0CFA0" stroke-width="1.2" opacity="0.68"/>
      <circle cx="-17" cy="-12" r="10.5" fill="url(#{{id}}-bird)" stroke="${GARDEN_INK}" stroke-width="1.9"/>
      <polygon points="-26,-13 -36,-9 -25,-6" fill="#E6AE46" stroke="${GARDEN_INK}" stroke-width="1.4"/>
      <circle cx="-20" cy="-13.5" r="2.1" fill="#2A1B10"/>
      <circle cx="-20.7" cy="-14.2" r="0.8" fill="#FFFFFF"/>
      <path d="M -2 12 L -4 21 M 6 12 L 8 20" stroke="${GARDEN_INK}" stroke-width="1.8"/>
    </g>
  </g>`,
};

function lotusWaterlily(cx: number, cy: number, scale = 1): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) scale(${round2(scale)})" stroke-linejoin="round">
    <path d="M 0 3 L -22 -2 C -14 -10 -4 -8 0 3 Z M 0 3 L 22 -2 C 14 -10 4 -8 0 3 Z"
          fill="#E88AA6" stroke="#7A3C54" stroke-width="1.2"/>
    <path d="M 0 3 L -17 -10 C -8 -16 0 -12 0 3 Z M 0 3 L 17 -10 C 8 -16 0 -12 0 3 Z"
          fill="#FBC0D2" stroke="#7A3C54" stroke-width="1.2"/>
    <path d="M 0 3 L -9 -17 C -2 -20 4 -14 0 3 Z M 0 3 L 9 -17 C 2 -20 -4 -14 0 3 Z"
          fill="#FFE0EA" stroke="#7A3C54" stroke-width="1.15"/>
    <path d="M 0 3 L 0 -19 C -5 -10 5 -10 0 3 Z" fill="#FFF4F7" stroke="#7A3C54" stroke-width="1.1"/>
    <circle cx="0" cy="-3" r="4.5" fill="#F9CE4A" stroke="#A67418" stroke-width="0.9"/>
    <circle cx="-1" cy="-4.2" r="1.6" fill="#FFF9CC"/>
  </g>`;
}

/**
 * True scalloped Moroccan / ogee glazed ceramic tile pattern bounded strictly inside bowl [16..344].
 */
function ogeeBowlTiles(): string {
  const tiles: string[] = [];
  const ogeeCell = (cx: number, cy: number, rx: number, ry: number, fill: string) =>
    `<path d="M ${round2(cx)} ${round2(cy - ry)} C ${round2(cx + rx * 0.45)} ${round2(cy - ry * 0.48)} ${round2(cx + rx)} ${round2(cy - ry * 0.2)} ${round2(cx + rx)} ${round2(cy + ry * 0.25)} C ${round2(cx + rx)} ${round2(cy + ry * 0.78)} ${round2(cx + rx * 0.45)} ${round2(cy + ry * 0.9)} ${round2(cx)} ${round2(cy + ry)} C ${round2(cx - rx * 0.45)} ${round2(cy + ry * 0.9)} ${round2(cx - rx)} ${round2(cy + ry * 0.78)} ${round2(cx - rx)} ${round2(cy + ry * 0.25)} C ${round2(cx - rx)} ${round2(cy - ry * 0.2)} ${round2(cx - rx * 0.45)} ${round2(cy - ry * 0.48)} ${round2(cx)} ${round2(cy - ry)} Z" fill="${fill}" stroke="#F6D57C" stroke-width="2.4"/>`;

  // Row 1 (upper bowl)
  const r1Cols = [34, 76, 118, 160, 202, 244, 286, 326];
  r1Cols.forEach((x, idx) => {
    const shade = idx === 0 || idx === 7 ? '#2D597A' : idx === 2 || idx === 3 ? '#5A95BE' : '#457DA6';
    tiles.push(ogeeCell(x, 192, 20, 22, shade));
  });
  // Row 2 (staggered lower bowl)
  const r2Cols = [55, 97, 139, 181, 223, 265, 306];
  r2Cols.forEach((x, idx) => {
    const shade = idx === 0 || idx === 6 ? '#264E6E' : idx === 2 || idx === 3 ? '#4C84AE' : '#3A6F96';
    tiles.push(ogeeCell(x, 226, 20, 22, shade));
  });
  // Row 3 (base row)
  const r3Cols = [118, 160, 202, 244];
  r3Cols.forEach((x) => {
    tiles.push(ogeeCell(x, 252, 19, 18, '#2E5C80'));
  });
  return tiles.join('');
}

const secretGardenWaterB: SvgAssetDef = {
  id: 'secret-garden-water-b',
  name: 'Lily fountain',
  ariaLabel:
    'Cerulean and gold Moroccan ogee-tiled ceramic garden fountain basin with blooming pink waterlilies, notched lily pads, and sparkling arched water plume',
  viewBox: '0 0 360 276',
  anchor: { x: 180, y: 258 },
  subAnchorKey: 'fountain',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-tile-blue', [[0, '#2C587A'], [0.32, '#5490B9'], [0.7, '#3D729B'], [1, '#214462']], 0, 0, 1, 0.1)}
    ${linGrad('{{id}}-stone-rim', [[0, '#B9A584'], [0.32, '#F5EAD4'], [0.72, '#DBC9A8'], [1, '#9A8666']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-pool-water', [[0, '#C8EEFC'], [0.46, '#64A7CE'], [0.84, '#367198'], [1, '#255272']], 0.5, 0.44, 0.54)}
    ${linGrad('{{id}}-jet-water', [[0, '#FFFFFF', 0.94], [0.5, '#D2F2FF', 0.72], [1, '#8CCCEB', 0.42]], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-ceramic-tooth', '#FFF8E2', '#264866', 811, 0.18, 0.16)}
    <clipPath id="{{id}}-basin-clip">
      <path d="M 14 148 C 24 218 88 256 180 256 C 272 256 336 218 346 148 C 310 176 250 188 180 188 C 110 188 50 176 14 148 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-lily-fountain" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(180, 260, 132, 14, 0.3, '#283F18')}

    <ellipse cx="180" cy="252" rx="76" ry="13" fill="url(#{{id}}-stone-rim)" stroke="${STONE_INK}" stroke-width="2.2"/>

    <path d="M 14 148 C 24 218 88 256 180 256 C 272 256 336 218 346 148 Z"
          fill="url(#{{id}}-tile-blue)" stroke="${GARDEN_INK}" stroke-width="2.5"/>
    <!-- True scalloped Moroccan ogee tiles bounded strictly inside basin -->
    <g clip-path="url(#{{id}}-basin-clip)">
      ${ogeeBowlTiles()}
      <path d="M 14 148 C 24 218 88 256 180 256 C 272 256 336 218 346 148 Z"
            fill="url(#{{id}}-ceramic-tooth)" opacity="0.52"/>
      <path d="M 14 148 C 60 174 120 186 180 186 C 240 186 300 174 346 148"
            fill="none" stroke="#1B3C56" stroke-width="9" opacity="0.34"/>
    </g>
    <path d="M 14 148 C 24 218 88 256 180 256 C 272 256 336 218 346 148"
          fill="none" stroke="${GARDEN_INK}" stroke-width="2.5"/>

    <ellipse cx="180" cy="144" rx="168" ry="44" fill="url(#{{id}}-stone-rim)" stroke="${STONE_INK}" stroke-width="2.5"/>
    <g stroke="${STONE_INK}" stroke-width="1.2" opacity="0.52">
      <line x1="66" y1="112" x2="80" y2="120"/><line x1="180" y1="100" x2="180" y2="110"/>
      <line x1="294" y1="112" x2="280" y2="120"/><line x1="88" y1="172" x2="96" y2="181"/>
      <line x1="180" y1="178" x2="180" y2="188"/><line x1="272" y1="172" x2="264" y2="181"/>
    </g>
    <ellipse cx="180" cy="144" rx="148" ry="34" fill="url(#{{id}}-pool-water)" stroke="${STONE_INK}" stroke-width="2.0"/>

    <g fill="none" stroke="#E8FAFF" stroke-width="1.4" opacity="0.62">
      <ellipse cx="180" cy="144" rx="94" ry="20"/>
      <ellipse cx="180" cy="144" rx="64" ry="13"/>
    </g>

    <g id="{{id}}-lily-pads" stroke="${LEAF_INK}" stroke-width="1.5">
      <path d="M 118 148 A 34 12 0 1 1 92 141 L 118 148 Z" fill="#77A642"/>
      <path d="M 244 150 A 34 12 0 1 0 270 143 L 244 150 Z" fill="#88B54C"/>
      <path d="M 152 162 A 26 9 0 1 1 132 157 L 152 162 Z" fill="#639036"/>
      <path d="M 218 164 A 22 8 0 1 0 236 160 L 218 164 Z" fill="#729F3E"/>
    </g>

    ${lotusWaterlily(104, 138, 1.06)}
    ${lotusWaterlily(254, 138, 1.08)}
    ${jasmineBlossom(216, 159, 8.5, '#FFFDF6', '#F6DCE4', '#F8CE48', 14)}

    <g id="{{id}}-fountain-jet">
      <ellipse cx="180" cy="145" rx="52" ry="12" fill="none" stroke="#FFFFFF" stroke-width="2.1" opacity="0.82"/>
      <ellipse cx="180" cy="145" rx="34" ry="8.5" fill="#EAFBFF" opacity="0.78"/>
      <path d="M 134 144 C 136 68 152 24 180 24 C 208 24 224 68 226 144 C 210 151 150 151 134 144 Z"
            fill="url(#{{id}}-jet-water)" stroke="#A2DCF5" stroke-width="1.5"/>
      <path d="M 180 144 L 180 28" stroke="#FFFFFF" stroke-width="4.4" opacity="0.9"/>
      <path d="M 176 144 C 174 80 166 36 150 66 C 142 88 139 118 140 142"
            fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.9"/>
      <path d="M 184 144 C 186 80 194 36 210 66 C 218 88 221 118 220 142"
            fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.9"/>
      <path d="M 178 144 C 174 86 168 48 160 80 C 156 102 156 126 156 144 M 182 144 C 186 86 192 48 200 80 C 204 102 204 126 204 144"
            fill="none" stroke="#E0F7FF" stroke-width="1.8" opacity="0.86"/>
      <g fill="#FFFFFF" opacity="0.94">
        <circle cx="164" cy="20" r="2.6"/><circle cx="180" cy="14" r="3.0"/><circle cx="196" cy="20" r="2.5"/>
        <circle cx="144" cy="44" r="2.2"/><circle cx="216" cy="46" r="2.2"/>
        <circle cx="132" cy="96" r="2.2"/><circle cx="228" cy="98" r="2.2"/>
        <circle cx="152" cy="134" r="2.0"/><circle cx="208" cy="134" r="2.0"/>
      </g>
    </g>
  </g>`,
};

/* ============================================================================
 * 8. Pair 3: Garden Accents (`accent-a` Watering Can & `accent-b` Garden Lantern)
 * ============================================================================ */

const secretGardenAccentA: SvgAssetDef = {
  id: 'secret-garden-accent-a',
  name: 'Watering can',
  ariaLabel:
    'Antique hammered golden-brass watering can with curved arched handle, embossed leafy sprig relief, and perforated rose spout',
  viewBox: '0 0 248 214',
  anchor: { x: 112, y: 196 },
  subAnchorKey: 'can',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-brass-body', [[0, '#9E6D20'], [0.24, '#F4D472'], [0.54, '#E8B84A'], [0.82, '#C98E28'], [1, '#7D5115']], 0, 0, 1, 0.14)}
    ${linGrad('{{id}}-brass-spout', [[0, '#FFF0AA'], [0.46, '#DFAB3E'], [0.88, '#A46F1E'], [1, '#7A4F14']], 0, 0, 1, 1)}
    ${paperToothPattern('{{id}}-metal-tooth', '#FFF8D4', '#6E4612', 821, 0.22, 0.18)}
  </defs>
  <g id="{{id}}-watering-can" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(112, 196, 68, 11, 0.28, '#293E18')}

    <path d="M 56 154 C 10 144 14 42 66 32 C 102 24 132 50 138 82"
          fill="none" stroke="${GOLD_INK}" stroke-width="14.5"/>
    <path d="M 56 154 C 10 144 14 42 66 32 C 102 24 132 50 138 82"
          fill="none" stroke="url(#{{id}}-brass-spout)" stroke-width="9.5"/>
    <path d="M 28 118 C 20 74 42 38 78 34" fill="none" stroke="#FFF8CC" stroke-width="2.2" opacity="0.72"/>

    <path d="M 142 162 L 204 66 L 216 74 L 156 176 Z"
          fill="url(#{{id}}-brass-spout)" stroke="${GOLD_INK}" stroke-width="2.3"/>
    <path d="M 148 164 L 206 72" fill="none" stroke="#FFF6C4" stroke-width="2.0" opacity="0.62"/>
    <path d="M 196 58 C 204 48 224 56 230 72 C 234 84 226 92 212 88 L 194 74 Z"
          fill="url(#{{id}}-brass-spout)" stroke="${GOLD_INK}" stroke-width="2.2"/>
    <ellipse cx="220" cy="66" rx="17" ry="9.5" transform="rotate(42 220 66)" fill="#FCE79C" stroke="${GOLD_INK}" stroke-width="2.0"/>
    <g fill="${GOLD_INK}">
      <circle cx="215" cy="61" r="1.45"/><circle cx="221" cy="66" r="1.45"/><circle cx="226" cy="71" r="1.45"/>
      <circle cx="220" cy="58" r="1.35"/><circle cx="213" cy="67" r="1.35"/><circle cx="219" cy="72" r="1.35"/>
      <circle cx="226" cy="64" r="1.25"/>
    </g>

    <path d="M 54 84 L 150 84 L 160 182 C 160 194 132 200 102 200 C 72 200 44 194 44 182 Z"
          fill="url(#{{id}}-brass-body)" stroke="${GOLD_INK}" stroke-width="2.5"/>
    <path d="M 54 84 L 150 84 L 160 182 C 160 194 132 200 102 200 C 72 200 44 194 44 182 Z"
          fill="url(#{{id}}-metal-tooth)" opacity="0.68" stroke="none"/>
    <ellipse cx="102" cy="84" rx="48" ry="12" fill="#6E4716" stroke="${GOLD_INK}" stroke-width="2.2"/>
    <path d="M 54 84 C 54 76 76 70 104 70 L 104 95 C 76 95 54 91 54 84 Z"
          fill="url(#{{id}}-brass-spout)" stroke="${GOLD_INK}" stroke-width="1.9"/>
    <path d="M 54 92 C 74 100 130 100 150 92" fill="none" stroke="${GOLD_INK}" stroke-width="1.7"/>
    <path d="M 46 178 C 72 188 132 188 158 178" fill="none" stroke="${GOLD_INK}" stroke-width="1.9"/>
    <path d="M 66 102 L 60 176" fill="none" stroke="#FFF9D0" stroke-width="3.2" opacity="0.46"/>

    <g fill="#F0C85E" stroke="#764C14" stroke-width="1.55">
      <path d="M 74 174 C 92 152 108 132 126 112" fill="none" stroke="#764C14" stroke-width="2.4"/>
      <ellipse cx="88" cy="144" rx="12" ry="5.5" transform="rotate(-48 88 144)"/>
      <ellipse cx="108" cy="154" rx="12" ry="5.5" transform="rotate(14 108 154)"/>
      <ellipse cx="104" cy="126" rx="11" ry="5" transform="rotate(-42 104 126)"/>
      <ellipse cx="122" cy="136" rx="11" ry="5" transform="rotate(16 122 136)"/>
      <ellipse cx="128" cy="112" rx="9" ry="4.5" transform="rotate(-24 128 112)"/>
    </g>
  </g>`,
};

const secretGardenAccentB: SvgAssetDef = {
  id: 'secret-garden-accent-b',
  name: 'Garden lantern',
  ariaLabel:
    'Ornate spherical antique brass and amber glass garden lantern with luminous inner candle flame and wrought climbing leaf filigree',
  viewBox: '0 0 216 232',
  anchor: { x: 108, y: 214 },
  subAnchorKey: 'lantern',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-brass', [[0, '#FFF8CC'], [0.36, '#F2C656'], [0.76, '#C48824'], [1, '#7D4E12']], 0.36, 0.32, 0.7)}
    ${linGrad('{{id}}-brass-v', [[0, '#FCE590'], [0.46, '#DFAA3B'], [0.88, '#A46D1B'], [1, '#754911']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-lantern-glow', [[0, '#FFFFF4'], [0.32, '#FFF29C'], [0.68, '#F2C64E'], [1, '#C98F28']], 0.5, 0.48, 0.56)}
    ${radGrad('{{id}}-aura', [[0, '#FFEE88', 0.46], [0.54, '#FFD65A', 0.16], [1, '#FFD65A', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g id="{{id}}-garden-lantern" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(108, 214, 52, 10, 0.28, '#283E18')}
    <circle cx="108" cy="128" r="82" fill="url(#{{id}}-aura)"/>

    <circle cx="108" cy="24" r="14.5" fill="none" stroke="${GOLD_INK}" stroke-width="7.2"/>
    <circle cx="108" cy="24" r="14.5" fill="none" stroke="#F8D978" stroke-width="3.6"/>

    <path d="M 84 182 L 132 182 C 136 194 148 202 152 208 C 136 216 80 216 64 208 C 68 202 80 194 84 182 Z"
          fill="url(#{{id}}-brass-v)" stroke="${GOLD_INK}" stroke-width="2.3"/>
    <ellipse cx="108" cy="184" rx="34" ry="8" fill="url(#{{id}}-brass-v)" stroke="${GOLD_INK}" stroke-width="2.0"/>

    <circle cx="108" cy="128" r="58" fill="url(#{{id}}-lantern-glow)" stroke="${GOLD_INK}" stroke-width="2.5"/>
    <path d="M 108 92 C 122 112 126 134 108 148 C 90 134 94 112 108 92 Z" fill="#FFFDF4" opacity="0.94"/>
    <path d="M 108 106 C 115 118 116 132 108 140 C 100 132 101 118 108 106 Z" fill="#FFFFFF" opacity="0.96"/>
    <path d="M 68 104 C 74 90 84 82 94 78" fill="none" stroke="#FFFFFF" stroke-width="3.0" opacity="0.62"/>

    <g fill="#8BB54A" stroke="${LEAF_INK}" stroke-width="1.25">
      <path d="M 66 156 C 58 138 60 112 72 94" fill="none" stroke="${LEAF_INK}" stroke-width="1.8"/>
      <ellipse cx="64" cy="112" rx="9" ry="4.5" transform="rotate(-44 64 112)"/>
      <ellipse cx="70" cy="136" rx="9.5" ry="4.6" transform="rotate(26 70 136)"/>
      <ellipse cx="62" cy="144" rx="7.5" ry="4" transform="rotate(-24 62 144)"/>

      <path d="M 150 156 C 158 138 156 112 144 94" fill="none" stroke="${LEAF_INK}" stroke-width="1.8"/>
      <ellipse cx="152" cy="112" rx="9" ry="4.5" transform="rotate(44 152 112)"/>
      <ellipse cx="146" cy="136" rx="9.5" ry="4.6" transform="rotate(-26 146 136)"/>
      <ellipse cx="154" cy="144" rx="7.5" ry="4" transform="rotate(24 154 144)"/>
    </g>

    <ellipse cx="108" cy="128" rx="30" ry="58" fill="none" stroke="${GOLD_INK}" stroke-width="5.6"/>
    <ellipse cx="108" cy="128" rx="30" ry="58" fill="none" stroke="#F4CE68" stroke-width="2.6"/>
    <line x1="50" y1="128" x2="166" y2="128" stroke="${GOLD_INK}" stroke-width="5.4"/>
    <line x1="50" y1="128" x2="166" y2="128" stroke="#F4CE68" stroke-width="2.4"/>

    <path d="M 68 78 C 80 54 136 54 148 78 Z" fill="url(#{{id}}-brass-v)" stroke="${GOLD_INK}" stroke-width="2.3"/>
    <ellipse cx="108" cy="78" rx="44" ry="9" fill="url(#{{id}}-brass-v)" stroke="${GOLD_INK}" stroke-width="2.1"/>
    <path d="M 86 58 C 94 46 122 46 130 58 Z" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="2.0"/>
    <circle cx="108" cy="44" r="7.5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.9"/>
  </g>`,
};

/* ============================================================================
 * 9. Room Art Definition & Calibrated Slots (`contracts/rooms.json` compliant)
 * ============================================================================ */

export const secretGardenArt: RoomArtDefinition = {
  roomId: 'secret-garden',
  name: 'Secret Garden',
  storey: 4,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['The Hidden Door', 'Waterlily Wishes'],
  shell: secretGardenShell,
  shellOverlay: secretGardenShellOverlay,
  supportingAssets: [
    secretGardenWallIvy,
    secretGardenWallWisteria,
    secretGardenPathMoss,
    secretGardenPathBlossom,
    secretGardenFoliageFoxgloves,
    secretGardenFoliageHydrangea,
    secretGardenGlowFireflies,
    secretGardenGlowDragonflies,
  ],
  pairAssets: [
    secretGardenDoorA,
    secretGardenDoorB,
    secretGardenWaterA,
    secretGardenWaterB,
    secretGardenAccentA,
    secretGardenAccentB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Garden canopy',
      slotType: 'wallpaper',
      x: 44,
      y: 48,
      width: 912,
      height: 592,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 205, y: 155 },
    },
    {
      slotId: 'floor',
      label: 'Garden path',
      slotType: 'floor',
      x: 44,
      y: 576,
      width: 912,
      height: 184,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 520, y: 702 },
    },
    {
      slotId: 'foliage',
      label: 'Garden plants',
      slotType: 'plant',
      x: 44,
      y: 216,
      width: 912,
      height: 544,
      zIndex: 35,
      editable: true,
      acceptsSharedTypes: ['plant'],
      hotspot: { x: 846, y: 462 },
    },
    {
      slotId: 'door',
      label: 'Garden door',
      slotType: 'feature',
      x: 280,
      y: 120,
      width: 520,
      height: 500,
      zIndex: 50,
      editable: true,
      hotspot: { x: 540, y: 396 },
    },
    {
      slotId: 'water',
      label: 'Garden water feature',
      slotType: 'furniture',
      x: 94,
      y: 448,
      width: 344,
      height: 262,
      zIndex: 62,
      editable: true,
      subAnchors: {
        birdbath: { x: 104, y: 446, width: 248, height: 264 },
        fountain: { x: 94, y: 448, width: 344, height: 262 },
      },
      hotspot: { x: 248, y: 586 },
    },
    {
      slotId: 'accent',
      label: 'Garden accent',
      slotType: 'accessory',
      x: 604,
      y: 556,
      width: 162,
      height: 154,
      zIndex: 72,
      editable: true,
      acceptsSharedTypes: ['accessory', 'side-light'],
      subAnchors: {
        can: { x: 596, y: 564, width: 160, height: 148 },
        lantern: { x: 606, y: 556, width: 140, height: 156 },
      },
      hotspot: { x: 682, y: 638 },
    },
    {
      slotId: 'ambient',
      label: 'Garden light',
      slotType: 'ambient',
      x: 44,
      y: 54,
      width: 912,
      height: 460,
      zIndex: 86,
      editable: true,
      hotspot: { x: 756, y: 196 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'secret-garden-door-a',
      slotId: 'door',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
      stripOrder: 1,
    },
    {
      assetId: 'secret-garden-door-b',
      slotId: 'door',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Moon and Stars'],
      stripOrder: 2,
    },
    {
      assetId: 'secret-garden-water-a',
      slotId: 'water',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Fairy Garden'],
      stripOrder: 3,
    },
    {
      assetId: 'secret-garden-water-b',
      slotId: 'water',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Under the Sea'],
      stripOrder: 4,
    },
    {
      assetId: 'secret-garden-accent-a',
      slotId: 'accent',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'secret-garden-accent-b',
      slotId: 'accent',
      slotType: 'accessory',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Moon and Stars'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'secret-garden-wall-ivy',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'secret-garden-wall-wisteria',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'secret-garden-path-moss',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'secret-garden-path-blossom',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'English Country Cottage'],
    },
    {
      assetId: 'secret-garden-foliage-foxgloves',
      slotId: 'foliage',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'secret-garden-foliage-hydrangea',
      slotId: 'foliage',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
    {
      assetId: 'secret-garden-glow-fireflies',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Moon and Stars'],
    },
    {
      assetId: 'secret-garden-glow-dragonflies',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
    },
  ],
  lookA: {
    wallpaper: 'secret-garden-wall-ivy',
    floor: 'secret-garden-path-moss',
    foliage: 'secret-garden-foliage-foxgloves',
    door: 'secret-garden-door-a',
    water: 'secret-garden-water-a',
    accent: 'secret-garden-accent-a',
    ambient: 'secret-garden-glow-fireflies',
  },
  lookB: {
    wallpaper: 'secret-garden-wall-wisteria',
    floor: 'secret-garden-path-blossom',
    foliage: 'secret-garden-foliage-hydrangea',
    door: 'secret-garden-door-b',
    water: 'secret-garden-water-b',
    accent: 'secret-garden-accent-b',
    ambient: 'secret-garden-glow-dragonflies',
  },
  starterLayout: {
    wallpaper: 'secret-garden-wall-ivy',
    floor: 'secret-garden-path-moss',
    foliage: 'secret-garden-foliage-foxgloves',
    door: 'secret-garden-door-a',
    water: 'secret-garden-water-a',
    accent: 'secret-garden-accent-a',
    ambient: 'secret-garden-glow-fireflies',
  },
};
