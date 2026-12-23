import {
  PALETTE,
  castShadowEllipse,
  carvedOakRoomOverlay,
  floorPlanksMarkup,
  oakFrameDefs,
} from '../tokens';
import type { RoomArtDefinition, SvgAssetDef } from '../types';

/**
 * Helper: renders a small twin-cherry botanical motif for Cherry Pie ceramics.
 */
function cherryPair(cx: number, cy: number, scale = 1): string {
  return `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${scale.toFixed(2)})">
    <path d="M -8 4 C -6 -8 0 -14 4 -18 C 6 -10 10 -4 10 4" fill="none" stroke="#53783A" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M 4 -17 C 14 -20 20 -14 14 -8 C 8 -8 4 -12 4 -17 Z" fill="#6F9A4A" stroke="${PALETTE.ink}" stroke-width="1"/>
    <circle cx="-8" cy="6" r="7" fill="#C93332" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <circle cx="9" cy="7" r="7" fill="#B8292A" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <circle cx="-10" cy="4" r="2.2" fill="#F8A8A0" opacity="0.85"/>
    <circle cx="7" cy="5" r="2.2" fill="#F8A8A0" opacity="0.85"/>
  </g>`;
}

const kitchenShell: SvgAssetDef = {
  id: 'kitchen-shell',
  name: 'Kitchen architecture',
  ariaLabel: 'Cosy farmhouse kitchen with an arched sunlit garden window, wooden spice shelves, hanging copper pans, and a sturdy oak island',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D7EFFA"/>
      <stop offset="58%" stop-color="#FFF5CF"/>
      <stop offset="100%" stop-color="#F6E2A2"/>
    </linearGradient>
    <radialGradient id="{{id}}-copper" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FCE0B0"/>
      <stop offset="36%" stop-color="#DF9556"/>
      <stop offset="76%" stop-color="#B16330"/>
      <stop offset="100%" stop-color="#763A18"/>
    </radialGradient>
    <linearGradient id="{{id}}-brass-rail" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF2B8"/>
      <stop offset="50%" stop-color="#DFA53B"/>
      <stop offset="100%" stop-color="#8C5B16"/>
    </linearGradient>
    <linearGradient id="{{id}}-depth" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4B3022" stop-opacity="0.18"/>
      <stop offset="16%" stop-color="#4B3022" stop-opacity="0"/>
      <stop offset="88%" stop-color="#4B3022" stop-opacity="0"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.12"/>
    </linearGradient>
    <clipPath id="{{id}}-win-clip">
      <path d="M 96 426 L 96 246 C 96 176 138 142 188 142 C 238 142 280 176 280 246 L 280 426 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-room-shade">
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-depth)"/>
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-warm-keylight)"/>
  </g>

  <g id="{{id}}-arched-window">
    <!-- Plaster surround -->
    <path d="M 80 438 L 80 244 C 80 162 128 124 188 124 C 248 124 296 162 296 244 L 296 438 Z"
          fill="#EDE0C8" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <g clip-path="url(#{{id}}-win-clip)">
      <rect x="92" y="138" width="194" height="294" fill="url(#{{id}}-win-sky)"/>
      <path d="M 92 368 Q 160 342 224 362 Q 258 370 288 354 L 288 432 L 92 432 Z" fill="#C4DA88"/>
      <!-- Sunlit leafy garden vines outside window -->
      <path d="M 92 214 C 132 192 174 214 190 250 C 156 266 116 256 92 234 Z" fill="${PALETTE.leafBright}" opacity="0.9"/>
      <path d="M 146 164 C 186 146 232 168 242 204 C 208 218 164 202 146 164 Z" fill="${PALETTE.leafMid}" opacity="0.82"/>
      <path d="M 192 252 C 228 232 264 244 286 276 C 254 298 212 288 192 252 Z" fill="${PALETTE.leafBright}" opacity="0.86"/>
      <path d="M 104 304 C 148 282 194 294 222 332 C 182 354 130 342 104 304 Z" fill="${PALETTE.leafMid}" opacity="0.72"/>
      <circle cx="152" cy="196" r="14" fill="#B5D86E" opacity="0.74"/>
      <circle cx="228" cy="296" r="16" fill="#A9CF64" opacity="0.72"/>
    </g>
    <!-- Wooden muntin grid -->
    <g stroke="${PALETTE.ink}" stroke-width="1.8">
      <rect x="152" y="146" width="7" height="280" fill="url(#{{id}}-oak-v)"/>
      <rect x="218" y="146" width="7" height="280" fill="url(#{{id}}-oak-v)"/>
      <rect x="96" y="216" width="184" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="284" width="184" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="352" width="184" height="7" fill="url(#{{id}}-oak-h)"/>
    </g>
    <!-- Arched oak casement -->
    <path d="M 88 432 L 88 246 C 88 170 132 134 188 134 C 244 134 288 170 288 246 L 288 432 L 278 432 L 278 246 C 278 180 238 146 188 146 C 138 146 98 180 98 246 L 98 432 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Window sill -->
    <rect x="76" y="428" width="224" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>

  <g id="{{id}}-spice-shelves">
    <!-- Two floating honey-oak open shelves between window & pan rack -->
    <!-- Upper shelf -->
    <path d="M 332 238 L 348 238 L 348 264 L 336 254 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 488 238 L 504 238 L 500 254 L 488 264 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="322" y="224" width="192" height="15" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <!-- Lower shelf -->
    <path d="M 332 326 L 348 326 L 348 352 L 336 342 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 488 326 L 504 326 L 500 342 L 488 352 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="322" y="312" width="192" height="15" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
  </g>

  <g id="{{id}}-copper-pan-rack">
    <!-- Brass horizontal wall bar with end finials -->
    <rect x="546" y="164" width="356" height="14" rx="5" fill="url(#{{id}}-brass-rail)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="542" cy="171" r="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="906" cy="171" r="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- 4 Hammered copper pans hanging from brass S-hooks -->
    <!-- Pan 1 (small saucepan) -->
    <rect x="572" y="160" width="9" height="106" rx="4" fill="url(#{{id}}-brass-rail)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="576.5" cy="306" r="42" fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <circle cx="576.5" cy="306" r="32" fill="none" stroke="#8C4820" stroke-width="1.8"/>
    <path d="M 556 286 A 26 26 0 0 1 594 284" fill="none" stroke="#FFF2D0" stroke-width="3" opacity="0.6" stroke-linecap="round"/>

    <!-- Pan 2 (small skillet) -->
    <rect x="646" y="160" width="9" height="72" rx="4" fill="url(#{{id}}-brass-rail)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="650.5" cy="264" r="38" fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <circle cx="650.5" cy="264" r="28" fill="none" stroke="#8C4820" stroke-width="1.8"/>
    <path d="M 632 246 A 22 22 0 0 1 666 244" fill="none" stroke="#FFF2D0" stroke-width="2.8" opacity="0.6" stroke-linecap="round"/>

    <!-- Pan 3 (large frying pan) -->
    <rect x="742" y="160" width="10" height="90" rx="4" fill="url(#{{id}}-brass-rail)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="747" cy="296" r="56" fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.5"/>
    <circle cx="747" cy="296" r="44" fill="none" stroke="#8C4820" stroke-width="2"/>
    <path d="M 716 266 A 38 38 0 0 1 774 264" fill="none" stroke="#FFF2D0" stroke-width="3.6" opacity="0.62" stroke-linecap="round"/>

    <!-- Pan 4 (medium saute pan) -->
    <rect x="854" y="160" width="10" height="80" rx="4" fill="url(#{{id}}-brass-rail)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="859" cy="284" r="49" fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.5"/>
    <circle cx="859" cy="284" r="38" fill="none" stroke="#8C4820" stroke-width="1.9"/>
    <path d="M 832 258 A 32 32 0 0 1 882 256" fill="none" stroke="#FFF2D0" stroke-width="3.2" opacity="0.62" stroke-linecap="round"/>
  </g>`,
};

const kitchenOverlay: SvgAssetDef = {
  id: 'kitchen-frame-overlay',
  name: 'Kitchen carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the kitchen',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

/* ---------- Pair 1: Farmhouse Range Cookers ---------- */

const kitchenCookerA: SvgAssetDef = {
  id: 'kitchen-cooker-a',
  name: 'Cream range',
  ariaLabel: 'Buttercream and slate-navy cast-iron farmhouse range cooker with brass handles and iron hob grates',
  viewBox: '0 0 316 224',
  anchor: { x: 158, y: 214 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-navy" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A5A76"/>
      <stop offset="45%" stop-color="#35435C"/>
      <stop offset="100%" stop-color="#222D40"/>
    </linearGradient>
    <linearGradient id="{{id}}-cream" x1="0" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="60%" stop-color="#F6E6C6"/>
      <stop offset="100%" stop-color="#DFC496"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF4B8"/>
      <stop offset="55%" stop-color="#DFAA3B"/>
      <stop offset="100%" stop-color="#9A6818"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(158, 214, 148, 9, 0.24)}
  </g>

  <g id="{{id}}-hob-top">
    <!-- Cast-iron top surround & 2 recessed burner grates -->
    <polygon points="18,10 298,10 310,36 6,36" fill="#465164" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <polygon points="28,15 148,15 150,31 20,31" fill="#2A3240" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <polygon points="168,15 288,15 296,31 166,31" fill="#2A3240" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Burner grate crossbars -->
    <g stroke="#7D889B" stroke-width="2.2" stroke-linecap="round">
      <line x1="42" y1="23" x2="136" y2="23"/>
      <line x1="89" y1="16" x2="89" y2="30"/>
      <line x1="60" y1="17" x2="118" y2="29"/>
      <line x1="118" y1="17" x2="60" y2="29"/>

      <line x1="180" y1="23" x2="274" y2="23"/>
      <line x1="227" y1="16" x2="227" y2="30"/>
      <line x1="198" y1="17" x2="256" y2="29"/>
      <line x1="256" y1="17" x2="198" y2="29"/>
    </g>
  </g>

  <g id="{{id}}-cooker-body">
    <!-- Slate-navy enamel chassis -->
    <rect x="12" y="36" width="292" height="174" rx="5" fill="url(#{{id}}-navy)" stroke="${PALETTE.ink}" stroke-width="2.5"/>
    <!-- Brass control panel strip & 4 burner knobs -->
    <rect x="20" y="42" width="276" height="24" rx="3" fill="#2A364B" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="56" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="106" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="210" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="260" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Brass horizontal towel bar under knobs -->
    <rect x="22" y="64" width="272" height="6" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.4"/>

    <!-- Double buttercream oven doors -->
    <rect x="24" y="76" width="130" height="114" rx="5" fill="url(#{{id}}-cream)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="33" y="84" width="112" height="98" rx="3" fill="none" stroke="#D1B284" stroke-width="1.6"/>
    <rect x="162" y="76" width="130" height="114" rx="5" fill="url(#{{id}}-cream)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="171" y="84" width="112" height="98" rx="3" fill="none" stroke="#D1B284" stroke-width="1.6"/>

    <!-- Brass door hinges & round knobs -->
    <rect x="22" y="92" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="22" y="164" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="270" y="92" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="270" y="164" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <circle cx="141" cy="133" r="7" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.7"/>
    <circle cx="175" cy="133" r="7" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.7"/>

    <!-- Recessed plinth feet -->
    <rect x="14" y="198" width="288" height="14" rx="2" fill="#232E42" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="38" y="204" width="240" height="10" fill="#18202F"/>
  </g>`,
};

const kitchenCookerB: SvgAssetDef = {
  id: 'kitchen-cooker-b',
  name: 'Cherry range',
  ariaLabel: 'Glossy cherry-red cast-iron farmhouse range cooker with brass hinges, brass knobs, and dark hob grates',
  viewBox: '0 0 316 224',
  anchor: { x: 158, y: 214 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-cherry" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C84644"/>
      <stop offset="48%" stop-color="#A82D2E"/>
      <stop offset="100%" stop-color="#761B1D"/>
    </linearGradient>
    <linearGradient id="{{id}}-door" x1="0" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#D4504D"/>
      <stop offset="55%" stop-color="#B13233"/>
      <stop offset="100%" stop-color="#841F22"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF4B8"/>
      <stop offset="55%" stop-color="#DFAA3B"/>
      <stop offset="100%" stop-color="#9A6818"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(158, 214, 148, 9, 0.24)}
  </g>

  <g id="{{id}}-hob-top">
    <polygon points="18,10 298,10 310,36 6,36" fill="#4C4448" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <polygon points="28,15 148,15 150,31 20,31" fill="#2A262A" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <polygon points="168,15 288,15 296,31 166,31" fill="#2A262A" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <g stroke="#857E84" stroke-width="2.2" stroke-linecap="round">
      <line x1="42" y1="23" x2="136" y2="23"/><line x1="89" y1="16" x2="89" y2="30"/>
      <line x1="60" y1="17" x2="118" y2="29"/><line x1="118" y1="17" x2="60" y2="29"/>
      <line x1="180" y1="23" x2="274" y2="23"/><line x1="227" y1="16" x2="227" y2="30"/>
      <line x1="198" y1="17" x2="256" y2="29"/><line x1="256" y1="17" x2="198" y2="29"/>
    </g>
  </g>

  <g id="{{id}}-cooker-body">
    <rect x="12" y="36" width="292" height="174" rx="5" fill="url(#{{id}}-cherry)" stroke="${PALETTE.ink}" stroke-width="2.5"/>
    <rect x="20" y="42" width="276" height="24" rx="3" fill="#7D1E21" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="56" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="106" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="210" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="260" cy="54" r="6.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="22" y="64" width="272" height="6" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.4"/>

    <!-- Double cherry-enamel oven doors -->
    <rect x="24" y="76" width="130" height="114" rx="5" fill="url(#{{id}}-door)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="33" y="84" width="112" height="98" rx="3" fill="none" stroke="#F08A84" stroke-width="1.5" opacity="0.6"/>
    <rect x="162" y="76" width="130" height="114" rx="5" fill="url(#{{id}}-door)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="171" y="84" width="112" height="98" rx="3" fill="none" stroke="#F08A84" stroke-width="1.5" opacity="0.6"/>

    <!-- Brass hinges & knobs -->
    <rect x="22" y="92" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="22" y="164" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="270" y="92" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="270" y="164" width="24" height="9" rx="3" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <circle cx="141" cy="133" r="7" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.7"/>
    <circle cx="175" cy="133" r="7" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.7"/>

    <rect x="14" y="198" width="288" height="14" rx="2" fill="#3B3134" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="38" y="204" width="240" height="10" fill="#231D1F"/>
  </g>`,
};

/* ---------- Pair 2: Hob Kettle & Teapot ---------- */

const kitchenHobA: SvgAssetDef = {
  id: 'kitchen-hob-a',
  name: 'Copper kettle',
  ariaLabel: 'Gleaming hammered copper stovetop kettle with curved spout and wooden grip handle',
  viewBox: '0 0 220 190',
  anchor: { x: 110, y: 174 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-copper" cx="38%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#FFE6B8"/>
      <stop offset="32%" stop-color="#E49B58"/>
      <stop offset="74%" stop-color="#B56630"/>
      <stop offset="100%" stop-color="#763A17"/>
    </radialGradient>
    <linearGradient id="{{id}}-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9A5B36"/>
      <stop offset="50%" stop-color="#6F3C20"/>
      <stop offset="100%" stop-color="#4A2512"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(118, 174, 68, 9, 0.24)}
  </g>
  <g id="{{id}}-handle-and-spout">
    <!-- Arched brass handle brackets -->
    <path d="M 74 96 C 64 46 82 28 118 28 C 154 28 172 46 162 96" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 74 96 C 64 46 82 28 118 28 C 154 28 172 46 162 96" fill="none" stroke="#D9944A" stroke-width="6" stroke-linecap="round"/>
    <!-- Carved dark wood handle grip -->
    <path d="M 80 30 C 98 20 138 20 156 30 C 158 38 154 44 148 44 C 132 36 104 36 88 44 C 82 44 78 38 80 30 Z"
          fill="url(#{{id}}-wood)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Curved copper pouring spout -->
    <path d="M 64 152 C 42 146 34 114 22 98 C 26 92 36 92 42 98 C 48 112 56 122 72 126 Z"
          fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
  </g>
  <g id="{{id}}-kettle-body">
    <!-- Domed copper kettle belly -->
    <path d="M 66 102 C 52 126 52 156 66 172 C 94 180 142 180 170 172 C 184 156 184 126 170 102 C 154 88 82 88 66 102 Z"
          fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Rolled copper base band -->
    <path d="M 62 164 C 94 173 142 173 174 164" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Stepped copper lid & knob -->
    <ellipse cx="118" cy="96" rx="44" ry="12" fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <ellipse cx="118" cy="91" rx="30" ry="9" fill="#F2B472" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <circle cx="118" cy="77" r="9" fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Bright hammered copper specular reflection -->
    <path d="M 88 112 C 80 128 80 148 90 160" fill="none" stroke="#FFF4D4" stroke-width="6" opacity="0.58" stroke-linecap="round"/>
    <circle cx="102" cy="116" r="4" fill="#FFF7DE" opacity="0.6"/>
  </g>`,
};

const kitchenHobB: SvgAssetDef = {
  id: 'kitchen-hob-b',
  name: 'Cherry teapot',
  ariaLabel: 'Cream glazed ceramic teapot hand-painted with crimson cherries and topped with a red knob',
  viewBox: '0 0 220 190',
  anchor: { x: 110, y: 174 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-porcelain" cx="38%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="56%" stop-color="#F7EAD4"/>
      <stop offset="88%" stop-color="#DEC8A6"/>
      <stop offset="100%" stop-color="#BFA482"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(112, 174, 62, 9, 0.22)}
  </g>
  <g id="{{id}}-spout-and-handle">
    <!-- Elegant curved ceramic pouring spout -->
    <path d="M 60 144 C 34 134 26 106 16 90 C 20 82 32 82 38 90 C 44 102 52 110 68 114 Z"
          fill="url(#{{id}}-porcelain)" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Crimson-trimmed ceramic ear handle -->
    <path d="M 164 96 C 198 86 206 138 164 152" fill="none" stroke="${PALETTE.ink}" stroke-width="13" stroke-linecap="round"/>
    <path d="M 164 96 C 198 86 206 138 164 152" fill="none" stroke="#F6E8D0" stroke-width="8" stroke-linecap="round"/>
    <path d="M 168 96 C 194 90 199 132 166 146" fill="none" stroke="#C83E3A" stroke-width="2.4" stroke-linecap="round"/>
  </g>
  <g id="{{id}}-teapot-body">
    <!-- Foot ring -->
    <ellipse cx="114" cy="171" rx="38" ry="8" fill="#D4BA96" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Plump rounded porcelain belly -->
    <path d="M 74 86 C 50 104 48 148 76 168 C 98 176 130 176 152 168 C 180 148 178 104 154 86 Z"
          fill="url(#{{id}}-porcelain)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Hand-painted twin cherry motifs -->
    ${cherryPair(98, 134, 1.05)}
    ${cherryPair(140, 140, 0.92)}
    <!-- Red painted collar stripe -->
    <path d="M 74 88 C 96 94 132 94 154 88" fill="none" stroke="#C83E3A" stroke-width="3.4"/>
    <!-- Domed ceramic lid & glossy red cherry knob -->
    <path d="M 76 86 C 84 62 144 62 152 86 C 132 92 96 92 76 86 Z"
          fill="url(#{{id}}-porcelain)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="114" cy="56" r="11" fill="#CA3835" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <circle cx="110" cy="52" r="3" fill="#FFBAB0" opacity="0.85"/>
    <!-- Glaze highlight -->
    <ellipse cx="80" cy="116" rx="8" ry="18" transform="rotate(-14 80 116)" fill="#FFFFFF" opacity="0.5"/>
  </g>`,
};

/* ---------- Pair 3: Island Centrepieces ---------- */

const kitchenIslandA: SvgAssetDef = {
  id: 'kitchen-island-a',
  name: 'Lemon bowl',
  ariaLabel: 'Blue-and-white floral stoneware bowl piled with bright yellow lemons and fresh green leaves',
  viewBox: '0 0 220 160',
  anchor: { x: 110, y: 146 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-lemon" cx="35%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#FFF9A8"/>
      <stop offset="45%" stop-color="#F8DC48"/>
      <stop offset="88%" stop-color="#D9A820"/>
      <stop offset="100%" stop-color="#B38012"/>
    </radialGradient>
    <radialGradient id="{{id}}-bowl" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="56%" stop-color="#F2E7D6"/>
      <stop offset="100%" stop-color="#C8B69D"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(110, 146, 62, 10, 0.24)}
  </g>
  <g id="{{id}}-lemons">
    <!-- Fresh green lemon leaves peeking around fruit -->
    <path d="M 38 66 C 24 44 48 30 70 54 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 182 66 C 196 44 172 30 150 54 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 88 38 C 94 16 116 14 118 38 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <!-- Back top lemon -->
    <path d="M 78 46 C 94 26 134 26 148 46 C 154 56 150 70 138 78 L 86 78 C 74 70 72 56 78 46 Z"
          fill="url(#{{id}}-lemon)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Front left lemon -->
    <path d="M 42 74 C 46 52 84 46 106 60 C 118 68 118 82 106 90 L 52 90 C 42 84 40 78 42 74 Z"
          fill="url(#{{id}}-lemon)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Front right lemon -->
    <path d="M 110 74 C 118 52 158 46 176 64 C 184 74 178 86 164 92 L 114 92 C 106 86 106 80 110 74 Z"
          fill="url(#{{id}}-lemon)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Specular peel highlights -->
    <ellipse cx="106" cy="44" rx="12" ry="5" fill="#FFFEE0" opacity="0.65"/>
    <ellipse cx="74" cy="66" rx="11" ry="5" fill="#FFFEE0" opacity="0.65"/>
    <ellipse cx="144" cy="68" rx="11" ry="5" fill="#FFFEE0" opacity="0.65"/>
  </g>
  <g id="{{id}}-floral-bowl">
    <!-- Stoneware footed bowl -->
    <ellipse cx="110" cy="144" rx="46" ry="8" fill="#BFA88B" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 28 74 C 34 116 62 142 110 142 C 158 142 186 116 192 74 C 164 86 56 86 28 74 Z"
          fill="url(#{{id}}-bowl)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Blue rim line -->
    <path d="M 30 76 C 64 88 156 88 190 76" fill="none" stroke="#5870A6" stroke-width="3.2"/>
    <!-- Hand-painted blue floral sprigs across bowl -->
    <g fill="#6B83B8" stroke="#42588A" stroke-width="1">
      <path d="M 110 130 C 102 114 102 98 110 92 C 118 98 118 114 110 130 Z"/>
      <path d="M 106 124 C 92 118 84 106 88 98 C 98 102 104 112 106 124 Z"/>
      <path d="M 114 124 C 128 118 136 106 132 98 C 122 102 116 112 114 124 Z"/>
      <circle cx="66" cy="108" r="8"/><circle cx="154" cy="108" r="8"/>
    </g>
  </g>`,
};

const kitchenIslandB: SvgAssetDef = {
  id: 'kitchen-island-b',
  name: 'Lattice pie',
  ariaLabel: 'Freshly baked golden lattice-crust cherry pie in a fluted ceramic baking dish',
  viewBox: '0 0 220 160',
  anchor: { x: 110, y: 146 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-crust" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCE098"/>
      <stop offset="55%" stop-color="#DF9E46"/>
      <stop offset="100%" stop-color="#AC6A22"/>
    </linearGradient>
    <radialGradient id="{{id}}-filling" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#BC2C32"/>
      <stop offset="70%" stop-color="#8C1A22"/>
      <stop offset="100%" stop-color="#5C0E15"/>
    </radialGradient>
    <linearGradient id="{{id}}-dish" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D4C2A6"/>
      <stop offset="36%" stop-color="#FFFBF2"/>
      <stop offset="72%" stop-color="#ECE0CA"/>
      <stop offset="100%" stop-color="#BEA98A"/>
    </linearGradient>
    <clipPath id="{{id}}-pie-top">
      <ellipse cx="110" cy="82" rx="82" ry="34"/>
    </clipPath>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(110, 146, 78, 10, 0.24)}
  </g>
  <g id="{{id}}-ceramic-dish">
    <!-- Fluted cream pie dish -->
    <path d="M 28 94 L 44 136 C 68 148 152 148 176 136 L 192 94 Z"
          fill="url(#{{id}}-dish)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Vertical ceramic fluting ribs -->
    <g stroke="#B6A082" stroke-width="1.6" opacity="0.72">
      <line x1="56" y1="104" x2="64" y2="140"/><line x1="76" y1="108" x2="82" y2="143"/>
      <line x1="98" y1="110" x2="100" y2="144"/><line x1="122" y1="110" x2="120" y2="144"/>
      <line x1="144" y1="108" x2="138" y2="143"/><line x1="164" y1="104" x2="156" y2="140"/>
    </g>
  </g>
  <g id="{{id}}-pie-crust">
    <!-- Bubbling ruby cherry filling underneath lattice -->
    <ellipse cx="110" cy="82" rx="82" ry="34" fill="url(#{{id}}-filling)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Woven golden lattice pastry strips clipped cleanly to pie top -->
    <g clip-path="url(#{{id}}-pie-top)" stroke="${PALETTE.ink}" stroke-width="1.6">
      <polygon points="36,52 54,48 122,118 104,122" fill="url(#{{id}}-crust)"/>
      <polygon points="74,44 92,42 160,114 142,118" fill="url(#{{id}}-crust)"/>
      <polygon points="112,42 130,44 196,108 178,112" fill="url(#{{id}}-crust)"/>
      <polygon points="104,42 122,46 56,118 38,114" fill="url(#{{id}}-crust)"/>
      <polygon points="142,46 160,50 94,122 76,118" fill="url(#{{id}}-crust)"/>
      <polygon points="178,52 194,58 134,122 116,118" fill="url(#{{id}}-crust)"/>
    </g>
    <!-- Crimped scalloped golden outer pie crust ring -->
    <path d="M 22 86 C 18 72 34 60 52 56 C 68 44 94 42 110 44 C 126 42 152 44 168 56 C 186 60 202 72 198 86 C 194 102 174 114 152 116 C 134 124 86 124 68 116 C 46 114 26 102 22 86 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linejoin="round"/>
    <path d="M 22 86 C 18 72 34 60 52 56 C 68 44 94 42 110 44 C 126 42 152 44 168 56 C 186 60 202 72 198 86 C 194 102 174 114 152 116 C 134 124 86 124 68 116 C 46 114 26 102 22 86 Z"
          fill="none" stroke="url(#{{id}}-crust)" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 32 76 C 58 50 162 50 188 76" fill="none" stroke="#FFF4C4" stroke-width="2" opacity="0.65" stroke-dasharray="8 6"/>
  </g>`,
};

/* ---------- Supporting Assets (Walls, Floors, Cabinetry, Island, Towels) ---------- */

const kitchenWallBlue: SvgAssetDef = {
  id: 'kitchen-wall-blue',
  name: 'Dusty blue cottage wall',
  ariaLabel: 'Dusty farmhouse-blue plaster kitchen wall with soft sunlit right glow',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#6A809C"/>
      <stop offset="52%" stop-color="#869BB6"/>
      <stop offset="100%" stop-color="#7087A4"/>
    </linearGradient>
    <linearGradient id="{{id}}-beam" x1="1" y1="0" x2="0.2" y2="0.8">
      <stop offset="0%" stop-color="#FFF5D4" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFF5D4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <polygon points="560,0 872,0 872,220 480,440 420,370" fill="url(#{{id}}-beam)"/>
  </g>`,
};

const kitchenWallPinkTile: SvgAssetDef = {
  id: 'kitchen-wall-pink-tile',
  name: 'Blush rose kitchen tiles',
  ariaLabel: 'Soft blush-pink glazed ceramic square kitchen wall tiles with cream grout',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.5">
      <stop offset="0%" stop-color="#C9898B"/>
      <stop offset="50%" stop-color="#DF9FA1"/>
      <stop offset="100%" stop-color="#C9878A"/>
    </linearGradient>
    <pattern id="{{id}}-tiles" width="38" height="38" patternUnits="userSpaceOnUse">
      <rect x="1.5" y="1.5" width="35" height="35" rx="2" fill="none" stroke="#F8E2DF" stroke-width="1.6" opacity="0.55"/>
      <path d="M 5 7 L 28 7" stroke="#FFFFFF" stroke-width="1.2" opacity="0.24"/>
    </pattern>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-tiles)"/>
  </g>`,
};

const kitchenFloorOak: SvgAssetDef = {
  id: 'kitchen-floor-oak',
  name: 'Farmhouse oak floorboards',
  ariaLabel: 'Warm sunlit honey-oak kitchen floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'oak'),
};

const kitchenFloorPale: SvgAssetDef = {
  id: 'kitchen-floor-pale',
  name: 'Warm pine kitchen floorboards',
  ariaLabel: 'Sunlit pale pine wooden kitchen floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'pale'),
};

const kitchenCabinetsSage: SvgAssetDef = {
  id: 'kitchen-cabinets-sage',
  name: 'Sage farmhouse cabinetry & daisy pitcher',
  ariaLabel: 'Sage-green panelled farmhouse cabinets, stoneware spice jars on the shelves, potted herbs, and a floral daisy pitcher',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sage" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A5B89A"/>
      <stop offset="55%" stop-color="#879F7D"/>
      <stop offset="100%" stop-color="#657D5D"/>
    </linearGradient>
    <linearGradient id="{{id}}-counter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F7EFE0"/>
      <stop offset="100%" stop-color="#D7C9B0"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shelf-jars">
    <!-- Upper shelf: potted little herb & stoneware casserole jar -->
    <path d="M 340 222 L 348 194 L 380 194 L 386 222 Z" fill="#C97E4C" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 346 192 C 340 172 356 164 364 176 C 374 162 390 172 382 192 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <path d="M 412 222 C 402 206 404 184 422 180 L 468 180 C 486 184 488 206 478 222 Z" fill="#F5E8D2" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="445" cy="180" rx="28" ry="8" fill="#E6D2B4" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="445" cy="168" r="6" fill="#E6D2B4" stroke="${PALETTE.ink}" stroke-width="1.7"/>
    <!-- Lower shelf: 3 cream pantry canisters -->
    <rect x="348" y="284" width="38" height="28" rx="4" fill="#F5E8D2" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="398" y="264" width="36" height="48" rx="4" fill="#FBF2DF" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="442" y="268" width="36" height="44" rx="4" fill="#F3E4CB" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>

  <g id="{{id}}-lower-cabinets">
    <!-- Left cabinetry block (x=64..544) & right cabinet beside range (x=832..936) -->
    <rect x="64" y="476" width="480" height="160" fill="url(#{{id}}-sage)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="832" y="476" width="104" height="160" fill="url(#{{id}}-sage)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Countertop marble slabs -->
    <rect x="64" y="458" width="484" height="20" fill="url(#{{id}}-counter)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="828" y="458" width="108" height="20" fill="url(#{{id}}-counter)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Framed shaker cupboard doors -->
    <rect x="84" y="492" width="128" height="128" rx="3" fill="#829A78" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="96" y="504" width="104" height="104" rx="2" fill="none" stroke="#647B5B" stroke-width="1.6"/>
    <circle cx="198" cy="552" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>

    <rect x="228" y="492" width="128" height="128" rx="3" fill="#829A78" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="240" y="504" width="104" height="104" rx="2" fill="none" stroke="#647B5B" stroke-width="1.6"/>
    <circle cx="242" cy="552" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>

    <rect x="848" y="492" width="76" height="128" rx="3" fill="#829A78" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="858" y="504" width="56" height="104" rx="2" fill="none" stroke="#647B5B" stroke-width="1.5"/>
    <circle cx="862" cy="552" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
  </g>

  <g id="{{id}}-counter-plants-and-pitcher">
    <!-- Terracotta potted herb on left windowsill -->
    <polygon points="104,404 176,404 166,458 114,458" fill="#C97646" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="98" y="394" width="84" height="13" rx="3" fill="#D98452" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <path d="M 108 394 C 86 364 114 334 140 356 C 156 328 192 346 172 394 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 122 390 C 118 358 144 342 158 366" fill="none" stroke="#B7DA6E" stroke-width="2.5" opacity="0.7"/>
    <!-- Right countertop potted basil herb -->
    <polygon points="846,416 908,416 900,460 854,460" fill="#ECE0CC" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 848 414 C 826 382 856 352 880 374 C 896 346 930 368 906 414 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Blue-and-white floral daisy pitcher on back countertop -->
    <g transform="translate(362,316)">
      <!-- Lush bouquet of white cottage daisies -->
      <path d="M 16 82 C 4 54 28 32 54 58 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <path d="M 118 82 C 130 54 106 32 80 58 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <g fill="#FFFDF6" stroke="${PALETTE.ink}" stroke-width="1.2">
        <circle cx="38" cy="56" r="12"/><circle cx="68" cy="34" r="13"/><circle cx="96" cy="54" r="12"/>
        <circle cx="52" cy="70" r="11"/><circle cx="84" cy="70" r="11"/><circle cx="68" cy="54" r="12"/>
      </g>
      <g fill="#F4C23C">
        <circle cx="38" cy="56" r="5"/><circle cx="68" cy="34" r="5.5"/><circle cx="96" cy="54" r="5"/>
        <circle cx="52" cy="70" r="4.5"/><circle cx="84" cy="70" r="4.5"/><circle cx="68" cy="54" r="5"/>
      </g>
      <!-- Blue-floral stoneware pitcher -->
      <path d="M 44 82 C 26 98 28 134 44 152 L 90 152 C 106 134 108 98 90 82 Z" fill="#FBF4E6" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 94 94 C 118 94 118 128 96 132" fill="none" stroke="${PALETTE.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 94 94 C 118 94 118 128 96 132" fill="none" stroke="#FBF4E6" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 67 136 C 58 122 58 106 67 100 C 76 106 76 122 67 136 Z" fill="#6D84B8"/>
      <circle cx="52" cy="122" r="5.5" fill="#6D84B8"/>
      <circle cx="82" cy="122" r="5.5" fill="#6D84B8"/>
    </g>
  </g>`,
};

const kitchenCabinetsCream: SvgAssetDef = {
  id: 'kitchen-cabinets-cream',
  name: 'Cherry gingham curtains & cream cabinetry',
  ariaLabel: 'Cream farmhouse cabinets, cherry-patterned pantry jars, red-and-white gingham window curtains, and a cherry daisy pitcher',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-cream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBF3E2"/>
      <stop offset="55%" stop-color="#EDE0C8"/>
      <stop offset="100%" stop-color="#D4C2A2"/>
    </linearGradient>
    <pattern id="{{id}}-gingham" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="#FBF4E6"/>
      <rect width="8" height="16" fill="#D4524E" opacity="0.48"/>
      <rect width="16" height="8" fill="#D4524E" opacity="0.48"/>
    </pattern>
  </defs>

  <g id="{{id}}-gingham-curtains">
    <!-- Red gingham checked cottage curtains framing left window -->
    <path d="M 74 118 L 166 118 C 154 196 138 264 116 320 C 134 366 140 408 136 452 L 74 452 Z"
          fill="url(#{{id}}-gingham)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 74 314 Q 98 328 122 314 L 120 328 Q 98 340 74 328 Z" fill="#C93D3B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 218 118 L 304 118 L 302 452 L 244 452 C 242 406 248 366 264 320 C 242 264 228 196 218 118 Z"
          fill="url(#{{id}}-gingham)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 254 314 Q 278 328 302 314 L 302 328 Q 278 340 256 328 Z" fill="#C93D3B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>

  <g id="{{id}}-cherry-jars">
    <!-- Upper shelf: small green herb & cherry-print biscuit jar -->
    <path d="M 340 222 L 348 194 L 380 194 L 386 222 Z" fill="#D47D4E" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 346 192 C 340 172 356 164 364 176 C 374 162 390 172 382 192 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <rect x="412" y="176" width="60" height="46" rx="6" fill="#FBF2DF" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="408" y="170" width="68" height="10" rx="3" fill="#E8D7B8" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    ${cherryPair(442, 204, 0.72)}
    <!-- Lower shelf cherry canisters -->
    <rect x="348" y="274" width="48" height="38" rx="5" fill="#FBF2DF" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    ${cherryPair(372, 298, 0.56)}
    <rect x="414" y="264" width="56" height="48" rx="5" fill="#FBF2DF" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    ${cherryPair(442, 294, 0.66)}
  </g>

  <g id="{{id}}-lower-cabinets">
    <rect x="64" y="476" width="480" height="160" fill="url(#{{id}}-cream)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="832" y="476" width="104" height="160" fill="url(#{{id}}-cream)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="64" y="458" width="484" height="20" fill="#FBF6EA" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="828" y="458" width="108" height="20" fill="#FBF6EA" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="84" y="492" width="128" height="128" rx="3" fill="#F2E4CC" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="96" y="504" width="104" height="104" rx="2" fill="none" stroke="#CBB594" stroke-width="1.5"/>
    <circle cx="198" cy="552" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>

    <rect x="228" y="492" width="128" height="128" rx="3" fill="#F2E4CC" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="240" y="504" width="104" height="104" rx="2" fill="none" stroke="#CBB594" stroke-width="1.5"/>
    <circle cx="242" cy="552" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>

    <rect x="848" y="492" width="76" height="128" rx="3" fill="#F2E4CC" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="858" y="504" width="56" height="104" rx="2" fill="none" stroke="#CBB594" stroke-width="1.5"/>
    <circle cx="862" cy="552" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
  </g>

  <g id="{{id}}-counter-props">
    <!-- Right potted herb -->
    <polygon points="846,416 908,416 900,460 854,460" fill="#EFE4D2" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 848 414 C 826 382 856 352 880 374 C 896 346 930 368 906 414 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Cherry-print stoneware pitcher with daisies on back counter -->
    <g transform="translate(362,316)">
      <path d="M 16 82 C 4 54 28 32 54 58 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <path d="M 118 82 C 130 54 106 32 80 58 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <g fill="#FFFDF6" stroke="${PALETTE.ink}" stroke-width="1.2">
        <circle cx="38" cy="56" r="12"/><circle cx="68" cy="34" r="13"/><circle cx="96" cy="54" r="12"/>
        <circle cx="52" cy="70" r="11"/><circle cx="84" cy="70" r="11"/><circle cx="68" cy="54" r="12"/>
      </g>
      <g fill="#F4C23C">
        <circle cx="38" cy="56" r="5"/><circle cx="68" cy="34" r="5.5"/><circle cx="96" cy="54" r="5"/>
        <circle cx="52" cy="70" r="4.5"/><circle cx="84" cy="70" r="4.5"/><circle cx="68" cy="54" r="5"/>
      </g>
      <path d="M 44 82 C 26 98 28 134 44 152 L 90 152 C 106 134 108 98 90 82 Z" fill="#FBF4E6" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 94 94 C 118 94 118 128 96 132" fill="none" stroke="${PALETTE.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 94 94 C 118 94 118 128 96 132" fill="none" stroke="#FBF4E6" stroke-width="2.5" stroke-linecap="round"/>
      ${cherryPair(67, 124, 0.9)}
    </g>
  </g>`,
};

const kitchenIslandTable: SvgAssetDef = {
  id: 'kitchen-island-table',
  name: 'Farmhouse oak kitchen island',
  ariaLabel: 'Sturdy honey-oak farmhouse kitchen island table with thick butcher-block top',
  viewBox: '0 0 560 210',
  anchor: { x: 280, y: 196 },
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(280, 196, 256, 14, 0.26)}
  </g>
  <g id="{{id}}-table">
    <!-- Rear sturdy legs -->
    <rect x="86" y="74" width="26" height="106" rx="2" fill="#8C5324" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="448" y="74" width="26" height="106" rx="2" fill="#8C5324" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <!-- Front sturdy oak legs -->
    <rect x="44" y="66" width="32" height="130" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="484" y="66" width="32" height="130" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Apron skirt -->
    <rect x="44" y="42" width="472" height="44" rx="2" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <line x1="58" y1="64" x2="502" y2="64" stroke="${PALETTE.oakShadow}" stroke-width="1.6" opacity="0.5"/>
    <!-- Thick perspective butcher-block plank top -->
    <polygon points="32,12 528,12 548,44 12,44" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="12" y="40" width="536" height="15" rx="3" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <line x1="22" y1="46" x2="538" y2="46" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.72"/>
    <line x1="36" y1="26" x2="524" y2="26" stroke="#9B612B" stroke-width="1.3" opacity="0.55"/>
  </g>`,
};

const kitchenTowelBlue: SvgAssetDef = {
  id: 'kitchen-towel-blue',
  name: 'Blue striped linen tea towel',
  ariaLabel: 'Cream linen kitchen tea towel with cornflower-blue woven stripes draped over the island',
  viewBox: '0 0 180 200',
  anchor: { x: 90, y: 18 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-linen" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#DFD2BC"/>
      <stop offset="40%" stop-color="#FBF5E8"/>
      <stop offset="80%" stop-color="#EFE4D0"/>
      <stop offset="100%" stop-color="#CEBE9F"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-tea-towel">
    <!-- Folded top edge resting on butcher block + soft vertical hanging drape -->
    <path d="M 24 14 L 122 14 C 140 28 150 56 154 176 C 122 184 82 182 50 174 C 46 116 42 74 44 44 C 34 32 28 24 24 14 Z"
          fill="url(#{{id}}-linen)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Woven cornflower-blue stripes -->
    <g stroke="#5E77B2" stroke-width="4" opacity="0.82" fill="none">
      <path d="M 68 18 C 78 56 80 116 82 176"/>
      <path d="M 80 18 C 90 56 92 116 94 177"/>
      <path d="M 114 18 C 126 56 130 116 132 178"/>
    </g>
    <path d="M 52 142 C 86 148 122 148 152 144" fill="none" stroke="#5E77B2" stroke-width="6" opacity="0.78"/>
    <path d="M 52 154 C 86 160 122 160 152 156" fill="none" stroke="#5E77B2" stroke-width="3" opacity="0.72"/>
  </g>`,
};

const kitchenTowelGingham: SvgAssetDef = {
  id: 'kitchen-towel-gingham',
  name: 'Cherry gingham tea towel',
  ariaLabel: 'Red and cream gingham checked kitchen tea towel draped across the island',
  viewBox: '0 0 180 200',
  anchor: { x: 90, y: 18 },
  group: 'room-support',
  body: `
  <defs>
    <pattern id="{{id}}-check" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="#FBF4E6"/>
      <rect width="9" height="18" fill="#C94440" opacity="0.52"/>
      <rect width="18" height="9" fill="#C94440" opacity="0.52"/>
    </pattern>
  </defs>
  <g id="{{id}}-tea-towel">
    <path d="M 24 14 L 122 14 C 140 28 150 56 154 176 C 122 184 82 182 50 174 C 46 116 42 74 44 44 C 34 32 28 24 24 14 Z"
          fill="url(#{{id}}-check)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 46 46 C 78 52 118 52 144 46" fill="none" stroke="${PALETTE.ink}" stroke-width="1.4" opacity="0.35"/>
  </g>`,
};

export const kitchenArt: RoomArtDefinition = {
  roomId: 'kitchen',
  name: 'Kitchen',
  storey: 3,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['Lemon Drizzle', 'Cherry Pie'],
  shell: kitchenShell,
  shellOverlay: kitchenOverlay,
  supportingAssets: [
    kitchenOverlay,
    kitchenWallBlue,
    kitchenWallPinkTile,
    kitchenFloorOak,
    kitchenFloorPale,
    kitchenCabinetsSage,
    kitchenCabinetsCream,
    kitchenIslandTable,
    kitchenTowelBlue,
    kitchenTowelGingham,
  ],
  pairAssets: [
    kitchenCookerA,
    kitchenCookerB,
    kitchenHobA,
    kitchenHobB,
    kitchenIslandA,
    kitchenIslandB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wall finish',
      slotType: 'wallpaper',
      x: 64,
      y: 60,
      width: 872,
      height: 560,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 430, y: 126 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 64,
      y: 596,
      width: 872,
      height: 150,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 856, y: 694 },
    },
    {
      slotId: 'cabinets',
      label: 'Cabinets & pantry',
      slotType: 'furniture',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 42,
      editable: true,
      hotspot: { x: 180, y: 526 },
    },
    {
      slotId: 'cooker',
      label: 'Range cooker',
      slotType: 'furniture',
      x: 534,
      y: 422,
      width: 316,
      height: 224,
      zIndex: 50,
      editable: true,
      hotspot: { x: 720, y: 534 },
    },
    {
      slotId: 'hob',
      label: 'Kettle or teapot',
      slotType: 'tabletop',
      x: 608,
      y: 312,
      width: 168,
      height: 146,
      zIndex: 54,
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 692, y: 382 },
    },
    {
      slotId: 'island-base',
      label: 'Kitchen island',
      slotType: 'feature',
      x: 142,
      y: 540,
      width: 540,
      height: 202,
      zIndex: 58,
      editable: false,
    },
    {
      slotId: 'towel',
      label: 'Tea towel',
      slotType: 'curtain',
      x: 472,
      y: 540,
      width: 162,
      height: 180,
      zIndex: 66,
      editable: true,
      hotspot: { x: 564, y: 632 },
    },
    {
      slotId: 'island',
      label: 'Island centrepiece',
      slotType: 'tabletop',
      x: 244,
      y: 446,
      width: 186,
      height: 136,
      zIndex: 72,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'plant'],
      hotspot: { x: 336, y: 514 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'kitchen-cooker-a',
      slotId: 'cooker',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      stripOrder: 1,
    },
    {
      assetId: 'kitchen-cooker-b',
      slotId: 'cooker',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      stripOrder: 2,
    },
    {
      assetId: 'kitchen-hob-a',
      slotId: 'hob',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
      stripOrder: 3,
    },
    {
      assetId: 'kitchen-hob-b',
      slotId: 'hob',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      stripOrder: 4,
    },
    {
      assetId: 'kitchen-island-a',
      slotId: 'island',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
      stripOrder: 5,
    },
    {
      assetId: 'kitchen-island-b',
      slotId: 'island',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
      stripOrder: 6,
    },
    // Supporting finishes & textiles
    {
      assetId: 'kitchen-wall-blue',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-wall-pink-tile',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
    },
    {
      assetId: 'kitchen-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-floor-pale',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-cabinets-sage',
      slotId: 'cabinets',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
    },
    {
      assetId: 'kitchen-cabinets-cream',
      slotId: 'cabinets',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage'],
    },
    {
      assetId: 'kitchen-towel-blue',
      slotId: 'towel',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-towel-gingham',
      slotId: 'towel',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage'],
    },
  ],
  lookA: {
    wallpaper: 'kitchen-wall-blue',
    floor: 'kitchen-floor-oak',
    cabinets: 'kitchen-cabinets-sage',
    cooker: 'kitchen-cooker-a',
    hob: 'kitchen-hob-a',
    'island-base': 'kitchen-island-table',
    towel: 'kitchen-towel-blue',
    island: 'kitchen-island-a',
  },
  lookB: {
    wallpaper: 'kitchen-wall-pink-tile',
    floor: 'kitchen-floor-pale',
    cabinets: 'kitchen-cabinets-cream',
    cooker: 'kitchen-cooker-b',
    hob: 'kitchen-hob-b',
    'island-base': 'kitchen-island-table',
    towel: 'kitchen-towel-gingham',
    island: 'kitchen-island-b',
  },
  starterLayout: {
    wallpaper: 'kitchen-wall-blue',
    floor: 'kitchen-floor-oak',
    cabinets: 'kitchen-cabinets-sage',
    cooker: 'kitchen-cooker-a',
    hob: 'kitchen-hob-a',
    'island-base': 'kitchen-island-table',
    towel: 'kitchen-towel-blue',
    island: 'kitchen-island-a',
  },
};
