import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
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
 * 12 · Music Room — Storybook Colored-Pencil Room & Pair Artwork
 * Storey 4, Right · Creative · 18 SVGs
 * Look A: Velvet Recital  (12-Music-Room.png left frame)
 * Look B: The Record Club (12-Music-Room.png right frame)
 *
 * Cross-Swap Alignment Contract (1000×800 room space):
 *   instrument slot : x=138, y=214, width=530, height=484 (keyboard at room y=482..501, cx=350)
 *   stool slot      : x=238, y=534, width=238, height=166 (seat top y=546, feet grounded y=691 on rug)
 *   side-stand slot : x=560, y=136, width=384, height=544 (BOTH oak side table & record cabinet tabletop at room y=450!)
 *   side.ground     : x=618, y=375, width=170, height=324 (Violin & bow stand feet grounded y=684 on floor/rug)
 *   side.tabletop   : x=678, y=228, width=246, height=230 (Gramophone base flush on tabletop room y=450!)
 * ========================================================================== */

const INK = STORYBOOK_INK.wood;
const INK_DEEP = STORYBOOK_INK.woodDeep;
const INK_SOFT = STORYBOOK_INK.woodSoft;
const INK_WINE = '#4A121C';
const INK_TEAL = '#1C3642';
const INK_SAGE = '#384B24';

/* ---------- Shared Storybook Craft Helpers ---------- */

/** Layered English garden cabbage rose with scalloped outer petals, cupped inner spiral & serrated leaf sprays. */
function storybookRoseMarkup(
  cx: number,
  cy: number,
  scale = 1,
  tone: 'pink' | 'coral' | 'blush' = 'pink',
  withLeaves = true,
): string {
  const pal =
    tone === 'coral'
      ? { deep: '#C44E58', outer: '#DF6C72', mid: '#F29392', inner: '#FBC0B9', hi: '#FFF0E8', stroke: '#6E262E', leaf: '#5C8244', leafHi: '#85A85C' }
      : tone === 'blush'
        ? { deep: '#C9667B', outer: '#E5889B', mid: '#F5B0BE', inner: '#FDD6DE', hi: '#FFF4F6', stroke: '#763143', leaf: '#658A48', leafHi: '#8DAE62' }
        : { deep: '#BD4B67', outer: '#DC6B85', mid: '#F094A8', inner: '#FBC2D0', hi: '#FFF0F4', stroke: '#6A2337', leaf: '#587E40', leafHi: '#81A658' };

  const leaves = withLeaves
    ? `<g stroke="#344C24" stroke-width="0.95">
         <path d="M -14 2 C -26 -2 -29 -13 -16 -12 C -12 -10 -10 -4 -14 2 Z" fill="${pal.leaf}"/>
         <path d="M -22 -8 L -14 -2" stroke="${pal.leafHi}" stroke-width="0.85"/>
         <path d="M 14 2 C 26 -2 29 -13 16 -12 C 12 -10 10 -4 14 2 Z" fill="${pal.leaf}"/>
         <path d="M 22 -8 L 14 -2" stroke="${pal.leafHi}" stroke-width="0.85"/>
         <path d="M -10 12 C -18 22 -4 26 0 15 Z" fill="#4C7036"/>
         <path d="M 10 12 C 18 22 4 26 0 15 Z" fill="${pal.leaf}"/>
       </g>`
    : '';

  return `<g transform="translate(${round2(cx)} ${round2(cy)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    ${leaves}
    <!-- Outer ruffled cabbage petals -->
    <path d="M -14 -2 C -18 -11 -8 -16 0 -11 C 8 -16 18 -11 14 -2 C 19 6 12 16 2 13 C -6 18 -17 12 -14 2 Z"
          fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.95"/>
    <circle cx="-8" cy="-5" r="6.2" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.85"/>
    <circle cx="8" cy="-4.5" r="6" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.85"/>
    <circle cx="-6" cy="7" r="6.2" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.85"/>
    <circle cx="6.5" cy="7" r="6" fill="${pal.outer}" stroke="${pal.stroke}" stroke-width="0.85"/>
    <circle cx="0" cy="-8.5" r="5.8" fill="${pal.mid}" stroke="${pal.stroke}" stroke-width="0.85"/>
    <!-- Mid cupped rose petals -->
    <path d="M -10 -1 C -10 -8 0 -11 8 -6 C 12 0 10 9 1 10 C -8 10 -11 4 -10 -1 Z"
          fill="${pal.mid}" stroke="${pal.stroke}" stroke-width="0.85"/>
    <path d="M -7 -1 C -6 -6.5 4.5 -7.5 6.8 -2 C 8 3.6 2.5 7.4 -3.4 6.2 C -7.2 5.2 -7.8 1.5 -5.2 -1.4"
          fill="${pal.inner}" stroke="${pal.stroke}" stroke-width="0.85"/>
    <!-- Deep warm center spiral -->
    <circle cx="0" cy="0.2" r="3.4" fill="${pal.deep}" opacity="0.45"/>
    <path d="M -3.6 0.4 C -3 -3.5 3 -3.7 3.7 0 C 4 2.8 0.7 4.2 -1.9 2.7 C -3.2 1.8 -2.3 -1.2 0.6 -1.1"
          fill="none" stroke="${pal.stroke}" stroke-width="0.95"/>
    <!-- Soft petal-rim catchlights -->
    <path d="M -9 -6 C -5 -9.5 1 -10 5 -8 M -4.8 -3.4 C -1.6 -5.6 2.8 -5.2 4.8 -2.8 M -8 4.2 C -6 7.4 -2 8.4 2 7.8"
          fill="none" stroke="${pal.hi}" stroke-width="1.15" opacity="0.82"/>
  </g>`;
}

/** Dainty painted garden rosebud with pointed green calyx sepals. */
function roseBudMarkup(cx: number, cy: number, rot = 0, scale = 1, tone: 'pink' | 'coral' = 'coral'): string {
  const fill = tone === 'coral' ? '#EE8582' : '#EE88A0';
  const hi = tone === 'coral' ? '#FFDED6' : '#FFE4EC';
  const stroke = tone === 'coral' ? '#6E262E' : '#6A2337';
  return `<g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${rot}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M -5 5 C -8 -2 -4 -10 0 -11 C 4 -10 8 -2 5 5 Z" fill="${fill}" stroke="${stroke}" stroke-width="0.95"/>
    <path d="M -2 -8 C 0 -5 2 -2 1 3" fill="none" stroke="${hi}" stroke-width="1.1" opacity="0.8"/>
    <path d="M -6 4 C -3 9 3 9 6 4 C 2 5 0 2 0 1 C 0 2 -2 5 -6 4 Z" fill="#5D8442" stroke="#344C24" stroke-width="0.9"/>
    <path d="M 0 8 L 0 15" stroke="#537A42" stroke-width="1.4"/>
  </g>`;
}

/** Delicate tonal baroque damask tile pattern for wallpapers & claret velvet curtain. */
function brocadeDamaskPattern(id: string, strokeCol: string, fillCol: string, opacity = 0.28): string {
  return `
  <pattern id="${id}" width="64" height="76" patternUnits="userSpaceOnUse">
    <g fill="none" stroke="${strokeCol}" stroke-width="1.15" opacity="${opacity}">
      <path d="M32 5 C40 15 48 25 48 38 C48 51 40 61 32 71 C24 61 16 51 16 38 C16 25 24 15 32 5 Z"/>
      <path d="M32 16 C37 24 41 31 41 38 C41 45 37 52 32 60 C27 52 23 45 23 38 C23 31 27 24 32 16 Z" fill="${fillCol}" fill-opacity="0.36"/>
      <path d="M15 38 C8 31 4 34 7 40 C10 44 14 42 15 38 Z M49 38 C56 31 60 34 57 40 C54 44 50 42 49 38 Z"/>
      <path d="M0 0 C8 10 14 20 14 31 M64 0 C56 10 50 20 50 31 M0 76 C8 66 14 56 14 45 M64 76 C56 66 50 56 50 45"/>
      <circle cx="32" cy="38" r="3" fill="${fillCol}" fill-opacity="0.52"/>
      <circle cx="32" cy="10" r="1.9" fill="${strokeCol}"/>
      <circle cx="32" cy="66" r="1.9" fill="${strokeCol}"/>
    </g>
  </pattern>`;
}

/** Refined hand-painted Delft blue-and-white porcelain ginger vase (base at local y=0, neck y=-52). */
function delftVaseMarkup(p: string, cx: number, baseY: number, scale = 1): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(baseY)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(0, 1.5, 25, 5, 0.28)}
    <!-- Foot ring & bulbous porcelain body -->
    <ellipse cx="0" cy="-1" rx="16.5" ry="3.5" fill="#CFC4B6" stroke="${INK_TEAL}" stroke-width="1.6"/>
    <path d="M -14 -52 L 14 -52 C 31 -37 31 -12 16 0 L -16 0 C -31 -12 -31 -37 -14 -52 Z"
          fill="url(#${p}-porcelain)" stroke="${INK_TEAL}" stroke-width="1.9"/>
    <ellipse cx="0" cy="-52" rx="15" ry="4" fill="#EFE6D5" stroke="${INK_TEAL}" stroke-width="1.5"/>
    <!-- Delicate hand-painted Delft cobalt floral sprig & scrollwork -->
    <g fill="none" stroke="#4D71AD" stroke-width="1.3" opacity="0.86">
      <path d="M -14 -45 Q 0 -41 14 -45" stroke-dasharray="3 2.5"/>
      <path d="M -19 -28 C -10 -34 -2 -26 0 -14 C 2 -26 10 -34 19 -28"/>
      <path d="M -16 -12 C -8 -18 8 -18 16 -12"/>
    </g>
    <g fill="#5A7EB8" stroke="#365184" stroke-width="0.65" opacity="0.85">
      <path d="M 0 -35 C 4 -31 4 -24 0 -20 C -4 -24 -4 -31 0 -35 Z"/>
      <path d="M -14 -24 C -10 -28 -5 -26 -4 -20 C -9 -19 -13 -21 -14 -24 Z"/>
      <path d="M 14 -24 C 10 -28 5 -26 4 -20 C 9 -19 13 -21 14 -24 Z"/>
      <path d="M -16 -14 C -11 -15 -7 -11 -8 -7 C -13 -8 -16 -11 -16 -14 Z"/>
      <path d="M 16 -14 C 11 -15 7 -11 8 -7 C 13 -8 16 -11 16 -14 Z"/>
      <circle cx="-8" cy="-35" r="2.2"/><circle cx="8" cy="-35" r="2.2"/>
      <circle cx="0" cy="-10" r="2.4"/>
    </g>
    <!-- Soft porcelain glaze reflection -->
    <path d="M -16 -41 C -23 -30 -23 -18 -14 -8" fill="none" stroke="#FFFFFF" stroke-width="3.2" opacity="0.72"/>
    <path d="M 17 -36 C 21 -28 21 -20 17 -12" fill="none" stroke="#D2DEE8" stroke-width="1.8" opacity="0.5"/>
  </g>`;
}

/** Crisp 3D storybook piano keyboard with subtle shading between ivory keys & beveled ebony sharps. */
function pianoKeyboardMarkup(x: number, y: number, w: number, h: number, keyCount = 24): string {
  const kw = w / keyCount;
  const lines: string[] = [];
  const blacks: string[] = [];
  for (let i = 1; i < keyCount; i += 1) {
    const kx = round2(x + i * kw);
    lines.push(`<line x1="${kx}" y1="${y}" x2="${kx}" y2="${round2(y + h)}" stroke="#8C7762" stroke-width="0.9"/>`);
  }
  for (let i = 0; i < keyCount - 1; i += 1) {
    const mod = i % 7;
    if (mod !== 2 && mod !== 6) {
      const bx = round2(x + (i + 0.62) * kw);
      const bw = round2(kw * 0.72);
      const bh = round2(h * 0.58);
      blacks.push(
        `<rect x="${bx}" y="${y}" width="${bw}" height="${bh}" rx="1.1" fill="#231D20" stroke="#110E10" stroke-width="0.6"/>` +
          `<line x1="${round2(bx + 1.4)}" y1="${round2(y + 1.4)}" x2="${round2(bx + 1.4)}" y2="${round2(y + bh - 2)}" stroke="#74696E" stroke-width="0.8" opacity="0.74"/>`,
      );
    }
  }
  return `
  <g>
    <rect x="${x}" y="${round2(y - 2.6)}" width="${w}" height="3.2" fill="#8E222B"/>
    <rect x="${x}" y="${y}" width="${w}" height="${round2(h + 3)}" rx="1.5" fill="#DFD1B8" stroke="${INK_DEEP}" stroke-width="1.6"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.2" fill="#FFFDF4" stroke="${INK_DEEP}" stroke-width="1.4"/>
    ${lines.join('')}
    ${blacks.join('')}
  </g>`;
}

/** Delicate open illuminated cream sheet music booklet with fine sepia staves & airy classical music notes. */
function openSheetMusicMarkup(p: string, tx: number, ty: number, scale = 1): string {
  const stavesL = [19, 23, 27, 36, 40, 44, 53, 57, 61]
    .map((sy) => `<line x1="16" y1="${sy}" x2="62" y2="${sy + 2}" stroke="#A48660" stroke-width="0.72" opacity="0.66"/>`)
    .join('');
  const stavesR = [19, 23, 27, 36, 40, 44, 53, 57, 61]
    .map((sy) => `<line x1="78" y1="${sy + 2}" x2="124" y2="${sy}" stroke="#A48660" stroke-width="0.72" opacity="0.66"/>`)
    .join('');

  return `
  <g transform="translate(${round2(tx)} ${round2(ty)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 4 74 L 16 10 L 70 15 L 124 10 L 136 74 C 104 68 84 70 70 78 C 56 70 36 68 4 74 Z" fill="#1F120A" opacity="0.32" transform="translate(2 4)"/>
    <path d="M 0 74 L 12 8 L 70 13 L 128 8 L 140 74 C 106 67 86 69 70 78 C 54 69 34 67 0 74 Z"
          fill="#E8D2A8" stroke="${INK}" stroke-width="1.8"/>
    <path d="M 4 69 L 14 7 Q 42 5 70 14 L 70 74 Q 40 65 4 69 Z"
          fill="url(#${p}-page-l)" stroke="${INK_SOFT}" stroke-width="1.4"/>
    <path d="M 136 69 L 126 7 Q 98 5 70 14 L 70 74 Q 100 65 136 69 Z"
          fill="url(#${p}-page-r)" stroke="${INK_SOFT}" stroke-width="1.4"/>
    <line x1="70" y1="14" x2="70" y2="74" stroke="#8C6C44" stroke-width="1.6" opacity="0.72"/>
    ${stavesL}
    ${stavesR}
    <!-- Fine hand-inked sepia notes & beams -->
    <g fill="#6E5134" stroke="#6E5134" stroke-width="0.72" opacity="0.82">
      <circle cx="24" cy="24" r="1.25"/><line x1="25.1" y1="24" x2="25.1" y2="17"/>
      <circle cx="33" cy="22" r="1.25"/><line x1="34.1" y1="22" x2="34.1" y2="16"/>
      <line x1="25.1" y1="17" x2="34.1" y2="16" stroke-width="1.35"/>
      <circle cx="46" cy="26" r="1.25"/><line x1="47.1" y1="26" x2="47.1" y2="19"/>
      <circle cx="28" cy="42" r="1.25"/><line x1="29.1" y1="42" x2="29.1" y2="35"/>
      <circle cx="42" cy="40" r="1.25"/><line x1="43.1" y1="40" x2="43.1" y2="34"/>
      <line x1="29.1" y1="35" x2="43.1" y2="34" stroke-width="1.35"/>
      <circle cx="52" cy="59" r="1.25"/><line x1="53.1" y1="59" x2="53.1" y2="52"/>
      <circle cx="88" cy="25" r="1.25"/><line x1="89.1" y1="25" x2="89.1" y2="18"/>
      <circle cx="99" cy="23" r="1.25"/><line x1="100.1" y1="23" x2="100.1" y2="17"/>
      <line x1="89.1" y1="18" x2="100.1" y2="17" stroke-width="1.35"/>
      <circle cx="112" cy="26" r="1.25"/><line x1="113.1" y1="26" x2="113.1" y2="19"/>
      <circle cx="92" cy="43" r="1.25"/><line x1="93.1" y1="43" x2="93.1" y2="36"/>
      <circle cx="107" cy="40" r="1.25"/><line x1="108.1" y1="40" x2="108.1" y2="33"/>
      <circle cx="98" cy="58" r="1.25"/><line x1="99.1" y1="58" x2="99.1" y2="51"/>
    </g>
  </g>`;
}

/* ============================================================================
 * 1. Architectural Shell (Left Sunlit Arched Window) & Carved Oak Frame
 * ========================================================================== */

const musicRoomShell: SvgAssetDef = {
  id: 'music-room-shell',
  name: 'Music room shell',
  ariaLabel: 'Recital music room architecture with tall sunlit arched honey-oak garden window',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 6101)}
    ${linGrad('{{id}}-sky', [[0, '#C5DCF0'], [0.32, '#E9F2EC'], [0.64, '#FCF6D6'], [0.86, '#E4EFAF'], [1, '#C9DF94']], 0, 0, 0.18, 1)}
    ${radGrad('{{id}}-sun', [[0, '#FFFEE8', 0.92], [0.54, '#FFF6C8', 0.34], [1, '#FFF6C8', 0]], 0.48, 0.36, 0.62)}
    ${linGrad('{{id}}-pane-glint', [[0, '#FFFFFF', 0.34], [0.5, '#FFFFFF', 0.1], [1, '#FFFFFF', 0]], 0, 0, 1, 1)}
    <clipPath id="{{id}}-win-clip">
      <path d="M 86 462 L 86 226 C 86 154 120 120 162 120 C 204 120 236 154 236 226 L 236 462 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-window-left" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 74 474 L 254 474 L 254 494 L 74 494 Z" fill="#2A1214" opacity="0.24"/>
    <path d="M 78 466 L 78 226 C 78 146 116 110 162 110 C 208 110 246 146 246 226 L 246 466 Z"
          fill="#2A1412" opacity="0.2" transform="translate(4 4)"/>

    <!-- Carved honey-oak arched window casing -->
    <path d="M 74 468 L 74 226 C 74 144 114 108 162 108 C 210 108 248 144 248 226 L 248 468 Z"
          fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M 74 468 L 74 226 C 74 144 114 108 162 108 C 210 108 248 144 248 226 L 248 468 Z"
          fill="url(#{{id}}-wg-v)" opacity="0.48"/>
    <path d="M 80 462 L 80 226 C 80 150 118 114 162 114 C 206 114 242 150 242 226 L 242 462"
          fill="none" stroke="#FCE7B2" stroke-width="1.6" opacity="0.74"/>

    <!-- Sunlit garden foliage & pastel morning sky clipped inside panes -->
    <g id="{{id}}-garden-vista" clip-path="url(#{{id}}-win-clip)">
      <rect x="82" y="116" width="158" height="350" fill="url(#{{id}}-sky)"/>
      <rect x="82" y="116" width="158" height="350" fill="url(#{{id}}-sun)"/>
      <!-- Soft pastel morning clouds -->
      <path d="M 96 184 C 110 172 134 174 146 182 C 158 176 176 180 184 188 C 162 194 116 194 96 184 Z" fill="#FFFFFF" opacity="0.62"/>
      <!-- Soft sunlit garden tree canopy & meadow -->
      <path d="M 82 322 C 112 302 146 312 178 296 C 204 286 226 296 240 310 L 240 466 L 82 466 Z" fill="#C9DF94" opacity="0.72"/>
      <path d="M 82 384 C 118 364 164 374 202 356 C 222 350 234 358 240 368 L 240 466 L 82 466 Z" fill="#9EC364" opacity="0.74"/>
      <!-- Lush climbing backlit garden ivy vines framing window panes -->
      <path d="M 94 152 C 116 194 104 248 122 304 C 132 342 114 394 126 448" fill="none" stroke="#6B8E3E" stroke-width="2" opacity="0.82"/>
      <path d="M 226 168 C 202 212 216 264 196 316 C 188 352 208 402 194 452" fill="none" stroke="#628436" stroke-width="2" opacity="0.82"/>
      ${[
        [108, 174, -28, 1.06, '#B4D66E'], [94, 214, -42, 1.02, '#CAE284'], [120, 248, 28, 1.0, '#96BD56'],
        [100, 286, -34, 1.04, '#BEDB78'], [124, 326, 26, 1.02, '#8EB750'], [102, 368, -28, 1.06, '#AED06A'],
        [124, 412, 24, 1.0, '#92B952'], [96, 440, -34, 0.96, '#C2DE7E'],
        [216, 186, 152, 1.04, '#C0DC7A'], [196, 226, 208, 1.0, '#98BF58'], [218, 266, 148, 1.04, '#CBE486'],
        [194, 310, 204, 1.0, '#90B852'], [218, 356, 156, 1.06, '#AED06C'], [196, 404, 212, 0.98, '#8AB24E'],
        [214, 442, 152, 0.96, '#BCD874'], [158, 156, 18, 0.92, '#D0E692'], [148, 204, -28, 0.9, '#B2D46E'],
      ]
        .map(
          ([lx, ly, rot, sc, fill]) =>
            `<path d="M 0 0 C 8 -8 19 -6 24 0 C 17 8 7 8 0 0 Z" transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})" fill="${fill}" stroke="#4E6D2B" stroke-width="1"/>`,
        )
        .join('\n      ')}
      <polygon points="86,154 164,120 236,246 236,316 86,210" fill="url(#{{id}}-pane-glint)"/>
    </g>

    <!-- Classic straight honey-oak cottage mullions (2 vertical × 4 horizontal) -->
    <g id="{{id}}-mullions">
      <rect x="132" y="122" width="7.5" height="340" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="1.45"/>
      <rect x="184" y="122" width="7.5" height="340" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="1.45"/>
      <rect x="86" y="198" width="150" height="7.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.45"/>
      <rect x="86" y="264" width="150" height="7.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.45"/>
      <rect x="86" y="330" width="150" height="7.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.45"/>
      <rect x="86" y="396" width="150" height="7.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.45"/>
      <line x1="134" y1="128" x2="134" y2="458" stroke="#FCE8B4" stroke-width="1.15" opacity="0.72"/>
      <line x1="186" y1="128" x2="186" y2="458" stroke="#FCE8B4" stroke-width="1.15" opacity="0.72"/>
    </g>

    <path d="M 86 462 L 86 226 C 86 154 120 120 162 120 C 204 120 236 154 236 226 L 236 462 Z"
          fill="none" stroke="${INK}" stroke-width="2.1"/>

    <!-- Projecting honey-oak window sill -->
    <g id="{{id}}-sill">
      <path d="M 66 460 L 258 460 L 262 472 L 62 472 Z" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.1"/>
      <rect x="66" y="471" width="192" height="11" rx="3" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="2"/>
      <line x1="72" y1="464.5" x2="252" y2="464.5" stroke="#FFF2C6" stroke-width="1.6" opacity="0.82"/>
    </g>
  </g>`,
};

const musicRoomShellOverlay: SvgAssetDef = {
  id: 'music-room-shell-overlay',
  name: 'Music room oak arch frame',
  ariaLabel: 'Carved honey-oak storybook recital room doorway frame with botanical scrolls and floor sill',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}'),
};

/* ============================================================================
 * 2. Wallpapers & Floorboards
 * ========================================================================== */

const musicRoomWallClaret: SvgAssetDef = {
  id: 'music-room-wall-claret',
  name: 'Claret damask wallpaper',
  ariaLabel: 'Rich claret crimson damask striped recital wallpaper bathed in warm golden floor-lamp glow',
  viewBox: '0 0 920 580',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-claret', [[0, '#9F2836'], [0.42, '#8A202D'], [0.82, '#701824'], [1, '#58121C']], 0, 0, 0.14, 1)}
    ${radGrad('{{id}}-lamp-wash', [[0, '#FFE496', 0.42], [0.44, '#E87E58', 0.18], [1, '#440C14', 0.22]], 0.78, 0.34, 0.58)}
    ${linGrad('{{id}}-top-ao', [[0, '#380910', 0.32], [0.22, '#380910', 0.08], [1, '#380910', 0]], 0, 0, 0, 1)}
    <pattern id="{{id}}-stripes" width="64" height="64" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="26" height="64" fill="#5C121D" opacity="0.34"/>
      <line x1="26" y1="0" x2="26" y2="64" stroke="#BE4450" stroke-width="1" opacity="0.4"/>
      <line x1="63.5" y1="0" x2="63.5" y2="64" stroke="#BE4450" stroke-width="1" opacity="0.4"/>
    </pattern>
    ${brocadeDamaskPattern('{{id}}-damask', '#C24654', '#5A111C', 0.44)}
    ${velvetToothPattern('{{id}}-tooth', '#EB7880', '#3E0B14', 6201)}
  </defs>
  <g id="{{id}}-claret-wall">
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-claret)"/>
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-stripes)"/>
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-damask)"/>
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-tooth)" opacity="0.72"/>
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-lamp-wash)"/>
    <rect x="0" y="0" width="920" height="156" fill="url(#{{id}}-top-ao)"/>
  </g>`,
};

const musicRoomWallPeacock: SvgAssetDef = {
  id: 'music-room-wall-peacock',
  name: 'Peacock rose wallpaper',
  ariaLabel: 'Deep peacock-teal damask wallpaper painted with lush climbing coral and blush garden rose vines',
  viewBox: '0 0 920 580',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-peacock', [[0, '#3C6A7B'], [0.46, '#2F5768'], [0.85, '#244554'], [1, '#1B3643']], 0, 0, 0.12, 1)}
    ${radGrad('{{id}}-glow', [[0, '#6293A3', 0.24], [0.6, '#2E5666', 0.04], [1, '#152B36', 0.3]], 0.48, 0.42, 0.62)}
    ${brocadeDamaskPattern('{{id}}-damask', '#4E8092', '#193542', 0.4)}
    ${paperToothPattern('{{id}}-tooth', '#A0C6D2', '#122731', 6229, 0.2, 0.18)}
  </defs>
  <g id="{{id}}-peacock-wall" stroke-linecap="round" stroke-linejoin="round">
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-peacock)"/>
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-damask)"/>
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-tooth)"/>
    <rect x="0" y="0" width="920" height="580" fill="url(#{{id}}-glow)"/>

    <!-- Lush English garden trailing rose vines framing upper arch, above upright piano & down right arch! -->
    <g id="{{id}}-rose-vines">
      <!-- Sweeping organic green rose branches & delicate tendrils -->
      <g fill="none" stroke="#5D844C" stroke-width="3.2">
        <!-- Left-top blooming rose arch above upright piano -->
        <path d="M 248 24 C 282 72 326 116 382 146 C 414 162 440 174 468 188"/>
        <path d="M 332 108 C 362 82 396 58 434 26"/>
        <path d="M 284 74 C 266 106 254 134 246 168"/>
        <path d="M 358 134 C 334 162 316 184 300 206"/>
        <!-- Upper center-right garland sweeping behind gilt painting -->
        <path d="M 556 32 C 624 44 696 64 764 114 C 818 156 864 218 896 296 C 906 324 912 352 914 384"/>
        <path d="M 654 56 C 698 38 746 30 792 22"/>
        <path d="M 754 108 C 794 96 832 82 868 62"/>
        <path d="M 814 164 C 846 164 878 154 906 138"/>
        <path d="M 862 226 C 836 244 820 264 808 286"/>
      </g>

      <!-- Rich clusters of olive-emerald serrated garden rose leaves -->
      <g fill="#6E9450" stroke="#334B24" stroke-width="1.05">
        ${[
          // Left-top rose arch foliage
          [260, 44, -36, 1.15], [278, 64, 24, 1.1], [296, 86, -28, 1.18], [262, 108, -118, 1.05],
          [246, 138, -76, 1.0], [312, 114, 34, 1.15], [346, 134, -22, 1.12], [326, 162, 144, 1.06],
          [378, 152, 26, 1.14], [412, 174, -18, 1.08], [442, 184, 30, 1.0], [358, 78, -32, 1.15],
          [388, 56, 20, 1.08], [414, 38, -24, 1.0], [312, 54, -108, 1.04], [386, 114, -46, 1.02],
          // Center-right garland foliage
          [582, 38, -18, 1.06], [622, 48, 22, 1.1], [666, 62, -26, 1.14], [706, 44, -34, 1.08],
          [746, 32, 18, 1.02], [716, 84, 28, 1.18], [752, 114, -24, 1.15], [790, 96, -30, 1.1],
          [828, 82, 20, 1.04], [782, 144, 32, 1.18], [818, 168, -20, 1.16], [858, 154, -24, 1.08],
          // Right descending arch foliage behind gramophone
          [842, 204, 36, 1.15], [872, 236, -26, 1.14], [834, 256, 148, 1.04], [886, 276, 30, 1.12],
          [898, 318, -28, 1.06], [882, 348, 142, 1.0], [906, 368, 24, 0.96],
        ]
          .map(
            ([lx, ly, rot, sc]) =>
              `<path d="M 0 0 C 9 -8 21 -7 27 0 C 19 8 8 9 0 0 Z" transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})"/>`,
          )
          .join('\n        ')}
      </g>

      <!-- Full hand-painted blooming coral, pink & blush storybook cabbage roses + dainty buds -->
      ${storybookRoseMarkup(334, 118, 1.62, 'coral', true)}
      ${storybookRoseMarkup(404, 158, 1.16, 'pink', true)}
      ${storybookRoseMarkup(276, 66, 0.94, 'blush', false)}
      ${roseBudMarkup(250, 152, -142, 1.05, 'coral')}
      ${roseBudMarkup(414, 72, 32, 1.0, 'pink')}
      ${roseBudMarkup(314, 186, -135, 0.95, 'coral')}

      ${storybookRoseMarkup(628, 52, 1.12, 'coral', true)}
      ${storybookRoseMarkup(494, 62, 0.94, 'blush', true)}
      ${storybookRoseMarkup(756, 98, 1.54, 'pink', true)}
      ${roseBudMarkup(702, 64, 18, 0.98, 'pink')}
      ${roseBudMarkup(724, 138, -148, 1.05, 'coral')}
      ${roseBudMarkup(828, 72, 28, 0.95, 'pink')}

      ${storybookRoseMarkup(854, 186, 1.56, 'coral', true)}
      ${storybookRoseMarkup(890, 266, 1.06, 'pink', true)}
      ${roseBudMarkup(886, 336, 162, 1.02, 'coral')}
      ${roseBudMarkup(822, 246, -130, 0.92, 'pink')}
    </g>
  </g>`,
};

const musicRoomFloorOak: SvgAssetDef = {
  id: 'music-room-floor-oak',
  name: 'Recital oak floorboards',
  ariaLabel: 'Polished warm honey-oak recital floorboards with molded skirting board',
  viewBox: '0 0 920 160',
  group: 'room-support',
  body: (() => {
    const r = seededRng(6301);
    const plankYs = [18, 40, 64, 90, 118, 146, 160];
    const fills = ['#B97E46', '#C68B50', '#AE733E', '#CA9056', '#BA7E46', '#AA6F3C'];
    const planks: string[] = [];
    for (let row = 0; row < plankYs.length - 1; row += 1) {
      const y0 = plankYs[row]!;
      const y1 = plankYs[row + 1]!;
      const h = y1 - y0;
      planks.push(`<rect x="0" y="${y0}" width="920" height="${h}" fill="${fills[row % fills.length]!}"/>`);
      for (let g = 0; g < 3; g += 1) {
        const gy = round2(y0 + 3 + (g + 0.5) * ((h - 6) / 3));
        const wave = round2((r() - 0.5) * 3);
        planks.push(
          `<path d="M 0 ${gy} Q 230 ${round2(gy + wave)} 460 ${gy} T 920 ${round2(gy - wave * 0.6)}" fill="none" stroke="#7A4820" stroke-width="0.95" opacity="${round2(0.18 + r() * 0.14)}"/>`,
        );
      }
      const jBase = (row * 164 + 104) % 250;
      for (let jx = jBase; jx < 900; jx += 248) {
        const x = round2(jx + (r() - 0.5) * 22);
        planks.push(`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="#683B1A" stroke-width="1.35" opacity="0.65"/>`);
        planks.push(`<circle cx="${round2(x - 6)}" cy="${round2(y0 + h * 0.35)}" r="1.1" fill="#683B1A" opacity="0.58"/>`);
        planks.push(`<circle cx="${round2(x - 6)}" cy="${round2(y0 + h * 0.72)}" r="1.1" fill="#683B1A" opacity="0.58"/>`);
      }
      planks.push(`<line x1="0" y1="${round2(y0 + 1.4)}" x2="920" y2="${round2(y0 + 1.4)}" stroke="#EDC58D" stroke-width="1.15" opacity="0.46"/>`);
      planks.push(`<line x1="0" y1="${y1}" x2="920" y2="${y1}" stroke="#683B1A" stroke-width="1.45" opacity="0.72"/>`);
    }
    return `
    <defs>
      ${linGrad('{{id}}-skirt', [[0, '#DDA366'], [0.35, '#BF8246'], [0.8, '#985E2B'], [1, '#73421C']], 0, 0, 0, 1)}
      ${radGrad('{{id}}-sheen', [[0, '#FFF5D2', 0.24], [0.65, '#FFE8B0', 0.08], [1, '#FFE8B0', 0]], 0.5, 0.45, 0.56)}
      ${linGrad('{{id}}-top-ao', [[0, '#3D1B08', 0.38], [0.42, '#3D1B08', 0.1], [1, '#3D1B08', 0]], 0, 0, 0, 1)}
      ${paperToothPattern('{{id}}-tooth', '#FFF0C6', '#56290D', 6323, 0.16, 0.15)}
    </defs>
    <g id="{{id}}-floor">
      ${planks.join('\n      ')}
      <rect x="0" y="18" width="920" height="142" fill="url(#{{id}}-tooth)" opacity="0.72"/>
      <rect x="0" y="18" width="920" height="142" fill="url(#{{id}}-sheen)"/>
      <rect x="0" y="18" width="920" height="24" fill="url(#{{id}}-top-ao)"/>
      <rect x="0" y="0" width="920" height="18" fill="url(#{{id}}-skirt)" stroke="${INK}" stroke-width="1.6"/>
      <line x1="0" y1="3.5" x2="920" y2="3.5" stroke="#F8D89E" stroke-width="1.35" opacity="0.75"/>
      <line x1="0" y1="13" x2="920" y2="13" stroke="#6E3E1B" stroke-width="1.15" opacity="0.56"/>
    </g>`;
  })(),
};

/* ============================================================================
 * 3. Ornate Carved Baroque Gilt Pastoral Landscape Painting (`0 0 226 138`)
 * ========================================================================== */

const musicRoomPaintingLandscape: SvgAssetDef = {
  id: 'music-room-painting-landscape',
  name: 'Gilt pastoral landscape',
  ariaLabel: 'Carved baroque gold-scroll framed pastoral landscape painting of misty purple mountains, sunlit hills, and a calm blue valley river',
  viewBox: '0 0 226 138',
  anchor: { x: 113, y: 69 },
  group: 'room-support',
  body: (() => {
    const outer =
      'M 22 13 C 42 15 74 14 96 11 C 104 4 122 4 130 11 C 152 14 184 15 204 13 C 216 9 224 16 218 28 C 216 46 218 58 220 69 C 218 80 216 92 218 110 C 224 122 216 129 204 125 C 184 123 152 124 130 127 C 122 134 104 134 96 127 C 74 124 42 123 22 125 C 10 129 2 122 8 110 C 10 92 8 80 6 69 C 8 58 10 46 8 28 C 2 16 10 9 22 13 Z';
    return `
    <defs>
      ${linGrad('{{id}}-gold', [[0, '#FFF1B2'], [0.24, '#ECC05C'], [0.58, '#CE9030'], [0.88, '#A96B1D'], [1, '#824C12']], 0, 0, 0.22, 1)}
      ${linGrad('{{id}}-sky', [[0, '#AFC8E2'], [0.38, '#DEDCE2'], [0.72, '#FBE6C8'], [1, '#FAD2B0']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-mtn-far', [[0, '#9694B8'], [0.6, '#B4B0CE'], [1, '#CDC8DC']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-mtn-near', [[0, '#7274A0'], [0.55, '#8E8EB8'], [1, '#AEAAD0']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-hill', [[0, '#B4C46A'], [0.55, '#8DA854'], [1, '#63803E']], 0, 0, 0.3, 1)}
      ${paperToothPattern('{{id}}-tooth', '#FFF8E6', '#5A3A20', 6401, 0.18, 0.16)}
      <clipPath id="{{id}}-canvas">
        <rect x="24" y="23" width="178" height="92" rx="2.5"/>
      </clipPath>
    </defs>
    <g id="{{id}}-painting" stroke-linecap="round" stroke-linejoin="round">
      <!-- Soft wall shadow -->
      <path d="${outer}" transform="translate(3 5)" fill="#240D0E" opacity="0.34"/>
      <!-- Carved baroque scrolled gilt frame -->
      <path d="${outer}" fill="url(#{{id}}-gold)" stroke="${INK}" stroke-width="2.1"/>
      <!-- Sculpted corner acanthus scrolls & top/bottom cartouche reliefs -->
      <g fill="none" stroke="#8C5314" stroke-width="1.35" opacity="0.72">
        <path d="M 100 13 C 106 8 120 8 126 13 M 106 125 C 110 129 116 129 120 125"/>
        <path d="M 12 24 C 12 16 18 14 26 17 M 214 24 C 214 16 208 14 200 17"/>
        <path d="M 12 114 C 12 122 18 124 26 121 M 214 114 C 214 122 208 124 200 121"/>
        <path d="M 40 16 L 90 16 M 136 16 L 186 16 M 40 122 L 90 122 M 136 122 L 186 122"/>
      </g>
      <path d="M 24 14 C 46 16 82 15 113 8 C 144 15 180 16 202 14" fill="none" stroke="#FFF8D4" stroke-width="1.6" opacity="0.88"/>
      <circle cx="15" cy="18" r="3.4" fill="#FCE59B" stroke="${INK_SOFT}" stroke-width="0.9"/>
      <circle cx="211" cy="18" r="3.4" fill="#FCE59B" stroke="${INK_SOFT}" stroke-width="0.9"/>
      <circle cx="15" cy="120" r="3.4" fill="#E2AE4E" stroke="${INK_SOFT}" stroke-width="0.9"/>
      <circle cx="211" cy="120" r="3.4" fill="#E2AE4E" stroke="${INK_SOFT}" stroke-width="0.9"/>
      <rect x="20" y="19" width="186" height="100" rx="3.5" fill="#A66A1E" stroke="${INK}" stroke-width="1.5"/>

      <!-- Dreamy pastel watercolor/colored-pencil pastoral river-valley painting -->
      <g clip-path="url(#{{id}}-canvas)">
        <rect x="24" y="23" width="178" height="92" fill="url(#{{id}}-sky)"/>
        <!-- Billowy peach-cream sunlit cumulus clouds -->
        <path d="M 32 54 C 40 42 54 40 66 46 C 76 38 96 38 106 48 C 118 44 134 46 140 54 C 114 60 60 60 32 54 Z" fill="#FFF9EC" opacity="0.84"/>
        <path d="M 116 48 C 128 36 150 32 164 42 C 176 36 194 40 204 50 C 186 58 138 56 116 48 Z" fill="#FFF4DE" opacity="0.82"/>
        <path d="M 46 56 C 68 58 110 58 134 55" fill="none" stroke="#D8C8D4" stroke-width="2" opacity="0.45"/>
        <!-- Misty distant lavender peaks -->
        <path d="M 24 80 C 44 68 60 64 78 72 C 98 60 116 50 134 62 C 154 52 174 44 202 58 L 202 115 L 24 115 Z" fill="url(#{{id}}-mtn-far)"/>
        <!-- Mid-distance soft purple-blue mountain ridge -->
        <path d="M 88 84 C 108 70 124 62 142 70 C 160 60 176 54 202 66 L 202 104 L 88 104 Z" fill="url(#{{id}}-mtn-near)" opacity="0.84"/>
        <!-- Sunlit rolling olive-golden valley hills -->
        <path d="M 24 76 C 54 68 84 74 114 84 C 146 74 176 76 202 82 L 202 115 L 24 115 Z" fill="url(#{{id}}-hill)"/>
        <path d="M 24 90 C 60 82 96 88 132 94 C 164 88 186 90 202 94 L 202 115 L 24 115 Z" fill="#829F4C" opacity="0.72"/>
        <!-- Calm reflective sky-blue winding valley river / lake -->
        <path d="M 104 86 C 96 92 126 96 164 100 C 182 102 194 104 202 106 L 202 113 C 166 113 116 112 86 104 C 106 98 92 92 104 86 Z"
              fill="#B9D8EE" opacity="0.9"/>
        <path d="M 102 103 L 154 104 M 120 107 L 176 108" stroke="#FFF9E6" stroke-width="1.2" opacity="0.78"/>
        <!-- Painterly wooded hills & stippled cottage foliage on left & right banks -->
        <path d="M 24 94 C 30 78 44 74 52 84 C 60 76 74 80 78 92 C 84 86 94 90 96 100 L 24 104 Z" fill="#527436"/>
        <path d="M 152 92 C 158 78 172 74 180 82 C 188 72 198 74 202 84 L 202 102 L 152 102 Z" fill="#527436"/>
        <path d="M 32 90 C 40 82 48 84 54 90 M 162 88 C 170 80 180 82 188 88" fill="none" stroke="#8EB054" stroke-width="2.2" opacity="0.68"/>
        <path d="M 24 104 Q 108 99 202 108 L 202 115 L 24 115 Z" fill="#6D8D42"/>
        <rect x="24" y="23" width="178" height="92" fill="url(#{{id}}-tooth)" opacity="0.72"/>
        <rect x="24" y="23" width="178" height="5" fill="#3B1A08" opacity="0.18"/>
      </g>
      <rect x="24" y="23" width="178" height="92" rx="2.5" fill="none" stroke="${INK}" stroke-width="1.5"/>
    </g>`;
  })(),
};

/* ============================================================================
 * 4. Window Curtains (`music-room-curtain-velvet` & `music-room-curtain-open`)
 * ========================================================================== */

const musicRoomCurtainVelvet: SvgAssetDef = {
  id: 'music-room-curtain-velvet',
  name: 'Claret velvet curtain',
  ariaLabel: 'Theatrical swept crimson-claret damask velvet curtain gathered with a braided gold rope and plump bullion tassel',
  viewBox: '0 0 254 618',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-velvet', [[0, '#5E111D'], [0.16, '#C43544'], [0.34, '#7E1A28'], [0.54, '#D24652'], [0.74, '#8A1E2C'], [0.9, '#B83440'], [1, '#520E19']], 0, 0, 1, 0.25)}
    ${linGrad('{{id}}-gold', [[0, '#FFF6C4'], [0.35, '#ECC258'], [0.78, '#BD8322'], [1, '#7A4C10']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-tassel-orb', [[0, '#FFF8CC'], [0.4, '#ECC052'], [0.85, '#B87C1E'], [1, '#724610']], 0.35, 0.3, 0.72)}
    ${brocadeDamaskPattern('{{id}}-damask', '#540E1A', '#E2626B', 0.36)}
    ${velvetToothPattern('{{id}}-vtooth', '#F2828A', '#3D0A13', 6501)}
    <clipPath id="{{id}}-drape-clip">
      <path d="M 0 0 L 246 0 C 210 112 164 206 94 276 C 118 372 134 478 130 594 C 108 606 90 594 70 604 C 46 614 22 602 0 596 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-velvet-curtain" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 8 8 L 250 8 C 214 118 168 212 102 280 C 126 376 142 480 138 598 L 8 598 Z"
          fill="#26080D" opacity="0.28"/>

    <g clip-path="url(#{{id}}-drape-clip)">
      <rect x="-4" y="-4" width="258" height="620" fill="url(#{{id}}-velvet)"/>
      <rect x="-4" y="-4" width="258" height="620" fill="url(#{{id}}-damask)"/>
      <rect x="-4" y="-4" width="258" height="620" fill="url(#{{id}}-vtooth)" opacity="0.82"/>

      <g fill="none">
        <path d="M 32 4 C 32 104 28 192 22 272 C 32 374 36 482 32 604" stroke="#450B14" stroke-width="4.4" opacity="0.74"/>
        <path d="M 76 4 C 66 108 54 196 38 274 C 54 378 64 484 62 602" stroke="#450B14" stroke-width="4.2" opacity="0.74"/>
        <path d="M 126 4 C 106 112 82 198 58 276 C 78 380 94 484 92 600" stroke="#450B14" stroke-width="3.9" opacity="0.72"/>
        <path d="M 176 4 C 146 114 110 200 76 276 C 102 380 116 484 116 596" stroke="#450B14" stroke-width="3.6" opacity="0.7"/>
        <path d="M 220 4 C 184 114 142 202 88 276" stroke="#450B14" stroke-width="3.2" opacity="0.65"/>

        <path d="M 52 10 C 48 108 40 198 30 268 M 100 10 C 86 112 68 198 48 270 M 150 10 C 126 114 96 200 66 270 M 200 10 C 168 114 128 202 82 270"
              stroke="#F7959C" stroke-width="2.8" opacity="0.48"/>
        <path d="M 46 310 C 52 406 54 504 50 594 M 76 310 C 86 406 90 504 88 594 M 104 316 C 114 406 118 502 116 588"
              stroke="#F7959C" stroke-width="2.5" opacity="0.42"/>
      </g>
    </g>

    <path d="M 0 0 L 246 0 C 210 112 164 206 94 276 C 118 372 134 478 130 594 C 108 606 90 594 70 604 C 46 614 22 602 0 596 Z"
          fill="none" stroke="${INK_WINE}" stroke-width="2.3"/>

    <!-- Thick braided golden silk tieback rope & plump hanging bullion tassel -->
    <g id="{{id}}-tieback">
      <path d="M 0 218 C 34 256 66 274 100 274" fill="none" stroke="${INK_DEEP}" stroke-width="12.5"/>
      <path d="M 0 218 C 34 256 66 274 100 274" fill="none" stroke="url(#{{id}}-gold)" stroke-width="8"/>
      <path d="M 2 220 C 34 256 66 274 98 274" fill="none" stroke="#9B6414" stroke-width="2.4" stroke-dasharray="5 5"/>
      <g transform="translate(88 278)">
        <line x1="0" y1="-2" x2="0" y2="34" stroke="${INK_DEEP}" stroke-width="6.5"/>
        <line x1="0" y1="-2" x2="0" y2="34" stroke="url(#{{id}}-gold)" stroke-width="3.6"/>
        <circle cx="0" cy="38" r="10.5" fill="url(#{{id}}-tassel-orb)" stroke="${INK_DEEP}" stroke-width="1.9"/>
        <ellipse cx="0" cy="48" rx="9" ry="4" fill="url(#{{id}}-gold)" stroke="${INK_DEEP}" stroke-width="1.5"/>
        <path d="M -9 50 L 9 50 L 16 102 C 6 109 -6 109 -16 102 Z"
              fill="url(#{{id}}-gold)" stroke="${INK_DEEP}" stroke-width="2"/>
        <g stroke="#8F5B12" stroke-width="1.35" opacity="0.78">
          <line x1="-6" y1="53" x2="-11" y2="102"/><line x1="-2" y1="53" x2="-3.5" y2="105"/>
          <line x1="2" y1="53" x2="3.5" y2="105"/><line x1="6" y1="53" x2="11" y2="102"/>
        </g>
        <line x1="-4" y1="56" x2="-6" y2="98" stroke="#FFF8D2" stroke-width="1.5" opacity="0.68"/>
      </g>
    </g>
  </g>`,
};

const musicRoomCurtainOpen: SvgAssetDef = {
  id: 'music-room-curtain-open',
  name: 'Sunlit open window',
  ariaLabel: 'Unobstructed sunlit arched music room window casting soft morning sunbeams',
  viewBox: '0 0 254 618',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-ray', [[0, '#FFFBE0', 0.24], [0.55, '#FFF5C4', 0.1], [1, '#FFF5C4', 0]], 0, 0, 1, 0.85)}
    <filter id="{{id}}-blur" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>
  </defs>
  <g id="{{id}}-open-window-rays" filter="url(#{{id}}-blur)">
    <polygon points="48,144 192,102 252,324 148,412" fill="url(#{{id}}-ray)"/>
    <polygon points="42,276 184,234 248,452 132,520" fill="url(#{{id}}-ray)" opacity="0.72"/>
  </g>`,
};

/* ============================================================================
 * 5. Foreshortened Music Room Rugs (`0 0 864 108`, exact 1:1 with rug slot)
 * ========================================================================== */

const musicRoomRugPersian: SvgAssetDef = {
  id: 'music-room-rug-persian',
  name: 'Claret Persian rug',
  ariaLabel: 'Foreshortened woven rose-crimson, slate-blue, and warm gold heirloom floral Persian recital rug with cream fringes',
  viewBox: '0 0 864 108',
  anchor: { x: 432, y: 54 },
  group: 'room-support',
  body: (() => {
    const fringes: string[] = [];
    for (let i = 0; i <= 18; i += 1) {
      const t = i / 18;
      const ly = round2(15 + t * 78);
      const lx = round2(56 - t * 38);
      const rx = round2(808 + t * 38);
      fringes.push(`<line x1="${lx}" y1="${ly}" x2="${round2(lx - 13)}" y2="${round2(ly + 0.5)}" stroke="#F4E5C8" stroke-width="1.8" stroke-linecap="round"/>`);
      fringes.push(`<line x1="${lx}" y1="${round2(ly + 1.2)}" x2="${round2(lx - 12)}" y2="${round2(ly + 1.6)}" stroke="#9B8060" stroke-width="0.75" opacity="0.58"/>`);
      fringes.push(`<line x1="${rx}" y1="${ly}" x2="${round2(rx + 13)}" y2="${round2(ly + 0.5)}" stroke="#F4E5C8" stroke-width="1.8" stroke-linecap="round"/>`);
      fringes.push(`<line x1="${rx}" y1="${round2(ly + 1.2)}" x2="${round2(rx + 12)}" y2="${round2(ly + 1.6)}" stroke="#9B8060" stroke-width="0.75" opacity="0.58"/>`);
    }

    // Intricate Persian floral vine & lotus arabesque rosettes across the rose-crimson tapestry field
    const floralSprigs = [140, 224, 308, 556, 640, 724]
      .map(
        (mx, i) => `
      <g transform="translate(${mx} 54) scale(1 0.38)">
        <path d="M -38 0 C -26 -24 -12 -28 0 -18 C 12 -28 26 -24 38 0 C 26 24 12 28 0 18 C -12 28 -26 24 -38 0 Z"
              fill="#F2C88E" fill-opacity="0.34" stroke="#F8E2B4" stroke-width="1.8"/>
        <path d="M -26 0 Q -14 -16 0 -10 Q 14 -16 26 0 Q 14 16 0 10 Q -14 16 -26 0 Z"
              fill="${i % 2 === 0 ? '#506A8A' : '#CE6662'}" stroke="#FCE8BE" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="8" fill="#F2CA74" stroke="#8C2C34" stroke-width="1.2"/>
        <circle cx="-20" cy="-12" r="3.2" fill="#FBE5B2"/><circle cx="20" cy="-12" r="3.2" fill="#FBE5B2"/>
        <circle cx="-20" cy="12" r="3.2" fill="#FBE5B2"/><circle cx="20" cy="12" r="3.2" fill="#FBE5B2"/>
      </g>`,
      )
      .join('');

    // Woven border medallions along top & bottom guard stripes
    const borderDots: string[] = [];
    for (let x = 92; x <= 772; x += 28) {
      borderDots.push(`<ellipse cx="${x}" cy="24.5" rx="4.5" ry="1.8" fill="#F5D9A0" opacity="0.82"/>`);
      borderDots.push(`<ellipse cx="${x}" cy="82.5" rx="5.2" ry="2.1" fill="#F5D9A0" opacity="0.82"/>`);
    }

    return `
    <defs>
      ${linGrad('{{id}}-crimson', [[0, '#AF343E'], [0.48, '#CE5258'], [0.85, '#B23842'], [1, '#8E242E']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-cream', [[0, '#F5E4C4'], [0.55, '#E7CFA4'], [1, '#CEAF80']], 0, 0, 0, 1)}
      ${paperToothPattern('{{id}}-weave', '#FFF4DC', '#5E1820', 6601, 0.3, 0.24)}
    </defs>
    <g id="{{id}}-persian-rug" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="52,20 812,20 854,98 10,98" fill="#2A110C" opacity="0.28"/>
      <g id="{{id}}-fringe">${fringes.join('\n        ')}</g>
      <!-- Antique cream & rose-gold outer guard border -->
      <polygon points="56,14 808,14 846,92 18,92" fill="url(#{{id}}-cream)" stroke="${INK_WINE}" stroke-width="2.1"/>
      <polygon points="62,18 802,18 836,88 28,88" fill="#C24C52" stroke="#8C2832" stroke-width="1.2"/>
      <!-- Floral slate-indigo & antique-gold inner guard border -->
      <polygon points="69,21 795,21 827,85 37,85" fill="#4B6280" stroke="#F6DC9E" stroke-width="1.3"/>
      ${borderDots.join('\n      ')}
      <!-- Warm rose-crimson heirloom tapestry center field -->
      <polygon points="82,29 782,29 808,77 56,77" fill="url(#{{id}}-crimson)" stroke="#F6DC9E" stroke-width="1.5"/>
      <!-- Subtle continuous gold vine trellis behind rosettes -->
      <path d="M 96 54 Q 182 36 266 54 T 432 54 T 598 54 T 768 54" fill="none" stroke="#F8DFAA" stroke-width="1.4" opacity="0.45"/>
      <path d="M 96 54 Q 182 72 266 54 T 432 54 T 598 54 T 768 54" fill="none" stroke="#F8DFAA" stroke-width="1.4" opacity="0.45"/>
      ${floralSprigs}
      <!-- Ornate central stepped heirloom Persian lotus medallion -->
      <g transform="translate(432 54) scale(1 0.42)">
        <path d="M -104 0 C -76 -26 -38 -42 0 -46 C 38 -42 76 -26 104 0 C 76 26 38 42 0 46 C -38 42 -76 26 -104 0 Z"
              fill="#486080" stroke="#F9E2A8" stroke-width="2.4"/>
        <path d="M -72 0 C -50 -20 -24 -30 0 -32 C 24 -30 50 -20 72 0 C 50 20 24 30 0 32 C -24 30 -50 20 -72 0 Z"
              fill="#EFC77A" stroke="#9A2E38" stroke-width="1.8"/>
        <path d="M -38 0 Q -20 -16 0 -16 Q 20 -16 38 0 Q 20 16 0 16 Q -20 16 -38 0 Z"
              fill="#C6444C" stroke="#FFF2C8" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="8" fill="#FCE598"/>
      </g>
      <polygon points="56,14 808,14 846,92 18,92" fill="url(#{{id}}-weave)" opacity="0.82"/>
      <polygon points="56,14 808,14 846,92 18,92" fill="none" stroke="${INK_WINE}" stroke-width="2"/>
    </g>`;
  })(),
};

/** Continuous single-path scalloped stadium-oval contour generator (true one-piece scalloped wool rug!). */
function continuousScallopPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  lobes: number,
  ampX: number,
  ampY: number,
): string {
  // Build a super-smooth rounded-stadium perimeter so the rug fills the floor generously like 12-Music-Room.png Look B!
  const steps = lobes * 10;
  const pts: string[] = [];
  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const cosT = Math.cos(t);
    const sinT = Math.sin(t);
    // Super-ellipse exponent p=2.5 gives the lush pillowy rounded-rectangle-oval footprint of Look B!
    const sx = Math.sign(cosT) * Math.pow(Math.abs(cosT), 0.78);
    const sy = Math.sign(sinT) * Math.pow(Math.abs(sinT), 0.86);
    const wave = Math.abs(Math.sin(t * (lobes / 2)));
    const x = round2(cx + sx * (rx + wave * ampX));
    const y = round2(cy + sy * (ry + wave * ampY));
    pts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return `${pts.join(' ')} Z`;
}

const musicRoomRugScalloped: SvgAssetDef = {
  id: 'music-room-rug-scalloped',
  name: 'Rose scalloped rug',
  ariaLabel: 'Soft dusty-rose woven damask rug with a continuous pillowy scalloped cream braided outer border',
  viewBox: '0 0 864 108',
  anchor: { x: 432, y: 54 },
  group: 'room-support',
  body: (() => {
    const cx = 412;
    const cy = 54;
    const lobes = 22;
    const outerD = continuousScallopPath(cx, cy, 354, 34.5, lobes, 14, 11.5);
    const midStitchD = continuousScallopPath(cx, cy, 344, 30.5, lobes, 12.5, 9.8);
    const innerRoseD = continuousScallopPath(cx, cy, 336, 28, lobes, 11.5, 9);
    const innerDashD = continuousScallopPath(cx, cy, 318, 23, lobes, 7.5, 5.5);

    return `
    <defs>
      ${radGrad('{{id}}-rose', [[0, '#F4A2AC'], [0.52, '#E28191'], [0.86, '#C86477'], [1, '#AA4E62']], 0.5, 0.44, 0.58)}
      ${linGrad('{{id}}-cream-rim', [[0, '#FFF6E4'], [0.48, '#F2DFC0'], [0.85, '#DFC49C'], [1, '#C4A57B']], 0, 0, 0, 1)}
      ${brocadeDamaskPattern('{{id}}-rose-damask', '#FCD5DC', '#B45066', 0.42)}
      ${paperToothPattern('{{id}}-fibre', '#FFF5EC', '#7C3242', 6641, 0.28, 0.22)}
    </defs>
    <g id="{{id}}-scalloped-rug" stroke-linecap="round" stroke-linejoin="round">
      <!-- Soft warm shadow cast on oak planks -->
      <path d="${outerD}" transform="translate(0 5.5)" fill="#38180A" opacity="0.26"/>
      <!-- Continuous thick braided warm cream scalloped outer border -->
      <path d="${outerD}" fill="url(#{{id}}-cream-rim)" stroke="#7A483A" stroke-width="2.2"/>
      <path d="${midStitchD}" fill="none" stroke="#CCA982" stroke-width="1.35" opacity="0.8"/>
      <!-- Continuous scalloped dusty-rose damask woven wool center field -->
      <path d="${innerRoseD}" fill="url(#{{id}}-rose)" stroke="#9B4B5B" stroke-width="1.65"/>
      <path d="${innerRoseD}" fill="url(#{{id}}-rose-damask)"/>
      <path d="${innerRoseD}" fill="url(#{{id}}-fibre)" opacity="0.82"/>
      <!-- Delicate blush embroidered inner scallop trace -->
      <path d="${innerDashD}" fill="none" stroke="#FAE3DC" stroke-width="1.45" stroke-dasharray="8 5" opacity="0.78"/>
      <ellipse cx="${cx}" cy="${cy}" rx="224" ry="17" fill="none" stroke="#FCE5DC" stroke-width="1.1" opacity="0.52"/>
    </g>`;
  })(),
};

/* ============================================================================
 * 6. Right Side Stands (`0 0 384 544` mapped to room `x=560..944, y=136..680`)
 *    BOTH `stand-lamp`'s oak side table AND `stand-cabinet`'s record cabinet
 *    have their flat wooden tabletop plane at local `y=314` -> room `y=450`!
 * ========================================================================== */

const musicRoomStandLamp: SvgAssetDef = {
  id: 'music-room-stand-lamp',
  name: 'Brass floor lamp and flower table',
  ariaLabel: 'Tall gleaming brass floor lamp with warm glowing pleated silk shade beside an oak side table with pink hydrangeas',
  viewBox: '0 0 384 544',
  group: 'room-support',
  body: (() => {
    // Lush full rounded pink hydrangea cloud (28 ruffled florets with warm petals & bright blush highlights!)
    const florets: ReadonlyArray<readonly [number, number, number, string]> = [
      [256, 212, 14, '#CE5678'], [278, 188, 14, '#D65E80'], [310, 172, 15, '#DC6486'], [342, 182, 15, '#D45C7E'], [366, 202, 14, '#CC5274'],
      [248, 236, 14, '#D65E7E'], [370, 230, 14, '#CE5678'], [266, 254, 13, '#C64C6E'], [356, 252, 13, '#C64C6E'],
      [268, 206, 15, '#E87A98'], [294, 190, 15, '#EE84A2'], [326, 188, 15, '#EE82A0'], [352, 202, 15, '#E47290'],
      [260, 230, 15, '#EA7C9A'], [286, 220, 16, '#F494AE'], [316, 214, 16, '#F598B2'], [344, 222, 15, '#EA7C9A'], [362, 238, 14, '#DF6C8A'],
      [280, 244, 15, '#E87896'], [312, 240, 15, '#F28EA8'], [340, 244, 15, '#E47492'],
      [304, 176, 14, '#F8A4BC'], [330, 180, 14, '#F498B2'], [284, 202, 14, '#FAAEC4'],
      [310, 200, 15, '#FDBAD0'], [336, 204, 14, '#F9A8C0'], [298, 226, 14, '#FBB4C8'], [326, 226, 14, '#F7A4BC'],
    ];
    const hydrangeaMarkup = florets
      .map(
        ([fx, fy, fr, col]) => `
        <g transform="translate(${fx} ${fy})">
          <circle cx="-4.2" cy="-3.2" r="${round2(fr * 0.56)}" fill="${col}" stroke="#7C2E48" stroke-width="0.8"/>
          <circle cx="4.2" cy="-3.2" r="${round2(fr * 0.56)}" fill="${col}" stroke="#7C2E48" stroke-width="0.8"/>
          <circle cx="-3.8" cy="4" r="${round2(fr * 0.54)}" fill="${col}" stroke="#7C2E48" stroke-width="0.8"/>
          <circle cx="3.8" cy="4" r="${round2(fr * 0.54)}" fill="${col}" stroke="#7C2E48" stroke-width="0.8"/>
          <circle cx="0" cy="0" r="${round2(fr * 0.28)}" fill="#FFE8F0"/>
        </g>`,
      )
      .join('');

    return `
    <defs>
      ${woodGradients('{{id}}', 'oak')}
      ${woodGrainPatterns('{{id}}', 'oak', 6701)}
      ${linGrad('{{id}}-brass-v', [[0, '#784A10'], [0.24, '#E4B14A'], [0.46, '#FFF2AE'], [0.76, '#C48826'], [1, '#6C420E']], 0, 0, 1, 0)}
      ${radGrad('{{id}}-brass-orb', [[0, '#FFFBE0'], [0.35, '#F4CB6A'], [0.75, '#BE8222'], [1, '#6E420E']], 0.34, 0.32, 0.72)}
      ${linGrad('{{id}}-shade', [[0, '#E2B86A'], [0.22, '#FFF5CC'], [0.54, '#FDE6A2'], [0.84, '#E4B86E'], [1, '#C29044']], 0, 0, 1, 0.14)}
      ${radGrad('{{id}}-halo', [[0, '#FFF6BE', 0.62], [0.42, '#FBD87A', 0.28], [0.75, '#F5C458', 0.08], [1, '#F5C458', 0]], 0.5, 0.42, 0.56)}
      ${linGrad('{{id}}-downcone', [[0, '#FFF2B2', 0.36], [0.55, '#FCD97E', 0.13], [1, '#FCD97E', 0]], 0.5, 0, 0.5, 1)}
      ${radGrad('{{id}}-porcelain', [[0, '#FFFDF7'], [0.5, '#F2EAE0'], [0.85, '#D4CABF'], [1, '#AFA59B']], 0.36, 0.32, 0.72)}
      ${paperToothPattern('{{id}}-tooth', '#FFF7DF', '#6E4A1E', 6719, 0.16, 0.14)}
      <filter id="{{id}}-soft-cone" x="-20%" y="-10%" width="140%" height="125%">
        <feGaussianBlur stdDeviation="11"/>
      </filter>
    </defs>

    <g id="{{id}}-lamp-and-table" stroke-linecap="round" stroke-linejoin="round">
      <!-- Soft feathered warm ambient lamp aura & downward light pool -->
      <circle cx="198" cy="100" r="142" fill="url(#{{id}}-halo)"/>
      <polygon points="108,136 288,136 350,484 48,484" fill="url(#{{id}}-downcone)" filter="url(#{{id}}-soft-cone)"/>

      <!-- Tall gleaming turned-brass floor lamp (shade elevated to ly=20..142 -> room y=156..278, base grounded ly=532) -->
      <g id="{{id}}-floor-lamp">
        ${contactShadowEllipse(198, 534, 46, 9, 0.34)}
        <!-- Stepped domed brass base -->
        <ellipse cx="198" cy="530" rx="40" ry="10.5" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M 164 526 C 168 508 182 502 198 502 C 214 502 228 508 232 526 C 214 534 182 534 164 526 Z"
              fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="2"/>
        <ellipse cx="198" cy="504" rx="18" ry="5.5" fill="url(#{{id}}-brass-orb)" stroke="${INK}" stroke-width="1.8"/>
        <!-- Turned brass vertical column with sculpted baluster collars -->
        <rect x="191.5" y="142" width="13" height="362" rx="3" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="2"/>
        <line x1="195.5" y1="150" x2="195.5" y2="498" stroke="#FFFCE0" stroke-width="2" opacity="0.72"/>
        <ellipse cx="198" cy="172" rx="16.5" ry="12" fill="url(#{{id}}-brass-orb)" stroke="${INK}" stroke-width="1.9"/>
        <ellipse cx="198" cy="196" rx="12" ry="6.5" fill="url(#{{id}}-brass-v)" stroke="${INK}" stroke-width="1.7"/>
        <ellipse cx="198" cy="212" rx="13.5" ry="7.5" fill="url(#{{id}}-brass-orb)" stroke="${INK}" stroke-width="1.7"/>
        <ellipse cx="198" cy="486" rx="13" ry="7.5" fill="url(#{{id}}-brass-orb)" stroke="${INK}" stroke-width="1.8"/>
        <!-- Warm glowing underside of bell shade -->
        <ellipse cx="198" cy="136" rx="88" ry="11.5" fill="#FFF3BC" stroke="${INK}" stroke-width="1.9"/>
        <ellipse cx="198" cy="135" rx="76" ry="8" fill="#FDE288" opacity="0.88"/>
        <!-- Pleated cream silk bell lampshade -->
        <path d="M 150 22 C 172 16 224 16 246 22 L 286 134 C 244 146 152 146 110 134 Z"
              fill="url(#{{id}}-shade)" stroke="${INK}" stroke-width="2.3"/>
        <path d="M 150 22 C 172 16 224 16 246 22 L 286 134 C 244 146 152 146 110 134 Z"
              fill="url(#{{id}}-tooth)" opacity="0.56"/>
        <!-- Fine silk box pleats -->
        <g fill="none">
          <path d="M 159 22 L 130 134 M 171 20 L 152 138 M 184 19 L 175 140 M 198 19 L 198 141 M 212 19 L 221 140 M 225 20 L 244 138 M 237 22 L 266 134"
                stroke="#B8873D" stroke-width="1.45" opacity="0.72"/>
          <path d="M 165 21 L 141 136 M 178 20 L 163 139 M 191 19 L 187 140 M 205 19 L 209 140 M 218 20 L 233 139 M 231 21 L 255 136"
                stroke="#FFFBE4" stroke-width="1.55" opacity="0.76"/>
        </g>
        <!-- Ornate scalloped gold bullion-braid lower trim & brass finial -->
        <path d="M 111 124 C 152 135 244 135 285 124 L 288 136 C 244 148 152 148 108 136 Z"
              fill="#F5CE78" stroke="${INK}" stroke-width="1.7"/>
        <path d="M 114 134 Q 123 142 132 134 Q 141 142 150 134 Q 159 142 168 134 Q 177 142 186 134 Q 195 142 204 134 Q 213 142 222 134 Q 231 142 240 134 Q 249 142 258 134 Q 267 142 276 134 Q 282 140 286 134"
              fill="none" stroke="#9C681A" stroke-width="1.45" opacity="0.85"/>
        <path d="M 148 23 C 172 17 224 17 248 23" fill="none" stroke="#E0AE52" stroke-width="3.8"/>
        <circle cx="198" cy="12" r="7" fill="url(#{{id}}-brass-orb)" stroke="${INK}" stroke-width="1.9"/>
      </g>

      <!-- Warm honey-oak slender right side table (flat top at canonical ly=314 -> room y=450!) -->
      <g id="{{id}}-flower-table">
        ${contactShadowEllipse(310, 534, 66, 9, 0.28)}
        <rect x="260" y="334" width="11" height="182" rx="2" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="1.8"/>
        <rect x="352" y="334" width="11" height="182" rx="2" fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="1.8"/>
        <line x1="256" y1="498" x2="366" y2="498" stroke="#8C5324" stroke-width="6.5"/>
        <line x1="256" y1="498" x2="366" y2="498" stroke="${INK}" stroke-width="1.5"/>
        <rect x="246" y="334" width="13" height="198" rx="2.5" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2"/>
        <rect x="364" y="334" width="13" height="198" rx="2.5" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2"/>
        <line x1="250" y1="340" x2="250" y2="526" stroke="#F8D89E" stroke-width="1.4" opacity="0.62"/>
        <line x1="368" y1="340" x2="368" y2="526" stroke="#F8D89E" stroke-width="1.4" opacity="0.62"/>
        <!-- Carved oak table apron & flat tabletop at ly=314 (room y=450!) -->
        <rect x="248" y="328" width="127" height="24" rx="2" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2"/>
        <rect x="256" y="334" width="111" height="12" rx="1.5" fill="none" stroke="#854B20" stroke-width="1.2"/>
        <polygon points="240,310 378,310 382,320 236,320" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.1"/>
        <rect x="236" y="319" width="146" height="10" rx="2.5" fill="#B5753C" stroke="${INK}" stroke-width="2"/>
        <line x1="244" y1="314" x2="374" y2="314" stroke="#FFF2C6" stroke-width="1.5" opacity="0.78"/>

        <!-- Lush pink hydrangea bouquet in Delft porcelain vase resting cleanly at ly=314 -->
        <g id="{{id}}-hydrangeas">
          <g fill="#5B8238" stroke="${INK_SAGE}" stroke-width="1.3">
            <path d="M 272 270 C 246 262 248 238 278 250 C 278 260 276 266 272 270 Z"/>
            <path d="M 352 270 C 378 262 376 238 346 250 C 346 260 348 266 352 270 Z"/>
            <path d="M 288 274 C 266 272 268 254 294 260 Z"/>
            <path d="M 336 274 C 358 272 356 254 330 260 Z"/>
            <path d="M 258 248 C 238 240 240 220 266 230 Z"/>
            <path d="M 366 248 C 384 240 382 220 358 230 Z"/>
          </g>
          ${delftVaseMarkup('{{id}}', 312, 313, 1.04)}
          ${hydrangeaMarkup}
        </g>
      </g>
    </g>`;
  })(),
};

const musicRoomStandCabinet: SvgAssetDef = {
  id: 'music-room-stand-cabinet',
  name: 'Honey-oak record cabinet',
  ariaLabel: 'Honey-oak turntable and vinyl record cabinet with colourful LP crate, panelled oak door, and Delft rose vase',
  viewBox: '0 0 384 544',
  group: 'room-support',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 6743)}
    ${radGrad('{{id}}-porcelain', [[0, '#FFFDF7'], [0.5, '#F2EAE0'], [0.85, '#D4CABF'], [1, '#AFA59B']], 0.36, 0.32, 0.72)}
    ${radGrad('{{id}}-knob', [[0, '#FFF5C4'], [0.42, '#EAC054'], [1, '#945E1A']], 0.35, 0.3, 0.7)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2D0', '#5C3112', 6763, 0.18, 0.15)}
  </defs>

  <g id="{{id}}-record-cabinet" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(196, 532, 174, 13, 0.3)}

    <!-- Lush bouquet of pink & coral English garden roses in Delft vase perched on far-left corner (ly=314 -> room y=450) -->
    <g id="{{id}}-rose-vase" transform="translate(0 -12)">
      <g fill="#5B8238" stroke="${INK_SAGE}" stroke-width="1.25">
        <path d="M 28 266 C 6 258 10 232 42 246 C 38 258 34 264 28 266 Z"/>
        <path d="M 106 266 C 128 258 124 232 92 246 C 96 258 100 264 106 266 Z"/>
        <path d="M 38 220 C 20 206 28 186 52 204 Z"/>
        <path d="M 96 220 C 114 206 106 186 82 204 Z"/>
        <path d="M 54 198 C 58 178 78 178 82 198 C 72 206 62 206 54 198 Z"/>
      </g>
      ${delftVaseMarkup('{{id}}', 66, 325, 1.02)}
      ${storybookRoseMarkup(28, 240, 1.04, 'coral', false)}
      ${storybookRoseMarkup(104, 240, 1.04, 'pink', false)}
      ${storybookRoseMarkup(48, 206, 1.12, 'pink', false)}
      ${storybookRoseMarkup(86, 208, 1.1, 'blush', false)}
      ${storybookRoseMarkup(68, 194, 1.06, 'coral', false)}
      ${storybookRoseMarkup(44, 256, 1.08, 'blush', false)}
      ${storybookRoseMarkup(90, 256, 1.08, 'coral', false)}
      ${storybookRoseMarkup(67, 232, 1.26, 'pink', false)}
      ${storybookRoseMarkup(67, 258, 1.0, 'blush', false)}
    </g>

    <!-- 3/4 Perspective Honey-Oak Record & Turntable Cabinet (flat tabletop at canonical ly=314 -> room y=450!) -->
    <g id="{{id}}-cabinet-body">
      <polygon points="354,322 374,310 374,512 354,530" fill="#8C5324" stroke="${INK}" stroke-width="2.1"/>
      <polygon points="354,322 374,310 374,512 354,530" fill="url(#{{id}}-wg-v)" opacity="0.48"/>

      <path d="M 24 328 L 354 328 L 354 530 L 336 530 L 332 514 L 46 514 L 42 530 L 24 530 Z"
            fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.3"/>
      <path d="M 24 328 L 354 328 L 354 530 L 336 530 L 332 514 L 46 514 L 42 530 L 24 530 Z"
            fill="url(#{{id}}-wg-h)" opacity="0.5"/>
      <path d="M 24 328 L 354 328 L 354 530 L 336 530 L 332 514 L 46 514 L 42 530 L 24 530 Z"
            fill="url(#{{id}}-tooth)" opacity="0.62"/>
      <rect x="24" y="328" width="330" height="10" fill="#462009" opacity="0.26"/>

      <!-- Left recessed open vinyl record bay -->
      <rect x="40" y="346" width="194" height="154" rx="3" fill="#482610" stroke="${INK}" stroke-width="2"/>
      <rect x="44" y="350" width="186" height="146" fill="#5D3316"/>
      <rect x="44" y="350" width="186" height="22" fill="#2A1306" opacity="0.45"/>

      <!-- Colourful vintage LP record jackets tucked inside wooden record crate -->
      <g id="{{id}}-lp-records" stroke="${INK}" stroke-width="1.45" transform="translate(0 -6)">
        <rect x="64" y="376" width="154" height="66" rx="2" fill="#E8DCC6"/>
        <rect x="60" y="380" width="154" height="66" rx="2" fill="#D59A4A"/>
        <rect x="54" y="386" width="34" height="62" rx="1.5" fill="#7D98C8"/>
        <rect x="86" y="386" width="34" height="62" rx="1.5" fill="#E48894"/>
        <rect x="118" y="386" width="36" height="62" rx="1.5" fill="#926FA8"/>
        <rect x="152" y="386" width="36" height="62" rx="1.5" fill="#EBC25E"/>
        <rect x="186" y="386" width="24" height="62" rx="1.5" fill="#6AA08E"/>
        <g stroke="none">
          <circle cx="71" cy="406" r="7" fill="#C4D6F0" opacity="0.68"/>
          <path d="M 94 402 L 112 402 L 108 416 L 98 416 Z" fill="#FBE0E4" opacity="0.58"/>
          <circle cx="136" cy="408" r="8" fill="#CEB4DE" opacity="0.62"/>
          <rect x="160" y="396" width="20" height="14" rx="2" fill="#FFF2BE" opacity="0.64"/>
        </g>
      </g>

      <!-- Wooden slotted record crate sitting inside bay -->
      <g id="{{id}}-crate">
        <polygon points="50,432 214,432 224,424 62,424" fill="#B5753C" stroke="${INK}" stroke-width="1.6"/>
        <rect x="50" y="432" width="164" height="64" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2"/>
        <rect x="50" y="432" width="164" height="64" rx="2.5" fill="url(#{{id}}-wg-h)" opacity="0.54"/>
        <line x1="54" y1="436" x2="210" y2="436" stroke="#FAE0A6" stroke-width="1.4" opacity="0.72"/>
        <rect x="108" y="456" width="48" height="11" rx="5.5" fill="#5A3014" stroke="${INK}" stroke-width="1.6"/>
      </g>

      <!-- Right recessed panelled oak cabinet door with brass knob -->
      <rect x="246" y="346" width="94" height="154" rx="3" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2"/>
      <rect x="246" y="346" width="94" height="154" rx="3" fill="url(#{{id}}-wg-v)" opacity="0.52"/>
      <rect x="256" y="356" width="74" height="134" rx="2" fill="none" stroke="#854B20" stroke-width="1.6"/>
      <rect x="260" y="360" width="66" height="126" rx="1.5" fill="none" stroke="#F8D89E" stroke-width="1.15" opacity="0.6"/>
      <circle cx="264" cy="422" r="6.5" fill="url(#{{id}}-knob)" stroke="${INK}" stroke-width="1.6"/>

      <!-- Overhanging 3/4 bevelled oak tabletop (flat top at canonical ly=314 -> room y=450!) -->
      <polygon points="14,310 378,310 364,321 14,321" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.2"/>
      <rect x="14" y="320" width="350" height="11" rx="2.5" fill="#B8763C" stroke="${INK}" stroke-width="2.1"/>
      <polygon points="364,320 378,310 378,321 364,331" fill="#8C5224" stroke="${INK}" stroke-width="2"/>
      <line x1="20" y1="314" x2="366" y2="314" stroke="#FFF2C6" stroke-width="1.6" opacity="0.82"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 7. Pair 1: Pianos (`0 0 530 484`, room `(138, 214, 530, 484)`)
 *    Shared canonical keyboard: `by=268..287` (room `y=482..501`), `cx=212` (room `350`)
 * ========================================================================== */

const musicRoomInstrumentA: SvgAssetDef = {
  id: 'music-room-instrument-a',
  name: 'Black grand piano',
  ariaLabel: 'Gleaming lacquered black baby grand piano with propped open lid, warm reflected wood interior, open sheet music, and brass pedals',
  viewBox: '0 0 530 484',
  anchor: { x: 240, y: 472 },
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-ebony', [[0, '#5A4D4E'], [0.22, '#362D2F'], [0.64, '#211B1E'], [1, '#130F12']], 0, 0, 0.35, 1)}
    ${linGrad('{{id}}-ebony-rim', [[0, '#625456'], [0.2, '#3E3336'], [0.56, '#231D20'], [0.88, '#362C2E'], [1, '#181316']], 0, 0, 1, 0.2)}
    ${linGrad('{{id}}-lid-wood', [[0, '#8A5830'], [0.38, '#5E381C'], [0.78, '#402412'], [1, '#28160A']], 0.1, 0, 0.9, 1)}
    ${linGrad('{{id}}-lid-gloss', [[0, '#FFF2CE', 0.34], [0.35, '#F5D6A0', 0.12], [1, '#FFFFFF', 0]], 0.85, 0, 0.15, 0.85)}
    ${linGrad('{{id}}-brass', [[0, '#FFF5BC'], [0.38, '#E6B548'], [0.8, '#B67D1E'], [1, '#724610']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-caster', [[0, '#FFFBE0'], [0.36, '#F2C65E'], [0.78, '#B87E1E'], [1, '#6C420E']], 0.35, 0.3, 0.72)}
    ${linGrad('{{id}}-page-l', [[0, '#FFFDF2'], [0.72, '#F7E7C4'], [1, '#DFC492']], 0, 0, 1, 0.15)}
    ${linGrad('{{id}}-page-r', [[0, '#E8CFA0'], [0.28, '#FBF0D2'], [1, '#FFFDF4']], 0, 0, 1, 0.15)}
    ${woodGrainPatterns('{{id}}', 'oak', 6801)}
    ${paperToothPattern('{{id}}-tooth', '#C8B4A0', '#0D090B', 6819, 0.14, 0.15)}
  </defs>

  <g id="{{id}}-grand-piano" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(276, 464, 212, 16, 0.32)}

    <!-- Ebony & brass 3-pedal lyre beneath keybed -->
    <g id="{{id}}-pedals">
      <rect x="218" y="326" width="9" height="106" fill="url(#{{id}}-ebony)" stroke="#0E0B0E" stroke-width="1.8"/>
      <rect x="256" y="326" width="9" height="106" fill="url(#{{id}}-ebony)" stroke="#0E0B0E" stroke-width="1.8"/>
      <line x1="233" y1="332" x2="233" y2="430" stroke="#D9A844" stroke-width="2.1"/>
      <line x1="241" y1="332" x2="241" y2="430" stroke="#F0C764" stroke-width="2.1"/>
      <line x1="249" y1="332" x2="249" y2="430" stroke="#D9A844" stroke-width="2.1"/>
      <rect x="210" y="426" width="62" height="14" rx="3" fill="url(#{{id}}-ebony)" stroke="#0E0B0E" stroke-width="1.9"/>
      <ellipse cx="226" cy="435" rx="7" ry="3.8" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.2"/>
      <ellipse cx="241" cy="436" rx="7" ry="3.8" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.2"/>
      <ellipse cx="256" cy="435" rx="7" ry="3.8" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.2"/>
    </g>

    <!-- Back-right tapered tail leg with brass caster -->
    <g id="{{id}}-back-leg">
      <path d="M 454 312 L 478 312 L 472 436 L 460 436 Z" fill="#1C1619" stroke="#0C090C" stroke-width="2"/>
      <rect x="459" y="432" width="14" height="6.5" rx="1.5" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.3"/>
      <circle cx="466" cy="443" r="8" fill="url(#{{id}}-caster)" stroke="${INK}" stroke-width="1.6"/>
    </g>

    <!-- Sweeping propped-open black lacquered grand lid with warm grained wood underside & harp strings -->
    <g id="{{id}}-lid">
      <path d="M 86 222 C 148 160 236 86 314 40 C 344 38 384 40 402 44 C 384 68 384 90 404 104 C 446 118 500 128 518 162 C 524 186 492 210 442 228 Z"
            fill="url(#{{id}}-ebony)" stroke="#120E12" stroke-width="2.6"/>
      <path d="M 104 218 C 166 160 244 92 318 50 C 344 48 376 50 390 54 C 374 74 374 98 396 112 C 436 126 486 134 504 164 C 500 184 468 204 424 222 Z"
            fill="url(#{{id}}-lid-wood)" stroke="#1C130E" stroke-width="1.6"/>
      <path d="M 104 218 C 166 160 244 92 318 50 C 344 48 376 50 390 54 C 374 74 374 98 396 112 C 436 126 486 134 504 164 C 500 184 468 204 424 222 Z"
            fill="url(#{{id}}-wg-h)" opacity="0.4"/>
      <path d="M 104 218 C 166 160 244 92 318 50 C 344 48 376 50 390 54 C 374 74 374 98 396 112 C 436 126 486 134 504 164 C 500 184 468 204 424 222 Z"
            fill="url(#{{id}}-lid-gloss)"/>
      <!-- Crisp bright warm-gold lacquer rim highlight along beveled upper lid edge -->
      <path d="M 96 216 C 160 154 242 84 316 44 L 396 46" fill="none" stroke="#FCE5B0" stroke-width="2.4" opacity="0.82"/>
      <path d="M 402 104 C 446 118 498 128 514 162" fill="none" stroke="#F0D098" stroke-width="1.6" opacity="0.54"/>
      <!-- Glowing cast-iron gold harp soundboard & fine diagonal brass strings -->
      <path d="M 134 222 L 444 222 C 476 208 496 192 500 180 L 368 180 L 154 210 Z" fill="#B6842E" opacity="0.8"/>
      <g stroke="#FCE08E" stroke-width="1.05" opacity="0.82">
        <line x1="186" y1="218" x2="394" y2="186"/><line x1="214" y1="218" x2="418" y2="191"/>
        <line x1="244" y1="218" x2="440" y2="196"/><line x1="274" y1="218" x2="462" y2="202"/>
      </g>
      <!-- Gleaming angled brass lid prop stick -->
      <line x1="382" y1="224" x2="328" y2="58" stroke="#16100E" stroke-width="5.8"/>
      <line x1="382" y1="224" x2="328" y2="58" stroke="url(#{{id}}-brass)" stroke-width="2.9"/>
    </g>

    <!-- Main sculpted black lacquered baby grand rim case -->
    <g id="{{id}}-case">
      <path d="M 52 220 L 494 218 C 510 218 518 228 518 244 L 516 304 C 488 322 446 332 404 334 L 372 336 L 372 344 L 44 344 L 44 264 C 44 238 46 220 52 220 Z"
            fill="url(#{{id}}-ebony-rim)" stroke="#100C10" stroke-width="2.5"/>
      <path d="M 52 220 L 494 218 C 510 218 518 228 518 244 L 516 304 C 488 322 446 332 404 334 L 372 336 L 372 344 L 44 344 L 44 264 C 44 238 46 220 52 220 Z"
            fill="url(#{{id}}-tooth)" opacity="0.54"/>
      <!-- Warm lamplit lacquer catchlights across rim bevel & curve -->
      <path d="M 60 225 L 498 223" fill="none" stroke="#FCE8B6" stroke-width="2.2" opacity="0.68"/>
      <path d="M 384 228 L 512 226 L 510 252 L 384 258 Z" fill="#FFF2D0" opacity="0.12"/>
      <path d="M 432 232 C 444 260 446 292 440 322" fill="none" stroke="#FFF4D4" stroke-width="4.8" opacity="0.16"/>
      <path d="M 476 230 C 484 260 484 290 478 316" fill="none" stroke="#FFF4D4" stroke-width="3.4" opacity="0.22"/>

      <!-- Sculpted S-curved keycheek arms & recessed keybed (canonical keyboard by=268..287, cx=208!) -->
      <path d="M 36 262 C 42 250 54 244 64 244 L 368 244 C 378 244 386 252 388 264 L 388 314 L 34 314 Z"
            fill="url(#{{id}}-ebony)" stroke="#0E0B0E" stroke-width="2.3"/>
      <path d="M 40 264 C 46 254 54 248 64 248" fill="none" stroke="#E4CEB0" stroke-width="1.5" opacity="0.55"/>
      <path d="M 382 264 C 376 254 368 248 358 248" fill="none" stroke="#E4CEB0" stroke-width="1.5" opacity="0.55"/>
      <!-- Delicate gold maker's medallion script on fallboard -->
      <path d="M 184 255 Q 208 251 232 255" fill="none" stroke="#F4CD6E" stroke-width="1.8" opacity="0.86"/>
      <!-- Crisp 3D ivory-and-ebony keyboard -->
      ${pianoKeyboardMarkup(60, 268, 296, 19, 25)}
      <!-- Polished front keyslip & curved cheek moulding -->
      <rect x="36" y="290" width="352" height="22" rx="3" fill="url(#{{id}}-ebony)" stroke="#0E0B0E" stroke-width="2.1"/>
      <line x1="46" y1="295" x2="378" y2="295" stroke="#DECAB2" stroke-width="1.5" opacity="0.54"/>
    </g>

    <!-- Open illuminated sheet music on grand piano desk -->
    <g id="{{id}}-music-stand">
      <path d="M 130 222 L 146 164 L 288 164 L 302 222 Z" fill="#221C20" stroke="#0E0B0E" stroke-width="1.8"/>
      ${openSheetMusicMarkup('{{id}}', 146, 148, 1.02)}
    </g>

    <!-- Front tapered square ebony legs with carved capitals & gleaming brass casters (grounded at by=478 -> room y=692) -->
    <g id="{{id}}-front-legs">
      <rect x="74" y="312" width="38" height="14" rx="2.5" fill="#3A3134" stroke="#0E0B0E" stroke-width="1.9"/>
      <path d="M 80 326 L 106 326 L 99 452 L 87 452 Z" fill="url(#{{id}}-ebony)" stroke="#0E0B0E" stroke-width="2.1"/>
      <line x1="88" y1="332" x2="90" y2="446" stroke="#BCA896" stroke-width="1.7" opacity="0.52"/>
      <rect x="85" y="448" width="16" height="8" rx="2" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="93" cy="462" r="8.5" fill="url(#{{id}}-caster)" stroke="${INK}" stroke-width="1.7"/>

      <rect x="366" y="314" width="42" height="14" rx="2.5" fill="#3A3134" stroke="#0E0B0E" stroke-width="1.9"/>
      <path d="M 372 328 L 402 328 L 395 462 L 381 462 Z" fill="url(#{{id}}-ebony)" stroke="#0E0B0E" stroke-width="2.2"/>
      <line x1="382" y1="334" x2="384" y2="456" stroke="#BCA896" stroke-width="1.9" opacity="0.56"/>
      <rect x="379" y="458" width="18" height="8.5" rx="2" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="388" cy="472" r="9" fill="url(#{{id}}-caster)" stroke="${INK}" stroke-width="1.8"/>
    </g>
  </g>`,
};

const musicRoomInstrumentB: SvgAssetDef = {
  id: 'music-room-instrument-b',
  name: 'Painted upright piano',
  ariaLabel: 'Antique olive-sage painted cottage upright piano with golden botanical scrolls, open sheet music, lush trailing ivy, and songbooks',
  viewBox: '0 0 530 484',
  anchor: { x: 240, y: 472 },
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-sage', [[0, '#A2B472'], [0.35, '#889C5C'], [0.8, '#6C8046'], [1, '#546635']], 0, 0, 0.14, 1)}
    ${linGrad('{{id}}-sage-recess', [[0, '#74884C'], [0.55, '#647840'], [1, '#4E6030']], 0, 0, 0.1, 1)}
    ${linGrad('{{id}}-gold-paint', [[0, '#FCE58C'], [0.55, '#E5B84E'], [1, '#B88426']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-brass', [[0, '#FFF5BC'], [0.4, '#E8B84A'], [1, '#946218']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-porcelain', [[0, '#FFFDF7'], [0.5, '#F2EAE0'], [0.85, '#D4CABF'], [1, '#AFA59B']], 0.36, 0.32, 0.72)}
    ${linGrad('{{id}}-page-l', [[0, '#FFFDF2'], [0.72, '#F7E7C4'], [1, '#DFC492']], 0, 0, 1, 0.15)}
    ${linGrad('{{id}}-page-r', [[0, '#E8CFA0'], [0.28, '#FBF0D2'], [1, '#FFFDF4']], 0, 0, 1, 0.15)}
    ${paperToothPattern('{{id}}-tooth', '#ECF2CE', '#3A4A22', 6863, 0.24, 0.2)}
    <pattern id="{{id}}-sage-grain" width="68" height="22" patternUnits="userSpaceOnUse">
      <path d="M 0 6 Q 22 4 44 7 T 68 6 M 0 15 Q 24 17 48 14 T 68 15" fill="none" stroke="#45582A" stroke-width="0.95" opacity="0.24"/>
      <path d="M 10 10 Q 32 9 54 11" fill="none" stroke="#DCE8B2" stroke-width="0.8" opacity="0.26"/>
    </pattern>
  </defs>

  <g id="{{id}}-upright-piano" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 0) scale(1.032 1)">
    ${contactShadowEllipse(216, 438, 214, 15, 0.28)}

    <!-- Lush potted trailing golden-lime & emerald pothos ivy + 4 vintage songbooks perched atop upright cornice -->
    <g id="{{id}}-top-decor">
      <!-- 4 vintage leather-bound songbooks on right cornice top -->
      <g id="{{id}}-songbooks">
        <rect x="252" y="40" width="22" height="66" rx="2.5" fill="#7D4A34" stroke="${INK}" stroke-width="1.8"/>
        <line x1="255" y1="52" x2="271" y2="52" stroke="#F4D278" stroke-width="1.6"/>
        <line x1="255" y1="94" x2="271" y2="94" stroke="#F4D278" stroke-width="1.6"/>
        <rect x="275" y="32" width="24" height="74" rx="2.5" fill="#C64D3E" stroke="${INK}" stroke-width="1.8"/>
        <line x1="279" y1="46" x2="295" y2="46" stroke="#FCE08E" stroke-width="1.7"/>
        <rect x="280" y="58" width="14" height="16" rx="1.5" fill="#FCE9C2" opacity="0.82" stroke="${INK_SOFT}" stroke-width="0.9"/>
        <rect x="300" y="44" width="20" height="62" rx="2.5" fill="#CF863C" stroke="${INK}" stroke-width="1.8"/>
        <line x1="304" y1="56" x2="316" y2="56" stroke="#FFF0B6" stroke-width="1.5"/>
        <g transform="rotate(-15 334 104)">
          <rect x="324" y="52" width="18" height="54" rx="2.5" fill="#A65E32" stroke="${INK}" stroke-width="1.8"/>
          <line x1="327" y1="64" x2="339" y2="64" stroke="#F6D884" stroke-width="1.4"/>
        </g>
      </g>

      <!-- Delft blue-and-white planter pot overflowing with lush cascading pothos/ivy foliage! -->
      <g id="{{id}}-top-plant">
        <!-- Back deep foliage behind Delft bowl -->
        <g stroke="#2F461E" stroke-width="1.2">
          ${[
            [68, 56, -42, 1.24, '#5E8634'], [92, 34, -22, 1.28, '#729A3E'], [122, 26, 8, 1.28, '#668E38'],
            [154, 34, 34, 1.24, '#7AA242'], [178, 54, 52, 1.18, '#5C8232'], [52, 74, -56, 1.16, '#6B923A'],
            [188, 76, 68, 1.12, '#587E30'],
          ]
            .map(
              ([lx, ly, rot, sc, fill]) =>
                `<path d="M 0 0 C 10 -11 26 -9 34 0 C 24 11 10 12 0 0 Z" transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})" fill="${fill}"/>`,
            )
            .join('\n          ')}
        </g>
        ${delftVaseMarkup('{{id}}', 120, 106, 1.06)}
        <!-- Front luminous chartreuse & lime heart-shaped cascading ivy leaves draping over cornice! -->
        <g stroke="#344B20" stroke-width="1.2">
          ${[
            [74, 48, -32, 1.22, '#9EC450'], [104, 38, -10, 1.26, '#BAD864'], [136, 40, 22, 1.22, '#9AC04E'],
            [162, 56, 42, 1.18, '#B6D462'], [62, 68, -48, 1.16, '#A8CC56'], [92, 56, -18, 1.15, '#CCE474'],
            [126, 58, 16, 1.14, '#A4C854'], [152, 74, 38, 1.1, '#84AA42'], [176, 88, 62, 1.04, '#92B84A'],
            [56, 94, -66, 1.16, '#B0D05E'], [76, 90, -48, 1.12, '#8EB448'], [66, 114, -58, 1.12, '#C2DE6C'],
            [86, 116, -42, 1.08, '#90B64A'], [52, 128, -50, 1.02, '#A2C652'], [78, 138, -52, 0.98, '#7CA23E'],
            [64, 152, -46, 0.9, '#B2D260'], [154, 102, 54, 1.0, '#A8CA58'], [166, 118, 62, 0.92, '#88AE44'],
          ]
            .map(
              ([lx, ly, rot, sc, fill]) =>
                `<path d="M 0 0 C 10 -10 24 -8 32 0 C 22 10 10 11 0 0 Z" transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})" fill="${fill}"/>` +
                `<path d="M 4 0 L 22 0" transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})" stroke="#E6F2A8" stroke-width="0.85" opacity="0.65"/>`,
            )
            .join('\n          ')}
        </g>
      </g>
    </g>

    <!-- Main painted sage-olive cottage upright piano cabinet (canonical keyboard by=268..287, cx=208!) -->
    <g id="{{id}}-cabinet">
      <rect x="18" y="112" width="380" height="318" rx="4" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.5"/>
      <rect x="18" y="112" width="380" height="318" rx="4" fill="url(#{{id}}-sage-grain)"/>
      <rect x="18" y="112" width="380" height="318" rx="4" fill="url(#{{id}}-tooth)" opacity="0.68"/>

      <!-- Moulded overhanging top cornice -->
      <rect x="6" y="100" width="404" height="16" rx="3.5" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.4"/>
      <line x1="16" y1="105.5" x2="400" y2="105.5" stroke="#DEEAB6" stroke-width="1.8" opacity="0.8"/>
      <rect x="14" y="115" width="388" height="7" fill="#465A30" opacity="0.34"/>

      <!-- Upper framed front panel with hand-painted golden symmetrical botanical leaf scroll frieze -->
      <rect x="38" y="128" width="340" height="122" rx="3.5" fill="url(#{{id}}-sage-recess)" stroke="${INK_SAGE}" stroke-width="2"/>
      <rect x="46" y="136" width="324" height="106" rx="2.5" fill="url(#{{id}}-sage)" stroke="#485E30" stroke-width="1.4"/>
      <rect x="46" y="136" width="324" height="106" rx="2.5" fill="url(#{{id}}-tooth)" opacity="0.6"/>

      <!-- Hand-painted golden laurel & botanical scroll motif cleanly ABOVE the open sheet music! -->
      <g id="{{id}}-painted-scrolls" fill="url(#{{id}}-gold-paint)" stroke="#6B4D18" stroke-width="1.15">
        <path d="M 208 176 C 200 158 202 144 208 138 C 214 144 216 158 208 176 Z"/>
        <path d="M 203 176 C 188 164 178 152 183 144 C 192 148 199 162 203 176 Z"/>
        <path d="M 213 176 C 228 164 238 152 233 144 C 224 148 217 162 213 176 Z"/>
        <!-- Sweeping curling golden botanical tendrils & leaves -->
        <path d="M 200 177 C 170 172 138 154 96 152 C 122 170 160 183 200 183 Z"/>
        <path d="M 216 177 C 246 172 278 154 320 152 C 294 170 256 183 216 183 Z"/>
        <path d="M 162 176 C 142 182 122 192 104 185 C 120 176 142 172 162 176 Z"/>
        <path d="M 254 176 C 274 182 294 192 312 185 C 296 176 274 172 254 176 Z"/>
        <path d="M 132 164 C 122 152 124 144 134 148 C 140 152 138 162 132 164 Z"/>
        <path d="M 284 164 C 294 152 292 144 282 148 C 276 152 278 162 284 164 Z"/>
        <path d="M 100 164 C 90 158 84 164 90 170 C 96 174 100 170 100 164 Z"/>
        <path d="M 316 164 C 326 158 332 164 326 170 C 320 174 316 170 316 164 Z"/>
        <circle cx="82" cy="170" r="3.6"/><circle cx="334" cy="170" r="3.6"/>
      </g>

      <!-- Open illuminated sheet music resting neatly on the wooden music ledge -->
      <rect x="134" y="250" width="148" height="8" rx="2" fill="#5D7340" stroke="${INK_SAGE}" stroke-width="1.5"/>
      ${openSheetMusicMarkup('{{id}}', 142, 180, 0.94)}

      <!-- Sculpted S-curved keybed cheeks & ivory-ebony keyboard at EXACT SAME canonical height by=268..287, cx=208! -->
      <path d="M 12 260 C 24 254 30 244 34 232 L 46 232 L 46 308 L 8 308 Z" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.1"/>
      <path d="M 404 260 C 392 254 386 244 382 232 L 370 232 L 370 308 L 408 308 Z" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.1"/>
      <rect x="8" y="262" width="400" height="46" rx="4" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.4"/>
      ${pianoKeyboardMarkup(60, 268, 296, 19, 25)}
      <line x1="16" y1="298" x2="400" y2="298" stroke="#D8E8B0" stroke-width="1.5" opacity="0.68"/>

      <!-- Carved upright side pilasters & lower recessed cottage panel -->
      <rect x="20" y="308" width="28" height="118" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.1"/>
      <rect x="368" y="308" width="28" height="118" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.1"/>
      <line x1="27" y1="314" x2="27" y2="420" stroke="#D8E8B0" stroke-width="1.35" opacity="0.6"/>
      <line x1="375" y1="314" x2="375" y2="420" stroke="#D8E8B0" stroke-width="1.35" opacity="0.6"/>
      <rect x="64" y="320" width="288" height="90" rx="3" fill="url(#{{id}}-sage-recess)" stroke="${INK_SAGE}" stroke-width="1.9"/>
      <rect x="72" y="328" width="272" height="74" rx="2" fill="url(#{{id}}-sage)" stroke="#485E30" stroke-width="1.3"/>
      <rect x="72" y="328" width="272" height="74" rx="2" fill="url(#{{id}}-tooth)" opacity="0.58"/>

      <!-- Moulded base blocks resting solidly on rug at by=434 -->
      <rect x="12" y="420" width="44" height="16" rx="3" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.1"/>
      <rect x="360" y="420" width="44" height="16" rx="3" fill="url(#{{id}}-sage)" stroke="${INK_SAGE}" stroke-width="2.1"/>

      <!-- Three gleaming curved brass upright foot pedals -->
      <g id="{{id}}-pedals">
        <path d="M 180 412 L 188 412 L 184 430 C 184 436 174 436 174 430 Z" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.6"/>
        <path d="M 204 412 L 212 412 L 212 430 C 212 436 204 436 204 430 Z" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.6"/>
        <path d="M 228 412 L 236 412 L 242 430 C 242 436 232 436 232 430 Z" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.6"/>
      </g>
    </g>
  </g>`,
};

/* ============================================================================
 * 8. Pair 2: Piano Stools (`0 0 238 166`, room `(238, 534, 238, 166)`)
 *    Seat top y=12 (room y=546), feet grounded at y=157 (room y=691 on rug!)
 * ========================================================================== */

const musicRoomStoolA: SvgAssetDef = {
  id: 'music-room-stool-a',
  name: 'Burgundy stool',
  ariaLabel: 'Plush double-tufted burgundy velvet piano stool with brass upholstery studs and turned honey-oak legs',
  viewBox: '0 0 238 166',
  anchor: { x: 119, y: 157 },
  group: 'room-pair',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${linGrad('{{id}}-velvet', [[0, '#E6626C'], [0.35, '#C43846'], [0.78, '#92202D'], [1, '#68121D']], 0, 0, 0.14, 1)}
    ${radGrad('{{id}}-tuft-hi', [[0, '#F898A0', 0.54], [0.65, '#CE3E4C', 0.14], [1, '#68121D', 0]], 0.45, 0.35, 0.55)}
    ${linGrad('{{id}}-brass', [[0, '#FFF5BC'], [0.4, '#E8B84A'], [1, '#946218']], 0, 0, 1, 0)}
    ${velvetToothPattern('{{id}}-vtooth', '#F48B92', '#440B13', 6901)}
    <clipPath id="{{id}}-seat-clip">
      <path d="M 16 52 C 14 26 28 14 48 12 Q 66 9 84 12 Q 111 9 138 12 Q 156 9 174 12 C 194 14 208 26 206 52 C 206 62 194 66 180 66 L 42 66 C 28 66 16 62 16 52 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-burgundy-stool" stroke-linecap="round" stroke-linejoin="round" transform="scale(1.072 1.055)">
    ${contactShadowEllipse(111, 148, 92, 10, 0.3)}

    <g fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="1.8">
      <path d="M 48 68 L 62 68 L 58 134 L 51 134 Z"/>
      <ellipse cx="55" cy="88" rx="8" ry="9"/>
      <path d="M 160 68 L 174 68 L 171 134 L 164 134 Z"/>
      <ellipse cx="167" cy="88" rx="8" ry="9"/>
    </g>

    <g id="{{id}}-front-legs">
      <path d="M 28 68 L 48 68 L 43 142 L 33 142 Z" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="38" cy="86" rx="10.5" ry="11" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="38" cy="100" rx="7.5" ry="4" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.6"/>
      <rect x="32.5" y="136" width="11" height="11" rx="2.5" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.5"/>

      <path d="M 174 68 L 194 68 L 189 142 L 179 142 Z" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="184" cy="86" rx="10.5" ry="11" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="184" cy="100" rx="7.5" ry="4" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.6"/>
      <rect x="178.5" y="136" width="11" height="11" rx="2.5" fill="url(#{{id}}-brass)" stroke="${INK}" stroke-width="1.5"/>
    </g>

    <rect x="24" y="60" width="174" height="14" rx="3" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2"/>
    <line x1="30" y1="64.5" x2="192" y2="64.5" stroke="#FAE0A6" stroke-width="1.3" opacity="0.72"/>

    <!-- Plush double-row button-tufted burgundy velvet cushion -->
    <g clip-path="url(#{{id}}-seat-clip)">
      <rect x="12" y="8" width="198" height="64" fill="url(#{{id}}-velvet)"/>
      ${[42, 76, 111, 146, 180]
        .map((px) => `<ellipse cx="${px}" cy="22" rx="18" ry="10" fill="url(#{{id}}-tuft-hi)"/>`)
        .join('')}
      ${[36, 74, 111, 148, 186]
        .map((px) => `<ellipse cx="${px}" cy="44" rx="18" ry="11" fill="url(#{{id}}-tuft-hi)"/>`)
        .join('')}
      <rect x="12" y="8" width="198" height="64" fill="url(#{{id}}-vtooth)" opacity="0.76"/>
      <g stroke="#5E101A" stroke-width="1.45" opacity="0.78" fill="none">
        <path d="M 38 14 L 56 32 L 74 14 M 74 14 L 111 32 L 148 14 M 148 14 L 166 32 L 184 14"/>
        <path d="M 56 32 L 38 56 M 56 32 L 74 56 M 111 32 L 92 56 M 111 32 L 130 56 M 166 32 L 148 56 M 166 32 L 184 56"/>
        <path d="M 56 32 L 82 22 L 111 32 L 140 22 L 166 32" opacity="0.58"/>
      </g>
      <circle cx="56" cy="32" r="3.6" fill="#68121D" stroke="#3E0A11" stroke-width="1"/>
      <circle cx="111" cy="32" r="3.6" fill="#68121D" stroke="#3E0A11" stroke-width="1"/>
      <circle cx="166" cy="32" r="3.6" fill="#68121D" stroke="#3E0A11" stroke-width="1"/>
      <circle cx="83" cy="21" r="2.7" fill="#68121D" stroke="#3E0A11" stroke-width="0.9"/>
      <circle cx="139" cy="21" r="2.7" fill="#68121D" stroke="#3E0A11" stroke-width="0.9"/>
    </g>
    <path d="M 16 52 C 14 26 28 14 48 12 Q 66 9 84 12 Q 111 9 138 12 Q 156 9 174 12 C 194 14 208 26 206 52 C 206 62 194 66 180 66 L 42 66 C 28 66 16 62 16 52 Z"
          fill="none" stroke="${INK_WINE}" stroke-width="2.3"/>

    <!-- Continuous row of gleaming brass upholstery nailhead studs -->
    <g fill="#FCE188" stroke="${INK}" stroke-width="0.9">
      ${Array.from({ length: 15 }, (_, i) => `<circle cx="${round2(27 + i * 12)}" cy="62" r="2.7"/>`).join('')}
    </g>
  </g>`,
};

const musicRoomStoolB: SvgAssetDef = {
  id: 'music-room-stool-b',
  name: 'Plaid stool',
  ariaLabel: 'Plush tartan-plaid upholstered piano stool in oatmeal cream, sage green, and dusty rose with turned honey-oak legs',
  viewBox: '0 0 238 166',
  anchor: { x: 119, y: 157 },
  group: 'room-pair',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${linGrad('{{id}}-shade', [[0, '#FFFDF5', 0.26], [0.56, '#4B3022', 0.04], [1, '#3D2418', 0.32]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-side-shade', [[0, '#462A1C', 0.24], [0.22, '#FFFFFF', 0.08], [0.78, '#FFFFFF', 0.08], [1, '#462A1C', 0.26]], 0, 0, 1, 0)}
    ${paperToothPattern('{{id}}-weave', '#FFF8E8', '#5E4232', 6947, 0.26, 0.22)}
    <clipPath id="{{id}}-cushion-clip">
      <path d="M 16 56 C 14 26 30 12 56 12 L 166 12 C 192 12 208 26 206 56 C 206 66 194 70 180 70 L 42 70 C 28 70 16 66 16 56 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-plaid-stool" stroke-linecap="round" stroke-linejoin="round" transform="scale(1.072 1.055)">
    ${contactShadowEllipse(111, 148, 92, 10, 0.3)}

    <g fill="url(#{{id}}-wood-dark)" stroke="${INK}" stroke-width="1.8">
      <path d="M 48 68 L 62 68 L 58 134 L 51 134 Z"/>
      <ellipse cx="55" cy="88" rx="8" ry="9"/>
      <path d="M 160 68 L 174 68 L 171 134 L 164 134 Z"/>
      <ellipse cx="167" cy="88" rx="8" ry="9"/>
    </g>

    <g id="{{id}}-front-legs">
      <path d="M 28 68 L 48 68 L 43 146 L 33 146 Z" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="38" cy="86" rx="10.5" ry="11" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="38" cy="100" rx="7.5" ry="4" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.6"/>
      <path d="M 174 68 L 194 68 L 189 146 L 179 146 Z" fill="url(#{{id}}-wood-v)" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="184" cy="86" rx="10.5" ry="11" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="184" cy="100" rx="7.5" ry="4" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="1.6"/>
    </g>

    <g clip-path="url(#{{id}}-cushion-clip)">
      <rect x="12" y="10" width="198" height="64" fill="#F2E4C8"/>
      <rect x="28" y="10" width="22" height="64" fill="#95AA76" opacity="0.68"/>
      <rect x="74" y="10" width="20" height="64" fill="#CF746C" opacity="0.6"/>
      <rect x="116" y="10" width="22" height="64" fill="#95AA76" opacity="0.68"/>
      <rect x="162" y="10" width="20" height="64" fill="#CF746C" opacity="0.6"/>
      <rect x="12" y="21" width="198" height="15" fill="#CF746C" opacity="0.48"/>
      <rect x="12" y="47" width="198" height="15" fill="#849B66" opacity="0.56"/>
      <g stroke="#5A4030" stroke-width="1.05" opacity="0.42">
        <line x1="39" y1="10" x2="39" y2="74"/><line x1="84" y1="10" x2="84" y2="74"/>
        <line x1="127" y1="10" x2="127" y2="74"/><line x1="172" y1="10" x2="172" y2="74"/>
        <line x1="12" y1="28.5" x2="210" y2="28.5"/><line x1="12" y1="54.5" x2="210" y2="54.5"/>
      </g>
      <rect x="12" y="10" width="198" height="64" fill="url(#{{id}}-weave)" opacity="0.82"/>
      <rect x="12" y="10" width="198" height="64" fill="url(#{{id}}-shade)"/>
      <rect x="12" y="10" width="198" height="64" fill="url(#{{id}}-side-shade)"/>
    </g>
    <path d="M 16 56 C 14 26 30 12 56 12 L 166 12 C 192 12 208 26 206 56 C 206 66 194 70 180 70 L 42 70 C 28 70 16 66 16 56 Z"
          fill="none" stroke="${INK}" stroke-width="2.3"/>
    <path d="M 22 61 L 200 61" stroke="${INK_SOFT}" stroke-width="1.6" opacity="0.7"/>
  </g>`,
};

/* ============================================================================
 * 9. Pair 3: Side Instruments (`music-room-side-a`, `music-room-side-b`)
 * ========================================================================== */

const musicRoomSideA: SvgAssetDef = {
  id: 'music-room-side-a',
  name: 'Violin and bow',
  ariaLabel: 'Varnished amber spruce and maple violin with bow standing upright on a folding wooden A-frame cradle',
  viewBox: '0 0 180 340',
  anchor: { x: 90, y: 326 },
  subAnchorKey: 'ground',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-spruce', [[0, '#F8C466'], [0.34, '#E49032'], [0.74, '#BA601C'], [1, '#843C0E']], 0.14, 0, 0.86, 1)}
    ${radGrad('{{id}}-varnish', [[0, '#FFE8A6', 0.54], [0.55, '#F4B450', 0.16], [1, '#8A4212', 0]], 0.56, 0.54, 0.48)}
    ${linGrad('{{id}}-stand', [[0, '#784824'], [0.45, '#B27846'], [1, '#583216']], 0, 0, 1, 0)}
    ${woodGrainPatterns('{{id}}', 'oak', 7001)}
  </defs>

  <g id="{{id}}-violin-and-stand" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(90, 326, 62, 10, 0.3)}

    <!-- Folding wooden A-frame violin floor stand (feet grounded at y=326) -->
    <g id="{{id}}-stand-frame">
      <path d="M 46 326 L 80 226 L 92 226 L 60 326 Z" fill="url(#{{id}}-stand)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M 134 326 L 100 226 L 88 226 L 120 326 Z" fill="url(#{{id}}-stand)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M 42 274 C 62 298 118 298 138 274" fill="none" stroke="${INK}" stroke-width="11.5"/>
      <path d="M 42 274 C 62 298 118 298 138 274" fill="none" stroke="#9C6638" stroke-width="7"/>
      <path d="M 52 280 C 70 296 110 296 128 280" fill="none" stroke="#E0A86C" stroke-width="1.6" opacity="0.68"/>
    </g>

    <!-- Pernambuco wooden violin bow with cream horsehair leaning beside neck -->
    <g id="{{id}}-bow" transform="rotate(7 116 175)">
      <line x1="122" y1="22" x2="112" y2="306" stroke="${INK}" stroke-width="4.8"/>
      <line x1="122" y1="22" x2="112" y2="306" stroke="#A65A24" stroke-width="2.4"/>
      <line x1="117" y1="26" x2="108" y2="294" stroke="#FAF2DE" stroke-width="1.6"/>
      <rect x="106" y="289" width="9" height="17" rx="2" fill="#2A1F22" stroke="${INK}" stroke-width="1.3"/>
      <circle cx="110" cy="297" r="1.5" fill="#F2D890"/>
    </g>

    <!-- Hand-carved varnished acoustic violin body -->
    <g id="{{id}}-violin" transform="rotate(6 90 165)">
      <circle cx="90" cy="24" r="10.5" fill="#BD6B24" stroke="${INK}" stroke-width="2"/>
      <path d="M 86 24 C 86 19 94 19 94 24 C 94 28 89 28 89 25" fill="none" stroke="#68300C" stroke-width="1.8"/>
      <rect x="83" y="33" width="14" height="36" rx="3" fill="#8C4818" stroke="${INK}" stroke-width="2"/>
      <g stroke="${INK}" stroke-width="2.8">
        <line x1="72" y1="42" x2="83" y2="42"/><line x1="97" y1="46" x2="108" y2="46"/>
        <line x1="72" y1="54" x2="83" y2="54"/><line x1="97" y1="58" x2="108" y2="58"/>
      </g>
      <circle cx="71" cy="42" r="3.4" fill="#261C1E"/><circle cx="109" cy="46" r="3.4" fill="#261C1E"/>
      <circle cx="71" cy="54" r="3.4" fill="#261C1E"/><circle cx="109" cy="58" r="3.4" fill="#261C1E"/>

      <!-- Hourglass arched violin top plate with warm sunlit amber varnish & purfling -->
      <path d="M 90 112 C 62 112 44 130 46 156 C 48 174 62 182 60 192 C 58 202 39 212 35 236 C 31 270 54 296 90 296 C 126 296 149 270 145 236 C 141 212 122 202 120 192 C 118 182 132 174 134 156 C 136 130 118 112 90 112 Z"
            fill="url(#{{id}}-spruce)" stroke="${INK}" stroke-width="2.5"/>
      <path d="M 90 112 C 62 112 44 130 46 156 C 48 174 62 182 60 192 C 58 202 39 212 35 236 C 31 270 54 296 90 296 C 126 296 149 270 145 236 C 141 212 122 202 120 192 C 118 182 132 174 134 156 C 136 130 118 112 90 112 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.36"/>
      <path d="M 90 112 C 62 112 44 130 46 156 C 48 174 62 182 60 192 C 58 202 39 212 35 236 C 31 270 54 296 90 296 C 126 296 149 270 145 236 C 141 212 122 202 120 192 C 118 182 132 174 134 156 C 136 130 118 112 90 112 Z"
            fill="url(#{{id}}-varnish)"/>
      <path d="M 90 118 C 66 118 52 134 54 156 C 56 172 68 180 66 192 C 64 204 47 214 43 236 C 39 266 60 288 90 288 C 120 288 141 266 137 236 C 133 214 116 204 114 192 C 112 180 124 172 126 156 C 128 134 114 118 90 118 Z"
            fill="none" stroke="#64300E" stroke-width="1.2" opacity="0.72"/>
      <path d="M 114 134 C 124 144 122 162 116 170 M 122 222 C 132 238 130 258 118 274" fill="none" stroke="#FFF2BE" stroke-width="2.5" opacity="0.62"/>

      <path d="M 70 194 C 66 204 62 218 58 232 M 61 214 L 67 214" fill="none" stroke="#24140B" stroke-width="2.6"/>
      <circle cx="70" cy="194" r="2.2" fill="#24140B"/><circle cx="58" cy="232" r="2.6" fill="#24140B"/>
      <path d="M 110 194 C 114 204 118 218 122 232 M 113 214 L 119 214" fill="none" stroke="#24140B" stroke-width="2.6"/>
      <circle cx="110" cy="194" r="2.2" fill="#24140B"/><circle cx="122" cy="232" r="2.6" fill="#24140B"/>

      <polygon points="84,66 96,66 99,184 81,184" fill="#261D20" stroke="#110C0E" stroke-width="1.6"/>
      <line x1="87" y1="70" x2="86" y2="180" stroke="#766A6E" stroke-width="1.2" opacity="0.5"/>
      <rect x="74" y="216" width="32" height="6.5" rx="1.5" fill="#F4D79E" stroke="${INK}" stroke-width="1.25"/>
      <polygon points="82,234 98,234 94,286 86,286" fill="#261D20" stroke="#110C0E" stroke-width="1.5"/>
      <ellipse cx="64" cy="274" rx="19" ry="11.5" transform="rotate(18 64 274)" fill="#342220" stroke="#140C0C" stroke-width="1.6"/>
      <g stroke="#FBF6E2" stroke-width="0.9" opacity="0.9">
        <line x1="86" y1="64" x2="85" y2="236"/><line x1="89" y1="64" x2="88.5" y2="236"/>
        <line x1="91" y1="64" x2="91.5" y2="236"/><line x1="94" y1="64" x2="95" y2="236"/>
      </g>
    </g>
  </g>`,
};

const musicRoomSideB: SvgAssetDef = {
  id: 'music-room-side-b',
  name: 'Gramophone',
  ariaLabel: 'Vintage honey-oak gramophone with grooved black vinyl LP record and scalloped 9-petal morning-glory gleaming brass horn',
  viewBox: '0 0 236 224',
  anchor: { x: 118, y: 218 },
  subAnchorKey: 'tabletop',
  group: 'room-pair',
  body: (() => {
    // Mathematically sculpted 9-petal scalloped morning-glory fluted brass horn mouth tilted toward upper-left!
    const hcx = 114;
    const hcy = 72;
    const throatX = 128;
    const throatY = 82;
    const petalCount = 9;
    const rimSteps = petalCount * 10;
    const rimPts: string[] = [];
    for (let i = 0; i < rimSteps; i += 1) {
      const a = (i / rimSteps) * Math.PI * 2;
      const lobe = Math.abs(Math.sin(a * (petalCount / 2)));
      // Tilted oval flared rim (rotated -26 deg to face upper-left like Ref B!)
      const rx = 50 + lobe * 11;
      const ry = 56 + lobe * 12;
      const ux = Math.cos(a) * rx;
      const uy = Math.sin(a) * ry;
      const cosR = Math.cos(-0.42);
      const sinR = Math.sin(-0.42);
      const px = round2(hcx + ux * cosR - uy * sinR);
      const py = round2(hcy + ux * sinR + uy * cosR);
      rimPts.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
    }
    const hornMouthD = `${rimPts.join(' ')} Z`;

    // Sculpted fluted rib creases & bright specular brass ribs radiating from deep acoustic throat to every scallop valley
    const fluteRibs: string[] = [];
    for (let i = 0; i < petalCount; i += 1) {
      const aValley = (i / petalCount) * Math.PI * 2;
      const aCrest = ((i + 0.5) / petalCount) * Math.PI * 2;
      const cosR = Math.cos(-0.42);
      const sinR = Math.sin(-0.42);
      const vx0 = Math.cos(aValley) * 48;
      const vy0 = Math.sin(aValley) * 54;
      const vx = round2(hcx + vx0 * cosR - vy0 * sinR);
      const vy = round2(hcy + vx0 * sinR + vy0 * cosR);
      const cx0 = Math.cos(aCrest) * 53;
      const cy0 = Math.sin(aCrest) * 58;
      const crx = round2(hcx + cx0 * cosR - cy0 * sinR);
      const cry = round2(hcy + cx0 * sinR + cy0 * cosR);
      fluteRibs.push(
        `<path d="M ${throatX} ${throatY} Q ${round2((throatX + vx) / 2)} ${round2((throatY + vy) / 2)} ${vx} ${vy}" fill="none" stroke="#855210" stroke-width="1.65" opacity="0.78"/>`,
      );
      fluteRibs.push(
        `<path d="M ${round2(throatX + (crx - throatX) * 0.34)} ${round2(throatY + (cry - throatY) * 0.34)} L ${round2(throatX + (crx - throatX) * 0.88)} ${round2(throatY + (cry - throatY) * 0.88)}" fill="none" stroke="#FFF8CC" stroke-width="2.3" opacity="0.52"/>`,
      );
    }

    return `
    <defs>
      ${woodGradients('{{id}}', 'oak')}
      ${woodGrainPatterns('{{id}}', 'oak', 7043)}
      ${radGrad('{{id}}-horn-mouth', [[0, '#4E2C06'], [0.22, '#9A6314'], [0.54, '#E8B646'], [0.82, '#FDE58A'], [1, '#C48822']], 0.62, 0.58, 0.68)}
      ${linGrad('{{id}}-horn-neck', [[0, '#FFF5BE'], [0.34, '#EBB848'], [0.76, '#B87C1C'], [1, '#72440C']], 0, 0, 1, 0.85)}
      ${radGrad('{{id}}-knob', [[0, '#FFF5C4'], [0.42, '#EAC054'], [1, '#945E1A']], 0.35, 0.3, 0.7)}
      ${paperToothPattern('{{id}}-tooth', '#FFF2D0', '#5C3112', 7069, 0.16, 0.14)}
    </defs>

    <g id="{{id}}-gramophone" stroke-linecap="round" stroke-linejoin="round">
      ${contactShadowEllipse(118, 218, 96, 8.5, 0.3)}

      <!-- 3/4 Honey-Oak Gramophone Plinth Box with recessed drawer & brass pull (base flush at y=218 -> room y=462!) -->
      <g id="{{id}}-base-box">
        <polygon points="198,166 216,158 216,208 198,218" fill="#8C5324" stroke="${INK}" stroke-width="2"/>
        <rect x="20" y="166" width="178" height="52" rx="3" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2.2"/>
        <rect x="20" y="166" width="178" height="52" rx="3" fill="url(#{{id}}-wg-h)" opacity="0.5"/>
        <rect x="20" y="166" width="178" height="52" rx="3" fill="url(#{{id}}-tooth)" opacity="0.58"/>
        <!-- Molded oak plinth top & bottom rims -->
        <polygon points="14,158 218,158 202,167 14,167" fill="url(#{{id}}-wood-h)" stroke="${INK}" stroke-width="2"/>
        <rect x="14" y="164" width="188" height="10" rx="2.5" fill="#BE7D40" stroke="${INK}" stroke-width="2"/>
        <rect x="14" y="210" width="188" height="9" rx="2.5" fill="#A66730" stroke="${INK}" stroke-width="2"/>
        <!-- Inset front panel & brass knob -->
        <rect x="38" y="180" width="142" height="24" rx="2" fill="#B47338" stroke="${INK}" stroke-width="1.7"/>
        <line x1="42" y1="183.5" x2="176" y2="183.5" stroke="#F8D89E" stroke-width="1.2" opacity="0.68"/>
        <circle cx="109" cy="192" r="5.5" fill="url(#{{id}}-knob)" stroke="${INK}" stroke-width="1.5"/>
      </g>

      <!-- Spinning grooved black vinyl LP record on gleaming brass platter -->
      <g id="{{id}}-turntable">
        <ellipse cx="112" cy="158" rx="70" ry="13.5" fill="url(#{{id}}-horn-neck)" stroke="${INK}" stroke-width="1.9"/>
        <ellipse cx="112" cy="153" rx="64" ry="11.5" fill="#242028" stroke="#0E0B10" stroke-width="2"/>
        <ellipse cx="112" cy="153" rx="52" ry="8.6" fill="none" stroke="#585264" stroke-width="1.05" opacity="0.7"/>
        <ellipse cx="112" cy="153" rx="39" ry="6.2" fill="none" stroke="#585264" stroke-width="1" opacity="0.64"/>
        <path d="M 60 151 Q 82 146 98 150 M 126 156 Q 146 159 164 154" fill="none" stroke="#D2CEEA" stroke-width="2.1" opacity="0.46"/>
        <ellipse cx="112" cy="153" rx="18" ry="3.8" fill="#EBB84E" stroke="${INK}" stroke-width="1.2"/>
        <circle cx="112" cy="152" r="2.4" fill="#18131A"/>
      </g>

      <!-- Curved gleaming brass gooseneck horn elbow, support bracket & reproducer needle -->
      <g id="{{id}}-tonearm">
        <path d="M 192 156 L 194 128 C 194 112 182 100 162 94" fill="none" stroke="${INK}" stroke-width="13.5"/>
        <path d="M 192 156 L 194 128 C 194 112 182 100 162 94" fill="none" stroke="url(#{{id}}-horn-neck)" stroke-width="9"/>
        <path d="M 188 152 L 190 128 C 190 116 180 106 164 100" fill="none" stroke="#FFF8D2" stroke-width="2.2" opacity="0.68"/>
        <path d="M 180 140 L 146 152" stroke="${INK}" stroke-width="5.4"/>
        <path d="M 180 140 L 146 152" stroke="#F8D878" stroke-width="2.8"/>
        <circle cx="144" cy="153" r="4.8" fill="url(#{{id}}-knob)" stroke="${INK}" stroke-width="1.4"/>
      </g>

      <!-- Showstopper fluted 9-petal morning-glory hammered golden brass horn -->
      <g id="{{id}}-horn">
        <!-- Curved sculpted exterior brass cone tapering smoothly into gooseneck elbow -->
        <path d="M 176 116 C 198 102 204 78 182 52 C 160 22 108 12 72 34 C 52 54 58 98 88 120 C 118 134 152 126 176 116 Z"
              fill="url(#{{id}}-horn-neck)" stroke="${INK}" stroke-width="2.3"/>
        <path d="M 150 114 C 172 106 188 94 192 78" fill="none" stroke="#FFF6C4" stroke-width="2.2" opacity="0.58"/>
        <!-- Fluted 9-petal morning-glory bell mouth -->
        <path d="${hornMouthD}" fill="url(#{{id}}-horn-mouth)" stroke="${INK}" stroke-width="2.3"/>
        ${fluteRibs.join('\n        ')}
        <!-- Deep dark bronze shadowed acoustic throat -->
        <ellipse cx="${throatX}" cy="${throatY}" rx="15" ry="18" transform="rotate(-24 ${throatX} ${throatY})" fill="#4A2906" stroke="${INK}" stroke-width="1.6"/>
        <ellipse cx="${throatX + 2}" cy="${throatY + 2}" rx="8.5" ry="10.5" transform="rotate(-24 ${throatX + 2} ${throatY + 2})" fill="#261304"/>
        <!-- Bright golden hammered rim specular catchlights -->
        <path d="M 76 32 C 94 18 120 18 138 28" fill="none" stroke="#FFFCE0" stroke-width="3.2" opacity="0.86"/>
        <path d="M 56 76 C 56 96 66 112 84 120" fill="none" stroke="#FFF6C8" stroke-width="2.4" opacity="0.65"/>
      </g>
    </g>`;
  })(),
};

/* ============================================================================
 * 10. Room Art Definition, Calibrated Slots, Catalogue & Presets
 * ========================================================================== */

export const musicRoomArt: RoomArtDefinition = {
  roomId: 'music-room',
  name: 'Music Room',
  storey: 4,
  column: 'Right',
  family: 'Creative',
  lookNames: ['Velvet Recital', 'The Record Club'],
  shell: musicRoomShell,
  shellOverlay: musicRoomShellOverlay,
  supportingAssets: [
    musicRoomWallClaret,
    musicRoomWallPeacock,
    musicRoomFloorOak,
    musicRoomPaintingLandscape,
    musicRoomCurtainVelvet,
    musicRoomCurtainOpen,
    musicRoomRugPersian,
    musicRoomRugScalloped,
    musicRoomStandLamp,
    musicRoomStandCabinet,
  ],
  pairAssets: [
    musicRoomInstrumentA,
    musicRoomInstrumentB,
    musicRoomStoolA,
    musicRoomStoolB,
    musicRoomSideA,
    musicRoomSideB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wallpaper',
      slotType: 'wallpaper',
      x: 40,
      y: 44,
      width: 920,
      height: 580,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 350, y: 168 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 40,
      y: 604,
      width: 920,
      height: 160,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 145, y: 718 },
    },
    {
      slotId: 'wall-art',
      label: 'Wall picture',
      slotType: 'wall-art',
      x: 434,
      y: 124,
      width: 228,
      height: 144,
      zIndex: 28,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 548, y: 196 },
    },
    {
      slotId: 'curtain',
      label: 'Window curtain',
      slotType: 'curtain',
      x: 48,
      y: 54,
      width: 254,
      height: 618,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 135, y: 248 },
    },
    {
      slotId: 'rug',
      label: 'Music room rug',
      slotType: 'rug',
      x: 68,
      y: 634,
      width: 864,
      height: 108,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 525, y: 714 },
    },
    {
      slotId: 'side-stand',
      label: 'Lamp or record cabinet',
      slotType: 'lamp',
      x: 560,
      y: 136,
      width: 384,
      height: 544,
      zIndex: 46,
      editable: true,
      acceptsSharedTypes: ['lamp', 'furniture'],
      hotspot: { x: 756, y: 312 },
    },
    {
      slotId: 'instrument',
      label: 'Piano',
      slotType: 'feature',
      x: 138,
      y: 214,
      width: 530,
      height: 484,
      zIndex: 50,
      editable: true,
      hotspot: { x: 356, y: 424 },
    },
    {
      slotId: 'stool',
      label: 'Piano stool',
      slotType: 'seat',
      x: 238,
      y: 534,
      width: 238,
      height: 166,
      zIndex: 62,
      editable: true,
      hotspot: { x: 357, y: 616 },
    },
    {
      slotId: 'side',
      label: 'Side instrument',
      slotType: 'accessory',
      x: 618,
      y: 375,
      width: 170,
      height: 324,
      zIndex: 66,
      subAnchors: {
        ground: { x: 618, y: 375, width: 170, height: 324, zIndex: 66 },
        tabletop: { x: 678, y: 228, width: 246, height: 230, zIndex: 68 },
      },
      editable: true,
      hotspot: { x: 702, y: 546 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'music-room-instrument-a',
      slotId: 'instrument',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Luxury',
      starter: true,
      collections: ['Enchanted Castle', 'English Country Cottage'],
      stripOrder: 1,
    },
    {
      assetId: 'music-room-instrument-b',
      slotId: 'instrument',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 2,
    },
    {
      assetId: 'music-room-stool-a',
      slotId: 'stool',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'Strawberry Garden'],
      stripOrder: 3,
    },
    {
      assetId: 'music-room-stool-b',
      slotId: 'stool',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 4,
    },
    {
      assetId: 'music-room-side-a',
      slotId: 'side',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Enchanted Castle'],
      stripOrder: 5,
    },
    {
      assetId: 'music-room-side-b',
      slotId: 'side',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
      stripOrder: 6,
    },
    {
      assetId: 'music-room-wall-claret',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'Strawberry Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-wall-peacock',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-painting-landscape',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-curtain-velvet',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'Strawberry Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-curtain-open',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: false,
      freeStarterAlt: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'music-room-rug-persian',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-rug-scalloped',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-stand-lamp',
      slotId: 'side-stand',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Enchanted Castle'],
    },
    {
      assetId: 'music-room-stand-cabinet',
      slotId: 'side-stand',
      slotType: 'lamp',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
    },
  ],
  lookA: {
    wallpaper: 'music-room-wall-claret',
    floor: 'music-room-floor-oak',
    'wall-art': 'music-room-painting-landscape',
    curtain: 'music-room-curtain-velvet',
    rug: 'music-room-rug-persian',
    'side-stand': 'music-room-stand-lamp',
    instrument: 'music-room-instrument-a',
    stool: 'music-room-stool-a',
    side: 'music-room-side-a',
  },
  lookB: {
    wallpaper: 'music-room-wall-peacock',
    floor: 'music-room-floor-oak',
    'wall-art': 'music-room-painting-landscape',
    curtain: 'music-room-curtain-open',
    rug: 'music-room-rug-scalloped',
    'side-stand': 'music-room-stand-cabinet',
    instrument: 'music-room-instrument-b',
    stool: 'music-room-stool-b',
    side: 'music-room-side-b',
  },
  starterLayout: {
    wallpaper: 'music-room-wall-claret',
    floor: 'music-room-floor-oak',
    'wall-art': 'music-room-painting-landscape',
    curtain: 'music-room-curtain-velvet',
    rug: 'music-room-rug-persian',
    'side-stand': 'music-room-stand-lamp',
    instrument: 'music-room-instrument-a',
    stool: 'music-room-stool-a',
    side: 'music-room-side-a',
  },
};
