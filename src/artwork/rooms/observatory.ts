import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
import {
  PALETTE,
  brassStarMarkup,
  carvedOakRoomOverlay,
  castShadowEllipse,
  decorativeBookRow,
  floorPlanksMarkup,
  oakFrameDefs,
  sparkleMarkup,
} from '../tokens';

/**
 * Storybook artwork for Storey 5, Centre — Observatory (Magical).
 * Looks: "The Stargazer" / "Aurora Workshop".
 */

const observatoryShell: SvgAssetDef = {
  id: 'observatory-shell',
  name: 'Observatory domed shell',
  ariaLabel: 'Circular domed astronomical observatory with golden brass dome ribs, twilight wood-panelled walls, mullioned windows, right bookcase, and astronomer desk',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-plum-wall" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#3F3258"/>
      <stop offset="32%" stop-color="#60507D"/>
      <stop offset="68%" stop-color="#534470"/>
      <stop offset="100%" stop-color="#33274A"/>
    </linearGradient>
    <linearGradient id="{{id}}-cornice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8B76A8"/>
      <stop offset="50%" stop-color="#5F4E7C"/>
      <stop offset="100%" stop-color="#392D4E"/>
    </linearGradient>
    <linearGradient id="{{id}}-desk-wood" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" stop-color="#D49B54"/>
      <stop offset="55%" stop-color="#A66A30"/>
      <stop offset="100%" stop-color="#6D401A"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass-rib" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A6616"/>
      <stop offset="45%" stop-color="#FCE07A"/>
      <stop offset="100%" stop-color="#9A6616"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-observatory-architecture">
    <!-- Curved golden-brass dome meridian ribs across transparent open sky (y=56..315) -->
    <g id="{{id}}-dome-ribs" fill="none">
      <path d="M 118 258 C 160 156 270 84 405 64" stroke="${PALETTE.ink}" stroke-width="14"/>
      <path d="M 118 258 C 160 156 270 84 405 64" stroke="url(#{{id}}-brass-rib)" stroke-width="9"/>
      <path d="M 224 282 C 254 176 334 102 444 64" stroke="${PALETTE.ink}" stroke-width="14"/>
      <path d="M 224 282 C 254 176 334 102 444 64" stroke="url(#{{id}}-brass-rib)" stroke-width="9"/>
      <path d="M 366 296 C 380 186 422 108 478 62" stroke="${PALETTE.ink}" stroke-width="14"/>
      <path d="M 366 296 C 380 186 422 108 478 62" stroke="url(#{{id}}-brass-rib)" stroke-width="9"/>
      <path d="M 634 296 C 620 186 578 108 522 62" stroke="${PALETTE.ink}" stroke-width="14"/>
      <path d="M 634 296 C 620 186 578 108 522 62" stroke="url(#{{id}}-brass-rib)" stroke-width="9"/>
      <path d="M 776 282 C 746 176 666 102 556 64" stroke="${PALETTE.ink}" stroke-width="14"/>
      <path d="M 776 282 C 746 176 666 102 556 64" stroke="url(#{{id}}-brass-rib)" stroke-width="9"/>
      <path d="M 882 258 C 840 156 730 84 595 64" stroke="${PALETTE.ink}" stroke-width="14"/>
      <path d="M 882 258 C 840 156 730 84 595 64" stroke="url(#{{id}}-brass-rib)" stroke-width="9"/>
    </g>

    <!-- Curved twilight-plum panelled drum wall with TWO CUTOUT arched window openings -->
    <g id="{{id}}-drum-wall">
      <!-- Wall body with evenodd path carving out left & right arched windows so night sky/aurora peeks through! -->
      <path fill-rule="evenodd"
            d="M 64 234 Q 500 326 936 234 L 936 620 L 64 620 Z
               M 262 468 L 262 354 C 262 316 280 300 298 300 C 316 300 334 316 334 354 L 334 468 Z
               M 618 468 L 618 356 C 618 318 636 302 654 302 C 672 302 690 318 690 356 L 690 468 Z"
            fill="url(#{{id}}-plum-wall)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Vertical wainscoting panels & dado rail on curved plum drum wall -->
      <g stroke="#291F3D" stroke-width="1.6" opacity="0.58">
        <line x1="126" y1="256" x2="126" y2="618"/>
        <line x1="196" y1="274" x2="196" y2="618"/>
        <line x1="366" y1="296" x2="366" y2="618"/>
        <line x1="432" y1="302" x2="432" y2="618"/>
        <line x1="500" y1="304" x2="500" y2="618"/>
        <line x1="568" y1="302" x2="568" y2="618"/>
        <line x1="726" y1="286" x2="726" y2="618"/>
        <line x1="786" y1="272" x2="786" y2="618"/>
      </g>
      <path d="M 64 494 Q 500 512 936 494" fill="none" stroke="#8573A4" stroke-width="4" opacity="0.65"/>
      <path d="M 64 498 Q 500 516 936 498" fill="none" stroke="#281E3C" stroke-width="2" opacity="0.7"/>
      <!-- Curved moulded drum cornice ring where dome meets wall -->
      <path d="M 64 218 Q 500 310 936 218 L 936 248 Q 500 340 64 248 Z"
            fill="url(#{{id}}-cornice)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <path d="M 68 228 Q 500 320 932 228" fill="none" stroke="#C0AED8" stroke-width="2.2" opacity="0.65"/>

      <!-- Arched mullioned frames around the two open night-sky windows -->
      <g id="{{id}}-drum-windows">
        <!-- Left window mullions & sill -->
        <path d="M 262 468 L 262 354 C 262 316 280 300 298 300 C 316 300 334 316 334 354 L 334 468 Z"
              fill="none" stroke="${PALETTE.oakLight}" stroke-width="6"/>
        <path d="M 262 468 L 262 354 C 262 316 280 300 298 300 C 316 300 334 316 334 354 L 334 468 Z"
              fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
        <line x1="298" y1="302" x2="298" y2="468" stroke="${PALETTE.oakMid}" stroke-width="3.2"/>
        <line x1="262" y1="364" x2="334" y2="364" stroke="${PALETTE.oakMid}" stroke-width="3"/>
        <line x1="262" y1="416" x2="334" y2="416" stroke="${PALETTE.oakMid}" stroke-width="3"/>
        <rect x="252" y="464" width="92" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

        <!-- Right window mullions & sill -->
        <path d="M 618 468 L 618 356 C 618 318 636 302 654 302 C 672 302 690 318 690 356 L 690 468 Z"
              fill="none" stroke="${PALETTE.oakLight}" stroke-width="6"/>
        <path d="M 618 468 L 618 356 C 618 318 636 302 654 302 C 672 302 690 318 690 356 L 690 468 Z"
              fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
        <line x1="654" y1="304" x2="654" y2="468" stroke="${PALETTE.oakMid}" stroke-width="3.2"/>
        <line x1="618" y1="366" x2="690" y2="366" stroke="${PALETTE.oakMid}" stroke-width="3"/>
        <line x1="618" y1="418" x2="690" y2="418" stroke="${PALETTE.oakMid}" stroke-width="3"/>
        <rect x="608" y="464" width="92" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      </g>
    </g>

    <!-- Built-in curved right-hand honey-oak astronomical bookcase -->
    <g id="{{id}}-right-bookcase">
      <polygon points="834,264 936,226 936,684 834,644" fill="#5D3518" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Shelf dividers & packed astronomical tomes -->
      <g>
        ${decorativeBookRow(842, 370, 88, 76, 3)}
        ${decorativeBookRow(842, 466, 88, 76, 11)}
        ${decorativeBookRow(842, 562, 88, 76, 19)}
        ${decorativeBookRow(842, 646, 88, 68, 27)}
      </g>
      <!-- Honey-oak front bookcase frame & shelves -->
      <polygon points="830,260 846,254 846,648 830,642" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <polygon points="834,368 936,348 936,360 834,378" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <polygon points="834,464 936,454 936,466 834,474" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <polygon points="834,560 936,560 936,572 834,570" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <polygon points="830,256 936,218 936,232 830,268" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>

    <!-- Left Astronomer's oak desk (flat top at y=508 — supports BOTH Celestial Globe & Brass Orrery!) -->
    <g id="{{id}}-astronomer-desk">
      ${castShadowEllipse(214, 668, 140, 12, 0.28)}
      <!-- Left drawer pedestal & right support leg -->
      <rect x="86" y="518" width="114" height="146" rx="3" fill="url(#{{id}}-desk-wood)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="100" y="532" width="86" height="50" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="143" cy="557" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <rect x="100" y="592" width="86" height="54" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="143" cy="619" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <!-- Right knee apron & leg -->
      <rect x="200" y="518" width="134" height="44" fill="url(#{{id}}-desk-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="214" y="528" width="98" height="24" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="263" cy="540" r="4" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <rect x="318" y="518" width="18" height="146" rx="2" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Overhanging desktop flush at y=506 -->
      <rect x="76" y="504" width="272" height="18" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <line x1="84" y1="510" x2="340" y2="510" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.75"/>
      <!-- Stacked leather star atlases on far-left corner of desk -->
      <rect x="92" y="490" width="84" height="14" rx="2" fill="#466996" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <rect x="98" y="476" width="76" height="14" rx="2" fill="#A63B38" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <rect x="104" y="464" width="68" height="12" rx="2" fill="#C99438" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>

    <!-- Right oak pedestal stand (flat top at y=514 — supports BOTH Gold Lantern & Moon Crystal!) -->
    <g id="{{id}}-light-pedestal">
      ${castShadowEllipse(764, 666, 60, 10, 0.28)}
      <rect x="722" y="526" width="84" height="134" rx="3" fill="url(#{{id}}-desk-wood)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="734" y="540" width="60" height="106" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <rect x="710" y="512" width="108" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <line x1="718" y1="518" x2="810" y2="518" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.72"/>
    </g>
  </g>`,
};

const observatoryShellOverlay: SvgAssetDef = {
  id: 'observatory-shell-overlay',
  name: 'Observatory oak arch frame',
  ariaLabel: 'Carved honey-oak observatory arch frame with botanical crest and bottom brass star corner medallions',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}
  <!-- Bottom-left and bottom-right brass star corner medallions matching 14-Observatory.png -->
  ${brassStarMarkup(44, 756, 15, '{{id}}', true)}
  ${brassStarMarkup(956, 756, 15, '{{id}}', true)}`,
};

// --- Supporting assets for Observatory ---

const observatorySkyStars: SvgAssetDef = {
  id: 'observatory-sky-stars',
  name: 'Starlit midnight dome',
  ariaLabel: 'Deep velvety midnight-blue night sky sparkling with golden constellations and glowing stars through the open observatory dome',
  viewBox: '0 0 872 570',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-night" cx="50%" cy="22%" r="72%">
      <stop offset="0%" stop-color="#37438D"/>
      <stop offset="52%" stop-color="#222862"/>
      <stop offset="100%" stop-color="#13163D"/>
    </radialGradient>
    <radialGradient id="{{id}}-milky" cx="52%" cy="28%" r="48%">
      <stop offset="0%" stop-color="#7688DF" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#7688DF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-star-sky">
    <rect x="0" y="0" width="872" height="570" fill="url(#{{id}}-night)"/>
    <ellipse cx="445" cy="145" rx="340" ry="125" fill="url(#{{id}}-milky)"/>
    <!-- Radiant golden 4-point storybook stars across the open dome -->
    ${sparkleMarkup(184, 156, 11)}
    ${sparkleMarkup(292, 134, 15)}
    ${sparkleMarkup(374, 96, 18)}
    ${sparkleMarkup(452, 168, 17)}
    ${sparkleMarkup(536, 108, 14)}
    ${sparkleMarkup(618, 146, 16)}
    ${sparkleMarkup(712, 154, 12)}
    ${sparkleMarkup(236, 360, 8)}
    ${sparkleMarkup(594, 344, 8)}
    <!-- Dense twinkling pinprick starfield -->
    <g fill="#FFF7C8">
      ${[
        [94, 132, 2.2], [134, 98, 2.6], [156, 188, 2], [224, 92, 2.8], [248, 198, 2.2],
        [324, 72, 2.4], [344, 186, 2.6], [412, 134, 2.2], [428, 72, 2.6], [486, 86, 2.4],
        [502, 194, 2], [568, 162, 2.6], [592, 78, 2.2], [656, 102, 2.8], [678, 196, 2],
        [744, 114, 2.4], [786, 168, 2.2], [218, 316, 2.2], [250, 392, 2], [578, 322, 2.2], [608, 386, 2],
      ]
        .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" opacity="0.92"/>`)
        .join('')}
    </g>
  </g>`,
};

const observatorySkyAurora: SvgAssetDef = {
  id: 'observatory-sky-aurora',
  name: 'Aurora northern lights dome',
  ariaLabel: 'Midnight arctic sky glowing with flowing curtains of emerald, cyan, and violet northern lights through the open dome',
  viewBox: '0 0 872 570',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-arctic-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#17204D"/>
      <stop offset="55%" stop-color="#273270"/>
      <stop offset="100%" stop-color="#1C2352"/>
    </linearGradient>
    <linearGradient id="{{id}}-aurora-green" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#68F7C8" stop-opacity="0.1"/>
      <stop offset="48%" stop-color="#6AF2C8" stop-opacity="0.82"/>
      <stop offset="82%" stop-color="#8EE8F6" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#B084F2" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="{{id}}-aurora-violet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6CF2CE" stop-opacity="0.72"/>
      <stop offset="52%" stop-color="#B585F5" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#E69AF5" stop-opacity="0.22"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-aurora-sky">
    <rect x="0" y="0" width="872" height="570" fill="url(#{{id}}-arctic-sky)"/>
    <!-- Sweeping luminous emerald-cyan aurora curtains across the dome -->
    <path d="M 120 240 C 165 135 268 122 332 162 C 396 198 426 68 526 42 C 594 26 658 102 746 154 C 788 178 812 220 824 252 L 732 262 C 682 184 622 140 554 146 C 482 152 442 232 356 238 C 284 242 246 190 198 258 Z"
          fill="url(#{{id}}-aurora-green)"/>
    <!-- Secondary glowing violet-magenta aurora ribbon -->
    <path d="M 278 238 C 334 152 406 106 498 118 C 568 128 604 196 682 164 C 718 148 756 120 792 156 L 764 236 C 696 244 626 226 566 196 C 498 162 426 196 364 254 Z"
          fill="url(#{{id}}-aurora-violet)" opacity="0.78"/>
    <!-- Bright luminous aurora veil highlights -->
    <path d="M 358 164 C 420 112 486 68 538 76 C 584 82 612 146 664 152" fill="none" stroke="#C8FFF0" stroke-width="7" opacity="0.58" stroke-linecap="round"/>
    <path d="M 192 210 C 232 154 282 148 326 178" fill="none" stroke="#B4FBE8" stroke-width="6" opacity="0.52" stroke-linecap="round"/>
    <!-- Twinkling arctic stars shining above & through the aurora -->
    ${sparkleMarkup(164, 114, 10)}
    ${sparkleMarkup(314, 84, 12)}
    ${sparkleMarkup(442, 92, 14)}
    ${sparkleMarkup(656, 86, 12)}
    ${sparkleMarkup(756, 118, 10)}
    <g fill="#FFFCE0">
      <circle cx="118" cy="146" r="2.2"/><circle cx="242" cy="112" r="2.4"/><circle cx="388" cy="68" r="2.4"/>
      <circle cx="576" cy="72" r="2.6"/><circle cx="712" cy="96" r="2.2"/><circle cx="232" cy="348" r="2.4"/>
      <circle cx="596" cy="348" r="2.4"/>
    </g>
    <!-- Soft aurora glow visible through left & right arched windows -->
    <ellipse cx="234" cy="356" rx="42" ry="52" fill="#70F2CC" opacity="0.22"/>
    <ellipse cx="590" cy="356" rx="42" ry="52" fill="#B68CF5" opacity="0.22"/>
  </g>`,
};

const observatoryFloorWalnut: SvgAssetDef = {
  id: 'observatory-floor-walnut',
  name: 'Observatory walnut boards',
  ariaLabel: 'Polished deep walnut timber floorboards with carved skirting',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 22, 872, 128, '{{id}}', 'walnut'),
};

const observatoryChartsCelestial: SvgAssetDef = {
  id: 'observatory-charts-celestial',
  name: 'Golden celestial chart',
  ariaLabel: 'Framed indigo circular constellation map traced with golden star charts on the left observatory wall',
  viewBox: '0 0 768 215',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-star-chart" transform="translate(18,12)">
    <!-- Subtle wall drop shadow -->
    <rect x="4" y="6" width="152" height="176" rx="4" fill="${PALETTE.inkDark}" opacity="0.34"/>
    <!-- Honey-oak chart frame -->
    <rect x="0" y="0" width="152" height="176" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Midnight indigo parchment sky wheel -->
    <rect x="11" y="11" width="130" height="154" fill="#2A3066" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="76" cy="88" r="54" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2"/>
    <circle cx="76" cy="88" r="38" fill="none" stroke="${PALETTE.brassLight}" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.8"/>
    <line x1="76" y1="26" x2="76" y2="150" stroke="${PALETTE.brassLight}" stroke-width="1" opacity="0.65"/>
    <line x1="18" y1="88" x2="134" y2="88" stroke="${PALETTE.brassLight}" stroke-width="1" opacity="0.65"/>
    <!-- Constellation diagram lines -->
    <polyline points="42,66 64,54 88,68 106,56" fill="none" stroke="${PALETTE.brassBright}" stroke-width="1.3"/>
    <polyline points="48,112 72,102 96,118 112,98" fill="none" stroke="${PALETTE.brassBright}" stroke-width="1.3"/>
    <g fill="${PALETTE.brassBright}">
      <circle cx="42" cy="66" r="2.6"/><circle cx="64" cy="54" r="3"/><circle cx="88" cy="68" r="2.6"/>
      <circle cx="106" cy="56" r="3"/><circle cx="48" cy="112" r="2.6"/><circle cx="72" cy="102" r="3"/>
      <circle cx="96" cy="118" r="2.6"/><circle cx="112" cy="98" r="2.6"/>
    </g>
    ${sparkleMarkup(26, 28, 6)}${sparkleMarkup(126, 28, 6)}
    ${sparkleMarkup(26, 148, 6)}${sparkleMarkup(126, 148, 6)}
  </g>`,
};

const observatoryChartsAurora: SvgAssetDef = {
  id: 'observatory-charts-aurora',
  name: 'Arctic aurora and moon charts',
  ariaLabel: 'Framed northern lights mountain print on the left wall and a framed lunar phases chart on the right wall',
  viewBox: '0 0 768 215',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-mini-aurora" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6AF5CA"/>
      <stop offset="55%" stop-color="#9B82F2"/>
      <stop offset="100%" stop-color="#29316B"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-arctic-charts">
    <!-- Left framed Aurora Borealis over snowy peaks -->
    <g transform="translate(18,8)">
      <rect x="4" y="6" width="162" height="162" rx="4" fill="${PALETTE.inkDark}" opacity="0.34"/>
      <rect x="0" y="0" width="162" height="162" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="11" y="11" width="140" height="140" fill="#232A60" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- Glowing aurora swirls inside frame -->
      <path d="M 14 96 C 36 44 76 34 114 68 C 132 82 142 52 150 42 L 150 112 L 14 112 Z" fill="url(#{{id}}-mini-aurora)" opacity="0.86"/>
      <!-- Snowy alpine ridge -->
      <polygon points="12,150 56,112 88,132 122,106 150,148" fill="#E8EEFA" stroke="#7A8BB2" stroke-width="1.4"/>
      <polygon points="12,150 44,126 70,150" fill="#A6B7DC"/>
      <polygon points="94,150 122,118 150,150" fill="#A6B7DC"/>
      ${sparkleMarkup(40, 32, 5.5)}${sparkleMarkup(126, 30, 5)}
    </g>

    <!-- Right framed Lunar Phases celestial print matching Look B -->
    <g transform="translate(632,20)">
      <rect x="4" y="6" width="122" height="168" rx="4" fill="${PALETTE.inkDark}" opacity="0.34"/>
      <rect x="0" y="0" width="122" height="168" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="10" y="10" width="102" height="148" fill="#2D356C" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- Crescent moon & full moon phases -->
      <path d="M 62 34 A 15 15 0 1 0 62 64 A 11 11 0 1 1 62 34 Z" fill="#FFF4BF"/>
      <circle cx="61" cy="90" r="15" fill="#F8EED2" stroke="#C9B78D" stroke-width="1.2"/>
      <circle cx="56" cy="86" r="4" fill="#D9CCA8" opacity="0.6"/>
      <circle cx="66" cy="94" r="3" fill="#D9CCA8" opacity="0.6"/>
      <!-- Snowy mountain silhouette at base -->
      <polygon points="10,158 46,124 72,142 96,128 112,158" fill="#D8E2F4"/>
      ${sparkleMarkup(32, 48, 5)}${sparkleMarkup(92, 62, 5)}${sparkleMarkup(30, 104, 4.5)}
    </g>
  </g>`,
};

const observatoryRugStargazer: SvgAssetDef = {
  id: 'observatory-rug-stargazer',
  name: 'Indigo compass rug',
  ariaLabel: 'Oval midnight-indigo wool observatory rug woven with a golden compass star and constellations',
  viewBox: '0 0 584 112',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-indigo-rug" cx="50%" cy="48%" r="54%">
      <stop offset="0%" stop-color="#4A5298"/>
      <stop offset="68%" stop-color="#323874"/>
      <stop offset="100%" stop-color="#222556"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-stargazer-rug">
    <ellipse cx="292" cy="60" rx="284" ry="44" fill="${PALETTE.inkDark}" opacity="0.28"/>
    <!-- Golden outer border -->
    <ellipse cx="292" cy="56" rx="280" ry="42" fill="#E8BE64" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <ellipse cx="292" cy="56" rx="264" ry="36" fill="url(#{{id}}-indigo-rug)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="292" cy="56" rx="224" ry="27" fill="none" stroke="${PALETTE.brassLight}" stroke-width="1.8" stroke-dasharray="9 6" opacity="0.82"/>
    <!-- Central golden 8-point compass star -->
    <g transform="translate(292,56) scale(1,0.34)" fill="${PALETTE.brassLight}" stroke="#9E6E1E" stroke-width="1.4">
      <polygon points="0,-68 12,-14 68,0 12,14 0,68 -12,14 -68,0 -12,-14"/>
      <polygon points="0,-42 18,-18 42,0 18,18 0,42 -18,18 -42,0 -18,-18" opacity="0.72"/>
    </g>
    <!-- Little woven golden stars around border -->
    <g fill="${PALETTE.brassLight}">
      <circle cx="112" cy="56" r="4.5"/><circle cx="472" cy="56" r="4.5"/>
      <circle cx="176" cy="36" r="3.5"/><circle cx="408" cy="36" r="3.5"/>
      <circle cx="176" cy="76" r="3.5"/><circle cx="408" cy="76" r="3.5"/>
    </g>
  </g>`,
};

const observatoryRugMoon: SvgAssetDef = {
  id: 'observatory-rug-moon',
  name: 'Cyan moon rug',
  ariaLabel: 'Oval teal-cyan arctic observatory rug featuring a glowing golden crescent moon, stars, and cream vine border',
  viewBox: '0 0 584 112',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-cyan-rug" cx="50%" cy="48%" r="54%">
      <stop offset="0%" stop-color="#5CA6B8"/>
      <stop offset="70%" stop-color="#3E8296"/>
      <stop offset="100%" stop-color="#295E70"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-moon-rug">
    <ellipse cx="292" cy="60" rx="284" ry="44" fill="${PALETTE.inkDark}" opacity="0.28"/>
    <ellipse cx="292" cy="56" rx="280" ry="42" fill="#E8DEC2" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <ellipse cx="292" cy="56" rx="264" ry="36" fill="url(#{{id}}-cyan-rug)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="292" cy="56" rx="236" ry="29" fill="none" stroke="#DCEEC8" stroke-width="2" stroke-dasharray="12 6" opacity="0.78"/>
    <!-- Central golden crescent moon -->
    <g transform="translate(292,56) scale(1.25,0.44)">
      <path d="M 18 -38 A 42 42 0 1 0 18 38 A 32 32 0 1 1 18 -38 Z" fill="#FCE07A" stroke="#A6741E" stroke-width="2"/>
    </g>
    <!-- Golden stars flanking the moon -->
    ${sparkleMarkup(168, 56, 10, '#FCE484', '#A6741E')}
    ${sparkleMarkup(416, 56, 10, '#FCE484', '#A6741E')}
    ${sparkleMarkup(218, 38, 7, '#FFF7CC', '#A6741E')}
    ${sparkleMarkup(366, 74, 7, '#FFF7CC', '#A6741E')}
  </g>`,
};

// --- 6 Canonical Pair Cutouts (matching contracts/art.json & 14-Observatory.png) ---

function telescopeBody(variant: 'brass' | 'verdigris', p = '{{id}}'): string {
  const isBrass = variant === 'brass';
  const tubeTop = isBrass ? '#FFF2A6' : '#85C0BA';
  const tubeMid = isBrass ? '#E2AB3B' : '#4E8D89';
  const tubeDeep = isBrass ? '#966316' : '#2C5C5B';
  const metalTop = isBrass ? '#FFF3B0' : '#ECEFF4';
  const metalMid = isBrass ? '#DEA836' : '#B7C0CC';
  const metalDeep = isBrass ? '#8F5E15' : '#6C7686';
  const legTop = isBrass ? '#D99652' : '#DCE2EA';
  const legDeep = isBrass ? '#854B20' : '#7C8696';

  const starEmblem = !isBrass
    ? `
    <!-- Enchanted golden 8-point North Star emblem inlaid on verdigris tube -->
    <g transform="translate(274,108) rotate(-29)" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1">
      <polygon points="0,-24 4.5,-5 22,0 4.5,5 0,24 -4.5,5 -22,0 -4.5,-5"/>
      <polygon points="0,-13 8,-8 13,0 8,8 0,13 -8,8 -13,0 -8,-8" opacity="0.85"/>
    </g>`
    : '';

  const miniStar = (cx: number, cy: number, r: number): string => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * (Math.PI / 180);
      const rad = i % 2 === 0 ? r : r * 0.44;
      pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${metalTop}" stroke="${PALETTE.ink}" stroke-width="1" stroke-linejoin="round"/>`;
  };

  return `
  <defs>
    <linearGradient id="${p}-tube" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${tubeTop}"/>
      <stop offset="44%" stop-color="${tubeMid}"/>
      <stop offset="100%" stop-color="${tubeDeep}"/>
    </linearGradient>
    <linearGradient id="${p}-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${metalTop}"/>
      <stop offset="52%" stop-color="${metalMid}"/>
      <stop offset="100%" stop-color="${metalDeep}"/>
    </linearGradient>
    <linearGradient id="${p}-leg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${legDeep}"/>
      <stop offset="46%" stop-color="${legTop}"/>
      <stop offset="100%" stop-color="${legDeep}"/>
    </linearGradient>
  </defs>
  <g id="${p}-telescope">
    ${castShadowEllipse(212, 440, 146, 15, 0.28)}

    <!-- Sturdy 3-legged tripod base with hinged riveted brackets, Y-spreader, turned rings & tapered brass ferrules -->
    <g id="${p}-tripod">
      <!-- Rear center tripod leg with turned ring & tapered brass ferrule -->
      <polygon points="200,236 220,236 216,422 204,422" fill="${legDeep}" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="200" y="346" width="20" height="10" rx="3" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <path d="M 203 410 L 217 410 L 214 426 C 212 430 208 430 206 426 Z" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

      <!-- Left splayed front leg with brass spreader collar, turned bead ring & tapered brass ferrule -->
      <polygon points="184,234 206,240 116,436 100,430" fill="url(#${p}-leg)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="194" y1="242" x2="112" y2="424" stroke="#FFF4D0" stroke-width="1.6" opacity="0.28"/>
      <!-- Turned wooden bead collar below spreader -->
      <ellipse cx="136" cy="368" rx="13" ry="5.5" transform="rotate(24 136 368)" fill="url(#${p}-leg)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Brass spreader grip collar -->
      <rect x="131" y="342" width="24" height="12" rx="3" transform="rotate(24 143 348)" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Tapered brass foot ferrule -->
      <path d="M 103 416 L 122 423 L 112 440 C 108 444 102 442 101 436 Z" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>

      <!-- Right splayed front leg with brass spreader collar, turned bead ring & tapered brass ferrule -->
      <polygon points="214,240 236,234 320,430 304,436" fill="url(#${p}-leg)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="226" y1="242" x2="308" y2="424" stroke="#FFF4D0" stroke-width="1.6" opacity="0.28"/>
      <ellipse cx="284" cy="368" rx="13" ry="5.5" transform="rotate(-24 284 368)" fill="url(#${p}-leg)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="265" y="342" width="24" height="12" rx="3" transform="rotate(-24 277 348)" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <path d="M 298 423 L 317 416 L 319 436 C 318 442 312 444 308 440 Z" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>

      <!-- Three-way angled Y-shaped brass tripod spreader brace with central hub -->
      <path d="M 146 348 L 210 334 L 274 348" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 146 348 L 210 334 L 274 348" fill="none" stroke="url(#${p}-metal)" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="210" cy="336" rx="13" ry="7" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

      <!-- Hinged riveted brass tripod leg brackets at crown -->
      <path d="M 176 232 L 198 238 L 190 264 L 168 258 Z" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="185" cy="245" r="2.2" fill="${PALETTE.ink}"/><circle cx="180" cy="256" r="2.2" fill="${PALETTE.ink}"/>
      <path d="M 222 238 L 244 232 L 252 258 L 230 264 Z" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="235" cy="245" r="2.2" fill="${PALETTE.ink}"/><circle cx="240" cy="256" r="2.2" fill="${PALETTE.ink}"/>

      <!-- Turned tripod head collar, azimuth locking thumbscrew & alt-azimuth cradle yoke -->
      <rect x="172" y="218" width="76" height="20" rx="5" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="188" y="192" width="44" height="28" rx="4" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <!-- Azimuth locking thumbscrew knob -->
      <line x1="232" y1="205" x2="246" y2="205" stroke="${PALETTE.ink}" stroke-width="4"/>
      <rect x="244" y="196" width="8" height="18" rx="3" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- U-shaped alt-azimuth cradle yoke -->
      <path d="M 176 146 C 172 184 188 202 210 202 C 232 202 248 184 244 146"
            fill="none" stroke="${PALETTE.ink}" stroke-width="15" stroke-linecap="round"/>
      <path d="M 176 146 C 172 184 188 202 210 202 C 232 202 248 184 244 146"
            fill="none" stroke="url(#${p}-metal)" stroke-width="9.5" stroke-linecap="round"/>
    </g>

    <!-- Angled refracting optical telescope barrel tilted upward-right toward the open dome -->
    <g id="${p}-optical-tube" transform="rotate(-29 212 146)">
      <!-- Brass mounting saddle bar under twin tube collars -->
      <rect x="148" y="182" width="96" height="13" rx="3" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2"/>

      <!-- Detailed parallel brass finder scope on scrolled twin ring brackets -->
      <rect x="116" y="88" width="11" height="28" rx="2" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="192" y="88" width="11" height="28" rx="2" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="86" y="77" width="144" height="17" rx="4" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Finder scope stepped eyepiece & flared objective bell -->
      <rect x="74" y="79" width="14" height="13" rx="2" fill="url(#${p}-tube)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="112" y="74" width="14" height="23" rx="3" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="188" y="74" width="14" height="23" rx="3" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="224" y="72" width="16" height="27" rx="3" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2"/>

      <!-- Stepped brass focuser drawtube, right-angle diagonal eyepiece & knurled focuser wheel -->
      <rect x="12" y="133" width="24" height="26" rx="4" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Right-angle optical finder eyepiece barrel sticking up -->
      <rect x="24" y="108" width="18" height="28" rx="3" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="20" y="102" width="26" height="9" rx="2" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="36" y="124" width="48" height="44" rx="4" fill="url(#${p}-tube)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <!-- Twin knurled brass focuser adjustment wheels below focuser tube -->
      <circle cx="88" cy="182" r="14" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="88" cy="182" r="7" fill="${metalDeep}" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <circle cx="110" cy="182" r="9" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

      <!-- Stepped middle brass/verdigris barrel -->
      <rect x="84" y="114" width="122" height="64" rx="5" fill="url(#${p}-tube)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Wide main front optical barrel & flared dew shield -->
      <rect x="206" y="106" width="154" height="80" rx="6" fill="url(#${p}-tube)" stroke="${PALETTE.ink}" stroke-width="2.6"/>

      <!-- Twin star-stamped brass barrel collar bands (inspired by Nano Banana study) -->
      <rect x="148" y="109" width="20" height="74" rx="4" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      ${miniStar(158, 146, 6.2)}
      <rect x="218" y="101" width="22" height="90" rx="4" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      ${miniStar(229, 146, 6.8)}
      <!-- Flared brass objective dew shield ring -->
      <rect x="346" y="100" width="24" height="92" rx="4" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Front objective glass lens rim -->
      <ellipse cx="370" cy="146" rx="11" ry="42" fill="#2A3E68" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="368" cy="136" rx="4" ry="18" fill="#A4D8F8" opacity="0.58"/>
      <!-- Specular upper sheen along barrel -->
      <line x1="92" y1="125" x2="340" y2="119" stroke="#FFFFFF" stroke-width="4" opacity="0.36" stroke-linecap="round"/>
      <!-- Star-stamped elevation pivot medallion -->
      <circle cx="196" cy="186" r="12" fill="url(#${p}-metal)" stroke="${PALETTE.ink}" stroke-width="2"/>
      ${miniStar(196, 186, 6)}
    </g>
    ${starEmblem}
  </g>`;
}

const observatoryScopeA: SvgAssetDef = {
  id: 'observatory-scope-a',
  name: 'Brass telescope',
  ariaLabel: 'Classic gleaming golden brass refracting telescope with finder scope mounted on a wooden tripod',
  viewBox: '0 0 420 460',
  anchor: { x: 210, y: 440 },
  group: 'room-pair',
  body: telescopeBody('brass', '{{id}}'),
};

const observatoryScopeB: SvgAssetDef = {
  id: 'observatory-scope-b',
  name: 'Verdigris telescope',
  ariaLabel: 'Patinated verdigris-teal refracting telescope inlaid with a golden North Star emblem on a silver tripod',
  viewBox: '0 0 420 460',
  anchor: { x: 210, y: 440 },
  group: 'room-pair',
  body: telescopeBody('verdigris', '{{id}}'),
};

const observatoryDeskA: SvgAssetDef = {
  id: 'observatory-desk-a',
  name: 'Celestial globe',
  ariaLabel: 'Midnight-blue desktop star globe traced with golden constellations mounted in a brass meridian cradle',
  viewBox: '0 0 210 230',
  anchor: { x: 105, y: 214 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-globe-sky" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#5D68B4"/>
      <stop offset="52%" stop-color="#353B7D"/>
      <stop offset="100%" stop-color="#1E214F"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-celestial-globe">
    ${castShadowEllipse(105, 214, 58, 10, 0.25)}

    <!-- Turned gleaming brass pedestal stand -->
    <ellipse cx="105" cy="210" rx="48" ry="12" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 68 206 C 78 190 92 184 96 174 L 114 174 C 118 184 132 190 142 206 C 124 214 86 214 68 206 Z"
          fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="97" y="156" width="16" height="22" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Deep midnight celestial sphere -->
    <circle cx="105" cy="94" r="64" fill="url(#{{id}}-globe-sky)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Delicate golden latitude/longitude arcs & constellations -->
    <g fill="none" stroke="${PALETTE.brassLight}" stroke-width="1.2" opacity="0.72">
      <ellipse cx="105" cy="94" rx="34" ry="63"/>
      <ellipse cx="105" cy="94" rx="63" ry="22"/>
      <path d="M 52 72 Q 105 94 158 114" stroke-width="1.6" stroke-dasharray="5 3"/>
      <polyline points="68,66 86,58 108,72 126,60"/>
      <polyline points="72,118 94,108 118,124 134,108"/>
    </g>
    ${sparkleMarkup(92, 74, 8)}
    ${sparkleMarkup(122, 112, 7)}
    <g fill="${PALETTE.brassBright}">
      <circle cx="68" cy="66" r="2.2"/><circle cx="86" cy="58" r="2.4"/><circle cx="108" cy="72" r="2.2"/>
      <circle cx="126" cy="60" r="2.4"/><circle cx="72" cy="118" r="2.2"/><circle cx="134" cy="108" r="2.2"/>
    </g>
    <!-- Soft specular globe reflection -->
    <ellipse cx="82" cy="66" rx="16" ry="11" transform="rotate(-32 82 66)" fill="#FFFFFF" opacity="0.24"/>

    <!-- Outer brass meridian ring & equatorial band -->
    <circle cx="105" cy="94" r="71" fill="none" stroke="${PALETTE.ink}" stroke-width="10"/>
    <circle cx="105" cy="94" r="71" fill="none" stroke="${PALETTE.brassLight}" stroke-width="5.6"/>
    <rect x="28" y="88" width="154" height="12" rx="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Top brass finial pin -->
    <circle cx="105" cy="18" r="6" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
};

const observatoryDeskB: SvgAssetDef = {
  id: 'observatory-desk-b',
  name: 'Brass orrery',
  ariaLabel: 'Intricate miniature clockwork brass solar system orrery with glowing golden sun and orbiting coloured planets',
  viewBox: '0 0 210 230',
  anchor: { x: 105, y: 214 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-sun-orb" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFFDF0"/>
      <stop offset="45%" stop-color="#FFE068"/>
      <stop offset="100%" stop-color="#DC8D1C"/>
    </radialGradient>
    <radialGradient id="{{id}}-sun-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF4A6" stop-opacity="0.58"/>
      <stop offset="52%" stop-color="#FFF4A6" stop-opacity="0.2"/>
      <stop offset="80%" stop-color="#FFF4A6" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFF4A6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-brass-orrery">
    ${castShadowEllipse(105, 214, 68, 11, 0.26)}

    <!-- Stepped star-embossed brass clockwork base -->
    <path d="M 46 206 L 164 206 L 154 186 L 56 186 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="105" cy="206" rx="60" ry="12" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 68 186 C 74 166 136 166 142 186 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Tiny engraved stars around base band -->
    <g fill="${PALETTE.brassBright}" stroke="${PALETTE.ink}" stroke-width="0.7">
      <circle cx="72" cy="197" r="2.8"/><circle cx="94" cy="201" r="2.8"/><circle cx="116" cy="201" r="2.8"/><circle cx="138" cy="197" r="2.8"/>
    </g>

    <!-- Central turned brass gear shaft & elliptical orbital tracks -->
    <rect x="97" y="102" width="16" height="72" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="105" cy="144" rx="76" ry="20" fill="none" stroke="${PALETTE.ink}" stroke-width="6.5"/>
    <ellipse cx="105" cy="144" rx="76" ry="20" fill="none" stroke="${PALETTE.brassLight}" stroke-width="3.2"/>
    <ellipse cx="105" cy="132" rx="50" ry="13" fill="none" stroke="${PALETTE.ink}" stroke-width="5.5"/>
    <ellipse cx="105" cy="132" rx="50" ry="13" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.6"/>

    <!-- Planet support stems -->
    <g stroke="${PALETTE.ink}" stroke-width="4.2" stroke-linecap="round">
      <line x1="29" y1="144" x2="29" y2="96"/>
      <line x1="58" y1="126" x2="58" y2="82"/>
      <line x1="142" y1="126" x2="142" y2="78"/>
      <line x1="162" y1="138" x2="162" y2="90"/>
      <line x1="181" y1="144" x2="181" y2="108"/>
      <line x1="130" y1="154" x2="130" y2="118"/>
    </g>
    <g stroke="${PALETTE.brassLight}" stroke-width="2" stroke-linecap="round">
      <line x1="29" y1="144" x2="29" y2="96"/>
      <line x1="58" y1="126" x2="58" y2="82"/>
      <line x1="142" y1="126" x2="142" y2="78"/>
      <line x1="162" y1="138" x2="162" y2="90"/>
      <line x1="181" y1="144" x2="181" y2="108"/>
      <line x1="130" y1="154" x2="130" y2="118"/>
    </g>

    <!-- Glowing golden central Sun orb -->
    <circle cx="105" cy="78" r="42" fill="url(#{{id}}-sun-aura)"/>
    <circle cx="105" cy="78" r="24" fill="url(#{{id}}-sun-orb)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="98" cy="70" r="6" fill="#FFFFFF" opacity="0.72"/>

    <!-- Orbiting colourful miniature planets -->
    <!-- Blue Earth on far left -->
    <circle cx="29" cy="96" r="14" fill="#5D84BC" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 22 92 Q 30 88 35 96 Q 28 104 22 98 Z" fill="#8BB264" opacity="0.75"/>
    <!-- Rust-orange Mars -->
    <circle cx="58" cy="82" r="9.5" fill="#E27B42" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Pale cream Moon/Venus -->
    <circle cx="142" cy="78" r="7.5" fill="#EDE4C8" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Ringed golden Saturn -->
    <g transform="translate(162,90) rotate(-18)">
      <ellipse cx="0" cy="0" rx="22" ry="6.5" fill="none" stroke="${PALETTE.ink}" stroke-width="5"/>
      <ellipse cx="0" cy="0" rx="22" ry="6.5" fill="none" stroke="#F8D87A" stroke-width="2.6"/>
      <circle cx="0" cy="0" r="11" fill="#E6AD48" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <path d="M -21 2 A 22 6.5 0 0 0 21 2" fill="none" stroke="#F8D87A" stroke-width="2.4"/>
    </g>
    <!-- Foreground terracotta planet -->
    <circle cx="130" cy="118" r="9" fill="#D46644" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Deep indigo Neptune on far right -->
    <circle cx="181" cy="108" r="9.5" fill="#5B6AA8" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
};

const observatoryLightA: SvgAssetDef = {
  id: 'observatory-light-a',
  name: 'Gold lantern',
  ariaLabel: 'Spherical antique brass observatory lantern glowing with warm honey-amber glass panels',
  viewBox: '0 0 180 220',
  anchor: { x: 90, y: 204 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-glow" cx="50%" cy="48%" r="54%">
      <stop offset="0%" stop-color="#FFFDF0"/>
      <stop offset="42%" stop-color="#FFE47A"/>
      <stop offset="80%" stop-color="#E5AD38"/>
      <stop offset="100%" stop-color="#A6701A"/>
    </radialGradient>
    <radialGradient id="{{id}}-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFEE96" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="#FFEE96" stop-opacity="0.16"/>
      <stop offset="78%" stop-color="#FFEE96" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFEE96" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-gold-lantern">
    ${castShadowEllipse(90, 204, 48, 9, 0.25)}
    <circle cx="90" cy="116" r="76" fill="url(#{{id}}-aura)"/>
    <!-- Top brass ring -->
    <circle cx="90" cy="30" r="15" fill="none" stroke="${PALETTE.ink}" stroke-width="7"/>
    <circle cx="90" cy="30" r="15" fill="none" stroke="${PALETTE.brassLight}" stroke-width="3.6"/>
    <!-- Flared turned brass foot -->
    <path d="M 68 168 L 112 168 C 118 182 128 190 132 198 C 114 206 66 206 48 198 C 52 190 62 182 68 168 Z"
          fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Spherical glowing glass globe -->
    <circle cx="90" cy="116" r="52" fill="url(#{{id}}-glow)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Curved meridian brass ribs & equatorial band -->
    <ellipse cx="90" cy="116" rx="26" ry="52" fill="none" stroke="${PALETTE.brassMid}" stroke-width="4.5"/>
    <ellipse cx="90" cy="116" rx="26" ry="52" fill="none" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <line x1="39" y1="116" x2="141" y2="116" stroke="${PALETTE.brassMid}" stroke-width="4.2"/>
    <line x1="39" y1="116" x2="141" y2="116" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <!-- Domed brass crown cap -->
    <path d="M 56 72 C 66 52 114 52 124 72 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <ellipse cx="90" cy="72" rx="35" ry="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="90" cy="52" r="8" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
};

const observatoryLightB: SvgAssetDef = {
  id: 'observatory-light-b',
  name: 'Moon crystal',
  ariaLabel: 'Glowing alabaster full moon orb cradled in lavender amethyst crystal shards atop a star-embossed brass base',
  viewBox: '0 0 180 220',
  anchor: { x: 90, y: 204 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-moon-orb" cx="38%" cy="34%" r="66%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="52%" stop-color="#FFF6DF"/>
      <stop offset="86%" stop-color="#E6D6B8"/>
      <stop offset="100%" stop-color="#C9B49C"/>
    </radialGradient>
    <linearGradient id="{{id}}-crystal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F2E2FF"/>
      <stop offset="48%" stop-color="#C4A0E8"/>
      <stop offset="100%" stop-color="#7E59AD"/>
    </linearGradient>
    <radialGradient id="{{id}}-moon-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF9E6" stop-opacity="0.5"/>
      <stop offset="48%" stop-color="#D6B8FF" stop-opacity="0.18"/>
      <stop offset="78%" stop-color="#D6B8FF" stop-opacity="0"/>
      <stop offset="100%" stop-color="#D6B8FF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-moon-crystal">
    ${castShadowEllipse(90, 204, 58, 10, 0.25)}
    <circle cx="90" cy="108" r="82" fill="url(#{{id}}-moon-aura)"/>

    <!-- Star-embossed circular golden brass pedestal -->
    <ellipse cx="90" cy="198" rx="54" ry="12" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 42 180 L 138 180 L 144 196 C 122 206 58 206 36 196 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <g fill="${PALETTE.brassBright}" stroke="${PALETTE.ink}" stroke-width="0.7">
      <circle cx="62" cy="191" r="2.8"/><circle cx="90" cy="195" r="3"/><circle cx="118" cy="191" r="2.8"/>
    </g>

    <!-- Glowing full-moon alabaster orb with subtle painterly lunar craters -->
    <circle cx="90" cy="110" r="52" fill="url(#{{id}}-moon-orb)" stroke="${PALETTE.inkSoft}" stroke-width="2"/>
    <g fill="#D8C4A8" opacity="0.45">
      <circle cx="72" cy="96" r="13"/><circle cx="110" cy="102" r="10"/>
      <circle cx="94" cy="124" r="14"/><circle cx="78" cy="124" r="7"/>
      <circle cx="104" cy="80" r="7.5"/>
    </g>

    <!-- Faceted crown of translucent lavender amethyst crystal shards cradling the moon -->
    <g id="{{id}}-amethyst-shards" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round">
      <polygon points="44,180 18,128 34,116 62,174" fill="url(#{{id}}-crystal)"/>
      <polygon points="136,180 162,128 146,116 118,174" fill="url(#{{id}}-crystal)"/>
      <polygon points="56,182 46,116 64,126 78,180" fill="url(#{{id}}-crystal)"/>
      <polygon points="124,182 134,116 116,126 102,180" fill="url(#{{id}}-crystal)"/>
      <polygon points="74,184 90,128 106,184" fill="#DFC4FA"/>
      <!-- Facet light lines inside crystal shards -->
      <path d="M 32 122 L 50 174 M 56 122 L 66 178 M 90 132 L 90 182 M 124 122 L 114 178 M 148 122 L 130 174"
            fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.65"/>
    </g>
    ${sparkleMarkup(42, 66, 7)}${sparkleMarkup(138, 62, 6.5)}
  </g>`,
};

export const observatoryArt: RoomArtDefinition = {
  roomId: 'observatory',
  name: 'Observatory',
  storey: 5,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['The Stargazer', 'Aurora Workshop'],
  shell: observatoryShell,
  shellOverlay: observatoryShellOverlay,
  supportingAssets: [
    observatorySkyStars,
    observatorySkyAurora,
    observatoryFloorWalnut,
    observatoryChartsCelestial,
    observatoryChartsAurora,
    observatoryRugStargazer,
    observatoryRugMoon,
  ],
  pairAssets: [
    observatoryScopeA,
    observatoryScopeB,
    observatoryDeskA,
    observatoryDeskB,
    observatoryLightA,
    observatoryLightB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Dome night sky',
      slotType: 'wallpaper',
      x: 64,
      y: 50,
      width: 872,
      height: 570,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 500, y: 148 },
    },
    {
      slotId: 'floor',
      label: 'Observatory floor',
      slotType: 'floor',
      x: 64,
      y: 598,
      width: 872,
      height: 150,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 140, y: 718 },
    },
    {
      slotId: 'wall-art',
      label: 'Sky charts',
      slotType: 'wall-art',
      x: 64,
      y: 236,
      width: 768,
      height: 215,
      zIndex: 30,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 160, y: 340 },
    },
    {
      slotId: 'rug',
      label: 'Observatory rug',
      slotType: 'rug',
      x: 208,
      y: 632,
      width: 584,
      height: 112,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 500, y: 716 },
    },
    {
      slotId: 'scope',
      label: 'Telescope',
      slotType: 'feature',
      x: 292,
      y: 218,
      width: 416,
      height: 458,
      zIndex: 54,
      editable: true,
      hotspot: { x: 500, y: 392 },
    },
    {
      slotId: 'desk',
      label: 'Desk instrument',
      slotType: 'tabletop',
      x: 186,
      y: 350,
      width: 156,
      height: 170,
      zIndex: 66,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'accessory'],
      hotspot: { x: 264, y: 444 },
    },
    {
      slotId: 'light',
      label: 'Observatory light',
      slotType: 'side-light',
      x: 698,
      y: 374,
      width: 132,
      height: 152,
      zIndex: 68,
      editable: true,
      acceptsSharedTypes: ['side-light', 'lamp'],
      hotspot: { x: 764, y: 452 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'observatory-scope-a',
      slotId: 'scope',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 1,
    },
    {
      assetId: 'observatory-scope-b',
      slotId: 'scope',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Fairy Garden'],
      stripOrder: 2,
    },
    {
      assetId: 'observatory-desk-a',
      slotId: 'desk',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'observatory-desk-b',
      slotId: 'desk',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'observatory-light-a',
      slotId: 'light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'observatory-light-b',
      slotId: 'light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'observatory-sky-stars',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'observatory-sky-aurora',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'special-room-features',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
    },
    {
      assetId: 'observatory-floor-walnut',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'observatory-charts-celestial',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'observatory-charts-aurora',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
    },
    {
      assetId: 'observatory-rug-stargazer',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'observatory-rug-moon',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Under the Sea'],
      crossRoomCompatible: true,
    },
  ],
  lookA: {
    wallpaper: 'observatory-sky-stars',
    floor: 'observatory-floor-walnut',
    'wall-art': 'observatory-charts-celestial',
    rug: 'observatory-rug-stargazer',
    scope: 'observatory-scope-a',
    desk: 'observatory-desk-a',
    light: 'observatory-light-a',
  },
  lookB: {
    wallpaper: 'observatory-sky-aurora',
    floor: 'observatory-floor-walnut',
    'wall-art': 'observatory-charts-aurora',
    rug: 'observatory-rug-moon',
    scope: 'observatory-scope-b',
    desk: 'observatory-desk-b',
    light: 'observatory-light-b',
  },
  starterLayout: {
    wallpaper: 'observatory-sky-stars',
    floor: 'observatory-floor-walnut',
    'wall-art': 'observatory-charts-celestial',
    rug: 'observatory-rug-stargazer',
    scope: 'observatory-scope-a',
    desk: 'observatory-desk-a',
    light: 'observatory-light-a',
  },
};
