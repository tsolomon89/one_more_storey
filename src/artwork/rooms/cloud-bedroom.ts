import {
  PALETTE,
  castShadowEllipse,
  carvedOakRoomOverlay,
  floorPlanksMarkup,
  oakFrameDefs,
  sparkleMarkup,
} from '../tokens';
import type { RoomArtDefinition, SvgAssetDef } from '../types';

/**
 * Helper: renders a tiny 5-point decorative star for twilight clouds and fabrics.
 */
function miniStar(cx: number, cy: number, r: number, fill = '#FFF2A6', stroke = '#C28B28'): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (-90 + i * 36) * (Math.PI / 180);
    const rad = i % 2 === 0 ? r : r * 0.44;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="0.9" stroke-linejoin="round"/>`;
}

const cloudBedroomShell: SvgAssetDef = {
  id: 'cloud-bedroom-shell',
  name: 'Cloud bedroom architecture',
  ariaLabel: 'Dreamy arched bedroom architecture with a right-hand arched sky window and ceiling mobile mount',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-glass-sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
      <stop offset="50%" stop-color="#FFF7DC" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.0"/>
    </linearGradient>
    <linearGradient id="{{id}}-vignette" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2A2044" stop-opacity="0.22"/>
      <stop offset="18%" stop-color="#2A2044" stop-opacity="0"/>
      <stop offset="88%" stop-color="#2A2044" stop-opacity="0"/>
      <stop offset="100%" stop-color="#2A2044" stop-opacity="0.14"/>
    </linearGradient>
    <clipPath id="{{id}}-win-clip">
      <path d="M 744 468 L 744 276 C 744 214 780 180 822 180 C 864 180 896 214 896 276 L 896 468 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-depth">
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-vignette)"/>
    <!-- Ceiling brass hook medallion supporting either hanging mobile -->
    <ellipse cx="500" cy="84" rx="22" ry="8" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="500" cy="92" r="6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>

  <g id="{{id}}-arched-window">
    <!-- Outer warm wood wall reveal (transparent glass center reveals whichever twilight/dawn sky wallpaper is equipped!) -->
    <path d="M 730 478 L 730 274 C 730 202 770 166 822 166 C 874 166 910 202 910 274 L 910 478 L 894 478 L 894 276 C 894 216 862 182 822 182 C 782 182 746 216 746 276 L 746 478 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Subtle luminous glass reflection inside transparent window panes -->
    <g clip-path="url(#{{id}}-win-clip)">
      <rect x="742" y="178" width="158" height="292" fill="url(#{{id}}-glass-sheen)"/>
      <path d="M 756 226 L 882 320" stroke="#FFFFFF" stroke-width="10" opacity="0.14" stroke-linecap="round"/>
      <path d="M 756 266 L 848 336" stroke="#FFFFFF" stroke-width="5" opacity="0.12" stroke-linecap="round"/>
    </g>
    <!-- Wooden muntin bars -->
    <g id="{{id}}-muntins" stroke="${PALETTE.ink}" stroke-width="1.8">
      <rect x="817" y="182" width="9" height="288" fill="url(#{{id}}-oak-v)"/>
      <rect x="744" y="294" width="152" height="9" fill="url(#{{id}}-oak-h)"/>
      <rect x="744" y="382" width="152" height="9" fill="url(#{{id}}-oak-h)"/>
    </g>
    <!-- Moulded window sill -->
    <rect x="720" y="468" width="198" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="728" y="484" width="182" height="9" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <line x1="728" y1="474" x2="910" y2="474" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.78"/>
  </g>`,
};

const cloudBedroomOverlay: SvgAssetDef = {
  id: 'cloud-bedroom-frame-overlay',
  name: 'Cloud bedroom carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the cloud bedroom',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

/* ---------- Pair 1: Cloud Beds (same footprint & cushion perch; NO baked pillow!) ---------- */

const cloudBedroomBedA: SvgAssetDef = {
  id: 'cloud-bedroom-bed-a',
  name: 'Lilac cloud bed',
  ariaLabel: 'Soft white puffy cloud bed with a lilac star-studded quilt and periwinkle throw',
  viewBox: '0 0 680 390',
  anchor: { x: 340, y: 368 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-cloud-top" cx="42%" cy="28%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="52%" stop-color="#F6F2FB"/>
      <stop offset="84%" stop-color="#D7D0E9"/>
      <stop offset="100%" stop-color="#B1A9CE"/>
    </radialGradient>
    <radialGradient id="{{id}}-cloud-front" cx="44%" cy="26%" r="72%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="48%" stop-color="#F3EFFA"/>
      <stop offset="82%" stop-color="#D1C9E6"/>
      <stop offset="100%" stop-color="#A79EC7"/>
    </radialGradient>
    <linearGradient id="{{id}}-lilac-quilt" x1="0" y1="0" x2="1" y2="0.7">
      <stop offset="0%" stop-color="#C8B2E6"/>
      <stop offset="52%" stop-color="#AE92D6"/>
      <stop offset="100%" stop-color="#876AB3"/>
    </linearGradient>
    <linearGradient id="{{id}}-blue-throw" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0%" stop-color="#9EB2E8"/>
      <stop offset="55%" stop-color="#7B93D4"/>
      <stop offset="100%" stop-color="#5B73B6"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(342, 366, 302, 22, 0.22)}
  </g>

  <g id="{{id}}-back-clouds">
    <!-- Billowing sculpted cloud headboard -->
    <path d="M 68 242 C 42 204 54 148 98 134 C 102 82 152 46 212 52 C 242 20 318 20 352 56 C 402 48 450 78 462 126 C 508 122 556 154 558 204 L 548 264 L 78 264 Z"
          fill="url(#{{id}}-cloud-top)" stroke="${PALETTE.inkSoft}" stroke-width="2.3" stroke-linejoin="round"/>
    <!-- Inner puff contour shading -->
    <path d="M 106 138 C 126 118 164 118 184 140" fill="none" stroke="#BDB4D6" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M 214 68 C 248 56 306 58 338 82" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.85" stroke-linecap="round"/>
    <path d="M 358 74 C 392 70 426 88 438 118" fill="none" stroke="#C5BCDD" stroke-width="2" stroke-linecap="round"/>
  </g>

  <g id="{{id}}-bedding">
    <!-- Cozy lilac quilted mattress -->
    <path d="M 142 222 C 204 176 376 164 494 188 C 542 200 578 228 588 268 L 548 318 L 166 318 L 122 268 Z"
          fill="url(#{{id}}-lilac-quilt)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Soft curved quilting lines on lilac sheet -->
    <path d="M 182 214 C 248 188 332 182 402 192" fill="none" stroke="#DFCEF5" stroke-width="1.8" opacity="0.72"/>
    <path d="M 212 246 C 276 218 352 208 424 218" fill="none" stroke="#DFCEF5" stroke-width="1.6" opacity="0.65"/>
    <path d="M 252 276 C 304 248 366 238 432 246" fill="none" stroke="#8062AD" stroke-width="1.5" opacity="0.45"/>

    <!-- Folded periwinkle starry throw blanket across foot of bed -->
    <path d="M 304 294 C 324 228 408 182 512 188 C 554 192 584 216 594 252 L 548 314 L 304 314 Z"
          fill="url(#{{id}}-blue-throw)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Turned top border of throw -->
    <path d="M 308 286 C 330 226 408 188 504 192" fill="none" stroke="#D2DEF8" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Tiny golden stars sprinkled on throw -->
    ${miniStar(388, 248, 6.5)}
    ${miniStar(446, 224, 5.5)}
    ${miniStar(496, 214, 6)}
    ${miniStar(428, 266, 5)}
    ${miniStar(360, 286, 5.5)}
    ${miniStar(534, 238, 5)}
    <circle cx="412" cy="236" r="2.2" fill="#FFF7C8"/>
    <circle cx="472" cy="242" r="2" fill="#FFF7C8"/>
    <circle cx="386" cy="274" r="2" fill="#FFF7C8"/>
  </g>

  <g id="{{id}}-front-clouds">
    <!-- Puffy foreground cloud pillows wrapping left, front, and right -->
    <path d="M 78 352 C 36 336 28 286 58 258 C 46 226 78 192 118 202 C 142 188 180 202 188 228 C 218 228 242 252 244 282 C 266 270 304 276 322 296 C 344 272 390 264 422 280 C 442 232 498 208 552 224 C 598 214 646 248 644 298 C 646 338 614 366 568 368 C 524 374 472 372 426 364 C 374 376 306 376 254 364 C 202 376 124 372 78 352 Z"
          fill="url(#{{id}}-cloud-front)" stroke="${PALETTE.inkSoft}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Soft painterly cloud billows & sunny highlights -->
    <path d="M 86 242 C 110 218 158 218 178 242" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.85" stroke-linecap="round"/>
    <path d="M 122 276 C 150 250 206 250 232 280" fill="none" stroke="#B6AED2" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M 452 268 C 478 232 544 224 584 246" fill="none" stroke="#FFFFFF" stroke-width="4.2" opacity="0.88" stroke-linecap="round"/>
    <path d="M 332 308 C 362 288 412 288 438 312" fill="none" stroke="#B6AED2" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M 86 336 C 146 356 218 354 256 340 C 314 358 378 356 426 342 C 480 356 544 356 604 336" fill="none" stroke="#9E94BF" stroke-width="2.5" opacity="0.55" stroke-linecap="round"/>
  </g>`,
};

const cloudBedroomBedB: SvgAssetDef = {
  id: 'cloud-bedroom-bed-b',
  name: 'Peach shell cloud bed',
  ariaLabel: 'Warm peach puffy cloud bed with a golden scalloped seashell headboard and apricot blanket',
  viewBox: '0 0 680 390',
  anchor: { x: 340, y: 368 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-shell-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF2BD"/>
      <stop offset="38%" stop-color="#FAD383"/>
      <stop offset="82%" stop-color="#E7A65B"/>
      <stop offset="100%" stop-color="#C87E3D"/>
    </linearGradient>
    <radialGradient id="{{id}}-peach-cloud" cx="44%" cy="26%" r="72%">
      <stop offset="0%" stop-color="#FFF2E4"/>
      <stop offset="46%" stop-color="#FCD3B8"/>
      <stop offset="82%" stop-color="#EDA888"/>
      <stop offset="100%" stop-color="#D48469"/>
    </radialGradient>
    <linearGradient id="{{id}}-apricot-quilt" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0%" stop-color="#FDE0C6"/>
      <stop offset="50%" stop-color="#F7B88E"/>
      <stop offset="100%" stop-color="#E18D66"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(342, 366, 302, 22, 0.22)}
  </g>

  <g id="{{id}}-shell-headboard">
    <!-- Scalloped golden clam-shell headboard -->
    <path d="M 152 216 C 122 178 124 128 164 114 C 170 76 212 58 248 72 C 268 38 326 38 346 72 C 384 58 424 78 430 116 C 468 130 470 178 440 216 Z"
          fill="url(#{{id}}-shell-gold)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Inner shell ribbing flutes -->
    <path d="M 297 204 L 180 124 M 297 204 L 222 86 M 297 204 L 270 64 M 297 204 L 324 64 M 297 204 L 372 86 M 297 204 L 414 124"
          stroke="#C27B36" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
    <path d="M 297 204 L 200 104 M 297 204 L 246 72 M 297 204 L 297 56 M 297 204 L 348 72 M 297 204 L 394 104"
          stroke="#FFF7D4" stroke-width="2.4" stroke-linecap="round" opacity="0.68"/>
    <!-- Side back peach clouds flanking shell -->
    <path d="M 64 252 C 48 202 74 152 126 154 C 156 156 178 178 182 208 L 166 260 Z"
          fill="url(#{{id}}-peach-cloud)" stroke="${PALETTE.inkSoft}" stroke-width="2.2"/>
    <path d="M 424 202 C 440 162 496 152 536 180 C 562 198 570 232 558 260 L 424 260 Z"
          fill="url(#{{id}}-peach-cloud)" stroke="${PALETTE.inkSoft}" stroke-width="2.2"/>
  </g>

  <g id="{{id}}-bedding">
    <!-- Cozy draped apricot scalloped throw & mattress -->
    <path d="M 134 226 C 204 188 418 184 532 206 C 568 214 590 238 594 274 L 542 326 L 152 326 L 116 270 Z"
          fill="url(#{{id}}-apricot-quilt)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Flowing draped apricot blanket folds -->
    <path d="M 192 318 C 228 242 326 202 478 206 C 534 208 572 226 588 258 L 548 318 Z"
          fill="url(#{{id}}-apricot-quilt)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 222 308 C 266 246 356 218 486 222" fill="none" stroke="#FFF0DC" stroke-width="3.2" opacity="0.72" stroke-linecap="round"/>
    <path d="M 264 312 C 304 262 384 238 498 242" fill="none" stroke="#D17B58" stroke-width="2" opacity="0.5" stroke-linecap="round"/>
    <!-- Scalloped hem along blanket drape -->
    <path d="M 186 320 Q 204 294 222 304 Q 242 276 266 286 Q 288 262 314 272 Q 344 248 378 260"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2" stroke-linecap="round"/>
  </g>

  <g id="{{id}}-front-clouds">
    <!-- Puffy warm peach foreground cloud bolsters -->
    <path d="M 78 352 C 36 336 28 286 58 258 C 46 226 78 192 118 202 C 142 188 180 202 188 228 C 218 228 242 252 244 282 C 266 270 304 276 322 296 C 344 272 390 264 422 280 C 442 232 498 208 552 224 C 598 214 646 248 644 298 C 646 338 614 366 568 368 C 524 374 472 372 426 364 C 374 376 306 376 254 364 C 202 376 124 372 78 352 Z"
          fill="url(#{{id}}-peach-cloud)" stroke="${PALETTE.inkSoft}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 86 242 C 110 218 158 218 178 242" fill="none" stroke="#FFF6EC" stroke-width="4" opacity="0.82" stroke-linecap="round"/>
    <path d="M 452 268 C 478 232 544 224 584 246" fill="none" stroke="#FFF6EC" stroke-width="4.2" opacity="0.82" stroke-linecap="round"/>
    <path d="M 86 336 C 146 356 218 354 256 340 C 314 358 378 356 426 342 C 480 356 544 356 604 336" fill="none" stroke="#C5775B" stroke-width="2.5" opacity="0.55" stroke-linecap="round"/>
  </g>`,
};

/* ---------- Pair 2: Mobiles (glow is in its own separate ambient layer!) ---------- */

const cloudBedroomMobileA: SvgAssetDef = {
  id: 'cloud-bedroom-mobile-a',
  name: 'Moon mobile',
  ariaLabel: 'Hanging golden crescent moon mobile flanked by two dangling star charms',
  viewBox: '0 0 300 280',
  anchor: { x: 150, y: 12 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-moon-gold" cx="38%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDE0"/>
      <stop offset="46%" stop-color="#FCE074"/>
      <stop offset="85%" stop-color="#E5A935"/>
      <stop offset="100%" stop-color="#BA7A1B"/>
    </radialGradient>
    <linearGradient id="{{id}}-star-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF9C9"/>
      <stop offset="55%" stop-color="#FAD961"/>
      <stop offset="100%" stop-color="#D49526"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-hanging-cords">
    <!-- Main central beaded brass cord -->
    <line x1="150" y1="8" x2="150" y2="86" stroke="${PALETTE.ink}" stroke-width="4"/>
    <line x1="150" y1="8" x2="150" y2="86" stroke="#F4D066" stroke-width="2"/>
    <circle cx="150" cy="24" r="4.5" fill="#F9DC6D" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <circle cx="150" cy="46" r="4" fill="#F9DC6D" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <circle cx="150" cy="70" r="6" fill="#F9DC6D" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Left and right delicate golden chains for flanking stars -->
    <line x1="58" y1="22" x2="58" y2="178" stroke="#E0B24C" stroke-width="2.2" stroke-dasharray="4 3"/>
    <line x1="242" y1="26" x2="242" y2="194" stroke="#E0B24C" stroke-width="2.2" stroke-dasharray="4 3"/>
  </g>

  <g id="{{id}}-crescent-moon">
    <!-- Sculpted plump golden crescent moon -->
    <path d="M 164 82 C 110 82 74 128 84 180 C 94 234 148 264 202 246 C 218 240 230 228 236 214 C 194 226 150 202 142 162 C 136 126 154 96 180 84 C 175 82 170 82 164 82 Z"
          fill="url(#{{id}}-moon-gold)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Inner sculpted rim highlight -->
    <path d="M 152 94 C 112 104 92 144 100 184 C 108 222 148 244 190 236"
          fill="none" stroke="#FFFCE6" stroke-width="3.2" opacity="0.72" stroke-linecap="round"/>
    <!-- Embossed tiny stars & filigree swirls on moon surface -->
    ${miniStar(116, 152, 8, '#FFFCE0', '#C48A20')}
    ${miniStar(118, 194, 7, '#FFFCE0', '#C48A20')}
    ${miniStar(154, 224, 9, '#FFFCE0', '#C48A20')}
    ${miniStar(132, 118, 5.5, '#FFFCE0', '#C48A20')}
    <circle cx="102" cy="172" r="2.6" fill="#FFFCE0"/>
    <circle cx="136" cy="212" r="2.4" fill="#FFFCE0"/>
    <circle cx="182" cy="230" r="2.6" fill="#FFFCE0"/>
  </g>

  <g id="{{id}}-flanking-stars">
    <!-- Left hanging star -->
    <polygon points="58,162 66,182 88,184 71,197 76,218 58,206 40,218 45,197 28,184 50,182"
             fill="url(#{{id}}-star-gold)" stroke="${PALETTE.ink}" stroke-width="2.1" stroke-linejoin="round"/>
    <circle cx="54" cy="186" r="4" fill="#FFFDE8" opacity="0.85"/>
    <!-- Right hanging star -->
    <polygon points="242,178 249,195 268,197 253,208 258,226 242,216 226,226 231,208 216,197 235,195"
             fill="url(#{{id}}-star-gold)" stroke="${PALETTE.ink}" stroke-width="2.1" stroke-linejoin="round"/>
    <circle cx="238" cy="199" r="3.6" fill="#FFFDE8" opacity="0.85"/>
  </g>`,
};

const cloudBedroomMobileB: SvgAssetDef = {
  id: 'cloud-bedroom-mobile-b',
  name: 'Sun mobile',
  ariaLabel: 'Golden arched hanging mobile with a radiant carved sun and two dangling cream clouds',
  viewBox: '0 0 300 280',
  anchor: { x: 150, y: 12 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-sun-face" cx="42%" cy="38%" r="64%">
      <stop offset="0%" stop-color="#FFFDE2"/>
      <stop offset="48%" stop-color="#FDE06A"/>
      <stop offset="86%" stop-color="#E6A12E"/>
      <stop offset="100%" stop-color="#C2761B"/>
    </radialGradient>
    <linearGradient id="{{id}}-bar-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF3B8"/>
      <stop offset="50%" stop-color="#E5AF3E"/>
      <stop offset="100%" stop-color="#A66E18"/>
    </linearGradient>
    <radialGradient id="{{id}}-mini-cloud" cx="45%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="65%" stop-color="#F8E7D2"/>
      <stop offset="100%" stop-color="#DFC09F"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-arch-frame">
    <!-- Top suspension stem & brass rings -->
    <line x1="150" y1="10" x2="150" y2="54" stroke="${PALETTE.ink}" stroke-width="4.5"/>
    <line x1="150" y1="10" x2="150" y2="54" stroke="#F6D569" stroke-width="2.2"/>
    <circle cx="150" cy="24" r="5" fill="#F8D96B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Curved brass balance arch -->
    <path d="M 52 104 C 84 44 216 44 248 104" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 52 104 C 84 44 216 44 248 104" fill="none" stroke="url(#{{id}}-bar-gold)" stroke-width="6.5" stroke-linecap="round"/>
    <circle cx="52" cy="106" r="6" fill="#F8D96B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="248" cy="106" r="6" fill="#F8D96B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="150" cy="59" r="7" fill="#F8D96B" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Hanging cords -->
    <line x1="150" y1="64" x2="150" y2="112" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="52" y1="112" x2="52" y2="206" stroke="#C88D2A" stroke-width="2"/>
    <line x1="248" y1="112" x2="248" y2="206" stroke="#C88D2A" stroke-width="2"/>
  </g>

  <g id="{{id}}-radiant-sun">
    <!-- 10 carved golden flame & straight sunbeams -->
    <path d="M 150 96 L 159 124 L 184 108 L 178 136 L 208 134 L 190 156 L 216 170 L 188 180 L 204 206 L 176 198 L 178 228 L 156 208 L 150 236 L 144 208 L 122 228 L 124 198 L 96 206 L 112 180 L 84 170 L 110 156 L 92 134 L 122 136 L 116 108 L 141 124 Z"
          fill="#F0B136" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Warm sculpted sun disc -->
    <circle cx="150" cy="166" r="36" fill="url(#{{id}}-sun-face)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <circle cx="150" cy="166" r="26" fill="none" stroke="#FFF9D6" stroke-width="2" opacity="0.72"/>
    <circle cx="141" cy="156" r="8" fill="#FFFFFF" opacity="0.55"/>
  </g>

  <g id="{{id}}-dangling-clouds">
    <!-- Left puffy cream cloud charm -->
    <path d="M 24 238 C 12 232 14 214 28 210 C 32 194 56 190 66 204 C 82 204 92 222 82 236 C 72 246 36 246 24 238 Z"
          fill="url(#{{id}}-mini-cloud)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Right puffy cream cloud charm -->
    <path d="M 222 238 C 210 232 212 214 226 210 C 230 194 254 190 264 204 C 280 204 290 222 280 236 C 270 246 234 246 222 238 Z"
          fill="url(#{{id}}-mini-cloud)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

/* ---------- Pair 3: Cushions ---------- */

const cloudBedroomCushionA: SvgAssetDef = {
  id: 'cloud-bedroom-cushion-a',
  name: 'Star pillow',
  ariaLabel: 'Plump golden-yellow plush star-shaped bedroom cushion with stitched edge',
  viewBox: '0 0 220 200',
  anchor: { x: 110, y: 176 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-star-plush" cx="44%" cy="38%" r="64%">
      <stop offset="0%" stop-color="#FFF5BA"/>
      <stop offset="48%" stop-color="#FAD46B"/>
      <stop offset="86%" stop-color="#E1A33A"/>
      <stop offset="100%" stop-color="#BA7A20"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(110, 178, 66, 12, 0.2)}
  </g>
  <g id="{{id}}-star-cushion">
    <!-- Rounded plump 5-point cushion silhouette -->
    <path d="M 110 18 C 120 18 134 52 142 62 C 154 66 194 68 198 78 C 202 88 172 114 166 126 C 166 138 180 174 170 182 C 160 190 124 166 110 164 C 96 166 60 190 50 182 C 40 174 54 138 54 126 C 48 114 18 88 22 78 C 26 68 66 66 78 62 C 86 52 100 18 110 18 Z"
          fill="url(#{{id}}-star-plush)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Stitched plush piping seam -->
    <path d="M 110 28 C 118 28 129 58 136 67 C 148 70 182 72 186 80 C 189 88 164 111 158 122 C 158 133 170 164 162 171 C 154 178 123 158 110 156 C 97 158 66 178 58 171 C 50 164 62 133 62 122 C 56 111 31 88 34 80 C 38 72 72 70 84 67 C 91 58 102 28 110 28 Z"
          fill="none" stroke="#C58826" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.72"/>
    <!-- Soft plush center dimple & sheen -->
    <ellipse cx="104" cy="96" rx="22" ry="18" fill="#FFFCE2" opacity="0.38"/>
    <circle cx="110" cy="108" r="4" fill="#C98A28" opacity="0.32"/>
  </g>`,
};

const cloudBedroomCushionB: SvgAssetDef = {
  id: 'cloud-bedroom-cushion-b',
  name: 'Rainbow pillow',
  ariaLabel: 'Arched pastel rainbow pillow nestled between two fluffy cream cloud tufts',
  viewBox: '0 0 240 170',
  anchor: { x: 120, y: 152 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-tuft" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="65%" stop-color="#F4E5D2"/>
      <stop offset="100%" stop-color="#D7BEA0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(120, 154, 96, 12, 0.2)}
  </g>
  <g id="{{id}}-rainbow-arcs">
    <!-- Outer coral-pink arc -->
    <path d="M 32 134 A 88 88 0 0 1 208 134 L 188 134 A 68 68 0 0 0 52 134 Z"
          fill="#EC978F" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Warm apricot-gold arc -->
    <path d="M 52 134 A 68 68 0 0 1 188 134 L 169 134 A 49 49 0 0 0 71 134 Z"
          fill="#F7C77C" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Soft sage-mint arc -->
    <path d="M 71 134 A 49 49 0 0 1 169 134 L 151 134 A 31 31 0 0 0 89 134 Z"
          fill="#B6CEB4" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Inner lavender-periwinkle arch fill -->
    <path d="M 89 134 A 31 31 0 0 1 151 134 Z"
          fill="#A9A2CD" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Quilted dashed stitching along rainbow arcs -->
    <path d="M 42 130 A 78 78 0 0 1 198 130" fill="none" stroke="#FFF2E8" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.75"/>
    <path d="M 61 130 A 59 59 0 0 1 179 130" fill="none" stroke="#FFF8DC" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.75"/>
    <path d="M 80 130 A 40 40 0 0 1 160 130" fill="none" stroke="#EDF8EC" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.75"/>
  </g>
  <g id="{{id}}-cloud-tufts">
    <!-- Left puffy cream cloud base tuft -->
    <path d="M 24 150 C 12 144 14 124 28 120 C 34 102 58 98 70 112 C 86 112 96 130 86 146 C 74 156 36 156 24 150 Z"
          fill="url(#{{id}}-tuft)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Right puffy cream cloud base tuft -->
    <path d="M 154 146 C 144 130 154 112 170 112 C 182 98 206 102 212 120 C 226 124 228 144 216 150 C 204 156 166 156 154 146 Z"
          fill="url(#{{id}}-tuft)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>`,
};

/* ---------- Supporting Assets (Skies, Floors, Canopies, Glows, Rugs) ---------- */

const cloudWallMoonMilk: SvgAssetDef = {
  id: 'cloud-bedroom-wall-moon-milk',
  name: 'Moon milk twilight sky',
  ariaLabel: 'Periwinkle starry twilight bedroom sky with drifting lilac dusk clouds',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#535691"/>
      <stop offset="48%" stop-color="#797BB7"/>
      <stop offset="86%" stop-color="#A6A3D2"/>
      <stop offset="100%" stop-color="#BDB8DF"/>
    </linearGradient>
    <linearGradient id="{{id}}-cloud-bank" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D4CEEB" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#9A96C8" stop-opacity="0.88"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-sky-bg">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-sky)"/>
    <!-- Dreamy twilight clouds floating across the horizon and window -->
    <path d="M 0 382 C 56 320 154 316 218 354 C 272 288 386 284 446 336 C 512 284 612 290 666 344 C 724 294 816 298 872 346 L 872 560 L 0 560 Z"
          fill="url(#{{id}}-cloud-bank)"/>
    <path d="M 556 266 C 594 228 662 228 696 262 C 742 232 820 238 872 276 L 872 368 L 534 368 Z"
          fill="#CFC7E8" opacity="0.52"/>
    <!-- Twinkling twilight stars & stardust motes -->
    ${sparkleMarkup(210, 128, 7, '#FFF4B8', '#D19D3B')}
    ${sparkleMarkup(286, 178, 5, '#FFF4B8', '#D19D3B')}
    ${sparkleMarkup(348, 102, 6, '#FFF4B8', '#D19D3B')}
    ${sparkleMarkup(542, 114, 7, '#FFF4B8', '#D19D3B')}
    ${sparkleMarkup(604, 166, 6, '#FFF4B8', '#D19D3B')}
    ${sparkleMarkup(742, 186, 6, '#FFF4B8', '#D19D3B')}
    ${sparkleMarkup(792, 242, 5, '#FFF4B8', '#D19D3B')}
    ${sparkleMarkup(426, 224, 5, '#FFF4B8', '#D19D3B')}
    <circle cx="182" cy="186" r="2.2" fill="#FFF7CC" opacity="0.85"/>
    <circle cx="326" cy="212" r="2" fill="#FFF7CC" opacity="0.8"/>
    <circle cx="496" cy="198" r="2.4" fill="#FFF7CC" opacity="0.85"/>
    <circle cx="576" cy="222" r="2" fill="#FFF7CC" opacity="0.8"/>
    <circle cx="718" cy="236" r="2.4" fill="#FFF7CC" opacity="0.85"/>
    <circle cx="776" cy="196" r="2" fill="#FFF7CC" opacity="0.8"/>
  </g>`,
};

const cloudWallSunrise: SvgAssetDef = {
  id: 'cloud-bedroom-wall-sunrise',
  name: 'Peach sunrise sky',
  ariaLabel: 'Rose-lavender and apricot dawn sky wallpaper filled with rosy golden sunrise clouds',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A67498"/>
      <stop offset="44%" stop-color="#CE92AC"/>
      <stop offset="80%" stop-color="#F2B8A6"/>
      <stop offset="100%" stop-color="#FAD4B4"/>
    </linearGradient>
    <linearGradient id="{{id}}-dawn-clouds" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFE2C2" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#E7A59D" stop-opacity="0.86"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-dawn-bg">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-dawn)"/>
    <!-- Rosy morning clouds across horizon and arched window -->
    <path d="M 0 388 C 68 326 168 324 234 364 C 294 298 408 294 468 346 C 534 292 632 296 686 348 C 742 296 822 302 872 346 L 872 560 L 0 560 Z"
          fill="url(#{{id}}-dawn-clouds)"/>
    <path d="M 596 286 C 638 242 706 244 742 280 C 784 248 836 254 872 288 L 872 396 L 568 396 Z"
          fill="#FFDFB8" opacity="0.56"/>
    <!-- Subtle morning sky glints -->
    ${sparkleMarkup(238, 134, 5.5, '#FFF5C4', '#DDA052')}
    ${sparkleMarkup(362, 108, 4.5, '#FFF5C4', '#DDA052')}
    ${sparkleMarkup(588, 128, 5.5, '#FFF5C4', '#DDA052')}
    ${sparkleMarkup(754, 198, 5, '#FFF5C4', '#DDA052')}
    <circle cx="310" cy="184" r="2.2" fill="#FFF7D4" opacity="0.8"/>
    <circle cx="524" cy="192" r="2" fill="#FFF7D4" opacity="0.8"/>
    <circle cx="788" cy="242" r="2.2" fill="#FFF7D4" opacity="0.8"/>
  </g>`,
};

const cloudFloorMoonMilk: SvgAssetDef = {
  id: 'cloud-bedroom-floor-moon-milk',
  name: 'Twilight lavender floorboards',
  ariaLabel: 'Soft periwinkle-lavender painted wooden floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-fl" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6B659A"/>
      <stop offset="35%" stop-color="#8B84B8"/>
      <stop offset="100%" stop-color="#766FA3"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-floor">
    <rect x="0" y="24" width="872" height="126" fill="url(#{{id}}-fl)"/>
    <g stroke="#554F7E" stroke-width="1.3" opacity="0.55">
      <line x1="0" y1="45" x2="872" y2="45"/>
      <line x1="0" y1="68" x2="872" y2="68"/>
      <line x1="0" y1="92" x2="872" y2="92"/>
      <line x1="0" y1="116" x2="872" y2="116"/>
      <line x1="0" y1="138" x2="872" y2="138"/>
    </g>
    <rect x="0" y="2" width="872" height="22" fill="#635D90" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

const cloudFloorSunrise: SvgAssetDef = {
  id: 'cloud-bedroom-floor-sunrise',
  name: 'Warm dawn oak floorboards',
  ariaLabel: 'Sunlit warm honey-oak floorboards under the sunrise sky',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 24, 872, 126, '{{id}}', 'oak'),
};

const cloudCanopyMoonMilk: SvgAssetDef = {
  id: 'cloud-bedroom-canopy-moon-milk',
  name: 'Lilac starlight canopy',
  ariaLabel: 'Sheer gauzy lilac-periwinkle canopy curtains dusted with tiny stars framing the ceiling and sides',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sheer-l" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#B09ED8" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#DDD2F5" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#C2B2E8" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="{{id}}-sheer-r" x1="1" y1="0" x2="0" y2="0.4">
      <stop offset="0%" stop-color="#B09ED8" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#DDD2F5" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#C2B2E8" stop-opacity="0.45"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-canopy">
    <!-- Sweeping left sheer canopy valance & side drape -->
    <path d="M 64 76 L 496 76 C 436 176 346 254 188 296 C 148 396 142 544 146 734 C 118 742 84 742 64 732 Z"
          fill="url(#{{id}}-sheer-l)" stroke="${PALETTE.inkSoft}" stroke-width="2"/>
    <path d="M 64 76 C 188 188 308 196 426 76" fill="none" stroke="#F4EDFF" stroke-width="2.4" opacity="0.7"/>
    <path d="M 64 114 C 176 232 288 228 380 76" fill="none" stroke="#8F7CBE" stroke-width="1.8" opacity="0.6"/>
    <path d="M 102 282 C 98 430 102 586 96 734" fill="none" stroke="#8F7CBE" stroke-width="1.8" opacity="0.6"/>
    <path d="M 134 294 C 122 442 126 592 124 734" fill="none" stroke="#F6F0FF" stroke-width="2" opacity="0.65"/>

    <!-- Sweeping right sheer canopy valance & side drape -->
    <path d="M 936 76 L 504 76 C 564 176 654 254 812 296 C 852 396 858 544 854 734 C 882 742 916 742 936 732 Z"
          fill="url(#{{id}}-sheer-r)" stroke="${PALETTE.inkSoft}" stroke-width="2"/>
    <path d="M 936 76 C 812 188 692 196 574 76" fill="none" stroke="#F4EDFF" stroke-width="2.4" opacity="0.7"/>
    <path d="M 936 114 C 824 232 712 228 620 76" fill="none" stroke="#8F7CBE" stroke-width="1.8" opacity="0.6"/>
    <path d="M 898 282 C 902 430 898 586 904 734" fill="none" stroke="#8F7CBE" stroke-width="1.8" opacity="0.6"/>
    <path d="M 866 294 C 878 442 874 592 876 734" fill="none" stroke="#F6F0FF" stroke-width="2" opacity="0.65"/>

    <!-- Scattered stardust glints woven into sheer canopy -->
    <g fill="#FFF9D6" opacity="0.85">
      <circle cx="152" cy="146" r="2.6"/><circle cx="242" cy="178" r="2.2"/><circle cx="316" cy="128" r="2.4"/>
      <circle cx="108" cy="392" r="2.2"/><circle cx="96" cy="526" r="2.5"/><circle cx="122" cy="642" r="2"/>
      <circle cx="848" cy="146" r="2.6"/><circle cx="758" cy="178" r="2.2"/><circle cx="684" cy="128" r="2.4"/>
      <circle cx="892" cy="392" r="2.2"/><circle cx="904" cy="526" r="2.5"/><circle cx="878" cy="642" r="2"/>
    </g>
  </g>`,
};

const cloudCanopySunrise: SvgAssetDef = {
  id: 'cloud-bedroom-canopy-sunrise',
  name: 'Apricot dawn canopy',
  ariaLabel: 'Sheer apricot-peach and rose-gold gossamer canopy curtains framing the bedroom',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sheer-l" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#E79374" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#FBD0B0" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#F4B28D" stop-opacity="0.48"/>
    </linearGradient>
    <linearGradient id="{{id}}-sheer-r" x1="1" y1="0" x2="0" y2="0.4">
      <stop offset="0%" stop-color="#E79374" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#FBD0B0" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#F4B28D" stop-opacity="0.48"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-canopy">
    <path d="M 64 76 L 496 76 C 436 176 346 254 188 296 C 148 396 142 544 146 734 C 118 742 84 742 64 732 Z"
          fill="url(#{{id}}-sheer-l)" stroke="${PALETTE.inkSoft}" stroke-width="2"/>
    <path d="M 64 76 C 188 188 308 196 426 76" fill="none" stroke="#FFF1DE" stroke-width="2.4" opacity="0.72"/>
    <path d="M 64 114 C 176 232 288 228 380 76" fill="none" stroke="#C77458" stroke-width="1.8" opacity="0.58"/>
    <path d="M 102 282 C 98 430 102 586 96 734" fill="none" stroke="#C77458" stroke-width="1.8" opacity="0.58"/>
    <path d="M 134 294 C 122 442 126 592 124 734" fill="none" stroke="#FFF4E4" stroke-width="2" opacity="0.68"/>

    <path d="M 936 76 L 504 76 C 564 176 654 254 812 296 C 852 396 858 544 854 734 C 882 742 916 742 936 732 Z"
          fill="url(#{{id}}-sheer-r)" stroke="${PALETTE.inkSoft}" stroke-width="2"/>
    <path d="M 936 76 C 812 188 692 196 574 76" fill="none" stroke="#FFF1DE" stroke-width="2.4" opacity="0.72"/>
    <path d="M 936 114 C 824 232 712 228 620 76" fill="none" stroke="#C77458" stroke-width="1.8" opacity="0.58"/>
    <path d="M 898 282 C 902 430 898 586 904 734" fill="none" stroke="#C77458" stroke-width="1.8" opacity="0.58"/>
    <path d="M 866 294 C 878 442 874 592 876 734" fill="none" stroke="#FFF4E4" stroke-width="2" opacity="0.68"/>
  </g>`,
};

const cloudGlowMoon: SvgAssetDef = {
  id: 'cloud-bedroom-glow-moon',
  name: 'Moonbeam shimmer glow',
  ariaLabel: 'Soft golden-moonlight halo and drifting starlight sparkles around the mobile',
  viewBox: '0 0 420 340',
  anchor: { x: 210, y: 170 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF7BA" stop-opacity="0.54"/>
      <stop offset="44%" stop-color="#FFE680" stop-opacity="0.2"/>
      <stop offset="82%" stop-color="#FFE680" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE680" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-moon-glow">
    <ellipse cx="210" cy="162" rx="196" ry="148" fill="url(#{{id}}-aura)"/>
    ${sparkleMarkup(96, 126, 7, '#FFF9CE', '#D49E32')}
    ${sparkleMarkup(322, 134, 7.5, '#FFF9CE', '#D49E32')}
    ${sparkleMarkup(144, 246, 5.5, '#FFF9CE', '#D49E32')}
    ${sparkleMarkup(284, 252, 6, '#FFF9CE', '#D49E32')}
    <circle cx="122" cy="182" r="3" fill="#FFFCE2" opacity="0.8"/>
    <circle cx="304" cy="186" r="2.8" fill="#FFFCE2" opacity="0.8"/>
    <circle cx="210" cy="274" r="3" fill="#FFFCE2" opacity="0.72"/>
  </g>`,
};

const cloudGlowSun: SvgAssetDef = {
  id: 'cloud-bedroom-glow-sun',
  name: 'Sunrise golden aura',
  ariaLabel: 'Warm sunlit peach-gold halo and morning sparkles around the sun mobile',
  viewBox: '0 0 420 340',
  anchor: { x: 210, y: 170 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF5B8" stop-opacity="0.56"/>
      <stop offset="44%" stop-color="#FFC776" stop-opacity="0.22"/>
      <stop offset="82%" stop-color="#FFA96B" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFA96B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-sun-glow">
    <ellipse cx="210" cy="164" rx="198" ry="150" fill="url(#{{id}}-aura)"/>
    ${sparkleMarkup(108, 118, 6.5, '#FFF7CC', '#DE9236')}
    ${sparkleMarkup(314, 124, 6.5, '#FFF7CC', '#DE9236')}
    ${sparkleMarkup(210, 266, 6, '#FFF7CC', '#DE9236')}
    <circle cx="152" cy="224" r="2.8" fill="#FFF7D4" opacity="0.8"/>
    <circle cx="268" cy="228" r="2.8" fill="#FFF7D4" opacity="0.8"/>
  </g>`,
};

const cloudRugMoon: SvgAssetDef = {
  id: 'cloud-bedroom-rug-moon',
  name: 'Misty lilac cloud mat',
  ariaLabel: 'Soft woven pastel lilac oval mat beneath the cloud bed',
  viewBox: '0 0 540 140',
  anchor: { x: 270, y: 74 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-mat" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#C4B6DF"/>
      <stop offset="75%" stop-color="#9B8BC2"/>
      <stop offset="100%" stop-color="#7B6CA6"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-rug">
    <ellipse cx="270" cy="76" rx="236" ry="50" fill="${PALETTE.inkDark}" opacity="0.16"/>
    <ellipse cx="270" cy="72" rx="232" ry="48" fill="url(#{{id}}-mat)" stroke="#6D5E96" stroke-width="2.2"/>
    <ellipse cx="270" cy="72" rx="206" ry="38" fill="none" stroke="#E5DCF7" stroke-width="1.8" stroke-dasharray="10 6" opacity="0.72"/>
  </g>`,
};

function pomPomRing(): string {
  const colors = ['#F4B68C', '#EA827C', '#FAF1DD', '#F6CD7E', '#EE9C8E', '#F8E3C6'];
  const count = 28;
  const items: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const cx = 270 + Math.cos(a) * 212;
    const cy = 72 + Math.sin(a) * 44;
    const fill = colors[i % colors.length];
    items.push(
      `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="15" fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.8"/>`,
    );
    items.push(
      `<circle cx="${(cx - 4).toFixed(1)}" cy="${(cy - 4).toFixed(1)}" r="4.5" fill="#FFFFFF" opacity="0.42"/>`,
    );
  }
  return items.join('\n    ');
}

const cloudRugPompom: SvgAssetDef = {
  id: 'cloud-bedroom-rug-pompom',
  name: 'Sunrise pom-pom mat',
  ariaLabel: 'Fluffy cream oval rug bordered with pastel peach, coral, and butter-yellow pom-poms',
  viewBox: '0 0 540 150',
  anchor: { x: 270, y: 78 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-fluff" cx="48%" cy="44%" r="58%">
      <stop offset="0%" stop-color="#FFFDF6"/>
      <stop offset="72%" stop-color="#F8EBD6"/>
      <stop offset="100%" stop-color="#E3CEB0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-rug">
    <ellipse cx="270" cy="82" rx="236" ry="54" fill="${PALETTE.inkDark}" opacity="0.18"/>
    <!-- Pom-pom border ring -->
    ${pomPomRing()}
    <!-- Soft cream centre tuft -->
    <ellipse cx="270" cy="72" rx="196" ry="38" fill="url(#{{id}}-fluff)" stroke="#D4BC9C" stroke-width="2"/>
    <ellipse cx="270" cy="72" rx="164" ry="28" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="8 6" opacity="0.72"/>
  </g>`,
};

export const cloudBedroomArt: RoomArtDefinition = {
  roomId: 'cloud-bedroom',
  name: 'Cloud Bedroom',
  storey: 2,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['Moon Milk', 'Peach Sunrise'],
  shell: cloudBedroomShell,
  shellOverlay: cloudBedroomOverlay,
  supportingAssets: [
    cloudBedroomOverlay,
    cloudWallMoonMilk,
    cloudWallSunrise,
    cloudFloorMoonMilk,
    cloudFloorSunrise,
    cloudCanopyMoonMilk,
    cloudCanopySunrise,
    cloudGlowMoon,
    cloudGlowSun,
    cloudRugMoon,
    cloudRugPompom,
  ],
  pairAssets: [
    cloudBedroomBedA,
    cloudBedroomBedB,
    cloudBedroomMobileA,
    cloudBedroomMobileB,
    cloudBedroomCushionA,
    cloudBedroomCushionB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Sky backdrop',
      slotType: 'wallpaper',
      x: 64,
      y: 60,
      width: 872,
      height: 560,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 264, y: 170 },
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
      hotspot: { x: 844, y: 700 },
    },
    {
      slotId: 'curtain',
      label: 'Canopy drapes',
      slotType: 'curtain',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      hotspot: { x: 164, y: 204 },
    },
    {
      slotId: 'rug',
      label: 'Floor mat',
      slotType: 'rug',
      x: 344,
      y: 606,
      width: 520,
      height: 140,
      zIndex: 42,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 640, y: 696 },
    },
    {
      slotId: 'bed',
      label: 'Cloud bed',
      slotType: 'bed',
      x: 112,
      y: 332,
      width: 676,
      height: 388,
      zIndex: 50,
      editable: true,
      hotspot: { x: 450, y: 548 },
    },
    {
      slotId: 'cushion',
      label: 'Cloud pillow',
      slotType: 'cushion',
      x: 318,
      y: 428,
      width: 196,
      height: 142,
      zIndex: 62,
      editable: true,
      acceptsSharedTypes: ['cushion'],
      hotspot: { x: 416, y: 492 },
    },
    {
      slotId: 'mobile',
      label: 'Ceiling mobile',
      slotType: 'lamp',
      x: 360,
      y: 80,
      width: 280,
      height: 262,
      zIndex: 68,
      editable: true,
      acceptsSharedTypes: ['lamp'],
      hotspot: { x: 500, y: 208 },
    },
    {
      slotId: 'ambient',
      label: 'Mobile glow',
      slotType: 'ambient',
      x: 290,
      y: 72,
      width: 420,
      height: 340,
      zIndex: 88,
      editable: true,
      hotspot: { x: 618, y: 176 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'cloud-bedroom-bed-a',
      slotId: 'bed',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Special',
      starter: true,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      stripOrder: 1,
    },
    {
      assetId: 'cloud-bedroom-bed-b',
      slotId: 'bed',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Luxury',
      starter: false,
      collections: ['Rainbow Dreams', 'Under the Sea'],
      stripOrder: 2,
    },
    {
      assetId: 'cloud-bedroom-mobile-a',
      slotId: 'mobile',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 3,
    },
    {
      assetId: 'cloud-bedroom-mobile-b',
      slotId: 'mobile',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      collections: ['Rainbow Dreams', 'Fairy Garden'],
      stripOrder: 4,
    },
    {
      assetId: 'cloud-bedroom-cushion-a',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      stripOrder: 5,
    },
    {
      assetId: 'cloud-bedroom-cushion-b',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
      stripOrder: 6,
    },
    // Supporting room finishes & accents
    {
      assetId: 'cloud-bedroom-wall-moon-milk',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-wall-sunrise',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams'],
    },
    {
      assetId: 'cloud-bedroom-floor-moon-milk',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-floor-sunrise',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
    },
    {
      assetId: 'cloud-bedroom-canopy-moon-milk',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Fairy Garden'],
    },
    {
      assetId: 'cloud-bedroom-canopy-sunrise',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Special',
      starter: false,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
    },
    {
      assetId: 'cloud-bedroom-rug-moon',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-rug-pompom',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
    },
    {
      assetId: 'cloud-bedroom-glow-moon',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-glow-sun',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'special-room-features',
      tier: 'Standard',
      starter: false,
      collections: ['Rainbow Dreams'],
    },
  ],
  lookA: {
    wallpaper: 'cloud-bedroom-wall-moon-milk',
    floor: 'cloud-bedroom-floor-moon-milk',
    curtain: 'cloud-bedroom-canopy-moon-milk',
    rug: 'cloud-bedroom-rug-moon',
    bed: 'cloud-bedroom-bed-a',
    cushion: 'cloud-bedroom-cushion-a',
    mobile: 'cloud-bedroom-mobile-a',
    ambient: 'cloud-bedroom-glow-moon',
  },
  lookB: {
    wallpaper: 'cloud-bedroom-wall-sunrise',
    floor: 'cloud-bedroom-floor-sunrise',
    curtain: 'cloud-bedroom-canopy-sunrise',
    rug: 'cloud-bedroom-rug-pompom',
    bed: 'cloud-bedroom-bed-b',
    cushion: 'cloud-bedroom-cushion-b',
    mobile: 'cloud-bedroom-mobile-b',
    ambient: 'cloud-bedroom-glow-sun',
  },
  starterLayout: {
    wallpaper: 'cloud-bedroom-wall-moon-milk',
    floor: 'cloud-bedroom-floor-moon-milk',
    curtain: 'cloud-bedroom-canopy-moon-milk',
    rug: 'cloud-bedroom-rug-moon',
    bed: 'cloud-bedroom-bed-a',
    cushion: 'cloud-bedroom-cushion-a',
    mobile: 'cloud-bedroom-mobile-a',
    ambient: 'cloud-bedroom-glow-moon',
  },
};
