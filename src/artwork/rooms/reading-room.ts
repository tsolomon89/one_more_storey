import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { PALETTE, carvedOakRoomOverlay, oakFrameDefs } from '../tokens';

const readingRoomShell: SvgAssetDef = {
  id: 'reading-room-shell',
  name: 'Reading Room twin arched window shell',
  ariaLabel: 'Sunlit cottage reading room architecture with twin arched leaded windows and a turned wooden reading stool',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <!-- Twin arched leaded honey-oak window mullions (panes transparent so orchard / wildflower backdrop swaps show cleanly) -->
  <g id="{{id}}-twin-windows">
    <!-- Left arched window frame -->
    <path d="M 226 458 L 226 268 C 226 186 286 146 356 146 C 426 146 486 186 486 268 L 486 458"
          fill="none" stroke="url(#{{id}}-oak-h)" stroke-width="18" stroke-linecap="round"/>
    <path d="M 226 458 L 226 268 C 226 186 286 146 356 146 C 426 146 486 186 486 268 L 486 458"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Left mullions -->
    <g stroke="${PALETTE.oakMid}" stroke-width="5">
      <line x1="356" y1="152" x2="356" y2="452"/>
      <line x1="292" y1="176" x2="292" y2="452" stroke-width="3.6"/>
      <line x1="420" y1="176" x2="420" y2="452" stroke-width="3.6"/>
      <line x1="234" y1="268" x2="478" y2="268"/>
      <line x1="234" y1="342" x2="478" y2="342" stroke-width="4"/>
      <line x1="234" y1="406" x2="478" y2="406" stroke-width="4"/>
    </g>

    <!-- Right arched window frame -->
    <path d="M 514 458 L 514 268 C 514 186 574 146 644 146 C 714 146 774 186 774 268 L 774 458"
          fill="none" stroke="url(#{{id}}-oak-h)" stroke-width="18" stroke-linecap="round"/>
    <path d="M 514 458 L 514 268 C 514 186 574 146 644 146 C 714 146 774 186 774 268 L 774 458"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Right mullions -->
    <g stroke="${PALETTE.oakMid}" stroke-width="5">
      <line x1="644" y1="152" x2="644" y2="452"/>
      <line x1="580" y1="176" x2="580" y2="452" stroke-width="3.6"/>
      <line x1="708" y1="176" x2="708" y2="452" stroke-width="3.6"/>
      <line x1="522" y1="268" x2="766" y2="268"/>
      <line x1="522" y1="342" x2="766" y2="342" stroke-width="4"/>
      <line x1="522" y1="406" x2="766" y2="406" stroke-width="4"/>
    </g>

    <!-- Continuous honey-oak window sill -->
    <rect x="206" y="450" width="588" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  </g>

  <!-- Warm morning sunlight diagonal beams -->
  <polygon points="356,154 480,154 276,680 156,680" fill="#FFF8D2" opacity="0.16" pointer-events="none"/>
  <polygon points="644,154 766,154 568,680 448,680" fill="#FFF8D2" opacity="0.16" pointer-events="none"/>`,
};

const readingRoomOverlay: SvgAssetDef = {
  id: 'reading-room-frame',
  name: 'Reading Room carved oak frame',
  ariaLabel: 'Carved honey-oak Reading Room cutaway frame with floral medallion',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

// Look A wall + sunlit pear orchard window backdrop
const readingWallOrchard: SvgAssetDef = {
  id: 'reading-room-wall-orchard',
  name: 'Orchard sunlit plaster wall',
  ariaLabel: 'Warm cream sunlit cottage plaster wall with twin arched views of a golden pear orchard',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-plaster" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF0D7"/>
      <stop offset="55%" stop-color="#F1DFBD"/>
      <stop offset="100%" stop-color="#DFC497"/>
    </linearGradient>
    <linearGradient id="{{id}}-orchard-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C8E6F7"/>
      <stop offset="58%" stop-color="#FFF6CA"/>
      <stop offset="100%" stop-color="#D4E89E"/>
    </linearGradient>
    <clipPath id="{{id}}-twin-pane">
      <path d="M 226 458 L 226 268 C 226 186 286 146 356 146 C 426 146 486 186 486 268 L 486 458 Z M 514 458 L 514 268 C 514 186 574 146 644 146 C 714 146 774 186 774 268 L 774 458 Z"/>
    </clipPath>
  </defs>
  <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-plaster)"/>
  <g clip-path="url(#{{id}}-twin-pane)">
    <rect x="218" y="140" width="564" height="324" fill="url(#{{id}}-orchard-sky)"/>
    <path d="M 218 358 Q 370 318 520 348 Q 660 318 784 352 L 784 464 L 218 464 Z" fill="#92B870"/>
    <path d="M 218 398 Q 410 368 784 402 L 784 464 L 218 464 Z" fill="#6D9749"/>
    <!-- Sunlit orchard foliage & golden hanging pears -->
    <g fill="#7EA844" opacity="0.88">
      <circle cx="276" cy="212" r="56"/><circle cx="344" cy="192" r="46"/><circle cx="598" cy="198" r="52"/><circle cx="716" cy="218" r="54"/>
    </g>
    <g fill="#ECC244" stroke="${PALETTE.ink}" stroke-width="1.4">
      <path d="M 268 236 C 275 236 280 250 278 260 C 276 268 262 268 260 260 C 258 250 262 236 268 236 Z"/>
      <path d="M 326 218 C 333 218 338 232 336 242 C 334 250 320 250 318 242 C 316 232 320 218 326 218 Z"/>
      <path d="M 384 254 C 390 254 395 266 393 276 C 391 284 378 284 376 276 C 374 266 378 254 384 254 Z"/>
      <path d="M 576 232 C 583 232 588 246 586 256 C 584 264 570 264 568 256 C 566 246 570 232 576 232 Z"/>
    </g>
  </g>`,
};

// Look B wall + blooming wildflower meadow window backdrop
const readingWallWildflower: SvgAssetDef = {
  id: 'reading-room-wall-wildflower',
  name: 'Wildflower rose-lilac plaster wall',
  ariaLabel: 'Soft dusty rose-lilac plaster wall with twin arched views of a flowering lavender meadow',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-lilac-wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F6E6E8"/>
      <stop offset="55%" stop-color="#E7CFD6"/>
      <stop offset="100%" stop-color="#D2B1BE"/>
    </linearGradient>
    <linearGradient id="{{id}}-meadow-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#BEDBF4"/>
      <stop offset="58%" stop-color="#FDF2CE"/>
      <stop offset="100%" stop-color="#D5E4AA"/>
    </linearGradient>
    <clipPath id="{{id}}-twin-pane">
      <path d="M 226 458 L 226 268 C 226 186 286 146 356 146 C 426 146 486 186 486 268 L 486 458 Z M 514 458 L 514 268 C 514 186 574 146 644 146 C 714 146 774 186 774 268 L 774 458 Z"/>
    </clipPath>
  </defs>
  <path d="M 44 630 L 44 106 C 44 64 96 54 500 50 C 904 54 956 64 956 106 L 956 630 Z" fill="url(#{{id}}-lilac-wall)"/>
  <g clip-path="url(#{{id}}-twin-pane)">
    <rect x="218" y="140" width="564" height="324" fill="url(#{{id}}-meadow-sky)"/>
    <path d="M 218 336 Q 380 288 540 326 Q 670 296 784 334 L 784 464 L 218 464 Z" fill="#9BB3B8"/>
    <path d="M 218 374 Q 400 344 784 378 L 784 464 L 218 464 Z" fill="#82AA5E"/>
    <!-- Wildflower blossoms across meadow -->
    <g>
      ${[256, 304, 348, 412, 456, 548, 602, 662, 718, 756]
        .map(
          (fx, i) => `
      <circle cx="${fx}" cy="${408 + (i % 3) * 14}" r="8" fill="${i % 3 === 0 ? '#E88CA8' : i % 3 === 1 ? '#B594E0' : '#FFF8C4'}"/>`,
        )
        .join('')}
    </g>
  </g>`,
};

// Supporting vines A (Lush Green orchard ivy) & B (Lush Lilac blooming wisteria)
const readingVinesOrchard: SvgAssetDef = {
  id: 'reading-room-vines-orchard',
  name: 'Climbing orchard ivy',
  ariaLabel: 'Lush sunlit green climbing ivy vines trailing gracefully around the twin cottage windows',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-orchard-ivy">
    <!-- Multi-branch climbing stems framing upper arch & side walls -->
    <g fill="none" stroke="${PALETTE.leafDeep}" stroke-width="5" stroke-linecap="round">
      <path d="M 74 448 C 94 286 128 118 264 102 C 392 86 608 86 736 102 C 872 118 906 286 926 436"/>
      <path d="M 106 382 C 138 292 152 178 214 128"/>
      <path d="M 894 374 C 862 288 848 178 786 128"/>
      <path d="M 178 136 C 188 212 176 280 194 342"/>
      <path d="M 822 136 C 812 204 824 268 806 322"/>
    </g>
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.inkDark}" stroke-width="1.6">
      ${[
        [82, 396, -42], [104, 344, 24], [88, 294, -34], [122, 260, 22], [110, 212, -32], [142, 180, -24], [176, 152, 18], [186, 228, -28], [184, 296, 22],
        [192, 122, -16], [234, 108, 18], [282, 104, -14], [336, 104, 16], [392, 100, -14], [452, 98, 12],
        [548, 98, -12], [608, 100, 14], [664, 104, -16], [718, 104, 14], [766, 108, -18], [808, 122, 16],
        [824, 152, -18], [858, 180, 24], [818, 226, 26], [890, 214, 32], [878, 260, -22], [912, 298, 34], [894, 348, -24], [918, 396, 40],
      ]
        .map(
          ([x, y, r], i) =>
            `<ellipse cx="${x}" cy="${y}" rx="23" ry="12" transform="rotate(${r} ${x} ${y})" fill="${i % 2 === 0 ? PALETTE.leafMid : PALETTE.leafBright}"/>`,
        )
        .join('')}
    </g>
  </g>`,
};

const readingVinesWisteria: SvgAssetDef = {
  id: 'reading-room-vines-wisteria',
  name: 'Lilac wisteria vines',
  ariaLabel: 'Cascading purple wisteria racemes and green vines framing the arched reading windows',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-wisteria">
    <path d="M 76 456 C 98 286 128 118 264 102 C 420 86 620 86 760 106 C 874 122 904 246 920 356"
          fill="none" stroke="${PALETTE.leafDeep}" stroke-width="5.5" stroke-linecap="round"/>
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.inkDark}" stroke-width="1.5">
      ${[
        [92, 366, -32], [108, 294, 24], [122, 196, -24], [180, 124, -14], [254, 108, 16], [336, 104, -12], [418, 100, 14],
        [506, 98, -10], [596, 102, 12], [682, 108, -14], [762, 118, 18], [842, 146, 26], [892, 224, -22], [908, 298, 28],
      ]
        .map(
          ([x, y, r], i) =>
            `<ellipse cx="${x}" cy="${y}" rx="21" ry="11" transform="rotate(${r} ${x} ${y})" fill="${i % 2 === 0 ? PALETTE.leafMid : PALETTE.leafBright}"/>`,
        )
        .join('')}
    </g>
    <!-- Rich hanging purple wisteria clusters -->
    ${[
      [112, 232, 1.1],
      [152, 134, 1.2],
      [212, 108, 1.25],
      [278, 102, 1.05],
      [348, 104, 0.82],
      [784, 118, 0.92],
      [848, 142, 1.0],
      [898, 198, 0.9],
    ]
      .map(
        ([wx, wy, s]) => `
    <g transform="translate(${wx},${wy}) scale(${s})">
      <circle cx="0" cy="14" r="14" fill="#C4A2E8" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="-11" cy="34" r="12" fill="#A982D4" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="10" cy="38" r="12" fill="#CEB0F0" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="-4" cy="58" r="10" fill="#A47CCE" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="6" cy="76" r="8" fill="#C4A2E8" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <circle cx="0" cy="90" r="6" fill="#D8C2F4" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    </g>`,
      )
      .join('')}
  </g>`,
};

// Supporting rugs A (Golden woven straw oval mat) & B (Lilac daisy flower rug)
const readingRugWoven: SvgAssetDef = {
  id: 'reading-room-rug-woven',
  name: 'Sunlit woven straw rug',
  ariaLabel: 'Warm honey-gold hand-braided oval woven straw rug dappled with window sunlight',
  viewBox: '0 0 500 200',
  anchor: { x: 250, y: 102 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-straw" cx="46%" cy="42%" r="60%">
      <stop offset="0%" stop-color="#F7DB92"/>
      <stop offset="68%" stop-color="#DFB463"/>
      <stop offset="100%" stop-color="#BA8B3E"/>
    </radialGradient>
  </defs>
  <ellipse cx="250" cy="108" rx="236" ry="74" fill="${PALETTE.inkDark}" opacity="0.2"/>
  <ellipse cx="250" cy="100" rx="230" ry="70" fill="url(#{{id}}-straw)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  ${[206, 180, 154, 126, 98, 70, 42]
    .map(
      (rx, i) =>
        `<ellipse cx="250" cy="100" rx="${rx}" ry="${(rx * 0.3).toFixed(1)}" fill="none" stroke="${i % 2 === 0 ? '#A87830' : '#FCE8AE'}" stroke-width="2.3" stroke-dasharray="10 5" opacity="0.82"/>`,
    )
    .join('')}`,
};

const readingRugDaisy: SvgAssetDef = {
  id: 'reading-room-rug-daisy',
  name: 'Lilac daisy rug',
  ariaLabel: 'Plush soft lilac scalloped daisy-flower shaped rug with a sunny yellow tufted centre',
  viewBox: '0 0 500 200',
  anchor: { x: 250, y: 102 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-petal" cx="50%" cy="45%" r="58%">
      <stop offset="0%" stop-color="#EAD8F4"/>
      <stop offset="68%" stop-color="#D2B4E2"/>
      <stop offset="100%" stop-color="#B08AC4"/>
    </radialGradient>
  </defs>
  <ellipse cx="250" cy="110" rx="232" ry="76" fill="${PALETTE.inkDark}" opacity="0.18"/>
  <g id="{{id}}-petals">
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const px = 250 + Math.cos(a) * 150;
      const py = 100 + Math.sin(a) * 46;
      const deg = ((a * 180) / Math.PI).toFixed(1);
      return `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="76" ry="25" transform="rotate(${deg} ${px.toFixed(1)} ${py.toFixed(1)})" fill="url(#{{id}}-petal)" stroke="${PALETTE.ink}" stroke-width="2.3"/>`;
    }).join('')}
  </g>
  <ellipse cx="250" cy="100" rx="74" ry="25" fill="#F8DC76" stroke="${PALETTE.ink}" stroke-width="2.5"/>
  <ellipse cx="250" cy="100" rx="58" ry="18" fill="none" stroke="#DFAC38" stroke-width="2" stroke-dasharray="6 4"/>`,
};

// Supporting sleeping cats A (Ginger) & B (Grey)
const readingCatGinger: SvgAssetDef = {
  id: 'reading-room-cat-ginger',
  name: 'Sleeping ginger cat',
  ariaLabel: 'Cosy curled-up sleeping ginger tabby cat napping on the sunny window seat',
  viewBox: '0 0 240 140',
  anchor: { x: 120, y: 122 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-fur" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#F6B56A"/>
      <stop offset="60%" stop-color="#DE8A3C"/>
      <stop offset="100%" stop-color="#B36122"/>
    </radialGradient>
  </defs>
  <ellipse cx="120" cy="118" rx="92" ry="14" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <path d="M 42 112 C 34 62 78 24 134 26 C 186 28 214 66 204 108 C 194 124 58 126 42 112 Z"
        fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <!-- Curled tabby stripes -->
  <path d="M 118 32 Q 128 52 116 74 M 146 32 Q 158 56 144 80 M 172 44 Q 182 66 168 86"
        fill="none" stroke="#9B4D18" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
  <!-- Tucked sleepy head -->
  <ellipse cx="82" cy="84" rx="38" ry="30" fill="#EAA052" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  <polygon points="54,66 48,38 74,56" fill="#DE8A3C" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  <polygon points="94,58 106,36 114,66" fill="#DE8A3C" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  <!-- Closed happy sleeping eyes -->
  <path d="M 64 84 Q 72 90 78 84 M 88 86 Q 96 92 102 86" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.2" stroke-linecap="round"/>
  <!-- Curled bushy tail -->
  <path d="M 196 100 C 198 118 144 126 112 114 C 138 106 172 106 196 100 Z" fill="#E39546" stroke="${PALETTE.ink}" stroke-width="2.4"/>`,
};

const readingCatGrey: SvgAssetDef = {
  id: 'reading-room-cat-grey',
  name: 'Sleeping silver cat',
  ariaLabel: 'Cosy curled-up sleeping grey tabby kitten napping peacefully on the window seat',
  viewBox: '0 0 240 140',
  anchor: { x: 120, y: 122 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-grey" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#C4C5CC"/>
      <stop offset="60%" stop-color="#9496A0"/>
      <stop offset="100%" stop-color="#6A6C76"/>
    </radialGradient>
  </defs>
  <ellipse cx="120" cy="118" rx="92" ry="14" fill="${PALETTE.inkDark}" opacity="0.22"/>
  <path d="M 42 112 C 34 62 78 24 134 26 C 186 28 214 66 204 108 C 194 124 58 126 42 112 Z"
        fill="url(#{{id}}-grey)" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
  <path d="M 118 32 Q 128 52 116 74 M 146 32 Q 158 56 144 80 M 172 44 Q 182 66 168 86"
        fill="none" stroke="#53555F" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
  <ellipse cx="82" cy="84" rx="38" ry="30" fill="#B0B2BA" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
  <polygon points="54,66 48,38 74,56" fill="#9496A0" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
  <polygon points="94,58 106,36 114,66" fill="#9496A0" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
  <path d="M 64 84 Q 72 90 78 84 M 88 86 Q 96 92 102 86" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M 196 100 C 198 118 144 126 112 114 C 138 106 172 106 196 100 Z" fill="#A0A2AC" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>`,
};

// Pair 1A: Sage window chest (760x280, ground baseline y=266)
const readingBenchA: SvgAssetDef = {
  id: 'reading-room-bench-a',
  name: 'Sage window chest',
  ariaLabel: 'Built-in sage-green panelled cottage window seat chest topped with a botanical cream bench cushion and soft pillows',
  viewBox: '0 0 760 280',
  anchor: { x: 380, y: 266 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-sage-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9BB085"/>
      <stop offset="55%" stop-color="#7D9668"/>
      <stop offset="100%" stop-color="#5B7349"/>
    </linearGradient>
    <linearGradient id="{{id}}-pad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF4"/>
      <stop offset="70%" stop-color="#F2E5C6"/>
      <stop offset="100%" stop-color="#DFCCA4"/>
    </linearGradient>
  </defs>
  <!-- Background side throw cushions (green left, golden-ochre right) -->
  <g id="{{id}}-side-pillows">
    <rect x="92" y="24" width="116" height="98" rx="18" transform="rotate(-6 150 72)" fill="#7D9961" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="530" y="24" width="114" height="98" rx="18" transform="rotate(7 586 72)" fill="#E4B852" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="614" y="34" width="108" height="94" rx="16" transform="rotate(8 668 80)" fill="#FAF1DA" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  </g>
  <g id="{{id}}-cushion-pad">
    <!-- Botanical cream tufted window bench pad -->
    <path d="M 18 112 C 26 94 734 94 742 112 L 748 148 C 748 156 738 160 724 160 L 36 160 C 22 160 12 156 12 148 Z"
          fill="url(#{{id}}-pad)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <path d="M 32 138 L 728 138" stroke="${PALETTE.sageMid}" stroke-width="1.8" stroke-dasharray="12 8" opacity="0.72"/>
  </g>
  <g id="{{id}}-panelled-chest">
    <!-- Three-panel sage painted timber base touching y=266 -->
    <rect x="18" y="156" width="724" height="108" rx="4" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <rect x="12" y="152" width="736" height="14" rx="3" fill="#A6BA90" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="14" y="252" width="732" height="14" rx="3" fill="#688055" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Recessed decorative wainscot panels -->
    <rect x="44" y="178" width="206" height="62" rx="4" fill="#738C5E" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="52" y="186" width="190" height="46" rx="2" fill="none" stroke="#B3C69E" stroke-width="1.4" opacity="0.6"/>
    <rect x="277" y="178" width="206" height="62" rx="4" fill="#738C5E" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="285" y="186" width="190" height="46" rx="2" fill="none" stroke="#B3C69E" stroke-width="1.4" opacity="0.6"/>
    <rect x="510" y="178" width="206" height="62" rx="4" fill="#738C5E" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="518" y="186" width="190" height="46" rx="2" fill="none" stroke="#B3C69E" stroke-width="1.4" opacity="0.6"/>
  </g>`,
};

// Pair 1B: Plum window chest (760x280, ground baseline y=266)
const readingBenchB: SvgAssetDef = {
  id: 'reading-room-bench-b',
  name: 'Plum window chest',
  ariaLabel: 'Built-in heather-plum panelled window seat chest topped with a rich velvet bench cushion and rose cushions',
  viewBox: '0 0 760 280',
  anchor: { x: 380, y: 266 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-plum-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A66A86"/>
      <stop offset="55%" stop-color="#874D6A"/>
      <stop offset="100%" stop-color="#61334B"/>
    </linearGradient>
    <linearGradient id="{{id}}-velvet-pad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B87392"/>
      <stop offset="68%" stop-color="#985675"/>
      <stop offset="100%" stop-color="#743B57"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-side-pillows">
    <rect x="92" y="24" width="116" height="98" rx="18" transform="rotate(-6 150 72)" fill="#A66080" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="606" y="30" width="114" height="96" rx="16" transform="rotate(8 662 78)" fill="#FAF1DA" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  </g>
  <g id="{{id}}-cushion-pad">
    <path d="M 18 112 C 26 94 734 94 742 112 L 748 148 C 748 156 738 160 724 160 L 36 160 C 22 160 12 156 12 148 Z"
          fill="url(#{{id}}-velvet-pad)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <path d="M 32 138 L 728 138" stroke="#E4B2C8" stroke-width="1.8" stroke-dasharray="12 8" opacity="0.65"/>
  </g>
  <g id="{{id}}-panelled-chest">
    <rect x="18" y="156" width="724" height="108" rx="4" fill="url(#{{id}}-plum-wood)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <rect x="12" y="152" width="736" height="14" rx="3" fill="#B27692" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="14" y="252" width="732" height="14" rx="3" fill="#6F3C56" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="44" y="178" width="206" height="62" rx="4" fill="#7D4562" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="52" y="186" width="190" height="46" rx="2" fill="none" stroke="#CF9CB3" stroke-width="1.4" opacity="0.55"/>
    <rect x="277" y="178" width="206" height="62" rx="4" fill="#7D4562" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="285" y="186" width="190" height="46" rx="2" fill="none" stroke="#CF9CB3" stroke-width="1.4" opacity="0.55"/>
    <rect x="510" y="178" width="206" height="62" rx="4" fill="#7D4562" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="518" y="186" width="190" height="46" rx="2" fill="none" stroke="#CF9CB3" stroke-width="1.4" opacity="0.55"/>
  </g>`,
};

// Pair 2A: Pear cushion (240x240)
const readingCushionA: SvgAssetDef = {
  id: 'reading-room-cushion-a',
  name: 'Pear cushion',
  ariaLabel: 'Square cream piped linen throw pillow embroidered with two golden orchard pears and green leaves',
  viewBox: '0 0 240 240',
  anchor: { x: 120, y: 214 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-linen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="68%" stop-color="#F6E8CC"/>
      <stop offset="100%" stop-color="#DEC69B"/>
    </linearGradient>
    <radialGradient id="{{id}}-pear" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FCE488"/>
      <stop offset="65%" stop-color="#DFB23C"/>
      <stop offset="100%" stop-color="#B08120"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-pillow">
    <path d="M 32 34 Q 120 20 208 34 Q 222 120 208 206 Q 120 220 32 206 Q 18 120 32 34 Z"
          fill="url(#{{id}}-linen)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 44 46 Q 120 34 196 46 Q 208 120 196 194 Q 120 206 44 194 Q 32 120 44 46 Z"
          fill="none" stroke="${PALETTE.oakMid}" stroke-width="1.8" stroke-dasharray="6 4"/>
    <!-- Botanical branch & leaves -->
    <path d="M 96 64 Q 124 88 156 106 M 114 82 L 96 104" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="78" cy="76" rx="20" ry="10" transform="rotate(-24 78 76)" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="142" cy="70" rx="20" ry="10" transform="rotate(20 142 70)" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="168" cy="96" rx="18" ry="9" transform="rotate(34 168 96)" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Twin golden orchard pears -->
    <path d="M 96 102 C 106 102 110 116 116 130 C 124 148 116 172 96 172 C 76 172 68 148 76 130 C 82 116 86 102 96 102 Z"
          fill="url(#{{id}}-pear)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 152 116 C 161 116 165 129 170 142 C 178 158 170 180 152 180 C 134 180 126 158 134 142 C 139 129 143 116 152 116 Z"
          fill="url(#{{id}}-pear)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  </g>`,
};

// Pair 2B: Wildflower cushion (240x240)
const readingCushionB: SvgAssetDef = {
  id: 'reading-room-cushion-b',
  name: 'Wildflower cushion',
  ariaLabel: 'Square cream linen pillow embroidered with pink meadow daisies, purple lavender sprigs, and sunny yellow blooms',
  viewBox: '0 0 240 240',
  anchor: { x: 120, y: 214 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-linen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="68%" stop-color="#F6E8CC"/>
      <stop offset="100%" stop-color="#DEC69B"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-pillow">
    <path d="M 32 34 Q 120 20 208 34 Q 222 120 208 206 Q 120 220 32 206 Q 18 120 32 34 Z"
          fill="url(#{{id}}-linen)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 44 46 Q 120 34 196 46 Q 208 120 196 194 Q 120 206 44 194 Q 32 120 44 46 Z"
          fill="none" stroke="${PALETTE.oakMid}" stroke-width="1.8" stroke-dasharray="6 4"/>
    <!-- Wildflower stems -->
    <g stroke="${PALETTE.sageDeep}" stroke-width="2.6" fill="none" stroke-linecap="round">
      <path d="M 118 186 Q 92 146 84 108"/>
      <path d="M 122 186 Q 122 132 126 78"/>
      <path d="M 128 186 Q 152 142 166 96"/>
    </g>
    <!-- Pink coneflowers -->
    <g transform="translate(84,104)">
      <ellipse cx="-14" cy="4" rx="10" ry="5" transform="rotate(-18 -14 4)" fill="#E982A0" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <ellipse cx="14" cy="4" rx="10" ry="5" transform="rotate(18 14 4)" fill="#E982A0" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <ellipse cx="0" cy="-12" rx="6" ry="10" fill="#F29DB6" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="0" cy="0" r="8" fill="#D99438" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>
    <g transform="translate(126,78)">
      <ellipse cx="-12" cy="4" rx="9" ry="4.5" transform="rotate(-16 -12 4)" fill="#E982A0" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <ellipse cx="12" cy="4" rx="9" ry="4.5" transform="rotate(16 12 4)" fill="#E982A0" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <ellipse cx="0" cy="-10" rx="5.5" ry="9" fill="#F29DB6" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="0" cy="0" r="7" fill="#D99438" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>
    <!-- Purple lavender spike -->
    <g transform="translate(166,86)" fill="#A27DD6" stroke="${PALETTE.ink}" stroke-width="1.3">
      <ellipse cx="0" cy="-6" rx="7" ry="10"/>
      <ellipse cx="-7" cy="10" rx="7" ry="9"/>
      <ellipse cx="7" cy="14" rx="7" ry="9"/>
      <ellipse cx="-2" cy="28" rx="6" ry="8"/>
    </g>
  </g>`,
};

// Pair 3A: Book basket (260x260, base y=242)
const readingTabletopA: SvgAssetDef = {
  id: 'reading-room-tabletop-a',
  name: 'Book basket',
  ariaLabel: 'Woven honey-wicker arched handle basket brimming with colourful gilt-spined storybooks',
  viewBox: '0 0 260 260',
  anchor: { x: 130, y: 242 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-wicker" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C68942"/>
      <stop offset="42%" stop-color="#EBB971"/>
      <stop offset="78%" stop-color="#CF9248"/>
      <stop offset="100%" stop-color="#9A6126"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-handle">
    <path d="M 46 138 C 44 26 216 26 214 138" fill="none" stroke="${PALETTE.ink}" stroke-width="16" stroke-linecap="round"/>
    <path d="M 46 138 C 44 26 216 26 214 138" fill="none" stroke="${PALETTE.oakLight}" stroke-width="10" stroke-linecap="round"/>
    <path d="M 46 138 C 44 26 216 26 214 138" fill="none" stroke="${PALETTE.oakShadow}" stroke-width="2.2" stroke-dasharray="7 6"/>
  </g>
  <g id="{{id}}-books">
    <!-- Standing storybook volumes inside basket -->
    <rect x="64" y="88" width="24" height="72" rx="3" fill="#D49B42" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="90" y="76" width="28" height="84" rx="3" fill="#4B7B4A" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="120" y="82" width="26" height="78" rx="3" fill="#7D5E9E" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="148" y="92" width="22" height="68" rx="3" fill="#4B799E" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="172" y="80" width="26" height="80" rx="3" fill="#C44E46" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="94" y1="96" x2="114" y2="96" stroke="${PALETTE.brassLight}" stroke-width="2.2"/>
    <line x1="124" y1="102" x2="142" y2="102" stroke="${PALETTE.brassLight}" stroke-width="2.2"/>
    <line x1="176" y1="100" x2="194" y2="100" stroke="${PALETTE.brassLight}" stroke-width="2.2"/>
  </g>
  <g id="{{id}}-basket-weave">
    <!-- Braided oval wicker basket body grounding at y=242 -->
    <path d="M 42 146 L 218 146 L 204 226 C 198 238 168 242 130 242 C 92 242 62 238 56 226 Z"
          fill="url(#{{id}}-wicker)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <rect x="36" y="138" width="188" height="16" rx="8" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Woven wicker courses -->
    <g stroke="${PALETTE.oakShadow}" stroke-width="2" fill="none" opacity="0.72">
      <path d="M 48 168 Q 130 176 212 168"/>
      <path d="M 50 188 Q 130 196 210 188"/>
      <path d="M 54 208 Q 130 216 206 208"/>
      <path d="M 58 226 Q 130 234 202 226"/>
    </g>
  </g>`,
};

// Pair 3B: Daisy pitcher (260x260, base y=242)
const readingTabletopB: SvgAssetDef = {
  id: 'reading-room-tabletop-b',
  name: 'Daisy pitcher',
  ariaLabel: 'Blue-and-cream floral stoneware cottage pitcher brimming with fresh sunlit white daisies',
  viewBox: '0 0 260 260',
  anchor: { x: 130, y: 242 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-ceramic" cx="38%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="68%" stop-color="#F0E4CC"/>
      <stop offset="100%" stop-color="#D4C29E"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-bouquet">
    <!-- Lush leafy foliage behind blooms -->
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8">
      <ellipse cx="68" cy="110" rx="22" ry="11" transform="rotate(-32 68 110)"/>
      <ellipse cx="192" cy="110" rx="22" ry="11" transform="rotate(32 192 110)"/>
      <ellipse cx="130" cy="64" rx="20" ry="12"/>
      <ellipse cx="94" cy="78" rx="18" ry="10" transform="rotate(-18 94 78)" fill="${PALETTE.leafBright}"/>
      <ellipse cx="166" cy="78" rx="18" ry="10" transform="rotate(18 166 78)" fill="${PALETTE.leafBright}"/>
    </g>
    <!-- Sunlit white daisies -->
    ${[
      [130, 56, 1.05],
      [88, 78, 0.95],
      [172, 78, 0.95],
      [112, 102, 1.0],
      [154, 104, 1.0],
      [66, 106, 0.85],
      [194, 106, 0.85],
    ]
      .map(
        ([dx, dy, s]) => `
    <g transform="translate(${dx},${dy}) scale(${s})">
      ${Array.from({ length: 8 }, (_, k) => {
        const a = (k / 8) * Math.PI * 2;
        const px = Math.cos(a) * 14;
        const py = Math.sin(a) * 14;
        return `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="8" ry="4.5" transform="rotate(${(k * 45).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="#FFFDF6" stroke="${PALETTE.ink}" stroke-width="1.2"/>`;
      }).join('')}
      <circle cx="0" cy="0" r="8" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    </g>`,
      )
      .join('')}
  </g>
  <g id="{{id}}-pitcher">
    <!-- Curved stoneware handle -->
    <path d="M 176 154 C 216 146 218 206 176 212" fill="none" stroke="${PALETTE.ink}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 176 154 C 216 146 218 206 176 212" fill="none" stroke="#F0E4CC" stroke-width="8.5" stroke-linecap="round"/>
    <!-- Rounded belly cottage pitcher grounding at y=242 -->
    <path d="M 92 134 L 168 134 C 164 152 192 174 186 212 C 182 234 162 242 130 242 C 98 242 78 234 74 212 C 68 174 96 152 92 134 Z"
          fill="url(#{{id}}-ceramic)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <ellipse cx="130" cy="134" rx="40" ry="9" fill="#E8DAC0" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Delft-blue hand-painted botanical sprig -->
    <g fill="#5C79B8" stroke="#374F85" stroke-width="1.2">
      <path d="M 130 226 Q 128 196 132 172" fill="none" stroke-width="2.2"/>
      <ellipse cx="114" cy="196" rx="10" ry="5" transform="rotate(-32 114 196)"/>
      <ellipse cx="146" cy="194" rx="10" ry="5" transform="rotate(30 146 194)"/>
      <circle cx="132" cy="172" r="7"/>
    </g>
  </g>`,
};

export const readingRoomArt: RoomArtDefinition = {
  roomId: 'reading-room',
  name: 'Reading Room',
  storey: 1,
  column: 'Right',
  family: 'Creative',
  lookNames: ['The Orchard Window', 'Wildflower Window'],
  shell: readingRoomShell,
  shellOverlay: readingRoomOverlay,
  supportingAssets: [
    readingRoomOverlay,
    readingWallOrchard,
    readingWallWildflower,
    readingVinesOrchard,
    readingVinesWisteria,
    readingRugWoven,
    readingRugDaisy,
    readingCatGinger,
    readingCatGrey,
  ],
  pairAssets: [
    readingBenchA,
    readingBenchB,
    readingCushionA,
    readingCushionB,
    readingTabletopA,
    readingTabletopB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Window view & wall',
      slotType: 'wallpaper',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 356, y: 248 },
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
      hotspot: { x: 146, y: 696 },
    },
    {
      slotId: 'curtain',
      label: 'Window vines',
      slotType: 'curtain',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 150, y: 186 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 136,
      y: 604,
      width: 654,
      height: 152,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 460, y: 684 },
    },
    {
      slotId: 'bench',
      label: 'Window bench',
      slotType: 'seat',
      x: 82,
      y: 382,
      width: 754,
      height: 266,
      zIndex: 50,
      editable: true,
      hotspot: { x: 454, y: 562 },
    },
    {
      slotId: 'cushion',
      label: 'Accent cushion',
      slotType: 'cushion',
      x: 112,
      y: 388,
      width: 150,
      height: 150,
      zIndex: 62,
      editable: true,
      acceptsSharedTypes: ['cushion'],
      hotspot: { x: 188, y: 462 },
    },
    {
      slotId: 'ambient',
      label: 'Sleeping cat',
      slotType: 'ambient',
      x: 388,
      y: 406,
      width: 214,
      height: 118,
      zIndex: 66,
      editable: true,
      hotspot: { x: 495, y: 464 },
    },
    {
      slotId: 'side-table',
      label: 'Side table',
      slotType: 'furniture',
      x: 734,
      y: 494,
      width: 184,
      height: 192,
      zIndex: 68,
      editable: false,
    },
    {
      slotId: 'tabletop',
      label: 'Side table piece',
      slotType: 'tabletop',
      x: 736,
      y: 374,
      width: 180,
      height: 180,
      zIndex: 74,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'plant', 'side-light'],
      hotspot: { x: 826, y: 462 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'reading-room-bench-a',
      slotId: 'bench',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 1,
    },
    {
      assetId: 'reading-room-bench-b',
      slotId: 'bench',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
      stripOrder: 2,
    },
    {
      assetId: 'reading-room-cushion-a',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'reading-room-cushion-b',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'reading-room-tabletop-a',
      slotId: 'tabletop',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'reading-room-tabletop-b',
      slotId: 'tabletop',
      slotType: 'tabletop',
      category: 'plants',
      tier: 'Standard',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'reading-room-wall-orchard',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'reading-room-wall-wildflower',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
    },
    {
      assetId: 'reading-room-vines-orchard',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
    },
    {
      assetId: 'reading-room-vines-wisteria',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden'],
    },
    {
      assetId: 'reading-room-rug-woven',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'reading-room-rug-daisy',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'reading-room-cat-ginger',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
    },
    {
      assetId: 'reading-room-cat-grey',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
  ],
  lookA: {
    wallpaper: 'reading-room-wall-orchard',
    flooring: 'detail-oak-floor',
    curtain: 'reading-room-vines-orchard',
    rug: 'reading-room-rug-woven',
    bench: 'reading-room-bench-a',
    cushion: 'reading-room-cushion-a',
    ambient: 'reading-room-cat-ginger',
    'side-table': 'detail-side-table',
    tabletop: 'reading-room-tabletop-a',
  },
  lookB: {
    wallpaper: 'reading-room-wall-wildflower',
    flooring: 'detail-oak-floor',
    curtain: 'reading-room-vines-wisteria',
    rug: 'reading-room-rug-daisy',
    bench: 'reading-room-bench-b',
    cushion: 'reading-room-cushion-b',
    ambient: 'reading-room-cat-grey',
    'side-table': 'detail-side-table',
    tabletop: 'reading-room-tabletop-b',
  },
  starterLayout: {
    wallpaper: 'reading-room-wall-orchard',
    flooring: 'detail-oak-floor',
    curtain: 'reading-room-vines-orchard',
    rug: 'reading-room-rug-woven',
    bench: 'reading-room-bench-a',
    cushion: 'reading-room-cushion-a',
    ambient: 'reading-room-cat-ginger',
    'side-table': 'detail-side-table',
    tabletop: 'reading-room-tabletop-a',
  },
};
