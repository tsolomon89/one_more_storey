import type { SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  contactShadowEllipse,
  handDrawnStarPath,
  linGrad,
  paperToothPattern,
  radGrad,
  round2,
  seededRng,
  sparkleGlintPath,
  velvetToothPattern,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

/* ============================================================================
 * Phase 5 · Track 5 — Reading Treasures & Award Illustrations (8 SVGs)
 * Primary references:
 *   - 06-Treasures.png (shelf tiles, detail medallion, on-my-shelf bookmark)
 *   - 08-Decorating-on-a-laptop.png & 01-Living-Room.png (chair & wood finish)
 *
 * Material discipline:
 *   - Shared warm sepia contour ink, coprime paper/velvet/woodgrain tooth,
 *     bevelled burnished gold & sterling silver highlights, soft grounded
 *     contact shadows, crisp unmistakable silhouettes in both full-colour
 *     and muted sepia unearned states, zero rasters/CSS/scripts.
 * ========================================================================== */

const INK = STORYBOOK_INK.wood;
const INK_DEEP = STORYBOOK_INK.woodDeep;
const INK_GOLD = '#7E4D12';
const INK_LEAF = STORYBOOK_INK.leaf;
const INK_SILVER = '#464C5C';
const INK_PLUM = '#2F1F46';

/** Burnished antique gold & warm brass gradients shared across award pieces. */
function goldDefs(p: string): string {
  return [
    linGrad(
      `${p}-gold-diag`,
      [
        [0, '#FFF8BE'],
        [0.26, '#FBE07A'],
        [0.58, '#E3AC36'],
        [0.86, '#B87A18'],
        [1, '#85510D'],
      ],
      0,
      0,
      1,
      1,
    ),
    linGrad(
      `${p}-gold-v`,
      [
        [0, '#FFF9C6'],
        [0.32, '#F7D362'],
        [0.72, '#CC8E22'],
        [1, '#8A5410'],
      ],
      0,
      0,
      0,
      1,
    ),
    linGrad(
      `${p}-gold-h`,
      [
        [0, '#8A5410'],
        [0.24, '#E2AA36'],
        [0.48, '#FFF7BC'],
        [0.76, '#CE9022'],
        [1, '#78460B'],
      ],
      0,
      0,
      1,
      0,
    ),
    radGrad(
      `${p}-gold-orb`,
      [
        [0, '#FFFDE0'],
        [0.42, '#F8D464'],
        [0.82, '#C0801A'],
        [1, '#78460C'],
      ],
      0.34,
      0.3,
      0.7,
    ),
  ].join('');
}

/** Faceted bevelled 5-point golden storybook star emblem. */
function bevelStar(cx: number, cy: number, r: number, p: string): string {
  const outer = handDrawnStarPath(cx, cy, r, r * 0.44);
  const inner = handDrawnStarPath(cx, cy - r * 0.04, r * 0.62, r * 0.28);
  return `
    <g stroke-linejoin="round">
      <path d="${outer}" fill="url(#${p}-gold-diag)" stroke="${INK_GOLD}" stroke-width="${round2(Math.max(1.2, r * 0.1))}"/>
      <path d="${inner}" fill="#FFFBE2" opacity="0.62"/>
      <circle cx="${round2(cx - r * 0.14)}" cy="${round2(cy - r * 0.18)}" r="${round2(Math.max(1.1, r * 0.11))}" fill="#FFFFFF" opacity="0.72"/>
    </g>`;
}

/** Rich storybook book row for the enchanted Special Bookcase award. */
function awardBookRow(
  xStart: number,
  yBottom: number,
  totalWidth: number,
  maxHeight: number,
  seed: number,
): string {
  const rng = seededRng(seed);
  const bindings: ReadonlyArray<readonly [string, string, string]> = [
    ['#B63E38', '#782220', '#FCE08A'], // Crimson
    ['#3B6694', '#224064', '#F8D878'], // Cobalt
    ['#487E4E', '#2B5232', '#F8E092'], // Forest
    ['#CE9236', '#8E5C18', '#FFF2C0'], // Honey ochre
    ['#7B4C84', '#4C2B54', '#F6D88A'], // Plum
    ['#367E7C', '#1F5050', '#F4DF9E'], // Teal
    ['#C2623E', '#843B20', '#FCE4A2'], // Terracotta
    ['#545E98', '#333A6A', '#FAE088'], // Twilight blue
  ];

  const elems: string[] = [];
  let x = xStart;
  let i = 0;
  while (x < xStart + totalWidth - 13) {
    const remaining = xStart + totalWidth - x;
    const w = Math.min(remaining, Math.round(16 + rng() * 9));
    const h = Math.round(maxHeight * (0.76 + rng() * 0.24));
    const y = yBottom - h;
    const [base, shade, gilt] = bindings[(i + seed) % bindings.length]!;
    const cx = round2(x + w * 0.5);

    elems.push(
      // Cream top page edge glimpse
      `<polygon points="${x + 1},${y} ${x + w - 1},${y} ${x + w - 2.5},${y - 3.2} ${x + 2.5},${y - 3.2}" fill="#EFE1BE" stroke="${INK}" stroke-width="0.95"/>`,
      // Main leather/cloth spine
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.8" fill="${base}" stroke="${INK}" stroke-width="1.65"/>`,
      // Right-edge shadow & left specular highlight
      `<rect x="${round2(x + w - 4.8)}" y="${y + 1.2}" width="3.8" height="${h - 2.4}" rx="1.2" fill="${shade}" opacity="0.56"/>`,
      `<line x1="${x + 3.2}" y1="${y + 3.5}" x2="${x + 3.2}" y2="${yBottom - 3.5}" stroke="#FFF7DF" stroke-width="1.25" opacity="0.34"/>`,
      // Raised gold tooling bands
      `<line x1="${x + 1.8}" y1="${y + 10}" x2="${x + w - 1.8}" y2="${y + 10}" stroke="${gilt}" stroke-width="2.1"/>`,
      `<line x1="${x + 1.8}" y1="${y + 14.5}" x2="${x + w - 1.8}" y2="${y + 14.5}" stroke="${gilt}" stroke-width="1.1" opacity="0.78"/>`,
      `<line x1="${x + 1.8}" y1="${yBottom - 11}" x2="${x + w - 1.8}" y2="${yBottom - 11}" stroke="${gilt}" stroke-width="2.1"/>`,
      // Subtle center diamond/star motif
      i % 2 === 0
        ? `<path d="${sparkleGlintPath(cx, round2(y + h * 0.48), 3.4)}" fill="${gilt}" opacity="0.88"/>`
        : `<circle cx="${cx}" cy="${round2(y + h * 0.48)}" r="2.2" fill="${gilt}" opacity="0.82"/>`,
    );
    x += w + 1;
    i++;
  }
  return elems.join('');
}

export const awardAssets: SvgAssetDef[] = [
  /* --------------------------------------------------------------------------
   * 1. awards-golden-bookmark (First finished book — Board 06 center panel!)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-golden-bookmark',
    name: 'Golden Bookmark',
    ariaLabel: 'Engraved hammered-gold bookmark with raised botanical laurel branch, embossed star, braided golden rope loop, and silky multi-strand tassel',
    viewBox: '0 0 240 320',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      // Braided cord helix segments along the sweeping arch from eyelet to tassel collar
      const cordBeams = [
        'M 114 48 C 122 36 134 26 146 28',
        'M 136 28 C 148 26 160 32 168 44',
        'M 162 36 C 172 48 178 62 178 78',
        'M 176 68 C 180 86 178 104 176 120',
        'M 174 110 C 178 126 178 140 176 152',
      ];
      return `
  <defs>
    ${goldDefs(p)}
    ${paperToothPattern(`${p}-tooth`, '#FFFCE2', '#7E4C10', 7101, 0.22, 0.16)}
    ${radGrad(`${p}-glow`, [[0, '#FFF8BA', 0.56], [0.55, '#F6CE58', 0.18], [1, '#F6CE58', 0]], 0.5, 0.5, 0.52)}
    ${linGrad(`${p}-tassel-grad`, [[0, '#FFF4AE'], [0.35, '#F4C64E'], [0.75, '#C8891E'], [1, '#945B10']], 0, 0, 1, 0)}
  </defs>

  <g id="${p}-aura">
    <ellipse cx="116" cy="172" rx="92" ry="118" fill="url(#${p}-glow)"/>
    <path d="${sparkleGlintPath(38, 76, 11)}" fill="#FFF9CA" stroke="#D29A26" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(206, 122, 9.5)}" fill="#FFF9CA" stroke="#D29A26" stroke-width="0.85"/>
    <path d="${sparkleGlintPath(44, 232, 8.5)}" fill="#FFF9CA" stroke="#D29A26" stroke-width="0.85"/>
    <circle cx="52" cy="112" r="2.2" fill="#FFF8CA" opacity="0.9"/>
    <circle cx="200" cy="84" r="2.4" fill="#FFF8CA" opacity="0.85"/>
    <circle cx="196" cy="256" r="2.0" fill="#FFF8CA" opacity="0.85"/>
  </g>

  ${contactShadowEllipse(124, 294, 72, 11, 0.24)}

  <g id="${p}-tassel" stroke-linejoin="round" stroke-linecap="round">
    <!-- Thick braided golden cord looping gracefully out of eyelet -->
    <path d="M 110 56 C 122 18 178 20 180 72 C 181 102 178 130 176 154"
          fill="none" stroke="${INK}" stroke-width="15.5"/>
    <path d="M 110 56 C 122 18 178 20 180 72 C 181 102 178 130 176 154"
          fill="none" stroke="url(#${p}-gold-diag)" stroke-width="10.2"/>
    <path d="M 114 50 C 126 22 172 24 176 70" fill="none" stroke="#FFF9CC" stroke-width="2.2" opacity="0.72"/>
    ${cordBeams.map((d) => `<path d="${d}" fill="none" stroke="${INK_GOLD}" stroke-width="2.0" opacity="0.74"/>`).join('')}

    <!-- Turned beaded gold tassel cap -->
    <ellipse cx="176" cy="154" rx="14.5" ry="9.5" fill="url(#${p}-gold-h)" stroke="${INK}" stroke-width="2.3"/>
    <ellipse cx="176" cy="162" rx="11.5" ry="5.5" fill="url(#${p}-gold-h)" stroke="${INK}" stroke-width="2.0"/>
    <path d="M 166 151 Q 176 147 186 151" fill="none" stroke="#FFFBE0" stroke-width="1.6" opacity="0.78"/>

    <!-- Flowing multi-strand silky golden tassel skirt -->
    <path d="M 164 166 L 188 166 C 194 190 202 214 205 234 C 194 242 184 240 176 244 C 168 240 158 242 147 234 C 150 214 158 190 164 166 Z"
          fill="url(#${p}-tassel-grad)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M 164 166 L 188 166 C 194 190 202 214 205 234 C 194 242 184 240 176 244 C 168 240 158 242 147 234 C 150 214 158 190 164 166 Z"
          fill="url(#${p}-tooth)" opacity="0.58"/>
    <g stroke="${INK_GOLD}" stroke-width="1.35" opacity="0.76">
      <path d="M 167 169 C 164 194 159 216 155 235"/>
      <path d="M 172 169 C 170 196 168 218 166 239"/>
      <path d="M 176 169 L 176 242"/>
      <path d="M 180 169 C 182 196 184 218 186 239"/>
      <path d="M 185 169 C 188 194 193 216 197 235"/>
    </g>
    <path d="M 170 174 C 168 196 166 214 164 230 M 179 174 C 181 196 183 214 185 230"
          fill="none" stroke="#FFFAD0" stroke-width="1.2" opacity="0.64"/>
  </g>

  <g id="${p}-bookmark-plate" transform="rotate(-7.5 104 176)" stroke-linejoin="round">
    <!-- Thick bevelled 3D golden edge depth -->
    <path d="M 70 58 C 70 46 78 39 94 39 L 130 39 C 146 39 155 46 155 58 L 155 295 L 112 266 L 70 295 Z"
          fill="#9E6212" stroke="${INK}" stroke-width="2.6"/>
    <!-- Front embossed hammered-gold plate -->
    <path d="M 65 55 C 65 43 73 36 90 36 L 126 36 C 142 36 150 43 150 55 L 150 290 L 107.5 261 L 65 290 Z"
          fill="url(#${p}-gold-diag)" stroke="${INK}" stroke-width="2.8"/>
    <path d="M 65 55 C 65 43 73 36 90 36 L 126 36 C 142 36 150 43 150 55 L 150 290 L 107.5 261 L 65 290 Z"
          fill="url(#${p}-tooth)" opacity="0.62"/>
    <!-- Sunlit left-top bevel catchlight & recessed inner chased frame -->
    <path d="M 71 54 C 71 46 76 42 90 42 L 126 42" fill="none" stroke="#FFFCE4" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>
    <path d="M 75 56 L 140 56 L 140 272 L 107.5 249 L 75 272 Z"
          fill="none" stroke="${INK_GOLD}" stroke-width="1.65" opacity="0.85"/>
    <path d="M 78 59 L 137 59 L 137 268 L 107.5 246 L 78 268 Z"
          fill="none" stroke="#FFF7C4" stroke-width="1.15" opacity="0.58"/>

    <!-- Reinforced eyelet ring -->
    <circle cx="107.5" cy="63" r="10.5" fill="url(#${p}-gold-h)" stroke="${INK}" stroke-width="2.0"/>
    <circle cx="107.5" cy="63" r="5.6" fill="#462814" stroke="${INK_GOLD}" stroke-width="1.4"/>

    <!-- Engraved curving botanical laurel branch with sculpted relief leaves (Board 06!) -->
    <path d="M 107.5 200 C 98 164 117 128 107.5 84" fill="none" stroke="${INK_GOLD}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 106.5 198 C 97 162 116 126 106.5 84" fill="none" stroke="#FFF9CC" stroke-width="1.0" stroke-linecap="round" opacity="0.65"/>
    <g stroke="${INK_GOLD}" stroke-width="1.35">
      <path d="M 105 98 C 94 92 86 96 84 104 C 92 108 101 106 105 98 Z" fill="#FFF8CA"/>
      <path d="M 110 110 C 122 104 130 108 132 116 C 124 120 114 118 110 110 Z" fill="#FFF0A0"/>
      <path d="M 104 128 C 92 122 83 128 82 136 C 91 140 100 137 104 128 Z" fill="#FFF8CA"/>
      <path d="M 110 144 C 122 138 131 144 132 152 C 123 156 114 153 110 144 Z" fill="#FFF0A0"/>
      <path d="M 104 162 C 92 157 84 164 83 172 C 92 175 101 171 104 162 Z" fill="#FFF8CA"/>
      <path d="M 110 176 C 121 172 129 178 130 186 C 121 189 113 185 110 176 Z" fill="#FFF0A0"/>
    </g>

    <!-- Recessed embossed golden 5-point star near dovetail notch -->
    <path d="${handDrawnStarPath(107.5, 224, 17, 7.4)}" fill="#A86B14" opacity="0.45"/>
    ${bevelStar(107.5, 222.5, 16, p)}
  </g>`;
    })(),
  },

  /* --------------------------------------------------------------------------
   * 2. awards-trophy (10 distinct finished works — Board 06 row 1 center!)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-trophy',
    name: 'Reading Trophy',
    ariaLabel: 'Hand-engraved antique sterling silver reading chalice trophy with S-scrolled handles, laurel wreath, golden star emblem, and stepped plinth',
    viewBox: '0 0 260 300',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      return `
  <defs>
    ${goldDefs(p)}
    ${paperToothPattern(`${p}-tooth`, '#FFFFFF', '#50566A', 7102, 0.2, 0.16)}
    ${linGrad(`${p}-silver`, [[0, '#7C8192'], [0.22, '#DFE2EC'], [0.44, '#FFFFFF'], [0.68, '#B8BDCB'], [0.88, '#7A7F90'], [1, '#A6ABB9']], 0, 0, 1, 0)}
    ${linGrad(`${p}-silver-v`, [[0, '#F8F9FD'], [0.46, '#C8CDD9'], [1, '#7D8294']], 0, 0, 0, 1)}
    ${linGrad(`${p}-plinth`, [[0, '#9A9EA8'], [0.32, '#E2E4EC'], [0.7, '#8E92A0'], [1, '#585C68']], 0, 0, 1, 0)}
    ${linGrad(`${p}-bowl-in`, [[0, '#6A6E7E'], [0.55, '#A8ACBA'], [1, '#E4E6EF']], 0, 0, 0, 1)}
  </defs>

  ${contactShadowEllipse(130, 281, 66, 10, 0.28)}

  <!-- Gracefully S-scrolled classical chalice handles -->
  <g id="${p}-handles" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 70 76 C 34 64 20 100 38 132 C 50 152 68 158 84 152" stroke="${INK_SILVER}" stroke-width="14.5"/>
    <path d="M 70 76 C 34 64 20 100 38 132 C 50 152 68 158 84 152" stroke="url(#${p}-silver)" stroke-width="9"/>
    <path d="M 66 77 C 36 68 26 98 40 126" stroke="#FFFFFF" stroke-width="2.1" opacity="0.75"/>

    <path d="M 190 76 C 226 64 240 100 222 132 C 210 152 192 158 176 152" stroke="${INK_SILVER}" stroke-width="14.5"/>
    <path d="M 190 76 C 226 64 240 100 222 132 C 210 152 192 158 176 152" stroke="url(#${p}-silver)" stroke-width="9"/>
    <path d="M 194 77 C 224 68 234 98 220 126" stroke="#FFFFFF" stroke-width="2.1" opacity="0.65"/>
  </g>

  <g id="${p}-cup" stroke-linejoin="round">
    <!-- Stepped antique silver & bronze-lined pedestal plinth -->
    <rect x="70" y="256" width="120" height="24" rx="5" fill="url(#${p}-plinth)" stroke="${INK}" stroke-width="2.6"/>
    <rect x="70" y="256" width="120" height="24" rx="5" fill="url(#${p}-tooth)" opacity="0.48"/>
    <rect x="82" y="244" width="96" height="14" rx="3" fill="url(#${p}-silver)" stroke="${INK}" stroke-width="2.2"/>
    <path d="M 88 244 C 98 228 110 222 114 214 L 146 214 C 150 222 162 228 172 244 Z"
          fill="url(#${p}-silver)" stroke="${INK}" stroke-width="2.4"/>
    <line x1="78" y1="261" x2="182" y2="261" stroke="#FFFFFF" stroke-width="1.5" opacity="0.62"/>

    <!-- Turned baluster stem & gilded brass waist knop -->
    <path d="M 116 184 L 144 184 L 140 216 L 120 216 Z" fill="url(#${p}-silver)" stroke="${INK}" stroke-width="2.3"/>
    <ellipse cx="130" cy="198" rx="20" ry="8.5" fill="url(#${p}-gold-h)" stroke="${INK}" stroke-width="2.1"/>
    <ellipse cx="130" cy="214" rx="18" ry="5.5" fill="url(#${p}-silver)" stroke="${INK}" stroke-width="1.9"/>

    <!-- Fluted silver chalice bowl with warm metallic bounce & rim molding -->
    <path d="M 62 62 L 198 62 C 197 132 178 186 130 188 C 82 186 63 132 62 62 Z"
          fill="url(#${p}-silver)" stroke="${INK}" stroke-width="2.8"/>
    <path d="M 62 62 L 198 62 C 197 132 178 186 130 188 C 82 186 63 132 62 62 Z"
          fill="url(#${p}-tooth)" opacity="0.44"/>
    <!-- Vertical brushed specular sheen & lower gadroon flutes -->
    <path d="M 84 74 C 85 118 94 156 112 174" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.52"/>
    <path d="M 96 154 C 106 168 118 176 130 177 C 142 176 154 168 164 154" fill="none" stroke="#6E7486" stroke-width="1.8" opacity="0.62"/>
    <!-- Molded top lip rim -->
    <ellipse cx="130" cy="62" rx="70" ry="13.5" fill="url(#${p}-silver-v)" stroke="${INK}" stroke-width="2.6"/>
    <ellipse cx="130" cy="62" rx="61" ry="8.5" fill="url(#${p}-bowl-in)" stroke="${INK_SILVER}" stroke-width="1.4"/>

    <!-- Engraved botanical laurel wreath framing golden star crest -->
    <g fill="none" stroke="#7A5A20" stroke-width="2.0" stroke-linecap="round">
      <path d="M 118 156 C 90 144 86 106 108 86"/>
      <path d="M 142 156 C 170 144 174 106 152 86"/>
    </g>
    <g fill="#E4C678" stroke="#7A5A20" stroke-width="1.15">
      <ellipse cx="94" cy="108" rx="6.5" ry="3.2" transform="rotate(-38 94 108)"/>
      <ellipse cx="92" cy="124" rx="6.5" ry="3.2" transform="rotate(-14 92 124)"/>
      <ellipse cx="98" cy="140" rx="6.5" ry="3.2" transform="rotate(18 98 140)"/>
      <ellipse cx="166" cy="108" rx="6.5" ry="3.2" transform="rotate(38 166 108)"/>
      <ellipse cx="168" cy="124" rx="6.5" ry="3.2" transform="rotate(14 168 124)"/>
      <ellipse cx="162" cy="140" rx="6.5" ry="3.2" transform="rotate(-18 162 140)"/>
    </g>
    ${bevelStar(130, 118, 16, p)}
    <path d="${sparkleGlintPath(76, 48, 8)}" fill="#FFFBE0" stroke="#C89226" stroke-width="0.75"/>
    <path d="${sparkleGlintPath(192, 46, 6.5)}" fill="#FFFBE0" stroke="#C89226" stroke-width="0.7"/>
  </g>`;
    })(),
  },

  /* --------------------------------------------------------------------------
   * 3. awards-chair (10,000 known words read — Board 06 row 1 right!)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-chair',
    name: 'Reading Chair',
    ariaLabel: 'Plush crimson scalloped-shell storybook reading armchair with velvet channel tufting, honey-oak bun feet, and embroidered strawberry cushion',
    viewBox: '0 0 320 320',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      return `
  <defs>
    ${woodGradients(p)}
    ${goldDefs(p)}
    ${velvetToothPattern(`${p}-velvet-tooth`, '#F6A49B', '#6A1416', 7103)}
    ${paperToothPattern(`${p}-linen`, '#FFFDF4', '#987E5E', 7104, 0.16, 0.14)}
    ${radGrad(`${p}-crimson`, [[0, '#F07C72'], [0.46, '#C83B37'], [0.85, '#962222'], [1, '#6C1416']], 0.42, 0.28, 0.72)}
    ${radGrad(`${p}-seat`, [[0, '#EE766C'], [0.58, '#C83A36'], [1, '#841B1C']], 0.45, 0.35, 0.7)}
  </defs>

  ${contactShadowEllipse(160, 290, 114, 16, 0.3)}

  <!-- Turned honey-oak bun legs -->
  <g id="${p}-legs" stroke-linejoin="round">
    <path d="M 80 256 L 104 256 L 100 286 C 95 292 85 292 80 286 Z" fill="url(#${p}-wood-v)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M 216 256 L 240 256 L 240 286 C 235 292 225 292 220 286 Z" fill="url(#${p}-wood-v)" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="92" cy="272" rx="11" ry="4" fill="none" stroke="#6B3C14" stroke-width="1.3" opacity="0.65"/>
    <ellipse cx="228" cy="272" rx="11" ry="4" fill="none" stroke="#6B3C14" stroke-width="1.3" opacity="0.65"/>
  </g>

  <g id="${p}-body" stroke-linejoin="round">
    <!-- Scalloped 5-lobe raspberry-crimson velvet shell backrest -->
    <path d="M 60 192 C 42 132 58 72 94 64 C 106 38 136 32 160 40 C 184 32 214 38 226 64 C 262 72 278 132 260 192 Z"
          fill="url(#${p}-crimson)" stroke="${INK}" stroke-width="2.8"/>
    <path d="M 60 192 C 42 132 58 72 94 64 C 106 38 136 32 160 40 C 184 32 214 38 226 64 C 262 72 278 132 260 192 Z"
          fill="url(#${p}-velvet-tooth)" opacity="0.72"/>
    <!-- Deep channel-tuft crease shadows & soft upper lobe catchlights -->
    <path d="M 96 68 C 105 110 110 148 112 188 M 132 48 C 136 96 138 142 138 186 M 188 48 C 184 96 182 142 182 186 M 224 68 C 215 110 210 148 208 188"
          fill="none" stroke="#681214" stroke-width="2.3" stroke-linecap="round" opacity="0.78"/>
    <path d="M 68 112 C 74 82 90 66 112 54 C 138 42 182 42 208 54 C 230 66 246 82 252 112"
          fill="none" stroke="#FFD0C4" stroke-width="2.6" stroke-linecap="round" opacity="0.46"/>

    <!-- Rolled tufted armrests -->
    <path d="M 42 178 C 40 146 84 142 96 174 L 96 258 L 54 258 C 44 236 42 204 42 178 Z"
          fill="url(#${p}-crimson)" stroke="${INK}" stroke-width="2.7"/>
    <path d="M 42 178 C 40 146 84 142 96 174 L 96 258 L 54 258 C 44 236 42 204 42 178 Z"
          fill="url(#${p}-velvet-tooth)" opacity="0.68"/>
    <path d="M 52 164 C 60 154 78 156 84 168" fill="none" stroke="#FFC8BC" stroke-width="2.2" stroke-linecap="round" opacity="0.54"/>

    <path d="M 278 178 C 280 146 236 142 224 174 L 224 258 L 266 258 C 276 236 278 204 278 178 Z"
          fill="url(#${p}-crimson)" stroke="${INK}" stroke-width="2.7"/>
    <path d="M 278 178 C 280 146 236 142 224 174 L 224 258 L 266 258 C 276 236 278 204 278 178 Z"
          fill="url(#${p}-velvet-tooth)" opacity="0.68"/>
    <path d="M 268 164 C 260 154 242 156 236 168" fill="none" stroke="#FFC8BC" stroke-width="2.2" stroke-linecap="round" opacity="0.48"/>

    <!-- Plump seat cushion & piped lower apron -->
    <path d="M 78 214 C 78 194 98 188 160 188 C 222 188 242 194 242 214 L 242 238 L 78 238 Z"
          fill="url(#${p}-seat)" stroke="${INK}" stroke-width="2.7"/>
    <path d="M 78 214 C 78 194 98 188 160 188 C 222 188 242 194 242 214 L 242 238 L 78 238 Z"
          fill="url(#${p}-velvet-tooth)" opacity="0.66"/>
    <rect x="72" y="232" width="176" height="28" rx="8" fill="#A62624" stroke="${INK}" stroke-width="2.6"/>
    <line x1="80" y1="237" x2="240" y2="237" stroke="#F6C868" stroke-width="2.0" opacity="0.72"/>
  </g>

  <!-- Plump cream linen throw pillow embroidered with twin scarlet strawberries (Board 06!) -->
  <g id="${p}-cushion" stroke-linejoin="round">
    <path d="M 114 132 C 134 124 186 124 206 132 C 210 154 210 182 204 200 C 182 206 138 206 116 200 C 110 182 110 154 114 132 Z"
          fill="#FFF8E6" stroke="${INK}" stroke-width="2.4"/>
    <path d="M 114 132 C 134 124 186 124 206 132 C 210 154 210 182 204 200 C 182 206 138 206 116 200 C 110 182 110 154 114 132 Z"
          fill="url(#${p}-linen)" opacity="0.64"/>
    <path d="M 122 138 C 142 132 178 132 198 138 C 201 156 201 178 196 193 C 176 198 144 198 124 193 C 119 178 119 156 122 138 Z"
          fill="none" stroke="#D49A42" stroke-width="1.35" stroke-dasharray="4 3"/>
    <!-- Vine & leaves -->
    <path d="M 138 156 Q 160 142 182 156" fill="none" stroke="${INK_LEAF}" stroke-width="2.3" stroke-linecap="round"/>
    <ellipse cx="160" cy="144" rx="7" ry="4" fill="#6F9A48" stroke="${INK_LEAF}" stroke-width="1.1"/>
    <!-- Left & right painted strawberries with golden seeds -->
    <path d="M 145 156 C 155 156 159 168 154 179 C 151 186 147 189 145 189 C 143 189 139 186 136 179 C 131 168 135 156 145 156 Z"
          fill="#D43A34" stroke="${INK}" stroke-width="1.6"/>
    <path d="M 138 158 L 145 151 L 152 158 L 145 162 Z" fill="#527C36" stroke="${INK_LEAF}" stroke-width="0.9"/>
    <g fill="#FCE694"><circle cx="142" cy="168" r="1.1"/><circle cx="148" cy="170" r="1.1"/><circle cx="145" cy="177" r="1.1"/></g>

    <path d="M 175 156 C 185 156 189 168 184 179 C 181 186 177 189 175 189 C 173 189 169 186 166 179 C 161 168 165 156 175 156 Z"
          fill="#DE483E" stroke="${INK}" stroke-width="1.6"/>
    <path d="M 168 158 L 175 151 L 182 158 L 175 162 Z" fill="#527C36" stroke="${INK_LEAF}" stroke-width="0.9"/>
    <g fill="#FCE694"><circle cx="172" cy="168" r="1.1"/><circle cx="178" cy="170" r="1.1"/><circle cx="175" cy="177" r="1.1"/></g>
  </g>`;
    })(),
  },

  /* --------------------------------------------------------------------------
   * 4. awards-clock (100,000 known words read — Board 06 row 2 left!)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-clock',
    name: 'Grandfather Clock',
    ariaLabel: 'Carved warm-walnut storybook grandfather clock with antique ivory face, brass pendulum, hanging weights, and gilded finial',
    viewBox: '0 0 220 340',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      const ticks: string[] = [];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r1 = i % 3 === 0 ? 27 : 30;
        const r2 = 34;
        ticks.push(
          `<line x1="${round2(110 + Math.cos(a) * r1)}" y1="${round2(96 + Math.sin(a) * r1)}" x2="${round2(110 + Math.cos(a) * r2)}" y2="${round2(96 + Math.sin(a) * r2)}" stroke="${INK_DEEP}" stroke-width="${i % 3 === 0 ? 2.2 : 1.3}" stroke-linecap="round"/>`,
        );
      }
      return `
  <defs>
    ${goldDefs(p)}
    ${woodGrainPatterns(p, 'walnut', 7105)}
    ${paperToothPattern(`${p}-tooth`, '#FFF4D8', '#4A240E', 7106, 0.18, 0.16)}
    ${linGrad(`${p}-walnut`, [[0, '#5A3016'], [0.28, '#A46434'], [0.56, '#BC7842'], [0.82, '#7D4620'], [1, '#4A2410']], 0, 0, 1, 0)}
    ${linGrad(`${p}-walnut-d`, [[0, '#6E3C1C'], [0.5, '#4A2510'], [1, '#321608']], 0, 0, 1, 0)}
    ${radGrad(`${p}-dial`, [[0, '#FFFDF2'], [0.76, '#F7EBD0'], [1, '#DECAA2']], 0.45, 0.4, 0.65)}
  </defs>

  ${contactShadowEllipse(110, 326, 72, 10, 0.3)}

  <g id="${p}-clock-case" stroke-linejoin="round">
    <!-- Stepped carved walnut base plinth with recessed bevel panel -->
    <rect x="42" y="294" width="136" height="30" rx="5" fill="url(#${p}-walnut)" stroke="${INK_DEEP}" stroke-width="2.6"/>
    <rect x="42" y="294" width="136" height="30" rx="5" fill="url(#${p}-wg-h)" opacity="0.48"/>
    <rect x="52" y="262" width="116" height="34" rx="3" fill="url(#${p}-walnut)" stroke="${INK_DEEP}" stroke-width="2.4"/>
    <rect x="64" y="270" width="92" height="18" rx="2" fill="url(#${p}-walnut-d)" stroke="#3D1E0C" stroke-width="1.4"/>
    <line x1="48" y1="298" x2="172" y2="298" stroke="#F6C884" stroke-width="1.3" opacity="0.55"/>

    <!-- Waist trunk with carved edge pilasters & glass pendulum showcase -->
    <rect x="60" y="144" width="100" height="120" fill="url(#${p}-walnut)" stroke="${INK_DEEP}" stroke-width="2.5"/>
    <rect x="60" y="144" width="100" height="120" fill="url(#${p}-wg-v)" opacity="0.52"/>
    <!-- Dark walnut glazed interior cavity -->
    <path d="M 76 254 L 76 168 C 76 148 144 148 144 168 L 144 254 Z"
          fill="#2A160B" stroke="#C88B44" stroke-width="3.0"/>
    <path d="M 76 254 L 76 168 C 76 148 144 148 144 168 L 144 254 Z"
          fill="none" stroke="${INK_DEEP}" stroke-width="1.6"/>
    <!-- Hanging brass chime weights -->
    <line x1="92" y1="158" x2="92" y2="196" stroke="#B68430" stroke-width="1.4"/>
    <rect x="86" y="196" width="12" height="24" rx="3" fill="url(#${p}-gold-h)" stroke="${INK_DEEP}" stroke-width="1.4"/>
    <line x1="128" y1="158" x2="128" y2="188" stroke="#B68430" stroke-width="1.4"/>
    <rect x="122" y="188" width="12" height="24" rx="3" fill="url(#${p}-gold-h)" stroke="${INK_DEEP}" stroke-width="1.4"/>
    <!-- Gleaming swung brass pendulum rod & sun bob -->
    <line x1="110" y1="154" x2="110" y2="228" stroke="#FCE284" stroke-width="3.0"/>
    <circle cx="110" cy="232" r="15.5" fill="url(#${p}-gold-orb)" stroke="${INK_DEEP}" stroke-width="2.1"/>
    <circle cx="110" cy="232" r="9.5" fill="none" stroke="${INK_GOLD}" stroke-width="1.1" opacity="0.72"/>
    <!-- Diagonal glass reflection glare -->
    <path d="M 82 178 L 122 158 M 82 194 L 136 168" stroke="#FFFFFF" stroke-width="2.0" opacity="0.22" stroke-linecap="round"/>

    <!-- Arched moulded bonnet hood, brass finial & cornice collar -->
    <path d="M 46 144 L 46 82 C 46 36 174 36 174 82 L 174 144 Z"
          fill="url(#${p}-walnut)" stroke="${INK_DEEP}" stroke-width="2.7"/>
    <path d="M 46 144 L 46 82 C 46 36 174 36 174 82 L 174 144 Z"
          fill="url(#${p}-wg-v)" opacity="0.48"/>
    <rect x="42" y="138" width="136" height="10" rx="3" fill="url(#${p}-walnut)" stroke="${INK_DEEP}" stroke-width="2.1"/>
    <!-- Turned brass crown finial -->
    <path d="M 103 44 L 117 44 L 114 34 L 106 34 Z" fill="url(#${p}-gold-h)" stroke="${INK_DEEP}" stroke-width="1.8"/>
    <circle cx="110" cy="26" r="9.5" fill="url(#${p}-gold-orb)" stroke="${INK_DEEP}" stroke-width="2.0"/>

    <!-- Antique ivory dial face, brass bezel & ornate dark hands -->
    <circle cx="110" cy="96" r="41" fill="url(#${p}-gold-diag)" stroke="${INK_DEEP}" stroke-width="2.3"/>
    <circle cx="110" cy="96" r="36.5" fill="url(#${p}-dial)" stroke="${INK_GOLD}" stroke-width="1.5"/>
    <circle cx="110" cy="96" r="36" fill="url(#${p}-tooth)" opacity="0.42"/>
    ${ticks.join('')}
    <line x1="110" y1="96" x2="110" y2="71" stroke="${INK_DEEP}" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="110" y1="96" x2="128" y2="104" stroke="${INK_DEEP}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="110" cy="96" r="4.5" fill="url(#${p}-gold-orb)" stroke="${INK_DEEP}" stroke-width="1.3"/>
  </g>`;
    })(),
  },

  /* --------------------------------------------------------------------------
   * 5. awards-writing-desk (5 distinct books by one author — Board 06 row 2 right!)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-writing-desk',
    name: "Author's Writing Desk",
    ariaLabel: 'Carved walnut writing desk with parchment manuscript, starry midnight crescent-moon inkwell, and sweeping golden feather quill',
    viewBox: '0 0 300 300',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      return `
  <defs>
    ${woodGradients(p, 'walnut')}
    ${goldDefs(p)}
    ${woodGrainPatterns(p, 'walnut', 7107)}
    ${paperToothPattern(`${p}-tooth`, '#FFF6DA', '#4A240E', 7108, 0.18, 0.16)}
    ${linGrad(`${p}-desk`, [[0, '#C48446'], [0.46, '#945A28'], [1, '#5E3414']], 0, 0, 0, 1)}
    ${radGrad(`${p}-inkpot`, [[0, '#6E7CC6'], [0.54, '#343D7E'], [1, '#1A1F4A']], 0.34, 0.3, 0.7)}
    ${linGrad(`${p}-quill`, [[0, '#FFFBE0'], [0.35, '#FCE076'], [0.76, '#D69824'], [1, '#985E12']], 0, 0, 1, 1)}
  </defs>

  ${contactShadowEllipse(150, 282, 118, 13, 0.28)}

  <g id="${p}-desk-structure" stroke-linejoin="round">
    <!-- Turned tapered walnut legs -->
    <path d="M 46 202 L 66 202 L 62 280 C 59 285 53 285 50 280 Z" fill="url(#${p}-wood-v)" stroke="${INK_DEEP}" stroke-width="2.3"/>
    <path d="M 234 202 L 254 202 L 250 280 C 247 285 241 285 238 280 Z" fill="url(#${p}-wood-v)" stroke="${INK_DEEP}" stroke-width="2.3"/>
    <!-- Rear recessed legs -->
    <rect x="74" y="206" width="13" height="62" rx="3" fill="#5A3216" stroke="${INK_DEEP}" stroke-width="1.8"/>
    <rect x="213" y="206" width="13" height="62" rx="3" fill="#5A3216" stroke="${INK_DEEP}" stroke-width="1.8"/>

    <!-- Bevelled desk apron & twin panelled drawers with brass knobs -->
    <rect x="38" y="160" width="224" height="52" rx="6" fill="url(#${p}-desk)" stroke="${INK_DEEP}" stroke-width="2.6"/>
    <rect x="38" y="160" width="224" height="52" rx="6" fill="url(#${p}-wg-h)" opacity="0.5"/>
    <rect x="54" y="170" width="88" height="32" rx="4" fill="#A66834" stroke="${INK_DEEP}" stroke-width="1.9"/>
    <rect x="60" y="175" width="76" height="22" rx="2" fill="none" stroke="#6E3E18" stroke-width="1.1" opacity="0.72"/>
    <circle cx="98" cy="186" r="5.5" fill="url(#${p}-gold-orb)" stroke="${INK_DEEP}" stroke-width="1.5"/>

    <rect x="158" y="170" width="88" height="32" rx="4" fill="#A66834" stroke="${INK_DEEP}" stroke-width="1.9"/>
    <rect x="164" y="175" width="76" height="22" rx="2" fill="none" stroke="#6E3E18" stroke-width="1.1" opacity="0.72"/>
    <circle cx="202" cy="186" r="5.5" fill="url(#${p}-gold-orb)" stroke="${INK_DEEP}" stroke-width="1.5"/>

    <!-- Moulded overhanging walnut tabletop -->
    <path d="M 26 160 L 48 134 L 252 134 L 274 160 Z" fill="url(#${p}-wood-h)" stroke="${INK_DEEP}" stroke-width="2.5"/>
    <path d="M 26 160 L 48 134 L 252 134 L 274 160 Z" fill="url(#${p}-wg-h)" opacity="0.46"/>
    <rect x="26" y="158" width="248" height="9" rx="3" fill="url(#${p}-desk)" stroke="${INK_DEEP}" stroke-width="2.1"/>
    <line x1="36" y1="161" x2="264" y2="161" stroke="#FCE09A" stroke-width="1.3" opacity="0.65"/>

    <!-- Unrolled parchment manuscript & crimson wax seal -->
    <path d="M 62 155 L 78 139 L 176 139 L 164 155 Z" fill="#FFF8E6" stroke="${INK}" stroke-width="1.7"/>
    <g stroke="#B89B74" stroke-width="1.1" opacity="0.72">
      <line x1="82" y1="144" x2="152" y2="144"/><line x1="78" y1="148.5" x2="144" y2="148.5"/><line x1="74" y1="152.5" x2="128" y2="152.5"/>
    </g>
    <circle cx="152" cy="151" r="4.5" fill="#B83B35" stroke="${INK}" stroke-width="1.1"/>
  </g>

  <!-- Signature Board 06 starry midnight ceramic inkpot + sweeping golden feather quill! -->
  <g id="${p}-quill-and-inkwell" stroke-linejoin="round">
    <ellipse cx="204" cy="152" rx="30" ry="6" fill="#2A1206" opacity="0.34"/>
    <!-- Rounded starry midnight ceramic inkpot -->
    <path d="M 176 136 C 174 118 186 108 204 108 C 222 108 234 118 232 136 C 231 150 220 155 204 155 C 188 155 177 150 176 136 Z"
          fill="url(#${p}-inkpot)" stroke="${INK_DEEP}" stroke-width="2.5"/>
    <path d="M 176 136 C 174 118 186 108 204 108 C 222 108 234 118 232 136 C 231 150 220 155 204 155 C 188 155 177 150 176 136 Z"
          fill="url(#${p}-tooth)" opacity="0.52"/>
    <!-- Brass inkpot neck & lip -->
    <rect x="190" y="100" width="28" height="11" rx="4" fill="url(#${p}-gold-h)" stroke="${INK_DEEP}" stroke-width="2.0"/>
    <!-- Golden crescent moon & twinkling stars painted on ceramic glaze -->
    <path d="M 203 122 A 10 10 0 1 0 203 142 A 8.8 8.8 0 0 1 203 122 Z" fill="#FFF2A8" stroke="${INK_GOLD}" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(218, 128, 5.5)}" fill="#FFF8C8"/>
    <circle cx="186" cy="126" r="1.6" fill="#FFF8C8"/><circle cx="215" cy="142" r="1.5" fill="#FFF8C8"/>
    <ellipse cx="192" cy="120" rx="5.5" ry="3" transform="rotate(-24 192 120)" fill="#FFFFFF" opacity="0.34"/>

    <!-- Lush sweeping barbed golden author's feather quill -->
    <path d="M 204 105 C 208 72 228 40 264 20 C 242 22 214 36 196 62 C 192 68 190 76 191 84 L 198 80 L 194 90 C 196 96 200 101 204 105 Z"
          fill="url(#${p}-quill)" stroke="${INK_DEEP}" stroke-width="2.3"/>
    <path d="M 204 105 C 214 78 234 48 260 23" fill="none" stroke="${INK_GOLD}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M 206 96 C 216 74 234 48 256 27" fill="none" stroke="#FFFCE4" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>
    <!-- Delicate feather barb notches -->
    <g stroke="${INK_GOLD}" stroke-width="1.1" opacity="0.62">
      <line x1="210" y1="84" x2="198" y2="78"/><line x1="218" y1="70" x2="205" y2="62"/>
      <line x1="228" y1="56" x2="216" y2="48"/><line x1="240" y1="42" x2="229" y2="35"/>
      <line x1="222" y1="74" x2="232" y2="66"/><line x1="234" y1="58" x2="244" y2="48"/>
    </g>
    <path d="${sparkleGlintPath(264, 34, 7)}" fill="#FFF9C8" stroke="#D29824" stroke-width="0.7"/>
  </g>`;
    })(),
  },

  /* --------------------------------------------------------------------------
   * 6. awards-special-bookcase (Complete one defined series — Board 06 row 2 center!)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-special-bookcase',
    name: 'Special Bookcase',
    ariaLabel: 'Arched carved honey-oak enchanted bookcase brimming with colourful gilt-spined volumes, crowned with a brass star and trailing ivy vines',
    viewBox: '0 0 300 320',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      const ivyLeaves = [
        { cx: 52, cy: 108, rx: 13, ry: 7.5, rot: -48, col: '#5C8A3C' },
        { cx: 44, cy: 138, rx: 12, ry: 7, rot: -68, col: '#78A84E' },
        { cx: 64, cy: 76, rx: 14, ry: 8, rot: -34, col: '#7EA84E' },
        { cx: 88, cy: 48, rx: 15, ry: 8.5, rot: -22, col: '#5B883C' },
        { cx: 118, cy: 30, rx: 14, ry: 7.5, rot: -10, col: '#86B254' },
        { cx: 182, cy: 30, rx: 14, ry: 7.5, rot: 10, col: '#639240' },
        { cx: 212, cy: 48, rx: 15, ry: 8.5, rot: 22, col: '#84B052' },
        { cx: 236, cy: 76, rx: 14, ry: 8, rot: 34, col: '#5A863B' },
        { cx: 248, cy: 108, rx: 13, ry: 7.5, rot: 48, col: '#7CA84E' },
        { cx: 256, cy: 138, rx: 12, ry: 7, rot: 68, col: '#5A863B' },
        { cx: 40, cy: 164, rx: 10, ry: 6, rot: -78, col: '#659442' },
        { cx: 260, cy: 164, rx: 10, ry: 6, rot: 78, col: '#7EA84E' },
      ];
      return `
  <defs>
    ${woodGradients(p, 'oak')}
    ${goldDefs(p)}
    ${woodGrainPatterns(p, 'oak', 7109)}
    ${paperToothPattern(`${p}-tooth`, '#FFF6D8', '#5E3212', 7110, 0.18, 0.16)}
    ${linGrad(`${p}-cavity`, [[0, '#3C200E'], [0.45, '#5E3619'], [1, '#442410']], 0, 0, 0, 1)}
  </defs>

  ${contactShadowEllipse(150, 298, 118, 12, 0.28)}

  <g id="${p}-arch-case" stroke-linejoin="round">
    <!-- Arched carved honey-oak cabinet frame -->
    <path d="M 46 284 L 46 116 C 46 50 92 26 150 26 C 208 26 254 50 254 116 L 254 284 Z"
          fill="url(#${p}-wood-h)" stroke="${INK}" stroke-width="2.8"/>
    <path d="M 46 284 L 46 116 C 46 50 92 26 150 26 C 208 26 254 50 254 116 L 254 284 Z"
          fill="url(#${p}-wg-v)" opacity="0.52"/>
    <path d="M 46 284 L 46 116 C 46 50 92 26 150 26 C 208 26 254 50 254 116 L 254 284 Z"
          fill="url(#${p}-tooth)" opacity="0.46"/>

    <!-- Deep shadowed arched shelf recess -->
    <path d="M 68 274 L 68 124 C 68 74 102 52 150 52 C 198 52 232 74 232 124 L 232 274 Z"
          fill="url(#${p}-cavity)" stroke="${INK}" stroke-width="2.2"/>

    <!-- Two brimming shelves of hand-drawn gilt-spined storybook volumes -->
    ${awardBookRow(72, 180, 156, 66, 7111)}
    <rect x="64" y="180" width="172" height="14" rx="2.5" fill="url(#${p}-wood-h)" stroke="${INK}" stroke-width="2.0"/>
    <line x1="68" y1="183" x2="232" y2="183" stroke="#FFF2C4" stroke-width="1.2" opacity="0.65"/>
    ${awardBookRow(72, 270, 156, 68, 7112)}

    <!-- Moulded honey-oak plinth base -->
    <rect x="34" y="272" width="232" height="23" rx="4.5" fill="url(#${p}-wood-h)" stroke="${INK}" stroke-width="2.6"/>
    <rect x="34" y="272" width="232" height="23" rx="4.5" fill="url(#${p}-wg-h)" opacity="0.5"/>
    <line x1="42" y1="276" x2="258" y2="276" stroke="#FFF2C2" stroke-width="1.4" opacity="0.68"/>

    <!-- Glowing bevelled golden star emblem at the arch crown -->
    <circle cx="150" cy="80" r="22" fill="#FFF4B0" opacity="0.22"/>
    ${bevelStar(150, 80, 15.5, p)}
  </g>

  <!-- Lush layered cascading emerald ivy vines framing the top arch (Board 06!) -->
  <g id="${p}-ivy" stroke-linejoin="round" stroke-linecap="round">
    <path d="M 38 168 C 28 84 82 22 150 22 C 218 22 272 84 262 168"
          fill="none" stroke="${INK_LEAF}" stroke-width="4.4"/>
    ${ivyLeaves
      .map(
        (lv) =>
          `<g transform="translate(${lv.cx},${lv.cy}) rotate(${lv.rot})">` +
          `<path d="M -${lv.rx} 0 C -${round2(lv.rx * 0.4)} -${lv.ry} ${round2(lv.rx * 0.5)} -${round2(lv.ry * 0.85)} ${lv.rx} 0 C ${round2(lv.rx * 0.5)} ${round2(lv.ry * 0.85)} -${round2(lv.rx * 0.4)} ${lv.ry} -${lv.rx} 0 Z" fill="${lv.col}" stroke="${INK_LEAF}" stroke-width="1.4"/>` +
          `<line x1="-${round2(lv.rx * 0.65)}" y1="0" x2="${round2(lv.rx * 0.65)}" y2="0" stroke="#C8E490" stroke-width="0.95" opacity="0.65"/>` +
          `</g>`,
      )
      .join('')}
  </g>`;
    })(),
  },

  /* --------------------------------------------------------------------------
   * 7. awards-golden-library (100 distinct finished works)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-golden-library',
    name: 'Golden Library Collection',
    ariaLabel: 'Gleaming heirloom library collection of gilded leather volumes and a radiant open illuminated golden storybook on a carved velvet-lined plinth',
    viewBox: '0 0 320 300',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      return `
  <defs>
    ${woodGradients(p, 'oak')}
    ${goldDefs(p)}
    ${woodGrainPatterns(p, 'oak', 7113)}
    ${paperToothPattern(`${p}-tooth`, '#FFFBE0', '#7E4D12', 7114, 0.2, 0.16)}
    ${radGrad(`${p}-halo`, [[0, '#FFFAC0', 0.82], [0.48, '#F8D45C', 0.28], [1, '#F8D45C', 0]], 0.5, 0.48, 0.52)}
    ${linGrad(`${p}-crimson-bk`, [[0, '#C84842'], [0.55, '#962828'], [1, '#681818']], 0, 0, 1, 0)}
    ${linGrad(`${p}-sapphire-bk`, [[0, '#4E68A6'], [0.55, '#304478'], [1, '#1E2C52']], 0, 0, 1, 0)}
    ${linGrad(`${p}-emerald-bk`, [[0, '#4F8858'], [0.55, '#2E5E38'], [1, '#1D3E24']], 0, 0, 1, 0)}
  </defs>

  <g id="${p}-glow">
    <circle cx="160" cy="144" r="126" fill="url(#${p}-halo)"/>
    <path d="${sparkleGlintPath(62, 68, 11)}" fill="#FFFAD0" stroke="#D29A24" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(258, 74, 10)}" fill="#FFFAD0" stroke="#D29A24" stroke-width="0.85"/>
    <path d="${sparkleGlintPath(160, 34, 13.5)}" fill="#FFFAD0" stroke="#D29A24" stroke-width="0.95"/>
    <path d="${sparkleGlintPath(118, 56, 7)}" fill="#FFFAD0"/>
    <path d="${sparkleGlintPath(206, 54, 7)}" fill="#FFFAD0"/>
  </g>

  ${contactShadowEllipse(160, 276, 128, 12, 0.28)}

  <g id="${p}-books-display" stroke-linejoin="round">
    <!-- Velvet-lined carved honey-oak trophy plinth -->
    <rect x="34" y="242" width="252" height="30" rx="6" fill="url(#${p}-wood-h)" stroke="${INK}" stroke-width="2.7"/>
    <rect x="34" y="242" width="252" height="30" rx="6" fill="url(#${p}-wg-h)" opacity="0.52"/>
    <rect x="44" y="236" width="232" height="9" rx="3" fill="#8C242C" stroke="${INK}" stroke-width="1.8"/>
    <line x1="44" y1="247" x2="276" y2="247" stroke="#FCE292" stroke-width="1.4" opacity="0.72"/>

    <!-- Five richly bound gilded library volumes with raised spine hubs -->
    <!-- 1. Hammered gold volume -->
    <rect x="58" y="106" width="38" height="132" rx="4.5" fill="url(#${p}-gold-h)" stroke="${INK}" stroke-width="2.4"/>
    <line x1="61" y1="124" x2="93" y2="124" stroke="${INK_GOLD}" stroke-width="2.2"/>
    <line x1="61" y1="216" x2="93" y2="216" stroke="${INK_GOLD}" stroke-width="2.2"/>
    <path d="${sparkleGlintPath(77, 168, 7)}" fill="#FFFCE2" stroke="${INK_GOLD}" stroke-width="0.9"/>

    <!-- 2. Royal crimson & gold volume -->
    <rect x="98" y="84" width="42" height="154" rx="4.5" fill="url(#${p}-crimson-bk)" stroke="${INK}" stroke-width="2.5"/>
    <line x1="101" y1="106" x2="137" y2="106" stroke="#FCE284" stroke-width="2.8"/>
    <line x1="101" y1="114" x2="137" y2="114" stroke="#FCE284" stroke-width="1.3"/>
    <line x1="101" y1="216" x2="137" y2="216" stroke="#FCE284" stroke-width="2.8"/>
    <rect x="108" y="132" width="22" height="30" rx="3" fill="none" stroke="#FCE284" stroke-width="1.6"/>

    <!-- 3. Sapphire celestial volume -->
    <rect x="142" y="76" width="40" height="162" rx="4.5" fill="url(#${p}-sapphire-bk)" stroke="${INK}" stroke-width="2.5"/>
    <line x1="145" y1="98" x2="179" y2="98" stroke="#FCE284" stroke-width="2.6"/>
    <line x1="145" y1="216" x2="179" y2="216" stroke="#FCE284" stroke-width="2.6"/>
    <path d="${sparkleGlintPath(162, 134, 8)}" fill="#FFF7C0"/>

    <!-- 4. Emerald botanical volume -->
    <rect x="184" y="94" width="38" height="144" rx="4.5" fill="url(#${p}-emerald-bk)" stroke="${INK}" stroke-width="2.4"/>
    <line x1="187" y1="116" x2="219" y2="116" stroke="#FCE284" stroke-width="2.4"/>
    <line x1="187" y1="216" x2="219" y2="216" stroke="#FCE284" stroke-width="2.4"/>

    <!-- 5. Burnished gold volume -->
    <rect x="224" y="114" width="38" height="124" rx="4.5" fill="url(#${p}-gold-h)" stroke="${INK}" stroke-width="2.4"/>
    <line x1="227" y1="132" x2="259" y2="132" stroke="${INK_GOLD}" stroke-width="2.2"/>
    <line x1="227" y1="216" x2="259" y2="216" stroke="${INK_GOLD}" stroke-width="2.2"/>

    <!-- Open radiant illuminated golden folio resting in foreground -->
    <path d="M 94 242 L 106 184 Q 134 174 160 186 Q 186 174 214 184 L 226 242 Q 190 232 160 246 Q 130 232 94 242 Z"
          fill="url(#${p}-gold-diag)" stroke="${INK}" stroke-width="2.5"/>
    <path d="M 102 234 L 112 184 Q 136 176 160 188 Q 184 176 208 184 L 218 234 Q 186 226 160 238 Q 134 226 102 234 Z"
          fill="#FFFCE8" stroke="${INK}" stroke-width="2.1"/>
    <line x1="160" y1="188" x2="160" y2="238" stroke="${INK_GOLD}" stroke-width="2.0"/>
    <!-- Delicate illuminated page lines -->
    <g stroke="#C6A670" stroke-width="1.2" opacity="0.72">
      <line x1="118" y1="196" x2="150" y2="199"/><line x1="115" y1="205" x2="150" y2="208"/><line x1="112" y1="214" x2="148" y2="217"/>
      <line x1="170" y1="199" x2="202" y2="196"/><line x1="170" y1="208" x2="205" y2="205"/><line x1="172" y1="217" x2="208" y2="214"/>
    </g>
    <!-- Floating bevelled golden star above open pages -->
    ${bevelStar(160, 152, 16, p)}
  </g>`;
    })(),
  },

  /* --------------------------------------------------------------------------
   * 8. awards-luxury-set (1,000,000 known words read)
   * -------------------------------------------------------------------------- */
  {
    id: 'awards-luxury-set',
    name: 'Luxury Furniture Collection',
    ariaLabel: 'Gilded royal amethyst-velvet celestial wing armchair and antique brass celestial globe displayed on a gold-piped velvet dais',
    viewBox: '0 0 340 300',
    group: 'awards',
    body: (() => {
      const p = '{{id}}';
      return `
  <defs>
    ${goldDefs(p)}
    ${velvetToothPattern(`${p}-velvet-tooth`, '#D8B8F4', '#2A1446', 7115)}
    ${paperToothPattern(`${p}-tooth`, '#FFF6DA', '#2A1A48', 7116, 0.2, 0.16)}
    ${radGrad(`${p}-royal`, [[0, '#A278CA'], [0.54, '#6A4492'], [1, '#3D2260']], 0.42, 0.3, 0.72)}
    ${radGrad(`${p}-globe`, [[0, '#7890D8'], [0.52, '#3A4A8E'], [1, '#1C2454']], 0.34, 0.3, 0.7)}
  </defs>

  ${contactShadowEllipse(170, 276, 150, 18, 0.3)}

  <!-- Royal plum-velvet scalloped gold-braided display dais -->
  <g id="${p}-dais" stroke-linejoin="round">
    <ellipse cx="170" cy="258" rx="148" ry="27" fill="url(#${p}-gold-h)" stroke="${INK_DEEP}" stroke-width="2.4"/>
    <ellipse cx="170" cy="253" rx="142" ry="23" fill="url(#${p}-royal)" stroke="#FCE284" stroke-width="2.4"/>
    <ellipse cx="170" cy="253" rx="142" ry="23" fill="url(#${p}-velvet-tooth)" opacity="0.62"/>
    <ellipse cx="170" cy="253" rx="124" ry="17" fill="none" stroke="#F8D878" stroke-width="1.3" stroke-dasharray="6 4" opacity="0.72"/>
  </g>

  <!-- Gilded royal amethyst-velvet celestial wing armchair -->
  <g id="${p}-gilded-chair" transform="translate(32, 42)" stroke-linejoin="round">
    ${contactShadowEllipse(96, 206, 60, 9, 0.32)}
    <!-- Carved gilded cabriole legs -->
    <path d="M 52 178 L 66 178 L 62 204 C 58 208 52 208 50 202 Z" fill="url(#${p}-gold-v)" stroke="${INK_DEEP}" stroke-width="2.1"/>
    <path d="M 126 178 L 140 178 L 142 202 C 140 208 134 208 130 204 Z" fill="url(#${p}-gold-v)" stroke="${INK_DEEP}" stroke-width="2.1"/>
    <!-- Ornate gilded frame & tufted amethyst backrest -->
    <path d="M 36 144 C 24 88 44 28 96 24 C 148 28 168 88 156 144 Z"
          fill="url(#${p}-gold-diag)" stroke="${INK_DEEP}" stroke-width="2.6"/>
    <path d="M 45 140 C 36 92 52 38 96 35 C 140 38 156 92 147 140 Z"
          fill="url(#${p}-royal)" stroke="${INK_PLUM}" stroke-width="2.0"/>
    <path d="M 45 140 C 36 92 52 38 96 35 C 140 38 156 92 147 140 Z"
          fill="url(#${p}-velvet-tooth)" opacity="0.72"/>
    <!-- Rolled gilded-piped armrests & plump seat cushion -->
    <path d="M 28 132 C 28 112 52 112 56 134 L 56 178 L 36 178 C 30 164 28 148 28 132 Z"
          fill="url(#${p}-royal)" stroke="${INK_DEEP}" stroke-width="2.3"/>
    <path d="M 164 132 C 164 112 140 112 136 134 L 136 178 L 156 178 C 162 164 164 148 164 132 Z"
          fill="url(#${p}-royal)" stroke="${INK_DEEP}" stroke-width="2.3"/>
    <rect x="44" y="138" width="104" height="44" rx="14" fill="#825AA8" stroke="${INK_DEEP}" stroke-width="2.5"/>
    <rect x="44" y="138" width="104" height="44" rx="14" fill="url(#${p}-velvet-tooth)" opacity="0.58"/>
    <line x1="50" y1="168" x2="142" y2="168" stroke="#FCE284" stroke-width="2.0" opacity="0.82"/>
    <!-- Crown star crest & embroidered backrest star -->
    <circle cx="96" cy="22" r="9.5" fill="url(#${p}-gold-orb)" stroke="${INK_DEEP}" stroke-width="1.8"/>
    ${bevelStar(96, 86, 17, p)}
  </g>

  <!-- Antique brass celestial armillary globe on turned floor pedestal -->
  <g id="${p}-brass-globe" transform="translate(212, 74)" stroke-linejoin="round">
    ${contactShadowEllipse(48, 172, 34, 7, 0.34)}
    <!-- Turned pedestal base & stem -->
    <ellipse cx="48" cy="166" rx="30" ry="9.5" fill="url(#${p}-gold-h)" stroke="${INK_DEEP}" stroke-width="2.2"/>
    <path d="M 26 164 C 34 152 40 148 42 138 L 54 138 C 56 148 62 152 70 164 Z"
          fill="url(#${p}-gold-v)" stroke="${INK_DEEP}" stroke-width="2.1"/>
    <rect x="42" y="114" width="12" height="28" fill="url(#${p}-gold-v)" stroke="${INK_DEEP}" stroke-width="2.0"/>

    <!-- Starry midnight globe sphere -->
    <circle cx="48" cy="68" r="41" fill="url(#${p}-globe)" stroke="${INK_DEEP}" stroke-width="2.4"/>
    <circle cx="48" cy="68" r="40" fill="url(#${p}-tooth)" opacity="0.56"/>
    <g fill="none" stroke="#FCE488" stroke-width="1.5" opacity="0.9">
      <ellipse cx="48" cy="68" rx="20" ry="40"/>
      <path d="M 10 58 Q 48 80 86 58"/>
      <polyline points="26,56 42,46 58,60 72,50" stroke="#FFF9CE" stroke-width="1.6"/>
    </g>
    <path d="${sparkleGlintPath(38, 52, 7.5)}" fill="#FFFAD0"/>
    <ellipse cx="33" cy="46" rx="11" ry="6.5" transform="rotate(-30 33 46)" fill="#FFFFFF" opacity="0.38"/>

    <!-- Engraved brass meridian arc & equatorial band -->
    <circle cx="48" cy="68" r="46" fill="none" stroke="${INK_DEEP}" stroke-width="7.5"/>
    <circle cx="48" cy="68" r="46" fill="none" stroke="url(#${p}-gold-diag)" stroke-width="4.2"/>
    <rect x="0" y="64" width="96" height="8.5" rx="4" fill="url(#${p}-gold-h)" stroke="${INK_DEEP}" stroke-width="1.8"/>
    <circle cx="48" cy="19" r="5" fill="url(#${p}-gold-orb)" stroke="${INK_DEEP}" stroke-width="1.5"/>
  </g>`;
    })(),
  },
];
