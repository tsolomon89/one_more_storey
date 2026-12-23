import type { SvgAssetDef } from '../types';
import { PALETTE, brassStarMarkup, decorativeBookRow, oakFrameDefs, sparkleMarkup } from '../tokens';

export const awardAssets: SvgAssetDef[] = [
  // 1. awards-golden-bookmark (First finished book)
  {
    id: 'awards-golden-bookmark',
    name: 'Golden Bookmark',
    ariaLabel: 'Engraved golden brass bookmark with laurel vine, raised star, braided cord, and silky golden tassel',
    viewBox: '0 0 240 320',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-gold-body" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PALETTE.brassBright}"/>
      <stop offset="40%" stop-color="${PALETTE.brassLight}"/>
      <stop offset="78%" stop-color="${PALETTE.brassMid}"/>
      <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-sparkles">
    ${sparkleMarkup(40, 74, 10, '#FFF8C4', '#DFAC38')}
    ${sparkleMarkup(202, 128, 9, '#FFF8C4', '#DFAC38')}
    ${sparkleMarkup(46, 232, 8, '#FFF8C4', '#DFAC38')}
  </g>
  <g id="{{id}}-tassel">
    <!-- Braided golden loop cord and fringe tassel -->
    <path d="M 116 58 C 122 20 176 22 178 68 C 180 96 176 126 176 154"
          fill="none" stroke="${PALETTE.brassMid}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 116 58 C 122 20 176 22 178 68 C 180 96 176 126 176 154"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-dasharray="7 5" stroke-linecap="round"/>
    <!-- Tassel collar bead -->
    <ellipse cx="176" cy="156" rx="14" ry="10" fill="url(#{{id}}-gold-body)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Flowing tassel skirt -->
    <path d="M 164 164 L 188 164 L 202 232 Q 176 244 150 232 Z" fill="url(#{{id}}-gold-body)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="168" y1="170" x2="162" y2="230" stroke="${PALETTE.inkGold}" stroke-width="1.5"/>
    <line x1="176" y1="170" x2="176" y2="234" stroke="${PALETTE.inkGold}" stroke-width="1.5"/>
    <line x1="184" y1="170" x2="190" y2="230" stroke="${PALETTE.inkGold}" stroke-width="1.5"/>
  </g>
  <g id="{{id}}-bookmark-plate" transform="rotate(-7 104 176)">
    <!-- Embossed golden bookmark body -->
    <path d="M 68 56 C 68 44 76 38 92 38 L 128 38 C 144 38 152 44 152 56 L 152 292 L 110 264 L 68 292 Z"
          fill="url(#{{id}}-gold-body)" stroke="${PALETTE.ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 78 58 L 142 58 L 142 272 L 110 250 L 78 272 Z"
          fill="none" stroke="${PALETTE.inkGold}" stroke-width="1.8"/>
    <!-- Eyelet ring -->
    <circle cx="110" cy="64" r="9" fill="${PALETTE.inkDark}" stroke="${PALETTE.brassBright}" stroke-width="2.5"/>
    <!-- Engraved botanical laurel stem -->
    <path d="M 110 202 C 102 162 118 124 110 86" fill="none" stroke="${PALETTE.inkGold}" stroke-width="2.4" stroke-linecap="round"/>
    <g fill="${PALETTE.brassBright}" stroke="${PALETTE.inkGold}" stroke-width="1.5">
      <ellipse cx="96" cy="112" rx="11" ry="5.5" transform="rotate(-32 96 112)"/>
      <ellipse cx="124" cy="126" rx="11" ry="5.5" transform="rotate(32 124 126)"/>
      <ellipse cx="96" cy="148" rx="11" ry="5.5" transform="rotate(-30 96 148)"/>
      <ellipse cx="124" cy="164" rx="11" ry="5.5" transform="rotate(30 124 164)"/>
      <ellipse cx="98" cy="182" rx="10" ry="5" transform="rotate(-24 98 182)"/>
    </g>
    <!-- Raised star near tail -->
    ${brassStarMarkup(110, 224, 15, '{{id}}', false)}
  </g>`,
  },

  // 2. awards-trophy (10 distinct finished works)
  {
    id: 'awards-trophy',
    name: 'Reading Trophy',
    ariaLabel: 'Engraved silver and gold reading chalice trophy with scrolling handles and laurel wreath',
    viewBox: '0 0 260 300',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-silver" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A9CA8"/>
      <stop offset="28%" stop-color="#F6F7FB"/>
      <stop offset="56%" stop-color="#D4D6E0"/>
      <stop offset="85%" stop-color="#8A8D9A"/>
      <stop offset="100%" stop-color="#B8BAC6"/>
    </linearGradient>
    <linearGradient id="{{id}}-base" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7B7E8C"/>
      <stop offset="45%" stop-color="#E4E6EE"/>
      <stop offset="100%" stop-color="#6B6D7A"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-handles" fill="none" stroke-linecap="round">
    <path d="M 70 80 C 30 76 26 124 54 146 C 68 156 80 154 88 150" stroke="${PALETTE.ink}" stroke-width="13"/>
    <path d="M 70 80 C 30 76 26 124 54 146 C 68 156 80 154 88 150" stroke="url(#{{id}}-silver)" stroke-width="7.5"/>
    <path d="M 190 80 C 230 76 234 124 206 146 C 192 156 180 154 172 150" stroke="${PALETTE.ink}" stroke-width="13"/>
    <path d="M 190 80 C 230 76 234 124 206 146 C 192 156 180 154 172 150" stroke="url(#{{id}}-silver)" stroke-width="7.5"/>
  </g>
  <g id="{{id}}-cup">
    <!-- Pedestal plinth -->
    <rect x="74" y="256" width="112" height="22" rx="5" fill="url(#{{id}}-base)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <path d="M 88 256 L 106 230 L 154 230 L 172 256 Z" fill="url(#{{id}}-silver)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Fluted stem & knop -->
    <rect x="118" y="186" width="24" height="44" fill="url(#{{id}}-silver)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="130" cy="206" rx="19" ry="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Main chalice bowl -->
    <path d="M 64 62 L 196 62 C 196 144 172 190 130 190 C 88 190 64 144 64 62 Z"
          fill="url(#{{id}}-silver)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <ellipse cx="130" cy="62" rx="68" ry="12" fill="#ECEEF5" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Laurel wreath & golden star engraving -->
    <path d="M 104 146 C 88 124 94 96 112 86" fill="none" stroke="${PALETTE.brassDeep}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 156 146 C 172 124 166 96 148 86" fill="none" stroke="${PALETTE.brassDeep}" stroke-width="2.6" stroke-linecap="round"/>
    ${brassStarMarkup(130, 120, 16, '{{id}}', false)}
  </g>`,
  },

  // 3. awards-chair (10,000 known words read)
  {
    id: 'awards-chair',
    name: 'Reading Chair',
    ariaLabel: 'Plush crimson scalloped treasure reading armchair with gilded piping and embroidered strawberry cushion',
    viewBox: '0 0 320 320',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-velvet" cx="40%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#EA6E65"/>
      <stop offset="52%" stop-color="#C93B36"/>
      <stop offset="100%" stop-color="#871E1D"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-legs">
    <ellipse cx="160" cy="288" rx="108" ry="18" fill="${PALETTE.inkDark}" opacity="0.22"/>
    <rect x="82" y="256" width="20" height="32" rx="8" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="218" y="256" width="20" height="32" rx="8" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
  </g>
  <g id="{{id}}-body">
    <!-- Scalloped shell backrest -->
    <path d="M 62 190 C 44 134 62 72 96 66 C 108 42 138 36 160 44 C 182 36 212 42 224 66 C 258 72 276 134 258 190 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <!-- Channel tuft seams -->
    <path d="M 102 68 C 110 112 114 150 114 186 M 160 48 L 160 184 M 218 68 C 210 112 206 150 206 186"
          fill="none" stroke="#7A1A1A" stroke-width="2.4" opacity="0.72"/>
    <!-- Gold crown trim piping -->
    <path d="M 68 112 C 74 78 92 64 114 54 C 140 42 180 42 206 54 C 228 64 246 78 252 112"
          fill="none" stroke="${PALETTE.brassLight}" stroke-width="3" opacity="0.8"/>
    <!-- Rolled armrests & plush seat -->
    <path d="M 46 178 C 44 152 84 148 94 176 L 94 256 L 56 256 C 46 234 46 204 46 178 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <path d="M 274 178 C 276 152 236 148 226 176 L 226 256 L 264 256 C 274 234 274 204 274 178 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <rect x="80" y="196" width="160" height="44" rx="16" fill="#DE5249" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <rect x="74" y="234" width="172" height="28" rx="8" fill="#B22C2A" stroke="${PALETTE.ink}" stroke-width="2.6"/>
  </g>
  <g id="{{id}}-cushion">
    <!-- Embroidered cream cushion -->
    <rect x="116" y="128" width="88" height="74" rx="14" fill="#FFF7E4" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="123" y="135" width="74" height="60" rx="10" fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M 140 156 Q 160 144 180 156" fill="none" stroke="${PALETTE.sageDeep}" stroke-width="2.4"/>
    <path d="M 146 156 C 155 156 159 166 155 176 C 152 183 148 186 146 187 C 144 186 140 183 137 176 C 133 166 137 156 146 156 Z" fill="${PALETTE.berryMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 139 158 L 146 152 L 153 158 L 146 162 Z" fill="${PALETTE.sageDeep}"/>
    <path d="M 174 156 C 183 156 187 166 183 176 C 180 183 176 186 174 187 C 172 186 168 183 165 176 C 161 166 165 156 174 156 Z" fill="${PALETTE.berryLight}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 167 158 L 174 152 L 181 158 L 174 162 Z" fill="${PALETTE.sageDeep}"/>
  </g>`,
  },

  // 4. awards-clock (100,000 known words read)
  {
    id: 'awards-clock',
    name: 'Grandfather Clock',
    ariaLabel: 'Carved walnut grandfather clock with cream dial, brass pendulum, and golden finial',
    viewBox: '0 0 220 340',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-walnut" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#6A3C1E"/>
      <stop offset="35%" stop-color="#A8693B"/>
      <stop offset="72%" stop-color="#834C27"/>
      <stop offset="100%" stop-color="#522C15"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-clock-case">
    <!-- Carved base plinth -->
    <rect x="44" y="294" width="132" height="30" rx="5" fill="url(#{{id}}-walnut)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
    <rect x="52" y="264" width="116" height="32" rx="3" fill="url(#{{id}}-walnut)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <!-- Waist trunk with pendulum window -->
    <rect x="60" y="138" width="100" height="128" fill="url(#{{id}}-walnut)" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
    <path d="M 76 252 L 76 164 C 76 146 144 146 144 164 L 144 252 Z" fill="#321B0F" stroke="${PALETTE.oakLight}" stroke-width="2.6"/>
    <!-- Brass pendulum rod & bob -->
    <line x1="110" y1="156" x2="110" y2="226" stroke="${PALETTE.brassLight}" stroke-width="3.2"/>
    <circle cx="110" cy="230" r="15" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
    <!-- Bonnet hood & swan-neck pediment -->
    <path d="M 48 138 L 48 76 C 48 36 172 36 172 76 L 172 138 Z" fill="url(#{{id}}-walnut)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
    <circle cx="110" cy="28" r="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <!-- Clock face dial -->
    <circle cx="110" cy="90" r="38" fill="#FFF9E8" stroke="${PALETTE.brassMid}" stroke-width="4"/>
    <circle cx="110" cy="90" r="38" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <!-- Hour ticks & hands -->
    <g stroke="${PALETTE.inkDark}" stroke-width="2.2" stroke-linecap="round">
      <line x1="110" y1="58" x2="110" y2="65"/>
      <line x1="110" y1="115" x2="110" y2="122"/>
      <line x1="78" y1="90" x2="85" y2="90"/>
      <line x1="135" y1="90" x2="142" y2="90"/>
      <line x1="110" y1="90" x2="110" y2="68" stroke-width="3"/>
      <line x1="110" y1="90" x2="128" y2="98" stroke-width="2.6"/>
    </g>
    <circle cx="110" cy="90" r="4" fill="${PALETTE.brassDeep}"/>
  </g>`,
  },

  // 5. awards-writing-desk (5 distinct books by one author)
  {
    id: 'awards-writing-desk',
    name: "Author's Writing Desk",
    ariaLabel: 'Polished walnut writing desk crowned with a starry midnight inkwell, golden quill pen, and scroll',
    viewBox: '0 0 300 300',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#BA7E48"/>
      <stop offset="50%" stop-color="#8C5429"/>
      <stop offset="100%" stop-color="#613619"/>
    </linearGradient>
    <radialGradient id="{{id}}-inkpot" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#6A73BA"/>
      <stop offset="60%" stop-color="#333A73"/>
      <stop offset="100%" stop-color="#1E2248"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-desk-structure">
    <!-- Turned legs & drawers -->
    <rect x="46" y="198" width="18" height="84" rx="5" fill="url(#{{id}}-desk)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <rect x="236" y="198" width="18" height="84" rx="5" fill="url(#{{id}}-desk)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <rect x="40" y="160" width="220" height="52" rx="6" fill="url(#{{id}}-desk)" stroke="${PALETTE.inkDark}" stroke-width="2.8"/>
    <!-- Twin drawers with brass pulls -->
    <rect x="56" y="170" width="84" height="32" rx="4" fill="#9E6232" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <rect x="160" y="170" width="84" height="32" rx="4" fill="#9E6232" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <circle cx="98" cy="186" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
    <circle cx="202" cy="186" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
    <!-- Desktop surface & parchment writing blotter -->
    <path d="M 28 162 L 50 136 L 250 136 L 272 162 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.inkDark}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 68 156 L 84 140 L 182 140 L 172 156 Z" fill="#FFF8E6" stroke="${PALETTE.inkSoft}" stroke-width="1.8"/>
  </g>
  <g id="{{id}}-quill-and-inkwell">
    <!-- Starry midnight ceramic inkpot -->
    <ellipse cx="204" cy="136" rx="28" ry="22" fill="url(#{{id}}-inkpot)" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
    <rect x="190" y="106" width="28" height="12" rx="4" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <path d="M 196 132 C 190 134 190 144 198 146 C 194 142 194 136 196 132 Z" fill="${PALETTE.brassBright}"/>
    ${sparkleMarkup(215, 134, 5, '#FFF7C2', '#DFAC38')}
    <!-- Sweeping golden author's feather quill -->
    <path d="M 204 114 C 212 80 232 48 256 26 C 234 26 206 42 192 70 C 186 86 192 102 204 114 Z"
          fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 204 114 C 214 82 232 52 252 30" fill="none" stroke="${PALETTE.inkGold}" stroke-width="2"/>
  </g>`,
  },

  // 6. awards-special-bookcase (Complete one defined series)
  {
    id: 'awards-special-bookcase',
    name: 'Special Bookcase',
    ariaLabel: 'Arched honey-oak enchanted bookcase crowned with a brass star and lush ivy vines',
    viewBox: '0 0 300 320',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-arch-case">
    <!-- Arched honey-oak cabinet -->
    <path d="M 46 286 L 46 116 C 46 52 94 28 150 28 C 206 28 254 52 254 116 L 254 286 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="3"/>
    <path d="M 68 274 L 68 124 C 68 76 102 54 150 54 C 198 54 232 76 232 124 L 232 274 Z"
          fill="#5B3618" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Two brimming shelves of storybook volumes -->
    ${decorativeBookRow(70, 178, 160, 62, 5)}
    <rect x="64" y="178" width="172" height="14" rx="2" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    ${decorativeBookRow(70, 268, 160, 66, 12)}
    <rect x="34" y="274" width="232" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <!-- Crown brass star -->
    ${brassStarMarkup(150, 76, 15, '{{id}}', false)}
  </g>
  <g id="{{id}}-ivy" fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6">
    <!-- Cascading ivy foliage framing the arch -->
    <path d="M 42 152 C 30 74 88 22 150 22 C 212 22 270 74 258 152" fill="none" stroke="${PALETTE.leafDeep}" stroke-width="5"/>
    <ellipse cx="56" cy="96" rx="14" ry="8" transform="rotate(-35 56 96)"/>
    <ellipse cx="78" cy="54" rx="14" ry="8" transform="rotate(-20 78 54)" fill="${PALETTE.leafBright}"/>
    <ellipse cx="114" cy="30" rx="14" ry="7" transform="rotate(-8 114 30)"/>
    <ellipse cx="186" cy="30" rx="14" ry="7" transform="rotate(8 186 30)" fill="${PALETTE.leafBright}"/>
    <ellipse cx="222" cy="54" rx="14" ry="8" transform="rotate(20 222 54)"/>
    <ellipse cx="244" cy="96" rx="14" ry="8" transform="rotate(35 244 96)" fill="${PALETTE.leafBright}"/>
    <ellipse cx="42" cy="142" rx="12" ry="7" transform="rotate(-65 42 142)"/>
    <ellipse cx="258" cy="142" rx="12" ry="7" transform="rotate(65 258 142)"/>
  </g>`,
  },

  // 7. awards-golden-library (100 distinct finished works)
  {
    id: 'awards-golden-library',
    name: 'Golden Library Collection',
    ariaLabel: 'Gleaming golden display of gilded library volumes and an open luminous folio on a velvet plinth',
    viewBox: '0 0 320 300',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-halo" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#FFF7BA" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#F7D560" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-glow">
    <circle cx="160" cy="136" r="120" fill="url(#{{id}}-halo)"/>
    ${sparkleMarkup(68, 66, 11, '#FFF8C4', '#DFAC38')}
    ${sparkleMarkup(252, 72, 10, '#FFF8C4', '#DFAC38')}
    ${sparkleMarkup(160, 40, 13, '#FFF8C4', '#DFAC38')}
  </g>
  <g id="{{id}}-books-display">
    <!-- Velvet-lined oak trophy shelf base -->
    <rect x="34" y="242" width="252" height="28" rx="6" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <!-- Standing gilded volumes -->
    <rect x="64" y="106" width="38" height="136" rx="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="104" y="88" width="42" height="154" rx="5" fill="#9E3138" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="108" y1="112" x2="142" y2="112" stroke="${PALETTE.brassLight}" stroke-width="3"/>
    <line x1="108" y1="216" x2="142" y2="216" stroke="${PALETTE.brassLight}" stroke-width="3"/>
    <rect x="148" y="96" width="40" height="146" rx="5" fill="#3B4F82" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <rect x="190" y="114" width="38" height="128" rx="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Open luminous golden miniature folio in foreground -->
    <path d="M 102 238 L 114 180 Q 138 172 160 184 Q 182 172 206 180 L 218 238 Q 184 228 160 242 Q 136 228 102 238 Z"
          fill="#FFF9E0" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="160" y1="184" x2="160" y2="240" stroke="${PALETTE.brassDeep}" stroke-width="2"/>
    ${brassStarMarkup(160, 146, 16, '{{id}}', false)}
  </g>`,
  },

  // 8. awards-luxury-set (1,000,000 known words read)
  {
    id: 'awards-luxury-set',
    name: 'Luxury Furniture Collection',
    ariaLabel: 'Golden celestial armchair and miniature brass astrolabe globe displayed on a royal velvet dais',
    viewBox: '0 0 340 300',
    group: 'awards',
    body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-royal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8B63AD"/>
      <stop offset="100%" stop-color="#4A2D6B"/>
    </linearGradient>
    <radialGradient id="{{id}}-globe" cx="35%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#6B82C4"/>
      <stop offset="65%" stop-color="#31417C"/>
      <stop offset="100%" stop-color="#1E2654"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-dais">
    <ellipse cx="170" cy="256" rx="146" ry="26" fill="url(#{{id}}-royal)" stroke="${PALETTE.brassLight}" stroke-width="4"/>
    <ellipse cx="170" cy="256" rx="146" ry="26" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
  </g>
  <g id="{{id}}-gilded-chair" transform="translate(36, 46)">
    <!-- Ornate gold-framed royal velvet wing chair -->
    <path d="M 38 140 C 26 88 46 32 96 30 C 146 32 166 88 154 140 Z"
          fill="url(#{{id}}-royal)" stroke="${PALETTE.brassLight}" stroke-width="6"/>
    <path d="M 38 140 C 26 88 46 32 96 30 C 146 32 166 88 154 140 Z"
          fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    <rect x="44" y="138" width="104" height="44" rx="14" fill="#7D54A3" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
    <rect x="52" y="182" width="14" height="24" rx="4" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <rect x="126" y="182" width="14" height="24" rx="4" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    ${brassStarMarkup(96, 86, 18, '{{id}}', false)}
  </g>
  <g id="{{id}}-brass-globe" transform="translate(216, 76)">
    <!-- Miniature celestial globe on brass pedestal -->
    <circle cx="48" cy="68" r="40" fill="url(#{{id}}-globe)" stroke="${PALETTE.inkDark}" stroke-width="2.6"/>
    <path d="M 14 58 Q 48 80 82 58" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.2"/>
    <path d="M 48 28 Q 68 68 48 108" fill="none" stroke="${PALETTE.brassLight}" stroke-width="1.8" opacity="0.75"/>
    <path d="M 22 22 C 82 22 96 98 48 116" fill="none" stroke="${PALETTE.brassMid}" stroke-width="6" stroke-linecap="round"/>
    <rect x="42" y="114" width="12" height="44" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    <ellipse cx="48" cy="162" rx="28" ry="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.inkDark}" stroke-width="2.4"/>
    ${sparkleMarkup(38, 56, 6, '#FFF7C2', '#DFAC38')}
  </g>`,
  },
];
