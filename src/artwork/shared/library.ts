import type { SvgAssetDef } from '../types';
import { PALETTE, brassStarMarkup, oakFrameDefs, sparkleMarkup } from '../tokens';

export const libraryAssets: SvgAssetDef[] = [
  // 1. library-book-fallback
  {
    id: 'library-book-fallback',
    name: 'Classic storybook cover',
    ariaLabel: 'Hardcover storybook with midnight-teal cloth binding, gilded corner filigree, and a brass star',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-cloth" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3E6B7E"/>
      <stop offset="55%" stop-color="#284A5E"/>
      <stop offset="100%" stop-color="#1B3444"/>
    </linearGradient>
    <linearGradient id="{{id}}-spine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#162A36"/>
      <stop offset="55%" stop-color="#32596B"/>
      <stop offset="100%" stop-color="#1A3240"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-pages-edge">
    <rect x="44" y="406" width="246" height="20" rx="8" fill="#F2E2C2" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <line x1="56" y1="413" x2="282" y2="413" stroke="#CBB389" stroke-width="1.4"/>
    <line x1="56" y1="419" x2="282" y2="419" stroke="#CBB389" stroke-width="1.4"/>
  </g>
  <g id="{{id}}-cover">
    <!-- Spine -->
    <path d="M 28 32 C 28 20 40 16 56 16 L 64 16 L 64 414 L 56 414 C 40 414 28 408 28 396 Z"
          fill="url(#{{id}}-spine)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
    <!-- Front cloth board -->
    <rect x="58" y="16" width="234" height="398" rx="10" fill="url(#{{id}}-cloth)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
    <!-- Gold embossed inner frame -->
    <rect x="76" y="34" width="198" height="362" rx="6" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.6"/>
    <rect x="84" y="42" width="182" height="346" rx="4" fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.4" stroke-dasharray="6 4"/>
    <!-- Ornate central storybook arch medallion -->
    <path d="M 118 292 L 118 172 C 118 124 144 96 175 96 C 206 96 232 124 232 172 L 232 292 Z"
          fill="#203D4E" stroke="${PALETTE.brassLight}" stroke-width="2.4"/>
    ${brassStarMarkup(175, 186, 30, '{{id}}', false)}
    ${sparkleMarkup(140, 146, 8, PALETTE.brassBright, PALETTE.brassMid)}
    ${sparkleMarkup(210, 150, 7, PALETTE.brassBright, PALETTE.brassMid)}
    ${sparkleMarkup(175, 244, 7, PALETTE.brassBright, PALETTE.brassMid)}
    <!-- Spine raised bands -->
    <line x1="30" y1="76" x2="58" y2="76" stroke="${PALETTE.brassLight}" stroke-width="2.6"/>
    <line x1="30" y1="354" x2="58" y2="354" stroke="${PALETTE.brassLight}" stroke-width="2.6"/>
  </g>`,
  },

  // 2. library-book-willow-wood (Synthetic test fixture illustration matching 02-My-Books.png)
  {
    id: 'library-book-willow-wood',
    name: 'Willow Wood cover illustration',
    ariaLabel: 'Forest-green embossed hardcover of Willow Wood depicting a russet fox beside a stream beneath a golden weeping willow',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-forest" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3F693A"/>
      <stop offset="55%" stop-color="#2B4E2B"/>
      <stop offset="100%" stop-color="#1E381F"/>
    </linearGradient>
    <linearGradient id="{{id}}-glade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#274736"/>
      <stop offset="35%" stop-color="#5F8D64"/>
      <stop offset="72%" stop-color="#D8E5A8"/>
      <stop offset="100%" stop-color="#4A7740"/>
    </linearGradient>
    <linearGradient id="{{id}}-stream" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A6DBF0"/>
      <stop offset="55%" stop-color="#5CA0C8"/>
      <stop offset="100%" stop-color="#366E96"/>
    </linearGradient>
    <linearGradient id="{{id}}-fox-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F2954B"/>
      <stop offset="65%" stop-color="#CE5D28"/>
      <stop offset="100%" stop-color="#963916"/>
    </linearGradient>
    <clipPath id="{{id}}-art-clip">
      <rect x="74" y="34" width="202" height="360" rx="8"/>
    </clipPath>
  </defs>
  <g id="{{id}}-book-block">
    <rect x="44" y="408" width="246" height="20" rx="8" fill="#F2E2C2" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <line x1="56" y1="415" x2="282" y2="415" stroke="#CBB389" stroke-width="1.3"/>
    <path d="M 28 32 C 28 20 40 16 56 16 L 64 16 L 64 416 L 56 416 C 40 416 28 408 28 396 Z"
          fill="#223D22" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
    <rect x="58" y="16" width="234" height="400" rx="10" fill="url(#{{id}}-forest)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  </g>
  <g id="{{id}}-scene" clip-path="url(#{{id}}-art-clip)">
    <!-- Luminous woodland glade background -->
    <rect x="74" y="34" width="202" height="360" fill="url(#{{id}}-glade)"/>
    <!-- Golden sunlit mist behind the willow -->
    <ellipse cx="182" cy="240" rx="92" ry="86" fill="#FFF7C8" opacity="0.48"/>
    <!-- Winding woodland brook -->
    <path d="M 196 318 C 216 332 232 346 276 356 L 276 394 L 104 394 C 148 372 178 348 196 318 Z"
          fill="url(#{{id}}-stream)" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
    <path d="M 164 366 Q 198 358 238 372" fill="none" stroke="#E8F9FF" stroke-width="2.2" opacity="0.75"/>
    <!-- Mossy foreground bank -->
    <path d="M 74 330 Q 134 316 196 340 Q 222 356 194 374 Q 134 390 74 388 Z"
          fill="#4F7D39" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <!-- Gnarled weeping willow trunk & drooping golden-green fronds -->
    <path d="M 86 334 C 94 260 112 206 168 176 C 142 212 126 266 122 332 Z"
          fill="#6B4A2D" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <path d="M 74 34 L 276 34 L 276 160 C 234 142 186 138 140 166 C 106 184 86 198 74 206 Z" fill="#2A502D"/>
    <g stroke="#BBD86C" stroke-width="2.4" fill="none" opacity="0.88" stroke-linecap="round">
      <path d="M 96 120 Q 92 188 102 246"/>
      <path d="M 118 112 Q 114 176 124 232"/>
      <path d="M 142 122 Q 138 182 146 234"/>
      <path d="M 192 118 Q 198 176 190 226"/>
      <path d="M 218 112 Q 226 172 216 232"/>
      <path d="M 244 124 Q 252 186 242 252"/>
    </g>
    <!-- Sitting russet storybook fox looking upward -->
    <g id="{{id}}-fox" transform="translate(152,256)">
      <!-- Bushy white-tipped tail -->
      <path d="M 12 68 C -16 74 -34 62 -28 46 C -22 34 -4 44 10 52 Z" fill="url(#{{id}}-fox-grad)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      <path d="M -28 46 C -25 38 -16 40 -14 48 C -20 54 -28 54 -28 46 Z" fill="#FFF7E8"/>
      <!-- Fox body -->
      <path d="M 2 68 C 4 44 16 24 28 18 C 36 24 44 46 42 68 C 30 74 14 74 2 68 Z" fill="url(#{{id}}-fox-grad)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      <!-- Cream chest fur -->
      <path d="M 26 24 C 34 32 38 48 34 64 C 28 58 24 44 26 24 Z" fill="#FFF3DC"/>
      <!-- Fox head angled up toward glowing canopy -->
      <path d="M 18 18 C 18 4 30 -6 46 -8 C 44 6 40 16 32 22 C 26 24 20 22 18 18 Z" fill="url(#{{id}}-fox-grad)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      <!-- Pointed ears -->
      <path d="M 22 4 L 16 -12 L 30 -2 Z" fill="#C45322" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <path d="M 32 -2 L 36 -16 L 42 -4 Z" fill="#C45322" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <!-- Eye & nose -->
      <circle cx="34" cy="4" r="2.2" fill="${PALETTE.inkDark}"/>
      <circle cx="46" cy="-7" r="2.6" fill="${PALETTE.inkDark}"/>
    </g>
    <!-- Pink foxgloves on right bank & white daisies on left -->
    <g transform="translate(242,276)">
      <line x1="0" y1="74" x2="4" y2="0" stroke="#3B6B2E" stroke-width="2.4"/>
      <circle cx="-4" cy="14" r="6" fill="#F094B2" stroke="${PALETTE.inkDark}" stroke-width="1.2"/>
      <circle cx="6" cy="26" r="6.5" fill="#E3779A" stroke="${PALETTE.inkDark}" stroke-width="1.2"/>
      <circle cx="-4" cy="40" r="7" fill="#F4A8C0" stroke="${PALETTE.inkDark}" stroke-width="1.2"/>
      <circle cx="6" cy="54" r="7" fill="#D9688D" stroke="${PALETTE.inkDark}" stroke-width="1.2"/>
    </g>
    <g fill="#FFFDF5" stroke="${PALETTE.inkDark}" stroke-width="1.2">
      <circle cx="96" cy="348" r="6"/>
      <circle cx="114" cy="360" r="5.5"/>
      <circle cx="134" cy="346" r="5"/>
    </g>
    ${sparkleMarkup(178, 174, 6, '#FFF7C2', '#DFAC38')}
    ${sparkleMarkup(216, 206, 5, '#FFF7C2', '#DFAC38')}
  </g>
  <g id="{{id}}-gilt-border">
    <rect x="74" y="34" width="202" height="360" rx="8" fill="none" stroke="${PALETTE.brassLight}" stroke-width="3"/>
    <rect x="80" y="40" width="190" height="348" rx="5" fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.4"/>
    <!-- Spine botanical gold detail -->
    <circle cx="44" cy="216" r="5" fill="${PALETTE.brassLight}"/>
    <line x1="30" y1="68" x2="58" y2="68" stroke="${PALETTE.brassLight}" stroke-width="2.4"/>
    <line x1="30" y1="364" x2="58" y2="364" stroke="${PALETTE.brassLight}" stroke-width="2.4"/>
  </g>`,
  },

  // Extra synthetic test fixtures matching 02-My-Books.png ("Willow Lake" & "Little Willow")
  {
    id: 'library-book-willow-lake',
    name: 'Willow Lake cover illustration',
    ariaLabel: 'Illustrated cover of Willow Lake showing weeping willows over a serene blue lake with pink waterlilies',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#84B8D9"/>
      <stop offset="55%" stop-color="#F6E6B8"/>
      <stop offset="100%" stop-color="#5C8BB8"/>
    </linearGradient>
    <clipPath id="{{id}}-clip"><rect x="72" y="34" width="204" height="360" rx="8"/></clipPath>
  </defs>
  <rect x="58" y="16" width="234" height="400" rx="10" fill="#2A5363" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <path d="M 28 32 C 28 20 40 16 58 16 L 58 416 C 40 416 28 408 28 396 Z" fill="#1D3B47" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <g clip-path="url(#{{id}}-clip)">
    <rect x="72" y="34" width="204" height="360" fill="url(#{{id}}-sky)"/>
    <path d="M 72 222 Q 140 198 208 214 Q 248 204 276 220 L 276 254 L 72 254 Z" fill="#6F9A66"/>
    <rect x="72" y="246" width="204" height="148" fill="#5D92BD"/>
    <ellipse cx="144" cy="336" rx="34" ry="12" fill="#5B8F4A" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
    <ellipse cx="222" cy="316" rx="28" ry="10" fill="#5B8F4A" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
    <circle cx="144" cy="330" r="10" fill="#F6AEC4" stroke="${PALETTE.inkDark}" stroke-width="1.4"/>
    <circle cx="222" cy="310" r="8.5" fill="#F6AEC4" stroke="${PALETTE.inkDark}" stroke-width="1.4"/>
    <path d="M 72 34 L 276 34 L 276 130 Q 174 102 72 146 Z" fill="#3B6B38"/>
    <g stroke="#B8D96B" stroke-width="2.4" fill="none" stroke-linecap="round">
      <path d="M 96 96 Q 92 162 104 216"/>
      <path d="M 122 90 Q 118 156 130 206"/>
      <path d="M 226 92 Q 234 156 220 206"/>
    </g>
  </g>
  <rect x="72" y="34" width="204" height="360" rx="8" fill="none" stroke="${PALETTE.brassLight}" stroke-width="3"/>`,
  },

  {
    id: 'library-book-little-willow',
    name: 'Little Willow cover illustration',
    ariaLabel: 'Illustrated cover of Little Willow showing a little brown rabbit in a sunlit meadow beneath willow fronds',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    <linearGradient id="{{id}}-meadow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DDF0B8"/>
      <stop offset="65%" stop-color="#A6CA74"/>
      <stop offset="100%" stop-color="#58843D"/>
    </linearGradient>
    <clipPath id="{{id}}-clip"><rect x="72" y="34" width="204" height="360" rx="8"/></clipPath>
  </defs>
  <rect x="58" y="16" width="234" height="400" rx="10" fill="#466B36" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <path d="M 28 32 C 28 20 40 16 58 16 L 58 416 C 40 416 28 408 28 396 Z" fill="#304D24" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
  <g clip-path="url(#{{id}}-clip)">
    <rect x="72" y="34" width="204" height="360" fill="url(#{{id}}-meadow)"/>
    <path d="M 72 34 L 276 34 L 276 144 Q 174 114 72 152 Z" fill="#3F7032"/>
    <g stroke="#C6E076" stroke-width="2.4" fill="none" stroke-linecap="round">
      <path d="M 96 106 Q 92 170 104 224"/>
      <path d="M 240 102 Q 246 168 234 224"/>
    </g>
    <!-- Sitting storybook bunny -->
    <g transform="translate(150,264)">
      <ellipse cx="26" cy="56" rx="22" ry="26" fill="#B98758" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      <circle cx="30" cy="26" r="15" fill="#C69464" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      <ellipse cx="24" cy="4" rx="5" ry="16" transform="rotate(-12 24 4)" fill="#C69464" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <ellipse cx="34" cy="4" rx="5" ry="16" transform="rotate(10 34 4)" fill="#C69464" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <circle cx="4" cy="68" r="9" fill="#FFF7E8" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
      <circle cx="36" cy="24" r="2.2" fill="${PALETTE.inkDark}"/>
    </g>
    <circle cx="116" cy="350" r="6" fill="#FFFDF5" stroke="${PALETTE.inkDark}" stroke-width="1.2"/>
    <circle cx="230" cy="344" r="6" fill="#FFFDF5" stroke="${PALETTE.inkDark}" stroke-width="1.2"/>
  </g>
  <rect x="72" y="34" width="204" height="360" rx="8" fill="none" stroke="${PALETTE.brassLight}" stroke-width="3"/>`,
  },

  // 3. library-reading-paper
  {
    id: 'library-reading-paper',
    name: 'Paper book format icon',
    ariaLabel: 'Illustrated open paper storybook with cream pages and ribbon bookmark',
    viewBox: '0 0 240 180',
    group: 'library',
    body: `
  <defs>
    <linearGradient id="{{id}}-page" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="100%" stop-color="#ECD6AE"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-paper-book">
    <path d="M 18 142 L 32 42 Q 78 34 120 50 Q 162 34 208 42 L 222 142 Q 164 130 120 150 Q 76 130 18 142 Z"
          fill="#A84336" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 28 130 L 40 34 Q 80 24 120 42 L 120 138 Q 80 120 28 130 Z"
          fill="url(#{{id}}-page)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 212 130 L 200 34 Q 160 24 120 42 L 120 138 Q 160 120 212 130 Z"
          fill="url(#{{id}}-page)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <g stroke="${PALETTE.inkSoft}" stroke-width="2" stroke-linecap="round" opacity="0.65">
      <line x1="52" y1="62" x2="104" y2="66"/>
      <line x1="50" y1="80" x2="104" y2="84"/>
      <line x1="48" y1="98" x2="98" y2="102"/>
      <line x1="136" y1="66" x2="188" y2="62"/>
      <line x1="136" y1="84" x2="190" y2="80"/>
      <line x1="136" y1="102" x2="184" y2="98"/>
    </g>
    <path d="M 116 138 L 126 138 L 130 170 L 121 161 L 112 170 Z" fill="${PALETTE.sageDeep}" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
  },

  // 4. library-reading-device
  {
    id: 'library-reading-device',
    name: 'Kindle e-reader format icon',
    ariaLabel: 'Warm cream-framed e-reader tablet displaying a storybook ink illustration',
    viewBox: '0 0 180 240',
    group: 'library',
    body: `
  <defs>
    <linearGradient id="{{id}}-bezel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F7ECD8"/>
      <stop offset="100%" stop-color="#DEC8A4"/>
    </linearGradient>
    <linearGradient id="{{id}}-screen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F5F0E3"/>
      <stop offset="100%" stop-color="#E7DEC9"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-device">
    <rect x="20" y="14" width="140" height="212" rx="18" fill="url(#{{id}}-bezel)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <rect x="34" y="30" width="112" height="162" rx="6" fill="url(#{{id}}-screen)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Delicate ink-etching willow & hill lines on e-ink screen -->
    <path d="M 38 144 Q 90 128 142 146" fill="none" stroke="${PALETTE.inkSoft}" stroke-width="1.8"/>
    <path d="M 52 142 C 56 106 72 78 106 66" fill="none" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 64 56 Q 60 88 66 112 M 86 52 Q 84 82 90 104 M 112 56 Q 116 86 110 112"
          fill="none" stroke="${PALETTE.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M 88 144 C 90 128 96 118 104 114 C 108 122 108 134 104 144 Z" fill="${PALETTE.inkSoft}" opacity="0.65"/>
    <line x1="48" y1="164" x2="132" y2="164" stroke="${PALETTE.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="48" y1="176" x2="112" y2="176" stroke="${PALETTE.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Home button pill -->
    <rect x="74" y="204" width="32" height="9" rx="4.5" fill="#CBB38C" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
  },

  // 5. library-completed-book
  {
    id: 'library-completed-book',
    name: 'Finished book celebration emblem',
    ariaLabel: 'Hardcover storybook wrapped with a golden star bookmark surrounded by warm celebration sparkles',
    viewBox: '0 0 240 240',
    group: 'library',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF7B8" stop-opacity="0.88"/>
      <stop offset="65%" stop-color="#F7D560" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#F7D560" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-glow">
    <circle cx="120" cy="120" r="108" fill="url(#{{id}}-aura)"/>
    ${sparkleMarkup(40, 56, 12, '#FFF8C4', '#D49A2A')}
    ${sparkleMarkup(202, 62, 11, '#FFF8C4', '#D49A2A')}
    ${sparkleMarkup(34, 166, 9, '#FFF8C4', '#D49A2A')}
    ${sparkleMarkup(206, 174, 10, '#FFF8C4', '#D49A2A')}
  </g>
  <g id="{{id}}-book">
    <rect x="64" y="42" width="118" height="158" rx="8" fill="#2E5432" stroke="${PALETTE.inkDark}" stroke-width="3"/>
    <path d="M 52 50 C 52 44 58 42 66 42 L 66 200 C 58 200 52 196 52 190 Z" fill="#1F3C22" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
    <rect x="74" y="52" width="98" height="138" rx="4" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.2"/>
    <!-- Draped golden ribbon bookmark -->
    <path d="M 134 38 L 160 38 L 160 122 L 147 108 L 134 122 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    ${brassStarMarkup(147, 78, 9, '{{id}}', false)}
  </g>`,
  },

  // 6. library-closed-door
  {
    id: 'library-closed-door',
    name: 'Closed visit garden door',
    ariaLabel: 'Closed green arched wooden garden door framed in climbing pink roses and glowing golden lantern',
    viewBox: '0 0 260 320',
    group: 'library',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-porthole" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFCE0"/>
      <stop offset="100%" stop-color="#E8A93A"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-door-vignette">
    <path d="M 38 282 L 38 148 C 38 66 80 34 130 34 C 180 34 222 66 222 148 L 222 282 Z"
          fill="#CBB99B" stroke="${PALETTE.ink}" stroke-width="3"/>
    <path d="M 60 282 L 60 152 C 60 88 92 60 130 60 C 168 60 200 88 200 152 L 200 282 Z"
          fill="#557D46" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="95" y1="68" x2="95" y2="282" stroke="${PALETTE.inkDark}" stroke-width="1.8" opacity="0.5"/>
    <line x1="130" y1="60" x2="130" y2="282" stroke="${PALETTE.inkDark}" stroke-width="1.8" opacity="0.5"/>
    <line x1="165" y1="68" x2="165" y2="282" stroke="${PALETTE.inkDark}" stroke-width="1.8" opacity="0.5"/>
    <circle cx="130" cy="126" r="28" fill="url(#{{id}}-porthole)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="130" y1="98" x2="130" y2="154" stroke="${PALETTE.oakDeep}" stroke-width="3.6"/>
    <line x1="102" y1="126" x2="158" y2="126" stroke="${PALETTE.oakDeep}" stroke-width="3.6"/>
    <circle cx="130" cy="204" r="14" fill="none" stroke="url(#{{id}}-brass-disc)" stroke-width="6"/>
    <circle cx="130" cy="204" r="14" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <!-- Rose garland across stone crown -->
    <path d="M 34 120 C 56 32 204 32 226 120" fill="none" stroke="#4D7A33" stroke-width="14" stroke-linecap="round"/>
    <circle cx="164" cy="48" r="12" fill="#EF8BA6" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="192" cy="64" r="11" fill="#F5A7BC" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <circle cx="212" cy="92" r="10" fill="#E67794" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Stone steps -->
    <rect x="44" y="274" width="172" height="16" rx="4" fill="#D5C6AB" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="28" y="290" width="204" height="16" rx="4" fill="#C7B698" stroke="${PALETTE.ink}" stroke-width="2.2"/>
  </g>`,
  },

  // 7. library-guest-badge
  {
    id: 'library-guest-badge',
    name: 'Guest visit ribbon badge',
    ariaLabel: 'Warm cream guest badge trimmed in honey gold with twin golden stars',
    viewBox: '0 0 260 84',
    group: 'library',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-pill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="100%" stop-color="#F2DFBA"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-badge">
    <rect x="10" y="10" width="240" height="64" rx="32" fill="url(#{{id}}-pill)" stroke="${PALETTE.oakMid}" stroke-width="4.5"/>
    <rect x="16" y="16" width="228" height="52" rx="26" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    ${brassStarMarkup(46, 42, 13, '{{id}}', false)}
    ${brassStarMarkup(214, 42, 13, '{{id}}', false)}
  </g>`,
  },
];
