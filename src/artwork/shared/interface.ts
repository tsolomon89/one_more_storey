import type { SvgAssetDef } from '../types';
import { PALETTE, brassStarMarkup, oakFrameDefs, sparkleMarkup } from '../tokens';

export const interfaceAssets: SvgAssetDef[] = [
  // 1. interface-app-mark (also basis for PWA icons & favicons)
  {
    id: 'interface-app-mark',
    name: 'One More Storey app emblem',
    ariaLabel: 'Warm storybook dollhouse emblem with golden sunlit windows and a brass star above the eaves',
    viewBox: '0 0 128 128',
    group: 'interface',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-bg" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#5D64A6"/>
      <stop offset="100%" stop-color="#292D5C"/>
    </radialGradient>
    <linearGradient id="{{id}}-house" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F7DAA1"/>
      <stop offset="100%" stop-color="#CC8E44"/>
    </linearGradient>
    <radialGradient id="{{id}}-glow" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#FFFBD6"/>
      <stop offset="100%" stop-color="#F6C84C"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-badge">
    <rect x="6" y="6" width="116" height="116" rx="28" fill="url(#{{id}}-bg)" stroke="${PALETTE.oakMid}" stroke-width="5"/>
    <rect x="10" y="10" width="108" height="108" rx="24" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    ${sparkleMarkup(26, 28, 6, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(102, 30, 5.5, '#FFF7C2', '#DFAC38')}
  </g>
  <g id="{{id}}-house-silhouette">
    <!-- Chimney -->
    <rect x="82" y="34" width="12" height="24" rx="2" fill="#C4684B" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <!-- House facade -->
    <path d="M 28 60 L 64 32 L 100 60 L 100 104 L 28 104 Z" fill="url(#{{id}}-house)" stroke="${PALETTE.inkDark}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Slate roof overhang -->
    <path d="M 18 64 L 64 26 L 110 64 L 102 70 L 64 38 L 26 70 Z" fill="#525C82" stroke="${PALETTE.inkDark}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Warm glowing upper storybook arched window -->
    <path d="M 52 68 L 52 58 C 52 50 76 50 76 58 L 76 68 Z" fill="url(#{{id}}-glow)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <line x1="64" y1="52" x2="64" y2="68" stroke="${PALETTE.oakDeep}" stroke-width="1.8"/>
    <!-- Lower cosy windows & arched green door -->
    <rect x="35" y="76" width="16" height="16" rx="2" fill="url(#{{id}}-glow)" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
    <rect x="77" y="76" width="16" height="16" rx="2" fill="url(#{{id}}-glow)" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
    <path d="M 56 104 L 56 82 C 56 75 72 75 72 82 L 72 104 Z" fill="${PALETTE.forestBtn}" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <circle cx="68" cy="92" r="2" fill="${PALETTE.brassLight}"/>
    <!-- Crown brass star -->
    ${brassStarMarkup(64, 22, 10, '{{id}}', false)}
  </g>`,
  },

  // 2. interface-title-ribbon
  {
    id: 'interface-title-ribbon',
    name: 'Storybook parchment title ribbon',
    ariaLabel: 'Curved parchment banner ribbon trimmed in honey gold with botanical leaf sprigs',
    viewBox: '0 0 640 130',
    group: 'interface',
    body: `
  <defs>
    <linearGradient id="{{id}}-parchment" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFBF0"/>
      <stop offset="55%" stop-color="#F7E8C9"/>
      <stop offset="100%" stop-color="#E7CE9F"/>
    </linearGradient>
    <linearGradient id="{{id}}-tail" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#DFC28C"/>
      <stop offset="100%" stop-color="#F5E5C4"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-tails">
    <!-- Left and right folded swallowtail ribbon ends -->
    <path d="M 22 46 L 112 36 L 118 92 L 32 106 L 56 76 Z" fill="url(#{{id}}-tail)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M 618 46 L 528 36 L 522 92 L 608 106 L 584 76 Z" fill="url(#{{id}}-tail)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Fold shadow triangles -->
    <path d="M 104 86 L 130 98 L 116 74 Z" fill="${PALETTE.oakDeep}" opacity="0.72"/>
    <path d="M 536 86 L 510 98 L 524 74 Z" fill="${PALETTE.oakDeep}" opacity="0.72"/>
  </g>
  <g id="{{id}}-banner">
    <!-- Main arched parchment ribbon body -->
    <path d="M 96 34 Q 320 4 544 34 L 534 98 Q 320 68 106 98 Z"
          fill="url(#{{id}}-parchment)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Fine inner gold border -->
    <path d="M 110 42 Q 320 14 530 42 L 522 88 Q 320 60 118 88 Z"
          fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.8" opacity="0.8"/>
    <!-- Hanging gold bookmark tag at bottom centre -->
    <path d="M 308 82 L 332 82 L 332 122 L 320 112 L 308 122 Z" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
  </g>
  <g id="{{id}}-leaves" fill="${PALETTE.sageMid}" stroke="${PALETTE.ink}" stroke-width="1.4">
    <!-- Left botanical sprig placed cleanly on the outer swallowtail, clear of central title text -->
    <path d="M 48 80 Q 70 64 96 58" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2"/>
    <ellipse cx="64" cy="66" rx="9" ry="4.5" transform="rotate(-35 64 66)"/>
    <ellipse cx="82" cy="58" rx="8.5" ry="4.2" transform="rotate(-18 82 58)"/>
    <ellipse cx="74" cy="76" rx="8.5" ry="4.2" transform="rotate(14 74 76)"/>
    <!-- Right botanical sprig placed cleanly on the outer swallowtail, clear of central title text -->
    <path d="M 592 80 Q 570 64 544 58" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2"/>
    <ellipse cx="576" cy="66" rx="9" ry="4.5" transform="rotate(35 576 66)"/>
    <ellipse cx="558" cy="58" rx="8.5" ry="4.2" transform="rotate(18 558 58)"/>
    <ellipse cx="566" cy="76" rx="8.5" ry="4.2" transform="rotate(-14 566 76)"/>
  </g>`,
  },

  // 3. interface-brass-star
  {
    id: 'interface-brass-star',
    name: 'Carved brass star medallion',
    ariaLabel: 'Gleaming golden five-point brass star mounted in a carved honey-oak medallion',
    viewBox: '0 0 100 100',
    group: 'interface',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-star">
    ${brassStarMarkup(50, 50, 29, '{{id}}', true)}
  </g>`,
  },

  // 4. interface-key-room
  {
    id: 'interface-key-room',
    name: 'Room unlock brass key',
    ariaLabel: 'Ornate golden brass key with a clover bow representing an earned room choice',
    viewBox: '0 0 140 80',
    group: 'interface',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PALETTE.brassBright}"/>
      <stop offset="38%" stop-color="${PALETTE.brassLight}"/>
      <stop offset="78%" stop-color="${PALETTE.brassMid}"/>
      <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-glints">
    ${sparkleMarkup(16, 18, 6, '#FFF7C2', '#C99028')}
    ${sparkleMarkup(122, 16, 5.5, '#FFF7C2', '#C99028')}
  </g>
  <g id="{{id}}-key">
    <!-- Ornate clover-leaf key bow -->
    <path d="M 38 14 C 48 14 55 21 55 30 C 61 31 64 35 64 40 C 64 45 61 49 55 50 C 55 59 48 66 38 66 C 29 66 23 60 22 52 C 14 51 9 46 9 40 C 9 34 14 29 22 28 C 23 20 29 14 38 14 Z"
          fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <circle cx="38" cy="40" r="10" fill="${PALETTE.creamLight}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Key collar, shaft, and decorative bit -->
    <rect x="60" y="31" width="8" height="18" rx="3" fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 68 35 L 126 35 C 130 35 132 37 132 40 C 132 43 130 45 126 45 L 120 45 L 120 62 L 111 62 L 111 53 L 104 53 L 104 62 L 95 62 L 95 45 L 68 45 Z"
          fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="72" y1="39" x2="124" y2="39" stroke="${PALETTE.brassBright}" stroke-width="2" opacity="0.8"/>
  </g>`,
  },

  // 5. interface-key-visit
  {
    id: 'interface-key-visit',
    name: 'House visit key with sage ribbon',
    ariaLabel: 'Ornate hanging brass house visit key tied with a soft sage-green silk ribbon bow',
    viewBox: '0 0 160 220',
    group: 'interface',
    body: `
  <defs>
    <linearGradient id="{{id}}-gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${PALETTE.brassDeep}"/>
      <stop offset="35%" stop-color="${PALETTE.brassBright}"/>
      <stop offset="70%" stop-color="${PALETTE.brassMid}"/>
      <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
    </linearGradient>
    <linearGradient id="{{id}}-ribbon" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#CBE0C1"/>
      <stop offset="55%" stop-color="#98B78E"/>
      <stop offset="100%" stop-color="#6B8E62"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-ribbon-bow">
    <!-- Flowing sage silk tails -->
    <path d="M 76 58 C 56 96 42 134 46 176 L 62 162 C 66 128 74 96 80 68 Z" fill="url(#{{id}}-ribbon)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 84 58 C 104 96 118 134 114 176 L 98 162 C 94 128 86 96 80 68 Z" fill="url(#{{id}}-ribbon)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Left and right bow loops -->
    <path d="M 76 52 C 42 20 18 42 26 66 C 34 86 64 74 76 58 Z" fill="url(#{{id}}-ribbon)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 84 52 C 118 20 142 42 134 66 C 126 86 96 74 84 58 Z" fill="url(#{{id}}-ribbon)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Bow knot -->
    <rect x="69" y="45" width="22" height="20" rx="8" fill="#B2CCA8" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>
  <g id="{{id}}-vertical-key">
    <!-- Hanging ornate brass key -->
    <path d="M 80 64 C 96 64 106 74 106 86 C 114 88 118 96 114 104 C 110 112 100 114 94 110 C 90 116 70 116 66 110 C 60 114 50 112 46 104 C 42 96 46 88 54 86 C 54 74 64 64 80 64 Z"
          fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <circle cx="80" cy="92" r="12" fill="${PALETTE.creamLight}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="68" y="114" width="24" height="10" rx="4" fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 73 124 L 87 124 L 87 174 L 106 174 L 106 186 L 96 186 L 96 194 L 106 194 L 106 206 L 87 206 C 85 212 75 212 73 206 Z"
          fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="78" y1="128" x2="78" y2="202" stroke="${PALETTE.brassBright}" stroke-width="2" opacity="0.75"/>
  </g>`,
  },

  // 6. interface-nav-house
  {
    id: 'interface-nav-house',
    name: 'House navigation icon',
    ariaLabel: 'Cosy storybook cottage icon for My House',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    <linearGradient id="{{id}}-roof" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D96752"/>
      <stop offset="100%" stop-color="#9B392C"/>
    </linearGradient>
    <linearGradient id="{{id}}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCECC9"/>
      <stop offset="100%" stop-color="#E2BC7D"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-cottage">
    <rect x="64" y="18" width="11" height="22" rx="2" fill="#B85640" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 18 46 L 48 20 L 78 46 L 78 82 L 18 82 Z" fill="url(#{{id}}-wall)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 10 48 L 48 14 L 86 48 L 80 54 L 48 26 L 16 54 Z" fill="url(#{{id}}-roof)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 41 82 L 41 60 C 41 54 55 54 55 60 L 55 82 Z" fill="${PALETTE.forestBtn}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="24" y="56" width="12" height="12" rx="2" fill="${PALETTE.brassBright}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="60" y="56" width="12" height="12" rx="2" fill="${PALETTE.brassBright}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="48" cy="40" r="6" fill="${PALETTE.brassBright}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Tiny foliage tuft -->
    <ellipse cx="14" cy="78" rx="9" ry="6" fill="${PALETTE.sageMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <ellipse cx="82" cy="78" rx="9" ry="6" fill="${PALETTE.sageMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
  },

  // 7. interface-nav-books
  {
    id: 'interface-nav-books',
    name: 'Books navigation icon',
    ariaLabel: 'Illustrated open storybook icon for My Books',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    <linearGradient id="{{id}}-cover" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C95944"/>
      <stop offset="100%" stop-color="#8C2F26"/>
    </linearGradient>
    <linearGradient id="{{id}}-pages" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="100%" stop-color="#EDD8B2"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-open-book">
    <path d="M 8 74 L 14 26 Q 32 22 48 30 Q 64 22 82 26 L 88 74 Q 64 68 48 78 Q 32 68 8 74 Z"
          fill="url(#{{id}}-cover)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 14 68 L 19 22 Q 34 16 48 26 L 48 70 Q 34 62 14 68 Z"
          fill="url(#{{id}}-pages)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 82 68 L 77 22 Q 62 16 48 26 L 48 70 Q 62 62 82 68 Z"
          fill="url(#{{id}}-pages)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="25" y1="36" x2="41" y2="38" stroke="${PALETTE.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="24" y1="46" x2="41" y2="48" stroke="${PALETTE.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="23" y1="56" x2="39" y2="58" stroke="${PALETTE.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>
    ${sparkleMarkup(65, 45, 7, PALETTE.brassLight, PALETTE.brassDeep)}
    <!-- Bookmark tip -->
    <path d="M 45 70 L 51 70 L 51 86 L 48 82 L 45 86 Z" fill="${PALETTE.brassMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
  </g>`,
  },

  // 8. interface-nav-visit
  {
    id: 'interface-nav-visit',
    name: 'Visit navigation icon',
    ariaLabel: 'Golden brass house key icon for House Visits',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    <linearGradient id="{{id}}-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PALETTE.brassBright}"/>
      <stop offset="50%" stop-color="${PALETTE.brassLight}"/>
      <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-key" transform="rotate(-42 48 48)">
    <path d="M 68 28 C 77 28 84 35 84 44 C 84 53 77 60 68 60 C 60 60 54 55 53 48 L 16 48 L 16 62 L 24 62 L 24 55 L 30 55 L 30 62 L 38 62 L 38 48 L 12 48 C 9 48 8 46 8 44 C 8 42 9 40 12 40 L 53 40 C 54 33 60 28 68 28 Z"
          fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="69" cy="44" r="7" fill="${PALETTE.creamLight}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>`,
  },

  // 9. interface-lock
  {
    id: 'interface-lock',
    name: 'Golden brass padlock icon',
    ariaLabel: 'Locked brass padlock icon',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    <linearGradient id="{{id}}-padlock" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PALETTE.brassBright}"/>
      <stop offset="40%" stop-color="${PALETTE.brassLight}"/>
      <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-padlock-body">
    <path d="M 32 46 L 32 32 C 32 18 64 18 64 32 L 64 46" fill="none" stroke="${PALETTE.brassMid}" stroke-width="9" stroke-linecap="round"/>
    <path d="M 32 46 L 32 32 C 32 18 64 18 64 32 L 64 46" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="20" y="42" width="56" height="42" rx="10" fill="url(#{{id}}-padlock)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <circle cx="48" cy="59" r="6" fill="${PALETTE.inkDark}"/>
    <path d="M 44 63 L 42 75 L 54 75 L 52 63 Z" fill="${PALETTE.inkDark}"/>
  </g>`,
  },

  // 10. interface-plus
  {
    id: 'interface-plus',
    name: 'Decorator slot plus medallion',
    ariaLabel: 'Add or change decoration here button',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    <radialGradient id="{{id}}-disc" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="70%" stop-color="#F7E4B6"/>
      <stop offset="100%" stop-color="#DFA94C"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-medallion">
    <circle cx="40" cy="40" r="34" fill="url(#{{id}}-disc)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <circle cx="40" cy="40" r="27" fill="none" stroke="${PALETTE.brassMid}" stroke-width="2"/>
    <path d="M 40 23 L 40 57 M 23 40 L 57 40" stroke="${PALETTE.inkDark}" stroke-width="6.5" stroke-linecap="round"/>
  </g>`,
  },

  // 11. interface-check
  {
    id: 'interface-check',
    name: 'Saved checkmark icon',
    ariaLabel: 'Saved checkmark badge',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    <radialGradient id="{{id}}-badge" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#6B9854"/>
      <stop offset="100%" stop-color="${PALETTE.forestBtn}"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-check">
    <circle cx="40" cy="40" r="33" fill="url(#{{id}}-badge)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <path d="M 24 41 L 35 53 L 57 28" fill="none" stroke="#FFFBF0" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`,
  },

  // 12. interface-heart
  {
    id: 'interface-heart',
    name: 'Favourite heart icon',
    ariaLabel: 'Berry-red favourite heart icon',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    <radialGradient id="{{id}}-berry" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#F6958C"/>
      <stop offset="48%" stop-color="${PALETTE.berryMid}"/>
      <stop offset="100%" stop-color="${PALETTE.berryDeep}"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-heart">
    <path d="M 40 68 C 20 53 10 40 10 27 C 10 16 19 10 29 10 C 35 10 38 14 40 18 C 42 14 45 10 51 10 C 61 10 70 16 70 27 C 70 40 60 53 40 68 Z"
          fill="url(#{{id}}-berry)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="26" cy="24" rx="6" ry="4" transform="rotate(-30 26 24)" fill="#FFD7D3" opacity="0.65"/>
  </g>`,
  },

  // 13. interface-back
  {
    id: 'interface-back',
    name: 'Back arrow icon',
    ariaLabel: 'Storybook curved back arrow',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <g id="{{id}}-arrow">
    <circle cx="40" cy="40" r="33" fill="${PALETTE.creamLight}" stroke="${PALETTE.oakMid}" stroke-width="3"/>
    <path d="M 46 22 L 26 40 L 46 58" fill="none" stroke="${PALETTE.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="28" y1="40" x2="57" y2="40" stroke="${PALETTE.ink}" stroke-width="6" stroke-linecap="round"/>
  </g>`,
  },

  // 14. interface-bookmark-progress
  {
    id: 'interface-bookmark-progress',
    name: 'Golden progress bookmark',
    ariaLabel: 'Golden stitched ribbon bookmark embossed with a star representing reading progress',
    viewBox: '0 0 80 110',
    group: 'interface',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PALETTE.brassBright}"/>
      <stop offset="48%" stop-color="${PALETTE.brassLight}"/>
      <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-ribbon">
    <path d="M 16 12 C 16 8 20 6 24 6 L 56 6 C 60 6 64 8 64 12 L 64 102 L 40 84 L 16 102 Z"
          fill="url(#{{id}}-gold)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 22 14 L 58 14 L 58 90 L 40 76 L 22 90 Z"
          fill="none" stroke="${PALETTE.inkGold}" stroke-width="1.5" stroke-dasharray="4 3"/>
    ${brassStarMarkup(40, 44, 15, '{{id}}', false)}
  </g>`,
  },

  // 15. interface-price-star
  {
    id: 'interface-price-star',
    name: 'Reading points star',
    ariaLabel: 'Golden five-point star icon representing reading points',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-star">
    ${brassStarMarkup(40, 42, 32, '{{id}}', false)}
  </g>`,
  },
];
