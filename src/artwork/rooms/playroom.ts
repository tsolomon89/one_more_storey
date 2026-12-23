import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
import {
  PALETTE,
  STROKE,
  brassStarMarkup,
  castShadowEllipse,
  decorativeBookRow,
  floorPlanksMarkup,
  oakFrameDefs,
} from '../tokens';

/**
 * Storybook artwork for Storey 4, Left — Playroom (Traditional).
 * Looks: "The Toybox" / "The Puppet Show".
 */

const PLAYROOM_WINDOW_AND_SHELF = `
  <!-- Left sunlit arched Gothic-mullion cottage window -->
  <g id="{{id}}-window-left">
    <defs>
      <clipPath id="{{id}}-win-clip">
        <path d="M 98 446 L 98 242 C 98 168 134 134 174 134 C 214 134 250 168 250 242 L 250 446 Z"/>
      </clipPath>
      <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stop-color="#FFF9DF"/>
        <stop offset="48%" stop-color="#F7EBB8"/>
        <stop offset="100%" stop-color="#D9DF97"/>
      </linearGradient>
      <linearGradient id="{{id}}-win-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF0" stop-opacity="0.45"/>
        <stop offset="45%" stop-color="#FFFDF0" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#FFFDF0" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <!-- Outer honey-oak arched window casing -->
    <path d="M 86 454 L 86 240 C 86 156 128 120 174 120 C 220 120 262 156 262 240 L 262 454 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="${STROKE.outline}" stroke-linejoin="round"/>
    <!-- Recessed inner reveal -->
    <path d="M 94 448 L 94 242 C 94 164 132 130 174 130 C 216 130 254 164 254 242 L 254 448 Z"
          fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Sunlit garden foliage outside glass -->
    <g clip-path="url(#{{id}}-win-clip)">
      <rect x="94" y="130" width="162" height="322" fill="url(#{{id}}-win-sky)"/>
      <!-- Soft distant garden trees -->
      <circle cx="122" cy="395" r="56" fill="#A9BE63" opacity="0.72"/>
      <circle cx="212" cy="410" r="64" fill="#92AE52" opacity="0.65"/>
      <circle cx="170" cy="340" r="52" fill="#C9D87E" opacity="0.58"/>
      <circle cx="236" cy="285" r="46" fill="#B5C96B" opacity="0.52"/>
      <!-- Trailing sunlit vine leaves along left glass pane -->
      <path d="M 102 184 C 122 215 112 275 130 330 C 138 355 124 395 142 435"
            fill="none" stroke="#6B8E3A" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="118" cy="214" rx="13" ry="7" transform="rotate(-28 118 214)" fill="#8CB34C" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <ellipse cx="132" cy="252" rx="14" ry="7.5" transform="rotate(22 132 252)" fill="#9EC45B" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <ellipse cx="116" cy="296" rx="12" ry="6.5" transform="rotate(-35 116 296)" fill="#7EA344" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <ellipse cx="136" cy="342" rx="15" ry="7.5" transform="rotate(18 136 342)" fill="#9AC058" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <ellipse cx="122" cy="392" rx="13" ry="7" transform="rotate(-24 122 392)" fill="#83A947" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <ellipse cx="195" cy="195" rx="11" ry="6" transform="rotate(30 195 195)" fill="#AFCF6C" opacity="0.8"/>
      <ellipse cx="224" cy="238" rx="12" ry="6.5" transform="rotate(-18 224 238)" fill="#9AC058" opacity="0.8"/>
      <!-- Gothic arched upper tracery mullions -->
      <path d="M 98 250 C 118 192 152 162 174 134 C 196 162 230 192 250 250"
            fill="none" stroke="#B6803A" stroke-width="4.5"/>
      <path d="M 98 250 C 122 210 144 190 174 176 C 204 190 226 210 250 250"
            fill="none" stroke="#B6803A" stroke-width="3.6"/>
      <path d="M 134 150 C 142 184 156 216 174 250 C 192 216 206 184 214 150"
            fill="none" stroke="#B6803A" stroke-width="3.6"/>
      <!-- Crisp grid mullions -->
      <line x1="148" y1="142" x2="148" y2="446" stroke="#B6803A" stroke-width="4.2"/>
      <line x1="200" y1="142" x2="200" y2="446" stroke="#B6803A" stroke-width="4.2"/>
      <line x1="98" y1="250" x2="250" y2="250" stroke="#B6803A" stroke-width="4.4"/>
      <line x1="98" y1="316" x2="250" y2="316" stroke="#B6803A" stroke-width="3.8"/>
      <line x1="98" y1="382" x2="250" y2="382" stroke="#B6803A" stroke-width="3.8"/>
      <!-- Warm outline accents on mullions -->
      <line x1="148" y1="142" x2="148" y2="446" stroke="${PALETTE.ink}" stroke-width="1.1" opacity="0.5"/>
      <line x1="200" y1="142" x2="200" y2="446" stroke="${PALETTE.ink}" stroke-width="1.1" opacity="0.5"/>
      <line x1="98" y1="250" x2="250" y2="250" stroke="${PALETTE.ink}" stroke-width="1.1" opacity="0.5"/>
      <!-- Diagonal window gleam -->
      <polygon points="96,205 225,130 254,130 96,278" fill="url(#{{id}}-win-sheen)"/>
      <polygon points="96,315 254,185 254,230 96,360" fill="url(#{{id}}-win-sheen)" opacity="0.7"/>
    </g>
    <!-- Inner frame stroke over glass -->
    <path d="M 98 446 L 98 242 C 98 168 134 134 174 134 C 214 134 250 168 250 242 L 250 446 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Wooden windowsill -->
    <rect x="74" y="446" width="200" height="22" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="${STROKE.outline}"/>
    <line x1="82" y1="453" x2="266" y2="453" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.75"/>
    <path d="M 86 468 L 262 468 L 254 478 L 94 478 Z" fill="${PALETTE.oakShadow}" opacity="0.32"/>
  </g>

  <!-- Upper-right honey-oak wall shelf with brackets and colorful storybooks on right -->
  <g id="{{id}}-wall-shelf">
    <!-- Subtle wall drop shadow under shelf -->
    <path d="M 686 350 L 916 350 L 916 364 L 694 364 Z" fill="${PALETTE.inkDark}" opacity="0.16"/>
    <!-- Left carved corbel bracket -->
    <path d="M 706 346 L 732 346 L 732 362 C 732 378 724 390 718 398 L 708 398 C 708 380 706 365 706 346 Z"
          fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M 714 354 C 714 366 718 378 724 384" fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="1.3" opacity="0.7"/>
    <!-- Right carved corbel bracket -->
    <path d="M 866 346 L 892 346 L 892 362 C 892 378 884 390 878 398 L 868 398 C 868 380 866 365 866 346 Z"
          fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M 874 354 C 874 366 878 378 884 384" fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="1.3" opacity="0.7"/>
    <!-- Shelf plank -->
    <rect x="676" y="324" width="244" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="${STROKE.outline}"/>
    <line x1="684" y1="331" x2="912" y2="331" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.75"/>
    <!-- Decorative classic storybook row on right side of shelf (left side clear for toy slot) -->
    <g id="{{id}}-shelf-books">
      <!-- Slightly tilted green primer book leaning right -->
      <g transform="rotate(-11 816 323)">
        <rect x="806" y="246" width="16" height="77" rx="2.5" fill="#5D8C4D" stroke="${PALETTE.ink}" stroke-width="1.6"/>
        <line x1="808" y1="258" x2="820" y2="258" stroke="${PALETTE.brassLight}" stroke-width="1.6"/>
        <line x1="808" y1="311" x2="820" y2="311" stroke="${PALETTE.brassLight}" stroke-width="1.6"/>
      </g>
      ${decorativeBookRow(822, 324, 92, 94, 14)}
    </g>
  </g>
`;

const playroomShell: SvgAssetDef = {
  id: 'playroom-shell',
  name: 'Playroom shell',
  ariaLabel: 'Sunlit honey-oak playroom interior architecture with arched garden window, wall shelf, and timber mouldings',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-shell-sun" x1="1" y1="0" x2="0.15" y2="0.95">
      <stop offset="0%" stop-color="#FFF9DC" stop-opacity="0.24"/>
      <stop offset="55%" stop-color="#FFF2BD" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="{{id}}-corner-shade-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5B3618" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#5B3618" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-corner-shade-r" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0%" stop-color="#5B3618" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#5B3618" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shell-architecture">
    <!-- Subtle inner-edge architectural recess shading (leaves wallpaper & floor slots visible beneath) -->
    <rect x="64" y="60" width="42" height="684" fill="url(#{{id}}-corner-shade-l)"/>
    <rect x="894" y="60" width="42" height="684" fill="url(#{{id}}-corner-shade-r)"/>
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-shell-sun)"/>
    <!-- Crisp wooden skirting & dado shadow seam at floor line y=620 -->
    <line x1="64" y1="598" x2="936" y2="598" stroke="${PALETTE.ink}" stroke-width="1.8" opacity="0.55"/>
    <line x1="64" y1="620" x2="936" y2="620" stroke="${PALETTE.inkDark}" stroke-width="2" opacity="0.55"/>
    ${PLAYROOM_WINDOW_AND_SHELF}
  </g>`,
};

const playroomShellOverlay: SvgAssetDef = {
  id: 'playroom-shell-overlay',
  name: 'Playroom oak arch frame',
  ariaLabel: 'Carved honey-oak playroom arch with top brass star medallion and pilasters',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-oak-frame-star">
    <!-- Left vertical pilaster -->
    <rect x="26" y="76" width="38" height="674" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="38" y1="90" x2="38" y2="736" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <line x1="52" y1="90" x2="52" y2="736" stroke="${PALETTE.oakShadow}" stroke-width="1.5" opacity="0.6"/>
    <rect x="19" y="132" width="52" height="16" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="19" y="718" width="52" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Right vertical pilaster -->
    <rect x="936" y="76" width="38" height="674" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="948" y1="90" x2="948" y2="736" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <line x1="962" y1="90" x2="962" y2="736" stroke="${PALETTE.oakShadow}" stroke-width="1.5" opacity="0.6"/>
    <rect x="929" y="132" width="52" height="16" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="929" y="718" width="52" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Carved arched crown with central brass star medallion matching 10-Playroom.png -->
    <path d="M 22 98 C 22 44 68 38 154 36 C 310 32 426 24 460 16 C 482 10 518 10 540 16 C 574 24 690 32 846 36 C 932 38 978 44 978 98 L 978 134 L 936 134 C 932 94 892 78 814 76 C 680 72 560 66 500 84 C 440 66 320 72 186 76 C 108 78 68 94 64 134 L 22 134 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 68 98 C 94 68 172 62 320 58 C 414 55 466 54 500 66 C 534 54 586 55 680 58 C 828 62 906 68 932 98"
          fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="2.2" opacity="0.8"/>
    <path d="M 78 110 C 104 82 178 74 324 70 C 414 68 468 68 500 80 C 532 68 586 68 676 70 C 822 74 896 82 922 110"
          fill="none" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.55"/>
    <!-- Corner leaf scrolls -->
    <path d="M 38 112 C 36 66 56 54 88 58 C 66 70 54 84 52 108" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M 962 112 C 964 66 944 54 912 58 C 934 70 946 84 948 108" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Centre brass star medallion -->
    ${brassStarMarkup(500, 44, 17, '{{id}}', true)}

    <!-- Bottom floor-frame sill -->
    <rect x="14" y="744" width="972" height="34" rx="7" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="28" y1="755" x2="972" y2="755" stroke="${PALETTE.oakHighlight}" stroke-width="2.2" opacity="0.75" stroke-linecap="round"/>
    <line x1="28" y1="769" x2="972" y2="769" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.6" stroke-linecap="round"/>
  </g>`,
};

// --- Supporting assets for Playroom ---

const playroomWallMustard: SvgAssetDef = {
  id: 'playroom-wall-mustard',
  name: 'Mustard timber wash',
  ariaLabel: 'Warm faded mustard-gold playroom wall with soft diagonal sunbeams and wood panelling',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-wall" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0%" stop-color="#F2CA73"/>
      <stop offset="52%" stop-color="#E5B454"/>
      <stop offset="100%" stop-color="#CC933B"/>
    </linearGradient>
    <linearGradient id="{{id}}-beam" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF8D4" stop-opacity="0.38"/>
      <stop offset="65%" stop-color="#FFF0B8" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#FFF0B8" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="{{id}}-vignette" cx="50%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#FFF6D6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#7B4B19" stop-opacity="0.24"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-surface">
    <rect x="0" y="0" width="880" height="560" fill="url(#{{id}}-wall)"/>
    <!-- Subtle vertical painted timber plank seams -->
    <g stroke="#B87F2E" stroke-width="1.1" opacity="0.22">
      <line x1="110" y1="0" x2="110" y2="560"/>
      <line x1="220" y1="0" x2="220" y2="560"/>
      <line x1="330" y1="0" x2="330" y2="560"/>
      <line x1="440" y1="0" x2="440" y2="560"/>
      <line x1="550" y1="0" x2="550" y2="560"/>
      <line x1="660" y1="0" x2="660" y2="560"/>
      <line x1="770" y1="0" x2="770" y2="560"/>
    </g>
    <!-- Soft painterly wash clouds -->
    <ellipse cx="380" cy="180" rx="220" ry="120" fill="#FCE29C" opacity="0.18"/>
    <ellipse cx="680" cy="390" rx="190" ry="110" fill="#B57B27" opacity="0.12"/>
    <!-- Warm right-hand key light shafts -->
    <polygon points="620,0 790,0 470,560 320,560" fill="url(#{{id}}-beam)"/>
    <polygon points="810,50 880,50 690,560 580,560" fill="url(#{{id}}-beam)" opacity="0.75"/>
    <rect x="0" y="0" width="880" height="560" fill="url(#{{id}}-vignette)"/>
  </g>`,
};

const playroomWallButter: SvgAssetDef = {
  id: 'playroom-wall-butter',
  name: 'Honey buttercream wall',
  ariaLabel: 'Bright sunlit buttercream panelled playroom wall with warm ochre wainscoting',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-wall" x1="0" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#F7DC94"/>
      <stop offset="56%" stop-color="#EBC46B"/>
      <stop offset="100%" stop-color="#D7A44A"/>
    </linearGradient>
    <linearGradient id="{{id}}-beam" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFBE0" stop-opacity="0.46"/>
      <stop offset="70%" stop-color="#FFF2C2" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFF2C2" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-surface">
    <rect x="0" y="0" width="880" height="560" fill="url(#{{id}}-wall)"/>
    <!-- Subtle beadboard vertical wood panel grooves -->
    <g stroke="#C6913C" stroke-width="1" opacity="0.24">
      <line x1="74" y1="0" x2="74" y2="560"/>
      <line x1="148" y1="0" x2="148" y2="560"/>
      <line x1="222" y1="0" x2="222" y2="560"/>
      <line x1="296" y1="0" x2="296" y2="560"/>
      <line x1="370" y1="0" x2="370" y2="560"/>
      <line x1="444" y1="0" x2="444" y2="560"/>
      <line x1="518" y1="0" x2="518" y2="560"/>
      <line x1="592" y1="0" x2="592" y2="560"/>
      <line x1="666" y1="0" x2="666" y2="560"/>
      <line x1="740" y1="0" x2="740" y2="560"/>
      <line x1="814" y1="0" x2="814" y2="560"/>
    </g>
    <!-- Sunbeam shafts across right wall matching Look B -->
    <polygon points="645,0 825,0 510,560 355,560" fill="url(#{{id}}-beam)"/>
    <polygon points="830,115 880,115 740,560 635,560" fill="url(#{{id}}-beam)" opacity="0.85"/>
  </g>`,
};

const playroomFloorOak: SvgAssetDef = {
  id: 'playroom-floor-oak',
  name: 'Warm oak playroom floorboards',
  ariaLabel: 'Honey-oak wooden floorboards with moulded skirting board',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 22, 872, 128, '{{id}}', 'oak'),
};

const playroomBuntingPrimary: SvgAssetDef = {
  id: 'playroom-bunting-primary',
  name: 'Festive fabric bunting',
  ariaLabel: 'Draped string of colourful red, blue, yellow, and cream fabric pennant flags',
  viewBox: '0 0 460 130',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-flag-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6B8EBF"/>
      <stop offset="100%" stop-color="#3E5C89"/>
    </linearGradient>
    <linearGradient id="{{id}}-flag-cream" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF9E6"/>
      <stop offset="100%" stop-color="#E7D4AF"/>
    </linearGradient>
    <linearGradient id="{{id}}-flag-red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#DF5549"/>
      <stop offset="100%" stop-color="#A82C26"/>
    </linearGradient>
    <linearGradient id="{{id}}-flag-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FCE068"/>
      <stop offset="100%" stop-color="#DFAA31"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-pennants">
    <!-- Subtle shadow on wall -->
    <path d="M 10 14 Q 230 88 450 14" fill="none" stroke="${PALETTE.inkDark}" stroke-width="3" opacity="0.16" transform="translate(0,6)"/>
    <!-- 6 fabric triangles following parabolic drape -->
    <polygon points="22,20 94,41 44,104" fill="url(#{{id}}-flag-blue)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="94,41 168,54 128,118" fill="url(#{{id}}-flag-cream)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="168,54 242,57 204,124" fill="url(#{{id}}-flag-red)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="242,57 314,50 286,120" fill="url(#{{id}}-flag-gold)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="314,50 384,36 368,108" fill="url(#{{id}}-flag-blue)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="384,36 444,16 440,90" fill="url(#{{id}}-flag-red)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <!-- Delicate stitch accents inside flags -->
    <path d="M 30 28 L 46 92 M 102 47 L 128 106 M 176 59 L 204 112 M 250 61 L 284 108 M 322 54 L 366 96 M 392 40 L 434 80"
          stroke="#FFF7DF" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
    <!-- Twine string -->
    <path d="M 6 12 Q 230 86 454 12" fill="none" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linecap="round"/>
  </g>`,
};

const playroomRugStriped: SvgAssetDef = {
  id: 'playroom-rug-striped',
  name: 'Striped cotton rug',
  ariaLabel: 'Woven striped flatweave cotton rug in red, cream, ochre, and slate blue with fringed edges',
  viewBox: '0 0 840 130',
  group: 'room-support',
  body: `
  <defs>
    <clipPath id="{{id}}-rug-shape">
      <polygon points="56,14 784,14 816,114 24,114"/>
    </clipPath>
    <linearGradient id="{{id}}-rug-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4B3022" stop-opacity="0.16"/>
      <stop offset="35%" stop-color="#FFF6DF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.14"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-rug">
    <!-- Ground shadow -->
    <polygon points="52,18 788,18 824,122 16,122" fill="${PALETTE.inkDark}" opacity="0.22"/>
    <!-- Left cream tassel fringe -->
    <g stroke="#E9D8B8" stroke-width="3.2" stroke-linecap="round">
      <line x1="56" y1="20" x2="36" y2="20"/>
      <line x1="52" y1="30" x2="31" y2="30"/>
      <line x1="49" y1="40" x2="27" y2="40"/>
      <line x1="46" y1="50" x2="23" y2="50"/>
      <line x1="42" y1="60" x2="19" y2="60"/>
      <line x1="39" y1="70" x2="15" y2="70"/>
      <line x1="36" y1="80" x2="11" y2="80"/>
      <line x1="32" y1="90" x2="8" y2="90"/>
      <line x1="29" y1="100" x2="5" y2="100"/>
      <line x1="26" y1="110" x2="3" y2="110"/>
    </g>
    <!-- Right cream tassel fringe -->
    <g stroke="#E9D8B8" stroke-width="3.2" stroke-linecap="round">
      <line x1="784" y1="20" x2="804" y2="20"/>
      <line x1="788" y1="30" x2="809" y2="30"/>
      <line x1="791" y1="40" x2="813" y2="40"/>
      <line x1="794" y1="50" x2="817" y2="50"/>
      <line x1="798" y1="60" x2="821" y2="60"/>
      <line x1="801" y1="70" x2="825" y2="70"/>
      <line x1="804" y1="80" x2="829" y2="80"/>
      <line x1="808" y1="90" x2="832" y2="90"/>
      <line x1="811" y1="100" x2="835" y2="100"/>
      <line x1="814" y1="110" x2="837" y2="110"/>
    </g>
    <!-- Woven perspective vertical stripes -->
    <g clip-path="url(#{{id}}-rug-shape)">
      <rect x="20" y="10" width="800" height="108" fill="#F2E4C9"/>
      <polygon points="82,14 114,14 88,114 52,114" fill="#C95944"/>
      <polygon points="134,14 156,14 136,114 112,114" fill="#6F869F"/>
      <polygon points="178,14 212,14 198,114 160,114" fill="#E3B159"/>
      <polygon points="236,14 274,14 266,114 224,114" fill="#C95944"/>
      <polygon points="296,14 320,14 316,114 290,114" fill="#6F869F"/>
      <polygon points="348,14 388,14 386,114 344,114" fill="#E3B159"/>
      <polygon points="410,14 444,14 446,114 410,114" fill="#C95944"/>
      <polygon points="468,14 494,14 498,114 470,114" fill="#6F869F"/>
      <polygon points="518,14 558,14 566,114 524,114" fill="#E3B159"/>
      <polygon points="582,14 618,14 630,114 590,114" fill="#C95944"/>
      <polygon points="640,14 666,14 680,114 652,114" fill="#6F869F"/>
      <polygon points="688,14 724,14 744,114 704,114" fill="#E3B159"/>
      <polygon points="742,14 770,14 794,114 764,114" fill="#C95944"/>
      <!-- Subtle woven horizontal texture lines -->
      <g stroke="${PALETTE.inkSoft}" stroke-width="0.9" opacity="0.22">
        <line x1="20" y1="28" x2="820" y2="28"/>
        <line x1="20" y1="44" x2="820" y2="44"/>
        <line x1="20" y1="60" x2="820" y2="60"/>
        <line x1="20" y1="76" x2="820" y2="76"/>
        <line x1="20" y1="92" x2="820" y2="92"/>
        <line x1="20" y1="106" x2="820" y2="106"/>
      </g>
      <rect x="20" y="10" width="800" height="108" fill="url(#{{id}}-rug-shade)"/>
    </g>
    <!-- Woven border outline -->
    <polygon points="56,14 784,14 816,114 24,114" fill="none" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
  </g>`,
};

const playroomRugChecker: SvgAssetDef = {
  id: 'playroom-rug-checker',
  name: 'Checkerboard play rug',
  ariaLabel: 'Red and cream woven checkerboard flatweave rug with fringed ends',
  viewBox: '0 0 840 130',
  group: 'room-support',
  body: `
  <defs>
    <clipPath id="{{id}}-rug-shape">
      <polygon points="56,14 784,14 816,114 24,114"/>
    </clipPath>
    <linearGradient id="{{id}}-rug-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4B3022" stop-opacity="0.16"/>
      <stop offset="40%" stop-color="#FFF6DF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.14"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-rug">
    <polygon points="52,18 788,18 824,122 16,122" fill="${PALETTE.inkDark}" opacity="0.22"/>
    <!-- Left & right cream fringes -->
    <g stroke="#E9D8B8" stroke-width="3.2" stroke-linecap="round">
      <line x1="56" y1="20" x2="36" y2="20"/><line x1="52" y1="30" x2="31" y2="30"/>
      <line x1="49" y1="40" x2="27" y2="40"/><line x1="46" y1="50" x2="23" y2="50"/>
      <line x1="42" y1="60" x2="19" y2="60"/><line x1="39" y1="70" x2="15" y2="70"/>
      <line x1="36" y1="80" x2="11" y2="80"/><line x1="32" y1="90" x2="8" y2="90"/>
      <line x1="29" y1="100" x2="5" y2="100"/><line x1="26" y1="110" x2="3" y2="110"/>
      <line x1="784" y1="20" x2="804" y2="20"/><line x1="788" y1="30" x2="809" y2="30"/>
      <line x1="791" y1="40" x2="813" y2="40"/><line x1="794" y1="50" x2="817" y2="50"/>
      <line x1="798" y1="60" x2="821" y2="60"/><line x1="801" y1="70" x2="825" y2="70"/>
      <line x1="804" y1="80" x2="829" y2="80"/><line x1="808" y1="90" x2="832" y2="90"/>
      <line x1="811" y1="100" x2="835" y2="100"/><line x1="814" y1="110" x2="837" y2="110"/>
    </g>
    <g clip-path="url(#{{id}}-rug-shape)">
      <rect x="20" y="10" width="800" height="108" fill="#F5E7CE"/>
      <!-- Perspective red checks (4 rows × 10 cols) -->
      ${[0, 1, 2, 3]
        .map((row) => {
          const y0 = 14 + row * 25;
          const y1 = y0 + 25;
          const xL0 = 56 - row * 8;
          const xR0 = 784 + row * 8;
          const xL1 = 56 - (row + 1) * 8;
          const xR1 = 784 + (row + 1) * 8;
          return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
            .filter((col) => (row + col) % 2 === 0)
            .map((col) => {
              const t0 = col / 10;
              const t1 = (col + 1) / 10;
              const p1x = (xL0 + (xR0 - xL0) * t0).toFixed(1);
              const p2x = (xL0 + (xR0 - xL0) * t1).toFixed(1);
              const p3x = (xL1 + (xR1 - xL1) * t1).toFixed(1);
              const p4x = (xL1 + (xR1 - xL1) * t0).toFixed(1);
              return `<polygon points="${p1x},${y0} ${p2x},${y0} ${p3x},${y1} ${p4x},${y1}" fill="#C44B41"/>`;
            })
            .join('\n');
        })
        .join('\n')}
      <!-- Woven linen grain -->
      <g stroke="${PALETTE.inkSoft}" stroke-width="0.8" opacity="0.2">
        <line x1="20" y1="26" x2="820" y2="26"/><line x1="20" y1="51" x2="820" y2="51"/>
        <line x1="20" y1="76" x2="820" y2="76"/><line x1="20" y1="101" x2="820" y2="101"/>
      </g>
      <rect x="20" y="10" width="800" height="108" fill="url(#{{id}}-rug-shade)"/>
    </g>
    <polygon points="56,14 784,14 816,114 24,114" fill="none" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
  </g>`,
};

const playroomBlocksTower: SvgAssetDef = {
  id: 'playroom-blocks-tower',
  name: 'Wooden block castle',
  ariaLabel: 'Colourful painted wooden building blocks stacked into a miniature storybook castle',
  viewBox: '0 0 260 280',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-wood" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7DB95"/>
      <stop offset="65%" stop-color="#E4B766"/>
      <stop offset="100%" stop-color="#C69142"/>
    </linearGradient>
    <linearGradient id="{{id}}-red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E3594C"/>
      <stop offset="100%" stop-color="#A82C25"/>
    </linearGradient>
    <linearGradient id="{{id}}-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6990C2"/>
      <stop offset="100%" stop-color="#3F608F"/>
    </linearGradient>
    <linearGradient id="{{id}}-green" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#87AE5C"/>
      <stop offset="100%" stop-color="#587A39"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-blocks">
    ${castShadowEllipse(136, 258, 108, 15, 0.24)}
    <!-- Bottom left green cube -->
    <rect x="26" y="218" width="42" height="38" rx="3" fill="url(#{{id}}-green)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="64" y="220" width="8" height="34" fill="#415C2A" opacity="0.5"/>
    <!-- Left central cream arch bridge -->
    <path d="M 68 186 L 148 186 L 148 256 L 126 256 L 126 226 C 126 212 118 205 108 205 C 98 205 90 212 90 226 L 90 256 L 68 256 Z"
          fill="url(#{{id}}-wood)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <!-- Red upright pillar beside arch -->
    <rect x="148" y="186" width="24" height="70" rx="2" fill="url(#{{id}}-red)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Right cream arch block -->
    <path d="M 172 190 L 238 190 L 238 256 L 220 256 L 220 230 C 220 219 213 213 205 213 C 197 213 190 219 190 230 L 190 256 L 172 256 Z"
          fill="url(#{{id}}-wood)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <!-- Second tier left blue block -->
    <rect x="46" y="138" width="38" height="48" rx="3" fill="url(#{{id}}-blue)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Second tier centre yellow/cream block -->
    <rect x="84" y="134" width="76" height="52" rx="3" fill="url(#{{id}}-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Second tier right blue turret cube -->
    <rect x="176" y="138" width="44" height="52" rx="3" fill="url(#{{id}}-blue)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Right crimson triangle roof -->
    <polygon points="168,138 198,96 228,138" fill="url(#{{id}}-red)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <!-- Third tier centre green & cream turret -->
    <rect x="64" y="96" width="28" height="42" rx="2" fill="url(#{{id}}-green)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="92" y="84" width="58" height="50" rx="3" fill="url(#{{id}}-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Top central red triangle spire roof -->
    <polygon points="82,84 121,28 160,84" fill="url(#{{id}}-red)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Warm right-side highlights on blocks -->
    <line x1="121" y1="36" x2="150" y2="79" stroke="#FFBCB0" stroke-width="2" opacity="0.55" stroke-linecap="round"/>
    <line x1="198" y1="104" x2="220" y2="134" stroke="#FFBCB0" stroke-width="1.8" opacity="0.5" stroke-linecap="round"/>
    <line x1="142" y1="90" x2="142" y2="128" stroke="#FFF6D6" stroke-width="2" opacity="0.55" stroke-linecap="round"/>
  </g>`,
};

const playroomCornerClear: SvgAssetDef = {
  id: 'playroom-corner-clear',
  name: 'Open puppet floor',
  ariaLabel: 'Clear playroom corner ready for puppet performances',
  viewBox: '0 0 260 280',
  group: 'room-support',
  body: `
  <g id="{{id}}-open-corner">
    <!-- Subtle sunlit wall glow for clean Look B stage composition -->
    <ellipse cx="140" cy="245" rx="85" ry="12" fill="#FFF4C8" opacity="0.14"/>
  </g>`,
};

// --- 6 Canonical Pair Cutouts (matching contracts/art.json & 10-Playroom.png) ---

const playroomToyA: SvgAssetDef = {
  id: 'playroom-toy-a',
  name: 'Rocking horse',
  ariaLabel: 'Hand-painted crimson wooden rocking horse with floral folk motifs, cream saddle, and carved dark mane',
  viewBox: '0 0 520 440',
  anchor: { x: 260, y: 408 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-red-body" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#DF5448"/>
      <stop offset="48%" stop-color="#BD322B"/>
      <stop offset="100%" stop-color="#841D1B"/>
    </linearGradient>
    <linearGradient id="{{id}}-red-far" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="#A82C26"/>
      <stop offset="100%" stop-color="#6B1715"/>
    </linearGradient>
    <linearGradient id="{{id}}-rocker" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D44339"/>
      <stop offset="55%" stop-color="#AE2A24"/>
      <stop offset="100%" stop-color="#761916"/>
    </linearGradient>
    <linearGradient id="{{id}}-mane" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7B523B"/>
      <stop offset="55%" stop-color="#513122"/>
      <stop offset="100%" stop-color="#321B12"/>
    </linearGradient>
    <linearGradient id="{{id}}-saddle" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF2CC"/>
      <stop offset="65%" stop-color="#E5BE74"/>
      <stop offset="100%" stop-color="#C19044"/>
    </linearGradient>
    <linearGradient id="{{id}}-hoof" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F6E0AF"/>
      <stop offset="100%" stop-color="#C99B58"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-rocking-horse">
    ${castShadowEllipse(260, 412, 212, 18, 0.25)}

    <!-- Far-side wooden rocker rail -->
    <path d="M 46 318 C 118 396 392 396 472 318 L 484 334 C 398 418 112 418 34 334 Z"
          fill="#8E221E" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Wooden crossbars connecting rockers -->
    <rect x="86" y="348" width="24" height="10" rx="3" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="404" y="348" width="24" height="10" rx="3" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="1.6"/>

    <!-- Far legs (slightly recessed & deeper crimson) -->
    <g id="{{id}}-far-legs">
      <path d="M 192 246 L 138 358 L 166 364 L 222 256 Z" fill="url(#{{id}}-red-far)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 138 354 L 168 360 L 160 378 L 130 370 Z" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <path d="M 326 244 L 380 356 L 352 364 L 298 256 Z" fill="url(#{{id}}-red-far)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 352 360 L 382 354 L 390 372 L 360 378 Z" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Carved flowing dark wooden tail -->
    <g id="{{id}}-tail">
      <path d="M 156 176 C 112 168 82 198 74 238 C 68 268 48 282 36 286 C 62 308 106 304 124 272 C 136 250 144 226 164 214 Z"
            fill="url(#{{id}}-mane)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 142 190 C 110 198 94 228 84 260 C 76 280 62 288 52 290" fill="none" stroke="#8F634A" stroke-width="1.8" opacity="0.65" stroke-linecap="round"/>
      <path d="M 148 202 C 122 214 110 242 98 272" fill="none" stroke="#28140D" stroke-width="1.6" opacity="0.6" stroke-linecap="round"/>
    </g>

    <!-- Carved dark scalloped mane along neck crest -->
    <g id="{{id}}-mane-group">
      <path d="M 350 42 C 316 40 286 58 274 84 C 258 92 252 114 256 134 C 244 148 248 168 264 176 L 316 146 L 360 66 Z"
            fill="url(#{{id}}-mane)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 332 58 C 306 62 288 78 282 98 M 316 84 C 292 92 276 112 274 134 M 302 112 C 282 124 272 142 272 158"
            fill="none" stroke="#8F634A" stroke-width="1.8" opacity="0.65" stroke-linecap="round"/>
    </g>

    <!-- Main sculpted wooden horse torso, neck, and head -->
    <g id="{{id}}-body">
      <path d="M 152 178 C 178 158 220 166 256 176 C 282 178 294 144 304 112 C 312 86 330 56 356 48 C 368 44 378 52 384 62 L 408 110 C 414 124 416 142 406 154 C 396 164 380 164 368 154 L 352 140 C 344 166 346 196 354 222 C 360 242 356 266 336 274 C 294 286 218 286 178 272 C 148 260 132 222 152 178 Z"
            fill="url(#{{id}}-red-body)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>

      <!-- Warm upper-right sculpted sheen along neck & chest -->
      <path d="M 358 68 C 344 96 336 142 342 198 C 346 226 336 246 318 256"
            fill="none" stroke="#F79B8A" stroke-width="4" opacity="0.35" stroke-linecap="round"/>

      <!-- Cream muzzle blaze & expressive face -->
      <path d="M 380 124 C 396 118 410 124 412 138 C 414 150 404 160 390 160 C 378 160 370 150 372 138 Z"
            fill="#F6DFB1" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="401" cy="138" rx="3.2" ry="4.5" fill="${PALETTE.ink}" transform="rotate(-15 401 138)"/>
      <path d="M 382 152 Q 394 158 404 152" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linecap="round"/>

      <!-- Pointed wooden ears -->
      <path d="M 354 52 L 364 26 L 378 48 Z" fill="url(#{{id}}-red-body)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 366 56 L 382 32 L 390 58 Z" fill="url(#{{id}}-red-body)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 372 52 L 381 38 L 386 54 Z" fill="#F2BE9B"/>

      <!-- Gentle storybook eye -->
      <circle cx="378" cy="88" r="6.2" fill="#FFF9EA" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <circle cx="380" cy="88" r="3.8" fill="${PALETTE.inkDark}"/>
      <circle cx="381.5" cy="86.5" r="1.4" fill="#FFFFFF"/>

      <!-- Leather bridle with brass ring & reins -->
      <path d="M 352 60 L 382 126 M 340 82 L 398 118 M 368 128 C 350 154 316 172 280 176"
            fill="none" stroke="#F5D793" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 352 60 L 382 126 M 340 82 L 398 118 M 368 128 C 350 154 316 172 280 176"
            fill="none" stroke="${PALETTE.ink}" stroke-width="1.1" stroke-linecap="round"/>
      <circle cx="376" cy="129" r="6.5" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.6"/>
      <circle cx="376" cy="129" r="6.5" fill="none" stroke="${PALETTE.ink}" stroke-width="1"/>
    </g>

    <!-- Near legs (foreground) -->
    <g id="{{id}}-near-legs">
      <path d="M 186 244 L 116 364 L 146 376 L 220 264 Z" fill="url(#{{id}}-red-body)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 116 360 L 148 372 L 138 392 L 106 380 Z" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 318 242 L 398 362 L 368 376 L 288 264 Z" fill="url(#{{id}}-red-body)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 366 372 L 398 360 L 408 380 L 376 392 Z" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>

    <!-- Cream scalloped saddle with brass tacks -->
    <g id="{{id}}-saddle-group">
      <path d="M 206 168 C 224 186 266 186 286 166 C 294 176 290 198 274 206 C 258 214 226 212 212 204 C 198 196 196 178 206 168 Z"
            fill="url(#{{id}}-saddle)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 212 178 C 232 192 260 192 280 176" fill="none" stroke="#B6362E" stroke-width="2.2" stroke-dasharray="4 3"/>
      <circle cx="222" cy="196" r="2.6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1"/>
      <circle cx="246" cy="200" r="2.6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1"/>
      <circle cx="270" cy="196" r="2.6" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1"/>
    </g>

    <!-- Folk-art floral rosemaling & gold star on flank -->
    <g id="{{id}}-ornament">
      <!-- Left cream daisy -->
      <g transform="translate(198,228)">
        <ellipse cx="0" cy="-11" rx="4.5" ry="9" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="10" cy="-3" rx="4.5" ry="9" transform="rotate(72 10 -3)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="6" cy="9" rx="4.5" ry="9" transform="rotate(144 6 9)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="-6" cy="9" rx="4.5" ry="9" transform="rotate(216 -6 9)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="-10" cy="-3" rx="4.5" ry="9" transform="rotate(288 -10 -3)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <circle cx="0" cy="0" r="5" fill="#E89B34" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="-18" cy="14" rx="10" ry="4.5" transform="rotate(-35 -18 14)" fill="#89AC53" stroke="${PALETTE.ink}" stroke-width="1"/>
        <ellipse cx="16" cy="15" rx="9" ry="4" transform="rotate(25 16 15)" fill="#89AC53" stroke="${PALETTE.ink}" stroke-width="1"/>
      </g>
      <!-- Right cream daisy -->
      <g transform="translate(296,230)">
        <ellipse cx="0" cy="-10" rx="4" ry="8.5" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="9.5" cy="-3" rx="4" ry="8.5" transform="rotate(72 9.5 -3)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="5.8" cy="8.5" rx="4" ry="8.5" transform="rotate(144 5.8 8.5)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="-5.8" cy="8.5" rx="4" ry="8.5" transform="rotate(216 -5.8 8.5)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="-9.5" cy="-3" rx="4" ry="8.5" transform="rotate(288 -9.5 -3)" fill="#FCE6A4" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <circle cx="0" cy="0" r="4.8" fill="#E89B34" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        <ellipse cx="17" cy="-10" rx="9" ry="4" transform="rotate(-25 17 -10)" fill="#89AC53" stroke="${PALETTE.ink}" stroke-width="1"/>
        <ellipse cx="-16" cy="13" rx="9" ry="4" transform="rotate(-25 -16 13)" fill="#89AC53" stroke="${PALETTE.ink}" stroke-width="1"/>
      </g>
      <!-- Central folk star -->
      <polygon points="248,220 251.5,229 261,229 253.5,234.5 256.5,244 248,238.5 239.5,244 242.5,234.5 235,229 244.5,229"
               fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.2" stroke-linejoin="round"/>
      <!-- Little gold dots along rocker -->
      <circle cx="248" cy="255" r="2.2" fill="#FCE6A4"/>
      <circle cx="228" cy="248" r="2.2" fill="#FCE6A4"/>
      <circle cx="268" cy="248" r="2.2" fill="#FCE6A4"/>
    </g>

    <!-- Front crimson wooden curved rocker rail -->
    <g id="{{id}}-rocker-front">
      <path d="M 28 332 C 106 420 412 420 492 332 L 478 314 C 402 396 116 396 42 314 Z"
            fill="url(#{{id}}-rocker)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Painted cream decorative stripe along rocker -->
      <path d="M 42 325 C 118 406 402 406 478 325"
            fill="none" stroke="#F6DFB0" stroke-width="3.2" stroke-linecap="round" opacity="0.88"/>
      <circle cx="128" cy="378" r="4" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="388" cy="378" r="4" fill="url(#{{id}}-hoof)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>
  </g>`,
};

const playroomToyB: SvgAssetDef = {
  id: 'playroom-toy-b',
  name: 'Puppet stage',
  ariaLabel: 'Carved honey-oak and starry royal-blue puppet theatre with gathered crimson velvet curtains and gold tassels',
  viewBox: '0 0 520 440',
  anchor: { x: 260, y: 408 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-blue-panel" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#587DB2"/>
      <stop offset="55%" stop-color="#3F6092"/>
      <stop offset="100%" stop-color="#2A446E"/>
    </linearGradient>
    <linearGradient id="{{id}}-curtain" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#D74A43"/>
      <stop offset="45%" stop-color="#B02C28"/>
      <stop offset="100%" stop-color="#761918"/>
    </linearGradient>
    <linearGradient id="{{id}}-backdrop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3E2A4D"/>
      <stop offset="50%" stop-color="#563F68"/>
      <stop offset="100%" stop-color="#362445"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-puppet-stage">
    ${castShadowEllipse(260, 412, 186, 17, 0.25)}

    <!-- Deep purple velvet recessed stage interior -->
    <rect x="116" y="102" width="288" height="196" fill="url(#{{id}}-backdrop)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Subtle velvet folds on stage backdrop -->
    <g stroke="#291A36" stroke-width="3" opacity="0.38">
      <line x1="156" y1="106" x2="156" y2="294"/>
      <line x1="196" y1="106" x2="196" y2="294"/>
      <line x1="236" y1="106" x2="236" y2="294"/>
      <line x1="276" y1="106" x2="276" y2="294"/>
      <line x1="316" y1="106" x2="316" y2="294"/>
      <line x1="356" y1="106" x2="356" y2="294"/>
    </g>
    <!-- Soft overhead theatre light glow -->
    <ellipse cx="260" cy="155" rx="98" ry="62" fill="#FFF3C8" opacity="0.1"/>

    <!-- Gathered crimson velvet stage curtains (left & right) -->
    <g id="{{id}}-curtains">
      <!-- Top valance swag -->
      <path d="M 116 104 Q 186 144 260 112 Q 334 144 404 104 L 404 128 Q 334 160 260 128 Q 186 160 116 128 Z"
            fill="url(#{{id}}-curtain)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Left drape gathered to tieback -->
      <path d="M 116 106 C 148 122 184 128 214 114 C 194 166 176 206 146 232 C 166 268 178 300 174 334 C 154 342 130 338 116 328 Z"
            fill="url(#{{id}}-curtain)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 134 122 C 148 164 142 204 130 234 M 162 126 C 166 168 156 206 140 232 M 136 244 C 146 274 152 304 148 332"
            fill="none" stroke="#6E1716" stroke-width="1.8" opacity="0.65"/>
      <!-- Right drape gathered to tieback -->
      <path d="M 404 106 C 372 122 336 128 306 114 C 326 166 344 206 374 232 C 354 268 342 300 346 334 C 366 342 390 338 404 328 Z"
            fill="url(#{{id}}-curtain)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 386 122 C 372 164 378 204 390 234 M 358 126 C 354 168 364 206 380 232 M 384 244 C 374 274 368 304 372 332"
            fill="none" stroke="#6E1716" stroke-width="1.8" opacity="0.65"/>
      <!-- Golden braided tiebacks and hanging tassels -->
      <path d="M 114 226 C 128 234 144 234 154 226" fill="none" stroke="${PALETTE.brassLight}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 114 226 C 128 234 144 234 154 226" fill="none" stroke="${PALETTE.ink}" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M 138 232 L 128 266 L 148 266 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="138" cy="233" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.3"/>

      <path d="M 406 226 C 392 234 376 234 366 226" fill="none" stroke="${PALETTE.brassLight}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 406 226 C 392 234 376 234 366 226" fill="none" stroke="${PALETTE.ink}" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M 382 232 L 372 266 L 392 266 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="382" cy="233" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    </g>

    <!-- Wooden stage sill ledge -->
    <rect x="108" y="286" width="304" height="18" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <line x1="116" y1="292" x2="404" y2="292" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>

    <!-- Lower royal-blue painted proscenium panel with gold star & botanical scrolls -->
    <g id="{{id}}-lower-panel">
      <rect x="114" y="304" width="292" height="94" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="124" y="314" width="272" height="74" rx="4" fill="url(#{{id}}-blue-panel)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="130" y="320" width="260" height="62" rx="3" fill="none" stroke="${PALETTE.brassLight}" stroke-width="1.4" opacity="0.72"/>
      <!-- Centre golden star -->
      ${brassStarMarkup(260, 351, 17, '{{id}}', false)}
      <!-- Symmetrical golden folk leaf flourishes left & right -->
      <path d="M 228 352 C 206 346 196 328 178 334 C 164 338 158 352 172 362 C 186 372 206 364 224 358"
            fill="none" stroke="${PALETTE.brassLight}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 190 344 C 182 328 164 324 152 332 M 196 362 C 182 374 162 374 148 366"
            fill="none" stroke="${PALETTE.brassMid}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 292 352 C 314 346 324 328 342 334 C 356 338 362 352 348 362 C 334 372 314 364 296 358"
            fill="none" stroke="${PALETTE.brassLight}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 330 344 C 338 328 356 324 368 332 M 324 362 C 338 374 358 374 372 366"
            fill="none" stroke="${PALETTE.brassMid}" stroke-width="2.6" stroke-linecap="round"/>
    </g>

    <!-- Scalloped starry royal-blue crown marquee -->
    <g id="{{id}}-marquee">
      <path d="M 104 106 L 104 82 C 148 64 188 54 222 36 C 242 22 278 22 298 36 C 332 54 372 64 416 82 L 416 106 C 358 88 162 88 104 106 Z"
            fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 114 96 L 114 86 C 154 70 192 60 226 42 C 244 30 276 30 294 42 C 328 60 366 70 406 86 L 406 96 C 354 80 166 80 114 96 Z"
            fill="url(#{{id}}-blue-panel)" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Five golden marquee stars -->
      ${brassStarMarkup(260, 56, 15, '{{id}}', false)}
      ${brassStarMarkup(210, 68, 8, '{{id}}', false)}
      ${brassStarMarkup(310, 68, 8, '{{id}}', false)}
      ${brassStarMarkup(164, 78, 6.5, '{{id}}', false)}
      ${brassStarMarkup(356, 78, 6.5, '{{id}}', false)}
    </g>

    <!-- Left and right turned oak columns with brass ball finials -->
    <g id="{{id}}-columns">
      <rect x="94" y="84" width="24" height="318" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="402" y="84" width="24" height="318" rx="4" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <circle cx="106" cy="70" r="14" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="414" cy="70" r="14" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="88" y="394" width="344" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    </g>
  </g>`,
};

const playroomFloorToyA: SvgAssetDef = {
  id: 'playroom-floor-toy-a',
  name: 'Wooden train',
  ariaLabel: 'Painted wooden toy steam engine in blue, red, and yellow pulling green and yellow wagons',
  viewBox: '0 0 420 200',
  anchor: { x: 210, y: 178 },
  subAnchorKey: 'right',
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-boiler" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6F95C6"/>
      <stop offset="55%" stop-color="#4A6FA0"/>
      <stop offset="100%" stop-color="#304A70"/>
    </linearGradient>
    <linearGradient id="{{id}}-cab" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#DF5448"/>
      <stop offset="60%" stop-color="#BA332B"/>
      <stop offset="100%" stop-color="#871F1A"/>
    </linearGradient>
    <linearGradient id="{{id}}-wagon-green" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8CB260"/>
      <stop offset="100%" stop-color="#587A39"/>
    </linearGradient>
    <linearGradient id="{{id}}-wagon-yellow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F7CF63"/>
      <stop offset="100%" stop-color="#CE942E"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wooden-train">
    ${castShadowEllipse(214, 180, 192, 13, 0.25)}

    <!-- Rear yellow wooden wagon -->
    <g id="{{id}}-wagon-2">
      <rect x="316" y="96" width="84" height="58" rx="4" fill="url(#{{id}}-wagon-yellow)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <polygon points="316,96 332,82 406,82 400,96" fill="#FCE292" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="322" y1="142" x2="394" y2="142" stroke="#9C681B" stroke-width="2"/>
      <!-- Wheels -->
      <circle cx="338" cy="160" r="16" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="338" cy="160" r="7" fill="${PALETTE.oakHighlight}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="382" cy="160" r="16" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="382" cy="160" r="7" fill="${PALETTE.oakHighlight}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>

    <!-- Coupling peg 2 -->
    <rect x="298" y="138" width="22" height="9" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Middle green wooden wagon -->
    <g id="{{id}}-wagon-1">
      <rect x="214" y="98" width="88" height="58" rx="4" fill="url(#{{id}}-wagon-green)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <polygon points="214,98 232,84 308,84 302,98" fill="#A9CA7C" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="220" y1="144" x2="296" y2="144" stroke="#3D5926" stroke-width="2"/>
      <!-- Wheels -->
      <circle cx="238" cy="162" r="17" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="238" cy="162" r="7.5" fill="${PALETTE.oakHighlight}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <circle cx="282" cy="162" r="17" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="282" cy="162" r="7.5" fill="${PALETTE.oakHighlight}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>

    <!-- Coupling peg 1 -->
    <rect x="196" y="140" width="22" height="9" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Front steam locomotive engine -->
    <g id="{{id}}-engine">
      <!-- Red cowcatcher & base chassis -->
      <path d="M 14 166 L 34 142 L 204 142 L 204 166 Z" fill="url(#{{id}}-cab)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Brass smokestack -->
      <path d="M 52 94 L 46 56 L 74 56 L 68 94 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="60" cy="56" rx="15" ry="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Blue cylindrical boiler -->
      <rect x="40" y="90" width="84" height="54" rx="14" fill="url(#{{id}}-boiler)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Front brass boiler face -->
      <ellipse cx="42" cy="117" rx="16" ry="26" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="40" cy="117" rx="9" ry="16" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="38" cy="116" r="4" fill="${PALETTE.brassBright}"/>
      <!-- Red painted cab -->
      <rect x="116" y="48" width="84" height="96" rx="4" fill="url(#{{id}}-cab)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Cab overhanging roof -->
      <path d="M 108 48 C 118 36 196 36 208 48 L 202 58 L 114 58 Z" fill="#E65F52" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Cab window cutout -->
      <rect x="132" y="68" width="44" height="36" rx="4" fill="#6F4C34" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="136" y="72" width="36" height="28" rx="2" fill="#E9C789" opacity="0.35"/>
      <!-- Three turned wooden engine wheels -->
      <circle cx="64" cy="162" r="18" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <circle cx="64" cy="162" r="8" fill="${PALETTE.oakHighlight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="114" cy="162" r="18" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <circle cx="114" cy="162" r="8" fill="${PALETTE.oakHighlight}" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <circle cx="168" cy="158" r="22" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <circle cx="168" cy="158" r="10" fill="${PALETTE.oakHighlight}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <circle cx="168" cy="158" r="3.2" fill="${PALETTE.ink}"/>
    </g>
  </g>`,
};

const playroomFloorToyB: SvgAssetDef = {
  id: 'playroom-floor-toy-b',
  name: 'Striped drum',
  ariaLabel: 'Vintage red and cream zig-zag striped parade toy drum with wooden hoops and two drumsticks',
  viewBox: '0 0 260 240',
  anchor: { x: 130, y: 214 },
  subAnchorKey: 'left',
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-drum-cream" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D7BE98"/>
      <stop offset="32%" stop-color="#FBF1DC"/>
      <stop offset="72%" stop-color="#F3E0BD"/>
      <stop offset="100%" stop-color="#C8A97C"/>
    </linearGradient>
    <linearGradient id="{{id}}-drum-red" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8E2220"/>
      <stop offset="42%" stop-color="#D4433B"/>
      <stop offset="76%" stop-color="#B92F29"/>
      <stop offset="100%" stop-color="#781A18"/>
    </linearGradient>
    <clipPath id="{{id}}-shell-clip">
      <path d="M 38 76 L 38 184 C 38 206 80 220 130 220 C 180 220 222 206 222 184 L 222 76 C 222 98 180 112 130 112 C 80 112 38 98 38 76 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-striped-drum">
    ${castShadowEllipse(130, 214, 96, 15, 0.26)}

    <!-- Cylindrical shell with crimson & cream zig-zag triangles -->
    <g clip-path="url(#{{id}}-shell-clip)">
      <rect x="36" y="72" width="188" height="150" fill="url(#{{id}}-drum-cream)"/>
      <polygon points="36,192 52,92 78,208" fill="url(#{{id}}-drum-red)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <polygon points="78,208 112,102 146,216" fill="url(#{{id}}-drum-red)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <polygon points="146,216 180,102 208,206" fill="url(#{{id}}-drum-red)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <polygon points="208,206 224,90 232,192" fill="url(#{{id}}-drum-red)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>
    <!-- Shell outline -->
    <path d="M 38 76 L 38 184 C 38 206 80 220 130 220 C 180 220 222 206 222 184 L 222 76"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.4"/>

    <!-- Bottom oak rim hoop -->
    <path d="M 34 174 C 34 198 78 212 130 212 C 182 212 226 198 226 174 L 226 188 C 226 212 182 226 130 226 C 78 226 34 212 34 188 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Top stretched parchment drumhead -->
    <ellipse cx="130" cy="76" rx="95" ry="34" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="130" cy="74" rx="84" ry="27" fill="#FAF0DA" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="136" cy="70" rx="64" ry="18" fill="#FFFBF0" opacity="0.55"/>

    <!-- Top wooden hoop collar & brass tension studs -->
    <path d="M 35 76 C 35 100 78 114 130 114 C 182 114 225 100 225 76 L 225 90 C 225 114 182 128 130 128 C 78 128 35 114 35 90 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="56" cy="105" r="3.4" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="92" cy="116" r="3.4" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="130" cy="120" r="3.4" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="168" cy="116" r="3.4" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="204" cy="105" r="3.4" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="62" cy="206" r="3.2" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="130" cy="218" r="3.2" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="198" cy="206" r="3.2" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>

    <!-- Pair of wooden drumsticks resting across drumhead -->
    <g id="{{id}}-drumsticks">
      <line x1="106" y1="76" x2="206" y2="28" stroke="${PALETTE.ink}" stroke-width="9" stroke-linecap="round"/>
      <line x1="106" y1="76" x2="206" y2="28" stroke="#EBC075" stroke-width="5.2" stroke-linecap="round"/>
      <circle cx="104" cy="77" r="7.5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>

      <line x1="138" y1="84" x2="226" y2="42" stroke="${PALETTE.ink}" stroke-width="9" stroke-linecap="round"/>
      <line x1="138" y1="84" x2="226" y2="42" stroke="#F4CF87" stroke-width="5.2" stroke-linecap="round"/>
      <circle cx="136" cy="85" r="7.5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
  </g>`,
};

const playroomShelfA: SvgAssetDef = {
  id: 'playroom-shelf-a',
  name: 'Teddy bear',
  ariaLabel: 'Classic seated honey-brown plush teddy bear wearing a crimson satin ribbon bow',
  viewBox: '0 0 240 240',
  anchor: { x: 120, y: 218 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-fur" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#E5B67C"/>
      <stop offset="55%" stop-color="#C48A50"/>
      <stop offset="100%" stop-color="#8F5B2D"/>
    </radialGradient>
    <radialGradient id="{{id}}-pad" cx="45%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#FCE9C5"/>
      <stop offset="100%" stop-color="#D9B27A"/>
    </radialGradient>
    <linearGradient id="{{id}}-bow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E04E45"/>
      <stop offset="60%" stop-color="#B62D27"/>
      <stop offset="100%" stop-color="#821B19"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-teddy-bear">
    ${castShadowEllipse(120, 218, 74, 12, 0.24)}

    <!-- Rounded fuzzy ears -->
    <circle cx="72" cy="48" r="22" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <circle cx="72" cy="49" r="11" fill="#8C592C" opacity="0.65"/>
    <circle cx="168" cy="48" r="22" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <circle cx="168" cy="49" r="11" fill="#8C592C" opacity="0.65"/>

    <!-- Plump seated torso -->
    <ellipse cx="120" cy="166" rx="58" ry="52" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="120" cy="172" rx="34" ry="32" fill="#E8C28B" opacity="0.48"/>

    <!-- Soft teddy arms -->
    <ellipse cx="64" cy="154" rx="22" ry="38" transform="rotate(18 64 154)" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="176" cy="154" rx="22" ry="38" transform="rotate(-18 176 154)" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>

    <!-- Seated legs with cream paw pads -->
    <g id="{{id}}-paws">
      <ellipse cx="76" cy="198" rx="28" ry="26" transform="rotate(-14 76 198)" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <ellipse cx="75" cy="200" rx="17" ry="16" transform="rotate(-14 75 200)" fill="url(#{{id}}-pad)" stroke="${PALETTE.inkSoft}" stroke-width="1.3"/>
      <ellipse cx="164" cy="198" rx="28" ry="26" transform="rotate(14 164 198)" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <ellipse cx="165" cy="200" rx="17" ry="16" transform="rotate(14 165 200)" fill="url(#{{id}}-pad)" stroke="${PALETTE.inkSoft}" stroke-width="1.3"/>
    </g>

    <!-- Crimson satin neck ribbon bow -->
    <g id="{{id}}-ribbon">
      <path d="M 114 132 L 92 174 L 106 172 L 118 138 Z" fill="url(#{{id}}-bow)" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M 126 132 L 148 174 L 134 172 L 122 138 Z" fill="url(#{{id}}-bow)" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M 118 128 C 96 112 78 120 82 136 C 86 150 104 144 118 136 Z" fill="url(#{{id}}-bow)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 122 128 C 144 112 162 120 158 136 C 154 150 136 144 122 136 Z" fill="url(#{{id}}-bow)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="120" cy="132" r="8.5" fill="#D53C35" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Round teddy head -->
    <g id="{{id}}-head">
      <ellipse cx="120" cy="84" rx="54" ry="48" fill="url(#{{id}}-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Soft cream snout -->
      <ellipse cx="120" cy="99" rx="22" ry="17" fill="url(#{{id}}-pad)" stroke="${PALETTE.inkSoft}" stroke-width="1.4"/>
      <!-- Stitched nose & smile -->
      <path d="M 112 91 Q 120 88 128 91 Q 124 100 120 101 Q 116 100 112 91 Z" fill="${PALETTE.inkDark}"/>
      <path d="M 120 101 L 120 108 M 112 106 Q 120 112 128 106" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2" stroke-linecap="round"/>
      <!-- Glossy button eyes -->
      <circle cx="99" cy="78" r="6.2" fill="${PALETTE.inkDark}"/>
      <circle cx="97" cy="76" r="2.1" fill="#FFFDF5"/>
      <circle cx="141" cy="78" r="6.2" fill="${PALETTE.inkDark}"/>
      <circle cx="139" cy="76" r="2.1" fill="#FFFDF5"/>
      <!-- Subtle fur stitch seam on forehead -->
      <path d="M 120 40 L 120 56" stroke="${PALETTE.inkSoft}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.55"/>
    </g>
  </g>`,
};

const playroomShelfB: SvgAssetDef = {
  id: 'playroom-shelf-b',
  name: 'Fox puppet',
  ariaLabel: 'Handcrafted russet-orange felt fox hand puppet with white cheeks, dark ear tips, and waving paws',
  viewBox: '0 0 240 240',
  anchor: { x: 120, y: 218 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-fox-fur" cx="44%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#F69546"/>
      <stop offset="56%" stop-color="#DF6D26"/>
      <stop offset="100%" stop-color="#AE4813"/>
    </radialGradient>
    <linearGradient id="{{id}}-fox-tunic" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F1883C"/>
      <stop offset="65%" stop-color="#D76621"/>
      <stop offset="100%" stop-color="#A64310"/>
    </linearGradient>
    <linearGradient id="{{id}}-cream-fur" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="100%" stop-color="#EAD8BC"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-fox-puppet">
    ${castShadowEllipse(120, 222, 58, 10, 0.22)}

    <!-- Felt hand-puppet tunic & outstretched waving sleeves -->
    <g id="{{id}}-tunic">
      <path d="M 76 212 C 74 176 76 154 78 144 L 36 120 C 26 112 30 96 44 96 C 54 96 76 110 92 122 L 148 122 C 164 110 186 96 196 96 C 210 96 214 112 204 120 L 162 144 C 164 154 166 176 164 212 C 148 224 92 224 76 212 Z"
            fill="url(#{{id}}-fox-tunic)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Dark brown felt paw tips -->
      <path d="M 36 120 C 26 112 30 96 44 96 C 50 96 56 100 62 104 L 50 128 Z" fill="#52301E" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 204 120 C 214 112 210 96 196 96 C 190 96 184 100 178 104 L 190 128 Z" fill="#52301E" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Cream tummy patch -->
      <ellipse cx="120" cy="172" rx="24" ry="30" fill="url(#{{id}}-cream-fur)" opacity="0.38"/>
      <!-- Open curved puppet cuff cavity at bottom -->
      <ellipse cx="120" cy="212" rx="44" ry="11" fill="#7D3211" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="120" cy="213" rx="34" ry="6.5" fill="#4C1D09"/>
      <!-- Hand-stitched felt hem accents -->
      <path d="M 84 148 L 82 202 M 156 148 L 158 202" stroke="#FCE3C0" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.5"/>
    </g>

    <!-- Pointed fox ears with dark tips -->
    <g id="{{id}}-ears">
      <path d="M 74 68 L 62 22 C 62 18 70 18 76 22 L 106 50 Z" fill="url(#{{id}}-fox-fur)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 65 34 L 62 22 C 62 18 70 18 76 22 L 84 30 Z" fill="#46281A"/>
      <path d="M 78 62 L 73 36 L 96 52 Z" fill="url(#{{id}}-cream-fur)"/>

      <path d="M 166 68 L 178 22 C 178 18 170 18 164 22 L 134 50 Z" fill="url(#{{id}}-fox-fur)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 175 34 L 178 22 C 178 18 170 18 164 22 L 156 30 Z" fill="#46281A"/>
      <path d="M 162 62 L 167 36 L 144 52 Z" fill="url(#{{id}}-cream-fur)"/>
    </g>

    <!-- Fox head with fluffy white cheeks -->
    <g id="{{id}}-head">
      <path d="M 62 88 C 62 56 88 42 120 42 C 152 42 178 56 178 88 C 178 114 152 132 120 132 C 88 132 62 114 62 88 Z"
            fill="url(#{{id}}-fox-fur)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Fluffy scalloped cream cheek fur & snout -->
      <path d="M 62 92 C 74 88 92 92 108 102 C 114 96 126 96 132 102 C 148 92 166 88 178 92 C 174 114 150 132 120 132 C 90 132 66 114 62 92 Z"
            fill="url(#{{id}}-cream-fur)" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Friendly dark button eyes -->
      <circle cx="96" cy="80" r="6" fill="${PALETTE.inkDark}"/>
      <circle cx="94.5" cy="78" r="2" fill="#FFFFFF"/>
      <circle cx="144" cy="80" r="6" fill="${PALETTE.inkDark}"/>
      <circle cx="142.5" cy="78" r="2" fill="#FFFFFF"/>
      <!-- Pointed dark button nose & cheerful smile -->
      <ellipse cx="120" cy="102" rx="7.5" ry="5.5" fill="${PALETTE.inkDark}"/>
      <ellipse cx="118" cy="100.5" rx="2.2" ry="1.4" fill="#FFFFFF" opacity="0.55"/>
      <path d="M 120 107 L 120 114 M 109 112 Q 120 120 131 112" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2" stroke-linecap="round"/>
    </g>
  </g>`,
};

export const playroomArt: RoomArtDefinition = {
  roomId: 'playroom',
  name: 'Playroom',
  storey: 4,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['The Toybox', 'The Puppet Show'],
  shell: playroomShell,
  shellOverlay: playroomShellOverlay,
  supportingAssets: [
    playroomWallMustard,
    playroomWallButter,
    playroomFloorOak,
    playroomBuntingPrimary,
    playroomRugStriped,
    playroomRugChecker,
    playroomBlocksTower,
    playroomCornerClear,
  ],
  pairAssets: [
    playroomToyA,
    playroomToyB,
    playroomFloorToyA,
    playroomFloorToyB,
    playroomShelfA,
    playroomShelfB,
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
      hotspot: { x: 465, y: 205 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 64,
      y: 598,
      width: 872,
      height: 150,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 860, y: 710 },
    },
    {
      slotId: 'wall-art',
      label: 'Wall bunting',
      slotType: 'wall-art',
      x: 248,
      y: 92,
      width: 452,
      height: 128,
      zIndex: 30,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 472, y: 146 },
    },
    {
      slotId: 'rug',
      label: 'Playroom rug',
      slotType: 'rug',
      x: 82,
      y: 624,
      width: 836,
      height: 124,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 240, y: 706 },
    },
    {
      slotId: 'corner-accent',
      label: 'Play corner',
      slotType: 'accessory',
      x: 660,
      y: 382,
      width: 260,
      height: 280,
      zIndex: 45,
      editable: true,
      hotspot: { x: 808, y: 492 },
    },
    {
      slotId: 'toy',
      label: 'Centrepiece toy',
      slotType: 'feature',
      x: 138,
      y: 260,
      width: 520,
      height: 440,
      zIndex: 50,
      editable: true,
      hotspot: { x: 398, y: 448 },
    },
    {
      slotId: 'floor-toy',
      label: 'Floor toy',
      slotType: 'accessory',
      x: 528,
      y: 558,
      width: 372,
      height: 178,
      zIndex: 70,
      subAnchors: {
        right: { x: 528, y: 558, width: 372, height: 178, zIndex: 70 },
        left: { x: 104, y: 516, width: 214, height: 198, zIndex: 70 },
      },
      editable: true,
      hotspot: { x: 705, y: 658 },
    },
    {
      slotId: 'shelf',
      label: 'Shelf toy',
      slotType: 'tabletop',
      x: 682,
      y: 204,
      width: 130,
      height: 130,
      zIndex: 65,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'accessory'],
      hotspot: { x: 746, y: 264 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'playroom-toy-a',
      slotId: 'toy',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 1,
    },
    {
      assetId: 'playroom-toy-b',
      slotId: 'toy',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['Candy Kingdom', 'Enchanted Castle'],
      stripOrder: 2,
    },
    {
      assetId: 'playroom-floor-toy-a',
      slotId: 'floor-toy',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Dinosaur Adventure'],
      stripOrder: 3,
    },
    {
      assetId: 'playroom-floor-toy-b',
      slotId: 'floor-toy',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['Candy Kingdom', 'Rainbow Dreams'],
      stripOrder: 4,
    },
    {
      assetId: 'playroom-shelf-a',
      slotId: 'shelf',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Woodland Friends', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'playroom-shelf-b',
      slotId: 'shelf',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['Woodland Friends', 'Fairy Garden'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'playroom-wall-mustard',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-wall-butter',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: false,
      freeStarterAlt: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-bunting-primary',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-rug-striped',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-rug-checker',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Candy Kingdom', 'Strawberry Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-blocks-tower',
      slotId: 'corner-accent',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Candy Kingdom', 'Dinosaur Adventure'],
    },
    {
      assetId: 'playroom-corner-clear',
      slotId: 'corner-accent',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      freeStarterAlt: true,
      collections: ['English Country Cottage'],
    },
  ],
  lookA: {
    wallpaper: 'playroom-wall-mustard',
    floor: 'playroom-floor-oak',
    'wall-art': 'playroom-bunting-primary',
    rug: 'playroom-rug-striped',
    'corner-accent': 'playroom-blocks-tower',
    toy: 'playroom-toy-a',
    'floor-toy': 'playroom-floor-toy-a',
    shelf: 'playroom-shelf-a',
  },
  lookB: {
    wallpaper: 'playroom-wall-butter',
    floor: 'playroom-floor-oak',
    'wall-art': 'playroom-bunting-primary',
    rug: 'playroom-rug-checker',
    'corner-accent': 'playroom-corner-clear',
    toy: 'playroom-toy-b',
    'floor-toy': 'playroom-floor-toy-b',
    shelf: 'playroom-shelf-b',
  },
  starterLayout: {
    wallpaper: 'playroom-wall-mustard',
    floor: 'playroom-floor-oak',
    'wall-art': 'playroom-bunting-primary',
    rug: 'playroom-rug-striped',
    'corner-accent': 'playroom-blocks-tower',
    toy: 'playroom-toy-a',
    'floor-toy': 'playroom-floor-toy-a',
    shelf: 'playroom-shelf-a',
  },
};
