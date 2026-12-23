import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { PALETTE, carvedOakRoomOverlay, castShadowEllipse, oakFrameDefs, sparkleMarkup } from '../tokens';

const livingRoomShell: SvgAssetDef = {
  id: 'living-room-shell',
  name: 'Living Room architectural shell',
  ariaLabel: 'Sunlit cottage living room interior architecture with arched leaded window, climbing vines, brass reading lamp, and oak side table',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#BDE0F4"/>
      <stop offset="56%" stop-color="#FFF4C8"/>
      <stop offset="100%" stop-color="#DCEAA6"/>
    </linearGradient>
    <clipPath id="{{id}}-win-pane">
      <path d="M 102 478 L 102 224 C 102 146 138 118 188 118 C 238 118 274 146 274 224 L 274 478 Z"/>
    </clipPath>
    <linearGradient id="{{id}}-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF4BE"/>
      <stop offset="55%" stop-color="#F6CE66"/>
      <stop offset="100%" stop-color="#D99B34"/>
    </linearGradient>
    <radialGradient id="{{id}}-lamp-glow" cx="50%" cy="32%" r="58%">
      <stop offset="0%" stop-color="#FFFAD4" stop-opacity="0.54"/>
      <stop offset="42%" stop-color="#FFE692" stop-opacity="0.18"/>
      <stop offset="76%" stop-color="#FFE692" stop-opacity="0.03"/>
      <stop offset="100%" stop-color="#FFE692" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- Left fixed sunlit arched leaded cottage window -->
  <g id="{{id}}-window">
    <path d="M 86 492 L 86 220 C 86 128 130 98 188 98 C 246 98 290 128 290 220 L 290 492 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <g clip-path="url(#{{id}}-win-pane)">
      <rect x="98" y="114" width="180" height="368" fill="url(#{{id}}-win-sky)"/>
      <path d="M 98 338 Q 152 302 216 326 Q 252 314 278 328 L 278 482 L 98 482 Z" fill="#9BB987"/>
      <path d="M 98 378 Q 168 346 238 372 Q 262 366 278 378 L 278 482 L 98 482 Z" fill="#79A058"/>
      <path d="M 98 424 Q 174 398 278 422 L 278 482 L 98 482 Z" fill="#5D843E"/>
      <!-- Sunlit ivy vine silhouettes behind glass -->
      <path d="M 104 282 C 118 214 146 156 188 134 C 228 148 256 202 270 278" fill="none" stroke="${PALETTE.leafDeep}" stroke-width="3.2"/>
      <g fill="${PALETTE.leafBright}" stroke="${PALETTE.leafDeep}" stroke-width="1.5">
        <ellipse cx="122" cy="212" rx="17" ry="9" transform="rotate(-34 122 212)"/>
        <ellipse cx="144" cy="172" rx="15" ry="8" transform="rotate(-18 144 172)"/>
        <ellipse cx="116" cy="254" rx="15" ry="9" transform="rotate(24 116 254)" fill="${PALETTE.leafMid}"/>
        <ellipse cx="172" cy="144" rx="14" ry="8" transform="rotate(14 172 144)"/>
        <ellipse cx="212" cy="148" rx="14" ry="8" transform="rotate(-18 212 148)" fill="${PALETTE.leafMid}"/>
        <ellipse cx="246" cy="186" rx="15" ry="8" transform="rotate(32 246 186)"/>
        <ellipse cx="256" cy="238" rx="15" ry="9" transform="rotate(-22 256 238)" fill="${PALETTE.leafMid}"/>
      </g>
      <polygon points="212,114 276,114 162,478 100,478" fill="#FFFCE0" opacity="0.24"/>
    </g>
    <!-- Window timber mullions -->
    <g stroke="${PALETTE.oakMid}" stroke-width="5.5">
      <line x1="188" y1="118" x2="188" y2="478"/>
      <line x1="145" y1="136" x2="145" y2="478" stroke-width="3.8"/>
      <line x1="231" y1="136" x2="231" y2="478" stroke-width="3.8"/>
      <line x1="102" y1="224" x2="274" y2="224"/>
      <line x1="102" y1="306" x2="274" y2="306" stroke-width="4.2"/>
      <line x1="102" y1="392" x2="274" y2="392" stroke-width="4.2"/>
    </g>
    <path d="M 102 478 L 102 224 C 102 146 138 118 188 118 C 238 118 274 146 274 224 L 274 478 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="76" y="478" width="224" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  </g>

  <!-- Curved brass arched reading floor lamp -->
  <g id="{{id}}-reading-lamp">
    <ellipse cx="362" cy="356" rx="72" ry="84" fill="url(#{{id}}-lamp-glow)"/>
    <path d="M 294 554 L 294 286 C 294 216 362 216 362 260" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 294 554 L 294 286 C 294 216 362 216 362 260" fill="none" stroke="${PALETTE.brassMid}" stroke-width="6.5" stroke-linecap="round"/>
    <circle cx="362" cy="256" r="6.5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 338 260 Q 362 252 386 260 L 408 308 Q 362 320 316 308 Z"
          fill="url(#{{id}}-shade)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="362" cy="308" rx="46" ry="11" fill="#FFF9CF" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="362" cy="308" r="12" fill="#FFFDF0"/>
  </g>

  <!-- Fixed turned honey-oak round side table (top surface at y=496) -->
  <g id="{{id}}-side-table">
    ${castShadowEllipse(575, 636, 56, 11, 0.22)}
    <path d="M 544 510 L 534 624 L 544 624 L 554 510 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 606 510 L 616 624 L 606 624 L 596 510 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 534 512 L 522 634 L 534 634 L 546 512 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 616 512 L 628 634 L 616 634 L 604 512 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="526" y="502" width="98" height="14" rx="5" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="575" cy="502" rx="70" ry="16" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="575" cy="495" rx="70" ry="15" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="575" cy="493" rx="58" ry="10" fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="1.4" opacity="0.7"/>
  </g>

  <!-- Soft upper-right warm daylight atmospheric wash -->
  <rect x="64" y="60" width="872" height="684" fill="url(#{{id}}-warm-keylight)" pointer-events="none"/>`,
};

const livingRoomOverlay: SvgAssetDef = {
  id: 'living-room-frame',
  name: 'Living Room carved oak frame',
  ariaLabel: 'Carved honey-oak Living Room cutaway border with botanical crest',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

// Pair 1A: Strawberry wing chair (400x400, feet ground baseline y=375)
const livingRoomSeatA: SvgAssetDef = {
  id: 'living-room-seat-a',
  name: 'Strawberry wing chair',
  ariaLabel: 'Plush crimson scalloped wingback reading chair with honey-oak bun feet and an embroidered strawberry cushion',
  viewBox: '0 0 400 400',
  anchor: { x: 200, y: 375 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-velvet" cx="38%" cy="26%" r="72%">
      <stop offset="0%" stop-color="#EE746A"/>
      <stop offset="48%" stop-color="#CE3E39"/>
      <stop offset="86%" stop-color="#9C2423"/>
      <stop offset="100%" stop-color="#761818"/>
    </radialGradient>
    <linearGradient id="{{id}}-cushion-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E85E54"/>
      <stop offset="65%" stop-color="#C63834"/>
      <stop offset="100%" stop-color="#922020"/>
    </linearGradient>
    <linearGradient id="{{id}}-pillow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFDF4"/>
      <stop offset="70%" stop-color="#F7E8CB"/>
      <stop offset="100%" stop-color="#E2CAA0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-legs">
    <!-- Lathe-turned honey-oak baluster bun feet touching baseline y=375 (refined from Nano Banana study) -->
    <g id="{{id}}-leg-left">
      <rect x="98" y="330" width="32" height="9" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 102 339 C 98 349 101 360 107 366 L 121 366 C 127 360 130 349 126 339 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="104" y="365" width="20" height="5.5" rx="2.5" fill="${PALETTE.oakLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 106 370 C 107 376 121 376 122 370 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
    <g id="{{id}}-leg-right">
      <rect x="270" y="330" width="32" height="9" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 274 339 C 270 349 273 360 279 366 L 293 366 C 299 360 302 349 298 339 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="276" y="365" width="20" height="5.5" rx="2.5" fill="${PALETTE.oakLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 278 370 C 279 376 293 376 294 370 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
    <path d="M 80 318 L 98 318 L 95 348 C 93 354 83 354 82 348 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 302 318 L 320 318 L 318 348 C 317 354 307 354 305 348 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>
  <g id="{{id}}-shell-back">
    <!-- Five-lobe scalloped strawberry shell backrest -->
    <path d="M 68 232 C 42 162 60 88 102 74 C 110 42 146 34 166 48 C 180 28 220 28 234 48 C 254 34 290 42 298 74 C 340 88 358 162 332 232 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Channel-tufted shell flutes -->
    <path d="M 104 76 C 118 128 126 178 130 226" fill="none" stroke="#751818" stroke-width="2.8" opacity="0.72"/>
    <path d="M 166 50 C 170 110 172 168 172 224" fill="none" stroke="#751818" stroke-width="2.6" opacity="0.68"/>
    <path d="M 234 50 C 230 110 228 168 228 224" fill="none" stroke="#751818" stroke-width="2.6" opacity="0.68"/>
    <path d="M 296 76 C 282 128 274 178 270 226" fill="none" stroke="#751818" stroke-width="2.8" opacity="0.72"/>
    <!-- Soft highlights along scallop crowns -->
    <path d="M 176 42 C 190 36 210 36 224 42" fill="none" stroke="#F8A39B" stroke-width="2.6" opacity="0.65" stroke-linecap="round"/>
    <path d="M 118 56 C 130 48 146 48 156 54" fill="none" stroke="#F8A39B" stroke-width="2.2" opacity="0.58" stroke-linecap="round"/>
    <path d="M 244 54 C 254 48 270 48 282 56" fill="none" stroke="#F8A39B" stroke-width="2.2" opacity="0.58" stroke-linecap="round"/>
  </g>
  <g id="{{id}}-arms-and-seat">
    <!-- Left rolled velvet armrest with subtle upholstery pleat -->
    <path d="M 52 218 C 44 182 96 172 114 206 C 122 222 116 254 114 334 L 74 334 C 54 304 52 256 52 218 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <path d="M 64 218 C 66 196 96 194 102 214 C 104 226 92 238 78 232" fill="none" stroke="#781A1A" stroke-width="2.2"/>
    <path d="M 66 202 C 74 190 92 188 102 198" fill="none" stroke="#F6A29A" stroke-width="2.2" opacity="0.6" stroke-linecap="round"/>
    <!-- Right rolled velvet armrest with subtle upholstery pleat -->
    <path d="M 348 218 C 356 182 304 172 286 206 C 278 222 284 254 286 334 L 326 334 C 346 304 348 256 348 218 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <path d="M 336 218 C 334 196 304 194 298 214 C 296 226 308 238 322 232" fill="none" stroke="#781A1A" stroke-width="2.2"/>
    <path d="M 334 202 C 326 190 308 188 298 198" fill="none" stroke="#F6A29A" stroke-width="2.2" opacity="0.6" stroke-linecap="round"/>
    <!-- Plump tailored seat cushion with upper and lower piped seams -->
    <path d="M 96 246 C 112 226 288 226 304 246 L 308 292 C 308 308 292 314 272 314 L 128 314 C 108 314 92 308 92 292 Z"
          fill="url(#{{id}}-cushion-base)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <path d="M 98 264 Q 200 250 302 264" fill="none" stroke="#F8A8A0" stroke-width="2.4" opacity="0.68" stroke-linecap="round"/>
    <path d="M 100 268 Q 200 254 300 268" fill="none" stroke="#7E1C1C" stroke-width="1.6" opacity="0.58"/>
    <path d="M 104 304 Q 200 310 296 304" fill="none" stroke="#781919" stroke-width="2" opacity="0.65"/>
    <!-- Lower upholstered apron skirt with inset welt seam -->
    <rect x="86" y="308" width="228" height="30" rx="9" fill="#A62524" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <rect x="94" y="314" width="212" height="18" rx="6" fill="none" stroke="#E06258" stroke-width="1.5" opacity="0.52"/>
  </g>
  <g id="{{id}}-strawberry-pillow" transform="rotate(-7 200 198)">
    <!-- Scalloped cream linen ruffle frill edge around the throw cushion (from Nano Banana study) -->
    <path d="M 134 142 Q 146 134 158 140 Q 172 132 186 138 Q 200 130 214 138 Q 228 132 242 140 Q 254 134 266 142
             Q 274 156 268 170 Q 276 184 270 198 Q 276 212 268 226 Q 274 240 266 252
             Q 254 260 242 254 Q 228 262 214 256 Q 200 264 186 256 Q 172 262 158 254 Q 146 260 134 252
             Q 126 240 132 226 Q 124 212 130 198 Q 124 184 132 170 Q 126 156 134 142 Z"
          fill="#FAF0D8" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Inner stitched pillow body -->
    <path d="M 142 152 Q 200 142 258 152 Q 266 198 258 242 Q 200 252 142 242 Q 134 198 142 152 Z"
          fill="url(#{{id}}-pillow)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 150 160 Q 200 152 250 160 Q 256 198 250 234 Q 200 242 150 234 Q 144 198 150 160 Z"
          fill="none" stroke="${PALETTE.oakMid}" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.72"/>
    <!-- Embroidered twin strawberries & serrated botanical leaves -->
    <path d="M 176 180 Q 200 162 224 178" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="182" cy="170" rx="13" ry="6.5" transform="rotate(-26 182 170)" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="216" cy="168" rx="13" ry="6.5" transform="rotate(22 216 168)" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="202" cy="162" rx="9" ry="5" transform="rotate(-6 202 162)" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <!-- Left berry -->
    <path d="M 180 184 C 193 184 198 198 194 212 C 190 222 184 226 180 228 C 176 226 170 222 166 212 C 162 198 167 184 180 184 Z"
          fill="${PALETTE.berryMid}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 170 186 L 180 178 L 190 186 L 180 192 Z" fill="${PALETTE.sageDeep}"/>
    <circle cx="176" cy="200" r="1.4" fill="#FCE7A2"/><circle cx="185" cy="204" r="1.4" fill="#FCE7A2"/><circle cx="179" cy="215" r="1.4" fill="#FCE7A2"/>
    <!-- Right berry -->
    <path d="M 220 186 C 232 186 237 199 233 212 C 229 221 224 225 220 227 C 216 225 211 221 207 212 C 203 199 208 186 220 186 Z"
          fill="${PALETTE.berryLight}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 211 188 L 220 180 L 229 188 L 220 194 Z" fill="${PALETTE.sageDeep}"/>
    <circle cx="216" cy="202" r="1.4" fill="#FCE7A2"/><circle cx="224" cy="207" r="1.4" fill="#FCE7A2"/><circle cx="220" cy="217" r="1.3" fill="#FCE7A2"/>
  </g>`,
};

// Pair 1B: Blueberry star chair (400x400, feet ground baseline y=375)
const livingRoomSeatB: SvgAssetDef = {
  id: 'living-room-seat-b',
  name: 'Blueberry star chair',
  ariaLabel: 'Periwinkle-blue velvet wingback armchair with oak feet and a plump golden star cushion',
  viewBox: '0 0 400 400',
  anchor: { x: 200, y: 375 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-velvet" cx="38%" cy="26%" r="72%">
      <stop offset="0%" stop-color="#A8AFDE"/>
      <stop offset="48%" stop-color="#7C83BD"/>
      <stop offset="86%" stop-color="#585E96"/>
      <stop offset="100%" stop-color="#3E4375"/>
    </radialGradient>
    <linearGradient id="{{id}}-seat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#969DD0"/>
      <stop offset="65%" stop-color="#7077B0"/>
      <stop offset="100%" stop-color="#4F558C"/>
    </linearGradient>
    <radialGradient id="{{id}}-star-pillow" cx="40%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFF5B5"/>
      <stop offset="55%" stop-color="#F8CE56"/>
      <stop offset="100%" stop-color="#D49524"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-legs">
    <path d="M 102 332 L 128 332 L 124 368 C 122 375 108 375 106 368 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <path d="M 272 332 L 298 332 L 294 368 C 292 375 278 375 276 368 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <path d="M 82 318 L 100 318 L 97 348 C 95 354 85 354 84 348 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 300 318 L 318 318 L 316 348 C 315 354 305 354 303 348 Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>
  <g id="{{id}}-wingback">
    <!-- Classic curved high wingback silhouette -->
    <path d="M 86 226 L 76 114 C 74 66 104 42 134 52 C 154 36 246 36 266 52 C 296 42 326 66 324 114 L 314 226 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Sculpted inner side wings -->
    <path d="M 124 62 C 138 112 134 166 118 220" fill="none" stroke="#42477A" stroke-width="2.8" opacity="0.72"/>
    <path d="M 276 62 C 262 112 266 166 282 220" fill="none" stroke="#42477A" stroke-width="2.8" opacity="0.72"/>
    <!-- Soft arched top piping highlight -->
    <path d="M 138 56 Q 200 44 262 56" fill="none" stroke="#CFD4F5" stroke-width="2.4" opacity="0.65" stroke-linecap="round"/>
  </g>
  <g id="{{id}}-arms-and-seat">
    <path d="M 56 220 C 48 184 98 176 116 208 C 122 224 116 256 114 334 L 78 334 C 58 304 56 258 56 220 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <path d="M 344 220 C 352 184 302 176 284 208 C 278 224 284 256 286 334 L 322 334 C 342 304 344 258 344 220 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <path d="M 96 246 C 114 228 286 228 304 246 L 308 292 C 308 308 292 314 272 314 L 128 314 C 108 314 92 308 92 292 Z"
          fill="url(#{{id}}-seat)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <rect x="86" y="308" width="228" height="32" rx="10" fill="#52588F" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="98" y1="320" x2="302" y2="320" stroke="#9EA5D9" stroke-width="1.6" opacity="0.55"/>
  </g>
  <g id="{{id}}-star-cushion" transform="translate(200,196) rotate(-6)">
    <!-- Plump golden plush 5-point star pillow -->
    <path d="M 0 -64 C 10 -64 16 -32 24 -24 C 34 -18 64 -18 66 -8 C 68 2 40 16 36 28 C 34 38 46 66 36 72 C 26 78 8 54 0 54 C -8 54 -26 78 -36 72 C -46 66 -34 38 -36 28 C -40 16 -68 2 -66 -8 C -64 -18 -34 -18 -24 -24 C -16 -32 -10 -64 0 -64 Z"
          fill="url(#{{id}}-star-pillow)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-12" cy="-14" r="10" fill="#FFF9D6" opacity="0.55"/>
    <path d="M -26 42 Q 0 34 26 42" fill="none" stroke="#C4851E" stroke-width="2" opacity="0.55"/>
  </g>`,
};

// Pair 2A: Toadstool lamp (300x300, base y=280)
const livingRoomSideLightA: SvgAssetDef = {
  id: 'living-room-side-light-a',
  name: 'Toadstool lamp',
  ariaLabel: 'Spotted red-capped storybook toadstool table lamp with cream base painted with strawberries',
  viewBox: '0 0 300 300',
  anchor: { x: 150, y: 280 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-cap" cx="38%" cy="28%" r="70%">
      <stop offset="0%" stop-color="#F26E5B"/>
      <stop offset="52%" stop-color="#D23C34"/>
      <stop offset="100%" stop-color="#96211F"/>
    </radialGradient>
    <linearGradient id="{{id}}-stem" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#E7CFA4"/>
      <stop offset="42%" stop-color="#FFF7E2"/>
      <stop offset="78%" stop-color="#F4DEAF"/>
      <stop offset="100%" stop-color="#D6B580"/>
    </linearGradient>
    <radialGradient id="{{id}}-warm-glow" cx="50%" cy="54%" r="48%">
      <stop offset="0%" stop-color="#FFF8C4" stop-opacity="0.56"/>
      <stop offset="48%" stop-color="#FFE082" stop-opacity="0.16"/>
      <stop offset="80%" stop-color="#FFE082" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE082" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-glow">
    <ellipse cx="150" cy="176" rx="116" ry="72" fill="url(#{{id}}-warm-glow)"/>
  </g>
  <g id="{{id}}-stem-body">
    <!-- Bulbous painted ceramic mushroom stem touching y=280 -->
    <path d="M 116 144 C 114 188 92 228 98 258 C 102 274 124 280 150 280 C 176 280 198 274 202 258 C 208 228 186 188 184 144 Z"
          fill="url(#{{id}}-stem)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <!-- Painted strawberry motif on stem base -->
    <path d="M 122 234 Q 150 218 178 232" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2.4"/>
    <ellipse cx="132" cy="224" rx="10" ry="5" transform="rotate(-24 132 224)" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <ellipse cx="168" cy="224" rx="10" ry="5" transform="rotate(24 168 224)" fill="${PALETTE.leafBright}" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <path d="M 136 238 C 144 238 148 248 145 258 C 142 264 139 266 136 267 C 133 266 130 264 127 258 C 124 248 128 238 136 238 Z"
          fill="${PALETTE.berryMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 168 234 C 175 234 178 242 176 250 C 173 256 170 258 168 259 C 166 258 163 256 160 250 C 158 242 161 234 168 234 Z"
          fill="${PALETTE.berryLight}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>
  <g id="{{id}}-cap-shade">
    <!-- Glowing underside cream mushroom gills -->
    <ellipse cx="150" cy="146" rx="94" ry="26" fill="#FFF2BA" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <g stroke="#D9A84E" stroke-width="1.4" opacity="0.65">
      <line x1="80" y1="148" x2="122" y2="146"/><line x1="98" y1="162" x2="130" y2="152"/>
      <line x1="220" y1="148" x2="178" y2="146"/><line x1="202" y1="162" x2="170" y2="152"/>
    </g>
    <!-- Crimson scalloped dome cap -->
    <path d="M 52 146 C 52 72 98 32 150 32 C 202 32 248 72 248 146 C 232 154 206 140 182 146 C 164 150 136 150 118 146 C 94 140 68 154 52 146 Z"
          fill="url(#{{id}}-cap)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Cream toadstool spots -->
    <ellipse cx="148" cy="64" rx="18" ry="12" fill="#FFF7DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="96" cy="100" rx="16" ry="12" transform="rotate(-22 96 100)" fill="#FFF7DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <ellipse cx="204" cy="96" rx="17" ry="12" transform="rotate(20 204 96)" fill="#FFF7DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="156" cy="112" r="10" fill="#FFF7DF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="74" cy="130" r="7" fill="#FFF7DF" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <circle cx="228" cy="128" r="7.5" fill="#FFF7DF" stroke="${PALETTE.ink}" stroke-width="1.4"/>
  </g>`,
};

// Pair 2B: Crescent lamp (300x300, base y=280)
const livingRoomSideLightB: SvgAssetDef = {
  id: 'living-room-side-light-b',
  name: 'Crescent lamp',
  ariaLabel: 'Glowing golden crescent moon table lamp carved with leaf vines atop an oval brass pedestal',
  viewBox: '0 0 300 300',
  anchor: { x: 150, y: 280 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-moon" cx="38%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDF0"/>
      <stop offset="48%" stop-color="#FFE996"/>
      <stop offset="86%" stop-color="#F2BF4A"/>
      <stop offset="100%" stop-color="#D49526"/>
    </radialGradient>
    <radialGradient id="{{id}}-halo" cx="50%" cy="48%" r="46%">
      <stop offset="0%" stop-color="#FFF8C8" stop-opacity="0.62"/>
      <stop offset="45%" stop-color="#F9D566" stop-opacity="0.18"/>
      <stop offset="78%" stop-color="#F9D566" stop-opacity="0"/>
      <stop offset="100%" stop-color="#F9D566" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-halo-glow">
    <circle cx="150" cy="144" r="118" fill="url(#{{id}}-halo)"/>
    ${sparkleMarkup(218, 72, 9, '#FFF8C4', '#DFAC38')}
    ${sparkleMarkup(72, 108, 7, '#FFF8C4', '#DFAC38')}
  </g>
  <g id="{{id}}-pedestal">
    <!-- Ornate carved brass-and-oak base touching y=280 -->
    <path d="M 90 278 C 88 250 108 238 150 238 C 192 238 212 250 210 278 Q 150 284 90 278 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <ellipse cx="150" cy="240" rx="50" ry="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 114 264 Q 150 256 186 264" fill="none" stroke="${PALETTE.inkGold}" stroke-width="2" stroke-dasharray="10 6"/>
  </g>
  <g id="{{id}}-crescent-body">
    <!-- Luminous crescent moon lamp shade -->
    <path d="M 184 36 C 118 40 72 96 76 158 C 80 216 130 248 188 236 C 216 230 236 210 244 188 C 204 202 158 186 144 146 C 130 106 148 62 184 36 Z"
          fill="url(#{{id}}-moon)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Delicate relief botanical vine carved along moon curve -->
    <path d="M 136 82 C 108 118 106 168 138 206" fill="none" stroke="${PALETTE.inkGold}" stroke-width="2.2" stroke-linecap="round"/>
    <g fill="${PALETTE.brassLight}" stroke="${PALETTE.inkGold}" stroke-width="1.5">
      <ellipse cx="110" cy="116" rx="11" ry="5.5" transform="rotate(-36 110 116)"/>
      <ellipse cx="128" cy="136" rx="10" ry="5" transform="rotate(28 128 136)"/>
      <ellipse cx="106" cy="158" rx="11" ry="5.5" transform="rotate(-22 106 158)"/>
      <ellipse cx="126" cy="182" rx="10" ry="5" transform="rotate(34 126 182)"/>
    </g>
  </g>`,
};

// Pair 3A: Meadow rug (500x200 wide perspective oval braided scalloped sage-green rug)
const livingRoomRugA: SvgAssetDef = {
  id: 'living-room-rug-a',
  name: 'Meadow rug',
  ariaLabel: 'Braided sage-green oval cottage rug with cream-pistachio scalloped crochet edging',
  viewBox: '0 0 500 200',
  anchor: { x: 250, y: 102 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-sage" cx="48%" cy="44%" r="60%">
      <stop offset="0%" stop-color="#A8BE86"/>
      <stop offset="68%" stop-color="#879F65"/>
      <stop offset="100%" stop-color="#6B824D"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-shadow">
    <ellipse cx="250" cy="108" rx="236" ry="76" fill="${PALETTE.inkDark}" opacity="0.2"/>
  </g>
  <g id="{{id}}-scallops">
    ${Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      const sx = 250 + Math.cos(a) * 222;
      const sy = 100 + Math.sin(a) * 72;
      return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="16" fill="#CBD79F" stroke="${PALETTE.ink}" stroke-width="2.1"/>`;
    }).join('')}
  </g>
  <g id="{{id}}-braid">
    <ellipse cx="250" cy="100" rx="216" ry="70" fill="url(#{{id}}-sage)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Concentric hand-braided yarn rings -->
    ${[
      [196, 61],
      [172, 53],
      [148, 45],
      [122, 36],
      [96, 28],
      [68, 20],
      [42, 12],
    ]
      .map(
        ([rx, ry], idx) =>
          `<ellipse cx="250" cy="100" rx="${rx}" ry="${ry}" fill="none" stroke="${idx % 2 === 0 ? '#5C7341' : '#C3D396'}" stroke-width="2.3" stroke-dasharray="9 4" opacity="0.84"/>`,
      )
      .join('')}
  </g>`,
};

// Pair 3B: Stardust rug (500x200 wide perspective oval lavender scalloped star rug)
const livingRoomRugB: SvgAssetDef = {
  id: 'living-room-rug-b',
  name: 'Stardust rug',
  ariaLabel: 'Soft periwinkle-lavender scalloped oval rug woven with glowing golden stars',
  viewBox: '0 0 500 200',
  anchor: { x: 250, y: 102 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-lav" cx="48%" cy="44%" r="60%">
      <stop offset="0%" stop-color="#C6B2E2"/>
      <stop offset="68%" stop-color="#A68FC9"/>
      <stop offset="100%" stop-color="#846CAD"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-shadow">
    <ellipse cx="250" cy="108" rx="236" ry="76" fill="${PALETTE.inkDark}" opacity="0.2"/>
  </g>
  <g id="{{id}}-scallops">
    ${Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      const sx = 250 + Math.cos(a) * 222;
      const sy = 100 + Math.sin(a) * 72;
      return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="16" fill="#D4C2EC" stroke="${PALETTE.ink}" stroke-width="2.1"/>`;
    }).join('')}
  </g>
  <g id="{{id}}-woven-starfield">
    <ellipse cx="250" cy="100" rx="216" ry="70" fill="url(#{{id}}-lav)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="250" cy="100" rx="198" ry="61" fill="none" stroke="#EDE2FA" stroke-width="2.1" stroke-dasharray="8 5" opacity="0.78"/>
    <!-- Woven golden 5-point stars -->
    ${[
      [250, 100, 22],
      [142, 98, 13],
      [358, 98, 13],
      [194, 66, 10],
      [306, 66, 10],
      [194, 134, 10],
      [306, 134, 10],
      [102, 118, 8.5],
      [398, 118, 8.5],
    ]
      .map(([cx, cy, r]) => {
        const pts: string[] = [];
        for (let i = 0; i < 10; i++) {
          const a = (-90 + i * 36) * (Math.PI / 180);
          const rad = i % 2 === 0 ? r : r * 0.45;
          pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="${PALETTE.brassLight}" stroke="${PALETTE.inkGold}" stroke-width="1.3" stroke-linejoin="round"/>`;
      })
      .join('')}
  </g>`,
};

export const livingRoomArt: RoomArtDefinition = {
  roomId: 'living-room',
  name: 'Living Room',
  storey: 1,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['Strawberry Sunday', 'Moonbeam Velvet'],
  shell: livingRoomShell,
  shellOverlay: livingRoomOverlay,
  supportingAssets: [livingRoomOverlay],
  pairAssets: [
    livingRoomSeatA,
    livingRoomSeatB,
    livingRoomSideLightA,
    livingRoomSideLightB,
    livingRoomRugA,
    livingRoomRugB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wallpaper',
      slotType: 'wallpaper',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 345, y: 145 },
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
      hotspot: { x: 168, y: 696 },
    },
    {
      slotId: 'wall-art',
      label: 'Picture',
      slotType: 'wall-art',
      x: 422,
      y: 136,
      width: 196,
      height: 178,
      zIndex: 30,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 520, y: 224 },
    },
    {
      slotId: 'curtain',
      label: 'Window curtains',
      slotType: 'curtain',
      x: 72,
      y: 96,
      width: 232,
      height: 404,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 188, y: 170 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 186,
      y: 590,
      width: 628,
      height: 162,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 500, y: 676 },
    },
    {
      slotId: 'seat',
      label: 'Reading chair',
      slotType: 'seat',
      x: 94,
      y: 314,
      width: 390,
      height: 390,
      zIndex: 55,
      editable: true,
      acceptsSharedTypes: ['seat'],
      hotspot: { x: 288, y: 500 },
    },
    {
      slotId: 'bookshelf',
      label: 'My bookshelf',
      slotType: 'bookshelf',
      x: 660,
      y: 118,
      width: 274,
      height: 530,
      zIndex: 60,
      editable: false,
      protected: true,
      hotspot: { x: 798, y: 384 },
    },
    {
      slotId: 'side-light',
      label: 'Table lamp',
      slotType: 'side-light',
      x: 472,
      y: 308,
      width: 206,
      height: 206,
      zIndex: 70,
      editable: true,
      acceptsSharedTypes: ['side-light', 'tabletop', 'plant'],
      hotspot: { x: 575, y: 422 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'living-room-seat-a',
      slotId: 'seat',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 1,
    },
    {
      assetId: 'living-room-seat-b',
      slotId: 'seat',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 2,
    },
    {
      assetId: 'living-room-side-light-a',
      slotId: 'side-light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Strawberry Garden', 'Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'living-room-side-light-b',
      slotId: 'side-light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: false,
      collections: ['Moon and Stars', 'Fairy Garden'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'living-room-rug-a',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'living-room-rug-b',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
  ],
  lookA: {
    wallpaper: 'detail-wall-strawberries',
    flooring: 'detail-oak-floor',
    'wall-art': 'detail-frame-botanical',
    seat: 'living-room-seat-a',
    'side-light': 'living-room-side-light-a',
    rug: 'living-room-rug-a',
  },
  lookB: {
    wallpaper: 'detail-wall-stars',
    flooring: 'detail-oak-floor',
    'wall-art': 'detail-frame-moon',
    seat: 'living-room-seat-b',
    'side-light': 'living-room-side-light-b',
    rug: 'living-room-rug-b',
  },
  starterLayout: {
    wallpaper: 'detail-wall-strawberries',
    flooring: 'detail-oak-floor',
    'wall-art': 'detail-frame-botanical',
    seat: 'living-room-seat-a',
    'side-light': 'living-room-side-light-a',
  },
};
