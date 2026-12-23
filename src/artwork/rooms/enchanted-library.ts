import type { RoomArtDefinition, SvgAssetDef } from '../types';
import {
  PALETTE,
  carvedOakRoomOverlay,
  castShadowEllipse,
  decorativeBookRow,
  oakFrameDefs,
  sparkleMarkup,
} from '../tokens';

const enchantedLibraryShell: SvgAssetDef = {
  id: 'enchanted-library-shell',
  name: 'Enchanted Library circular oak arch shell',
  ariaLabel: 'Grand semicircular carved honey-oak library archway enclosing recessed floor-to-ceiling bookshelves',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <!-- Semicircular carved oak architectural arch (spandrels and interior shelves transparent so wallpaper swaps show cleanly) -->
  <g id="{{id}}-circular-arch">
    <!-- Outer and inner arch ring -->
    <path d="M 62 622 L 62 430 C 62 192 248 82 500 82 C 752 82 938 192 938 430 L 938 622 L 892 622 L 892 432 C 892 224 726 128 500 128 C 274 128 108 224 108 432 L 108 622 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Concentric moulded arch highlight & groove -->
    <path d="M 80 618 L 80 432 C 80 208 258 102 500 102 C 742 102 920 208 920 432 L 920 618"
          fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="2.4" opacity="0.72"/>
    <path d="M 94 618 L 94 432 C 94 218 266 116 500 116 C 734 116 906 218 906 432 L 906 618"
          fill="none" stroke="${PALETTE.oakShadow}" stroke-width="2" opacity="0.62"/>
    <!-- Impost capitals at spring-line -->
    <rect x="54" y="420" width="60" height="20" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="886" y="420" width="60" height="20" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Column base plinths -->
    <rect x="52" y="598" width="64" height="26" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="884" y="598" width="64" height="26" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  </g>`,
};

const enchantedLibraryOverlay: SvgAssetDef = {
  id: 'enchanted-library-frame',
  name: 'Enchanted Library star oak frame',
  ariaLabel: 'Carved honey-oak frame with corner brass star medallions',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'stars')}`,
};

// Supporting Asset: Look A wall & illuminated bookshelves (The Golden Pages)
const enchantedWallGolden: SvgAssetDef = {
  id: 'enchanted-library-wall-golden',
  name: 'Golden Pages starry shelves',
  ariaLabel: 'Twilight plum arch spandrels and towering golden-lit honey-oak library shelves opening onto a starry nebula',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-spandrel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A396B"/>
      <stop offset="100%" stop-color="#2E234A"/>
    </linearGradient>
    <radialGradient id="{{id}}-nebula" cx="50%" cy="38%" r="55%">
      <stop offset="0%" stop-color="#8A64A6"/>
      <stop offset="48%" stop-color="#3E3266"/>
      <stop offset="100%" stop-color="#1E1838"/>
    </radialGradient>
    <clipPath id="{{id}}-arch-inside">
      <path d="M 104 622 L 104 432 C 104 222 272 124 500 124 C 728 124 896 222 896 432 L 896 622 Z"/>
    </clipPath>
  </defs>
  <!-- Spandrel twilight plum walls with corner gold stars -->
  <rect x="44" y="48" width="912" height="580" fill="url(#{{id}}-spandrel)"/>
  ${sparkleMarkup(146, 178, 22, PALETTE.brassLight, PALETTE.brassDeep)}
  ${sparkleMarkup(854, 178, 22, PALETTE.brassLight, PALETTE.brassDeep)}
  ${sparkleMarkup(106, 240, 10, '#FFF5BD', '#DFAC38')}
  ${sparkleMarkup(894, 240, 10, '#FFF5BD', '#DFAC38')}
  <!-- Interior recessed bookcase cavern -->
  <g clip-path="url(#{{id}}-arch-inside)">
    <rect x="104" y="124" width="792" height="500" fill="url(#{{id}}-nebula)"/>
    <!-- Vertical oak bookcase uprights -->
    <rect x="292" y="124" width="22" height="498" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <rect x="686" y="124" width="22" height="498" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <!-- Five full horizontal shelves of glowing ancient books (parted around luminous centre nebula!) -->
    ${[232, 326, 420, 514, 608]
      .map(
        (sy, idx) => `
    <g>
      <rect x="104" y="${sy}" width="792" height="16" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      ${decorativeBookRow(110, sy, 180, 74, idx * 5 + 1)}
      ${decorativeBookRow(710, sy, 180, 74, idx * 5 + 9)}
      ${idx >= 2 ? decorativeBookRow(316, sy, 368, 72, idx * 7 + 4) : decorativeBookRow(316, sy, 110, 72, idx * 3 + 2) + decorativeBookRow(574, sy, 110, 72, idx * 3 + 6)}
    </g>`,
      )
      .join('')}
  </g>`,
};

// Supporting Asset: Look B wall & emerald oak bookshelves (Firefly Hollow)
const enchantedWallHollow: SvgAssetDef = {
  id: 'enchanted-library-wall-hollow',
  name: 'Firefly Hollow emerald shelves',
  ariaLabel: 'Woodland emerald-green painted library shelves glowing with soft forest light behind the arch',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-moss" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3C6138"/>
      <stop offset="100%" stop-color="#223D24"/>
    </linearGradient>
    <radialGradient id="{{id}}-glade" cx="50%" cy="38%" r="55%">
      <stop offset="0%" stop-color="#6EB88A"/>
      <stop offset="52%" stop-color="#2D5A44"/>
      <stop offset="100%" stop-color="#173026"/>
    </radialGradient>
    <linearGradient id="{{id}}-green-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#769A5E"/>
      <stop offset="55%" stop-color="#4D7342"/>
      <stop offset="100%" stop-color="#314E2C"/>
    </linearGradient>
    <clipPath id="{{id}}-arch-inside">
      <path d="M 104 622 L 104 432 C 104 222 272 124 500 124 C 728 124 896 222 896 432 L 896 622 Z"/>
    </clipPath>
  </defs>
  <rect x="44" y="48" width="912" height="580" fill="url(#{{id}}-moss)"/>
  <g clip-path="url(#{{id}}-arch-inside)">
    <rect x="104" y="124" width="792" height="500" fill="url(#{{id}}-glade)"/>
    <rect x="292" y="124" width="22" height="498" fill="url(#{{id}}-green-wood)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <rect x="686" y="124" width="22" height="498" fill="url(#{{id}}-green-wood)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    ${[232, 326, 420, 514, 608]
      .map(
        (sy, idx) => `
    <g>
      <rect x="104" y="${sy}" width="792" height="16" fill="url(#{{id}}-green-wood)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      ${decorativeBookRow(110, sy, 180, 74, idx * 4 + 3)}
      ${decorativeBookRow(710, sy, 180, 74, idx * 4 + 11)}
      ${idx >= 2 ? decorativeBookRow(316, sy, 368, 72, idx * 6 + 2) : decorativeBookRow(316, sy, 108, 72, idx * 3 + 5) + decorativeBookRow(576, sy, 108, 72, idx * 3 + 8)}
    </g>`,
      )
      .join('')}
  </g>`,
};

// Supporting arch trim A (Golden filigree stars) & B (Emerald ivy & cream blossoms)
const enchantedArchStars: SvgAssetDef = {
  id: 'enchanted-library-arch-stars',
  name: 'Golden star arch motes',
  ariaLabel: 'Delicate golden sparkles and constellation glints crowning the library arch',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-star-motes">
    ${sparkleMarkup(500, 198, 22, '#FFFCE0', '#DFAC38')}
    ${sparkleMarkup(442, 166, 11, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(558, 168, 11, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(464, 246, 9, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(538, 248, 9, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(410, 224, 7, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(590, 222, 7, '#FFF7C2', '#DFAC38')}
    <circle cx="484" cy="148" r="3" fill="#FFF8D2"/>
    <circle cx="520" cy="152" r="2.6" fill="#FFF8D2"/>
    <circle cx="430" cy="196" r="2.6" fill="#FFF8D2"/>
    <circle cx="572" cy="198" r="2.8" fill="#FFF8D2"/>
  </g>`,
};

const enchantedArchIvy: SvgAssetDef = {
  id: 'enchanted-library-arch-ivy',
  name: 'Blooming emerald ivy arch',
  ariaLabel: 'Trailing woodland green ivy vines with cream five-petal blossoms draping the entire library archway',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-ivy-vines">
    <path d="M 80 618 C 68 370 112 132 320 96 C 460 72 640 76 802 134 C 916 176 924 388 920 618"
          fill="none" stroke="${PALETTE.leafDeep}" stroke-width="9" stroke-linecap="round"/>
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.inkDark}" stroke-width="1.7">
      ${[
        [92, 540, -40], [78, 492, 32], [82, 460, 25], [96, 378, -32], [76, 336, 40], [116, 294, -18], [98, 250, 26], [156, 212, -28], [134, 174, 18],
        [226, 146, -15], [272, 120, 22], [316, 108, 10], [368, 96, -20], [418, 92, -12], [586, 94, 14], [642, 98, -18], [692, 112, 22], [738, 128, -14],
        [784, 152, 30], [824, 186, -20], [856, 224, 24], [886, 268, -28], [898, 314, 36], [916, 362, -22], [912, 412, -25], [906, 510, 32], [916, 586, -18],
      ]
        .map(
          ([x, y, rot], idx) =>
            `<ellipse cx="${x}" cy="${y}" rx="24" ry="13" transform="rotate(${rot} ${x} ${y})" fill="${idx % 2 === 0 ? PALETTE.leafMid : PALETTE.leafBright}"/>`,
        )
        .join('')}
    </g>
    <!-- Small glowing mint-gold wisps & cream blossoms -->
    ${[
      [130, 260],
      [194, 174],
      [818, 176],
      [884, 286],
      [868, 364],
    ]
      .map(
        ([fx, fy]) => `
    <g transform="translate(${fx},${fy})">
      <circle cx="0" cy="-9" r="6" fill="#FFFDF4" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="9" cy="-2" r="6" fill="#FFFDF4" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="5" cy="8" r="6" fill="#FFFDF4" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="-5" cy="8" r="6" fill="#FFFDF4" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="-9" cy="-2" r="6" fill="#FFFDF4" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="0" cy="0" r="4.5" fill="${PALETTE.brassLight}"/>
    </g>`,
      )
      .join('')}
    <!-- Swirling mint woodland magic ribbon above book -->
    <path d="M 500 284 C 464 246 544 214 504 166" fill="none" stroke="${PALETTE.glowMint}" stroke-width="6" opacity="0.55" stroke-linecap="round"/>
    <circle cx="468" cy="212" r="5" fill="#FFF7B8" opacity="0.88"/>
    <circle cx="540" cy="236" r="4.5" fill="#B4F8CF" opacity="0.88"/>
    <circle cx="516" cy="176" r="6" fill="#FFF7B8" opacity="0.9"/>
  </g>`,
};

// Supporting rugs for Enchanted Library Look A (Celestial Sun) & Look B (Fern Mat)
const enchantedRugSun: SvgAssetDef = {
  id: 'enchanted-library-rug-sun',
  name: 'Celestial sun rug',
  ariaLabel: 'Oval midnight-indigo rug woven with a radiant golden sun, tiny stars, and copper scroll border',
  viewBox: '0 0 500 200',
  anchor: { x: 250, y: 102 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-indigo" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#5B5D9E"/>
      <stop offset="68%" stop-color="#3E417C"/>
      <stop offset="100%" stop-color="#282A5A"/>
    </radialGradient>
  </defs>
  <ellipse cx="250" cy="108" rx="236" ry="76" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <ellipse cx="250" cy="100" rx="230" ry="72" fill="#C46B3C" stroke="${PALETTE.ink}" stroke-width="2.8"/>
  <ellipse cx="250" cy="100" rx="208" ry="62" fill="url(#{{id}}-indigo)" stroke="${PALETTE.brassLight}" stroke-width="2.4"/>
  <!-- Radiant golden sun rays -->
  <g fill="${PALETTE.brassLight}" stroke="${PALETTE.inkGold}" stroke-width="1.2">
    ${Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      const x1 = 250 + Math.cos(a) * 112;
      const y1 = 100 + Math.sin(a) * 38;
      const x2 = 250 + Math.cos(a - 0.14) * 52;
      const y2 = 100 + Math.sin(a - 0.14) * 18;
      const x3 = 250 + Math.cos(a + 0.14) * 52;
      const y3 = 100 + Math.sin(a + 0.14) * 18;
      return `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${x3.toFixed(1)},${y3.toFixed(1)}"/>`;
    }).join('')}
  </g>
  <ellipse cx="250" cy="100" rx="52" ry="18" fill="#FFF3B2" stroke="${PALETTE.brassDeep}" stroke-width="2"/>
  ${sparkleMarkup(96, 100, 10, PALETTE.brassBright, PALETTE.brassMid)}
  ${sparkleMarkup(404, 100, 10, PALETTE.brassBright, PALETTE.brassMid)}`,
};

const enchantedRugFern: SvgAssetDef = {
  id: 'enchanted-library-rug-fern',
  name: 'Woodland fern rug',
  ariaLabel: 'Cream oval woven rug embroidered with symmetrical emerald fern fronds and a dark sage braided rim',
  viewBox: '0 0 500 200',
  anchor: { x: 250, y: 102 },
  group: 'room-support',
  body: `
  <ellipse cx="250" cy="108" rx="236" ry="76" fill="${PALETTE.inkDark}" opacity="0.2"/>
  <ellipse cx="250" cy="100" rx="230" ry="72" fill="#5D7D47" stroke="${PALETTE.ink}" stroke-width="2.8"/>
  <ellipse cx="250" cy="100" rx="212" ry="62" fill="#EFE4C4" stroke="${PALETTE.sageDeep}" stroke-width="2.4"/>
  <!-- Symmetrical woven emerald fern fronds -->
  <g stroke="${PALETTE.sageDeep}" stroke-width="2.2" fill="${PALETTE.leafMid}">
    <path d="M 250 144 Q 250 96 250 54" fill="none" stroke-width="2.8"/>
    <path d="M 250 144 Q 186 112 130 74" fill="none" stroke-width="2.4"/>
    <path d="M 250 144 Q 314 112 370 74" fill="none" stroke-width="2.4"/>
    <path d="M 250 144 Q 156 138 78 122" fill="none" stroke-width="2.2"/>
    <path d="M 250 144 Q 344 138 422 122" fill="none" stroke-width="2.2"/>
    ${[
      [234, 74, -26], [266, 74, 26], [232, 98, -30], [268, 98, 30], [174, 94, -40], [326, 94, 40],
      [142, 82, -36], [358, 82, 36], [144, 128, -14], [356, 128, 14],
    ]
      .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="6" transform="rotate(${r} ${x} ${y})"/>`)
      .join('')}
  </g>`,
};

// Pair 1A: Mahogany star lectern (400x400, ground baseline y=380)
const enchantedLecternA: SvgAssetDef = {
  id: 'enchanted-library-lectern-a',
  name: 'Mahogany star lectern',
  ariaLabel: 'Carved dark mahogany reading lectern with scrolling oak brackets and a golden eight-point star medallion',
  viewBox: '0 0 400 400',
  anchor: { x: 200, y: 380 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-mahog" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#562E18"/>
      <stop offset="32%" stop-color="#9A5B32"/>
      <stop offset="68%" stop-color="#784221"/>
      <stop offset="100%" stop-color="#4A2512"/>
    </linearGradient>
    <linearGradient id="{{id}}-desk-top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C8874B"/>
      <stop offset="100%" stop-color="#874C24"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-pedestal">
    ${castShadowEllipse(200, 378, 124, 16, 0.24)}
    <!-- Flared scrolled plinth legs touching y=380 -->
    <path d="M 102 380 C 100 344 128 326 146 296 L 146 196 L 254 196 L 254 296 C 272 326 300 344 298 380 L 266 380 C 260 356 236 346 200 346 C 164 346 140 356 134 380 Z"
          fill="url(#{{id}}-mahog)" stroke="${PALETTE.inkDark}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Carved gold moulding border around central pedestal panel -->
    <path d="M 154 202 C 168 232 164 282 146 318 C 176 326 224 326 254 318 C 236 282 232 232 246 202 Z"
          fill="#63351B" stroke="${PALETTE.oakLight}" stroke-width="2.4"/>
    <!-- S-curve decorative top brackets -->
    <path d="M 104 196 C 98 220 128 226 146 206 L 146 190 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <path d="M 296 196 C 302 220 272 226 254 206 L 254 190 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <!-- Eight-point golden compass star emblem -->
    ${sparkleMarkup(200, 260, 28, PALETTE.brassBright, PALETTE.brassDeep)}
    ${sparkleMarkup(200, 260, 14, PALETTE.brassLight, PALETTE.inkGold)}
  </g>
  <g id="{{id}}-reading-slope">
    <!-- Carved lotus crest behind reading desk -->
    <path d="M 164 114 C 176 92 224 92 236 114 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <!-- Bevelled slanted reading surface -->
    <path d="M 88 112 L 312 112 L 336 186 L 64 186 Z" fill="url(#{{id}}-desk-top)" stroke="${PALETTE.inkDark}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 102 122 L 298 122 L 316 174 L 84 174 Z" fill="#8C4E27" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.88"/>
    <!-- Front book-stop ledge -->
    <rect x="64" y="182" width="272" height="16" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
  </g>`,
};

// Pair 1B: Tree root lectern (400x400, ground baseline y=380)
const enchantedLecternB: SvgAssetDef = {
  id: 'enchanted-library-lectern-b',
  name: 'Tree root lectern',
  ariaLabel: 'Sculptural gnarled oak tree-stump reading lectern draped with emerald moss, woodland mushrooms, and white flowers',
  viewBox: '0 0 400 400',
  anchor: { x: 200, y: 380 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-bark" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#6A4223"/>
      <stop offset="35%" stop-color="#A67448"/>
      <stop offset="70%" stop-color="#875832"/>
      <stop offset="100%" stop-color="#543219"/>
    </linearGradient>
    <radialGradient id="{{id}}-rings" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#F7DFAD"/>
      <stop offset="65%" stop-color="#DFB678"/>
      <stop offset="100%" stop-color="#BA884D"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-trunk-roots">
    ${castShadowEllipse(200, 378, 152, 16, 0.24)}
    <!-- Twisted tree stump & spreading roots grounding at y=380 -->
    <path d="M 54 378 C 88 346 118 310 132 254 C 138 224 120 186 92 160 L 308 160 C 280 186 262 224 268 254 C 282 310 314 348 348 378 L 282 378 C 266 356 248 344 236 376 L 194 376 C 188 348 168 344 148 378 Z"
          fill="url(#{{id}}-bark)" stroke="${PALETTE.inkDark}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Carved bark grain ridges -->
    <g fill="none" stroke="${PALETTE.inkDark}" stroke-width="2" opacity="0.55" stroke-linecap="round">
      <path d="M 156 196 C 166 246 154 302 126 352"/>
      <path d="M 196 192 C 194 252 204 298 188 358"/>
      <path d="M 240 194 C 232 248 254 304 282 354"/>
    </g>
    <!-- Flat cut timber tabletop with growth rings -->
    <path d="M 86 154 C 78 134 128 118 200 118 C 272 118 322 134 314 154 C 306 172 256 184 200 184 C 144 184 94 172 86 154 Z"
          fill="url(#{{id}}-rings)" stroke="${PALETTE.inkDark}" stroke-width="3"/>
    <ellipse cx="200" cy="148" rx="76" ry="18" fill="none" stroke="#9B6A36" stroke-width="1.6" opacity="0.65"/>
    <ellipse cx="200" cy="148" rx="44" ry="10" fill="none" stroke="#9B6A36" stroke-width="1.4" opacity="0.65"/>
  </g>
  <g id="{{id}}-moss-mushrooms">
    <!-- Velvety moss drapery on rim & roots -->
    <path d="M 90 156 C 102 178 130 182 146 168 C 132 162 110 158 90 156 Z" fill="#6F9A3D" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
    <path d="M 252 172 C 274 186 302 176 312 156 C 292 158 268 164 252 172 Z" fill="#6F9A3D" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
    <path d="M 102 324 C 118 310 134 318 144 336 C 122 344 106 340 102 324 Z" fill="#78A344" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
    <!-- Little woodland toadstool mushrooms nestled in roots -->
    <g transform="translate(242,334)">
      <rect x="-5" y="12" width="10" height="24" rx="4" fill="#F6E5C0" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
      <path d="M -18 16 C -16 -2 16 -2 18 16 Z" fill="#D99B44" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
    </g>
    <g transform="translate(264,348)">
      <rect x="-4" y="8" width="8" height="18" rx="3" fill="#F6E5C0" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
      <path d="M -13 12 C -11 -1 11 -1 13 12 Z" fill="#E5AE54" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
    </g>
    <!-- Small white meadow flower -->
    <circle cx="122" cy="316" r="6" fill="#FFFDF4" stroke="${PALETTE.inkDark}" stroke-width="1.4"/>
    <circle cx="122" cy="316" r="2.5" fill="${PALETTE.brassLight}"/>
  </g>`,
};

// Pair 2A: Brass lantern (300x300, ground baseline y=280)
const enchantedLanternA: SvgAssetDef = {
  id: 'enchanted-library-lantern-a',
  name: 'Brass lantern',
  ariaLabel: 'Faceted antique brass hexagonal lantern glowing with an etched golden star',
  viewBox: '0 0 300 300',
  anchor: { x: 150, y: 280 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-glass-glow" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#FFFDF0"/>
      <stop offset="52%" stop-color="#FFE680"/>
      <stop offset="100%" stop-color="#E6A12E"/>
    </radialGradient>
    <radialGradient id="{{id}}-halo" cx="50%" cy="50%" r="46%">
      <stop offset="0%" stop-color="#FFF6BA" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#F7C948" stop-opacity="0.16"/>
      <stop offset="80%" stop-color="#F7C948" stop-opacity="0"/>
      <stop offset="100%" stop-color="#F7C948" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="150" cy="166" r="118" fill="url(#{{id}}-halo)"/>
  <g id="{{id}}-lantern-body">
    <!-- Hanging ring & dome cap -->
    <circle cx="150" cy="40" r="16" fill="none" stroke="${PALETTE.brassMid}" stroke-width="7"/>
    <circle cx="150" cy="40" r="16" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 118 80 C 122 54 178 54 182 80 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <path d="M 86 112 L 116 78 L 184 78 L 214 112 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Glowing faceted lantern glass chamber -->
    <path d="M 88 112 L 212 112 L 198 214 L 102 214 Z" fill="url(#{{id}}-glass-glow)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Vertical brass mullions -->
    <line x1="122" y1="112" x2="128" y2="214" stroke="${PALETTE.inkGold}" stroke-width="3.2"/>
    <line x1="178" y1="112" x2="172" y2="214" stroke="${PALETTE.inkGold}" stroke-width="3.2"/>
    <!-- Radiant 8-point star inside lantern -->
    ${sparkleMarkup(150, 162, 34, '#FFFDF0', '#D99622')}
    <!-- Tiered brass pedestal joined flush down to y=280 -->
    <path d="M 102 214 L 198 214 L 178 240 L 122 240 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 128 238 L 172 238 L 166 254 L 134 254 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 130 252 L 170 252 C 188 258 204 266 206 278 Q 150 284 94 278 C 96 266 112 258 130 252 Z"
          fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="150" cy="251" rx="24" ry="5.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 104 273 Q 150 278 196 273" fill="none" stroke="${PALETTE.brassBright}" stroke-width="1.8" opacity="0.72" stroke-linecap="round"/>
  </g>`,
};

// Pair 2B: Firefly jar (300x300, ground baseline y=280)
const enchantedLanternB: SvgAssetDef = {
  id: 'enchanted-library-lantern-b',
  name: 'Firefly jar',
  ariaLabel: 'Glass firefly lantern jar with brass handle filled with glowing golden fireflies and meadow sprigs',
  viewBox: '0 0 300 300',
  anchor: { x: 150, y: 280 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-jar-glow" cx="50%" cy="56%" r="56%">
      <stop offset="0%" stop-color="#FFFBE0"/>
      <stop offset="56%" stop-color="#DCE898" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#8AB37E" stop-opacity="0.82"/>
    </radialGradient>
    <radialGradient id="{{id}}-orb" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="50%" stop-color="#FFF39E"/>
      <stop offset="100%" stop-color="#F7C948" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-handle">
    <path d="M 102 96 C 98 24 202 24 198 96" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 102 96 C 98 24 202 24 198 96" fill="none" stroke="${PALETTE.brassMid}" stroke-width="6.5" stroke-linecap="round"/>
  </g>
  <g id="{{id}}-jar-body">
    <!-- Glass vessel touching y=280 -->
    <path d="M 108 106 L 192 106 C 214 114 222 134 222 162 L 222 246 C 222 268 202 280 150 280 C 98 280 78 268 78 246 L 78 162 C 78 134 86 114 108 106 Z"
          fill="url(#{{id}}-jar-glow)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <!-- Delicate leaf sprigs inside jar bottom -->
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.leafDeep}" stroke-width="1.6" opacity="0.82">
      <path d="M 116 268 Q 108 228 96 202 Q 120 220 124 268 Z"/>
      <path d="M 184 268 Q 192 228 204 202 Q 180 220 176 268 Z"/>
      <path d="M 150 272 Q 142 230 148 198 Q 158 232 154 272 Z"/>
    </g>
    <!-- Glowing floating fireflies -->
    ${[
      [120, 168, 22],
      [178, 162, 24],
      [148, 214, 26],
      [112, 228, 16],
      [186, 226, 17],
    ]
      .map(
        ([fx, fy, fr]) => `
    <circle cx="${fx}" cy="${fy}" r="${fr}" fill="url(#{{id}}-orb)"/>
    <circle cx="${fx}" cy="${fy}" r="4.5" fill="#FFFDF5"/>`,
      )
      .join('')}
    <!-- Curved glass reflection highlight -->
    <path d="M 94 148 L 94 236" stroke="#FFFFFF" stroke-width="5" opacity="0.45" stroke-linecap="round"/>
    <!-- Threaded brass lid -->
    <rect x="102" y="82" width="96" height="26" rx="8" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="108" y1="92" x2="192" y2="92" stroke="${PALETTE.brassBright}" stroke-width="2" opacity="0.8"/>
    <line x1="108" y1="100" x2="192" y2="100" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.6"/>
  </g>`,
};

// Pair 3A: Celestial spellbook (360x260)
const enchantedBookA: SvgAssetDef = {
  id: 'enchanted-library-book-a',
  name: 'Celestial spellbook',
  ariaLabel: 'Levitating open magical spellbook displaying glowing twilight pages of a crescent moon, clouds, and stars',
  viewBox: '0 0 360 260',
  anchor: { x: 180, y: 210 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-page-night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#434A8C"/>
      <stop offset="62%" stop-color="#7D7BBA"/>
      <stop offset="100%" stop-color="#C8B6E2"/>
    </linearGradient>
    <radialGradient id="{{id}}-magic-halo" cx="50%" cy="55%" r="55%">
      <stop offset="0%" stop-color="#FFF7BE" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#F7C948" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="180" cy="146" rx="164" ry="96" fill="url(#{{id}}-magic-halo)"/>
  <g id="{{id}}-spellbook">
    <!-- Outer indigo leather covers -->
    <path d="M 22 214 L 54 58 Q 118 46 180 68 Q 242 46 306 58 L 338 214 Q 246 196 180 222 Q 114 196 22 214 Z"
          fill="#4A4478" stroke="${PALETTE.inkDark}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Gilded stacked page edges -->
    <path d="M 34 202 L 62 66 Q 120 52 180 72 Q 240 52 298 66 L 326 202 Q 244 184 180 210 Q 116 184 34 202 Z"
          fill="#F5DA92" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Open starry left page -->
    <path d="M 46 190 L 70 54 Q 124 40 180 66 L 180 198 Q 124 176 46 190 Z"
          fill="url(#{{id}}-page-night)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Open starry right page -->
    <path d="M 314 190 L 290 54 Q 236 40 180 66 L 180 198 Q 236 176 314 190 Z"
          fill="url(#{{id}}-page-night)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Glowing crescent moon on left page -->
    <path d="M 134 78 C 108 82 96 106 106 126 C 116 144 142 148 156 132 C 136 134 124 120 124 104 C 124 92 128 84 134 78 Z"
          fill="#FFF6BD" stroke="${PALETTE.brassMid}" stroke-width="1.8"/>
    <!-- Starry sparkle clusters on right page -->
    ${sparkleMarkup(232, 92, 13, '#FFF8C4', '#DFAC38')}
    ${sparkleMarkup(264, 118, 8, '#FFF8C4', '#DFAC38')}
    ${sparkleMarkup(206, 122, 7, '#FFF8C4', '#DFAC38')}
    <!-- Soft lilac clouds along lower margins -->
    <path d="M 56 178 Q 92 152 128 164 Q 154 150 176 168 L 176 192 Q 116 174 56 186 Z" fill="#D8C8EC" opacity="0.82"/>
    <path d="M 304 178 Q 268 152 232 164 Q 206 150 184 168 L 184 192 Q 244 174 304 186 Z" fill="#D8C8EC" opacity="0.82"/>
  </g>`,
};

// Pair 3B: Leaf-bound tome (360x260)
const enchantedBookB: SvgAssetDef = {
  id: 'enchanted-library-book-b',
  name: 'Leaf-bound tome',
  ariaLabel: 'Forest-green botanical hardcover spellbook embossed with golden leaf vines, cream blossoms, and brass corners',
  viewBox: '0 0 360 260',
  anchor: { x: 180, y: 210 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-emerald" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#5E8550"/>
      <stop offset="55%" stop-color="#3F6438"/>
      <stop offset="100%" stop-color="#294626"/>
    </linearGradient>
    <radialGradient id="{{id}}-mint-halo" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#C6FCE0" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#6DD9A8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="180" cy="136" rx="154" ry="96" fill="url(#{{id}}-mint-halo)"/>
  <g id="{{id}}-tome" transform="translate(36, 12)">
    <!-- Thick parchment page edges -->
    <path d="M 88 206 L 248 186 L 266 208 C 266 218 258 224 244 226 L 86 240 C 70 242 60 232 62 218 Z"
          fill="#EFE0BE" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
    <line x1="88" y1="224" x2="254" y2="206" stroke="#C5AD82" stroke-width="1.6"/>
    <!-- Rounded ribbed leather spine -->
    <path d="M 32 52 C 30 34 44 26 62 26 L 94 26 L 106 214 L 74 236 C 58 236 44 226 42 208 Z"
          fill="#2D4A28" stroke="${PALETTE.inkDark}" stroke-width="3"/>
    <!-- Raised gilded spine ribs -->
    <line x1="36" y1="74" x2="96" y2="70" stroke="${PALETTE.brassLight}" stroke-width="3"/>
    <line x1="40" y1="126" x2="100" y2="122" stroke="${PALETTE.brassLight}" stroke-width="3"/>
    <line x1="44" y1="178" x2="104" y2="174" stroke="${PALETTE.brassLight}" stroke-width="3"/>
    <!-- Front forest-green embossed board -->
    <path d="M 78 24 L 222 14 C 234 14 242 22 244 34 L 260 192 C 262 202 254 210 242 212 L 98 226 C 86 226 78 218 76 206 L 62 42 C 62 32 68 24 78 24 Z"
          fill="url(#{{id}}-emerald)" stroke="${PALETTE.inkDark}" stroke-width="3"/>
    <!-- Gold double border & corner clasps -->
    <path d="M 88 38 L 214 28 L 242 196 L 108 210 Z" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.4"/>
    <!-- Golden botanical vine & cream blossoms -->
    <path d="M 164 196 C 148 148 186 106 154 48" fill="none" stroke="${PALETTE.brassLight}" stroke-width="3.2" stroke-linecap="round"/>
    <g fill="${PALETTE.brassLight}" stroke="${PALETTE.inkGold}" stroke-width="1.2">
      <ellipse cx="144" cy="146" rx="14" ry="7" transform="rotate(-32 144 146)"/>
      <ellipse cx="188" cy="128" rx="14" ry="7" transform="rotate(28 188 128)"/>
      <ellipse cx="148" cy="92" rx="13" ry="6.5" transform="rotate(-26 148 92)"/>
      <ellipse cx="186" cy="76" rx="12" ry="6" transform="rotate(34 186 76)"/>
    </g>
    <circle cx="134" cy="116" r="8" fill="#FFFDF4" stroke="${PALETTE.inkDark}" stroke-width="1.4"/>
    <circle cx="134" cy="116" r="3" fill="${PALETTE.brassMid}"/>
    <circle cx="196" cy="154" r="8" fill="#FFFDF4" stroke="${PALETTE.inkDark}" stroke-width="1.4"/>
    <circle cx="196" cy="154" r="3" fill="${PALETTE.brassMid}"/>
  </g>`,
};

export const enchantedLibraryArt: RoomArtDefinition = {
  roomId: 'enchanted-library',
  name: 'Enchanted Library',
  storey: 1,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['The Golden Pages', 'Firefly Hollow'],
  shell: enchantedLibraryShell,
  shellOverlay: enchantedLibraryOverlay,
  supportingAssets: [
    enchantedLibraryOverlay,
    enchantedWallGolden,
    enchantedWallHollow,
    enchantedArchStars,
    enchantedArchIvy,
    enchantedRugSun,
    enchantedRugFern,
  ],
  pairAssets: [
    enchantedLecternA,
    enchantedLecternB,
    enchantedLanternA,
    enchantedLanternB,
    enchantedBookA,
    enchantedBookB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Library walls',
      slotType: 'wallpaper',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 214, y: 186 },
    },
    {
      slotId: 'flooring',
      label: 'Flooring',
      slotType: 'floor',
      x: 0,
      y: 570,
      width: 1000,
      height: 260,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 164, y: 696 },
    },
    {
      slotId: 'curtain',
      label: 'Arch garlands',
      slotType: 'curtain',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 790, y: 174 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 150,
      y: 590,
      width: 700,
      height: 162,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 500, y: 682 },
    },
    {
      slotId: 'lectern',
      label: 'Lectern',
      slotType: 'furniture',
      x: 314,
      y: 336,
      width: 372,
      height: 326,
      zIndex: 55,
      editable: true,
      hotspot: { x: 500, y: 526 },
    },
    {
      slotId: 'plant',
      label: 'Left corner',
      slotType: 'plant',
      x: 106,
      y: 438,
      width: 184,
      height: 196,
      zIndex: 62,
      editable: true,
      acceptsSharedTypes: ['plant', 'side-light'],
      hotspot: { x: 198, y: 536 },
    },
    {
      slotId: 'lantern',
      label: 'Lantern',
      slotType: 'side-light',
      x: 716,
      y: 432,
      width: 186,
      height: 202,
      zIndex: 65,
      editable: true,
      acceptsSharedTypes: ['side-light', 'plant'],
      hotspot: { x: 808, y: 536 },
    },
    {
      slotId: 'book',
      label: 'Floating tome',
      slotType: 'tabletop',
      x: 356,
      y: 204,
      width: 288,
      height: 204,
      zIndex: 78,
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 500, y: 306 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'enchanted-library-lectern-a',
      slotId: 'lectern',
      slotType: 'furniture',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 1,
    },
    {
      assetId: 'enchanted-library-lectern-b',
      slotId: 'lectern',
      slotType: 'furniture',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['Woodland Friends', 'Fairy Garden'],
      stripOrder: 2,
    },
    {
      assetId: 'enchanted-library-lantern-a',
      slotId: 'lantern',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'enchanted-library-lantern-b',
      slotId: 'lantern',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'enchanted-library-book-a',
      slotId: 'book',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'enchanted-library-book-b',
      slotId: 'book',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'enchanted-library-wall-golden',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
    },
    {
      assetId: 'enchanted-library-wall-hollow',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'enchanted-library-arch-stars',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'enchanted-library-arch-ivy',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'enchanted-library-rug-sun',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'enchanted-library-rug-fern',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
    },
  ],
  lookA: {
    wallpaper: 'enchanted-library-wall-golden',
    flooring: 'detail-oak-floor',
    curtain: 'enchanted-library-arch-stars',
    rug: 'enchanted-library-rug-sun',
    lectern: 'enchanted-library-lectern-a',
    plant: 'enchanted-library-lantern-a',
    lantern: 'enchanted-library-lantern-a',
    book: 'enchanted-library-book-a',
  },
  lookB: {
    wallpaper: 'enchanted-library-wall-hollow',
    flooring: 'detail-oak-floor',
    curtain: 'enchanted-library-arch-ivy',
    rug: 'enchanted-library-rug-fern',
    lectern: 'enchanted-library-lectern-b',
    plant: 'detail-plant-woodland-fern',
    lantern: 'enchanted-library-lantern-b',
    book: 'enchanted-library-book-b',
  },
  starterLayout: {
    wallpaper: 'enchanted-library-wall-golden',
    flooring: 'detail-oak-floor',
    curtain: 'enchanted-library-arch-stars',
    rug: 'enchanted-library-rug-sun',
    lectern: 'enchanted-library-lectern-a',
    plant: 'enchanted-library-lantern-a',
    lantern: 'enchanted-library-lantern-a',
    book: 'enchanted-library-book-a',
  },
};
