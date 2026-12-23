import type { DesignCollection, PriceTier, ShopCategory, SlotType, SvgAssetDef } from '../types';
import { PALETTE, brassStarMarkup, floorPlanksMarkup, oakFrameDefs, sparkleMarkup } from '../tokens';

export interface SharedShopItemSpec {
  asset: SvgAssetDef;
  slotType: SlotType;
  category: ShopCategory;
  tier: PriceTier;
  starter: boolean;
  freeStarterAlt: boolean;
  collections: DesignCollection[];
  crossRoomCompatible: boolean;
}

function buildStrawberryPatternDots(): string {
  const pts = [
    [130, 128], [248, 114], [356, 134], [476, 112], [588, 138], [712, 114], [834, 132],
    [104, 218], [216, 206], [332, 232], [446, 204], [556, 232], [678, 208], [798, 230], [902, 208],
    [144, 316], [268, 302], [386, 326], [504, 302], [622, 328], [744, 304], [868, 326],
    [110, 416], [224, 404], [344, 424], [462, 400], [574, 424], [692, 402], [818, 422], [912, 400],
    [152, 514], [274, 502], [392, 522], [516, 498], [634, 520], [756, 500], [876, 518],
  ];
  return pts
    .map(
      ([x, y]) => `
    <g transform="translate(${x},${y})">
      <path d="M 0 -5 C 6 -5 9 1 7 8 C 5 13 2 15 0 16 C -2 15 -5 13 -7 8 C -9 1 -6 -5 0 -5 Z"
            fill="${PALETTE.berryMid}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
      <path d="M -5 -5 L 0 -9 L 5 -5 L 0 -2 Z" fill="${PALETTE.sageDeep}"/>
      <circle cx="-2" cy="4" r="0.9" fill="#FBE6A4"/>
      <circle cx="2.5" cy="6" r="0.9" fill="#FBE6A4"/>
      <circle cx="0" cy="10" r="0.9" fill="#FBE6A4"/>
    </g>`,
    )
    .join('');
}

function buildWallpaperStars(): string {
  const pts = [
    [126, 134, 9], [238, 114, 11], [358, 140, 8], [486, 116, 12], [608, 146, 9], [734, 118, 11], [856, 142, 8],
    [164, 232, 8], [286, 212, 12], [412, 240, 9], [534, 218, 10], [656, 244, 12], [786, 216, 8], [898, 244, 10],
    [112, 336, 11], [232, 316, 8], [354, 344, 12], [478, 318, 9], [604, 342, 11], [728, 316, 8], [852, 342, 11],
    [168, 434, 9], [292, 414, 10], [418, 442, 8], [546, 418, 12], [668, 444, 9], [794, 418, 10], [902, 440, 8],
    [122, 526, 10], [244, 508, 8], [372, 528, 11], [496, 506, 9], [622, 526, 10], [748, 508, 8], [872, 528, 11],
  ];
  return pts
    .map(([cx, cy, r]) => {
      const p: string[] = [];
      for (let i = 0; i < 10; i++) {
        const a = (-90 + i * 36) * (Math.PI / 180);
        const rad = i % 2 === 0 ? r : r * 0.44;
        p.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
      }
      return `<polygon points="${p.join(' ')}" fill="${PALETTE.brassLight}" stroke="${PALETTE.inkGold}" stroke-width="0.9" opacity="0.92"/>`;
    })
    .join('');
}

export const detailAssets: SvgAssetDef[] = [
  // 1. detail-cherry-rug (Required â€” shown in 04-Decorating & 08-Decorating-on-a-laptop!)
  {
    id: 'detail-cherry-rug',
    name: 'Cherry rug',
    ariaLabel: 'Scalloped rose-pink oval woven rug with vertical strawberry-milk stripes and tiny white blossoms',
    viewBox: '0 0 500 200',
    anchor: { x: 250, y: 102 },
    group: 'detail',
    body: `
  <defs>
    <radialGradient id="{{id}}-rose-fill" cx="46%" cy="42%" r="60%">
      <stop offset="0%" stop-color="#FBD6DE"/>
      <stop offset="65%" stop-color="#EEA2B3"/>
      <stop offset="100%" stop-color="#D4748B"/>
    </radialGradient>
    <clipPath id="{{id}}-oval">
      <ellipse cx="250" cy="100" rx="212" ry="68"/>
    </clipPath>
  </defs>
  <g id="{{id}}-shadow">
    <ellipse cx="250" cy="108" rx="234" ry="76" fill="${PALETTE.inkDark}" opacity="0.18"/>
  </g>
  <g id="{{id}}-scalloped-border">
    ${Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      const sx = 250 + Math.cos(a) * 222;
      const sy = 100 + Math.sin(a) * 72;
      return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="16" fill="#F2AEBE" stroke="${PALETTE.ink}" stroke-width="2.1"/>`;
    }).join('')}
  </g>
  <g id="{{id}}-woven-body">
    <ellipse cx="250" cy="100" rx="216" ry="70" fill="url(#{{id}}-rose-fill)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <g clip-path="url(#{{id}}-oval)" opacity="0.65">
      ${[76, 124, 172, 220, 268, 316, 364, 412]
        .map((rx) => `<rect x="${rx}" y="20" width="24" height="160" fill="#D96B84"/>`)
        .join('')}
    </g>
    <ellipse cx="250" cy="100" rx="200" ry="61" fill="none" stroke="#FFF4F6" stroke-width="2" stroke-dasharray="7 5" opacity="0.8"/>
    <!-- Delicate stitched blossoms -->
    ${[
      [148, 100],
      [250, 74],
      [250, 126],
      [352, 100],
    ]
      .map(
        ([fx, fy]) => `
    <g transform="translate(${fx},${fy})">
      <circle cx="0" cy="-6" r="4" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1"/>
      <circle cx="6" cy="0" r="4" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1"/>
      <circle cx="0" cy="6" r="4" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1"/>
      <circle cx="-6" cy="0" r="4" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1"/>
      <circle cx="0" cy="0" r="3" fill="${PALETTE.brassLight}"/>
    </g>`,
      )
      .join('')}
  </g>`,
  },

  // 2. detail-wall-strawberries (Required â€” Living Room Look A)
  {
    id: 'detail-wall-strawberries',
    name: 'Strawberry ochre wallpaper',
    ariaLabel: 'Warm sunlit ochre cottage wallpaper patterned with small painted red strawberries',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: `
  <defs>
    <linearGradient id="{{id}}-ochre" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7DB9E"/>
      <stop offset="48%" stop-color="#EAC073"/>
      <stop offset="100%" stop-color="#D49F51"/>
    </linearGradient>
    <radialGradient id="{{id}}-sunwash" cx="76%" cy="22%" r="65%">
      <stop offset="0%" stop-color="#FFF5D0" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FFF5D0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-wall">
    <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-ochre)"/>
    <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-sunwash)"/>
    <!-- Subtle vertical woven paper stripe -->
    <g stroke="#B8823A" stroke-width="1" opacity="0.14">
      ${Array.from({ length: 22 }, (_, i) => `<line x1="${70 + i * 42}" y1="68" x2="${70 + i * 42}" y2="630"/>`).join('')}
    </g>
    <g id="{{id}}-berries">
      ${buildStrawberryPatternDots()}
    </g>
  </g>`,
  },

  // 3. detail-wall-stars (Required â€” Living Room Look B & free starter alt)
  {
    id: 'detail-wall-stars',
    name: 'Moonbeam star wallpaper',
    ariaLabel: 'Powder-blue twilight cottage wallpaper scattered with glowing golden five-point stars',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: `
  <defs>
    <linearGradient id="{{id}}-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#878EC2"/>
      <stop offset="52%" stop-color="#6B72A6"/>
      <stop offset="100%" stop-color="#52588C"/>
    </linearGradient>
    <radialGradient id="{{id}}-sheen" cx="74%" cy="20%" r="60%">
      <stop offset="0%" stop-color="#D7DCF7" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#292D58" stop-opacity="0.16"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-wall">
    <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-blue)"/>
    <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-sheen)"/>
    <g id="{{id}}-stars">
      ${buildWallpaperStars()}
    </g>
  </g>`,
  },

  // 4. detail-frame-botanical (Required â€” Living Room Look A)
  {
    id: 'detail-frame-botanical',
    name: 'Strawberry botanical frame',
    ariaLabel: 'Carved honey-oak scalloped picture frame holding a botanical painting of two ripe strawberries and white blossom',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 100 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-shadow">
    <rect x="20" y="20" width="186" height="168" rx="14" fill="${PALETTE.inkDark}" opacity="0.22"/>
  </g>
  <g id="{{id}}-frame">
    <!-- Scalloped carved oak outer frame -->
    <path d="M 26 16 Q 110 8 194 16 Q 206 18 204 32 Q 210 100 204 168 Q 204 182 192 184 Q 110 192 28 184 Q 16 182 16 168 Q 10 100 16 32 Q 14 18 26 16 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <rect x="34" y="34" width="152" height="132" rx="6" fill="#FDF6E5" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="40" y="40" width="140" height="120" rx="4" fill="none" stroke="${PALETTE.oakMid}" stroke-width="1.2" opacity="0.6"/>
  </g>
  <g id="{{id}}-botanical-art">
    <!-- Botanical stems & serrated leaves -->
    <path d="M 74 62 Q 106 86 134 72 M 106 84 L 94 114 M 116 80 L 138 106" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 56 68 C 72 52 94 60 98 78 C 80 86 64 82 56 68 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 110 56 C 128 46 144 58 142 74 C 124 78 112 70 110 56 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 52 104 C 66 90 84 96 86 112 C 70 118 58 114 52 104 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Twin painted red strawberries -->
    <g transform="translate(94,124)">
      <path d="M 0 -16 C 14 -16 20 -2 15 12 C 11 22 4 26 0 28 C -4 26 -11 22 -15 12 C -20 -2 -14 -16 0 -16 Z"
            fill="${PALETTE.berryMid}" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M -12 -14 L 0 -22 L 12 -14 L 0 -8 Z" fill="${PALETTE.sageDeep}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="-5" cy="2" r="1.4" fill="#FCE7A2"/>
      <circle cx="5" cy="4" r="1.4" fill="#FCE7A2"/>
      <circle cx="0" cy="14" r="1.4" fill="#FCE7A2"/>
    </g>
    <g transform="translate(138,118) rotate(-8)">
      <path d="M 0 -14 C 12 -14 18 -2 13 10 C 9 19 3 23 0 25 C -3 23 -9 19 -13 10 C -18 -2 -12 -14 0 -14 Z"
            fill="${PALETTE.berryLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M -10 -12 L 0 -19 L 10 -12 L 0 -7 Z" fill="${PALETTE.sageDeep}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="-4" cy="2" r="1.3" fill="#FCE7A2"/>
      <circle cx="4" cy="5" r="1.3" fill="#FCE7A2"/>
    </g>
    <!-- Small white strawberry blossom -->
    <g transform="translate(148,74)">
      <circle cx="0" cy="-7" r="5" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="7" cy="-2" r="5" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="4" cy="6" r="5" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="-4" cy="6" r="5" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="-7" cy="-2" r="5" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="0" cy="0" r="4" fill="${PALETTE.brassLight}"/>
    </g>
  </g>`,
  },

  // 5. detail-frame-moon (Required â€” Living Room Look B & free starter alt)
  {
    id: 'detail-frame-moon',
    name: 'Crescent moon frame',
    ariaLabel: 'Carved honey-oak scalloped picture frame holding a twilight painting of a crescent moon over purple hills',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 100 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3E447E"/>
      <stop offset="68%" stop-color="#7673B3"/>
      <stop offset="100%" stop-color="#A896CC"/>
    </linearGradient>
    <clipPath id="{{id}}-art"><rect x="34" y="34" width="152" height="132" rx="6"/></clipPath>
  </defs>
  <g id="{{id}}-shadow">
    <rect x="20" y="20" width="186" height="168" rx="14" fill="${PALETTE.inkDark}" opacity="0.22"/>
  </g>
  <g id="{{id}}-frame">
    <path d="M 26 16 Q 110 8 194 16 Q 206 18 204 32 Q 210 100 204 168 Q 204 182 192 184 Q 110 192 28 184 Q 16 182 16 168 Q 10 100 16 32 Q 14 18 26 16 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
  </g>
  <g id="{{id}}-painting" clip-path="url(#{{id}}-art)">
    <rect x="34" y="34" width="152" height="132" fill="url(#{{id}}-night)"/>
    <!-- Glowing crescent moon & stars -->
    <path d="M 134 56 C 114 58 104 78 112 96 C 120 112 142 118 156 104 C 138 106 126 94 126 78 C 126 68 128 62 134 56 Z"
          fill="#FFF5BD" stroke="${PALETTE.brassMid}" stroke-width="1.6"/>
    ${sparkleMarkup(66, 62, 6, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(92, 86, 4.5, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(164, 72, 5, '#FFF7C2', '#DFAC38')}
    <!-- Layered misty twilight mountains -->
    <path d="M 32 136 Q 74 106 118 128 Q 152 108 190 132 L 190 170 L 32 170 Z" fill="#8D82BA"/>
    <path d="M 32 150 Q 84 126 132 146 Q 164 134 190 148 L 190 170 L 32 170 Z" fill="#635B96"/>
    <path d="M 32 160 Q 98 148 190 158 L 190 170 L 32 170 Z" fill="#474378"/>
  </g>
  <rect x="34" y="34" width="152" height="132" rx="6" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2"/>`,
  },

  // 6. detail-oak-floor (Required â€” Living Room Look A)
  {
    id: 'detail-oak-floor',
    name: 'Honey-oak floor',
    ariaLabel: 'Warm honey-oak timber floorboards with skirting board and soft afternoon sunlight',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: floorPlanksMarkup(40, 50, 920, 175, '{{id}}', 'oak'),
  },

  // 7. detail-pale-floor (Required â€” free starter alt & cottage option)
  {
    id: 'detail-pale-floor',
    name: 'Pale birch floor',
    ariaLabel: 'Light honey-birch cottage floorboards with skirting board and soft morning warmth',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: floorPlanksMarkup(40, 50, 920, 175, '{{id}}', 'pale'),
  },

  // 8. detail-lamp-reading (Required â€” Living Room brass arched reading lamp)
  {
    id: 'detail-lamp-reading',
    name: 'Brass arched reading lamp',
    ariaLabel: 'Tall curved antique brass reading floor lamp with pleated golden dome shade casting warm light',
    viewBox: '0 0 220 420',
    anchor: { x: 86, y: 404 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF2B8"/>
      <stop offset="55%" stop-color="#F6CE66"/>
      <stop offset="100%" stop-color="#D99C34"/>
    </linearGradient>
    <radialGradient id="{{id}}-glow" cx="50%" cy="32%" r="54%">
      <stop offset="0%" stop-color="#FFFAD4" stop-opacity="0.58"/>
      <stop offset="46%" stop-color="#FFE692" stop-opacity="0.18"/>
      <stop offset="78%" stop-color="#FFE692" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE692" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-light-cone">
    <ellipse cx="144" cy="186" rx="74" ry="86" fill="url(#{{id}}-glow)"/>
  </g>
  <g id="{{id}}-brass-stand">
    <!-- Base pedestal -->
    <ellipse cx="78" cy="400" rx="34" ry="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Curved gooseneck brass stem -->
    <path d="M 78 394 L 78 134 C 78 58 144 58 144 106" fill="none" stroke="${PALETTE.ink}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 78 394 L 78 134 C 78 58 144 58 144 106" fill="none" stroke="${PALETTE.brassMid}" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M 75 390 L 75 134 C 75 64 139 62 141 104" fill="none" stroke="${PALETTE.brassBright}" stroke-width="2.5" opacity="0.75" stroke-linecap="round"/>
    <!-- Turned brass finial knob -->
    <circle cx="144" cy="100" r="8" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>
  <g id="{{id}}-pleated-shade">
    <!-- Warm pleated bell shade -->
    <path d="M 118 106 Q 144 98 170 106 L 194 156 Q 144 170 94 156 Z"
          fill="url(#{{id}}-shade)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="144" cy="156" rx="50" ry="12" fill="#FFF9CF" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="144" cy="156" r="14" fill="#FFFDF0"/>
    <!-- Pleat lines -->
    <g stroke="${PALETTE.inkGold}" stroke-width="1.3" opacity="0.55">
      <line x1="126" y1="106" x2="112" y2="154"/>
      <line x1="138" y1="104" x2="132" y2="156"/>
      <line x1="150" y1="104" x2="156" y2="156"/>
      <line x1="162" y1="106" x2="176" y2="154"/>
    </g>
  </g>`,
  },

  // 9. detail-side-table (Required â€” Living Room wooden side table)
  {
    id: 'detail-side-table',
    name: 'Turned oak side table',
    ariaLabel: 'Round turned honey-oak cottage side table supporting a table lamp',
    viewBox: '0 0 200 210',
    anchor: { x: 100, y: 198 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-shadow">
    <ellipse cx="100" cy="196" rx="68" ry="12" fill="${PALETTE.inkDark}" opacity="0.22"/>
  </g>
  <g id="{{id}}-legs">
    <!-- Back legs -->
    <path d="M 66 64 L 54 184 L 66 184 L 78 64 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 134 64 L 146 184 L 134 184 L 122 64 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Front turned legs -->
    <path d="M 54 66 L 40 194 L 54 194 L 68 66 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 146 66 L 160 194 L 146 194 L 132 66 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Apron skirt -->
    <rect x="44" y="54" width="112" height="18" rx="6" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>
  <g id="{{id}}-tabletop">
    <ellipse cx="100" cy="54" rx="80" ry="19" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <ellipse cx="100" cy="46" rx="80" ry="18" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <ellipse cx="100" cy="44" rx="68" ry="12" fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.72"/>
  </g>`,
  },

  // 10. detail-window-arch (Required â€” Living Room sunlit arched cottage window)
  {
    id: 'detail-window-arch',
    name: 'Sunlit arched cottage window',
    ariaLabel: 'Arched honey-oak leaded window overlooking sunlit rolling hills framed by climbing ivy vines',
    viewBox: '0 0 260 440',
    anchor: { x: 130, y: 420 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#BEE0F5"/>
      <stop offset="56%" stop-color="#FFF5CA"/>
      <stop offset="100%" stop-color="#DCEAA6"/>
    </linearGradient>
    <clipPath id="{{id}}-pane">
      <path d="M 38 398 L 38 148 C 38 68 78 36 130 36 C 182 36 222 68 222 148 L 222 398 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-outer-arch">
    <path d="M 20 412 L 20 144 C 20 50 70 16 130 16 C 190 16 240 50 240 144 L 240 412 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="3"/>
  </g>
  <g id="{{id}}-landscape" clip-path="url(#{{id}}-pane)">
    <rect x="34" y="32" width="192" height="372" fill="url(#{{id}}-sky)"/>
    <!-- Sunlit distant hills & garden foliage -->
    <path d="M 34 264 Q 96 226 164 252 Q 204 238 232 254 L 232 404 L 34 404 Z" fill="#9CB98A"/>
    <path d="M 34 304 Q 108 268 182 296 Q 212 288 232 302 L 232 404 L 34 404 Z" fill="#7CA15B"/>
    <path d="M 34 348 Q 112 318 232 346 L 232 404 L 34 404 Z" fill="#5E853F"/>
    <!-- Climbing exterior vine leaves silhouetted in sunlight -->
    <g fill="${PALETTE.leafBright}" stroke="${PALETTE.leafDeep}" stroke-width="1.6">
      <ellipse cx="64" cy="116" rx="16" ry="9" transform="rotate(-35 64 116)"/>
      <ellipse cx="86" cy="84" rx="14" ry="8" transform="rotate(-18 86 84)"/>
      <ellipse cx="56" cy="158" rx="15" ry="9" transform="rotate(24 56 158)"/>
      <ellipse cx="106" cy="64" rx="12" ry="7" transform="rotate(14 106 64)"/>
      <ellipse cx="192" cy="112" rx="14" ry="8" transform="rotate(34 192 112)"/>
      <ellipse cx="204" cy="162" rx="15" ry="9" transform="rotate(-24 204 162)"/>
    </g>
    <!-- Diagonal warm sunbeam shimmer -->
    <polygon points="154,32 224,32 104,400 34,400" fill="#FFFBE0" opacity="0.24"/>
  </g>
  <g id="{{id}}-mullions">
    <!-- Leaded timber window grid -->
    <line x1="130" y1="36" x2="130" y2="398" stroke="${PALETTE.oakMid}" stroke-width="7"/>
    <line x1="130" y1="36" x2="130" y2="398" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <line x1="84" y1="54" x2="84" y2="398" stroke="${PALETTE.oakMid}" stroke-width="4.5"/>
    <line x1="176" y1="54" x2="176" y2="398" stroke="${PALETTE.oakMid}" stroke-width="4.5"/>
    <line x1="38" y1="146" x2="222" y2="146" stroke="${PALETTE.oakMid}" stroke-width="6.5"/>
    <line x1="38" y1="226" x2="222" y2="226" stroke="${PALETTE.oakMid}" stroke-width="5"/>
    <line x1="38" y1="308" x2="222" y2="308" stroke="${PALETTE.oakMid}" stroke-width="5"/>
    <!-- Inner frame bevel -->
    <path d="M 38 398 L 38 148 C 38 68 78 36 130 36 C 182 36 222 68 222 148 L 222 398 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Window sill -->
    <rect x="10" y="396" width="240" height="24" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="20" y1="404" x2="240" y2="404" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.75"/>
  </g>`,
  },

  // --- EXTRA CROSS-ROOM SHOP ITEMS COVERING ALL 10 CATEGORIES Ã— 3 TIERS & ALL 10 COLLECTIONS ---

  // 11. detail-wall-sea-shells (Wallpaper Â· Special Â· Under the Sea)
  {
    id: 'detail-wall-sea-shells',
    name: 'Seafoam shell wallpaper',
    ariaLabel: 'Soft seafoam aquamarine wallpaper patterned with cream scallop shells and golden bubbles',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: `
  <defs>
    <linearGradient id="{{id}}-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9BD4D0"/>
      <stop offset="55%" stop-color="#6EB2B5"/>
      <stop offset="100%" stop-color="#4A8991"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wall">
    <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-sea)"/>
    <g fill="#EBF8F5" stroke="#2D626B" stroke-width="1.4" opacity="0.62">
      ${[120, 260, 400, 540, 680, 820]
        .flatMap((x) =>
          [130, 270, 410, 520].map(
            (y, row) => `
      <g transform="translate(${x + (row % 2) * 58},${y})">
        <path d="M -18 8 C -20 -8 -8 -16 0 -16 C 8 -16 20 -8 18 8 L 8 14 L -8 14 Z"/>
        <line x1="0" y1="-14" x2="0" y2="12" stroke="#2D626B" stroke-width="1.1"/>
      </g>`,
          ),
        )
        .join('')}
    </g>
  </g>`,
  },

  // 12. detail-wall-castle-tapestry (Wallpaper Â· Luxury Â· Enchanted Castle)
  {
    id: 'detail-wall-castle-tapestry',
    name: 'Enchanted castle tapestry',
    ariaLabel: 'Deep royal claret damask wallpaper embossed with golden castle crowns and woven diamond lattice',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: `
  <defs>
    <linearGradient id="{{id}}-damask" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7B3952"/>
      <stop offset="55%" stop-color="#5E263D"/>
      <stop offset="100%" stop-color="#42182A"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wall">
    <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-damask)"/>
    <g stroke="${PALETTE.brassMid}" stroke-width="1.4" fill="none" opacity="0.34">
      ${Array.from({ length: 12 }, (_, i) => `<path d="M ${60 + i * 82} 72 L ${142 + i * 82} 630 M ${142 + i * 82} 72 L ${60 + i * 82} 630"/>`).join('')}
    </g>
    <g fill="${PALETTE.brassLight}" opacity="0.58">
      ${[142, 306, 470, 634, 798]
        .flatMap((x) =>
          [144, 308, 472].map(
            (y) => `<path d="M ${x - 14} ${y + 8} L ${x - 10} ${y - 8} L ${x} ${y} L ${x + 10} ${y - 8} L ${x + 14} ${y + 8} Z"/>`,
          ),
        )
        .join('')}
    </g>
  </g>`,
  },

  // 13. detail-floor-terracotta-tile (Flooring Â· Special Â· Dinosaur Adventure / English Country Cottage)
  {
    id: 'detail-floor-terracotta-tile',
    name: 'Warm terracotta tile floor',
    ariaLabel: 'Chequered warm terracotta and sunlit sandstone cottage floor tiles',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: `
  <defs>
    <linearGradient id="{{id}}-tile-a" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D4845C"/>
      <stop offset="100%" stop-color="#B1613E"/>
    </linearGradient>
    <linearGradient id="{{id}}-tile-b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F2DFBE"/>
      <stop offset="100%" stop-color="#D9BC91"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-tiles">
    <rect x="40" y="50" width="920" height="175" fill="#B87049"/>
    ${Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 12 }, (_, c) => {
        const tx = 40 + c * 76.7;
        const ty = 50 + r * 35;
        const fill = (r + c) % 2 === 0 ? 'url(#{{id}}-tile-a)' : 'url(#{{id}}-tile-b)';
        return `<rect x="${tx.toFixed(1)}" y="${ty}" width="76.7" height="35" fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.3" opacity="0.92"/>`;
      }).join(''),
    ).join('')}
    <rect x="40" y="28" width="920" height="22" fill="#B57543" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
  },

  // 14. detail-floor-starlight-parquet (Flooring Â· Luxury Â· Rainbow Dreams / Moon and Stars)
  {
    id: 'detail-floor-starlight-parquet',
    name: 'Starlight inlaid parquet',
    ariaLabel: 'Polished walnut herringbone parquet flooring inlaid with gleaming brass star compass motifs',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: `
  ${floorPlanksMarkup(40, 50, 920, 175, '{{id}}', 'walnut')}
  <g id="{{id}}-inlay" opacity="0.82">
    <rect x="76" y="66" width="848" height="142" rx="6" fill="none" stroke="${PALETTE.brassMid}" stroke-width="3.2"/>
    <rect x="86" y="76" width="828" height="122" rx="4" fill="none" stroke="${PALETTE.brassLight}" stroke-width="1.4" stroke-dasharray="10 6"/>
    ${sparkleMarkup(130, 137, 16, PALETTE.brassBright, PALETTE.brassMid)}
    ${sparkleMarkup(870, 137, 16, PALETTE.brassBright, PALETTE.brassMid)}
    ${sparkleMarkup(500, 137, 20, PALETTE.brassBright, PALETTE.brassMid)}
  </g>`,
  },

  // 15. detail-rug-peppermint (Rugs Â· Luxury Â· Candy Kingdom)
  {
    id: 'detail-rug-peppermint',
    name: 'Peppermint swirl rug',
    ariaLabel: 'Plush luxury candy-striped cream and berry scalloped oval rug with golden ribbon trim',
    viewBox: '0 0 500 260',
    anchor: { x: 250, y: 135 },
    group: 'detail',
    body: `
  <defs>
    <radialGradient id="{{id}}-cream" cx="50%" cy="46%" r="58%">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="100%" stop-color="#F6DFCA"/>
    </radialGradient>
    <clipPath id="{{id}}-oval"><ellipse cx="250" cy="132" rx="206" ry="90"/></clipPath>
  </defs>
  <ellipse cx="250" cy="142" rx="228" ry="102" fill="${PALETTE.inkDark}" opacity="0.18"/>
  <g id="{{id}}-border">
    ${Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      const sx = 250 + Math.cos(a) * 214;
      const sy = 132 + Math.sin(a) * 94;
      return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="20" fill="${i % 2 === 0 ? '#E86874' : '#FFF8EC'}" stroke="${PALETTE.ink}" stroke-width="2.2"/>`;
    }).join('')}
  </g>
  <ellipse cx="250" cy="132" rx="206" ry="90" fill="url(#{{id}}-cream)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <g clip-path="url(#{{id}}-oval)" fill="#E36470" opacity="0.82">
    <path d="M 250 132 L 150 30 L 210 30 Z"/>
    <path d="M 250 132 L 320 30 L 390 30 Z"/>
    <path d="M 250 132 L 470 96 L 470 156 Z"/>
    <path d="M 250 132 L 350 240 L 280 240 Z"/>
    <path d="M 250 132 L 160 240 L 90 240 Z"/>
    <path d="M 250 132 L 30 164 L 30 104 Z"/>
  </g>
  <ellipse cx="250" cy="132" rx="188" ry="78" fill="none" stroke="${PALETTE.brassMid}" stroke-width="3" stroke-dasharray="9 5"/>
  <circle cx="250" cy="132" r="24" fill="#FFF8EB" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  ${sparkleMarkup(250, 132, 11, PALETTE.brassLight, PALETTE.brassDeep)}`,
  },

  // 16. detail-frame-coral-reef (Pictures Â· Standard Â· Under the Sea)
  {
    id: 'detail-frame-coral-reef',
    name: 'Coral reef picture',
    ariaLabel: 'Framed storybook watercolour of branching coral, turquoise waves, and a golden seahorse',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 100 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#86D4DC"/>
      <stop offset="100%" stop-color="#2E748A"/>
    </linearGradient>
    <clipPath id="{{id}}-art"><rect x="34" y="34" width="152" height="132" rx="6"/></clipPath>
  </defs>
  <rect x="20" y="20" width="186" height="168" rx="14" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <rect x="16" y="16" width="188" height="168" rx="12" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
  <g clip-path="url(#{{id}}-art)">
    <rect x="34" y="34" width="152" height="132" fill="url(#{{id}}-water)"/>
    <path d="M 34 146 Q 110 134 186 148 L 186 168 L 34 168 Z" fill="#E8C994"/>
    <path d="M 62 148 C 56 120 44 106 54 92 M 64 144 C 72 118 82 108 76 92" fill="none" stroke="#E87464" stroke-width="6" stroke-linecap="round"/>
    <path d="M 152 148 C 156 118 168 106 160 88 M 148 144 C 142 122 132 112 138 98" fill="none" stroke="#F0A0B0" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Little golden fish -->
    <ellipse cx="110" cy="96" rx="18" ry="11" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 126 96 L 140 86 L 140 106 Z" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="102" cy="94" r="2.2" fill="${PALETTE.inkDark}"/>
    <circle cx="94" cy="70" r="4" fill="#E8FCFF" opacity="0.78"/>
    <circle cx="84" cy="56" r="3" fill="#E8FCFF" opacity="0.72"/>
  </g>
  <rect x="34" y="34" width="152" height="132" rx="6" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2"/>`,
  },

  // 17. detail-frame-dino-meadow (Pictures Â· Special Â· Dinosaur Adventure)
  {
    id: 'detail-frame-dino-meadow',
    name: 'Friendly dinosaur picture',
    ariaLabel: 'Framed storybook print of a gentle long-necked green dinosaur munching leaves in a fern valley',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 100 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B9E2F5"/>
      <stop offset="70%" stop-color="#FFF2C2"/>
      <stop offset="100%" stop-color="#9AC472"/>
    </linearGradient>
    <clipPath id="{{id}}-art"><rect x="34" y="34" width="152" height="132" rx="6"/></clipPath>
  </defs>
  <rect x="20" y="20" width="186" height="168" rx="14" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <rect x="16" y="16" width="188" height="168" rx="12" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
  <g clip-path="url(#{{id}}-art)">
    <rect x="34" y="34" width="152" height="132" fill="url(#{{id}}-sky)"/>
    <path d="M 34 134 Q 110 118 186 136 L 186 168 L 34 168 Z" fill="#6F9A48"/>
    <!-- Gentle green brontosaurus silhouette -->
    <path d="M 64 148 C 78 148 84 144 90 134 C 96 122 108 114 124 114 C 134 114 138 92 140 74 C 142 62 152 58 160 64 C 164 68 158 76 150 76 C 146 98 144 128 142 150 L 130 150 L 130 134 L 106 134 L 106 150 L 94 150 L 94 142 C 84 150 72 152 64 148 Z"
          fill="#5B8F5E" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <circle cx="152" cy="65" r="2" fill="${PALETTE.inkDark}"/>
    <circle cx="62" cy="64" r="14" fill="#FFF0A8"/>
  </g>
  <rect x="34" y="34" width="152" height="132" rx="6" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2"/>`,
  },

  // 18. detail-frame-enchanted-crest (Pictures Â· Luxury Â· Enchanted Castle)
  {
    id: 'detail-frame-enchanted-crest',
    name: 'Golden castle crest',
    ariaLabel: 'Ornate gold-framed storybook painting of a fairytale starlit castle atop emerald hills',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 100 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-dusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#35366B"/>
      <stop offset="68%" stop-color="#8B6CA8"/>
      <stop offset="100%" stop-color="#E8B89A"/>
    </linearGradient>
    <clipPath id="{{id}}-art"><rect x="34" y="34" width="152" height="132" rx="6"/></clipPath>
  </defs>
  <rect x="20" y="20" width="186" height="168" rx="14" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <rect x="16" y="16" width="188" height="168" rx="12" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
  <g clip-path="url(#{{id}}-art)">
    <rect x="34" y="34" width="152" height="132" fill="url(#{{id}}-dusk)"/>
    <path d="M 34 146 Q 110 120 186 146 L 186 168 L 34 168 Z" fill="#466B3A"/>
    <!-- Fairytale castle towers -->
    <rect x="86" y="96" width="48" height="44" fill="#F2E2C8" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="70" y="88" width="20" height="52" fill="#E6D2B2" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="130" y="88" width="20" height="52" fill="#E6D2B2" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="102" y="72" width="16" height="32" fill="#F7EBCE" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <polygon points="66,88 80,62 94,88" fill="#5D6AB0" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <polygon points="126,88 140,62 154,88" fill="#5D6AB0" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <polygon points="98,72 110,46 122,72" fill="#C94E5A" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 102 140 L 102 122 C 102 116 118 116 118 122 L 118 140 Z" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    ${sparkleMarkup(58, 56, 6, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(162, 58, 6, '#FFF7C2', '#DFAC38')}
  </g>
  <rect x="34" y="34" width="152" height="132" rx="6" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2"/>`,
  },

  // 19. detail-lamp-sugar-lantern (Lamps Â· Special Â· Candy Kingdom)
  {
    id: 'detail-lamp-sugar-lantern',
    name: 'Sugar-plum lantern',
    ariaLabel: 'Whimsical pastel pink and mint scalloped glass table lantern emitting a warm candlelit glow',
    viewBox: '0 0 300 300',
    anchor: { x: 150, y: 280 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-glow" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#FFFCE0"/>
      <stop offset="55%" stop-color="#F8B4CA"/>
      <stop offset="100%" stop-color="#D46F92"/>
    </radialGradient>
  </defs>
  <ellipse cx="150" cy="278" rx="64" ry="12" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <path d="M 110 274 C 112 248 188 248 190 274 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <path d="M 96 154 C 96 106 204 106 204 154 C 204 206 184 246 150 252 C 116 246 96 206 96 154 Z"
        fill="url(#{{id}}-glow)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
  <path d="M 86 124 Q 150 76 214 124 Q 186 140 150 132 Q 114 140 86 124 Z"
        fill="#82C9B8" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <circle cx="150" cy="86" r="12" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  ${sparkleMarkup(150, 184, 16, '#FFFDF0', '#DFAC38')}`,
  },

  // 20. detail-curtain-rainbow-sheer (Curtains Â· Standard Â· Rainbow Dreams)
  {
    id: 'detail-curtain-rainbow-sheer',
    name: 'Rainbow sheer curtains',
    ariaLabel: 'Soft pastel peach, lavender, and sky-blue tied gossamer window drapes',
    viewBox: '0 0 320 460',
    anchor: { x: 160, y: 20 },
    group: 'detail',
    body: `
  <defs>
    <linearGradient id="{{id}}-sheer" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F7C5D0" stop-opacity="0.88"/>
      <stop offset="50%" stop-color="#FBE4B4" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#B9D9F4" stop-opacity="0.88"/>
    </linearGradient>
  </defs>
  <rect x="14" y="18" width="292" height="12" rx="6" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  <path d="M 28 30 L 122 30 C 102 152 78 232 56 266 C 84 316 96 382 90 442 L 28 442 Z"
        fill="url(#{{id}}-sheer)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <path d="M 292 30 L 198 30 C 218 152 242 232 264 266 C 236 316 224 382 230 442 L 292 442 Z"
        fill="url(#{{id}}-sheer)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <rect x="24" y="256" width="42" height="12" rx="6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  <rect x="254" y="256" width="42" height="12" rx="6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>`,
  },

  // 21. detail-curtain-floral-linen (Curtains Â· Special Â· English Country Cottage)
  {
    id: 'detail-curtain-floral-linen',
    name: 'Cottage floral curtains',
    ariaLabel: 'Warm cream linen cottage curtains printed with trailing rosebuds and sage leaves',
    viewBox: '0 0 320 460',
    anchor: { x: 160, y: 20 },
    group: 'detail',
    body: `
  <rect x="14" y="18" width="292" height="12" rx="6" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  <path d="M 28 30 L 126 30 C 108 154 84 234 62 270 C 90 322 98 386 92 444 L 28 444 Z"
        fill="#F8E9D0" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <path d="M 292 30 L 194 30 C 212 154 236 234 258 270 C 230 322 222 386 228 444 L 292 444 Z"
        fill="#F8E9D0" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <g fill="#E37C95" stroke="${PALETTE.ink}" stroke-width="1.2">
    <circle cx="62" cy="96" r="8"/><circle cx="78" cy="170" r="8"/><circle cx="58" cy="340" r="8"/>
    <circle cx="258" cy="96" r="8"/><circle cx="242" cy="170" r="8"/><circle cx="262" cy="340" r="8"/>
  </g>
  <rect x="24" y="260" width="44" height="12" rx="6" fill="#C9647C" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  <rect x="252" y="260" width="44" height="12" rx="6" fill="#C9647C" stroke="${PALETTE.ink}" stroke-width="1.8"/>`,
  },

  // 22. detail-curtain-royal-velvet (Curtains Â· Luxury Â· Enchanted Castle)
  {
    id: 'detail-curtain-royal-velvet',
    name: 'Royal velvet drapes',
    ariaLabel: 'Rich claret velvet floor-length drapes trimmed with golden braided cords and tassels',
    viewBox: '0 0 320 460',
    anchor: { x: 160, y: 20 },
    group: 'detail',
    body: `
  <defs>
    <linearGradient id="{{id}}-velvet" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5C1D2D"/>
      <stop offset="45%" stop-color="#9B374E"/>
      <stop offset="100%" stop-color="#4A1523"/>
    </linearGradient>
  </defs>
  <rect x="12" y="16" width="296" height="16" rx="7" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <path d="M 26 32 L 136 32 C 114 156 88 238 66 276 C 98 326 106 392 98 446 L 26 446 Z"
        fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <path d="M 294 32 L 184 32 C 206 156 232 238 254 276 C 222 326 214 392 222 446 L 294 446 Z"
        fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <path d="M 134 34 C 112 156 86 238 64 276 C 96 326 104 392 96 444" fill="none" stroke="${PALETTE.brassLight}" stroke-width="4" stroke-dasharray="8 4"/>
  <path d="M 186 34 C 208 156 234 238 256 276 C 224 326 216 392 224 444" fill="none" stroke="${PALETTE.brassLight}" stroke-width="4" stroke-dasharray="8 4"/>`,
  },

  // 23. detail-plant-woodland-fern (Plants Â· Standard Â· Woodland Friends)
  {
    id: 'detail-plant-woodland-fern',
    name: 'Woodland ceramic fern',
    ariaLabel: 'Lush green woodland fern growing in a painted cream and sage stoneware pot',
    viewBox: '0 0 240 280',
    anchor: { x: 120, y: 262 },
    group: 'detail',
    body: `
  <ellipse cx="120" cy="260" rx="56" ry="12" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <g fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="2">
    <path d="M 120 170 C 90 124 48 112 34 128 C 56 144 86 156 120 176 Z"/>
    <path d="M 120 170 C 150 124 192 112 206 128 C 184 144 154 156 120 176 Z"/>
    <path d="M 120 166 C 98 106 72 70 52 72 C 70 104 94 136 120 172 Z" fill="${PALETTE.leafBright}"/>
    <path d="M 120 166 C 142 106 168 70 188 72 C 170 104 146 136 120 172 Z" fill="${PALETTE.leafBright}"/>
    <path d="M 120 166 C 112 96 112 52 120 34 C 128 52 128 96 120 166 Z" fill="#77A646"/>
  </g>
  <path d="M 74 176 L 166 176 L 154 256 C 134 264 106 264 86 256 Z" fill="#F2E4C8" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <rect x="68" y="164" width="104" height="16" rx="5" fill="#FAF0DC" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <path d="M 96 216 Q 120 202 144 216" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2.4"/>`,
  },

  // 24. detail-plant-fairy-blossom (Plants Â· Special Â· Fairy Garden)
  {
    id: 'detail-plant-fairy-blossom',
    name: 'Fairy bellflower pot',
    ariaLabel: 'Glowing lavender fairy bellflowers blossoming in a mossy painted ceramic urn',
    viewBox: '0 0 240 280',
    anchor: { x: 120, y: 262 },
    group: 'detail',
    body: `
  <ellipse cx="120" cy="260" rx="56" ry="12" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <g stroke="${PALETTE.sageDeep}" stroke-width="3" fill="none">
    <path d="M 120 174 C 102 126 78 90 66 70"/>
    <path d="M 120 174 C 120 116 122 72 124 44"/>
    <path d="M 120 174 C 138 126 164 94 178 76"/>
  </g>
  <g fill="#C8A2EC" stroke="${PALETTE.ink}" stroke-width="2">
    <path d="M 52 78 C 56 58 76 58 80 78 L 72 86 L 60 86 Z"/>
    <path d="M 108 54 C 114 34 134 34 138 54 L 130 62 L 116 62 Z" fill="#E0C2FA"/>
    <path d="M 164 84 C 168 64 188 64 192 84 L 184 92 L 172 92 Z"/>
  </g>
  ${sparkleMarkup(96, 86, 7, '#FFF7C2', '#DFAC38')}
  ${sparkleMarkup(152, 64, 6, '#FFF7C2', '#DFAC38')}
  <path d="M 76 176 L 164 176 L 152 256 C 134 264 106 264 88 256 Z" fill="#829D84" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <rect x="70" y="164" width="100" height="16" rx="5" fill="#9CB69C" stroke="${PALETTE.ink}" stroke-width="2.4"/>`,
  },

  // 25. detail-plant-rose-topiary (Plants Â· Luxury Â· English Country Cottage)
  {
    id: 'detail-plant-rose-topiary',
    name: 'Gilded rose topiary',
    ariaLabel: 'Sculpted flowering pink rose tree planted in a gilded cream porcelain urn',
    viewBox: '0 0 240 280',
    anchor: { x: 120, y: 262 },
    group: 'detail',
    body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  <ellipse cx="120" cy="260" rx="54" ry="12" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <rect x="113" y="128" width="14" height="58" fill="#7D4F2A" stroke="${PALETTE.ink}" stroke-width="2"/>
  <circle cx="120" cy="92" r="56" fill="#4E7E36" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <g fill="#F094B2" stroke="${PALETTE.ink}" stroke-width="1.8">
    <circle cx="96" cy="76" r="14"/><circle cx="144" cy="78" r="14"/><circle cx="120" cy="60" r="13" fill="#F8BACD"/>
    <circle cx="94" cy="112" r="13"/><circle cx="144" cy="112" r="13"/><circle cx="120" cy="98" r="14" fill="#F8BACD"/>
  </g>
  <path d="M 78 184 L 162 184 L 148 252 L 92 252 Z" fill="#FFF8E8" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <rect x="74" y="174" width="92" height="14" rx="4" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  <rect x="86" y="246" width="68" height="14" rx="4" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>`,
  },

  // 26. detail-small-acorn-tea (Small decorations Â· Standard Â· Woodland Friends)
  {
    id: 'detail-small-acorn-tea',
    name: 'Acorn teapot & mug',
    ariaLabel: 'Whimsical acorn-shaped woodland ceramic teapot beside a honey-glazed mug',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 184 },
    group: 'detail',
    body: `
  <ellipse cx="110" cy="182" rx="74" ry="12" fill="${PALETTE.inkDark}" opacity="0.2"/>
  <path d="M 48 134 C 30 120 34 102 52 104" fill="none" stroke="#9B663A" stroke-width="9" stroke-linecap="round"/>
  <path d="M 134 114 C 156 108 160 144 134 150" fill="none" stroke="#9B663A" stroke-width="8" stroke-linecap="round"/>
  <ellipse cx="94" cy="134" rx="44" ry="42" fill="#D49A62" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <path d="M 48 112 C 56 80 132 80 140 112 Z" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <path d="M 94 84 L 94 68" stroke="${PALETTE.ink}" stroke-width="6" stroke-linecap="round"/>
  <!-- Little side cup -->
  <rect x="150" y="140" width="38" height="36" rx="8" fill="#F4E3C2" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <path d="M 188 148 C 200 148 200 168 188 168" fill="none" stroke="${PALETTE.ink}" stroke-width="3"/>`,
  },

  // 27. detail-small-fairy-globe (Small decorations Â· Special Â· Fairy Garden)
  {
    id: 'detail-small-fairy-globe',
    name: 'Fairy snowglobe',
    ariaLabel: 'Crystal fairy snowglobe holding a tiny mushroom cottage and drifting golden dust',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 184 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-glass" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9"/>
      <stop offset="65%" stop-color="#CBEAF5" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#84B8D8" stop-opacity="0.82"/>
    </radialGradient>
  </defs>
  <ellipse cx="110" cy="182" rx="62" ry="12" fill="${PALETTE.inkDark}" opacity="0.2"/>
  <circle cx="110" cy="96" r="64" fill="url(#{{id}}-glass)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <!-- Tiny toadstool cottage inside -->
  <rect x="96" y="110" width="28" height="30" rx="6" fill="#FAF0D8" stroke="${PALETTE.ink}" stroke-width="2"/>
  <path d="M 78 114 C 84 82 136 82 142 114 Z" fill="${PALETTE.berryMid}" stroke="${PALETTE.ink}" stroke-width="2"/>
  <circle cx="98" cy="96" r="4" fill="#FFFDF5"/>
  <circle cx="122" cy="98" r="3.5" fill="#FFFDF5"/>
  ${sparkleMarkup(82, 68, 6, '#FFF7C2', '#DFAC38')}
  ${sparkleMarkup(138, 72, 5, '#FFF7C2', '#DFAC38')}
  <!-- Carved brass stand -->
  <path d="M 64 148 L 156 148 L 166 180 L 54 180 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6"/>`,
  },

  // 28. detail-small-brass-astrolabe (Small decorations Â· Luxury Â· Moon and Stars)
  {
    id: 'detail-small-brass-astrolabe',
    name: 'Celestial brass astrolabe',
    ariaLabel: 'Gleaming miniature golden brass armillary astrolabe with nested starry rings',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 184 },
    group: 'detail',
    body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  <ellipse cx="110" cy="182" rx="58" ry="11" fill="${PALETTE.inkDark}" opacity="0.2"/>
  <g fill="none" stroke="${PALETTE.brassMid}" stroke-width="5">
    <circle cx="110" cy="86" r="54"/>
    <ellipse cx="110" cy="86" rx="54" ry="22" transform="rotate(-24 110 86)"/>
    <ellipse cx="110" cy="86" rx="22" ry="54" transform="rotate(18 110 86)"/>
  </g>
  <g fill="none" stroke="${PALETTE.ink}" stroke-width="1.6">
    <circle cx="110" cy="86" r="54"/>
  </g>
  ${brassStarMarkup(110, 86, 13, '{{id}}', false)}
  <rect x="104" y="140" width="12" height="24" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
  <path d="M 74 178 C 80 160 140 160 146 178 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>`,
  },

  // 29. detail-lamp-crystal-lantern (Lamps Â· Luxury Â· Enchanted Castle)
  {
    id: 'detail-lamp-crystal-lantern',
    name: 'Crystal starlight lamp',
    ariaLabel: 'Gilded filigree crystal table lamp shimmering with warm golden candlelight and prism facets',
    viewBox: '0 0 300 300',
    anchor: { x: 150, y: 280 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-crystal" cx="46%" cy="40%" r="58%">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="45%" stop-color="#FFEBA8"/>
      <stop offset="82%" stop-color="#DFB8F0"/>
      <stop offset="100%" stop-color="#8B6FB8"/>
    </radialGradient>
  </defs>
  <ellipse cx="150" cy="278" rx="66" ry="12" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <path d="M 102 276 C 106 248 194 248 198 276 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <rect x="136" y="218" width="28" height="36" rx="4" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <polygon points="150,48 214,132 184,220 116,220 86,132" fill="url(#{{id}}-crystal)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <line x1="150" y1="48" x2="150" y2="220" stroke="${PALETTE.brassLight}" stroke-width="2.2"/>
  <line x1="86" y1="132" x2="214" y2="132" stroke="${PALETTE.brassLight}" stroke-width="2"/>
  ${sparkleMarkup(150, 132, 22, '#FFFDF5', '#DFAC38')}`,
  },

  // 30. detail-seat-royal-velvet (Furniture Â· Luxury Â· Enchanted Castle)
  {
    id: 'detail-seat-royal-velvet',
    name: 'Royal velvet reading chair',
    ariaLabel: 'Plush emerald-and-gold tufted luxury reading armchair with gilded claw feet and star bolster',
    viewBox: '0 0 400 400',
    anchor: { x: 200, y: 375 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-emerald" cx="40%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#5BA17A"/>
      <stop offset="55%" stop-color="#2E6B4C"/>
      <stop offset="100%" stop-color="#194230"/>
    </radialGradient>
  </defs>
  <rect x="104" y="336" width="22" height="39" rx="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <rect x="274" y="336" width="22" height="39" rx="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  <path d="M 78 228 C 66 132 100 48 200 42 C 300 48 334 132 322 228 Z" fill="url(#{{id}}-emerald)" stroke="${PALETTE.brassLight}" stroke-width="8"/>
  <path d="M 78 228 C 66 132 100 48 200 42 C 300 48 334 132 322 228 Z" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <path d="M 56 218 C 52 184 98 178 114 212 L 114 336 L 76 336 C 58 302 56 254 56 218 Z" fill="url(#{{id}}-emerald)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <path d="M 344 218 C 348 184 302 178 286 212 L 286 336 L 324 336 C 342 302 344 254 344 218 Z" fill="url(#{{id}}-emerald)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <rect x="92" y="236" width="216" height="68" rx="18" fill="#3B805C" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <rect x="86" y="302" width="228" height="36" rx="10" fill="#23543C" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
  ${brassStarMarkup(200, 126, 22, '{{id}}', false)}`,
  },

  // 31. detail-feature-starlight-lectern (Special room features Â· Luxury Â· Enchanted Castle / Moon and Stars)
  {
    id: 'detail-feature-starlight-lectern',
    name: 'Gilded starlight lectern',
    ariaLabel: 'Sculpted luxury golden-brass celestial lectern adorned with sapphire enamel inlay and crescent scrolls',
    viewBox: '0 0 400 400',
    anchor: { x: 200, y: 380 },
    group: 'detail',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-sapphire" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A5A9E"/>
      <stop offset="100%" stop-color="#222C5C"/>
    </linearGradient>
  </defs>
  <path d="M 96 380 C 98 342 134 324 152 292 L 152 192 L 248 192 L 248 292 C 266 324 302 342 304 380 Z"
        fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="166" y="204" width="68" height="106" rx="10" fill="url(#{{id}}-sapphire)" stroke="${PALETTE.brassBright}" stroke-width="2.6"/>
  ${brassStarMarkup(200, 256, 22, '{{id}}', false)}
  <path d="M 80 112 L 320 112 L 344 188 L 56 188 Z" fill="url(#{{id}}-sapphire)" stroke="${PALETTE.brassLight}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M 80 112 L 320 112 L 344 188 L 56 188 Z" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.4" stroke-linejoin="round"/>
  <rect x="56" y="182" width="288" height="16" rx="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>`,
  },
];

/**
 * Shared cross-room shop catalogue entries exposed from `detail.ts` so every category,
 * every price tier (Standard / Special / Luxury), and all 10 design collections have
 * authentic equippable items across compatible rooms.
 */
export const sharedShopItems: SharedShopItemSpec[] = [
  {
    asset: detailAssets.find((a) => a.id === 'detail-cherry-rug')!,
    slotType: 'rug',
    category: 'rugs',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Strawberry Garden', 'Candy Kingdom'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-strawberries')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Standard',
    starter: true,
    freeStarterAlt: false,
    collections: ['Strawberry Garden', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-stars')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: true,
    collections: ['Moon and Stars', 'Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-sea-shells')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Under the Sea'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-castle-tapestry')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-oak-floor')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Standard',
    starter: true,
    freeStarterAlt: false,
    collections: ['English Country Cottage', 'Woodland Friends'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-pale-floor')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: true,
    collections: ['English Country Cottage', 'Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-floor-terracotta-tile')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Dinosaur Adventure', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-floor-starlight-parquet')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Moon and Stars', 'Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-botanical')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Standard',
    starter: true,
    freeStarterAlt: false,
    collections: ['Strawberry Garden', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-moon')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: true,
    collections: ['Moon and Stars'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-coral-reef')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Under the Sea'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-dino-meadow')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Dinosaur Adventure'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-enchanted-crest')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-rug-peppermint')!,
    slotType: 'rug',
    category: 'rugs',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Candy Kingdom', 'Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-lamp-sugar-lantern')!,
    slotType: 'side-light',
    category: 'lamps',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Candy Kingdom', 'Fairy Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-curtain-rainbow-sheer')!,
    slotType: 'curtain',
    category: 'curtains',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-curtain-floral-linen')!,
    slotType: 'curtain',
    category: 'curtains',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['English Country Cottage', 'Strawberry Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-curtain-royal-velvet')!,
    slotType: 'curtain',
    category: 'curtains',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-plant-woodland-fern')!,
    slotType: 'plant',
    category: 'plants',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Woodland Friends', 'Dinosaur Adventure'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-plant-fairy-blossom')!,
    slotType: 'plant',
    category: 'plants',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Fairy Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-plant-rose-topiary')!,
    slotType: 'plant',
    category: 'plants',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['English Country Cottage', 'Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-small-acorn-tea')!,
    slotType: 'tabletop',
    category: 'small-decorations',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Woodland Friends'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-small-fairy-globe')!,
    slotType: 'tabletop',
    category: 'small-decorations',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Fairy Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-small-brass-astrolabe')!,
    slotType: 'tabletop',
    category: 'small-decorations',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Moon and Stars', 'Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-lamp-crystal-lantern')!,
    slotType: 'side-light',
    category: 'lamps',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle', 'Moon and Stars'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-seat-royal-velvet')!,
    slotType: 'seat',
    category: 'furniture',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-feature-starlight-lectern')!,
    slotType: 'furniture',
    category: 'special-room-features',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle', 'Moon and Stars'],
    crossRoomCompatible: true,
  },
];
