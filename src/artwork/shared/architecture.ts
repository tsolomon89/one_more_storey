import type { RoomId, SvgAssetDef } from '../types';
import {
  PALETTE,
  brassStarMarkup,
  carvedOakRoomOverlay,
  decorativeBookRow,
  oakFrameDefs,
  sparkleMarkup,
} from '../tokens';

/**
 * Exact bay geometry inside `architecture-house-shell` (viewBox 0 0 1200 1600).
 * Every bay is 330x264 (exact 5:4 aspect ratio matching every 1000x800 RoomScene).
 */
export const HOUSE_BAY_RECTS: Record<
  RoomId,
  { x: number; y: number; width: number; height: number; storey: number; column: number }
> = {
  // Storey 5 (top)
  conservatory: { x: 72, y: 52, width: 330, height: 264, storey: 5, column: 0 },
  observatory: { x: 435, y: 52, width: 330, height: 264, storey: 5, column: 1 },
  'rooftop-garden': { x: 798, y: 52, width: 330, height: 264, storey: 5, column: 2 },
  // Storey 4
  playroom: { x: 72, y: 350, width: 330, height: 264, storey: 4, column: 0 },
  'secret-garden': { x: 435, y: 350, width: 330, height: 264, storey: 4, column: 1 },
  'music-room': { x: 798, y: 350, width: 330, height: 264, storey: 4, column: 2 },
  // Storey 3
  kitchen: { x: 72, y: 648, width: 330, height: 264, storey: 3, column: 0 },
  'potion-kitchen': { x: 435, y: 648, width: 330, height: 264, storey: 3, column: 1 },
  'art-studio': { x: 798, y: 648, width: 330, height: 264, storey: 3, column: 2 },
  // Storey 2
  bedroom: { x: 72, y: 946, width: 330, height: 264, storey: 2, column: 0 },
  'cloud-bedroom': { x: 435, y: 946, width: 330, height: 264, storey: 2, column: 1 },
  'dream-bedroom': { x: 798, y: 946, width: 330, height: 264, storey: 2, column: 2 },
  // Storey 1 (ground)
  'living-room': { x: 72, y: 1244, width: 330, height: 264, storey: 1, column: 0 },
  'enchanted-library': { x: 435, y: 1244, width: 330, height: 264, storey: 1, column: 1 },
  'reading-room': { x: 798, y: 1244, width: 330, height: 264, storey: 1, column: 2 },
};

function makeLockedCurtainSvg(
  id: string,
  name: string,
  ariaLabel: string,
  palette: { light: string; mid: string; deep: string; shadow: string; trim: string },
): SvgAssetDef {
  return {
    id,
    name,
    ariaLabel,
    viewBox: '0 0 1000 800',
    group: 'architecture',
    body: `
  <defs>
    <linearGradient id="{{id}}-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${palette.shadow}"/>
      <stop offset="40%" stop-color="${palette.deep}"/>
      <stop offset="100%" stop-color="${palette.shadow}"/>
    </linearGradient>
    <linearGradient id="{{id}}-fold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${palette.shadow}"/>
      <stop offset="30%" stop-color="${palette.light}"/>
      <stop offset="65%" stop-color="${palette.mid}"/>
      <stop offset="100%" stop-color="${palette.shadow}"/>
    </linearGradient>
    <linearGradient id="{{id}}-swag" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${palette.light}"/>
      <stop offset="55%" stop-color="${palette.mid}"/>
      <stop offset="100%" stop-color="${palette.deep}"/>
    </linearGradient>
    <radialGradient id="{{id}}-brass" cx="38%" cy="30%" r="68%">
      <stop offset="0%" stop-color="${PALETTE.brassBright}"/>
      <stop offset="50%" stop-color="${PALETTE.brassLight}"/>
      <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-structure">
    <rect x="44" y="48" width="912" height="708" fill="url(#{{id}}-bg)"/>
    <!-- Vertical pleated velvet drapery panels -->
    <rect x="64" y="64" width="110" height="686" fill="url(#{{id}}-fold)" opacity="0.88"/>
    <rect x="174" y="64" width="110" height="686" fill="url(#{{id}}-fold)" opacity="0.78"/>
    <rect x="284" y="64" width="110" height="686" fill="url(#{{id}}-fold)" opacity="0.85"/>
    <rect x="394" y="64" width="106" height="686" fill="url(#{{id}}-fold)" opacity="0.82"/>
    <rect x="500" y="64" width="106" height="686" fill="url(#{{id}}-fold)" opacity="0.82"/>
    <rect x="606" y="64" width="110" height="686" fill="url(#{{id}}-fold)" opacity="0.85"/>
    <rect x="716" y="64" width="110" height="686" fill="url(#{{id}}-fold)" opacity="0.78"/>
    <rect x="826" y="64" width="110" height="686" fill="url(#{{id}}-fold)" opacity="0.88"/>
    <!-- Subtle centre seam shadow -->
    <line x1="500" y1="64" x2="500" y2="750" stroke="${PALETTE.inkDark}" stroke-width="4" opacity="0.55"/>
  </g>
  <g id="{{id}}-swags">
    <!-- Left swept velvet swag -->
    <path d="M 48 62 L 500 62 C 420 225 270 325 60 340 L 48 340 Z"
          fill="url(#{{id}}-swag)" stroke="${PALETTE.inkDark}" stroke-width="3"/>
    <path d="M 88 86 C 180 210 320 265 470 112" fill="none" stroke="${palette.light}" stroke-width="4" opacity="0.45"/>
    <path d="M 76 155 C 185 258 310 272 440 164" fill="none" stroke="${palette.shadow}" stroke-width="3.5" opacity="0.4"/>
    <path d="M 56 330 C 266 314 416 218 496 66" fill="none" stroke="${palette.trim}" stroke-width="5.5" stroke-dasharray="10 6" stroke-linecap="round"/>

    <!-- Right swept velvet swag -->
    <path d="M 952 62 L 500 62 C 580 225 730 325 940 340 L 952 340 Z"
          fill="url(#{{id}}-swag)" stroke="${PALETTE.inkDark}" stroke-width="3"/>
    <path d="M 912 86 C 820 210 680 265 530 112" fill="none" stroke="${palette.light}" stroke-width="4" opacity="0.45"/>
    <path d="M 924 155 C 815 258 690 272 560 164" fill="none" stroke="${palette.shadow}" stroke-width="3.5" opacity="0.4"/>
    <path d="M 944 330 C 734 314 584 218 504 66" fill="none" stroke="${palette.trim}" stroke-width="5.5" stroke-dasharray="10 6" stroke-linecap="round"/>

    <!-- Braided valance rod and centre gold tie tassel -->
    <rect x="44" y="54" width="912" height="22" rx="8" fill="${PALETTE.oakDeep}" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <circle cx="500" cy="72" r="14" fill="url(#{{id}}-brass)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
  </g>
  <g id="{{id}}-ornament" opacity="0.32">
    <!-- Subtle damask starry weave motif -->
    ${sparkleMarkup(200, 480, 14, palette.trim, palette.trim)}
    ${sparkleMarkup(320, 590, 11, palette.trim, palette.trim)}
    ${sparkleMarkup(800, 480, 14, palette.trim, palette.trim)}
    ${sparkleMarkup(680, 590, 11, palette.trim, palette.trim)}
    ${sparkleMarkup(240, 210, 12, palette.trim, palette.trim)}
    ${sparkleMarkup(760, 210, 12, palette.trim, palette.trim)}
  </g>
  <g id="{{id}}-keyhole">
    <!-- Decorative brass keyhole escutcheon at dead centre -->
    <ellipse cx="500" cy="442" rx="54" ry="86" fill="${PALETTE.inkDark}" opacity="0.35"/>
    <path d="M 500 356 C 534 356 552 384 544 416 C 538 440 554 468 544 494 C 536 516 520 526 500 526 C 480 526 464 516 456 494 C 446 468 462 440 456 416 C 448 384 466 356 500 356 Z"
          fill="url(#{{id}}-brass)" stroke="${PALETTE.inkDark}" stroke-width="3.6"/>
    <path d="M 500 370 C 524 370 536 392 530 416 C 526 438 538 464 530 486 C 524 504 514 512 500 512 C 486 512 476 504 470 486 C 462 464 474 438 470 416 C 464 392 476 370 500 370 Z"
          fill="none" stroke="${PALETTE.brassBright}" stroke-width="2" opacity="0.7"/>
    <!-- Keyhole recess -->
    <circle cx="500" cy="418" r="19" fill="${PALETTE.inkDark}"/>
    <path d="M 489 428 L 481 486 C 481 492 489 496 500 496 C 511 496 519 492 519 486 L 511 428 Z" fill="${PALETTE.inkDark}"/>
    <circle cx="494" cy="412" r="4" fill="${PALETTE.brassMid}" opacity="0.3"/>
  </g>`,
  };
}

export const architectureAssets: SvgAssetDef[] = [
  // 1. architecture-house-shell
  {
    id: 'architecture-house-shell',
    name: 'Five-storey honey-oak house shell',
    ariaLabel: 'Carved honey-oak five-storey dollhouse cutaway frame with fifteen room bays and brass star medallions',
    viewBox: '0 0 1200 1600',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PALETTE.oakHighlight}"/>
      <stop offset="28%" stop-color="${PALETTE.oakLight}"/>
      <stop offset="72%" stop-color="${PALETTE.oakMid}"/>
      <stop offset="100%" stop-color="${PALETTE.oakShadow}"/>
    </linearGradient>
    <linearGradient id="{{id}}-back" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3C2924"/>
      <stop offset="100%" stop-color="#271A15"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-structure">
    <!-- Recessed outer backing shadow silhouette -->
    <rect x="44" y="34" width="1112" height="1506" rx="8" fill="url(#{{id}}-back)" stroke="${PALETTE.inkDark}" stroke-width="4"/>
    <!-- Subtle inner room bay recesses (overridden when RoomScenes render inside bays) -->
    ${Object.values(HOUSE_BAY_RECTS)
      .map(
        (b) =>
          `<rect x="${b.x}" y="${b.y}" width="${b.width}" height="${b.height}" fill="#2E2019" stroke="${PALETTE.inkDark}" stroke-width="1.5"/>`,
      )
      .join('\n    ')}
  </g>
  <g id="{{id}}-pilasters">
    <!-- Outer left fluted pilaster -->
    <rect x="34" y="26" width="38" height="1512" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="46" y1="36" x2="46" y2="1528" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.72"/>
    <line x1="59" y1="36" x2="59" y2="1528" stroke="${PALETTE.oakShadow}" stroke-width="1.6" opacity="0.58"/>
    <!-- Inner left column divider -->
    <rect x="402" y="34" width="33" height="1496" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="413" y1="42" x2="413" y2="1522" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <line x1="425" y1="42" x2="425" y2="1522" stroke="${PALETTE.oakShadow}" stroke-width="1.5" opacity="0.55"/>
    <!-- Inner right column divider -->
    <rect x="765" y="34" width="33" height="1496" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="776" y1="42" x2="776" y2="1522" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <line x1="788" y1="42" x2="788" y2="1522" stroke="${PALETTE.oakShadow}" stroke-width="1.5" opacity="0.55"/>
    <!-- Outer right fluted pilaster -->
    <rect x="1128" y="26" width="38" height="1512" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="1140" y1="36" x2="1140" y2="1528" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.72"/>
    <line x1="1153" y1="36" x2="1153" y2="1528" stroke="${PALETTE.oakShadow}" stroke-width="1.6" opacity="0.58"/>
  </g>
  <g id="{{id}}-storey-beams">
    <!-- Top eaves cornice -->
    <rect x="18" y="20" width="1164" height="32" rx="6" fill="url(#{{id}}-beam)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="30" y1="30" x2="1170" y2="30" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.75"/>
    <!-- Inter-storey carved beams -->
    ${[316, 614, 912, 1210]
      .map(
        (by) => `
    <g>
      <rect x="14" y="${by}" width="1172" height="34" rx="5" fill="url(#{{id}}-beam)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
      <line x1="26" y1="${by + 9}" x2="1174" y2="${by + 9}" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.78"/>
      <line x1="26" y1="${by + 25}" x2="1174" y2="${by + 25}" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.6"/>
      <!-- Outer carved brackets -->
      <path d="M 16 ${by + 34} L 46 ${by + 34} L 34 ${by + 48} L 18 ${by + 44} Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 1184 ${by + 34} L 1154 ${by + 34} L 1166 ${by + 48} L 1182 ${by + 44} Z" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>`,
      )
      .join('')}
    <!-- Base stone-and-timber sill -->
    <rect x="12" y="1508" width="1176" height="44" rx="7" fill="url(#{{id}}-beam)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <line x1="26" y1="1520" x2="1174" y2="1520" stroke="${PALETTE.oakHighlight}" stroke-width="2.4" opacity="0.75"/>
    <rect x="28" y="1552" width="1144" height="22" rx="4" fill="#9A8975" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  </g>
  <g id="{{id}}-medallions">
    <!-- Signature brass star medallions at every storey-column junction -->
    ${[333, 631, 929, 1227]
      .flatMap((cy) => [
        brassStarMarkup(418.5, cy, 15, '{{id}}', true),
        brassStarMarkup(781.5, cy, 15, '{{id}}', true),
      ])
      .join('\n    ')}
    <!-- Subtle plinth finials at bottom of inner columns -->
    ${brassStarMarkup(418.5, 1528, 13, '{{id}}', true)}
    ${brassStarMarkup(781.5, 1528, 13, '{{id}}', true)}
  </g>`,
  },

  // 2. architecture-house-roof
  {
    id: 'architecture-house-roof',
    name: 'Dollhouse slate roof and observatory dome',
    ariaLabel: 'Storybook slate shingle roof with twin brick chimneys, iron cresting, conservatory gable, and starry brass-ribbed observatory dome',
    viewBox: '0 0 1200 280',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-slate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6A7392"/>
      <stop offset="50%" stop-color="#4B5370"/>
      <stop offset="100%" stop-color="#31374F"/>
    </linearGradient>
    <linearGradient id="{{id}}-brick" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#A8573F"/>
      <stop offset="45%" stop-color="#CE7658"/>
      <stop offset="100%" stop-color="#8B422E"/>
    </linearGradient>
    <linearGradient id="{{id}}-dome-metal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#878AB2"/>
      <stop offset="50%" stop-color="#53577F"/>
      <stop offset="100%" stop-color="#35385A"/>
    </linearGradient>
    <radialGradient id="{{id}}-night-slit" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#3B4296"/>
      <stop offset="100%" stop-color="#191D54"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-chimneys">
    <!-- Left red-brick chimney -->
    <rect x="108" y="48" width="56" height="140" rx="3" fill="url(#{{id}}-brick)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="100" y="42" width="72" height="18" rx="4" fill="#B86248" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="122" y="24" width="28" height="20" rx="3" fill="#9E4E37" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 112 78 L 160 78 M 112 102 L 160 102 M 112 126 L 160 126 M 136 78 L 136 102 M 122 102 L 122 126 M 150 102 L 150 126"
          stroke="${PALETTE.ink}" stroke-width="1.4" opacity="0.5"/>
    <!-- Right red-brick chimney -->
    <rect x="1036" y="48" width="56" height="140" rx="3" fill="url(#{{id}}-brick)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="1028" y="42" width="72" height="18" rx="4" fill="#B86248" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="1050" y="24" width="28" height="20" rx="3" fill="#9E4E37" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 1040 78 L 1088 78 M 1040 102 L 1088 102 M 1040 126 L 1088 126 M 1064 78 L 1064 102 M 1050 102 L 1050 126 M 1078 102 L 1078 126"
          stroke="${PALETTE.ink}" stroke-width="1.4" opacity="0.5"/>
  </g>
  <g id="{{id}}-slate-roof">
    <!-- Main pitched slate roof silhouette behind dome and gables -->
    <path d="M 28 264 L 146 116 L 1054 116 L 1172 264 Z" fill="url(#{{id}}-slate)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <!-- Shingle texture courses -->
    <path d="M 118 152 L 1082 152 M 90 188 L 1110 188 M 62 224 L 1138 224" stroke="#24293D" stroke-width="2" opacity="0.6"/>
    <!-- Ornate wrought-iron ridge cresting along roof peak -->
    <g stroke="${PALETTE.inkDark}" stroke-width="2" fill="none">
      <line x1="154" y1="112" x2="1046" y2="112"/>
      <path d="M 180 112 Q 192 92 204 112 Q 216 92 228 112 Q 240 92 252 112 Q 264 92 276 112 Q 288 92 300 112 Q 312 92 324 112 Q 336 92 348 112 Q 360 92 372 112 Q 384 92 396 112"/>
      <path d="M 804 112 Q 816 92 828 112 Q 840 92 852 112 Q 864 92 876 112 Q 888 92 900 112 Q 912 92 924 112 Q 936 92 948 112 Q 960 92 972 112 Q 984 92 996 112 Q 1008 92 1020 112"/>
    </g>
    <!-- Small brass roof finials -->
    <circle cx="242" cy="90" r="6" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <circle cx="958" cy="90" r="6" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>
  <g id="{{id}}-conservatory-gable">
    <!-- Left Victorian conservatory glass gable peak -->
    <path d="M 56 264 L 238 116 L 414 264 Z" fill="#DDF0DC" fill-opacity="0.72" stroke="${PALETTE.sageDeep}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 82 256 L 238 134 L 390 256" fill="none" stroke="${PALETTE.oakMid}" stroke-width="4"/>
    <line x1="238" y1="120" x2="238" y2="256" stroke="${PALETTE.sageDeep}" stroke-width="3"/>
    <path d="M 164 256 Q 238 184 312 256" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2.6"/>
    <!-- Decorative spire atop conservatory peak -->
    <line x1="238" y1="90" x2="238" y2="118" stroke="${PALETTE.ink}" stroke-width="3"/>
    <circle cx="238" cy="96" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>
  <g id="{{id}}-observatory-dome">
    <!-- Central domed observatory cupola with starry viewing slit -->
    <path d="M 412 264 C 414 114 484 44 600 44 C 716 44 786 114 788 264 Z"
          fill="url(#{{id}}-dome-metal)" stroke="${PALETTE.ink}" stroke-width="3.2"/>
    <!-- Open starry night viewing aperture at dome front -->
    <path d="M 556 54 C 580 46 620 46 644 54 C 668 122 686 196 692 258 L 508 258 C 514 196 532 122 556 54 Z"
          fill="url(#{{id}}-night-slit)" stroke="${PALETTE.brassMid}" stroke-width="4.5"/>
    <!-- Dome structural brass meridian ribs -->
    <path d="M 464 258 C 472 152 518 74 584 48" fill="none" stroke="${PALETTE.brassLight}" stroke-width="4.2"/>
    <path d="M 736 258 C 728 152 682 74 616 48" fill="none" stroke="${PALETTE.brassLight}" stroke-width="4.2"/>
    <path d="M 418 254 C 424 140 486 58 588 46" fill="none" stroke="${PALETTE.oakLight}" stroke-width="3"/>
    <path d="M 782 254 C 776 140 714 58 612 46" fill="none" stroke="${PALETTE.oakLight}" stroke-width="3"/>
    <!-- Twinkling stars inside dome aperture -->
    ${sparkleMarkup(600, 96, 8, PALETTE.brassBright, PALETTE.brassMid)}
    ${sparkleMarkup(562, 146, 6, PALETTE.brassBright, PALETTE.brassMid)}
    ${sparkleMarkup(636, 166, 7, PALETTE.brassBright, PALETTE.brassMid)}
    ${sparkleMarkup(594, 210, 6.5, PALETTE.brassBright, PALETTE.brassMid)}
    <circle cx="578" cy="116" r="2.4" fill="#FFF7C2"/>
    <circle cx="626" cy="126" r="2.2" fill="#FFF7C2"/>
    <circle cx="546" cy="198" r="2.4" fill="#FFF7C2"/>
    <circle cx="654" cy="212" r="2.2" fill="#FFF7C2"/>
    <!-- Brass cupola pinnacle finial -->
    <path d="M 578 48 Q 600 32 622 48 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="600" y1="10" x2="600" y2="40" stroke="${PALETTE.ink}" stroke-width="3"/>
    <circle cx="600" cy="22" r="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>
  <g id="{{id}}-eaves-trim">
    <!-- Honey-oak lower roof trim connecting seamlessly into architecture-house-shell -->
    <rect x="20" y="252" width="1160" height="24" rx="6" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="34" y1="261" x2="1166" y2="261" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.8"/>
  </g>`,
  },

  // 3. architecture-house-plinth
  {
    id: 'architecture-house-plinth',
    name: 'Garden plinth with roses and lavender',
    ariaLabel: 'Storybook cottage garden plinth with mossy stepping stones, blooming pink roses, purple lavender spires, and white daisies',
    viewBox: '0 0 1200 240',
    group: 'architecture',
    body: `
  <defs>
    <linearGradient id="{{id}}-grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7EA64C"/>
      <stop offset="45%" stop-color="#567C35"/>
      <stop offset="100%" stop-color="#355223"/>
    </linearGradient>
    <radialGradient id="{{id}}-rose" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFDCE5"/>
      <stop offset="50%" stop-color="#EC89A1"/>
      <stop offset="100%" stop-color="#BA4D68"/>
    </radialGradient>
    <linearGradient id="{{id}}-stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DCD0BC"/>
      <stop offset="100%" stop-color="#A89A84"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-meadow">
    <!-- Lush cottage meadow base reaching cleanly behind the house foundation beam with zero sky gap -->
    <path d="M 0 18 Q 300 4 600 10 Q 900 4 1200 18 L 1200 240 L 0 240 Z" fill="url(#{{id}}-grass)"/>
    <!-- Subtle warm foundation shadow beneath the timber house sill -->
    <rect x="28" y="8" width="1144" height="32" rx="8" fill="#2A421C" opacity="0.34"/>
    <!-- Winding mossy stepping stones leading to front of house -->
    <ellipse cx="600" cy="116" rx="68" ry="20" fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <ellipse cx="556" cy="162" rx="56" ry="17" fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <ellipse cx="632" cy="202" rx="64" ry="18" fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>
  <g id="{{id}}-foliage">
    <!-- Left and right garden foliage clusters hugging the house plinth corners -->
    <path d="M 0 238 L 0 42 C 74 36 160 66 238 112 C 306 150 348 190 388 238 Z" fill="#466B2C" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 1200 238 L 1200 42 C 1126 36 1040 66 962 112 C 894 150 852 190 812 238 Z" fill="#466B2C" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Purple lavender spires on left -->
    ${[150, 186, 224, 260, 940, 978, 1016, 1054]
      .map(
        (lx, idx) => `
    <g transform="translate(${lx}, ${118 + (idx % 2) * 14})">
      <line x1="0" y1="90" x2="${idx % 2 === 0 ? -6 : 6}" y2="0" stroke="#4D7530" stroke-width="3"/>
      <ellipse cx="${idx % 2 === 0 ? -4 : 4}" cy="12" rx="9" ry="13" fill="#9A7CE0" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <ellipse cx="${idx % 2 === 0 ? -9 : 9}" cy="28" rx="9" ry="12" fill="#8262C9" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <ellipse cx="${idx % 2 === 0 ? 3 : -3}" cy="34" rx="9" ry="12" fill="#B296F0" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <ellipse cx="${idx % 2 === 0 ? -5 : 5}" cy="52" rx="10" ry="12" fill="#7D5DC2" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    </g>`,
      )
      .join('')}
  </g>
  <g id="{{id}}-roses-daisies">
    <!-- Full pink cabbage roses on left and right borders -->
    ${[
      [66, 168, 30],
      [118, 198, 25],
      [1084, 166, 30],
      [1142, 198, 26],
      [1024, 206, 22],
    ]
      .map(
        ([rx, ry, r]) => `
    <g transform="translate(${rx},${ry})">
      <circle cx="0" cy="0" r="${r}" fill="url(#{{id}}-rose)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M ${-r * 0.55} ${-r * 0.1} C ${-r * 0.35} ${-r * 0.6} ${r * 0.45} ${-r * 0.55} ${r * 0.45} 0 C ${r * 0.45} ${r * 0.45} ${-r * 0.25} ${r * 0.48} ${-r * 0.3} 0 C ${-r * 0.28} ${-r * 0.22} ${r * 0.16} ${-r * 0.22} ${r * 0.14} ${r * 0.04}"
            fill="none" stroke="#8C2C46" stroke-width="2" stroke-linecap="round"/>
    </g>`,
      )
      .join('')}
    <!-- Clusters of bright white storybook daisies -->
    ${[
      [212, 196],
      [288, 178],
      [346, 204],
      [424, 186],
      [784, 188],
      [854, 204],
      [918, 178],
      [982, 202],
    ]
      .map(
        ([dx, dy]) => `
    <g transform="translate(${dx},${dy})">
      <circle cx="0" cy="-10" r="6" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <circle cx="9.5" cy="-3" r="6" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <circle cx="6" cy="8" r="6" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <circle cx="-6" cy="8" r="6" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <circle cx="-9.5" cy="-3" r="6" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <circle cx="0" cy="0" r="5.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>`,
      )
      .join('')}
  </g>`,
  },

  // 4. architecture-house-twilight
  {
    id: 'architecture-house-twilight',
    name: 'Twilight sky and garden framing',
    ariaLabel: 'Soft periwinkle twilight sky filled with golden stars, crescent moon, and overhanging green leafy tree boughs',
    viewBox: '0 0 1200 1800',
    group: 'architecture',
    body: `
  <defs>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3E498A"/>
      <stop offset="28%" stop-color="#6B74B5"/>
      <stop offset="62%" stop-color="#9A8CC4"/>
      <stop offset="88%" stop-color="#C3A6CF"/>
      <stop offset="100%" stop-color="#5B7847"/>
    </linearGradient>
    <radialGradient id="{{id}}-moon-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF5BD" stop-opacity="0.72"/>
      <stop offset="60%" stop-color="#F7D560" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#F7D560" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-sky-layer">
    <rect x="0" y="0" width="1200" height="1800" fill="url(#{{id}}-sky)"/>
    <!-- Soft twilight cloud wisps -->
    <ellipse cx="260" cy="240" rx="220" ry="44" fill="#B6A8DA" opacity="0.24"/>
    <ellipse cx="940" cy="210" rx="240" ry="48" fill="#B6A8DA" opacity="0.22"/>
    <ellipse cx="600" cy="1450" rx="580" ry="180" fill="#465D3B" opacity="0.45"/>
  </g>
  <g id="{{id}}-stars-moon">
    <!-- Glowing golden crescent moon -->
    <circle cx="1010" cy="186" r="76" fill="url(#{{id}}-moon-glow)"/>
    <path d="M 1022 142 C 992 146 974 176 984 204 C 994 232 1028 242 1052 224 C 1026 226 1006 208 1004 184 C 1002 164 1010 150 1022 142 Z"
          fill="${PALETTE.brassBright}" stroke="${PALETTE.brassMid}" stroke-width="2"/>
    <!-- Twinkling golden stars across the upper twilight sky -->
    ${[
      [140, 120, 12],
      [296, 86, 9],
      [428, 134, 14],
      [540, 68, 10],
      [742, 92, 13],
      [856, 142, 11],
      [1098, 118, 9],
      [96, 360, 8],
      [1124, 390, 9],
    ]
      .map(([sx, sy, sr]) => sparkleMarkup(sx, sy, sr, '#FFF7BE', '#DFAC38'))
      .join('\n    ')}
    ${[
      [210, 170],
      [360, 72],
      [482, 108],
      [674, 58],
      [804, 78],
      [922, 106],
      [1066, 266],
      [142, 260],
    ]
      .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3" fill="#FFF8D2" opacity="0.88"/>`)
      .join('\n    ')}
  </g>
  <g id="{{id}}-framing-boughs">
    <!-- Overhanging storybook leafy tree branches top-left and top-right -->
    <path d="M -10 0 L 290 0 C 218 66 130 140 52 240 L -10 280 Z" fill="#2E4C28" opacity="0.65"/>
    <path d="M 1210 0 L 910 0 C 982 66 1070 140 1148 240 L 1210 280 Z" fill="#2E4C28" opacity="0.65"/>
    <!-- Detailed sunlit leaf clusters left -->
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.inkDark}" stroke-width="2">
      <path d="M 12 34 C 54 12 104 34 114 68 C 76 76 32 62 12 34 Z"/>
      <path d="M 94 22 C 138 6 184 28 190 60 C 154 68 112 52 94 22 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 176 18 C 216 4 252 24 256 54 C 224 60 190 46 176 18 Z"/>
      <path d="M 18 96 C 62 84 102 114 98 152 C 62 150 28 130 18 96 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 8 172 C 46 168 78 198 72 232 C 40 228 14 204 8 172 Z"/>
    </g>
    <!-- Detailed sunlit leaf clusters right -->
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.inkDark}" stroke-width="2">
      <path d="M 1188 34 C 1146 12 1096 34 1086 68 C 1124 76 1168 62 1188 34 Z"/>
      <path d="M 1106 22 C 1062 6 1016 28 1010 60 C 1046 68 1088 52 1106 22 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 1024 18 C 984 4 948 24 944 54 C 976 60 1010 46 1024 18 Z"/>
      <path d="M 1182 96 C 1138 84 1098 114 1102 152 C 1138 150 1172 130 1182 96 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 1192 172 C 1154 168 1122 198 1128 232 C 1160 228 1186 204 1192 172 Z"/>
    </g>
  </g>`,
  },

  // 5. architecture-house-shutters (Canonical locked-room velvet curtains with brass keyhole)
  makeLockedCurtainSvg(
    'architecture-house-shutters',
    'Locked room twilight velvet curtains',
    'Closed twilight blue velvet curtains with gold trim and a brass keyhole sealing an unopened room',
    {
      light: '#646EA8',
      mid: '#444C82',
      deep: '#2B315E',
      shadow: '#1B1F42',
      trim: '#F0C656',
    },
  ),

  // Extra family-tinted locked curtains matching 07-House-on-a-laptop.png
  makeLockedCurtainSvg(
    'architecture-curtain-emerald',
    'Locked room emerald velvet curtains',
    'Closed forest emerald velvet curtains with gold fringe and a brass keyhole sealing an unopened room',
    {
      light: '#5A845C',
      mid: '#39613D',
      deep: '#244229',
      shadow: '#162C1A',
      trim: '#F0C656',
    },
  ),
  makeLockedCurtainSvg(
    'architecture-curtain-claret',
    'Locked room claret velvet curtains',
    'Closed deep claret velvet curtains with gold fringe and a brass keyhole sealing an unopened room',
    {
      light: '#A84B5B',
      mid: '#7E2E3E',
      deep: '#5A1E2B',
      shadow: '#3B111B',
      trim: '#F0C656',
    },
  ),

  // 6. architecture-room-frame
  {
    id: 'architecture-room-frame',
    name: 'Carved honey-oak room frame',
    ariaLabel: 'Carved honey-oak cutaway room border with side pilasters and decorative botanical crown',
    viewBox: '0 0 1000 800',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
  },

  // 7. architecture-bookshelf-empty
  {
    id: 'architecture-bookshelf-empty',
    name: 'Empty honey-oak working bookshelf',
    ariaLabel: 'Tall carved honey-oak five-tier bookcase ready to hold finished books',
    viewBox: '0 0 320 620',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-recess" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6B421E"/>
      <stop offset="22%" stop-color="#8B582C"/>
      <stop offset="100%" stop-color="#A8703D"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-top-books">
    <!-- Resting decorative volumes atop cornice -->
    <rect x="74" y="16" width="136" height="16" rx="3" fill="#B84B45" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="86" y="4" width="114" height="14" rx="3" fill="#6F5192" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="100" y1="16" x2="100" y2="32" stroke="${PALETTE.brassLight}" stroke-width="2"/>
    <line x1="184" y1="16" x2="184" y2="32" stroke="${PALETTE.brassLight}" stroke-width="2"/>
  </g>
  <g id="{{id}}-structure">
    <!-- Main bookcase cabinet -->
    <rect x="20" y="44" width="280" height="552" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <!-- Fluted left and right pilasters -->
    <rect x="20" y="48" width="28" height="544" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="30" y1="62" x2="30" y2="578" stroke="${PALETTE.oakHighlight}" stroke-width="1.4" opacity="0.7"/>
    <rect x="272" y="48" width="28" height="544" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="282" y1="62" x2="282" y2="578" stroke="${PALETTE.oakHighlight}" stroke-width="1.4" opacity="0.7"/>
    <!-- Five open shelf bays -->
    ${[66, 168, 270, 372, 474]
      .map(
        (sy) => `
    <g>
      <rect x="48" y="${sy}" width="224" height="86" fill="url(#{{id}}-recess)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="48" y="${sy}" width="224" height="10" fill="${PALETTE.inkDark}" opacity="0.22"/>
      <rect x="44" y="${sy + 86}" width="232" height="16" rx="2" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <line x1="50" y1="${sy + 91}" x2="270" y2="${sy + 91}" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.75"/>
    </g>`,
      )
      .join('')}
    <!-- Top overhanging crown cornice -->
    <path d="M 8 32 L 312 32 L 304 52 L 16 52 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="20" y1="40" x2="300" y2="40" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.8"/>
    <!-- Plinth base moulding -->
    <rect x="10" y="576" width="300" height="32" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="20" y1="586" x2="300" y2="586" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.7"/>
  </g>`,
  },

  // 8. architecture-bookshelf-spines
  {
    id: 'architecture-bookshelf-spines',
    name: 'Populated honey-oak bookshelf',
    ariaLabel: 'Tall carved honey-oak bookcase packed with colourful illustrated cloth and leather book spines',
    viewBox: '0 0 320 620',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-recess" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5E3818"/>
      <stop offset="22%" stop-color="#805025"/>
      <stop offset="100%" stop-color="#9E6735"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-top-books">
    <rect x="74" y="16" width="136" height="16" rx="3" fill="#B84B45" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="86" y="4" width="114" height="14" rx="3" fill="#6F5192" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="100" y1="16" x2="100" y2="32" stroke="${PALETTE.brassLight}" stroke-width="2"/>
    <line x1="184" y1="16" x2="184" y2="32" stroke="${PALETTE.brassLight}" stroke-width="2"/>
  </g>
  <g id="{{id}}-cabinet">
    <rect x="20" y="44" width="280" height="552" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <rect x="20" y="48" width="28" height="544" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="272" y="48" width="28" height="544" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    ${[66, 168, 270, 372, 474]
      .map(
        (sy, idx) => `
    <g id="{{id}}-shelf-${idx + 1}">
      <rect x="48" y="${sy}" width="224" height="86" fill="url(#{{id}}-recess)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      ${decorativeBookRow(48, sy + 85, 224, 78, idx * 7 + 2)}
      <rect x="48" y="${sy}" width="224" height="9" fill="${PALETTE.inkDark}" opacity="0.22"/>
      <rect x="44" y="${sy + 86}" width="232" height="16" rx="2" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <line x1="50" y1="${sy + 91}" x2="270" y2="${sy + 91}" stroke="${PALETTE.oakHighlight}" stroke-width="1.5" opacity="0.75"/>
    </g>`,
      )
      .join('')}
    <path d="M 8 32 L 312 32 L 304 52 L 16 52 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="20" y1="40" x2="300" y2="40" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.8"/>
    <rect x="10" y="576" width="300" height="32" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="20" y1="586" x2="300" y2="586" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.7"/>
  </g>`,
  },

  // 9. architecture-door-arch
  {
    id: 'architecture-door-arch',
    name: 'Wisteria arched cottage front door',
    ariaLabel: 'Planked sage-green arched wooden front door framed by stone, hanging wisteria, glowing lantern, hydrangea pot, and garden stepping stones',
    viewBox: '0 0 600 720',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-door-wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#486E3F"/>
      <stop offset="35%" stop-color="#6A9356"/>
      <stop offset="70%" stop-color="#588049"/>
      <stop offset="100%" stop-color="#3C5E34"/>
    </linearGradient>
    <radialGradient id="{{id}}-porthole-glow" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#FFFCE0"/>
      <stop offset="55%" stop-color="#FFE082"/>
      <stop offset="100%" stop-color="#E8A93A"/>
    </radialGradient>
    <radialGradient id="{{id}}-lantern-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF4B5" stop-opacity="0.8"/>
      <stop offset="60%" stop-color="#F6CA59" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#F6CA59" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6C8058"/>
      <stop offset="55%" stop-color="#8B9974"/>
      <stop offset="100%" stop-color="#5F7249"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-backdrop">
    <!-- Cottage ivy-covered garden surround -->
    <rect x="16" y="16" width="568" height="688" rx="34" fill="url(#{{id}}-wall)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <!-- Warm grass and stepping stones at door base -->
    <path d="M 16 584 Q 300 562 584 584 L 584 704 L 16 704 Z" fill="#5E853C"/>
    <ellipse cx="300" cy="632" rx="88" ry="18" fill="#D5C8B3" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="240" cy="670" rx="54" ry="14" fill="#C9BA9F" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="358" cy="676" rx="64" ry="15" fill="#D5C8B3" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>
  <g id="{{id}}-stone-arch">
    <!-- Dressed stonework arch surround -->
    <path d="M 122 608 L 122 368 C 122 214 202 150 300 150 C 398 150 478 214 478 368 L 478 608 Z"
          fill="#CBB99B" stroke="${PALETTE.ink}" stroke-width="3"/>
    <!-- Arch stone mortar joints -->
    <g stroke="${PALETTE.ink}" stroke-width="1.8" opacity="0.65">
      <line x1="122" y1="420" x2="162" y2="420"/>
      <line x1="122" y1="484" x2="162" y2="484"/>
      <line x1="122" y1="548" x2="162" y2="548"/>
      <line x1="438" y1="420" x2="478" y2="420"/>
      <line x1="438" y1="484" x2="478" y2="484"/>
      <line x1="438" y1="548" x2="478" y2="548"/>
      <line x1="210" y1="176" x2="230" y2="212"/>
      <line x1="300" y1="150" x2="300" y2="192"/>
      <line x1="390" y1="176" x2="370" y2="212"/>
    </g>
    <!-- Stone threshold step -->
    <rect x="116" y="590" width="368" height="24" rx="5" fill="#C5B293" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  </g>
  <g id="{{id}}-wooden-door">
    <!-- Arched green planked timber front door -->
    <path d="M 162 590 L 162 368 C 162 246 222 192 300 192 C 378 192 438 246 438 368 L 438 590 Z"
          fill="url(#{{id}}-door-wood)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <!-- Vertical plank grooves -->
    <line x1="216" y1="216" x2="216" y2="590" stroke="${PALETTE.inkDark}" stroke-width="2" opacity="0.55"/>
    <line x1="272" y1="196" x2="272" y2="590" stroke="${PALETTE.inkDark}" stroke-width="2" opacity="0.55"/>
    <line x1="328" y1="196" x2="328" y2="590" stroke="${PALETTE.inkDark}" stroke-width="2" opacity="0.55"/>
    <line x1="384" y1="216" x2="384" y2="590" stroke="${PALETTE.inkDark}" stroke-width="2" opacity="0.55"/>
    <!-- Glowing 4-pane circular brass-trimmed porthole window -->
    <circle cx="300" cy="306" r="56" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <circle cx="300" cy="306" r="46" fill="url(#{{id}}-porthole-glow)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="300" y1="260" x2="300" y2="352" stroke="${PALETTE.oakDeep}" stroke-width="5"/>
    <line x1="254" y1="306" x2="346" y2="306" stroke="${PALETTE.oakDeep}" stroke-width="5"/>
    <!-- Brass star knocker and circular ring -->
    <circle cx="300" cy="442" r="24" fill="none" stroke="url(#{{id}}-brass-disc)" stroke-width="9"/>
    <circle cx="300" cy="442" r="24" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    ${brassStarMarkup(300, 408, 17, '{{id}}', false)}
    <!-- Brass doorknob -->
    <circle cx="394" cy="446" r="16" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <circle cx="389" cy="441" r="4.5" fill="${PALETTE.brassBright}" opacity="0.85"/>
  </g>
  <g id="{{id}}-lantern">
    <!-- Hanging warm wrought-iron porch lantern on left -->
    <circle cx="98" cy="276" r="64" fill="url(#{{id}}-lantern-halo)"/>
    <path d="M 38 232 C 42 184 96 178 98 220" fill="none" stroke="${PALETTE.inkDark}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 74 242 L 122 242 L 114 302 L 82 302 Z" fill="url(#{{id}}-porthole-glow)" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
    <path d="M 68 242 Q 98 214 128 242 Z" fill="#47332A" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
    <rect x="80" y="302" width="36" height="8" rx="3" fill="#47332A" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <line x1="98" y1="242" x2="98" y2="302" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
  </g>
  <g id="{{id}}-wisteria-and-flowers">
    <!-- Lush green ivy arch leaves & cascading lavender wisteria racemes -->
    <path d="M 32 140 C 120 42 480 42 568 140 C 520 184 446 156 300 132 C 154 156 80 184 32 140 Z"
          fill="#4A7A31" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    ${[138, 198, 258, 342, 404, 468]
      .map(
        (wx, i) => `
    <g transform="translate(${wx}, ${84 + (i % 2) * 18})">
      <circle cx="0" cy="14" r="15" fill="#BE9BE6" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <circle cx="-10" cy="36" r="13" fill="#A57CD4" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <circle cx="10" cy="40" r="13" fill="#CAAAEF" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <circle cx="-4" cy="62" r="11" fill="#9E74CE" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="6" cy="80" r="9" fill="#BE9BE6" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="0" cy="96" r="6.5" fill="#D4BBF5" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    </g>`,
      )
      .join('')}
    <!-- Terracotta pot with pink hydrangea on left -->
    <path d="M 48 530 L 144 530 L 130 618 L 62 618 Z" fill="#C47448" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="42" y="514" width="108" height="20" rx="5" fill="#D58657" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <g fill="#F094B2" stroke="${PALETTE.ink}" stroke-width="1.6">
      <circle cx="72" cy="482" r="22"/>
      <circle cx="114" cy="484" r="22"/>
      <circle cx="94" cy="458" r="24" fill="#F8B6CA"/>
      <circle cx="60" cy="502" r="16"/>
      <circle cx="128" cy="500" r="16"/>
    </g>
    <!-- Right garden lavender & daisy cluster -->
    <g transform="translate(502, 466)">
      <ellipse cx="0" cy="24" rx="12" ry="24" fill="#9A7CE0" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <ellipse cx="26" cy="44" rx="11" ry="22" fill="#8262C9" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <ellipse cx="-24" cy="48" rx="11" ry="22" fill="#B296F0" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <circle cx="-12" cy="98" r="10" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="-12" cy="98" r="4" fill="${PALETTE.brassLight}"/>
      <circle cx="20" cy="112" r="10" fill="#FFFDF5" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="20" cy="112" r="4" fill="${PALETTE.brassLight}"/>
    </g>
  </g>`,
  },

  // 10. architecture-open-book-panel
  {
    id: 'architecture-open-book-panel',
    name: 'Open storybook reading panel',
    ariaLabel: 'Open hardcover storybook resting on a honey-oak ledge with warm parchment pages and green ribbon bookmark',
    viewBox: '0 0 800 420',
    group: 'architecture',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-page-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F7E8C9"/>
      <stop offset="72%" stop-color="#FFFBF0"/>
      <stop offset="100%" stop-color="#DFC79C"/>
    </linearGradient>
    <linearGradient id="{{id}}-page-r" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D9BF92"/>
      <stop offset="28%" stop-color="#FFFBF0"/>
      <stop offset="100%" stop-color="#F4E2BE"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shelf-ledge">
    <rect x="24" y="336" width="752" height="58" rx="8" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="40" y1="350" x2="760" y2="350" stroke="${PALETTE.oakHighlight}" stroke-width="2.2" opacity="0.75"/>
    <ellipse cx="400" cy="340" rx="310" ry="20" fill="${PALETTE.inkDark}" opacity="0.22"/>
  </g>
  <g id="{{id}}-hardcover">
    <!-- Crimson-brown outer hardcover boards -->
    <path d="M 92 332 L 116 86 Q 260 66 400 102 Q 540 66 684 86 L 708 332 Q 548 312 400 344 Q 252 312 92 332 Z"
          fill="#9E3B33" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Stacked page edges -->
    <path d="M 110 318 L 130 96 Q 262 74 400 106 Q 538 74 670 96 L 690 318 Q 542 296 400 330 Q 258 296 110 318 Z"
          fill="#E9D4AD" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Left open cream page -->
    <path d="M 122 302 L 140 84 Q 264 56 400 94 L 400 318 Q 264 282 122 302 Z"
          fill="url(#{{id}}-page-l)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Right open cream page -->
    <path d="M 678 302 L 660 84 Q 536 56 400 94 L 400 318 Q 536 282 678 302 Z"
          fill="url(#{{id}}-page-r)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Subtle decorative storybook border frames on both open pages -->
    <path d="M 156 276 L 170 108 Q 268 86 376 112 L 376 288 Q 268 262 156 276 Z"
          fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.8" stroke-dasharray="5 3" opacity="0.72"/>
    <path d="M 644 276 L 630 108 Q 532 86 424 112 L 424 288 Q 532 262 644 276 Z"
          fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.8" stroke-dasharray="5 3" opacity="0.72"/>
    <!-- Central spine crease -->
    <line x1="400" y1="94" x2="400" y2="322" stroke="${PALETTE.inkSoft}" stroke-width="2.2" opacity="0.65"/>
  </g>
  <g id="{{id}}-ribbon">
    <!-- Draped forest-green silk bookmark ribbon -->
    <path d="M 392 316 L 412 316 L 420 404 L 402 388 L 386 404 Z"
          fill="${PALETTE.sageDeep}" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="402" y1="322" x2="402" y2="380" stroke="${PALETTE.sageLight}" stroke-width="1.6" opacity="0.65"/>
  </g>`,
  },
];
