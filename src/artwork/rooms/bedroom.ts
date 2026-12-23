import {
  PALETTE,
  castShadowEllipse,
  carvedOakRoomOverlay,
  floorPlanksMarkup,
  oakFrameDefs,
} from '../tokens';
import type { RoomArtDefinition, SvgAssetDef } from '../types';

/**
 * Helper: renders a small stylized rosebud motif for the patchwork quilt and curtains.
 */
function roseMotif(cx: number, cy: number, scale = 1): string {
  return `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${scale.toFixed(2)})">
    <path d="M -11 5 C -14 0 -11 -6 -4 -4 C -7 1 -7 5 -11 5 Z" fill="#6F8F54" stroke="${PALETTE.ink}" stroke-width="0.9"/>
    <path d="M 11 5 C 14 0 11 -6 4 -4 C 7 1 7 5 11 5 Z" fill="#6F8F54" stroke="${PALETTE.ink}" stroke-width="0.9"/>
    <path d="M 0 11 C -4 8 -3 2 0 1 C 3 2 4 8 0 11 Z" fill="#5A7A42" stroke="${PALETTE.ink}" stroke-width="0.8"/>
    <circle cx="0" cy="-1" r="7.5" fill="#D45353" stroke="${PALETTE.ink}" stroke-width="1"/>
    <path d="M -4 -3 C -2 -6 4 -6 5 -1 C 6 3 1 5 -2 4 C -5 3 -5 -1 -1 -2 C 1 -3 3 -1 2 1" fill="none" stroke="#F8C8C4" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="-1" cy="-2" r="2.2" fill="#E87D7B"/>
  </g>`;
}

/**
 * Helper: renders a nodding woodland bluebell sprig for furniture, pottery, and quilt.
 */
function bluebellSprig(cx: number, cy: number, scale = 1, flip = false): string {
  const sx = flip ? -scale : scale;
  return `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${sx.toFixed(2)},${scale.toFixed(2)})">
    <path d="M 0 18 C -2 4 4 -10 14 -16" fill="none" stroke="#5E804B" stroke-width="2" stroke-linecap="round"/>
    <path d="M -1 16 C -11 10 -15 0 -13 -7 C -7 -2 -3 5 -1 16 Z" fill="#77995E" stroke="${PALETTE.ink}" stroke-width="0.9"/>
    <path d="M 1 16 C 10 12 16 6 18 0 C 12 2 6 8 1 16 Z" fill="#678950" stroke="${PALETTE.ink}" stroke-width="0.9"/>
    <!-- Nodding bell flowers -->
    <g transform="translate(8,-12) rotate(18)">
      <path d="M 0 -5 C 4 -4 6 2 7 7 C 4 5 2 7 0 6 C -2 7 -4 5 -6 7 C -5 2 -3 -4 0 -5 Z" fill="#6F86C4" stroke="${PALETTE.ink}" stroke-width="0.9"/>
      <path d="M -1 -3 C 1 -2 2 2 2 4" fill="none" stroke="#DCE5F9" stroke-width="0.9" stroke-linecap="round"/>
    </g>
    <g transform="translate(15,-6) rotate(28)">
      <path d="M 0 -4 C 3.5 -3 5 2 6 6 C 3.5 4.5 1.5 6 0 5 C -1.5 6 -3.5 4.5 -5 6 C -4 2 -2.5 -3 0 -4 Z" fill="#7D94D0" stroke="${PALETTE.ink}" stroke-width="0.9"/>
    </g>
    <g transform="translate(2,-16) rotate(-10)">
      <path d="M 0 -4 C 3 -3 4.5 1.5 5 5.5 C 3 4 1.5 5 0 4.5 C -1.5 5 -3 4 -4.5 5.5 C -4 1.5 -2.5 -3 0 -4 Z" fill="#5D74B3" stroke="${PALETTE.ink}" stroke-width="0.9"/>
    </g>
  </g>`;
}

const bedroomShell: SvgAssetDef = {
  id: 'bedroom-shell',
  name: 'Bedroom architecture',
  ariaLabel: 'Cosy storybook bedroom architecture with an arched sunlit garden window and timber sills',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D7EFFA"/>
      <stop offset="55%" stop-color="#FFF5CF"/>
      <stop offset="100%" stop-color="#F7E4A6"/>
    </linearGradient>
    <linearGradient id="{{id}}-win-glare" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.48"/>
      <stop offset="45%" stop-color="#FFFCE6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFE9A3" stop-opacity="0.0"/>
    </linearGradient>
    <linearGradient id="{{id}}-room-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4B3022" stop-opacity="0.22"/>
      <stop offset="16%" stop-color="#4B3022" stop-opacity="0.0"/>
      <stop offset="88%" stop-color="#4B3022" stop-opacity="0.0"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.16"/>
    </linearGradient>
    <clipPath id="{{id}}-win-clip">
      <path d="M 96 446 L 96 244 C 96 176 130 144 166 144 C 202 144 236 176 236 244 L 236 446 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-structure">
    <!-- Subtle architectural recess shading over wallpaper (keeps wallpaper visible) -->
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-room-shade)"/>
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-warm-keylight)"/>
  </g>

  <g id="{{id}}-arched-window">
    <!-- Outer recessed plaster reveal -->
    <path d="M 80 456 L 80 242 C 80 162 120 124 166 124 C 212 124 252 162 252 242 L 252 456 Z"
          fill="#E7D3B2" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Window sky & sunlit garden foliage -->
    <g clip-path="url(#{{id}}-win-clip)">
      <rect x="92" y="140" width="148" height="310" fill="url(#{{id}}-win-sky)"/>
      <!-- Soft distant garden hills -->
      <path d="M 92 385 Q 138 358 184 374 Q 214 382 244 366 L 244 452 L 92 452 Z" fill="#C4D88A" opacity="0.85"/>
      <!-- Sunlit leafy tree branches outside -->
      <path d="M 92 220 C 122 204 150 226 164 254 C 142 262 110 258 92 244 Z" fill="${PALETTE.leafBright}" opacity="0.9"/>
      <path d="M 118 172 C 148 158 184 176 190 206 C 166 218 134 206 118 172 Z" fill="${PALETTE.leafMid}" opacity="0.82"/>
      <path d="M 168 238 C 194 222 224 232 242 260 C 218 278 186 270 168 238 Z" fill="${PALETTE.leafBright}" opacity="0.85"/>
      <path d="M 102 314 C 134 294 174 304 196 336 C 162 356 122 346 102 314 Z" fill="${PALETTE.leafMid}" opacity="0.72"/>
      <circle cx="132" cy="198" r="14" fill="#B5D86E" opacity="0.75"/>
      <circle cx="204" cy="288" r="16" fill="#A9CF64" opacity="0.7"/>
      <circle cx="152" cy="346" r="18" fill="#8FB84E" opacity="0.68"/>
      <!-- Warm windowpane sunlight glare -->
      <polygon points="96,144 236,144 236,446 96,446" fill="url(#{{id}}-win-glare)"/>
    </g>

    <!-- Wooden oak muntin grid -->
    <g id="{{id}}-muntins" stroke="${PALETTE.ink}" stroke-width="1.7">
      <rect x="139" y="148" width="7" height="298" fill="url(#{{id}}-oak-v)"/>
      <rect x="187" y="148" width="7" height="298" fill="url(#{{id}}-oak-v)"/>
      <rect x="96" y="218" width="140" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="286" width="140" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="354" width="140" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="96" y="416" width="140" height="7" fill="url(#{{id}}-oak-h)"/>
    </g>

    <!-- Arched timber window casing -->
    <path d="M 88 450 L 88 244 C 88 168 124 134 166 134 C 208 134 244 168 244 244 L 244 450 L 234 450 L 234 244 C 234 178 202 146 166 146 C 130 146 98 178 98 244 L 98 450 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Window sill -->
    <rect x="74" y="448" width="186" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="82" y="464" width="170" height="9" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <line x1="82" y1="454" x2="252" y2="454" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.75"/>
  </g>`,
};

const bedroomOverlay: SvgAssetDef = {
  id: 'bedroom-frame-overlay',
  name: 'Bedroom carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the bedroom',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

/* ---------- Pair 1: Beds (frames + neutral cream sheets & back pillows; NO patterned quilt!) ---------- */

const bedroomBedA: SvgAssetDef = {
  id: 'bedroom-bed-a',
  name: 'Brass bed',
  ariaLabel: 'Traditional arched golden brass bed frame with turned posts and cream pillows',
  viewBox: '0 0 580 424',
  anchor: { x: 290, y: 400 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-brass-v" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A6816"/>
      <stop offset="28%" stop-color="#F7DC76"/>
      <stop offset="52%" stop-color="#FFF8C8"/>
      <stop offset="78%" stop-color="#D79E2B"/>
      <stop offset="100%" stop-color="#875610"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass-h" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF6C4"/>
      <stop offset="35%" stop-color="#F1CB5B"/>
      <stop offset="75%" stop-color="#C68C22"/>
      <stop offset="100%" stop-color="#875712"/>
    </linearGradient>
    <radialGradient id="{{id}}-brass-ball" cx="34%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#FFFBE0"/>
      <stop offset="40%" stop-color="#F7D560"/>
      <stop offset="80%" stop-color="#C98E23"/>
      <stop offset="100%" stop-color="#7F4F0E"/>
    </radialGradient>
    <linearGradient id="{{id}}-cream-sheet" x1="0" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#FFFDF6"/>
      <stop offset="55%" stop-color="#F6E9D2"/>
      <stop offset="100%" stop-color="#DEC6A0"/>
    </linearGradient>
    <linearGradient id="{{id}}-pillow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFBF2"/>
      <stop offset="65%" stop-color="#F2E2C7"/>
      <stop offset="100%" stop-color="#D9C19B"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadows">
    ${castShadowEllipse(300, 396, 250, 22, 0.22)}
  </g>

  <g id="{{id}}-headboard">
    <!-- Vertical back brass spindles -->
    <rect x="110" y="64" width="9" height="114" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="150" y="54" width="9" height="122" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="192" y="48" width="9" height="126" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="234" y="44" width="10" height="130" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="278" y="44" width="10" height="130" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="322" y="48" width="9" height="126" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="364" y="54" width="9" height="122" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="404" y="64" width="9" height="114" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.6"/>

    <!-- Arched double brass top rail -->
    <path d="M 64 78 C 142 36 376 36 454 78" fill="none" stroke="${PALETTE.ink}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 64 78 C 142 36 376 36 454 78" fill="none" stroke="url(#{{id}}-brass-h)" stroke-width="10" stroke-linecap="round"/>
    <path d="M 74 75 C 148 39 370 39 444 75" fill="none" stroke="#FFF9D6" stroke-width="2" opacity="0.8" stroke-linecap="round"/>
    <!-- Secondary lower headboard rail -->
    <path d="M 66 96 C 148 64 370 64 452 96" fill="none" stroke="${PALETTE.ink}" stroke-width="8"/>
    <path d="M 66 96 C 148 64 370 64 452 96" fill="none" stroke="url(#{{id}}-brass-h)" stroke-width="5"/>
    <!-- Decorative central brass knob & ring -->
    <circle cx="259" cy="48" r="11" fill="url(#{{id}}-brass-ball)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Back left brass post -->
    <rect x="56" y="48" width="16" height="314" rx="4" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="52" y="72" width="24" height="8" rx="3" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="64" cy="36" r="15" fill="url(#{{id}}-brass-ball)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="59" cy="31" r="4" fill="#FFFFFF" opacity="0.7"/>
    <!-- Back right brass post -->
    <rect x="446" y="48" width="16" height="294" rx="4" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="442" y="72" width="24" height="8" rx="3" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="454" cy="36" r="15" fill="url(#{{id}}-brass-ball)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="449" cy="31" r="4" fill="#FFFFFF" opacity="0.7"/>
  </g>

  <g id="{{id}}-mattress-base">
    <!-- Cream back pillows (clean base for any quilt's accent cushions) -->
    <path d="M 74 176 C 72 140 94 128 148 128 C 194 128 214 142 216 174 C 176 186 112 186 74 176 Z"
          fill="url(#{{id}}-pillow)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 206 168 C 208 134 236 120 302 120 C 374 120 402 134 408 168 C 362 182 252 182 206 168 Z"
          fill="url(#{{id}}-pillow)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 332 174 C 338 144 366 134 416 136 C 452 138 466 154 468 182 C 428 190 364 186 332 174 Z"
          fill="url(#{{id}}-pillow)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Plump ivory sheet & mattress base (no duplicate quilt) -->
    <path d="M 76 184 C 154 168 386 168 468 184 C 506 204 528 238 534 276 L 534 334 L 228 352 L 56 322 L 56 266 C 56 226 62 196 76 184 Z"
          fill="url(#{{id}}-cream-sheet)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Soft folded cotton sheet crease lines -->
    <path d="M 74 210 C 166 196 364 196 476 212" fill="none" stroke="#CBB088" stroke-width="1.8" opacity="0.75"/>
    <path d="M 72 316 L 232 344 L 528 326" fill="none" stroke="#BA9D73" stroke-width="2" opacity="0.65"/>
    <!-- Under-bed brass side rail -->
    <path d="M 68 322 L 236 356 L 236 368 L 68 334 Z" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>

  <g id="{{id}}-footboard">
    <!-- Front footboard brass spindles -->
    <rect x="274" y="294" width="8" height="72" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="316" y="294" width="8" height="72" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="358" y="294" width="8" height="72" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="400" y="294" width="8" height="72" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="442" y="294" width="8" height="72" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="484" y="294" width="8" height="72" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>

    <!-- Top & bottom horizontal brass footboard rails -->
    <rect x="240" y="290" width="294" height="10" rx="4" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="240" y="356" width="294" height="12" rx="4" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="252" y1="360" x2="522" y2="360" stroke="#FFF9D6" stroke-width="1.6" opacity="0.75"/>

    <!-- Front-left tall brass post & finials -->
    <rect x="228" y="216" width="17" height="184" rx="4" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="223" y="236" width="27" height="8" rx="3" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="223" y="354" width="27" height="9" rx="3" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="236.5" cy="204" r="15.5" fill="url(#{{id}}-brass-ball)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <circle cx="231" cy="199" r="4.2" fill="#FFFFFF" opacity="0.75"/>
    <ellipse cx="236.5" cy="402" rx="11" ry="6" fill="url(#{{id}}-brass-ball)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Front-right tall brass post & finials -->
    <rect x="528" y="220" width="17" height="174" rx="4" fill="url(#{{id}}-brass-v)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="523" y="240" width="27" height="8" rx="3" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="523" y="352" width="27" height="9" rx="3" fill="url(#{{id}}-brass-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="536.5" cy="208" r="15" fill="url(#{{id}}-brass-ball)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <circle cx="531" cy="203" r="4" fill="#FFFFFF" opacity="0.75"/>
    <ellipse cx="536.5" cy="396" rx="11" ry="6" fill="url(#{{id}}-brass-ball)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

const bedroomBedB: SvgAssetDef = {
  id: 'bedroom-bed-b',
  name: 'Blue spindle bed',
  ariaLabel: 'Painted cornflower-blue wooden spindle bed with hand-painted bluebell arch panels and cream pillows',
  viewBox: '0 0 580 424',
  anchor: { x: 290, y: 400 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-blue-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B9C8E2"/>
      <stop offset="40%" stop-color="#92A8CE"/>
      <stop offset="85%" stop-color="#7289B3"/>
      <stop offset="100%" stop-color="#586E96"/>
    </linearGradient>
    <linearGradient id="{{id}}-blue-post" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5E739B"/>
      <stop offset="30%" stop-color="#B2C4E1"/>
      <stop offset="56%" stop-color="#CFDDF0"/>
      <stop offset="85%" stop-color="#7A90B8"/>
      <stop offset="100%" stop-color="#4D6188"/>
    </linearGradient>
    <linearGradient id="{{id}}-panel-cream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF4E8"/>
      <stop offset="100%" stop-color="#E6DCCB"/>
    </linearGradient>
    <linearGradient id="{{id}}-cream-sheet" x1="0" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#FFFDF6"/>
      <stop offset="55%" stop-color="#F6E9D2"/>
      <stop offset="100%" stop-color="#DEC6A0"/>
    </linearGradient>
    <linearGradient id="{{id}}-pillow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFBF2"/>
      <stop offset="65%" stop-color="#F2E2C7"/>
      <stop offset="100%" stop-color="#D9C19B"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadows">
    ${castShadowEllipse(300, 396, 250, 22, 0.22)}
  </g>

  <g id="{{id}}-headboard">
    <!-- Arched painted wood headboard -->
    <path d="M 68 178 L 68 92 C 132 76 184 36 259 36 C 334 36 386 76 450 92 L 450 178 Z"
          fill="url(#{{id}}-blue-wood)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Inner cream scalloped floral medallion panel -->
    <path d="M 102 156 L 102 104 C 156 90 198 54 259 54 C 320 54 362 90 416 104 L 416 156 Z"
          fill="url(#{{id}}-panel-cream)" stroke="#6278A0" stroke-width="2"/>
    <path d="M 110 150 L 110 108 C 160 95 200 62 259 62 C 318 62 358 95 408 108 L 408 150 Z"
          fill="none" stroke="#9AAED1" stroke-width="1.3"/>
    <!-- Painted bluebell arch spray on headboard -->
    ${bluebellSprig(252, 108, 1.35, false)}
    ${bluebellSprig(266, 108, 1.35, true)}
    ${bluebellSprig(204, 124, 0.95, true)}
    ${bluebellSprig(314, 124, 0.95, false)}

    <!-- Back turned blue spindle posts -->
    <g id="{{id}}-back-posts">
      <rect x="54" y="54" width="20" height="304" rx="5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="64" cy="44" rx="14" ry="13" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="64" cy="70" rx="13" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="64" cy="100" rx="13" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="64" cy="130" rx="13" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

      <rect x="444" y="54" width="20" height="286" rx="5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="454" cy="44" rx="14" ry="13" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="454" cy="70" rx="13" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="454" cy="100" rx="13" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="454" cy="130" rx="13" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>
  </g>

  <g id="{{id}}-mattress-base">
    <!-- Matching cream back pillows & crisp ivory sheet -->
    <path d="M 74 176 C 72 140 94 128 148 128 C 194 128 214 142 216 174 C 176 186 112 186 74 176 Z"
          fill="url(#{{id}}-pillow)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 206 168 C 208 134 236 120 302 120 C 374 120 402 134 408 168 C 362 182 252 182 206 168 Z"
          fill="url(#{{id}}-pillow)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 332 174 C 338 144 366 134 416 136 C 452 138 466 154 468 182 C 428 190 364 186 332 174 Z"
          fill="url(#{{id}}-pillow)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <path d="M 76 184 C 154 168 386 168 468 184 C 506 204 528 238 534 276 L 534 334 L 228 352 L 56 322 L 56 266 C 56 226 62 196 76 184 Z"
          fill="url(#{{id}}-cream-sheet)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 74 210 C 166 196 364 196 476 212" fill="none" stroke="#CBB088" stroke-width="1.8" opacity="0.75"/>
    <!-- Painted blue wooden side rail -->
    <path d="M 68 322 L 234 352 L 234 368 L 68 338 Z" fill="url(#{{id}}-blue-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>

  <g id="{{id}}-footboard">
    <!-- Painted arched wooden footboard panel (sits cleanly below the quilt curve!) -->
    <path d="M 244 368 L 244 304 C 304 282 346 270 388 270 C 430 270 472 282 530 304 L 530 368 Z"
          fill="url(#{{id}}-blue-wood)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Moulded cream inner arch panel -->
    <path d="M 262 356 L 262 314 C 314 296 350 284 388 284 C 426 284 462 296 512 314 L 512 356 Z"
          fill="url(#{{id}}-panel-cream)" stroke="#6278A0" stroke-width="1.8"/>
    <!-- Painted bluebells on footboard -->
    ${bluebellSprig(384, 330, 1.25, false)}
    ${bluebellSprig(394, 330, 1.25, true)}
    ${bluebellSprig(336, 338, 0.85, true)}
    ${bluebellSprig(440, 338, 0.85, false)}
    <!-- Bottom bevelled skirting rail -->
    <rect x="242" y="356" width="290" height="14" rx="3" fill="url(#{{id}}-blue-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Front-left turned spindle post -->
    <rect x="226" y="226" width="22" height="172" rx="5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="237" cy="214" rx="15" ry="14" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="237" cy="242" rx="14" ry="6.5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="237" cy="272" rx="14" ry="6.5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="237" cy="302" rx="14" ry="6.5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="237" cy="399" rx="12" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Front-right turned spindle post -->
    <rect x="526" y="226" width="22" height="166" rx="5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="537" cy="214" rx="15" ry="14" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="537" cy="242" rx="14" ry="6.5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="537" cy="272" rx="14" ry="6.5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="537" cy="302" rx="14" ry="6.5" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="537" cy="394" rx="12" ry="6" fill="url(#{{id}}-blue-post)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

/* ---------- Pair 2: Bedside Lamps ---------- */

const bedroomBedsideA: SvgAssetDef = {
  id: 'bedroom-bedside-a',
  name: 'Pleated lamp',
  ariaLabel: 'Warm cream pleated bedside lamp on a turned golden brass base',
  viewBox: '0 0 260 300',
  anchor: { x: 130, y: 282 },
  subAnchorKey: 'right',
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#FFE082" stop-opacity="0.16"/>
      <stop offset="82%" stop-color="#FFE082" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE082" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-shade" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#E7CA8E"/>
      <stop offset="28%" stop-color="#FFF5D4"/>
      <stop offset="62%" stop-color="#FCE4A8"/>
      <stop offset="100%" stop-color="#D4AE6E"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9B6A18"/>
      <stop offset="32%" stop-color="#F7DB74"/>
      <stop offset="56%" stop-color="#FFF7C4"/>
      <stop offset="84%" stop-color="#CA8E25"/>
      <stop offset="100%" stop-color="#7D4E0E"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-ambient">
    <circle cx="130" cy="118" r="108" fill="url(#{{id}}-glow)"/>
  </g>

  <g id="{{id}}-base">
    <!-- Stepped round brass plinth -->
    <ellipse cx="130" cy="274" rx="50" ry="12" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="130" cy="266" rx="44" ry="10" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="130" cy="257" rx="31" ry="8" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Turned baluster stem -->
    <path d="M 118 254 C 110 236 106 218 118 206 C 122 192 120 176 122 162 L 138 162 C 140 176 138 192 142 206 C 154 218 150 236 142 254 Z"
          fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="130" cy="202" rx="15" ry="6" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="130" cy="172" rx="12" ry="5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>

  <g id="{{id}}-shade-body">
    <!-- Inner warm lit underside -->
    <ellipse cx="130" cy="160" rx="82" ry="12" fill="#FFE89E" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Tapered pleated shade -->
    <path d="M 80 48 L 180 48 L 214 158 C 186 168 74 168 46 158 Z"
          fill="url(#{{id}}-shade)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Pleat lines fanning from top to bottom -->
    <g stroke="#B89054" stroke-width="1.4" opacity="0.72">
      <line x1="90" y1="50" x2="66" y2="160"/>
      <line x1="101" y1="50" x2="86" y2="163"/>
      <line x1="112" y1="50" x2="106" y2="164"/>
      <line x1="124" y1="50" x2="124" y2="165"/>
      <line x1="136" y1="50" x2="142" y2="164"/>
      <line x1="148" y1="50" x2="160" y2="163"/>
      <line x1="160" y1="50" x2="178" y2="161"/>
      <line x1="170" y1="50" x2="196" y2="159"/>
    </g>
    <!-- Top and bottom braided trim bands -->
    <path d="M 79 48 C 102 44 158 44 181 48" fill="none" stroke="#C49448" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 48 156 C 84 166 176 166 212 156" fill="none" stroke="#C49448" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Brass finial -->
    <circle cx="130" cy="36" r="8" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="125" y="42" width="10" height="6" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>`,
};

const bedroomBedsideB: SvgAssetDef = {
  id: 'bedroom-bedside-b',
  name: 'Bluebell lamp',
  ariaLabel: 'Cream pottery lamp hand-painted with bluebells and a matching floral shade',
  viewBox: '0 0 260 300',
  anchor: { x: 130, y: 282 },
  subAnchorKey: 'left',
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF5C4" stop-opacity="0.48"/>
      <stop offset="54%" stop-color="#FFE69E" stop-opacity="0.14"/>
      <stop offset="82%" stop-color="#FFE69E" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE69E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-pottery" cx="36%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="52%" stop-color="#F6EBD8"/>
      <stop offset="86%" stop-color="#DECAB0"/>
      <stop offset="100%" stop-color="#BEA385"/>
    </radialGradient>
    <linearGradient id="{{id}}-shade" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#E7D6BA"/>
      <stop offset="32%" stop-color="#FFF8E8"/>
      <stop offset="68%" stop-color="#F7E8CC"/>
      <stop offset="100%" stop-color="#D4BD9A"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A6918"/>
      <stop offset="45%" stop-color="#F6D872"/>
      <stop offset="100%" stop-color="#8A5A12"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-ambient">
    <circle cx="130" cy="112" r="102" fill="url(#{{id}}-glow)"/>
  </g>

  <g id="{{id}}-ceramic-base">
    <!-- Glazed round ceramic ginger-jar base -->
    <ellipse cx="130" cy="276" rx="34" ry="8" fill="#8C623A" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 102 272 C 74 256 68 220 82 194 C 92 176 108 168 114 162 L 146 162 C 152 168 168 176 178 194 C 192 220 186 256 158 272 Z"
          fill="url(#{{id}}-pottery)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Hand-painted bluebell garland on pottery belly -->
    ${bluebellSprig(112, 232, 1.05, true)}
    ${bluebellSprig(146, 232, 1.05, false)}
    ${bluebellSprig(130, 214, 0.85, false)}
    <!-- Brass collar & wooden base ring -->
    <ellipse cx="130" cy="162" rx="22" ry="6" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Soft ceramic glaze sheen -->
    <ellipse cx="102" cy="204" rx="10" ry="20" transform="rotate(-18 102 204)" fill="#FFFFFF" opacity="0.45"/>
  </g>

  <g id="{{id}}-shade-body">
    <ellipse cx="130" cy="146" rx="80" ry="12" fill="#FFF0C2" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 84 44 L 176 44 L 210 144 C 180 154 80 154 50 144 Z"
          fill="url(#{{id}}-shade)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Painted bluebell leafy vine wreath around shade -->
    <path d="M 68 116 C 98 104 122 118 148 112 C 170 108 184 114 196 118" fill="none" stroke="#688850" stroke-width="1.8" stroke-linecap="round"/>
    ${bluebellSprig(94, 114, 0.72, true)}
    ${bluebellSprig(130, 110, 0.78, false)}
    ${bluebellSprig(166, 114, 0.72, false)}
    <!-- Blue trim edging on shade -->
    <path d="M 83 45 C 106 41 154 41 177 45" fill="none" stroke="#6B83B8" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M 52 143 C 86 153 174 153 208 143" fill="none" stroke="#6B83B8" stroke-width="3.8" stroke-linecap="round"/>
    <!-- Brass top knob -->
    <circle cx="130" cy="34" r="7.5" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

/* ---------- Pair 3: Bed Linen / Quilts (designed to drape cleanly on EITHER bed frame!) ---------- */

const bedroomLinenA: SvgAssetDef = {
  id: 'bedroom-linen-a',
  name: 'Rose quilt',
  ariaLabel: 'Crimson and cream patchwork rose quilt with matching embroidered pillows',
  viewBox: '0 0 492 248',
  anchor: { x: 246, y: 224 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-quilt-shade" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0%" stop-color="#3E1E16" stop-opacity="0.22"/>
      <stop offset="28%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="72%" stop-color="#FFF5DE" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#4B2218" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="{{id}}-crimson-pillow" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#DF5F5A"/>
      <stop offset="55%" stop-color="#BC3B38"/>
      <stop offset="100%" stop-color="#8B2423"/>
    </linearGradient>
    <linearGradient id="{{id}}-cream-pillow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF6"/>
      <stop offset="75%" stop-color="#F3E4CB"/>
      <stop offset="100%" stop-color="#DEC6A1"/>
    </linearGradient>
    <clipPath id="{{id}}-quilt-clip">
      <!-- Curves warmly down left side and tucks cleanly above the footboard arch across the front -->
      <path d="M 86 92 C 154 74 348 74 426 94 C 458 106 476 128 480 162 L 478 172 C 424 150 384 140 342 140 C 296 140 254 152 198 174 L 184 178 L 180 226 C 148 238 72 222 22 198 C 12 164 26 112 86 92 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-accent-pillows">
    <!-- Embroidered rose cream front pillow -->
    <path d="M 90 92 C 88 52 106 34 166 34 C 218 34 236 50 236 86 C 194 98 128 100 90 92 Z"
          fill="url(#{{id}}-cream-pillow)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    ${roseMotif(142, 66, 0.9)}
    ${roseMotif(186, 68, 0.72)}
    <path d="M 100 44 C 134 38 190 38 224 44" fill="none" stroke="#C89E7A" stroke-width="1.2" stroke-dasharray="4 3"/>

    <!-- Quilted crimson square cushion -->
    <path d="M 224 88 C 228 48 242 36 296 36 C 344 36 358 48 364 88 C 324 96 262 96 224 88 Z"
          fill="url(#{{id}}-crimson-pillow)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <path d="M 244 46 L 284 86 M 278 44 L 318 86 M 312 44 L 348 82 M 242 80 L 280 44 M 276 84 L 316 44 M 312 84 L 346 50"
          stroke="#F09A92" stroke-width="1" opacity="0.55"/>
  </g>

  <g id="{{id}}-patchwork-quilt">
    <g clip-path="url(#{{id}}-quilt-clip)">
      <!-- Cream base fabric -->
      <rect x="8" y="68" width="480" height="175" fill="#F8EBD4"/>
      <!-- Checkerboard patchwork squares following gentle bed drape -->
      <!-- Row 1 (top mattress) -->
      <polygon points="74,80 144,76 132,126 56,132" fill="#C7423F" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="144,76 218,74 214,124 132,126" fill="#FBF1DD" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="218,74 294,75 294,124 214,124" fill="#C7423F" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="294,75 368,78 374,126 294,124" fill="#FBF1DD" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="368,78 446,92 460,136 374,126" fill="#C7423F" stroke="${PALETTE.ink}" stroke-width="1.3"/>

      <!-- Row 2 (mid drape & front) -->
      <polygon points="56,132 132,126 116,184 26,186" fill="#FBF1DD" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="132,126 214,124 202,180 116,184" fill="#BE3A38" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="214,124 294,124 296,178 202,180" fill="#FBF1DD" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="294,124 374,126 382,178 296,178" fill="#C7423F" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="374,126 460,136 482,182 382,178" fill="#FBF1DD" stroke="${PALETTE.ink}" stroke-width="1.3"/>

      <!-- Row 3 (hanging left side skirt) -->
      <polygon points="26,186 116,184 104,234 14,218" fill="#B83635" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <polygon points="116,184 196,180 186,234 104,234" fill="#F8EAD0" stroke="${PALETTE.ink}" stroke-width="1.3"/>

      <!-- Floral rosebuds stitched into cream & red squares -->
      ${roseMotif(174, 100, 1.0)}
      ${roseMotif(332, 101, 1.0)}
      ${roseMotif(82, 156, 0.95)}
      ${roseMotif(252, 146, 0.92)}
      ${roseMotif(418, 152, 0.85)}
      ${roseMotif(146, 206, 0.9)}
      <!-- Subtle gold diamond quilting stitches inside crimson squares -->
      <g stroke="#F2AE9E" stroke-width="1" opacity="0.65" fill="none">
        <path d="M 88 94 L 106 114 M 118 92 L 94 118"/>
        <path d="M 244 88 L 268 114 M 272 88 L 244 114"/>
        <path d="M 158 140 L 182 164 M 184 140 L 156 166"/>
        <path d="M 322 138 L 348 160 M 350 138 L 322 160"/>
      </g>
      <!-- Soft 3D drapery shading across quilt folds -->
      <rect x="8" y="68" width="480" height="175" fill="url(#{{id}}-quilt-shade)"/>
    </g>

    <!-- Crisp scalloped quilted binding outline -->
    <path d="M 86 92 C 154 74 348 74 426 94 C 458 106 476 128 480 162 L 478 172 C 424 150 384 140 342 140 C 296 140 254 152 198 174 L 184 178 L 180 226 C 148 238 72 222 22 198 C 12 164 26 112 86 92 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Folded cream top turn-down sheet rim -->
    <path d="M 78 96 C 158 76 346 76 432 98" fill="none" stroke="#FFFDF5" stroke-width="5" stroke-linecap="round"/>
    <path d="M 78 96 C 158 76 346 76 432 98" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linecap="round"/>
  </g>`,
};

const bedroomLinenB: SvgAssetDef = {
  id: 'bedroom-linen-b',
  name: 'Blue striped quilt',
  ariaLabel: 'Cornflower-blue and cream striped cottage quilt with bluebell embroidered pillows',
  viewBox: '0 0 492 248',
  anchor: { x: 246, y: 224 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-quilt-shade" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0%" stop-color="#27324F" stop-opacity="0.22"/>
      <stop offset="30%" stop-color="#FFFFFF" stop-opacity="0.1"/>
      <stop offset="72%" stop-color="#FFF7E4" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#2A3554" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="{{id}}-blue-pillow" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#96A8D6"/>
      <stop offset="55%" stop-color="#7689BD"/>
      <stop offset="100%" stop-color="#56699B"/>
    </linearGradient>
    <linearGradient id="{{id}}-cream-pillow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="75%" stop-color="#F2E6D2"/>
      <stop offset="100%" stop-color="#DCC7A8"/>
    </linearGradient>
    <clipPath id="{{id}}-quilt-clip">
      <path d="M 86 92 C 154 74 348 74 426 94 C 458 106 476 128 480 162 L 478 172 C 424 150 384 140 342 140 C 296 140 254 152 198 174 L 184 178 L 180 226 C 148 238 72 222 22 198 C 12 164 26 112 86 92 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-accent-pillows">
    <!-- Embroidered bluebell cream pillow -->
    <path d="M 90 92 C 88 52 106 34 166 34 C 218 34 236 50 236 86 C 194 98 128 100 90 92 Z"
          fill="url(#{{id}}-cream-pillow)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    ${bluebellSprig(156, 72, 1.05, false)}
    ${bluebellSprig(168, 72, 0.95, true)}
    <!-- Cornflower textured accent cushion -->
    <path d="M 224 88 C 228 48 242 36 296 36 C 344 36 358 48 364 88 C 324 96 262 96 224 88 Z"
          fill="url(#{{id}}-blue-pillow)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <path d="M 240 50 L 348 50 M 236 62 L 352 62 M 236 74 L 354 74" stroke="#C5D2EE" stroke-width="1.2" opacity="0.55" stroke-dasharray="5 3"/>
  </g>

  <g id="{{id}}-striped-quilt">
    <g clip-path="url(#{{id}}-quilt-clip)">
      <!-- Warm cream base linen -->
      <rect x="8" y="68" width="480" height="175" fill="#FBF3E4"/>
      <!-- Cornflower-blue woven vertical mattress stripes following perspective drape -->
      <path d="M 66 84 C 48 118 34 156 26 206 L 54 214 C 62 162 76 122 94 82 Z" fill="#8298CB"/>
      <path d="M 118 78 C 100 118 86 164 78 226 L 108 232 C 118 168 130 120 148 76 Z" fill="#8298CB"/>
      <path d="M 174 74 C 162 118 152 168 144 234 L 176 234 C 184 166 192 118 204 74 Z" fill="#8298CB"/>
      <path d="M 234 74 L 228 176 L 260 174 L 264 74 Z" fill="#8298CB"/>
      <path d="M 294 74 L 296 166 L 328 162 L 324 76 Z" fill="#8298CB"/>
      <path d="M 354 76 L 366 164 L 398 168 L 384 80 Z" fill="#8298CB"/>
      <path d="M 412 86 L 434 172 L 466 178 L 440 94 Z" fill="#8298CB"/>
      <!-- Thin secondary ticking pinstripes -->
      <g stroke="#5F76AD" stroke-width="1.2" opacity="0.55">
        <path d="M 104 80 C 86 120 72 164 64 220" fill="none"/>
        <path d="M 160 76 C 148 120 138 168 130 232" fill="none"/>
        <path d="M 218 74 L 214 176" fill="none"/>
        <path d="M 278 74 L 280 166" fill="none"/>
        <path d="M 340 76 L 348 160" fill="none"/>
        <path d="M 398 82 L 418 168" fill="none"/>
      </g>
      <!-- Tiny delicate woven bluebell sprigs on left hanging hem -->
      ${bluebellSprig(130, 202, 0.75, false)}
      ${bluebellSprig(276, 128, 0.65, true)}
      <!-- Soft 3D drapery shading -->
      <rect x="8" y="68" width="480" height="175" fill="url(#{{id}}-quilt-shade)"/>
    </g>

    <!-- Piped blue edge outline -->
    <path d="M 86 92 C 154 74 348 74 426 94 C 458 106 476 128 480 162 L 478 172 C 424 150 384 140 342 140 C 296 140 254 152 198 174 L 184 178 L 180 226 C 148 238 72 222 22 198 C 12 164 26 112 86 92 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Folded cream top turn-down border -->
    <path d="M 78 96 C 158 76 346 76 432 98" fill="none" stroke="#FFFDF6" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M 78 96 C 158 76 346 76 432 98" fill="none" stroke="#6E84B8" stroke-width="2" stroke-linecap="round"/>
  </g>`,
};

/* ---------- Supporting Assets (Wallpapers, Floors, Curtains, Pictures, Nightstands, Vase, Rugs) ---------- */

const bedroomWallRose: SvgAssetDef = {
  id: 'bedroom-wall-rose',
  name: 'Dusty rose cottage wall',
  ariaLabel: 'Warm dusty-rose plaster bedroom wallpaper with soft sunlit paper warmth',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0%" stop-color="#C98A82"/>
      <stop offset="42%" stop-color="#D79F96"/>
      <stop offset="82%" stop-color="#CFA094"/>
      <stop offset="100%" stop-color="#B5756E"/>
    </linearGradient>
    <radialGradient id="{{id}}-warmth" cx="68%" cy="32%" r="58%">
      <stop offset="0%" stop-color="#FCE0C4" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FCE0C4" stop-opacity="0"/>
    </radialGradient>
    <pattern id="{{id}}-dots" width="44" height="44" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.4" fill="#F2CFC6" opacity="0.28"/>
      <circle cx="34" cy="34" r="1.4" fill="#F2CFC6" opacity="0.28"/>
      <path d="M 32 10 L 36 14 M 36 10 L 32 14" stroke="#A6655F" stroke-width="0.9" opacity="0.2"/>
    </pattern>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-dots)"/>
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-warmth)"/>
    <!-- Subtle dado/chair rail line -->
    <line x1="0" y1="436" x2="872" y2="436" stroke="#9B5E58" stroke-width="2" opacity="0.35"/>
  </g>`,
};

const bedroomWallBluebell: SvgAssetDef = {
  id: 'bedroom-wall-bluebell',
  name: 'Bluebell mist wall',
  ariaLabel: 'Soft periwinkle-blue cottage plaster wallpaper with diagonal morning sunbeams',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.5">
      <stop offset="0%" stop-color="#96A1B9"/>
      <stop offset="48%" stop-color="#B2BCCF"/>
      <stop offset="100%" stop-color="#9BA7C0"/>
    </linearGradient>
    <linearGradient id="{{id}}-beam" x1="1" y1="0" x2="0.2" y2="0.85">
      <stop offset="0%" stop-color="#FFF5D4" stop-opacity="0.42"/>
      <stop offset="65%" stop-color="#FFF5D4" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFF5D4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <!-- Soft diagonal morning sunbeams from upper right -->
    <polygon points="620,0 872,0 872,185 520,410 460,340" fill="url(#{{id}}-beam)"/>
    <polygon points="720,0 872,0 872,320 650,480 600,420" fill="url(#{{id}}-beam)" opacity="0.7"/>
    <line x1="0" y1="436" x2="872" y2="436" stroke="#768199" stroke-width="2" opacity="0.35"/>
  </g>`,
};

const bedroomFloorOak: SvgAssetDef = {
  id: 'bedroom-floor-oak',
  name: 'Honey oak bedroom planks',
  ariaLabel: 'Warm honey-oak bedroom floorboards with skirting board',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'oak'),
};

const bedroomFloorPale: SvgAssetDef = {
  id: 'bedroom-floor-pale',
  name: 'Sunlit pine bedroom planks',
  ariaLabel: 'Light honey-pine cottage floorboards with skirting board',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'pale'),
};

const bedroomCurtainRose: SvgAssetDef = {
  id: 'bedroom-curtain-rose',
  name: 'Rose floral & velvet drapes',
  ariaLabel: 'Pink floral chintz curtains tied beside the arched window and a deep burgundy velvet drape on the right',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-chintz" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D9A89B"/>
      <stop offset="35%" stop-color="#FBF0DF"/>
      <stop offset="72%" stop-color="#F2DFC9"/>
      <stop offset="100%" stop-color="#C99287"/>
    </linearGradient>
    <linearGradient id="{{id}}-crimson" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7C2023"/>
      <stop offset="38%" stop-color="#B83B3D"/>
      <stop offset="70%" stop-color="#9B2B2D"/>
      <stop offset="100%" stop-color="#61171A"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-left-floral-drapes">
    <!-- Left curtain panel gathered at tieback -->
    <path d="M 64 78 L 154 78 C 148 166 132 246 112 332 C 134 402 142 496 144 612 C 122 624 88 626 64 618 Z"
          fill="url(#{{id}}-chintz)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Vertical drapery folds -->
    <path d="M 88 86 C 92 178 96 254 88 334 C 98 418 104 510 100 618" fill="none" stroke="#B67C74" stroke-width="1.6" opacity="0.7"/>
    <path d="M 118 84 C 118 176 112 252 102 330 C 116 414 124 504 124 615" fill="none" stroke="#B67C74" stroke-width="1.6" opacity="0.7"/>
    <!-- Rose print motifs on left drape -->
    ${roseMotif(92, 162, 0.85)}
    ${roseMotif(116, 232, 0.8)}
    ${roseMotif(84, 286, 0.8)}
    ${roseMotif(92, 412, 0.9)}
    ${roseMotif(114, 492, 0.88)}
    ${roseMotif(90, 566, 0.9)}
    <!-- Rose tieback band -->
    <path d="M 64 328 Q 92 342 118 326 L 116 344 Q 90 358 64 344 Z" fill="#D45858" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Right-side of window floral curtain panel -->
    <path d="M 176 78 L 284 78 L 278 268 C 266 300 256 322 258 340 C 276 412 284 484 282 590 C 260 600 242 598 228 588 C 228 486 226 404 236 336 C 216 258 188 176 176 78 Z"
          fill="url(#{{id}}-chintz)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 218 84 C 226 178 240 256 248 334 C 254 416 258 496 256 592" fill="none" stroke="#B67C74" stroke-width="1.6" opacity="0.7"/>
    ${roseMotif(232, 152, 0.85)}
    ${roseMotif(252, 224, 0.82)}
    ${roseMotif(256, 424, 0.88)}
    <!-- Tieback -->
    <path d="M 232 328 Q 254 342 276 328 L 274 344 Q 254 358 234 342 Z" fill="#D45858" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>

  <g id="{{id}}-right-velvet-drape">
    <!-- Rich burgundy velvet canopy drape framing right side -->
    <path d="M 738 74 L 936 74 L 936 534 C 896 542 848 538 824 514 C 818 418 814 334 794 260 C 770 190 752 130 738 74 Z"
          fill="url(#{{id}}-crimson)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 782 80 C 804 176 828 286 842 522" fill="none" stroke="#5A1316" stroke-width="2.2" opacity="0.7"/>
    <path d="M 824 78 C 846 184 868 298 876 532" fill="none" stroke="#D85B5B" stroke-width="2" opacity="0.45"/>
    <path d="M 868 78 C 884 196 900 318 906 534" fill="none" stroke="#5A1316" stroke-width="2.2" opacity="0.7"/>
    <path d="M 906 78 C 916 208 924 330 926 532" fill="none" stroke="#D85B5B" stroke-width="1.6" opacity="0.4"/>
  </g>`,
};

const bedroomCurtainBluebell: SvgAssetDef = {
  id: 'bedroom-curtain-bluebell',
  name: 'Bluebell tied drapes',
  ariaLabel: 'Pale cornflower-blue curtains with bluebell prints tied back with soft ribbon bows',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-fabric" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9EAEC9"/>
      <stop offset="35%" stop-color="#E7EDF7"/>
      <stop offset="72%" stop-color="#D2DDF0"/>
      <stop offset="100%" stop-color="#96A7C6"/>
    </linearGradient>
    <linearGradient id="{{id}}-ribbon" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#95AAD8"/>
      <stop offset="100%" stop-color="#6A7FB3"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-bluebell-drapes">
    <!-- Left tied panel -->
    <path d="M 64 78 L 154 78 C 148 166 130 248 110 330 C 132 406 140 500 142 612 C 118 624 88 626 64 618 Z"
          fill="url(#{{id}}-fabric)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 90 86 C 94 176 96 254 88 332 C 98 418 104 510 100 618" fill="none" stroke="#7A8EB3" stroke-width="1.6" opacity="0.65"/>
    ${bluebellSprig(94, 174, 0.88, false)}
    ${bluebellSprig(112, 248, 0.82, true)}
    ${bluebellSprig(96, 424, 0.92, false)}
    ${bluebellSprig(110, 524, 0.88, true)}
    <!-- Ribbon tieback with bow -->
    <path d="M 64 326 Q 90 340 116 326 L 114 342 Q 90 356 64 342 Z" fill="url(#{{id}}-ribbon)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 102 334 C 116 320 126 326 122 338 C 126 350 114 352 102 338 Z" fill="url(#{{id}}-ribbon)" stroke="${PALETTE.ink}" stroke-width="1.5"/>

    <!-- Right-side of window tied panel -->
    <path d="M 176 78 L 282 78 L 278 268 C 266 300 256 322 258 340 C 276 410 282 484 280 584 C 258 594 240 592 226 582 C 228 482 226 402 236 334 C 216 258 188 176 176 78 Z"
          fill="url(#{{id}}-fabric)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 218 84 C 226 178 240 256 248 334 C 254 416 258 494 256 586" fill="none" stroke="#7A8EB3" stroke-width="1.6" opacity="0.65"/>
    ${bluebellSprig(234, 166, 0.88, true)}
    ${bluebellSprig(252, 236, 0.82, false)}
    ${bluebellSprig(254, 434, 0.9, false)}
    <!-- Ribbon tieback -->
    <path d="M 232 326 Q 254 340 276 326 L 274 342 Q 254 356 234 342 Z" fill="url(#{{id}}-ribbon)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
};

const bedroomPictureLandscape: SvgAssetDef = {
  id: 'bedroom-picture-landscape',
  name: 'Sunset valley painting',
  ariaLabel: 'Ornate gold-framed vintage landscape painting of rolling sunset hills and mountains',
  viewBox: '0 0 280 180',
  anchor: { x: 140, y: 90 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-frame" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7DC76"/>
      <stop offset="45%" stop-color="#D79E35"/>
      <stop offset="100%" stop-color="#97631A"/>
    </linearGradient>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B9CBE2"/>
      <stop offset="55%" stop-color="#F4DAB0"/>
      <stop offset="100%" stop-color="#F3B892"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-painting">
    <!-- Cast wall shadow -->
    <rect x="16" y="18" width="252" height="152" rx="8" fill="${PALETTE.inkDark}" opacity="0.2"/>
    <!-- Ornate carved gold frame -->
    <rect x="10" y="10" width="260" height="156" rx="7" fill="url(#{{id}}-frame)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="22" y="22" width="236" height="132" rx="3" fill="#B57E22" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Decorative corner scrolls -->
    <circle cx="16" cy="16" r="5" fill="#FFF3B8" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <circle cx="264" cy="16" r="5" fill="#FFF3B8" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <circle cx="16" cy="160" r="5" fill="#FFF3B8" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <circle cx="264" cy="160" r="5" fill="#FFF3B8" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <!-- Landscape canvas -->
    <rect x="28" y="28" width="224" height="120" fill="url(#{{id}}-sky)"/>
    <!-- Clouds -->
    <path d="M 48 64 C 60 52 84 54 94 64 C 106 58 124 62 130 72 L 42 72 Z" fill="#FFF8E8" opacity="0.82"/>
    <path d="M 156 58 C 170 46 196 46 212 58 C 224 52 240 58 246 66 L 148 66 Z" fill="#FFF5DE" opacity="0.78"/>
    <!-- Distant blue mountains -->
    <path d="M 28 106 L 78 86 L 122 96 L 172 72 L 214 84 L 252 68 L 252 148 L 28 148 Z" fill="#7D88A8"/>
    <!-- Mid sunlit meadows -->
    <path d="M 28 118 Q 84 98 142 114 Q 198 102 252 116 L 252 148 L 28 148 Z" fill="#7E9E56"/>
    <!-- Foreground golden-pink wildflower field -->
    <path d="M 28 130 Q 108 122 180 132 Q 222 136 252 128 L 252 148 L 28 148 Z" fill="#D69464"/>
    <path d="M 46 122 C 50 104 64 104 68 122 Z" fill="#4E6F36"/>
    <path d="M 192 120 C 198 100 214 100 218 120 Z" fill="#4A6B34"/>
    <rect x="28" y="28" width="224" height="120" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>`,
};

const bedroomPictureBluebells: SvgAssetDef = {
  id: 'bedroom-picture-bluebells',
  name: 'Woodland bluebells painting',
  ariaLabel: 'Carved gold-framed painting of sunlit forest trees and wild bluebells',
  viewBox: '0 0 280 180',
  anchor: { x: 140, y: 90 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-frame" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7DC76"/>
      <stop offset="45%" stop-color="#D79E35"/>
      <stop offset="100%" stop-color="#97631A"/>
    </linearGradient>
    <linearGradient id="{{id}}-glade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D7E69E"/>
      <stop offset="55%" stop-color="#99BC6A"/>
      <stop offset="100%" stop-color="#5B7C44"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-painting">
    <rect x="16" y="18" width="252" height="152" rx="8" fill="${PALETTE.inkDark}" opacity="0.2"/>
    <rect x="10" y="10" width="260" height="156" rx="7" fill="url(#{{id}}-frame)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="22" y="22" width="236" height="132" rx="3" fill="#B57E22" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="28" y="28" width="224" height="120" fill="url(#{{id}}-glade)"/>
    <!-- Woodland tree trunks & sunlit canopy -->
    <rect x="52" y="28" width="12" height="94" fill="#7D5E46" opacity="0.72"/>
    <rect x="92" y="28" width="9" height="86" fill="#8C6E54" opacity="0.65"/>
    <rect x="208" y="28" width="14" height="98" fill="#73553E" opacity="0.74"/>
    <ellipse cx="140" cy="40" rx="108" ry="26" fill="#6F9A48" opacity="0.55"/>
    <!-- Carpet of woodland bluebells -->
    <path d="M 28 118 Q 140 104 252 118 L 252 148 L 28 148 Z" fill="#5D74AA" opacity="0.68"/>
    ${bluebellSprig(76, 126, 1.1, false)}
    ${bluebellSprig(132, 118, 1.35, true)}
    ${bluebellSprig(186, 116, 1.55, false)}
    ${bluebellSprig(224, 126, 1.05, true)}
    <rect x="28" y="28" width="224" height="120" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>`,
};

const bedroomNightstandCherry: SvgAssetDef = {
  id: 'bedroom-nightstand-cherry',
  name: 'Cherrywood nightstand',
  ariaLabel: 'Warm cherrywood two-drawer bedside nightstand with brass knobs',
  viewBox: '0 0 210 210',
  anchor: { x: 105, y: 196 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-wood" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#9A5B32"/>
      <stop offset="35%" stop-color="#C8814B"/>
      <stop offset="78%" stop-color="#B16D3C"/>
      <stop offset="100%" stop-color="#7B4320"/>
    </linearGradient>
    <linearGradient id="{{id}}-top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E1A068"/>
      <stop offset="100%" stop-color="#A66134"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(105, 194, 82, 11, 0.24)}
  </g>
  <g id="{{id}}-cabinet">
    <!-- Legs -->
    <rect x="30" y="148" width="14" height="46" rx="3" fill="#8C4F28" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="166" y="148" width="14" height="46" rx="3" fill="#7D4320" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="52" y="150" width="11" height="32" rx="2" fill="#6D391A" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="147" y="150" width="11" height="32" rx="2" fill="#6D391A" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Body box -->
    <rect x="26" y="34" width="158" height="122" rx="4" fill="url(#{{id}}-wood)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Top overhang tabletop -->
    <path d="M 14 26 L 196 26 L 192 40 L 18 40 Z" fill="url(#{{id}}-top)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="22" y1="31" x2="188" y2="31" stroke="#F4C592" stroke-width="1.8" opacity="0.75"/>
    <!-- Two framed drawers -->
    <rect x="42" y="50" width="126" height="42" rx="3" fill="#BC7541" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="48" y="56" width="114" height="30" rx="2" fill="none" stroke="#8C4F27" stroke-width="1.2"/>
    <circle cx="105" cy="71" r="6.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <rect x="42" y="102" width="126" height="42" rx="3" fill="#B56E3B" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <rect x="48" y="108" width="114" height="30" rx="2" fill="none" stroke="#8C4F27" stroke-width="1.2"/>
    <circle cx="105" cy="123" r="6.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
};

const bedroomNightstandBlue: SvgAssetDef = {
  id: 'bedroom-nightstand-blue',
  name: 'Bluebell painted nightstand',
  ariaLabel: 'Painted pale-blue two-drawer cottage nightstand decorated with white botanical motifs',
  viewBox: '0 0 210 210',
  anchor: { x: 105, y: 196 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-paint" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#768CB2"/>
      <stop offset="35%" stop-color="#A1B5D6"/>
      <stop offset="78%" stop-color="#8DA2C5"/>
      <stop offset="100%" stop-color="#64789C"/>
    </linearGradient>
    <linearGradient id="{{id}}-top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C4D4EB"/>
      <stop offset="100%" stop-color="#879CBF"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(105, 194, 82, 11, 0.24)}
  </g>
  <g id="{{id}}-cabinet">
    <rect x="30" y="148" width="14" height="46" rx="3" fill="#6F84AA" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="166" y="148" width="14" height="46" rx="3" fill="#617599" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="52" y="150" width="11" height="32" rx="2" fill="#54678A" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="147" y="150" width="11" height="32" rx="2" fill="#54678A" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="26" y="34" width="158" height="122" rx="4" fill="url(#{{id}}-paint)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 14 26 L 196 26 L 192 40 L 18 40 Z" fill="url(#{{id}}-top)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="22" y1="31" x2="188" y2="31" stroke="#E5EEF9" stroke-width="1.8" opacity="0.8"/>

    <!-- Two painted drawers with delicate cream leaf flourishes -->
    <rect x="42" y="50" width="126" height="42" rx="3" fill="#92A7CB" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <path d="M 60 71 Q 74 62 88 71 Q 74 80 60 71 M 150 71 Q 136 62 122 71 Q 136 80 150 71" fill="#F8F0DF" opacity="0.85"/>
    <circle cx="105" cy="71" r="6.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <rect x="42" y="102" width="126" height="42" rx="3" fill="#899EC3" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <path d="M 60 123 Q 74 114 88 123 Q 74 132 60 123 M 150 123 Q 136 114 122 123 Q 136 132 150 123" fill="#F8F0DF" opacity="0.85"/>
    <circle cx="105" cy="123" r="6.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
};

const bedroomRosesVase: SvgAssetDef = {
  id: 'bedroom-roses-vase',
  name: 'Pink roses glass vase',
  ariaLabel: 'Clear glass pitcher filled with lush pink garden roses and green leaves',
  viewBox: '0 0 180 200',
  anchor: { x: 90, y: 186 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-glass" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="45%" stop-color="#DCEAE7" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#9BB6B0" stop-opacity="0.72"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-leaves">
    <path d="M 38 92 C 26 72 44 52 68 68 C 60 84 48 92 38 92 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <path d="M 142 92 C 154 72 136 52 112 68 C 120 84 132 92 142 92 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <path d="M 74 44 C 78 24 102 24 106 44 C 96 52 84 52 74 44 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <path d="M 48 112 C 30 102 32 82 54 88 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <path d="M 132 112 C 150 102 148 82 126 88 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
  </g>
  <g id="{{id}}-glass-vase">
    <!-- Stems inside water -->
    <line x1="78" y1="108" x2="88" y2="174" stroke="#4D7538" stroke-width="3"/>
    <line x1="94" y1="104" x2="90" y2="176" stroke="#3F652C" stroke-width="3"/>
    <line x1="106" y1="108" x2="96" y2="174" stroke="#5A8340" stroke-width="3"/>
    <!-- Rounded glass bulb -->
    <path d="M 72 112 C 48 126 44 166 64 184 L 116 184 C 136 166 132 126 108 112 Z"
          fill="url(#{{id}}-glass)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <ellipse cx="90" cy="184" rx="28" ry="6" fill="#C4D8D4" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Water line & glass shine -->
    <ellipse cx="90" cy="144" rx="34" ry="7" fill="#C9E2DC" opacity="0.5"/>
    <path d="M 64 132 C 58 148 60 164 68 174" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
  </g>
  <g id="{{id}}-roses">
    ${roseMotif(62, 74, 1.5)}
    ${roseMotif(118, 74, 1.5)}
    ${roseMotif(90, 54, 1.65)}
    ${roseMotif(76, 94, 1.45)}
    ${roseMotif(106, 94, 1.45)}
    ${roseMotif(90, 78, 1.6)}
  </g>`,
};

const bedroomRightStand: SvgAssetDef = {
  id: 'bedroom-right-stand',
  name: 'Oak bedside table',
  ariaLabel: 'Compact warm honey-oak right-hand bedside table standing in front of the drape',
  viewBox: '0 0 136 146',
  anchor: { x: 68, y: 138 },
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(68, 138, 54, 7, 0.24)}
  </g>
  <g id="{{id}}-stand">
    <!-- Turned timber legs resting on floorboards -->
    <rect x="18" y="22" width="13" height="116" rx="2" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="105" y="22" width="13" height="116" rx="2" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Cabinet box with framed bedside drawer & brass pull -->
    <rect x="26" y="22" width="84" height="94" fill="#9A6030" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="34" y="34" width="68" height="36" rx="2" fill="#B5753C" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="68" cy="52" r="4.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <rect x="34" y="78" width="68" height="28" rx="2" fill="#A86934" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <!-- Bevelled wooden tabletop surface (y=6..24, sits in front of curtain & supports lamps flush!) -->
    <polygon points="10,6 126,6 132,18 4,18" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="4" y="16" width="128" height="10" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="12" y1="20" x2="124" y2="20" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.78"/>
  </g>`,
};

const bedroomTabletopDoily: SvgAssetDef = {
  id: 'bedroom-tabletop-doily',
  name: 'Cream lace nightstand doily',
  ariaLabel: 'Delicate cream scalloped lace doily mat resting flat on the bedside nightstand',
  viewBox: '0 0 180 200',
  anchor: { x: 90, y: 186 },
  subAnchorKey: 'lampBase',
  group: 'room-support',
  body: `
  <g id="{{id}}-doily">
    <ellipse cx="90" cy="184" rx="54" ry="8" fill="#FAF2E2" stroke="#C4B094" stroke-width="1.6"/>
    <ellipse cx="90" cy="184" rx="44" ry="5.5" fill="none" stroke="#DFCBB0" stroke-width="1.2" stroke-dasharray="4 3"/>
  </g>`,
};

const bedroomRugRose: SvgAssetDef = {
  id: 'bedroom-rug-rose',
  name: 'Rose runner rug',
  ariaLabel: 'Rectangular crimson and cream woven floral bedroom runner rug',
  viewBox: '0 0 680 140',
  anchor: { x: 340, y: 72 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-runner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B94142"/>
      <stop offset="50%" stop-color="#D15654"/>
      <stop offset="100%" stop-color="#9A2F33"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-rug">
    <!-- Subtle floor shadow -->
    <polygon points="48,26 632,26 664,122 16,122" fill="${PALETTE.inkDark}" opacity="0.2"/>
    <!-- Cream woven border -->
    <polygon points="52,20 628,20 658,116 22,116" fill="#F5E4C8" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Inner crimson field -->
    <polygon points="68,32 612,32 636,104 44,104" fill="url(#{{id}}-runner)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Inner gold decorative trim -->
    <polygon points="82,42 598,42 616,94 64,94" fill="none" stroke="#F4DFB4" stroke-width="2" stroke-dasharray="10 5"/>
    <!-- Woven rose medallions along runner -->
    ${roseMotif(156, 68, 1.15)}
    ${roseMotif(278, 68, 1.15)}
    ${roseMotif(402, 68, 1.15)}
    ${roseMotif(524, 68, 1.15)}
  </g>`,
};

const bedroomRugBluebell: SvgAssetDef = {
  id: 'bedroom-rug-bluebell',
  name: 'Bluebell braided rug',
  ariaLabel: 'Oval cornflower-blue, periwinkle, and cream braided country bedroom rug',
  viewBox: '0 0 680 160',
  anchor: { x: 340, y: 80 },
  group: 'room-support',
  body: `
  <g id="{{id}}-braided-rug">
    <ellipse cx="340" cy="88" rx="308" ry="64" fill="${PALETTE.inkDark}" opacity="0.2"/>
    <!-- Concentric braided oval bands -->
    <ellipse cx="340" cy="80" rx="304" ry="62" fill="#6D80B4" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="340" cy="80" rx="284" ry="56" fill="#92A5D2" stroke="#536694" stroke-width="1.8" stroke-dasharray="14 5"/>
    <ellipse cx="340" cy="80" rx="258" ry="49" fill="#F4E5CA" stroke="#8091BC" stroke-width="2"/>
    <ellipse cx="340" cy="80" rx="228" ry="42" fill="#7D91C2" stroke="#536694" stroke-width="1.8" stroke-dasharray="12 5"/>
    <ellipse cx="340" cy="80" rx="196" ry="35" fill="#E6D2B1" stroke="#8091BC" stroke-width="1.8"/>
    <ellipse cx="340" cy="80" rx="160" ry="27" fill="#98ABD6" stroke="#5B6E9E" stroke-width="1.6" stroke-dasharray="10 4"/>
    <ellipse cx="340" cy="80" rx="118" ry="19" fill="#F7ECD8" stroke="#8596BE" stroke-width="1.5"/>
    <ellipse cx="340" cy="80" rx="70" ry="11" fill="#8296C6" stroke="#5B6E9E" stroke-width="1.4"/>
  </g>`,
};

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
      hotspot: { x: 860, y: 696 },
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
      hotspot: { x: 164, y: 184 },
    },
    {
      slotId: 'wall-art',
      label: 'Picture',
      slotType: 'wall-art',
      x: 402,
      y: 118,
      width: 280,
      height: 180,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 542, y: 204 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 136,
      y: 612,
      width: 688,
      height: 132,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 350, y: 686 },
    },
    {
      slotId: 'right-stand',
      label: 'Right bedside table',
      slotType: 'feature',
      x: 800,
      y: 492,
      width: 132,
      height: 142,
      zIndex: 45,
      editable: false,
    },
    {
      slotId: 'nightstand',
      label: 'Nightstand',
      slotType: 'furniture',
      x: 96,
      y: 472,
      width: 214,
      height: 204,
      zIndex: 48,
      editable: true,
      hotspot: { x: 203, y: 584 },
    },
    {
      slotId: 'bed',
      label: 'Bed frame',
      slotType: 'bed',
      x: 280,
      y: 268,
      width: 580,
      height: 424,
      zIndex: 50,
      editable: true,
      hotspot: { x: 620, y: 368 },
    },
    {
      slotId: 'linen',
      label: 'Quilt & pillows',
      slotType: 'linen',
      x: 324,
      y: 400,
      width: 492,
      height: 248,
      zIndex: 60,
      editable: true,
      hotspot: { x: 570, y: 520 },
    },
    {
      slotId: 'tabletop',
      label: 'Nightstand flowers',
      slotType: 'plant',
      x: 100,
      y: 382,
      width: 112,
      height: 126,
      zIndex: 68,
      subAnchors: {
        lampBase: { x: 160, y: 382, width: 148, height: 126, zIndex: 68 },
      },
      editable: true,
      acceptsSharedTypes: ['plant', 'tabletop'],
      hotspot: { x: 156, y: 446 },
    },
    {
      slotId: 'bedside',
      label: 'Bedside lamp',
      slotType: 'lamp',
      x: 162,
      y: 320,
      width: 144,
      height: 192,
      zIndex: 70,
      subAnchors: {
        left: { x: 162, y: 320, width: 144, height: 192, zIndex: 70 },
        right: { x: 794, y: 318, width: 144, height: 204, zIndex: 54 },
      },
      editable: true,
      acceptsSharedTypes: ['lamp', 'side-light'],
      hotspot: { x: 866, y: 416 },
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
