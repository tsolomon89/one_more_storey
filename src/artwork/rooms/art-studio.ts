import {
  PALETTE,
  castShadowEllipse,
  carvedOakRoomOverlay,
  floorPlanksMarkup,
  oakFrameDefs,
} from '../tokens';
import type { RoomArtDefinition, SvgAssetDef } from '../types';

/**
 * Helper: renders a rich blooming sunflower with layered golden petals & warm brown seed centre.
 */
function sunflower(cx: number, cy: number, r: number): string {
  const petals: string[] = [];
  for (let i = 0; i < 14; i++) {
    const deg = (i * 360) / 14;
    const fill = i % 2 === 0 ? '#F9CC3E' : '#EEAE28';
    petals.push(
      `<ellipse cx="${cx}" cy="${(cy - r * 0.78).toFixed(1)}" rx="${(r * 0.23).toFixed(1)}" ry="${(r * 0.52).toFixed(1)}" transform="rotate(${deg.toFixed(1)} ${cx} ${cy})" fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.3"/>`,
    );
  }
  return `<g>
    ${petals.join('\n    ')}
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.48).toFixed(1)}" fill="#6B3D1E" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.34).toFixed(1)}" fill="none" stroke="#9C602E" stroke-width="1.4" stroke-dasharray="3 3"/>
    <circle cx="${(cx - r * 0.14).toFixed(1)}" cy="${(cy - r * 0.14).toFixed(1)}" r="${(r * 0.1).toFixed(1)}" fill="#C48448" opacity="0.7"/>
  </g>`;
}

const artStudioShell: SvgAssetDef = {
  id: 'art-studio-shell',
  name: 'Art studio architecture',
  ariaLabel: 'Sunlit creative art studio with a tall arched garden window, oak window sill pot ledge, and warm studio light',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D2EDFC"/>
      <stop offset="55%" stop-color="#FFF5CF"/>
      <stop offset="100%" stop-color="#F6E3A6"/>
    </linearGradient>
    <linearGradient id="{{id}}-depth" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4B3022" stop-opacity="0.16"/>
      <stop offset="16%" stop-color="#4B3022" stop-opacity="0"/>
      <stop offset="88%" stop-color="#4B3022" stop-opacity="0"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.14"/>
    </linearGradient>
    <clipPath id="{{id}}-win-clip">
      <path d="M 96 462 L 96 250 C 96 176 138 140 190 140 C 242 140 284 176 284 250 L 284 462 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-room-shade">
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-depth)"/>
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-warm-keylight)"/>
  </g>

  <g id="{{id}}-arched-window">
    <!-- Deep recessed plaster reveal -->
    <path d="M 80 474 L 80 248 C 80 164 130 124 190 124 C 250 124 300 164 300 248 L 300 474 Z"
          fill="#EDE0C8" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <g clip-path="url(#{{id}}-win-clip)">
      <rect x="92" y="136" width="198" height="330" fill="url(#{{id}}-win-sky)"/>
      <!-- Sunlit hills and trees seen outside studio window -->
      <path d="M 92 384 Q 158 352 224 374 Q 260 384 290 366 L 290 466 L 92 466 Z" fill="#C4DC88"/>
      <path d="M 92 214 C 132 192 174 214 190 250 C 156 266 116 256 92 234 Z" fill="${PALETTE.leafBright}" opacity="0.92"/>
      <path d="M 146 164 C 188 146 234 168 244 204 C 210 218 164 202 146 164 Z" fill="${PALETTE.leafMid}" opacity="0.82"/>
      <path d="M 192 260 C 228 240 266 252 288 286 C 256 306 214 296 192 260 Z" fill="${PALETTE.leafBright}" opacity="0.86"/>
      <path d="M 102 324 C 146 300 194 314 222 352 C 180 374 128 362 102 324 Z" fill="${PALETTE.leafMid}" opacity="0.72"/>
      <circle cx="152" cy="196" r="14" fill="#B7DC70" opacity="0.75"/>
      <circle cx="228" cy="306" r="16" fill="#A9CF64" opacity="0.72"/>
    </g>

    <!-- Oak muntin grid -->
    <g stroke="${PALETTE.ink}" stroke-width="1.7">
      <rect x="142" y="148" width="7" height="314" fill="url(#{{id}}-oak-v)"/>
      <rect x="187" y="142" width="7" height="320" fill="url(#{{id}}-oak-v)"/>
      <rect x="232" y="148" width="7" height="314" fill="url(#{{id}}-oak-v)"/>
      <rect x="96" y="216" width="188" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="280" width="188" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="344" width="188" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="408" width="188" height="7" fill="url(#{{id}}-oak-h)"/>
    </g>
    <!-- Arched oak casement -->
    <path d="M 88 466 L 88 250 C 88 170 134 132 190 132 C 246 132 292 170 292 250 L 292 466 L 282 466 L 282 250 C 282 180 242 144 190 144 C 138 144 98 180 98 250 L 98 466 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Extended oak window sill & pot ledge supporting Sunflower Jug / Brush Pot -->
    <rect x="76" y="464" width="268" height="17" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="86" y="481" width="248" height="9" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <line x1="84" y1="470" x2="336" y2="470" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.78"/>
  </g>`,
};

const artStudioOverlay: SvgAssetDef = {
  id: 'art-studio-frame-overlay',
  name: 'Art studio carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the art studio',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

/* ---------- Pair 1: Studio Workstations (Easel & Printing Press Table) ---------- */

const artWorkstationA: SvgAssetDef = {
  id: 'art-studio-workstation-a',
  name: 'Landscape easel',
  ariaLabel: 'Tall blond honey-oak standing wooden artist easel displaying a sunlit mountain and meadow landscape painting',
  viewBox: '0 0 472 508',
  anchor: { x: 236, y: 486 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-canvas-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#98BEEA"/>
      <stop offset="56%" stop-color="#D6E6F6"/>
      <stop offset="100%" stop-color="#FCE7C8"/>
    </linearGradient>
    <linearGradient id="{{id}}-meadow" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0%" stop-color="#C8DC72"/>
      <stop offset="50%" stop-color="#F2DF6E"/>
      <stop offset="100%" stop-color="#9EC458"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(236, 488, 178, 16, 0.24)}
  </g>

  <g id="{{id}}-easel-frame">
    <!-- Rear angled prop leg -->
    <polygon points="242,46 270,46 368,474 338,474" fill="#9A6028" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Twin A-frame upper ear posts rising behind canvas with wooden dowel pegs -->
    <path d="M 176 96 L 194 42 C 198 32 216 32 218 44 L 204 96 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="198" cy="72" r="3.5" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="1"/>
    <path d="M 278 96 L 266 44 C 264 32 282 32 288 42 L 304 96 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="286" cy="72" r="3.5" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="1"/>
    <!-- Upper horizontal tie bar behind canvas -->
    <rect x="172" y="76" width="136" height="18" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Central rounded mast post -->
    <path d="M 218 28 C 218 16 248 16 248 28 L 220 452 L 188 452 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="232" y1="26" x2="206" y2="444" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.6"/>
    <!-- Front left & right A-frame oak legs with grain lines & dowel pins -->
    <polygon points="148,284 176,284 96,490 66,490" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="158" y1="316" x2="84" y2="482" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.58"/>
    <polygon points="296,284 324,284 316,492 286,492" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="308" y1="316" x2="302" y2="484" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.58"/>
    <!-- Horizontal bracing crossbar with end wood dowels -->
    <rect x="106" y="408" width="210" height="22" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="116" y1="417" x2="306" y2="417" stroke="${PALETTE.oakShadow}" stroke-width="1.2" opacity="0.45"/>
    <circle cx="118" cy="419" r="3.6" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="302" cy="419" r="3.6" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <!-- Carved lower canvas-tray bracket under ledge -->
    <path d="M 160 328 L 252 328 L 244 352 C 234 358 178 358 168 352 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="188" cy="342" r="3.6" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="224" cy="342" r="3.6" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="1.1"/>
  </g>

  <g id="{{id}}-landscape-canvas">
    <!-- Stretched thick linen canvas side bevel with subtle crease -->
    <polygon points="366,94 385,97 347,312 328,312" fill="#E4D7C0" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="376" y1="100" x2="338" y2="308" stroke="#C4B090" stroke-width="1.4" opacity="0.72"/>
    <!-- Main front canvas border -->
    <polygon points="94,94 366,94 328,312 56,312" fill="#FBF5E8" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Painted mountain & sunny meadow artwork inside canvas -->
    <g id="{{id}}-painting-scene">
      <!-- Sky -->
      <polygon points="104,104 354,104 318,298 68,298" fill="url(#{{id}}-canvas-sky)"/>
      <!-- Soft sunlit pastel clouds -->
      <path d="M 116 168 C 136 146 178 148 194 166 C 216 144 268 140 294 164 C 314 152 336 158 344 176 L 106 184 Z"
            fill="#FFF7EB" opacity="0.88"/>
      <!-- Lavender-blue distant alpine peaks -->
      <polygon points="88,236 154,196 196,208 264,174 304,186 344,154 328,244 82,248"
               fill="#928FC4" stroke="#6D6A9E" stroke-width="1.2"/>
      <!-- Sunlit snow/lavender peak highlights -->
      <polygon points="264,174 282,194 244,202" fill="#DCD6F4" opacity="0.72"/>
      <polygon points="344,154 334,186 306,184" fill="#E6E0FA" opacity="0.72"/>
      <!-- Midground forested blue-green foothills -->
      <path d="M 78 254 Q 146 218 220 236 Q 278 214 332 232 L 320 296 L 68 296 Z" fill="#5D8468"/>
      <!-- Sunlit rolling yellow-green wildflower meadow -->
      <path d="M 68 296 Q 134 252 204 242 Q 268 232 324 252 L 318 298 Z" fill="url(#{{id}}-meadow)"/>
      <!-- Rolling foreground grass contour & painterly blades -->
      <path d="M 72 288 Q 148 268 224 278 Q 278 266 320 278 L 318 298 L 68 298 Z" fill="#88AE54" opacity="0.72"/>
      <g stroke="#4E7338" stroke-width="1.4" stroke-linecap="round" opacity="0.78">
        <line x1="88" y1="296" x2="84" y2="274"/><line x1="96" y1="296" x2="100" y2="276"/>
        <line x1="112" y1="296" x2="108" y2="278"/><line x1="126" y1="296" x2="130" y2="280"/>
        <line x1="256" y1="296" x2="252" y2="278"/><line x1="272" y1="296" x2="276" y2="274"/>
        <line x1="288" y1="296" x2="284" y2="276"/><line x1="302" y1="296" x2="306" y2="278"/>
      </g>
      <!-- Tiny cypress & pine trees on hill ridge -->
      <path d="M 272 234 L 280 206 L 288 234 Z" fill="#3E653C"/>
      <path d="M 294 238 L 304 202 L 314 238 Z" fill="#365934"/>
      <path d="M 110 264 L 122 232 L 134 264 Z" fill="#466F42"/>
      <!-- Scattered bright yellow, white, and blush meadow wildflowers -->
      <g fill="#FFF59C">
        <circle cx="94" cy="274" r="3"/><circle cx="152" cy="276" r="3.2"/><circle cx="186" cy="272" r="3.5"/>
        <circle cx="226" cy="280" r="3"/><circle cx="268" cy="274" r="3.5"/><circle cx="294" cy="284" r="3"/>
      </g>
      <g fill="#FFFDF6">
        <circle cx="114" cy="282" r="2.4"/><circle cx="168" cy="284" r="2.4"/>
        <circle cx="244" cy="284" r="2.4"/><circle cx="282" cy="276" r="2.4"/>
      </g>
      <g fill="#F4A89C">
        <circle cx="102" cy="286" r="2.5"/><circle cx="274" cy="286" r="2.5"/><circle cx="304" cy="280" r="2.4"/>
      </g>
      <polygon points="104,104 354,104 318,298 68,298" fill="none" stroke="${PALETTE.ink}" stroke-width="1.5" opacity="0.65"/>
    </g>

    <!-- Sculpted top wooden canvas clamp block gripping upper rim of canvas -->
    <g id="{{id}}-top-clamp">
      <path d="M 200 94 L 204 72 C 206 66 254 66 256 72 L 260 94 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="194" y="88" width="72" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="230" cy="79" r="4.2" fill="#7D4927" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <line x1="202" y1="93" x2="258" y2="93" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.72"/>
    </g>

    <!-- Wide horizontal oak canvas rest ledge with side tray end-lips -->
    <rect x="44" y="294" width="16" height="22" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="342" y="294" width="16" height="22" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="36" y="308" width="330" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.5"/>
    <line x1="48" y1="315" x2="354" y2="315" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.78"/>
  </g>`,
};

const artWorkstationB: SvgAssetDef = {
  id: 'art-studio-workstation-b',
  name: 'Printing press table',
  ariaLabel: 'Sturdy honey-oak printmaker workbench holding a brass-and-iron rolling printing press, ink jars, paper stack, and woven basket',
  viewBox: '0 0 472 508',
  anchor: { x: 236, y: 486 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-iron" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6A6D78"/>
      <stop offset="48%" stop-color="#454852"/>
      <stop offset="100%" stop-color="#292B32"/>
    </linearGradient>
    <linearGradient id="{{id}}-roller" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF2CF"/>
      <stop offset="50%" stop-color="#DFC08E"/>
      <stop offset="100%" stop-color="#A68252"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(236, 488, 224, 16, 0.25)}
  </g>

  <g id="{{id}}-workbench">
    <!-- Back oak table legs -->
    <rect x="54" y="302" width="22" height="168" rx="2" fill="#8C5324" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="396" y="302" width="22" height="168" rx="2" fill="#8C5324" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <!-- Lower wooden storage shelf -->
    <rect x="44" y="418" width="384" height="18" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Stack of cream cotton printmaking paper sheets on lower shelf -->
    <g id="{{id}}-paper-stack">
      <rect x="86" y="362" width="136" height="56" rx="3" fill="#FBF2DE" stroke="${PALETTE.ink}" stroke-width="2.1"/>
      <g stroke="#CBB492" stroke-width="1.3">
        <line x1="90" y1="372" x2="218" y2="372"/><line x1="90" y1="382" x2="218" y2="382"/>
        <line x1="90" y1="392" x2="218" y2="392"/><line x1="90" y1="402" x2="218" y2="402"/>
        <line x1="90" y1="411" x2="218" y2="411"/>
      </g>
    </g>
    <!-- Woven wicker supply basket on lower shelf -->
    <g id="{{id}}-wicker-basket">
      <polygon points="244,352 384,352 376,418 252,418" fill="#D49A54" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="238" y="346" width="152" height="11" rx="4" fill="#E4AE68" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Basket weave crosshatching -->
      <g stroke="#8F5B24" stroke-width="1.4" opacity="0.65">
        <line x1="250" y1="368" x2="378" y2="368"/><line x1="252" y1="384" x2="376" y2="384"/>
        <line x1="254" y1="400" x2="374" y2="400"/>
        <line x1="274" y1="358" x2="278" y2="416"/><line x1="302" y1="358" x2="304" y2="416"/>
        <line x1="330" y1="358" x2="328" y2="416"/><line x1="356" y1="358" x2="352" y2="416"/>
      </g>
    </g>

    <!-- Front sturdy oak legs -->
    <rect x="30" y="294" width="28" height="192" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="414" y="294" width="28" height="192" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Table apron -->
    <rect x="34" y="286" width="404" height="32" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Thick solid oak workbench tabletop (top at local y=262 -> room y=414..432!) -->
    <polygon points="22,256 450,256 462,282 10,282" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="10" y="278" width="452" height="16" rx="3" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <line x1="20" y1="284" x2="452" y2="284" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.72"/>
  </g>

  <g id="{{id}}-printing-press">
    <!-- Iron press bedplate & linocut block -->
    <polygon points="104,242 252,242 268,266 86,266" fill="#FAF2E0" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="86" y="262" width="182" height="10" rx="2" fill="#3B3E46" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Back iron upright frame -->
    <path d="M 164 256 L 176 168 C 180 154 202 154 206 168 L 218 256 Z" fill="url(#{{id}}-iron)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Wooden/cream cylindrical etching press drum roller -->
    <rect x="86" y="196" width="116" height="48" rx="16" fill="url(#{{id}}-roller)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <line x1="94" y1="210" x2="194" y2="210" stroke="#FFFFFF" stroke-width="3" opacity="0.55" stroke-linecap="round"/>
    <!-- Front cast-iron arch upright with golden star emblem -->
    <path d="M 48 268 L 66 174 C 72 158 100 158 106 174 L 122 268 Z" fill="url(#{{id}}-iron)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="85,220 89,230 100,231 92,238 94,248 85,243 76,248 78,238 70,231 81,230"
             fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <!-- Brass top pressure bar & end turning knobs -->
    <rect x="68" y="152" width="144" height="10" rx="4" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="86" cy="148" r="11" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="192" cy="148" r="11" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Two glass jars of teal & coral block-printing ink on center bench -->
    <g id="{{id}}-ink-jars">
      <rect x="266" y="212" width="34" height="50" rx="5" fill="#3B8B94" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="270" y="202" width="26" height="11" rx="3" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.7"/>
      <line x1="274" y1="220" x2="274" y2="254" stroke="#B6EDF0" stroke-width="3" opacity="0.6" stroke-linecap="round"/>

      <rect x="308" y="212" width="34" height="50" rx="5" fill="#D4504A" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="312" y="202" width="26" height="11" rx="3" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.7"/>
      <line x1="316" y1="220" x2="316" y2="254" stroke="#FFC8C0" stroke-width="3" opacity="0.6" stroke-linecap="round"/>
    </g>
  </g>`,
};

/* ---------- Pair 2: Artist Tools (Oval Palette & Ink Roller/Tray) ---------- */

const artToolsA: SvgAssetDef = {
  id: 'art-studio-tools-a',
  name: 'Oval palette',
  ariaLabel: 'Warm wooden oval painter palette dotted with vibrant oil paint colours',
  viewBox: '0 0 220 150',
  anchor: { x: 110, y: 132 },
  subAnchorKey: 'low',
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-wood" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0%" stop-color="#F2CA88"/>
      <stop offset="52%" stop-color="#DBA258"/>
      <stop offset="100%" stop-color="#AE7230"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(110, 134, 92, 12, 0.24)}
  </g>
  <g id="{{id}}-palette">
    <!-- Classic notched oval artist palette -->
    <path d="M 28 96 C 14 70 30 34 74 20 C 122 6 184 16 198 50 C 210 78 188 118 140 132 C 98 144 62 134 52 114 C 48 106 34 106 28 96 Z"
          fill="url(#{{id}}-wood)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Subtle wood grain lines -->
    <path d="M 46 60 Q 112 48 182 58 M 54 96 Q 118 86 178 92" fill="none" stroke="#B67B38" stroke-width="1.4" opacity="0.5"/>
    <!-- Thumbhole cutout -->
    <ellipse cx="72" cy="108" rx="14" ry="10" transform="rotate(-14 72 108)" fill="#FDF5E6" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- 8 Rich sculpted blobs of oil paint -->
    <ellipse cx="46" cy="74" rx="14" ry="9" fill="#D4433B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="64" cy="48" rx="14" ry="9" fill="#E86248" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="98" cy="34" rx="14" ry="9" fill="#F29834" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="136" cy="32" rx="14" ry="9" fill="#FAD448" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="168" cy="46" rx="14" ry="9" fill="#68A852" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="178" cy="72" rx="13" ry="9" fill="#46969C" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="158" cy="96" rx="14" ry="9" fill="#5274C4" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="124" cy="112" rx="14" ry="9" fill="#8A64B6" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Glossy wet-paint specular highlights -->
    <g fill="#FFFFFF" opacity="0.58">
      <circle cx="42" cy="71" r="2.8"/><circle cx="60" cy="45" r="2.8"/><circle cx="94" cy="31" r="2.8"/>
      <circle cx="132" cy="29" r="2.8"/><circle cx="164" cy="43" r="2.8"/><circle cx="174" cy="69" r="2.6"/>
      <circle cx="154" cy="93" r="2.8"/><circle cx="120" cy="109" r="2.8"/>
    </g>
  </g>`,
};

const artToolsB: SvgAssetDef = {
  id: 'art-studio-tools-b',
  name: 'Roller and tray',
  ariaLabel: 'Speckled stoneware ink tray filled with coral-red ink and a wooden-handled brayer print roller',
  viewBox: '0 0 220 150',
  anchor: { x: 110, y: 132 },
  subAnchorKey: 'bench',
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-tray" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF2E4"/>
      <stop offset="100%" stop-color="#D4C2A6"/>
    </linearGradient>
    <linearGradient id="{{id}}-coral-ink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E5685C"/>
      <stop offset="60%" stop-color="#C8423D"/>
      <stop offset="100%" stop-color="#9A2A29"/>
    </linearGradient>
    <linearGradient id="{{id}}-handle" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F2BF78"/>
      <stop offset="55%" stop-color="#C9843E"/>
      <stop offset="100%" stop-color="#8A4E1E"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(110, 134, 92, 11, 0.24)}
  </g>
  <g id="{{id}}-ink-tray">
    <!-- Shallow rectangular stoneware ink tray -->
    <polygon points="34,76 186,76 202,112 18,112" fill="url(#{{id}}-tray)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="18,112 202,112 192,134 28,134" fill="#DFCEB4" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Glossy pool of rolled coral printing ink -->
    <polygon points="44,84 176,84 188,108 32,108" fill="url(#{{id}}-coral-ink)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <line x1="56" y1="92" x2="142" y2="92" stroke="#FFB8B0" stroke-width="2.6" opacity="0.52" stroke-linecap="round"/>
  </g>
  <g id="{{id}}-brayer-roller">
    <!-- Turned wooden handle angled upward-right -->
    <path d="M 118 68 L 154 22 C 164 12 180 20 174 34 L 138 78 Z"
          fill="url(#{{id}}-handle)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Dark metal yoke bracket -->
    <path d="M 80 86 L 106 60 L 146 66 L 166 96" fill="none" stroke="${PALETTE.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 80 86 L 106 60 L 146 66 L 166 96" fill="none" stroke="#6E707A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Cylindrical coral-inked rubber brayer roller -->
    <rect x="78" y="68" width="90" height="32" rx="14" transform="rotate(8 123 84)" fill="url(#{{id}}-coral-ink)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="164" cy="90" rx="8" ry="15" transform="rotate(8 164 90)" fill="#4D4E56" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="164" cy="90" r="4" fill="${PALETTE.brassLight}"/>
    <path d="M 92 74 L 154 82" stroke="#FFA8A0" stroke-width="3.2" opacity="0.62" stroke-linecap="round"/>
  </g>`,
};

/* ---------- Pair 3: Studio Pots (Sunflower Jug & Brush Pot) ---------- */

const artPotA: SvgAssetDef = {
  id: 'art-studio-pot-a',
  name: 'Sunflower jug',
  ariaLabel: 'Blue-and-white botanical pottery pitcher filled with bright golden sunflowers',
  viewBox: '0 0 200 240',
  anchor: { x: 100, y: 226 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-jug" cx="36%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="56%" stop-color="#F2E7D6"/>
      <stop offset="100%" stop-color="#C8B69D"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(100, 226, 48, 9, 0.24)}
  </g>
  <g id="{{id}}-sunflower-foliage">
    <path d="M 38 118 C 18 96 34 68 68 94 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 162 118 C 182 96 166 68 132 94 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 62 126 C 48 114 48 92 78 106 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 138 126 C 152 114 152 92 122 106 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>
  <g id="{{id}}-pitcher">
    <!-- Curved ceramic ear handle -->
    <path d="M 134 142 C 166 138 168 186 136 196" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 134 142 C 166 138 168 186 136 196" fill="none" stroke="#F6ECD8" stroke-width="6.5" stroke-linecap="round"/>
    <!-- Rounded floral stoneware pitcher body -->
    <path d="M 66 124 C 46 146 46 194 68 224 L 132 224 C 154 194 154 146 134 124 Z"
          fill="url(#{{id}}-jug)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="100" cy="224" rx="34" ry="7" fill="#C4B094" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Painted cobalt blue botanical sprigs -->
    <g fill="#5F79B2" stroke="#3F578A" stroke-width="1">
      <path d="M 100 208 C 90 190 92 162 100 152 C 108 162 110 190 100 208 Z"/>
      <path d="M 96 196 C 78 188 70 172 76 164 C 86 168 92 182 96 196 Z"/>
      <path d="M 104 196 C 122 188 130 172 124 164 C 114 168 108 182 104 196 Z"/>
      <circle cx="72" cy="196" r="6"/><circle cx="128" cy="196" r="6"/>
    </g>
    <ellipse cx="74" cy="166" rx="7" ry="18" transform="rotate(-10 74 166)" fill="#FFFFFF" opacity="0.48"/>
  </g>
  <g id="{{id}}-sunflowers">
    ${sunflower(68, 66, 30)}
    ${sunflower(130, 62, 32)}
    ${sunflower(100, 92, 34)}
  </g>`,
};

const artPotB: SvgAssetDef = {
  id: 'art-studio-pot-b',
  name: 'Brush pot',
  ariaLabel: 'Blue-and-white floral stoneware pot brimming with wooden-handled studio paintbrushes',
  viewBox: '0 0 200 240',
  anchor: { x: 100, y: 226 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-pot" cx="36%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="56%" stop-color="#F2E7D6"/>
      <stop offset="100%" stop-color="#C8B69D"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(100, 226, 48, 9, 0.24)}
  </g>
  <g id="{{id}}-paintbrushes">
    <!-- 6 varied artist brushes fanned out of the pot -->
    <!-- Wide flat brush (left) -->
    <g transform="translate(66,118) rotate(-18)">
      <rect x="-5" y="-58" width="10" height="72" rx="3" fill="#C98A46" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="-7" y="-76" width="14" height="18" fill="#D4D8DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <polygon points="-10,-76 10,-76 12,-104 -12,-104" fill="#B57D44" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>
    <!-- Red round brush -->
    <g transform="translate(84,118) rotate(-8)">
      <rect x="-4" y="-62" width="8" height="76" rx="3" fill="#C8463E" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="-5" y="-78" width="10" height="16" fill="#D4D8DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <path d="M -5 -78 C -7 -92 -2 -102 0 -106 C 2 -102 7 -92 5 -78 Z" fill="#6F4424" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>
    <!-- Tall navy fan/filbert brush -->
    <g transform="translate(102,118) rotate(2)">
      <rect x="-4.5" y="-70" width="9" height="84" rx="3" fill="#46689E" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="-6" y="-86" width="12" height="16" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <path d="M -6 -86 C -9 -102 -3 -114 0 -116 C 3 -114 9 -102 6 -86 Z" fill="#C88A46" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>
    <!-- Ochre detail brush -->
    <g transform="translate(118,118) rotate(10)">
      <rect x="-4" y="-64" width="8" height="78" rx="3" fill="#E0A546" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="-5" y="-80" width="10" height="16" fill="#D4D8DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <path d="M -6 -80 C -9 -94 -4 -108 0 -112 C 4 -108 9 -94 6 -80 Z" fill="#8C5426" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>
    <!-- Wide right wooden brush -->
    <g transform="translate(136,118) rotate(20)">
      <rect x="-4.5" y="-56" width="9" height="70" rx="3" fill="#9A5B2C" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="-6" y="-72" width="12" height="16" fill="#D4D8DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <path d="M -7 -72 C -10 -86 -4 -98 0 -100 C 4 -98 10 -86 7 -72 Z" fill="#C98A46" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>
  </g>
  <g id="{{id}}-pot-body">
    <!-- Glazed stoneware pot -->
    <ellipse cx="100" cy="122" rx="42" ry="11" fill="#6F5B48" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 58 122 C 42 152 46 198 68 224 L 132 224 C 154 198 158 152 142 122 C 122 132 78 132 58 122 Z"
          fill="url(#{{id}}-pot)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="100" cy="224" rx="34" ry="7" fill="#C4B094" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Delicate hand-painted cobalt-blue botanical wildflowers & leafy sprigs matching the stoneware pitcher -->
    <g id="{{id}}-botanical-motif">
      <!-- Sweeping leafy blue stems -->
      <path d="M 100 212 C 98 194 98 180 100 166" fill="none" stroke="#4D68A0" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M 100 206 C 84 198 72 186 68 172" fill="none" stroke="#4D68A0" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M 100 206 C 116 198 128 186 132 172" fill="none" stroke="#4D68A0" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Delicate painted cobalt leaves -->
      <path d="M 96 202 C 84 198 78 190 84 186 C 90 188 95 194 96 202 Z" fill="#637EB8"/>
      <path d="M 104 202 C 116 198 122 190 116 186 C 110 188 105 194 104 202 Z" fill="#637EB8"/>
      <path d="M 80 188 C 70 186 62 178 66 172 C 74 174 78 180 80 188 Z" fill="#738EC6"/>
      <path d="M 120 188 C 130 186 138 178 134 172 C 126 174 122 180 120 188 Z" fill="#738EC6"/>
      <!-- Central 6-petal cobalt wildflower blossom -->
      <g transform="translate(100,164)" fill="#5E78B2" stroke="#3F568A" stroke-width="0.9">
        <ellipse cx="0" cy="-9" rx="4.2" ry="7.2"/>
        <ellipse cx="0" cy="9" rx="4.2" ry="7.2"/>
        <ellipse cx="-8" cy="-4.5" rx="4.2" ry="7.2" transform="rotate(-60 -8 -4.5)"/>
        <ellipse cx="8" cy="4.5" rx="4.2" ry="7.2" transform="rotate(-60 8 4.5)"/>
        <ellipse cx="8" cy="-4.5" rx="4.2" ry="7.2" transform="rotate(60 8 -4.5)"/>
        <ellipse cx="-8" cy="4.5" rx="4.2" ry="7.2" transform="rotate(60 -8 4.5)"/>
        <circle cx="0" cy="0" r="3.8" fill="#FBF2DE" stroke="#3F568A" stroke-width="0.9"/>
      </g>
      <!-- Left small 5-petal blossom -->
      <g transform="translate(68,162) scale(0.68)" fill="#6D87BF" stroke="#42598C" stroke-width="1">
        <ellipse cx="0" cy="-8" rx="4" ry="6.5"/>
        <ellipse cx="7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(72 7.5 -2.5)"/>
        <ellipse cx="4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(144 4.8 6.5)"/>
        <ellipse cx="-4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(-144 -4.8 6.5)"/>
        <ellipse cx="-7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(-72 -7.5 -2.5)"/>
        <circle cx="0" cy="0" r="3.4" fill="#FBF2DE"/>
      </g>
      <!-- Right small 5-petal blossom -->
      <g transform="translate(132,162) scale(0.68)" fill="#6D87BF" stroke="#42598C" stroke-width="1">
        <ellipse cx="0" cy="-8" rx="4" ry="6.5"/>
        <ellipse cx="7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(72 7.5 -2.5)"/>
        <ellipse cx="4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(144 4.8 6.5)"/>
        <ellipse cx="-4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(-144 -4.8 6.5)"/>
        <ellipse cx="-7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(-72 -7.5 -2.5)"/>
        <circle cx="0" cy="0" r="3.4" fill="#FBF2DE"/>
      </g>
      <!-- Subtle painted cobalt rim band -->
      <path d="M 59 130 C 80 138 120 138 141 130" fill="none" stroke="#5872AC" stroke-width="2" opacity="0.72"/>
    </g>
    <ellipse cx="70" cy="162" rx="7" ry="18" transform="rotate(-12 70 162)" fill="#FFFFFF" opacity="0.5"/>
  </g>`,
};

/* ---------- Supporting Assets (Walls, Floors, Studio Props, Linocuts, Rugs) ---------- */

const artWallSunflower: SvgAssetDef = {
  id: 'art-studio-wall-sunflower',
  name: 'Sunflower ochre studio wall',
  ariaLabel: 'Bright sunlit sunflower-yellow plaster art studio wall with warm diagonal light',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#DCA23E"/>
      <stop offset="48%" stop-color="#F2C45A"/>
      <stop offset="100%" stop-color="#E2AC44"/>
    </linearGradient>
    <linearGradient id="{{id}}-beam" x1="0" y1="0" x2="0.8" y2="0.8">
      <stop offset="0%" stop-color="#FFF7D4" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#FFF7D4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <polygon points="180,0 520,0 640,340 240,460" fill="url(#{{id}}-beam)"/>
  </g>`,
};

const artWallTeal: SvgAssetDef = {
  id: 'art-studio-wall-teal',
  name: 'Printmaker slate-teal wall',
  ariaLabel: 'Muted slate-teal plaster printmaker studio wall with soft golden stars',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.5">
      <stop offset="0%" stop-color="#5B808A"/>
      <stop offset="50%" stop-color="#769BA4"/>
      <stop offset="100%" stop-color="#587C86"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <!-- Little painted studio gold star wall decals -->
    <polygon points="348,66 353,77 365,78 356,86 359,98 348,91 337,98 340,86 331,78 343,77" fill="#F8D258" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <polygon points="564,62 569,73 581,74 572,82 575,94 564,87 553,94 556,82 547,74 559,73" fill="#F8D258" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <polygon points="818,162 823,173 835,174 826,182 829,194 818,187 807,194 810,182 801,174 813,173" fill="#F8D258" stroke="${PALETTE.ink}" stroke-width="1.3"/>
  </g>`,
};

const artFloorOak: SvgAssetDef = {
  id: 'art-studio-floor-oak',
  name: 'Studio oak floorboards',
  ariaLabel: 'Warm honey-oak studio floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'oak'),
};

const artFloorWalnut: SvgAssetDef = {
  id: 'art-studio-floor-walnut',
  name: 'Warm walnut studio planks',
  ariaLabel: 'Deep warm walnut printmaker studio floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'walnut'),
};

const artSideSunny: SvgAssetDef = {
  id: 'art-studio-side-sunny',
  name: 'Rainbow paint bench, studio stool & ivy',
  ariaLabel: 'Low oak bench holding six bright glass paint pots, a wooden three-legged artist stool with brushes, and hanging green ivy',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>

  <g id="{{id}}-top-ivy">
    <!-- Cascading studio ivy in upper-right corner -->
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6">
      <path d="M 734 94 C 774 86 802 108 784 142 C 756 146 734 126 734 94 Z"/>
      <path d="M 796 102 C 836 86 876 106 854 146 C 824 152 800 132 796 102 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 854 134 C 896 124 926 150 904 186 C 874 190 854 166 854 134 Z"/>
      <path d="M 786 168 C 824 160 848 188 826 218 C 798 220 782 198 786 168 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 838 206 C 874 202 894 232 872 260 C 846 260 832 236 838 206 Z"/>
    </g>
  </g>

  <g id="{{id}}-left-paint-bench">
    ${castShadowEllipse(226, 650, 122, 11, 0.24)}
    <!-- Low wooden bench beneath window holding 6 vivid glass paint jars -->
    <rect x="122" y="556" width="22" height="92" rx="2" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="308" y="556" width="22" height="92" rx="2" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="96" y="534" width="260" height="24" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Six bright glass jars of studio tempera paint -->
    <g stroke="${PALETTE.ink}" stroke-width="1.8">
      <rect x="114" y="492" width="32" height="44" rx="5" fill="#C93A3A"/>
      <rect x="154" y="492" width="32" height="44" rx="5" fill="#EA7B68"/>
      <rect x="194" y="492" width="32" height="44" rx="5" fill="#F5CC44"/>
      <rect x="234" y="492" width="32" height="44" rx="5" fill="#6AA84F"/>
      <rect x="274" y="492" width="32" height="44" rx="5" fill="#467EC8"/>
      <rect x="314" y="492" width="32" height="44" rx="5" fill="#8B64BC"/>
    </g>
    <!-- Silver screw lids -->
    <g fill="#E4E7EC" stroke="${PALETTE.ink}" stroke-width="1.4">
      <rect x="118" y="484" width="24" height="9" rx="2"/><rect x="158" y="484" width="24" height="9" rx="2"/>
      <rect x="198" y="484" width="24" height="9" rx="2"/><rect x="238" y="484" width="24" height="9" rx="2"/>
      <rect x="278" y="484" width="24" height="9" rx="2"/><rect x="318" y="484" width="24" height="9" rx="2"/>
    </g>
  </g>

  <g id="{{id}}-right-artist-stool">
    ${castShadowEllipse(816, 668, 78, 12, 0.24)}
    <!-- Sturdy three-legged round oak artist stool -->
    <polygon points="782,566 800,566 766,670 748,670" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <polygon points="834,566 852,566 882,670 864,670" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="808" y="566" width="18" height="94" rx="2" fill="#8C5324" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="768" y="618" width="96" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="816" cy="558" rx="68" ry="18" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="816" cy="554" rx="60" ry="13" fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
  </g>`,
};

const artSidePrintmaker: SvgAssetDef = {
  id: 'art-studio-side-printmaker',
  name: 'Fish linocuts, studio plant & apron',
  ariaLabel: 'Three coral and turquoise fish linocut prints clipped to a twine line, a tall potted studio plant on a stool, and a paint-splattered apron on a wall peg',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>

  <g id="{{id}}-linocut-prints">
    <!-- Twine clothesline strung across upper studio wall -->
    <path d="M 358 148 Q 624 198 892 142" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6"/>

    <!-- Print 1: Coral fish linocut -->
    <g transform="translate(396,174) rotate(4)">
      <rect x="0" y="0" width="136" height="156" rx="2" fill="#FAF2E0" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="14" y="16" width="108" height="124" fill="#DC5D52"/>
      <!-- Carved white linocut fish & seaweeds -->
      <path d="M 32 76 C 52 44 92 40 108 62 C 114 50 120 48 118 68 C 122 86 114 88 106 78 C 88 100 50 98 32 76 Z" fill="#FAF2E0"/>
      <circle cx="48" cy="70" r="4" fill="#DC5D52"/>
      <path d="M 56 66 Q 74 58 92 66 M 62 78 Q 78 72 94 78" fill="none" stroke="#DC5D52" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 32 132 Q 44 108 58 132 M 66 132 Q 80 104 94 132" fill="none" stroke="#FAF2E0" stroke-width="4" stroke-linecap="round"/>
      <!-- Wooden clothespin -->
      <rect x="60" y="-18" width="16" height="36" rx="3" fill="${PALETTE.oakLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Print 2: Teal fish linocut -->
    <g transform="translate(556,184) rotate(-2)">
      <rect x="0" y="0" width="138" height="158" rx="2" fill="#FAF2E0" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="14" y="16" width="110" height="126" fill="#468D98"/>
      <path d="M 106 72 C 86 42 48 40 34 62 C 26 50 22 50 24 68 C 20 84 26 86 36 76 C 52 96 88 96 106 72 Z" fill="#FAF2E0"/>
      <circle cx="88" cy="66" r="4" fill="#468D98"/>
      <path d="M 52 64 Q 68 58 82 64 M 50 76 Q 66 70 80 76" fill="none" stroke="#468D98" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 30 134 C 36 106 46 104 54 134 M 72 134 C 80 102 92 104 100 134" fill="none" stroke="#FAF2E0" stroke-width="4" stroke-linecap="round"/>
      <rect x="61" y="-18" width="16" height="36" rx="3" fill="${PALETTE.oakLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Print 3: Cream & coral red fish linocut -->
    <g transform="translate(722,166) rotate(-4)">
      <rect x="0" y="0" width="134" height="154" rx="2" fill="#FAF2E0" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="14" y="16" width="106" height="122" fill="#F8EDE0" stroke="#DC5D52" stroke-width="2"/>
      <path d="M 32 68 C 52 42 86 40 102 60 C 108 50 112 52 110 66 C 114 78 106 82 98 74 C 82 92 48 90 32 68 Z" fill="#DC5D52"/>
      <circle cx="46" cy="64" r="3.5" fill="#FAF2E0"/>
      <path d="M 32 130 Q 46 96 60 130 M 68 130 Q 84 94 98 130" fill="none" stroke="#DC5D52" stroke-width="4" stroke-linecap="round"/>
      <rect x="59" y="-18" width="16" height="36" rx="3" fill="${PALETTE.oakLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>
  </g>

  <g id="{{id}}-potted-studio-plant">
    <!-- Small wooden plant stool at far left -->
    ${castShadowEllipse(164, 666, 56, 10, 0.24)}
    <rect x="122" y="596" width="14" height="66" rx="2" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="194" y="596" width="14" height="66" rx="2" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="165" cy="596" rx="54" ry="12" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Terracotta pot -->
    <polygon points="122,520 208,520 194,592 136,592" fill="#C97042" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="116" y="508" width="98" height="15" rx="3" fill="#DB7E4E" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <!-- Tall lush leafy rubber/fiddle plant -->
    <line x1="165" y1="508" x2="165" y2="302" stroke="#4D7838" stroke-width="5" stroke-linecap="round"/>
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.8">
      <path d="M 164 468 C 118 460 100 424 128 410 C 154 416 164 442 164 468 Z"/>
      <path d="M 166 462 C 212 454 230 418 202 404 C 176 410 166 436 166 462 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 164 406 C 114 396 98 358 130 344 C 154 352 164 380 164 406 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 166 398 C 216 388 232 350 200 338 C 176 346 166 372 166 398 Z"/>
      <path d="M 164 344 C 122 332 114 294 146 284 C 166 296 168 320 164 344 Z"/>
      <path d="M 166 336 C 208 324 216 288 184 278 C 166 292 164 314 166 336 Z" fill="${PALETTE.leafBright}"/>
    </g>
  </g>

  <g id="{{id}}-hanging-apron">
    <!-- Wooden wall peg & paint-splattered canvas studio apron on far right -->
    <circle cx="888" cy="290" r="11" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <path d="M 884 294 C 874 334 868 366 864 382 L 908 382 C 904 366 898 334 892 294" fill="none" stroke="${PALETTE.ink}" stroke-width="6"/>
    <path d="M 884 294 C 874 334 868 366 864 382 L 908 382 C 904 366 898 334 892 294" fill="none" stroke="#EDE0C8" stroke-width="3"/>
    <path d="M 862 380 L 908 380 L 932 586 C 900 598 864 594 838 580 Z"
          fill="#F5E9D2" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Front pocket & colourful paint splatters -->
    <rect x="862" y="484" width="46" height="44" rx="4" fill="#EBDCBF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="876" cy="436" r="5" fill="#DC5D52" opacity="0.8"/>
    <circle cx="896" cy="458" r="6" fill="#468D98" opacity="0.8"/>
    <circle cx="882" cy="508" r="5.5" fill="#F2C94E" opacity="0.85"/>
    <circle cx="908" cy="548" r="6" fill="#DC5D52" opacity="0.75"/>
    <circle cx="868" cy="558" r="5" fill="#468D98" opacity="0.75"/>
  </g>`,
};

const artRugBraided: SvgAssetDef = {
  id: 'art-studio-rug-braided',
  name: 'Rose oval studio mat',
  ariaLabel: 'Soft rose-pink and cream braided oval floor mat beneath the easel',
  viewBox: '0 0 560 140',
  anchor: { x: 280, y: 74 },
  group: 'room-support',
  body: `
  <g id="{{id}}-rug">
    <ellipse cx="280" cy="78" rx="250" ry="50" fill="${PALETTE.inkDark}" opacity="0.2"/>
    <ellipse cx="280" cy="72" rx="248" ry="48" fill="#E39A94" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="280" cy="72" rx="224" ry="42" fill="#F2D8CA" stroke="#B66964" stroke-width="1.8" stroke-dasharray="14 5"/>
    <ellipse cx="280" cy="72" rx="194" ry="35" fill="#DC8480" stroke="#B66964" stroke-width="1.8" stroke-dasharray="12 5"/>
    <ellipse cx="280" cy="72" rx="156" ry="27" fill="#F4DFD0" stroke="#B66964" stroke-width="1.6"/>
    <ellipse cx="280" cy="72" rx="112" ry="18" fill="#E3928C" stroke="#B66964" stroke-width="1.5"/>
  </g>`,
};

const artRugChecked: SvgAssetDef = {
  id: 'art-studio-rug-checked',
  name: 'Printmaker checked rug',
  ariaLabel: 'Hand-woven coral-red and cream checkerboard rectangular studio rug',
  viewBox: '0 0 640 140',
  anchor: { x: 320, y: 74 },
  group: 'room-support',
  body: `
  <defs>
    <pattern id="{{id}}-checks" width="44" height="28" patternUnits="userSpaceOnUse">
      <rect width="44" height="28" fill="#FBF2DE"/>
      <rect width="22" height="14" fill="#DA6A60"/>
      <rect x="22" y="14" width="22" height="14" fill="#DA6A60"/>
      <rect x="22" y="0" width="22" height="14" fill="#EEB0A4" opacity="0.5"/>
      <rect x="0" y="14" width="22" height="14" fill="#EEB0A4" opacity="0.5"/>
    </pattern>
  </defs>
  <g id="{{id}}-rug">
    <polygon points="48,22 592,22 624,124 16,124" fill="${PALETTE.inkDark}" opacity="0.2"/>
    <polygon points="50,16 590,16 620,118 20,118" fill="url(#{{id}}-checks)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="56,22 584,22 612,112 28,112" fill="none" stroke="#F8E9D0" stroke-width="2.2" opacity="0.72"/>
  </g>`,
};

export const artStudioArt: RoomArtDefinition = {
  roomId: 'art-studio',
  name: 'Art Studio',
  storey: 3,
  column: 'Right',
  family: 'Creative',
  lookNames: ['Sunny Landscapes', 'The Printmaker'],
  shell: artStudioShell,
  shellOverlay: artStudioOverlay,
  supportingAssets: [
    artStudioOverlay,
    artWallSunflower,
    artWallTeal,
    artFloorOak,
    artFloorWalnut,
    artSideSunny,
    artSidePrintmaker,
    artRugBraided,
    artRugChecked,
  ],
  pairAssets: [
    artWorkstationA,
    artWorkstationB,
    artToolsA,
    artToolsB,
    artPotA,
    artPotB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wall colour',
      slotType: 'wallpaper',
      x: 64,
      y: 60,
      width: 872,
      height: 560,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 420, y: 120 },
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
      hotspot: { x: 860, y: 702 },
    },
    {
      slotId: 'rug',
      label: 'Studio rug',
      slotType: 'rug',
      x: 136,
      y: 616,
      width: 660,
      height: 132,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 354, y: 696 },
    },
    {
      slotId: 'side-props',
      label: 'Studio props & prints',
      slotType: 'wall-art',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 44,
      editable: true,
      hotspot: { x: 640, y: 242 },
    },
    {
      slotId: 'workstation',
      label: 'Easel or press',
      slotType: 'furniture',
      x: 344,
      y: 152,
      width: 472,
      height: 508,
      zIndex: 50,
      editable: true,
      hotspot: { x: 560, y: 368 },
    },
    {
      slotId: 'pot',
      label: 'Window pot',
      slotType: 'plant',
      x: 196,
      y: 282,
      width: 156,
      height: 192,
      zIndex: 66,
      editable: true,
      acceptsSharedTypes: ['plant', 'tabletop'],
      hotspot: { x: 274, y: 382 },
    },
    {
      slotId: 'tools',
      label: 'Art tools',
      slotType: 'tabletop',
      x: 416,
      y: 540,
      width: 198,
      height: 120,
      zIndex: 72,
      subAnchors: {
        low: { x: 416, y: 540, width: 198, height: 120, zIndex: 72 },
        bench: { x: 626, y: 318, width: 174, height: 118, zIndex: 72 },
      },
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 516, y: 598 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'art-studio-workstation-a',
      slotId: 'workstation',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
      stripOrder: 1,
    },
    {
      assetId: 'art-studio-workstation-b',
      slotId: 'workstation',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Under the Sea', 'Rainbow Dreams'],
      stripOrder: 2,
    },
    {
      assetId: 'art-studio-tools-a',
      slotId: 'tools',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
      stripOrder: 3,
    },
    {
      assetId: 'art-studio-tools-b',
      slotId: 'tools',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea', 'Rainbow Dreams'],
      stripOrder: 4,
    },
    {
      assetId: 'art-studio-pot-a',
      slotId: 'pot',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      stripOrder: 5,
    },
    {
      assetId: 'art-studio-pot-b',
      slotId: 'pot',
      slotType: 'plant',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
      stripOrder: 6,
    },
    // Supporting walls, floors, studio props, and rugs
    {
      assetId: 'art-studio-wall-sunflower',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Strawberry Garden'],
    },
    {
      assetId: 'art-studio-wall-teal',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea', 'Rainbow Dreams'],
    },
    {
      assetId: 'art-studio-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'art-studio-floor-walnut',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Woodland Friends'],
    },
    {
      assetId: 'art-studio-side-sunny',
      slotId: 'side-props',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
    },
    {
      assetId: 'art-studio-side-printmaker',
      slotId: 'side-props',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Special',
      starter: false,
      collections: ['Under the Sea', 'Rainbow Dreams'],
    },
    {
      assetId: 'art-studio-rug-braided',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
    },
    {
      assetId: 'art-studio-rug-checked',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Candy Kingdom', 'Strawberry Garden'],
    },
  ],
  lookA: {
    wallpaper: 'art-studio-wall-sunflower',
    floor: 'art-studio-floor-oak',
    rug: 'art-studio-rug-braided',
    'side-props': 'art-studio-side-sunny',
    workstation: 'art-studio-workstation-a',
    pot: 'art-studio-pot-a',
    tools: 'art-studio-tools-a',
  },
  lookB: {
    wallpaper: 'art-studio-wall-teal',
    floor: 'art-studio-floor-walnut',
    rug: 'art-studio-rug-checked',
    'side-props': 'art-studio-side-printmaker',
    workstation: 'art-studio-workstation-b',
    pot: 'art-studio-pot-b',
    tools: 'art-studio-tools-b',
  },
  starterLayout: {
    wallpaper: 'art-studio-wall-sunflower',
    floor: 'art-studio-floor-oak',
    rug: 'art-studio-rug-braided',
    'side-props': 'art-studio-side-sunny',
    workstation: 'art-studio-workstation-a',
    pot: 'art-studio-pot-a',
    tools: 'art-studio-tools-a',
  },
};
