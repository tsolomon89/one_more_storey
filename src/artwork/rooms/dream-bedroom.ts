import {
  PALETTE,
  castShadowEllipse,
  carvedOakRoomOverlay,
  decorativeBookRow,
  floorPlanksMarkup,
  oakFrameDefs,
} from '../tokens';
import type { RoomArtDefinition, SvgAssetDef } from '../types';

const dreamBedroomShell: SvgAssetDef = {
  id: 'dream-bedroom-shell',
  name: 'Dream bedroom architecture',
  ariaLabel: 'Bright creative loft bedroom with an arched sunlit garden window on the left',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D6EFFC"/>
      <stop offset="56%" stop-color="#FFF4CC"/>
      <stop offset="100%" stop-color="#F6E09E"/>
    </linearGradient>
    <linearGradient id="{{id}}-depth" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4B3022" stop-opacity="0.18"/>
      <stop offset="18%" stop-color="#4B3022" stop-opacity="0"/>
      <stop offset="88%" stop-color="#4B3022" stop-opacity="0"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.14"/>
    </linearGradient>
    <clipPath id="{{id}}-win-clip">
      <path d="M 98 448 L 98 252 C 98 184 134 152 170 152 C 206 152 242 184 242 252 L 242 448 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-depth-wash">
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-depth)"/>
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-warm-keylight)"/>
  </g>

  <g id="{{id}}-arched-window">
    <!-- Plaster surround -->
    <path d="M 82 458 L 82 250 C 82 170 124 132 170 132 C 216 132 258 170 258 250 L 258 458 Z"
          fill="#E8D2B0" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <g clip-path="url(#{{id}}-win-clip)">
      <rect x="94" y="148" width="154" height="304" fill="url(#{{id}}-win-sky)"/>
      <path d="M 94 390 Q 150 356 204 378 Q 226 386 248 370 L 248 452 L 94 452 Z" fill="#C2DA86"/>
      <!-- Sunlit leafy tree canopy outside -->
      <path d="M 94 224 C 128 206 164 226 178 260 C 150 272 114 264 94 244 Z" fill="${PALETTE.leafBright}" opacity="0.9"/>
      <path d="M 136 178 C 166 162 204 182 214 214 C 186 226 152 212 136 178 Z" fill="${PALETTE.leafMid}" opacity="0.82"/>
      <path d="M 176 254 C 202 238 232 248 248 278 C 224 294 192 284 176 254 Z" fill="${PALETTE.leafBright}" opacity="0.86"/>
      <path d="M 104 320 C 138 300 176 310 198 342 C 166 360 124 352 104 320 Z" fill="${PALETTE.leafMid}" opacity="0.72"/>
      <circle cx="144" cy="204" r="14" fill="#B5D86E" opacity="0.74"/>
      <circle cx="206" cy="300" r="16" fill="#A9CF64" opacity="0.72"/>
    </g>
    <!-- Wooden oak muntins -->
    <g stroke="${PALETTE.ink}" stroke-width="1.7">
      <rect x="142" y="156" width="7" height="292" fill="url(#{{id}}-oak-v)"/>
      <rect x="191" y="156" width="7" height="292" fill="url(#{{id}}-oak-v)"/>
      <rect x="98" y="226" width="144" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="98" y="294" width="144" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="98" y="362" width="144" height="7" fill="url(#{{id}}-oak-h)"/>
      <rect x="98" y="420" width="144" height="7" fill="url(#{{id}}-oak-h)"/>
    </g>
    <!-- Arched oak window casing -->
    <path d="M 90 452 L 90 252 C 90 176 128 142 170 142 C 212 142 250 176 250 252 L 250 452 L 240 452 L 240 252 C 240 186 206 154 170 154 C 134 154 100 186 100 252 L 100 452 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Window sill -->
    <rect x="76" y="450" width="190" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="84" y="466" width="174" height="9" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <line x1="84" y1="456" x2="256" y2="456" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.75"/>
  </g>`,
};

const dreamBedroomOverlay: SvgAssetDef = {
  id: 'dream-bedroom-frame-overlay',
  name: 'Dream bedroom carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the dream bedroom',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

/* ---------- Pair 1: Loft Beds with Integrated Slides ---------- */

const dreamBedroomLoftA: SvgAssetDef = {
  id: 'dream-bedroom-loft-a',
  name: 'Treehouse with slide',
  ariaLabel: 'Mint-and-coral storybook treehouse loft bed with wooden ladder, bookcase cubby, and teal slide',
  viewBox: '0 0 700 540',
  anchor: { x: 350, y: 512 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-mint" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A8C6BC"/>
      <stop offset="55%" stop-color="#87ACA0"/>
      <stop offset="100%" stop-color="#62897D"/>
    </linearGradient>
    <linearGradient id="{{id}}-roof" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#D4695B"/>
      <stop offset="55%" stop-color="#B94B40"/>
      <stop offset="100%" stop-color="#8C322B"/>
    </linearGradient>
    <linearGradient id="{{id}}-nook" x1="0.5" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stop-color="#FFE696"/>
      <stop offset="52%" stop-color="#DF9E52"/>
      <stop offset="100%" stop-color="#A5642B"/>
    </linearGradient>
    <linearGradient id="{{id}}-slide-grad" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#A2C4C4"/>
      <stop offset="48%" stop-color="#7EA6A8"/>
      <stop offset="100%" stop-color="#5B8286"/>
    </linearGradient>
    <linearGradient id="{{id}}-quilt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F7B8AE"/>
      <stop offset="60%" stop-color="#E58D82"/>
      <stop offset="100%" stop-color="#C86D65"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadows">
    ${castShadowEllipse(336, 514, 296, 18, 0.22)}
  </g>

  <g id="{{id}}-house-body">
    <!-- Chimney -->
    <rect x="444" y="42" width="32" height="72" rx="3" fill="url(#{{id}}-mint)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="438" y="34" width="44" height="14" rx="3" fill="#7D9E93" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Coral shingle pitched roof (right slope) -->
    <polygon points="316,20 554,164 472,188 316,56" fill="url(#{{id}}-roof)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Shingle rows on roof -->
    <g stroke="#7A2823" stroke-width="1.5" opacity="0.65">
      <line x1="342" y1="54" x2="494" y2="148"/>
      <line x1="364" y1="84" x2="516" y2="176"/>
      <line x1="388" y1="116" x2="498" y2="180"/>
    </g>

    <!-- Main mint wooden house front & warm recessed loft alcove -->
    <polygon points="154,162 316,28 476,162 476,496 154,496" fill="url(#{{id}}-mint)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Right side wall with glowing cottage window -->
    <polygon points="476,162 544,174 544,496 476,496" fill="#78998E" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Glowing little square side window -->
    <rect x="492" y="196" width="36" height="44" rx="3" fill="#FFE796" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="510" y1="196" x2="510" y2="240" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <line x1="492" y1="218" x2="528" y2="218" stroke="${PALETTE.ink}" stroke-width="1.6"/>

    <!-- Warm wooden loft gable & arched sleeping cubby -->
    <polygon points="174,166 316,48 456,166 456,312 174,312" fill="#F2DEC1" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Vertical gable plank grooves -->
    <g stroke="#CBB089" stroke-width="1.2" opacity="0.65">
      <line x1="218" y1="130" x2="218" y2="174"/>
      <line x1="262" y1="92" x2="262" y2="164"/>
      <line x1="370" y1="92" x2="370" y2="164"/>
      <line x1="414" y1="130" x2="414" y2="174"/>
    </g>
    <!-- Glowing gable attic window -->
    <rect x="292" y="88" width="48" height="48" rx="3" fill="#FFF0A8" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="316" y1="88" x2="316" y2="136" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <line x1="292" y1="112" x2="340" y2="112" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Arched glowing upper bunk opening -->
    <path d="M 182 310 L 182 222 C 218 164 414 164 450 222 L 450 310 Z"
          fill="url(#{{id}}-nook)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Interior warm wooden wall planks & tiny glowing fairy lights -->
    <g stroke="#8E5422" stroke-width="1.3" opacity="0.5">
      <line x1="230" y1="188" x2="230" y2="296"/>
      <line x1="286" y1="178" x2="286" y2="296"/>
      <line x1="342" y1="178" x2="342" y2="296"/>
      <line x1="398" y1="188" x2="398" y2="296"/>
    </g>
    <circle cx="246" cy="214" r="9" fill="#FFF7B8" opacity="0.88"/>
    <circle cx="388" cy="204" r="10" fill="#FFF7B8" opacity="0.9"/>

    <!-- Cozy pink quilted mattress & pillows inside loft -->
    <path d="M 192 282 C 194 256 226 244 274 246 C 304 248 318 262 318 282 Z" fill="#F29E94" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 310 282 C 314 256 346 248 386 250 C 412 252 426 264 426 282 Z" fill="#DF786E" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 380 284 C 384 252 400 242 434 244 C 446 244 450 256 448 284 Z" fill="#FBF0DC" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 182 284 C 254 272 378 272 450 284 L 450 312 L 182 312 Z" fill="url(#{{id}}-quilt)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Mint pitched roof eaves trim -->
    <path d="M 136 168 L 316 18 L 492 168 L 478 182 L 316 44 L 150 182 Z"
          fill="url(#{{id}}-mint)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  </g>

  <g id="{{id}}-lower-bookcase">
    <!-- Horizontal oak deck beam dividing loft & lower shelves -->
    <rect x="164" y="310" width="322" height="24" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Warm recessed bookcase & cubby cavity -->
    <rect x="176" y="334" width="296" height="162" fill="#8D5529" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Vertical divider splitting left book shelves & right open star-light cubby -->
    <rect x="336" y="334" width="14" height="162" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Mid shelf across BOTH sides (aligned at y=414 for the Star light!) -->
    <rect x="176" y="410" width="296" height="14" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Bottom baseboard shelf -->
    <rect x="176" y="486" width="296" height="14" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Colourful storybook spines on upper & lower left shelves -->
    ${decorativeBookRow(180, 409, 152, 64, 3)}
    ${decorativeBookRow(180, 485, 152, 56, 9)}
    <!-- Warm lit back panel in the right cubby nook -->
    <rect x="352" y="336" width="118" height="72" fill="#B6763C" opacity="0.65"/>
    <rect x="352" y="426" width="118" height="58" fill="#A0622D" opacity="0.6"/>
  </g>

  <g id="{{id}}-ladder">
    <!-- Slanted golden honey-oak ladder on left -->
    <polygon points="154,264 170,264 78,510 58,510" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <polygon points="168,308 182,308 122,510 104,510" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Ladder steps -->
    <rect x="116" y="352" width="54" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="102" y="394" width="56" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="86" y="436" width="58" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="70" y="476" width="60" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>

  <g id="{{id}}-slide">
    <!-- Curved sage-teal wooden slide descending on right -->
    <!-- Back outer guardrail -->
    <path d="M 484 252 C 534 268 576 322 612 396 C 632 436 654 466 678 480 L 678 518 L 656 518 C 624 494 598 446 572 392 C 542 332 514 294 480 282 Z"
          fill="#648B8D" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Smooth curved slide chute surface -->
    <path d="M 456 266 C 504 282 544 334 576 406 C 598 456 620 486 652 496 L 676 484 C 646 472 624 440 604 396 C 570 324 530 270 484 254 Z"
          fill="url(#{{id}}-slide-grad)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Glossy sunlit highlight stripe down slide -->
    <path d="M 476 268 C 520 286 558 338 590 404 C 612 450 634 476 660 486"
          fill="none" stroke="#D5EAE8" stroke-width="4" opacity="0.65" stroke-linecap="round"/>
    <!-- Front sculpted guardrail & foot -->
    <path d="M 454 246 C 506 262 548 318 584 394 C 604 438 626 474 654 488 L 654 526 L 604 526 L 598 492 C 574 452 548 394 520 342 C 498 302 476 284 454 276 Z"
          fill="url(#{{id}}-mint)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Front lip cap -->
    <polygon points="604,526 678,518 678,486 604,494" fill="#95B9B8" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
  </g>`,
};

const dreamBedroomLoftB: SvgAssetDef = {
  id: 'dream-bedroom-loft-b',
  name: 'Sailboat with slide',
  ariaLabel: 'Deep navy-blue and honey-oak sailboat loft bed with white sail, ship wheel, porthole, hull bookshelves, and blue slide',
  viewBox: '0 0 700 540',
  anchor: { x: 350, y: 512 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-hull" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A6898"/>
      <stop offset="50%" stop-color="#35507D"/>
      <stop offset="100%" stop-color="#22365A"/>
    </linearGradient>
    <linearGradient id="{{id}}-sail" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="55%" stop-color="#F6E9D0"/>
      <stop offset="100%" stop-color="#DEC6A0"/>
    </linearGradient>
    <linearGradient id="{{id}}-blue-slide" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#6F8FC6"/>
      <stop offset="55%" stop-color="#4D6BA3"/>
      <stop offset="100%" stop-color="#344D7D"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadows">
    ${castShadowEllipse(336, 514, 294, 18, 0.24)}
  </g>

  <g id="{{id}}-mast-and-sail">
    <!-- Diagonal rigging ropes -->
    <line x1="436" y1="42" x2="294" y2="262" stroke="#C5985A" stroke-width="3.2"/>
    <line x1="444" y1="62" x2="608" y2="232" stroke="#C5985A" stroke-width="2.4"/>
    <!-- Triangular cream canvas jib & mainsail -->
    <path d="M 434 62 C 414 142 368 202 312 246 L 434 246 Z" fill="#EFE0C2" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 448 56 C 514 104 568 158 602 222 C 546 210 494 212 448 226 Z"
          fill="url(#{{id}}-sail)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Mast pole -->
    <rect x="434" y="20" width="16" height="248" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <circle cx="442" cy="18" r="8" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Crimson pennant flag at masthead -->
    <path d="M 450 24 C 492 26 522 36 552 46 C 518 54 484 56 450 56 Z" fill="#CD453D" stroke="${PALETTE.ink}" stroke-width="2.1"/>

    <!-- Ship's carved steering wheel on left -->
    <g transform="translate(222,196)">
      <circle cx="0" cy="0" r="34" fill="none" stroke="${PALETTE.ink}" stroke-width="11"/>
      <circle cx="0" cy="0" r="34" fill="none" stroke="#E0A552" stroke-width="6.5"/>
      <g stroke="${PALETTE.ink}" stroke-width="5" stroke-linecap="round">
        <line x1="0" y1="-48" x2="0" y2="48"/>
        <line x1="-48" y1="0" x2="48" y2="0"/>
        <line x1="-34" y1="-34" x2="34" y2="34"/>
        <line x1="-34" y1="34" x2="34" y2="-34"/>
      </g>
      <g stroke="#E6B262" stroke-width="2.4" stroke-linecap="round">
        <line x1="0" y1="-48" x2="0" y2="48"/>
        <line x1="-48" y1="0" x2="48" y2="0"/>
        <line x1="-34" y1="-34" x2="34" y2="34"/>
        <line x1="-34" y1="34" x2="34" y2="-34"/>
      </g>
      <circle cx="0" cy="0" r="10" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
  </g>

  <g id="{{id}}-deck-bedding">
    <!-- Rear deck railing -->
    <path d="M 100 264 L 100 220 C 122 214 146 214 166 220 L 166 264" fill="none" stroke="${PALETTE.ink}" stroke-width="12"/>
    <path d="M 100 264 L 100 220 C 122 214 146 214 166 220 L 166 264" fill="none" stroke="url(#{{id}}-oak-h)" stroke-width="7"/>

    <!-- Striped nautical mattress & pillows -->
    <path d="M 180 286 C 186 254 226 244 334 244 C 424 244 484 252 512 284 L 512 310 L 180 310 Z"
          fill="#FBF3E2" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Bold navy stripes on bedding -->
    <g fill="#4F6FA6">
      <rect x="206" y="252" width="16" height="54" rx="4"/>
      <rect x="242" y="247" width="18" height="60" rx="4"/>
      <rect x="282" y="246" width="18" height="62" rx="4"/>
      <rect x="322" y="246" width="18" height="62" rx="4"/>
      <rect x="362" y="246" width="18" height="62" rx="4"/>
      <rect x="402" y="248" width="18" height="60" rx="4"/>
    </g>
    <!-- Navy back bolster & white anchor cushion -->
    <path d="M 454 282 C 454 242 470 226 532 226 C 574 226 588 242 586 282 Z" fill="#465F94" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 432 284 C 430 248 442 238 482 238 C 516 238 526 250 526 284 Z" fill="#FFFDF6" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Anchor motif on white pillow -->
    <g transform="translate(479,264)" stroke="#2F4670" stroke-width="2.4" fill="none" stroke-linecap="round">
      <circle cx="0" cy="-12" r="3.5"/>
      <line x1="0" y1="-8" x2="0" y2="12"/>
      <line x1="-8" y1="-2" x2="8" y2="-2"/>
      <path d="M -11 6 C -8 14 8 14 11 6"/>
    </g>

    <!-- Front honey-oak deck balustrade rail -->
    <g id="{{id}}-front-railing">
      <!-- Vertical balusters -->
      <rect x="116" y="252" width="8" height="44" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <rect x="136" y="254" width="8" height="44" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <rect x="158" y="256" width="8" height="42" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <rect x="372" y="256" width="8" height="42" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <rect x="526" y="256" width="8" height="42" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <rect x="556" y="252" width="8" height="46" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <rect x="586" y="246" width="8" height="52" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <!-- Curved top handrail & posts -->
      <path d="M 96 248 C 126 248 164 258 182 260 L 182 296 L 96 296 Z" fill="none"/>
      <path d="M 94 248 L 186 254" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 94 248 L 186 254" stroke="url(#{{id}}-oak-h)" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 358 256 L 610 242" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 358 256 L 610 242" stroke="url(#{{id}}-oak-h)" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Corner posts with brass balls -->
      <rect x="172" y="232" width="16" height="72" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="180" cy="226" r="8" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="354" y="232" width="16" height="72" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="362" cy="226" r="8" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="598" y="220" width="16" height="84" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="606" cy="214" r="8" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>
  </g>

  <g id="{{id}}-boat-hull">
    <!-- Planked navy sailboat hull -->
    <path d="M 92 294 L 612 294 C 602 384 568 456 516 496 L 178 496 C 128 452 100 380 92 294 Z"
          fill="url(#{{id}}-hull)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Curved hull plank lines -->
    <g stroke="#1C2C49" stroke-width="1.7" opacity="0.65" fill="none">
      <path d="M 98 336 Q 350 350 606 336"/>
      <path d="M 108 378 Q 350 392 592 378"/>
      <path d="M 124 420 Q 350 434 570 420"/>
      <path d="M 148 460 Q 350 472 544 460"/>
    </g>
    <!-- Honey-oak upper & lower gunwale trim bands -->
    <rect x="86" y="290" width="532" height="18" rx="6" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <path d="M 164 486 L 528 486 L 516 504 L 176 504 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Brass-rimmed circular porthole on left hull -->
    <circle cx="174" cy="390" r="36" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <circle cx="174" cy="390" r="24" fill="#FFF3BD" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="168" cy="383" r="6" fill="#FFFFFF" opacity="0.65"/>
    <!-- Rivets around porthole -->
    <g fill="#5B3A12">
      <circle cx="174" cy="360" r="2.2"/><circle cx="174" cy="420" r="2.2"/>
      <circle cx="144" cy="390" r="2.2"/><circle cx="204" cy="390" r="2.2"/>
      <circle cx="153" cy="369" r="2.2"/><circle cx="195" cy="411" r="2.2"/>
      <circle cx="195" cy="369" r="2.2"/><circle cx="153" cy="411" r="2.2"/>
    </g>

    <!-- Coiled hemp rope hanging on bow -->
    <path d="M 556 302 C 534 328 536 370 562 374 C 586 378 594 334 574 302" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 556 302 C 534 328 536 370 562 374 C 586 378 594 334 574 302" fill="none" stroke="#E5C085" stroke-width="6.5" stroke-linecap="round"/>
  </g>

  <g id="{{id}}-hull-bookcase">
    <!-- Arched cut-out bookcase cabin inside boat hull (shelf aligned at y=410 for Star light compatibility!) -->
    <path d="M 248 494 L 248 410 C 266 352 448 352 478 410 L 478 494 Z"
          fill="#8A5226" stroke="${PALETTE.ink}" stroke-width="2.5"/>
    <!-- Honey-oak arched trim around cabin opening -->
    <path d="M 244 494 L 244 410 C 262 346 452 346 482 410 L 482 494"
          fill="none" stroke="url(#{{id}}-oak-h)" stroke-width="9"/>
    <path d="M 244 494 L 244 410 C 262 346 452 346 482 410 L 482 494"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Shelf at y=410 matching Treehouse cubby level -->
    <rect x="252" y="410" width="222" height="12" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Storybook spines on shelves -->
    ${decorativeBookRow(258, 488, 126, 62, 5)}
    ${decorativeBookRow(316, 409, 98, 42, 12)}
    <!-- Sculpted pearl scallop shell decor inside bottom-right niche -->
    <path d="M 398 486 C 392 466 404 452 422 452 C 440 452 452 466 446 486 Z" fill="#FBF2DE" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 422 486 L 408 458 M 422 486 L 422 454 M 422 486 L 436 458" stroke="#C7AC84" stroke-width="1.3"/>
  </g>

  <g id="{{id}}-slide">
    <!-- Wooden-trimmed deep-blue slide cascading down starboard side -->
    <path d="M 464 294 C 504 316 534 368 564 426 C 584 464 606 490 634 496 L 634 522 L 542 522 C 514 494 494 446 472 396 C 452 350 434 322 418 308 Z"
          fill="url(#{{id}}-blue-slide)" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Honey-oak slide side rails -->
    <path d="M 412 292 C 454 316 486 368 518 430 C 538 468 558 494 584 504 L 584 528 L 548 528 C 520 502 496 458 470 404 C 446 356 426 326 408 312 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 462 292 C 504 314 538 364 568 424 C 588 464 612 490 642 498 L 642 520 L 622 520 C 594 496 574 456 550 408 C 522 354 496 320 462 306 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
  </g>`,
};

/* ---------- Pair 2: Dream Bedroom Lamps ---------- */

const dreamBedroomLampA: SvgAssetDef = {
  id: 'dream-bedroom-lamp-a',
  name: 'Star light',
  ariaLabel: 'Warm glowing golden star nightlight on a carved wooden pedestal base',
  viewBox: '0 0 200 220',
  anchor: { x: 100, y: 204 },
  subAnchorKey: 'cubby',
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-glow" cx="50%" cy="46%" r="48%">
      <stop offset="0%" stop-color="#FFFDE0" stop-opacity="0.72"/>
      <stop offset="52%" stop-color="#FFE068" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FFE068" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-star" cx="46%" cy="44%" r="58%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="28%" stop-color="#FFF5AE"/>
      <stop offset="72%" stop-color="#F7C74C"/>
      <stop offset="100%" stop-color="#D99026"/>
    </radialGradient>
    <linearGradient id="{{id}}-pedestal" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A6024"/>
      <stop offset="35%" stop-color="#E4AC62"/>
      <stop offset="70%" stop-color="#C98A3E"/>
      <stop offset="100%" stop-color="#7B4818"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-halo">
    <circle cx="100" cy="96" r="88" fill="url(#{{id}}-glow)"/>
  </g>
  <g id="{{id}}-base">
    <ellipse cx="100" cy="200" rx="52" ry="11" fill="url(#{{id}}-pedestal)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 56 198 C 60 176 74 166 100 166 C 126 166 140 176 144 198 Z"
          fill="url(#{{id}}-pedestal)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Carved leafy scroll band on wooden pedestal -->
    <path d="M 70 186 Q 82 178 94 186 Q 106 178 118 186 Q 126 180 132 186" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="86" y="152" width="28" height="16" rx="4" fill="url(#{{id}}-pedestal)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>
  <g id="{{id}}-star-bulb">
    <path d="M 100 22 C 108 22 120 56 128 64 C 138 68 174 70 178 78 C 182 86 154 110 148 122 C 148 134 158 164 150 170 C 142 176 112 154 100 152 C 88 154 58 176 50 170 C 42 164 52 134 52 122 C 46 110 18 86 22 78 C 26 70 62 68 72 64 C 80 56 92 22 100 22 Z"
          fill="url(#{{id}}-star)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="100" cy="98" r="24" fill="#FFFEE8" opacity="0.72"/>
  </g>`,
};

const dreamBedroomLampB: SvgAssetDef = {
  id: 'dream-bedroom-lamp-b',
  name: 'Lighthouse light',
  ariaLabel: 'Red and cream striped nautical lighthouse lamp with a glowing golden lantern cupola',
  viewBox: '0 0 180 240',
  anchor: { x: 90, y: 224 },
  subAnchorKey: 'stand',
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-lantern-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFBE0" stop-opacity="0.72"/>
      <stop offset="46%" stop-color="#FFE070" stop-opacity="0.24"/>
      <stop offset="82%" stop-color="#FFE070" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE070" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-tower-cream" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#DFCFAF"/>
      <stop offset="35%" stop-color="#FFF9EB"/>
      <stop offset="72%" stop-color="#F2E2C4"/>
      <stop offset="100%" stop-color="#C6B18D"/>
    </linearGradient>
    <linearGradient id="{{id}}-tower-red" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A312A"/>
      <stop offset="36%" stop-color="#DC5B4F"/>
      <stop offset="72%" stop-color="#C24239"/>
      <stop offset="100%" stop-color="#7F241F"/>
    </linearGradient>
    <linearGradient id="{{id}}-wood-base" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#955E22"/>
      <stop offset="45%" stop-color="#E5AF5E"/>
      <stop offset="100%" stop-color="#7D4C19"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-ambient">
    <circle cx="90" cy="68" r="64" fill="url(#{{id}}-lantern-glow)"/>
  </g>
  <g id="{{id}}-tower">
    <!-- Turned oak plinth base -->
    <ellipse cx="90" cy="222" rx="52" ry="11" fill="url(#{{id}}-wood-base)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="90" cy="214" rx="46" ry="9" fill="url(#{{id}}-wood-base)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Tapered lighthouse body -->
    <polygon points="62,92 118,92 132,212 48,212" fill="url(#{{id}}-tower-cream)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Red horizontal nautical bands -->
    <polygon points="58,118 122,118 125,142 55,142" fill="url(#{{id}}-tower-red)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <polygon points="53,166 127,166 130,192 50,192" fill="url(#{{id}}-tower-red)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Lit little arched doorway & porthole window -->
    <path d="M 79 210 L 79 182 C 79 172 101 172 101 182 L 101 210 Z" fill="#FFF0A0" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="90" y1="175" x2="90" y2="210" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <line x1="79" y1="194" x2="101" y2="194" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="81" y="130" width="18" height="22" rx="9" fill="#FFF2A8" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Balcony gallery deck -->
    <rect x="48" y="84" width="84" height="12" rx="4" fill="url(#{{id}}-wood-base)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Glowing glass lantern room -->
    <rect x="60" y="48" width="60" height="36" fill="#FFF4B0" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="70" y="54" width="40" height="24" fill="#FFFFFF" opacity="0.62"/>
    <line x1="75" y1="48" x2="75" y2="84" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="90" y1="48" x2="90" y2="84" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="105" y1="48" x2="105" y2="84" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Crimson domed cupola roof & finial -->
    <path d="M 52 48 C 58 26 122 26 128 48 Z" fill="url(#{{id}}-tower-red)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <circle cx="90" cy="22" r="7" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

/* ---------- Pair 3: Dream Bedroom Rugs ---------- */

const dreamBedroomRugA: SvgAssetDef = {
  id: 'dream-bedroom-rug-a',
  name: 'Coral braid',
  ariaLabel: 'Warm coral-melon oval braided cotton floor mat',
  viewBox: '0 0 560 150',
  anchor: { x: 280, y: 78 },
  group: 'room-pair',
  body: `
  <g id="{{id}}-coral-mat">
    <ellipse cx="280" cy="84" rx="254" ry="56" fill="${PALETTE.inkDark}" opacity="0.22"/>
    <!-- Concentric coral braided oval rings -->
    <ellipse cx="280" cy="76" rx="252" ry="54" fill="#DB7062" stroke="${PALETTE.ink}" stroke-width="2.5"/>
    <ellipse cx="280" cy="76" rx="232" ry="48" fill="#E8897A" stroke="#AD4C40" stroke-width="2.2" stroke-dasharray="14 6"/>
    <ellipse cx="280" cy="76" rx="206" ry="42" fill="#F29E8E" stroke="#BC594B" stroke-width="2" stroke-dasharray="12 5"/>
    <ellipse cx="280" cy="76" rx="176" ry="35" fill="#E27B6D" stroke="#AD4C40" stroke-width="2" stroke-dasharray="12 5"/>
    <ellipse cx="280" cy="76" rx="142" ry="27" fill="#F4A796" stroke="#BC594B" stroke-width="1.8" stroke-dasharray="10 4"/>
    <ellipse cx="280" cy="76" rx="104" ry="19" fill="#E68375" stroke="#AD4C40" stroke-width="1.6" stroke-dasharray="8 4"/>
    <ellipse cx="280" cy="76" rx="64" ry="11" fill="#F5AF9E" stroke="#BC594B" stroke-width="1.5"/>
  </g>`,
};

const dreamBedroomRugB: SvgAssetDef = {
  id: 'dream-bedroom-rug-b',
  name: 'Wave rug',
  ariaLabel: 'Sculpted undulating ocean-wave rug in layered cobalt, sky blue, and foamy cream curls',
  viewBox: '0 0 580 150',
  anchor: { x: 290, y: 78 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-deep-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6488BE"/>
      <stop offset="55%" stop-color="#4A6CA4"/>
      <stop offset="100%" stop-color="#355286"/>
    </linearGradient>
    <linearGradient id="{{id}}-mid-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B8D2EC"/>
      <stop offset="55%" stop-color="#89AED7"/>
      <stop offset="100%" stop-color="#638BC0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wave-rug">
    <!-- Floor shadow -->
    <path d="M 32 98 C 46 38 118 22 174 34 C 216 42 238 22 288 24 C 344 26 376 46 424 38 C 482 28 548 50 554 96 C 556 126 488 142 404 138 C 330 134 268 144 196 138 C 118 132 22 130 32 98 Z"
          fill="${PALETTE.inkDark}" opacity="0.22"/>
    <!-- Base sculpted wave silhouette -->
    <path d="M 28 92 C 42 32 114 16 170 28 C 212 36 236 16 286 18 C 342 20 374 40 422 32 C 480 22 546 44 552 90 C 554 120 486 136 402 132 C 328 128 266 138 194 132 C 116 126 18 124 28 92 Z"
          fill="url(#{{id}}-deep-sea)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Middle sky-blue wave ribbon -->
    <path d="M 48 86 C 72 44 134 38 178 58 C 228 80 264 32 326 44 C 378 54 412 72 462 56 C 498 44 532 62 536 88 C 490 78 446 98 394 94 C 334 90 294 68 238 86 C 178 106 122 80 48 86 Z"
          fill="url(#{{id}}-mid-sea)" stroke="#385485" stroke-width="1.6"/>
    <!-- Curled creamy seafoam wave crests -->
    <path d="M 68 78 C 86 42 134 36 154 58 C 142 52 122 54 114 68 C 108 78 120 84 128 78 C 110 92 78 90 68 78 Z"
          fill="#FAF4E6" stroke="#5D7EAD" stroke-width="1.6"/>
    <path d="M 244 68 C 266 28 320 26 344 52 C 326 44 304 48 296 62 C 290 72 302 78 312 72 C 290 86 254 82 244 68 Z"
          fill="#FAF4E6" stroke="#5D7EAD" stroke-width="1.6"/>
    <path d="M 426 68 C 450 38 502 40 524 66 C 506 58 484 60 476 72 C 460 76 438 78 426 68 Z"
          fill="#FAF4E6" stroke="#5D7EAD" stroke-width="1.6"/>
    <!-- Subtle dark-indigo swirl accents -->
    <path d="M 96 108 Q 178 122 264 106 Q 360 124 476 108" fill="none" stroke="#28406E" stroke-width="2" opacity="0.55" stroke-linecap="round"/>
  </g>`,
};

/* ---------- Supporting Assets (Walls, Floors, Bunting, Side Furniture) ---------- */

const dreamWallCoral: SvgAssetDef = {
  id: 'dream-bedroom-wall-coral',
  name: 'Blush apricot plaster wall',
  ariaLabel: 'Warm sunlit blush-apricot bedroom plaster wallpaper',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.5">
      <stop offset="0%" stop-color="#E5A28E"/>
      <stop offset="48%" stop-color="#F2BBA8"/>
      <stop offset="100%" stop-color="#E7AC98"/>
    </linearGradient>
    <radialGradient id="{{id}}-sun" cx="76%" cy="28%" r="54%">
      <stop offset="0%" stop-color="#FFF2D4" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFF2D4" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-sun)"/>
  </g>`,
};

const dreamWallNautical: SvgAssetDef = {
  id: 'dream-bedroom-wall-nautical',
  name: 'Nautical panelled wall',
  ariaLabel: 'Painted slate-blue vertical cottage timber wall panelling with warm sunbeams',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0%" stop-color="#5A7298"/>
      <stop offset="50%" stop-color="#768FB4"/>
      <stop offset="100%" stop-color="#5E78A0"/>
    </linearGradient>
    <linearGradient id="{{id}}-beam" x1="1" y1="0" x2="0.3" y2="0.8">
      <stop offset="0%" stop-color="#FFF5D4" stop-opacity="0.36"/>
      <stop offset="100%" stop-color="#FFF5D4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-bg)"/>
    <!-- Vertical tongue-and-groove plank seams -->
    <g stroke="#445A7C" stroke-width="1.5" opacity="0.52">
      <line x1="68" y1="0" x2="68" y2="560"/><line x1="136" y1="0" x2="136" y2="560"/>
      <line x1="204" y1="0" x2="204" y2="560"/><line x1="272" y1="0" x2="272" y2="560"/>
      <line x1="340" y1="0" x2="340" y2="560"/><line x1="408" y1="0" x2="408" y2="560"/>
      <line x1="476" y1="0" x2="476" y2="560"/><line x1="544" y1="0" x2="544" y2="560"/>
      <line x1="612" y1="0" x2="612" y2="560"/><line x1="680" y1="0" x2="680" y2="560"/>
      <line x1="748" y1="0" x2="748" y2="560"/><line x1="816" y1="0" x2="816" y2="560"/>
    </g>
    <polygon points="620,0 872,0 872,220 560,420 510,360" fill="url(#{{id}}-beam)"/>
  </g>`,
};

const dreamFloorOak: SvgAssetDef = {
  id: 'dream-bedroom-floor-oak',
  name: 'Honey oak loft floorboards',
  ariaLabel: 'Warm honey-oak bedroom floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'oak'),
};

const dreamFloorPale: SvgAssetDef = {
  id: 'dream-bedroom-floor-pale',
  name: 'Driftwood pine floorboards',
  ariaLabel: 'Sunlit pale pine wooden floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'pale'),
};

const dreamBuntingPennants: SvgAssetDef = {
  id: 'dream-bedroom-bunting-pennants',
  name: 'Treehouse fabric pennants',
  ariaLabel: 'Cheerful yellow, coral, teal, and red triangle fabric bunting draped across the upper wall',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-pennants">
    <path d="M 650 186 Q 790 236 934 176" fill="none" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <polygon points="682,196 734,209 702,262" fill="#F2C94E" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="738,209 790,213 764,268" fill="#E3655B" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="794,213 848,206 828,262" fill="#5D9EA8" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="852,205 904,191 892,248" fill="#D44D48" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
  </g>`,
};

const dreamBuntingSignal: SvgAssetDef = {
  id: 'dream-bedroom-bunting-signal',
  name: 'Signal flag bunting',
  ariaLabel: 'Nautical maritime signal flag bunting strung above the sailboat loft',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-signal-flags">
    <path d="M 224 138 Q 410 236 594 114" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Flag 1: Blue & white saltire -->
    <g transform="translate(262,162) rotate(20)">
      <rect x="0" y="0" width="46" height="44" rx="2" fill="#3B5994" stroke="${PALETTE.ink}" stroke-width="2"/>
      <line x1="2" y1="2" x2="44" y2="42" stroke="#FAF4E6" stroke-width="7"/>
      <line x1="44" y1="2" x2="2" y2="42" stroke="#FAF4E6" stroke-width="7"/>
      <rect x="0" y="0" width="46" height="44" rx="2" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
    <!-- Flag 2: White with red square -->
    <g transform="translate(324,180) rotate(10)">
      <rect x="0" y="0" width="46" height="44" rx="2" fill="#FAF4E6" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="12" y="11" width="22" height="22" fill="#CD453D" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>
    <!-- Flag 3: Blue & yellow horizontal stripes -->
    <g transform="translate(388,186) rotate(-4)">
      <rect x="0" y="0" width="46" height="44" rx="2" fill="#3B5994" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="1" y="14" width="44" height="15" fill="#F2C94E"/>
      <rect x="0" y="0" width="46" height="44" rx="2" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
    <!-- Flag 4: Red & cream vertical split -->
    <g transform="translate(450,174) rotate(-14)">
      <rect x="0" y="0" width="46" height="44" rx="2" fill="#FAF4E6" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="1" y="1" width="22" height="42" fill="#CD453D"/>
      <rect x="0" y="0" width="46" height="44" rx="2" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
    <!-- Flag 5: Deep navy with cream circle -->
    <g transform="translate(510,148) rotate(-24)">
      <rect x="0" y="0" width="46" height="44" rx="2" fill="#344E82" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="23" cy="22" r="9" fill="#FAF4E6"/>
    </g>
  </g>`,
};

const dreamSideTreehouse: SvgAssetDef = {
  id: 'dream-bedroom-side-treehouse',
  name: 'Treehouse side cabinet & knit pouf',
  ariaLabel: 'Honey-oak bedside cabinet with a pitcher of white daisies and a sage cable-knit floor pouf',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-pouf" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#A6C4B8"/>
      <stop offset="55%" stop-color="#7EA197"/>
      <stop offset="100%" stop-color="#53726B"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-right-cabinet">
    <!-- Warm oak side table supporting right lamps or daisy pitcher (top y=476) -->
    <rect x="784" y="484" width="128" height="150" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="774" y="472" width="144" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="798" y="502" width="100" height="114" rx="3" fill="#B57536" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Charming white floral pitcher with white daisies on cabinet -->
    <g transform="translate(796,356)">
      <path d="M 38 64 C 24 72 20 100 32 114 L 70 114 C 82 100 78 72 64 64 Z" fill="#FAF4E8" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 68 72 C 86 72 86 98 70 100" fill="none" stroke="${PALETTE.ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 68 72 C 86 72 86 98 70 100" fill="none" stroke="#FAF4E8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="51" cy="92" r="8" fill="#6F86BE" opacity="0.65"/>
      <!-- Leaves & white daisies -->
      <path d="M 18 52 C 16 32 38 28 48 54 Z" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <path d="M 84 52 C 86 32 64 28 54 54 Z" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <g fill="#FFFDF6" stroke="${PALETTE.ink}" stroke-width="1.1">
        <circle cx="32" cy="36" r="10"/><circle cx="52" cy="22" r="11"/><circle cx="72" cy="38" r="10"/>
        <circle cx="44" cy="48" r="9"/><circle cx="62" cy="48" r="9"/>
      </g>
      <g fill="#F2BE3C">
        <circle cx="32" cy="36" r="4"/><circle cx="52" cy="22" r="4.5"/><circle cx="72" cy="38" r="4"/>
        <circle cx="44" cy="48" r="3.5"/><circle cx="62" cy="48" r="3.5"/>
      </g>
    </g>
  </g>

  <g id="{{id}}-knit-pouf">
    <!-- Cozy sage-green chunky knitted round pouf ottoman on rug -->
    ${castShadowEllipse(570, 668, 92, 16, 0.24)}
    <path d="M 484 624 C 482 586 516 568 570 568 C 624 568 658 586 656 624 C 654 658 622 672 570 672 C 518 672 486 658 484 624 Z"
          fill="url(#{{id}}-pouf)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Knitted cable texture ribs -->
    <g stroke="#445E58" stroke-width="1.8" fill="none" opacity="0.68">
      <path d="M 516 576 C 504 606 504 638 518 662"/>
      <path d="M 544 570 C 536 604 536 640 544 668"/>
      <path d="M 570 568 L 570 672"/>
      <path d="M 596 570 C 604 604 604 640 596 668"/>
      <path d="M 624 576 C 636 606 636 638 622 662"/>
    </g>
    <ellipse cx="570" cy="596" rx="58" ry="12" fill="#C4DED4" opacity="0.32"/>
  </g>`,
};

const dreamSideSail: SvgAssetDef = {
  id: 'dream-bedroom-side-sail',
  name: 'Sailor nightstand & treasure chest',
  ariaLabel: 'Two-drawer honey-oak bedside nightstand on the right and a wooden treasure chest with books under the window',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>

  <g id="{{id}}-right-nightstand">
    ${castShadowEllipse(846, 650, 68, 10, 0.24)}
    <!-- Legs -->
    <rect x="788" y="612" width="12" height="36" rx="2" fill="#8C5324" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="894" y="612" width="12" height="36" rx="2" fill="#7D481E" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Cabinet body (top y=476 matching Treehouse side cabinet!) -->
    <rect x="784" y="484" width="126" height="134" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="774" y="472" width="146" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Two framed drawers -->
    <rect x="798" y="498" width="98" height="46" rx="3" fill="#C48640" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <circle cx="847" cy="521" r="6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.7"/>
    <rect x="798" y="556" width="98" height="46" rx="3" fill="#BC7E3A" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <circle cx="847" cy="579" r="6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.7"/>
  </g>

  <g id="{{id}}-treasure-chest">
    ${castShadowEllipse(174, 650, 86, 12, 0.24)}
    <!-- Wooden nautical chest under left window -->
    <rect x="96" y="556" width="154" height="90" rx="5" fill="#9A6032" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Curved chest lid -->
    <path d="M 92 558 C 96 534 246 534 250 558 Z" fill="#B5743E" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Vertical iron/leather straps & brass lock plate -->
    <rect x="116" y="544" width="16" height="102" fill="#6F4120" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="214" y="544" width="16" height="102" fill="#6F4120" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="160" y="556" width="26" height="24" rx="3" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="1.9"/>
    <circle cx="173" cy="568" r="3.5" fill="${PALETTE.ink}"/>
    <!-- Two stacked adventure books on chest -->
    <rect x="122" y="520" width="98" height="16" rx="3" fill="#466996" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="130" y="505" width="84" height="16" rx="3" fill="#C94B40" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <line x1="136" y1="513" x2="206" y2="513" stroke="#F8E2B0" stroke-width="1.5"/>
  </g>`,
};

export const dreamBedroomArt: RoomArtDefinition = {
  roomId: 'dream-bedroom',
  name: 'Dream Bedroom',
  storey: 2,
  column: 'Right',
  family: 'Creative',
  lookNames: ['Treehouse Hideaway', 'The Sail Loft'],
  shell: dreamBedroomShell,
  shellOverlay: dreamBedroomOverlay,
  supportingAssets: [
    dreamBedroomOverlay,
    dreamWallCoral,
    dreamWallNautical,
    dreamFloorOak,
    dreamFloorPale,
    dreamBuntingPennants,
    dreamBuntingSignal,
    dreamSideTreehouse,
    dreamSideSail,
  ],
  pairAssets: [
    dreamBedroomLoftA,
    dreamBedroomLoftB,
    dreamBedroomLampA,
    dreamBedroomLampB,
    dreamBedroomRugA,
    dreamBedroomRugB,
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
      hotspot: { x: 820, y: 154 },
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
      hotspot: { x: 876, y: 702 },
    },
    {
      slotId: 'bunting',
      label: 'Wall bunting',
      slotType: 'wall-art',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 790, y: 218 },
    },
    {
      slotId: 'rug',
      label: 'Floor mat',
      slotType: 'rug',
      x: 130,
      y: 616,
      width: 590,
      height: 142,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 356, y: 696 },
    },
    {
      slotId: 'loft',
      label: 'Loft bed',
      slotType: 'bed',
      x: 112,
      y: 120,
      width: 700,
      height: 540,
      zIndex: 50,
      editable: true,
      hotspot: { x: 432, y: 312 },
    },
    {
      slotId: 'side-accent',
      label: 'Side furniture',
      slotType: 'furniture',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 56,
      editable: true,
      hotspot: { x: 850, y: 550 },
    },
    {
      slotId: 'lamp',
      label: 'Nightlight',
      slotType: 'lamp',
      x: 484,
      y: 446,
      width: 84,
      height: 92,
      zIndex: 70,
      subAnchors: {
        cubby: { x: 484, y: 446, width: 84, height: 92, zIndex: 70 },
        stand: { x: 786, y: 304, width: 126, height: 176, zIndex: 70 },
      },
      editable: true,
      acceptsSharedTypes: ['lamp', 'side-light'],
      hotspot: { x: 526, y: 492 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'dream-bedroom-loft-a',
      slotId: 'loft',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Special',
      starter: true,
      collections: ['Woodland Friends', 'Fairy Garden'],
      stripOrder: 1,
    },
    {
      assetId: 'dream-bedroom-loft-b',
      slotId: 'loft',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Luxury',
      starter: false,
      collections: ['Under the Sea', 'Dinosaur Adventure'],
      stripOrder: 2,
    },
    {
      assetId: 'dream-bedroom-lamp-a',
      slotId: 'lamp',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      stripOrder: 3,
    },
    {
      assetId: 'dream-bedroom-lamp-b',
      slotId: 'lamp',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
      stripOrder: 4,
    },
    {
      assetId: 'dream-bedroom-rug-a',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
      stripOrder: 5,
    },
    {
      assetId: 'dream-bedroom-rug-b',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
      stripOrder: 6,
    },
    // Supporting finishes & props
    {
      assetId: 'dream-bedroom-wall-coral',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
    },
    {
      assetId: 'dream-bedroom-wall-nautical',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
    },
    {
      assetId: 'dream-bedroom-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Woodland Friends'],
    },
    {
      assetId: 'dream-bedroom-floor-pale',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
    },
    {
      assetId: 'dream-bedroom-bunting-pennants',
      slotId: 'bunting',
      slotType: 'wall-art',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Rainbow Dreams', 'Woodland Friends'],
    },
    {
      assetId: 'dream-bedroom-bunting-signal',
      slotId: 'bunting',
      slotType: 'wall-art',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      collections: ['Under the Sea'],
    },
    {
      assetId: 'dream-bedroom-side-treehouse',
      slotId: 'side-accent',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['Woodland Friends', 'English Country Cottage'],
    },
    {
      assetId: 'dream-bedroom-side-sail',
      slotId: 'side-accent',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Under the Sea'],
    },
  ],
  lookA: {
    wallpaper: 'dream-bedroom-wall-coral',
    floor: 'dream-bedroom-floor-oak',
    bunting: 'dream-bedroom-bunting-pennants',
    rug: 'dream-bedroom-rug-a',
    'side-accent': 'dream-bedroom-side-treehouse',
    loft: 'dream-bedroom-loft-a',
    lamp: 'dream-bedroom-lamp-a',
  },
  lookB: {
    wallpaper: 'dream-bedroom-wall-nautical',
    floor: 'dream-bedroom-floor-pale',
    bunting: 'dream-bedroom-bunting-signal',
    rug: 'dream-bedroom-rug-b',
    'side-accent': 'dream-bedroom-side-sail',
    loft: 'dream-bedroom-loft-b',
    lamp: 'dream-bedroom-lamp-b',
  },
  starterLayout: {
    wallpaper: 'dream-bedroom-wall-coral',
    floor: 'dream-bedroom-floor-oak',
    bunting: 'dream-bedroom-bunting-pennants',
    rug: 'dream-bedroom-rug-a',
    'side-accent': 'dream-bedroom-side-treehouse',
    loft: 'dream-bedroom-loft-a',
    lamp: 'dream-bedroom-lamp-a',
  },
};
