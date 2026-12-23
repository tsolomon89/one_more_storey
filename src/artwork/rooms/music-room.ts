import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
import {
  PALETTE,
  STROKE,
  carvedOakRoomOverlay,
  castShadowEllipse,
  floorPlanksMarkup,
  oakFrameDefs,
} from '../tokens';

/**
 * Storybook artwork for Storey 4, Right — Music Room (Creative).
 * Looks: "Velvet Recital" / "The Record Club".
 */

function roseBloom(cx: number, cy: number, r = 16, tone: 'pink' | 'coral' = 'pink'): string {
  const outer = tone === 'pink' ? '#F39CB2' : '#F28E88';
  const mid = tone === 'pink' ? '#DF6E8C' : '#DC6562';
  const deep = tone === 'pink' ? '#B34365' : '#AE3E40';
  return `
  <g transform="translate(${cx},${cy})">
    <circle cx="0" cy="0" r="${r}" fill="${outer}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <path d="M ${(-r * 0.65).toFixed(1)} ${(-r * 0.25).toFixed(1)} C ${(-r * 0.3).toFixed(1)} ${(-r * 0.85).toFixed(1)} ${(r * 0.5).toFixed(1)} ${(-r * 0.75).toFixed(1)} ${(r * 0.65).toFixed(1)} 0 C ${(r * 0.55).toFixed(1)} ${(r * 0.68).toFixed(1)} ${(-r * 0.45).toFixed(1)} ${(r * 0.72).toFixed(1)} ${(-r * 0.55).toFixed(1)} ${(r * 0.1).toFixed(1)}"
          fill="${mid}" stroke="${PALETTE.inkSoft}" stroke-width="1.1"/>
    <path d="M ${(-r * 0.3).toFixed(1)} ${(-r * 0.1).toFixed(1)} C ${(-r * 0.1).toFixed(1)} ${(-r * 0.45).toFixed(1)} ${(r * 0.35).toFixed(1)} ${(-r * 0.3).toFixed(1)} ${(r * 0.28).toFixed(1)} ${(r * 0.18).toFixed(1)} C ${(r * 0.1).toFixed(1)} ${(r * 0.4).toFixed(1)} ${(-r * 0.26).toFixed(1)} ${(r * 0.25).toFixed(1)} 0 0"
          fill="${deep}" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
  </g>`;
}

const musicRoomShell: SvgAssetDef = {
  id: 'music-room-shell',
  name: 'Music room shell',
  ariaLabel: 'Recital music room architecture with left sunlit arched garden window and oak dado trim',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <clipPath id="{{id}}-win-clip">
      <path d="M 94 450 L 94 236 C 94 162 128 126 168 126 C 208 126 242 162 242 236 L 242 450 Z"/>
    </clipPath>
    <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#FFFBE4"/>
      <stop offset="52%" stop-color="#F8ECC0"/>
      <stop offset="100%" stop-color="#DAE29B"/>
    </linearGradient>
    <linearGradient id="{{id}}-edge-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2E1618" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#2E1618" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-edge-r" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0%" stop-color="#2E1618" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#2E1618" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shell-architecture">
    <!-- Subtle inner wall shadows leaving wallpaper & floor transparent beneath -->
    <rect x="64" y="60" width="44" height="684" fill="url(#{{id}}-edge-l)"/>
    <rect x="892" y="60" width="44" height="684" fill="url(#{{id}}-edge-r)"/>
    <line x1="64" y1="598" x2="936" y2="598" stroke="${PALETTE.ink}" stroke-width="1.8" opacity="0.55"/>
    <line x1="64" y1="620" x2="936" y2="620" stroke="${PALETTE.inkDark}" stroke-width="2" opacity="0.55"/>

    <!-- Tall left arched leaded-glass garden window -->
    <g id="{{id}}-window-left">
      <path d="M 82 458 L 82 234 C 82 152 122 114 168 114 C 214 114 254 152 254 234 L 254 458 Z"
            fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="${STROKE.outline}" stroke-linejoin="round"/>
      <g clip-path="url(#{{id}}-win-clip)">
        <rect x="90" y="122" width="156" height="332" fill="url(#{{id}}-win-sky)"/>
        <!-- Sunlit leafy courtyard outside -->
        <circle cx="118" cy="396" r="56" fill="#A6BC60" opacity="0.72"/>
        <circle cx="206" cy="408" r="64" fill="#8FA952" opacity="0.65"/>
        <circle cx="166" cy="322" r="52" fill="#C9D87E" opacity="0.55"/>
        <!-- Climbing garden leaves behind leaded panes -->
        <path d="M 184 152 C 194 202 172 254 198 312 C 206 340 192 382 214 432" fill="none" stroke="#6E923E" stroke-width="2.4"/>
        <ellipse cx="182" cy="192" rx="14" ry="7" transform="rotate(-24 182 192)" fill="#96BC54" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
        <ellipse cx="202" cy="238" rx="14" ry="7.5" transform="rotate(24 202 238)" fill="#88AE4A" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
        <ellipse cx="176" cy="288" rx="13" ry="6.5" transform="rotate(-30 176 288)" fill="#A4C960" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
        <ellipse cx="204" cy="342" rx="15" ry="7" transform="rotate(18 204 342)" fill="#8CB24D" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
        <!-- Gothic arched upper mullions & grid -->
        <path d="M 94 244 C 116 188 148 156 168 126 C 188 156 220 188 242 244" fill="none" stroke="#B6803A" stroke-width="4.4"/>
        <line x1="142" y1="138" x2="142" y2="450" stroke="#B6803A" stroke-width="4"/>
        <line x1="194" y1="138" x2="194" y2="450" stroke="#B6803A" stroke-width="4"/>
        <line x1="94" y1="244" x2="242" y2="244" stroke="#B6803A" stroke-width="4.2"/>
        <line x1="94" y1="312" x2="242" y2="312" stroke="#B6803A" stroke-width="3.6"/>
        <line x1="94" y1="380" x2="242" y2="380" stroke="#B6803A" stroke-width="3.6"/>
        <polygon points="92,196 224,122 246,122 92,272" fill="#FFFDF2" opacity="0.28"/>
      </g>
      <path d="M 94 450 L 94 236 C 94 162 128 126 168 126 C 208 126 242 162 242 236 L 242 450 Z"
            fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Windowsill -->
      <rect x="74" y="450" width="190" height="20" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="${STROKE.outline}"/>
      <line x1="82" y1="456" x2="256" y2="456" stroke="${PALETTE.oakHighlight}" stroke-width="1.7" opacity="0.75"/>
    </g>
  </g>`,
};

const musicRoomShellOverlay: SvgAssetDef = {
  id: 'music-room-shell-overlay',
  name: 'Music room oak arch frame',
  ariaLabel: 'Carved honey-oak recital room arch frame with floral rosette crown',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

// --- Supporting assets for Music Room ---

const musicRoomWallClaret: SvgAssetDef = {
  id: 'music-room-wall-claret',
  name: 'Claret damask wallpaper',
  ariaLabel: 'Deep warm claret crimson recital wallpaper with vertical damask velvet striping',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-claret" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#912D3C"/>
      <stop offset="52%" stop-color="#762130"/>
      <stop offset="100%" stop-color="#531521"/>
    </linearGradient>
    <radialGradient id="{{id}}-lamp-wash" cx="76%" cy="38%" r="45%">
      <stop offset="0%" stop-color="#FFE6A3" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFE6A3" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-claret-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-claret)"/>
    <!-- Subtle vertical Regency brocade stripes -->
    <g fill="#5C1623" opacity="0.34">
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
        .map((i) => `<rect x="${i * 60}" y="0" width="24" height="560"/>`)
        .join('')}
    </g>
    <!-- Delicate damask filigree diamond motifs along alternating bands -->
    <g fill="#A83C4D" opacity="0.26">
      ${[0, 1, 2, 3, 4, 5, 6]
        .map((c) =>
          [0, 1, 2, 3]
            .map((r) => {
              const cx = 42 + c * 120;
              const cy = 65 + r * 135;
              return `<path d="M ${cx} ${cy - 24} Q ${cx + 14} ${cy - 8} ${cx + 18} ${cy} Q ${cx + 14} ${cy + 8} ${cx} ${cy + 24} Q ${cx - 14} ${cy + 8} ${cx - 18} ${cy} Q ${cx - 14} ${cy - 8} ${cx} ${cy - 24} Z"/>`;
            })
            .join(''),
        )
        .join('')}
    </g>
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-lamp-wash)"/>
  </g>`,
};

const musicRoomWallPeacock: SvgAssetDef = {
  id: 'music-room-wall-peacock',
  name: 'Peacock rose wallpaper',
  ariaLabel: 'Deep peacock-blue damask wallpaper painted with trailing pink and coral climbing roses',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-peacock" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0%" stop-color="#3E6E7F"/>
      <stop offset="56%" stop-color="#2D5566"/>
      <stop offset="100%" stop-color="#1D3A48"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-peacock-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-peacock)"/>
    <!-- Subtle botanical damask texture in background -->
    <g fill="#214352" opacity="0.32">
      ${[0, 1, 2, 3, 4, 5, 6, 7]
        .map((c) =>
          [0, 1, 2, 3]
            .map((r) => `<circle cx="${55 + c * 110}" cy="${70 + r * 130}" r="22"/>`)
            .join(''),
        )
        .join('')}
    </g>
    <!-- Trailing rose vine garland curving across upper peacock wall -->
    <g fill="none" stroke="#4D7856" stroke-width="3.6" stroke-linecap="round">
      <path d="M 176 26 C 236 86 286 154 358 196"/>
      <path d="M 272 96 C 350 76 426 92 496 42"/>
      <path d="M 594 34 C 674 74 748 134 834 246"/>
      <path d="M 730 108 C 788 86 824 60 854 30"/>
    </g>
    <!-- Sage rose leaves along the vine -->
    <g fill="#6E9958" stroke="${PALETTE.ink}" stroke-width="1.2">
      <ellipse cx="226" cy="86" rx="18" ry="9" transform="rotate(-35 226 86)"/>
      <ellipse cx="294" cy="144" rx="17" ry="8.5" transform="rotate(28 294 144)"/>
      <ellipse cx="364" cy="108" rx="18" ry="8.5" transform="rotate(-22 364 108)"/>
      <ellipse cx="440" cy="76" rx="16" ry="8" transform="rotate(20 440 76)"/>
      <ellipse cx="668" cy="78" rx="18" ry="9" transform="rotate(-28 668 78)"/>
      <ellipse cx="766" cy="142" rx="18" ry="9" transform="rotate(32 766 142)"/>
      <ellipse cx="812" cy="212" rx="17" ry="8.5" transform="rotate(-20 812 212)"/>
    </g>
    <!-- Hand-painted coral-pink roses across upper wall -->
    ${roseBloom(276, 108, 22, 'coral')}
    ${roseBloom(232, 60, 14, 'pink')}
    ${roseBloom(342, 168, 17, 'pink')}
    ${roseBloom(406, 86, 15, 'coral')}
    ${roseBloom(618, 48, 15, 'pink')}
    ${roseBloom(712, 98, 21, 'coral')}
    ${roseBloom(804, 176, 20, 'pink')}
    ${roseBloom(838, 266, 15, 'coral')}
  </g>`,
};

const musicRoomFloorOak: SvgAssetDef = {
  id: 'music-room-floor-oak',
  name: 'Recital oak floorboards',
  ariaLabel: 'Polished warm oak wooden floorboards with panelled skirting',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: floorPlanksMarkup(0, 22, 872, 128, '{{id}}', 'oak'),
};

const musicRoomPaintingLandscape: SvgAssetDef = {
  id: 'music-room-painting-landscape',
  name: 'Gilt pastoral landscape',
  ariaLabel: 'Ornate gold-framed pastoral painting of purple distant mountains, meadow hills, and a sunlit stream',
  viewBox: '0 0 222 140',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D7E6F5"/>
      <stop offset="55%" stop-color="#FCEAC2"/>
      <stop offset="100%" stop-color="#F7C79E"/>
    </linearGradient>
    <clipPath id="{{id}}-canvas">
      <rect x="20" y="20" width="182" height="100" rx="2"/>
    </clipPath>
  </defs>
  <g id="{{id}}-painting">
    <!-- Subtle wall shadow -->
    <rect x="8" y="10" width="208" height="124" rx="8" fill="${PALETTE.inkDark}" opacity="0.28"/>
    <!-- Ornate carved gold-leaf frame -->
    <rect x="6" y="6" width="210" height="126" rx="8" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <rect x="13" y="13" width="196" height="112" rx="4" fill="#B57E22" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <!-- Corner baroque rosettes -->
    <circle cx="12" cy="12" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <circle cx="210" cy="12" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <circle cx="12" cy="126" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <circle cx="210" cy="126" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <!-- Pastoral mountain & stream painting -->
    <g clip-path="url(#{{id}}-canvas)">
      <rect x="20" y="20" width="182" height="100" fill="url(#{{id}}-sky)"/>
      <!-- Soft sunlit clouds -->
      <ellipse cx="64" cy="44" rx="28" ry="10" fill="#FFFDF4" opacity="0.72"/>
      <ellipse cx="152" cy="40" rx="34" ry="12" fill="#FFFDF4" opacity="0.65"/>
      <!-- Distant lavender-blue mountain range -->
      <path d="M 18 82 L 54 64 L 84 74 L 128 52 L 166 72 L 204 58 L 204 100 L 18 100 Z" fill="#8C8CB4"/>
      <path d="M 18 88 Q 74 72 126 84 Q 168 74 204 86 L 204 122 L 18 122 Z" fill="#82A462"/>
      <!-- Sunlit valley stream -->
      <path d="M 124 88 C 110 96 142 106 104 122 L 74 122 C 106 106 94 96 112 88 Z" fill="#B4D7EC" opacity="0.88"/>
      <!-- Foreground darker trees -->
      <circle cx="34" cy="98" r="18" fill="#52743B"/>
      <circle cx="192" cy="100" r="18" fill="#587A3F"/>
    </g>
    <rect x="20" y="20" width="182" height="100" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8"/>
  </g>`,
};

const musicRoomCurtainVelvet: SvgAssetDef = {
  id: 'music-room-curtain-velvet',
  name: 'Claret velvet curtain',
  ariaLabel: 'Sweeping claret crimson theatrical velvet drape gathered with a braided gold tieback and tassel',
  viewBox: '0 0 242 572',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-velvet" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0%" stop-color="#761B29"/>
      <stop offset="36%" stop-color="#BA3846"/>
      <stop offset="68%" stop-color="#962333"/>
      <stop offset="100%" stop-color="#5B121E"/>
    </linearGradient>
    <linearGradient id="{{id}}-velvet-fold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4A0D17" stop-opacity="0.65"/>
      <stop offset="50%" stop-color="#E2636D" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4A0D17" stop-opacity="0.65"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-velvet-curtain">
    <!-- Soft shadow cast onto window & wall -->
    <path d="M 6 10 C 86 8 158 10 232 10 C 194 118 152 212 100 282 C 122 374 134 468 128 560 L 6 560 Z"
          fill="${PALETTE.inkDark}" opacity="0.24" transform="translate(8,6)"/>
    <!-- Lush sweeping crimson-claret velvet drape -->
    <path d="M 0 0 L 228 0 C 188 112 146 212 92 284 C 114 378 126 472 122 558 C 92 568 38 566 0 554 Z"
          fill="url(#{{id}}-velvet)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Deep sculpted velvet drapery folds -->
    <g fill="none" stroke="#51101C" stroke-width="3.2" stroke-linecap="round" opacity="0.68">
      <path d="M 38 4 C 36 102 32 192 24 282 C 30 374 36 468 34 556"/>
      <path d="M 88 4 C 78 106 66 196 46 284 C 58 378 68 472 64 558"/>
      <path d="M 142 4 C 118 110 92 198 68 286 C 84 378 96 472 94 558"/>
      <path d="M 188 4 C 156 110 116 202 82 286"/>
    </g>
    <!-- Soft warm velvet specular highlight ribs -->
    <g fill="none" stroke="#F08A92" stroke-width="2.2" stroke-linecap="round" opacity="0.38">
      <path d="M 60 12 C 54 108 46 198 34 276"/>
      <path d="M 114 12 C 98 110 78 198 56 278"/>
      <path d="M 164 12 C 138 108 104 198 76 276"/>
      <path d="M 48 310 C 56 392 60 474 58 548"/>
      <path d="M 78 310 C 88 392 94 474 92 548"/>
    </g>
    <!-- Braided golden tieback cord & plump hanging tassel -->
    <path d="M 2 246 C 36 274 72 288 102 286" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 2 246 C 36 274 72 288 102 286" fill="none" stroke="${PALETTE.brassLight}" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M 2 246 C 36 274 72 288 102 286" fill="none" stroke="#A66D18" stroke-width="2" stroke-dasharray="5 5"/>
    <!-- Hanging gold tassel -->
    <g transform="translate(88,288)">
      <line x1="0" y1="0" x2="0" y2="30" stroke="${PALETTE.brassLight}" stroke-width="4"/>
      <circle cx="0" cy="34" r="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <path d="M -8 40 L 8 40 L 14 82 C 6 88 -6 88 -14 82 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <g stroke="#9B6616" stroke-width="1.3">
        <line x1="-6" y1="44" x2="-9" y2="82"/><line x1="0" y1="44" x2="0" y2="85"/><line x1="6" y1="44" x2="9" y2="82"/>
      </g>
    </g>
  </g>`,
};

const musicRoomCurtainOpen: SvgAssetDef = {
  id: 'music-room-curtain-open',
  name: 'Sunlit open window',
  ariaLabel: 'Unobstructed sunlit music room window with a trailing potted ivy accent above the piano',
  viewBox: '0 0 242 572',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sunwash" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBE0" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFBE0" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-open-window-wash">
    <polygon points="30,60 220,60 242,420 10,420" fill="url(#{{id}}-sunwash)"/>
  </g>`,
};

const musicRoomRugPersian: SvgAssetDef = {
  id: 'music-room-rug-persian',
  name: 'Claret Persian rug',
  ariaLabel: 'Woven crimson and gold floral Persian recital rug with cream patterned border',
  viewBox: '0 0 832 112',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-rug-red" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A83842"/>
      <stop offset="55%" stop-color="#C64B52"/>
      <stop offset="100%" stop-color="#8F2832"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-persian-rug">
    <polygon points="44,14 788,14 824,104 8,104" fill="${PALETTE.inkDark}" opacity="0.25"/>
    <!-- Fringed edges -->
    <g stroke="#E9D7B5" stroke-width="2.6" stroke-linecap="round">
      <line x1="46" y1="22" x2="32" y2="22"/><line x1="40" y1="38" x2="25" y2="38"/>
      <line x1="34" y1="54" x2="18" y2="54"/><line x1="28" y1="70" x2="12" y2="70"/>
      <line x1="22" y1="86" x2="6" y2="86"/>
      <line x1="786" y1="22" x2="800" y2="22"/><line x1="792" y1="38" x2="807" y2="38"/>
      <line x1="798" y1="54" x2="814" y2="54"/><line x1="804" y1="70" x2="820" y2="70"/>
      <line x1="810" y1="86" x2="826" y2="86"/>
    </g>
    <!-- Outer cream & gold patterned border -->
    <polygon points="48,10 784,10 818,98 14,98" fill="#E9CFA0" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="62,18 770,18 798,90 34,90" fill="#465E7E" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <polygon points="78,24 754,24 776,84 56,84" fill="url(#{{id}}-rug-red)" stroke="#F3D695" stroke-width="1.6"/>
    <!-- Ornamental central floral medallions -->
    <g fill="#F3D695" opacity="0.82">
      <ellipse cx="416" cy="54" rx="82" ry="18" fill="#5D7292" stroke="#F3D695" stroke-width="1.6"/>
      <ellipse cx="416" cy="54" rx="44" ry="10" fill="#EBC57A"/>
      <circle cx="220" cy="54" r="11"/><circle cx="612" cy="54" r="11"/>
      <circle cx="136" cy="54" r="7"/><circle cx="696" cy="54" r="7"/>
    </g>
  </g>`,
};

const musicRoomRugScalloped: SvgAssetDef = {
  id: 'music-room-rug-scalloped',
  name: 'Rose scalloped rug',
  ariaLabel: 'Soft rose-pink scalloped oval woven rug with cream braided trim',
  viewBox: '0 0 832 112',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-rose-rug" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#EA98A8"/>
      <stop offset="68%" stop-color="#D47488"/>
      <stop offset="100%" stop-color="#B05368"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-scalloped-rug">
    <ellipse cx="416" cy="60" rx="398" ry="44" fill="${PALETTE.inkDark}" opacity="0.22"/>
    <!-- Cream scalloped outer ring -->
    <g fill="#F6E5C6" stroke="${PALETTE.ink}" stroke-width="1.8">
      ${Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const cx = (416 + Math.cos(a) * 366).toFixed(1);
        const cy = (56 + Math.sin(a) * 34).toFixed(1);
        return `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="13"/>`;
      }).join('')}
    </g>
    <ellipse cx="416" cy="56" rx="368" ry="37" fill="url(#{{id}}-rose-rug)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="416" cy="56" rx="328" ry="29" fill="none" stroke="#F8E7CA" stroke-width="2.2" stroke-dasharray="10 6" opacity="0.8"/>
    <ellipse cx="416" cy="56" rx="250" ry="20" fill="#EA9EAC" opacity="0.35"/>
  </g>`,
};

const musicRoomStandLamp: SvgAssetDef = {
  id: 'music-room-stand-lamp',
  name: 'Brass floor lamp and flower table',
  ariaLabel: 'Tall golden brass floor lamp with pleated cream silk shade beside a honey-oak side table with pink hydrangeas',
  viewBox: '0 0 294 530',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-shade" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#E7C278"/>
      <stop offset="42%" stop-color="#FFF5D2"/>
      <stop offset="78%" stop-color="#FCE5A8"/>
      <stop offset="100%" stop-color="#CFA457"/>
    </linearGradient>
    <radialGradient id="{{id}}-lamp-glow" cx="50%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#FFF7CA" stop-opacity="0.42"/>
      <stop offset="50%" stop-color="#FFE082" stop-opacity="0.14"/>
      <stop offset="78%" stop-color="#FFE082" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE082" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-hydrangea-pink" cx="42%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFD4E0"/>
      <stop offset="56%" stop-color="#E982A2"/>
      <stop offset="100%" stop-color="#B84F72"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-lamp-and-table">
    <!-- Warm floor lamp glow aura (kept safely inside viewBox with smooth radial fade) -->
    <circle cx="94" cy="105" r="88" fill="url(#{{id}}-lamp-glow)"/>

    <!-- Tall gleaming turned-brass floor lamp -->
    <g id="{{id}}-floor-lamp">
      ${castShadowEllipse(94, 510, 42, 9, 0.25)}
      <!-- Domed brass base -->
      <ellipse cx="94" cy="508" rx="38" ry="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 66 504 C 72 486 116 486 122 504 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Turned slender brass column -->
      <rect x="88" y="152" width="12" height="338" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="94" cy="212" r="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="94" cy="466" r="11" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Top brass finial -->
      <circle cx="94" cy="24" r="6" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- Pleated cream silk bell lampshade -->
      <path d="M 52 34 C 76 28 112 28 136 34 L 166 144 C 122 154 66 154 22 144 Z"
            fill="url(#{{id}}-shade)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Delicate vertical silk pleat seams -->
      <g stroke="#C6994A" stroke-width="1.3" opacity="0.68">
        <line x1="66" y1="34" x2="46" y2="146"/><line x1="80" y1="33" x2="70" y2="149"/>
        <line x1="94" y1="32" x2="94" y2="150"/><line x1="108" y1="33" x2="118" y2="149"/>
        <line x1="122" y1="34" x2="142" y2="146"/>
      </g>
      <!-- Scalloped braided gold shade trim -->
      <path d="M 22 144 C 66 154 122 154 166 144" fill="none" stroke="${PALETTE.brassMid}" stroke-width="5"/>
      <path d="M 22 144 C 66 154 122 154 166 144" fill="none" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>

    <!-- Honey-oak side table (top flush at local y=330 -> room y=480 for Gramophone compatibility!) -->
    <g id="{{id}}-flower-table">
      ${castShadowEllipse(208, 514, 72, 10, 0.25)}
      <!-- Rear legs -->
      <rect x="148" y="346" width="11" height="156" rx="2" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="262" y="346" width="11" height="156" rx="2" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Lower wooden stretcher shelf -->
      <rect x="144" y="454" width="134" height="11" rx="2" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Front legs -->
      <rect x="134" y="348" width="13" height="164" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="272" y="348" width="13" height="164" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Apron & flat tabletop at local y=330 (room y=480) -->
      <rect x="134" y="340" width="150" height="22" rx="2" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="124" y="328" width="168" height="15" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <line x1="132" y1="334" x2="284" y2="334" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.75"/>

      <!-- Blue-and-white porcelain vase with pink hydrangea bouquet tucked on right edge -->
      <g transform="translate(216,204)">
        <!-- Lush green leaves -->
        <ellipse cx="14" cy="64" rx="22" ry="10" transform="rotate(-24 14 64)" fill="#628C3C" stroke="${PALETTE.ink}" stroke-width="1.5"/>
        <ellipse cx="58" cy="62" rx="22" ry="10" transform="rotate(24 58 62)" fill="#749E48" stroke="${PALETTE.ink}" stroke-width="1.5"/>
        <!-- Pink hydrangea cluster -->
        <circle cx="18" cy="36" r="24" fill="url(#{{id}}-hydrangea-pink)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
        <circle cx="54" cy="34" r="26" fill="url(#{{id}}-hydrangea-pink)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
        <circle cx="38" cy="14" r="24" fill="#F8A8BE" stroke="${PALETTE.ink}" stroke-width="1.8"/>
        <circle cx="32" cy="10" r="6" fill="#FFE0EA" opacity="0.72"/>
        <circle cx="56" cy="28" r="6.5" fill="#FFE0EA" opacity="0.7"/>
        <circle cx="14" cy="32" r="5.5" fill="#FFE0EA" opacity="0.7"/>
        <!-- Rounded ceramic vase resting at local y=124 (tabletop y=328) -->
        <path d="M 22 72 L 50 72 C 62 84 62 110 48 124 L 24 124 C 10 110 10 84 22 72 Z"
              fill="#F7F1E4" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="36" cy="98" r="9" fill="none" stroke="#4D70A8" stroke-width="2.4" opacity="0.82"/>
        <circle cx="36" cy="98" r="3.5" fill="#4D70A8" opacity="0.82"/>
      </g>
    </g>
  </g>`,
};

const musicRoomStandCabinet: SvgAssetDef = {
  id: 'music-room-stand-cabinet',
  name: 'Honey-oak record cabinet',
  ariaLabel: 'Honey-oak wooden turntable cabinet with colourful vinyl records in an open crate and pink rose vase',
  viewBox: '0 0 294 530',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-record-cabinet">
    ${castShadowEllipse(164, 514, 122, 13, 0.26)}

    <!-- Blue-and-white ceramic vase of pink roses on far-left corner of cabinet -->
    <g transform="translate(26,204)">
      <ellipse cx="14" cy="64" rx="18" ry="8.5" transform="rotate(-28 14 64)" fill="#628C3C" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <ellipse cx="60" cy="62" rx="18" ry="8.5" transform="rotate(28 60 62)" fill="#749E48" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      ${roseBloom(20, 44, 15, 'pink')}
      ${roseBloom(54, 42, 15, 'coral')}
      ${roseBloom(38, 22, 16, 'pink')}
      ${roseBloom(16, 26, 12, 'coral')}
      ${roseBloom(58, 26, 12, 'pink')}
      <path d="M 22 72 L 50 72 C 62 84 62 110 48 124 L 24 124 C 10 110 10 84 22 72 Z"
            fill="#F7F1E4" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 24 94 Q 36 84 48 94 Q 36 112 24 94 Z" fill="#4D70A8" opacity="0.8"/>
    </g>

    <!-- Honey-oak wooden turntable & vinyl cabinet (flat tabletop at local y=330 -> room y=480!) -->
    <g id="{{id}}-cabinet-body">
      <!-- Short wooden cabinet feet -->
      <rect x="34" y="486" width="18" height="28" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="258" y="486" width="18" height="28" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Main oak cabinet carcass -->
      <rect x="28" y="342" width="254" height="154" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Overhanging bevelled tabletop at y=328 (room y=480) -->
      <rect x="18" y="328" width="272" height="16" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <line x1="26" y1="334" x2="282" y2="334" stroke="${PALETTE.oakHighlight}" stroke-width="1.8" opacity="0.78"/>

      <!-- Left open vinyl record bay with colourful LP sleeves inside wooden crate -->
      <rect x="44" y="356" width="128" height="126" rx="3" fill="#5A3418" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Colourful vinyl album spines/jackets -->
      <g stroke="${PALETTE.ink}" stroke-width="1.6">
        <rect x="54" y="370" width="22" height="72" rx="2" fill="#5278B0"/>
        <rect x="74" y="366" width="24" height="76" rx="2" fill="#8C64A6"/>
        <rect x="96" y="372" width="24" height="70" rx="2" fill="#DF6B63"/>
        <rect x="118" y="368" width="24" height="74" rx="2" fill="#E8B952"/>
        <rect x="140" y="374" width="22" height="68" rx="2" fill="#63988E"/>
      </g>
      <!-- Wooden record crate front box with cutout handle -->
      <rect x="48" y="424" width="120" height="54" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="86" y="440" width="44" height="11" rx="5" fill="#683D1B" stroke="${PALETTE.ink}" stroke-width="1.5"/>

      <!-- Right panelled cabinet door with brass knob -->
      <rect x="184" y="356" width="84" height="126" rx="3" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="194" y="366" width="64" height="106" rx="2" fill="none" stroke="${PALETTE.oakShadow}" stroke-width="1.8"/>
      <circle cx="198" cy="418" r="6" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>
  </g>`,
};

// --- 6 Canonical Pair Cutouts (matching contracts/art.json & 12-Music-Room.png) ---

function pianoKeyboardMarkup(x: number, y: number, w: number, h: number): string {
  const whiteCount = 22;
  const kw = w / whiteCount;
  const lines: string[] = [];
  const blacks: string[] = [];
  for (let i = 1; i < whiteCount; i++) {
    const kx = (x + i * kw).toFixed(1);
    lines.push(`<line x1="${kx}" y1="${y}" x2="${kx}" y2="${y + h}" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>`);
  }
  for (let i = 0; i < whiteCount - 1; i++) {
    const mod = i % 7;
    if (mod !== 2 && mod !== 6) {
      const bx = (x + (i + 0.65) * kw).toFixed(1);
      blacks.push(
        `<rect x="${bx}" y="${y}" width="${(kw * 0.68).toFixed(1)}" height="${(h * 0.62).toFixed(1)}" rx="1" fill="#2A1F22"/>`,
      );
    }
  }
  return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#FFFDF4" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    ${lines.join('')}
    ${blacks.join('')}
  </g>`;
}

const musicRoomInstrumentA: SvgAssetDef = {
  id: 'music-room-instrument-a',
  name: 'Black grand piano',
  ariaLabel: 'Gleaming lacquered black baby grand piano with open propped lid, illuminated sheet music, and brass pedal lyre',
  viewBox: '0 0 540 455',
  anchor: { x: 240, y: 440 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-ebony" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#4A4246"/>
      <stop offset="38%" stop-color="#292328"/>
      <stop offset="100%" stop-color="#141115"/>
    </linearGradient>
    <linearGradient id="{{id}}-lid-inner" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#8B5A32"/>
      <stop offset="55%" stop-color="#58341B"/>
      <stop offset="100%" stop-color="#331D10"/>
    </linearGradient>
    <linearGradient id="{{id}}-sheen" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.36"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-grand-piano">
    ${castShadowEllipse(266, 440, 218, 17, 0.28)}

    <!-- Brass pedal lyre & 3 foot pedals beneath rim -->
    <g id="{{id}}-pedals">
      <rect x="220" y="330" width="9" height="82" fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <rect x="256" y="330" width="9" height="82" fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <line x1="234" y1="336" x2="234" y2="412" stroke="${PALETTE.brassMid}" stroke-width="2.2"/>
      <line x1="242" y1="336" x2="242" y2="412" stroke="${PALETTE.brassMid}" stroke-width="2.2"/>
      <line x1="250" y1="336" x2="250" y2="412" stroke="${PALETTE.brassMid}" stroke-width="2.2"/>
      <rect x="212" y="408" width="60" height="14" rx="3" fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <ellipse cx="228" cy="417" rx="6.5" ry="3.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
      <ellipse cx="242" cy="418" rx="6.5" ry="3.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
      <ellipse cx="256" cy="417" rx="6.5" ry="3.5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    </g>

    <!-- Back right curved tail leg -->
    <g id="{{id}}-back-leg">
      <path d="M 432 292 L 456 292 L 450 402 L 438 402 Z" fill="#1D181C" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      <circle cx="444" cy="406" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>

    <!-- Propped-open sweeping black grand piano lid & warm inner wood -->
    <g id="{{id}}-lid">
      <path d="M 96 220 C 160 156 238 82 324 24 C 350 18 378 36 392 70 C 414 106 462 114 486 154 C 492 174 470 198 424 224 Z"
            fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Warm lacquered amber inner underside of open lid -->
      <path d="M 118 214 C 180 154 252 88 326 38 C 350 38 372 54 384 82 C 402 114 446 122 468 156 C 464 176 436 196 396 218 Z"
            fill="url(#{{id}}-lid-inner)" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
      <!-- Golden interior harp soundboard glint & strings -->
      <path d="M 136 220 L 424 220 C 452 204 468 188 468 176 L 346 176 L 146 206 Z" fill="#9E7630" opacity="0.65"/>
      <g stroke="${PALETTE.brassLight}" stroke-width="1.1" opacity="0.72">
        <line x1="202" y1="214" x2="386" y2="188"/><line x1="234" y1="214" x2="412" y2="194"/><line x1="268" y1="214" x2="432" y2="202"/>
      </g>
      <!-- Slender brass lid prop stick -->
      <line x1="364" y1="220" x2="342" y2="48" stroke="${PALETTE.inkDark}" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="364" y1="220" x2="342" y2="48" stroke="${PALETTE.brassLight}" stroke-width="2.6" stroke-linecap="round"/>
    </g>

    <!-- Main sweeping baby grand piano rim case -->
    <g id="{{id}}-case">
      <path d="M 46 226 L 468 220 C 482 220 490 232 490 248 L 486 306 C 460 326 420 334 384 334 L 352 334 L 352 342 L 46 342 Z"
            fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Lacquer highlight band across case rim -->
      <path d="M 52 234 L 478 228 L 478 250 L 52 256 Z" fill="url(#{{id}}-sheen)"/>
      <!-- Fallboard & recessed keybed (aligned so keyboard sits at local y=282..302, center x=196!) -->
      <rect x="42" y="264" width="314" height="52" rx="4" fill="#231D22" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
      <!-- Gold fallboard emblem -->
      <line x1="172" y1="274" x2="220" y2="274" stroke="${PALETTE.brassLight}" stroke-width="2" opacity="0.85"/>
      <!-- Ivory & ebony keyboard at canonical height y=282..302 -->
      ${pianoKeyboardMarkup(54, 282, 286, 22)}
      <!-- Polished front lip below keyboard -->
      <rect x="40" y="304" width="318" height="22" rx="3" fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="2"/>
    </g>

    <!-- Open illuminated sheet music on grand music desk -->
    <g id="{{id}}-sheet-music" transform="translate(132,146)">
      <path d="M 0 74 L 18 8 L 72 12 L 126 8 L 144 74 C 108 68 88 70 72 78 C 56 70 36 68 0 74 Z"
            fill="#FFF9E6" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="72" y1="12" x2="72" y2="78" stroke="${PALETTE.inkSoft}" stroke-width="1.6"/>
      <!-- Musical staff lines & notes -->
      <g stroke="${PALETTE.inkSoft}" stroke-width="1" opacity="0.7">
        <line x1="22" y1="24" x2="62" y2="24"/><line x1="20" y1="32" x2="62" y2="32"/><line x1="18" y1="40" x2="62" y2="40"/>
        <line x1="16" y1="52" x2="62" y2="52"/><line x1="14" y1="60" x2="62" y2="60"/>
        <line x1="82" y1="24" x2="122" y2="24"/><line x1="82" y1="32" x2="124" y2="32"/><line x1="82" y1="40" x2="126" y2="40"/>
        <line x1="82" y1="52" x2="128" y2="52"/><line x1="82" y1="60" x2="130" y2="60"/>
      </g>
      <g fill="${PALETTE.ink}">
        <circle cx="32" cy="28" r="2.2"/><circle cx="46" cy="36" r="2.2"/><circle cx="94" cy="30" r="2.2"/><circle cx="110" cy="56" r="2.2"/>
      </g>
    </g>

    <!-- Two front turned ebony legs with brass ferrules & casters -->
    <g id="{{id}}-front-legs">
      <!-- Left leg -->
      <path d="M 78 326 L 108 326 L 100 426 L 86 426 Z" fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
      <rect x="75" y="330" width="36" height="12" rx="3" fill="#3C353A" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <circle cx="93" cy="432" r="8.5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Right front leg -->
      <path d="M 332 326 L 364 326 L 356 428 L 340 428 Z" fill="url(#{{id}}-ebony)" stroke="${PALETTE.inkDark}" stroke-width="2.2"/>
      <rect x="329" y="330" width="38" height="12" rx="3" fill="#3C353A" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <circle cx="348" cy="434" r="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>
  </g>`,
};

const musicRoomInstrumentB: SvgAssetDef = {
  id: 'music-room-instrument-b',
  name: 'Painted upright piano',
  ariaLabel: 'Sage-olive painted wooden upright piano decorated with hand-painted gold leaf scrolls and three brass pedals',
  viewBox: '0 0 540 455',
  anchor: { x: 240, y: 440 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-sage-wood" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#90A96A"/>
      <stop offset="52%" stop-color="#738D52"/>
      <stop offset="100%" stop-color="#536B3B"/>
    </linearGradient>
    <linearGradient id="{{id}}-sage-dark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6A834A"/>
      <stop offset="100%" stop-color="#455B30"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-upright-piano">
    ${castShadowEllipse(200, 440, 186, 15, 0.26)}

    <!-- Potted trailing ivy & vintage songbooks perched cheerfully on top of upright piano -->
    <g id="{{id}}-top-decor">
      <!-- Songbooks on right top -->
      <rect x="272" y="54" width="16" height="58" rx="2" fill="#C44B41" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <rect x="290" y="48" width="18" height="64" rx="2" fill="#4F73A6" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <rect x="310" y="58" width="16" height="54" rx="2" fill="#D99B3E" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- Blue-white pot with trailing green ivy on left top -->
      <path d="M 96 74 L 138 74 C 144 90 140 106 130 112 L 104 112 C 94 106 90 90 96 74 Z" fill="#F7F1E4" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="117" cy="94" r="6.5" fill="none" stroke="#4D70A8" stroke-width="2"/>
      <g fill="#7CA848" stroke="${PALETTE.ink}" stroke-width="1.3">
        <ellipse cx="90" cy="64" rx="14" ry="7" transform="rotate(-28 90 64)"/>
        <ellipse cx="116" cy="54" rx="15" ry="7.5" transform="rotate(8 116 54)"/>
        <ellipse cx="144" cy="62" rx="14" ry="7" transform="rotate(26 144 62)"/>
        <ellipse cx="78" cy="86" rx="12" ry="6" transform="rotate(-48 78 86)"/>
        <ellipse cx="76" cy="112" rx="11" ry="5.5" transform="rotate(-35 76 112)"/>
      </g>
    </g>

    <!-- Main painted sage-green upright piano cabinet (keyboard aligned to EXACT SAME y=282..302, center x=196!) -->
    <g id="{{id}}-cabinet">
      <!-- Base plinth & side cheeks -->
      <rect x="34" y="122" width="332" height="314" rx="5" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
      <!-- Moulded overhanging top cornice -->
      <rect x="24" y="110" width="352" height="18" rx="4" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <line x1="34" y1="116" x2="366" y2="116" stroke="#C0D59C" stroke-width="1.8" opacity="0.72"/>

      <!-- Upper framed front panel with hand-painted golden leaf scroll frieze -->
      <rect x="52" y="138" width="296" height="122" rx="4" fill="url(#{{id}}-sage-dark)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="60" y="146" width="280" height="106" rx="3" fill="url(#{{id}}-sage-wood)" stroke="#42582C" stroke-width="1.4"/>
      <!-- Painted golden botanical scroll motif matching 12-Music-Room.png -->
      <g fill="#F2CC6E" stroke="#7A5B1F" stroke-width="1.3" stroke-linejoin="round">
        <path d="M 200 184 C 192 168 196 156 200 150 C 204 156 208 168 200 184 Z"/>
        <path d="M 196 184 C 172 178 148 164 120 172 C 142 184 166 190 196 188 Z"/>
        <path d="M 204 184 C 228 178 252 164 280 172 C 258 184 234 190 204 188 Z"/>
        <path d="M 188 190 C 166 196 146 212 126 206 C 144 194 166 188 188 190 Z"/>
        <path d="M 212 190 C 234 196 254 212 274 206 C 256 194 234 188 212 190 Z"/>
        <circle cx="104" cy="186" r="4.5"/><circle cx="296" cy="186" r="4.5"/>
      </g>

      <!-- Open sheet music on upright music ledge -->
      <g transform="translate(142,202)">
        <path d="M 0 64 L 6 8 L 58 11 L 110 8 L 116 64 C 86 60 68 62 58 68 C 48 62 30 60 0 64 Z"
              fill="#FFF9E6" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="58" y1="11" x2="58" y2="68" stroke="${PALETTE.inkSoft}" stroke-width="1.4"/>
        <g stroke="${PALETTE.inkSoft}" stroke-width="0.9" opacity="0.65">
          <line x1="12" y1="22" x2="50" y2="22"/><line x1="12" y1="30" x2="50" y2="30"/><line x1="12" y1="38" x2="50" y2="38"/>
          <line x1="12" y1="48" x2="50" y2="48"/><line x1="66" y1="22" x2="104" y2="22"/><line x1="66" y1="30" x2="104" y2="30"/>
          <line x1="66" y1="38" x2="104" y2="38"/><line x1="66" y1="48" x2="104" y2="48"/>
        </g>
      </g>

      <!-- Keybed & ivory-ebony keyboard at EXACT SAME canonical height y=282..304, center x=197! -->
      <rect x="26" y="274" width="348" height="44" rx="4" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      ${pianoKeyboardMarkup(54, 282, 286, 22)}
      <line x1="34" y1="310" x2="366" y2="310" stroke="#42582C" stroke-width="2"/>

      <!-- Carved upright side pilasters & lower recessed knee panel -->
      <rect x="34" y="318" width="26" height="118" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="340" y="318" width="26" height="118" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="74" y="330" width="252" height="88" rx="3" fill="url(#{{id}}-sage-dark)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Baseboard feet -->
      <rect x="28" y="424" width="42" height="16" rx="3" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="330" y="424" width="42" height="16" rx="3" fill="url(#{{id}}-sage-wood)" stroke="${PALETTE.ink}" stroke-width="2"/>

      <!-- Three gleaming brass upright foot pedals -->
      <g id="{{id}}-pedals">
        <path d="M 172 412 L 180 412 L 178 430 C 178 435 168 435 168 430 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
        <path d="M 196 412 L 204 412 L 204 430 C 204 435 196 435 196 430 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
        <path d="M 220 412 L 228 412 L 232 430 C 232 435 222 435 222 430 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      </g>
    </g>
  </g>`,
};

const musicRoomStoolA: SvgAssetDef = {
  id: 'music-room-stool-a',
  name: 'Burgundy stool',
  ariaLabel: 'Upholstered deep burgundy tufted velvet piano stool with brass stud trim and turned oak legs',
  viewBox: '0 0 220 162',
  anchor: { x: 110, y: 148 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-burgundy" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#D9535E"/>
      <stop offset="48%" stop-color="#B02C39"/>
      <stop offset="100%" stop-color="#751822"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-burgundy-stool">
    ${castShadowEllipse(110, 150, 90, 10, 0.25)}
    <!-- Back turned legs -->
    <rect x="46" y="70" width="13" height="68" rx="4" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="161" y="70" width="13" height="68" rx="4" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Front turned honey-oak legs with brass ferrules -->
    <path d="M 28 70 L 46 70 L 42 146 L 32 146 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="37" cy="90" r="9" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="32" y="138" width="10" height="10" rx="2" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>

    <path d="M 174 70 L 192 70 L 188 146 L 178 146 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="183" cy="90" r="9" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="178" y="138" width="10" height="10" rx="2" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>

    <!-- Wooden stool apron -->
    <rect x="26" y="60" width="168" height="16" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Plump tufted burgundy velvet seat cushion -->
    <path d="M 20 56 C 18 32 34 18 56 18 L 164 18 C 186 18 202 32 200 56 C 200 66 188 68 176 68 L 44 68 C 32 68 20 66 20 56 Z"
          fill="url(#{{id}}-burgundy)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Deep button tufting dimples & creases -->
    <g stroke="#68141E" stroke-width="1.4" opacity="0.72" fill="none">
      <path d="M 42 26 Q 60 38 78 26 M 78 26 Q 110 42 142 26 M 142 26 Q 160 38 178 26"/>
      <path d="M 60 38 L 48 56 M 60 38 L 76 56 M 110 38 L 94 56 M 110 38 L 126 56 M 160 38 L 144 56 M 160 38 L 172 56"/>
    </g>
    <circle cx="60" cy="38" r="3.6" fill="#7D1824" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="110" cy="38" r="3.6" fill="#7D1824" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <circle cx="160" cy="38" r="3.6" fill="#7D1824" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    <!-- Brass upholstery nailhead studs along lower edge -->
    <g fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="0.9">
      ${[32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 190]
        .map((x) => `<circle cx="${x}" cy="64" r="2.6"/>`)
        .join('')}
    </g>
  </g>`,
};

const musicRoomStoolB: SvgAssetDef = {
  id: 'music-room-stool-b',
  name: 'Plaid stool',
  ariaLabel: 'Cosy tartan plaid upholstered piano bench in cream, sage green, and terracotta with turned wooden legs',
  viewBox: '0 0 220 162',
  anchor: { x: 110, y: 148 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <clipPath id="{{id}}-cushion-clip">
      <path d="M 20 56 C 18 30 34 16 56 16 L 164 16 C 186 16 202 30 200 56 C 200 68 188 72 176 72 L 44 72 C 32 72 20 68 20 56 Z"/>
    </clipPath>
    <linearGradient id="{{id}}-plaid-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF5" stop-opacity="0.22"/>
      <stop offset="65%" stop-color="#4B3022" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#4B3022" stop-opacity="0.26"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-plaid-stool">
    ${castShadowEllipse(110, 150, 90, 10, 0.25)}
    <!-- Back turned legs -->
    <rect x="46" y="72" width="13" height="66" rx="4" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <rect x="161" y="72" width="13" height="66" rx="4" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Front turned honey-oak legs -->
    <path d="M 28 72 L 46 72 L 42 148 L 32 148 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="37" cy="92" r="9" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <path d="M 174 72 L 192 72 L 188 148 L 178 148 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="183" cy="92" r="9" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Woven cream, sage, and soft terracotta tartan-plaid seat cushion -->
    <g clip-path="url(#{{id}}-cushion-clip)">
      <rect x="16" y="14" width="188" height="62" fill="#F2E4C8"/>
      <!-- Vertical plaid woven bands -->
      <rect x="34" y="14" width="18" height="62" fill="#9BB07C" opacity="0.68"/>
      <rect x="74" y="14" width="16" height="62" fill="#CD7267" opacity="0.58"/>
      <rect x="112" y="14" width="18" height="62" fill="#9BB07C" opacity="0.68"/>
      <rect x="154" y="14" width="16" height="62" fill="#CD7267" opacity="0.58"/>
      <!-- Horizontal plaid woven bands -->
      <rect x="16" y="24" width="188" height="14" fill="#CD7267" opacity="0.45"/>
      <rect x="16" y="48" width="188" height="14" fill="#89A06B" opacity="0.52"/>
      <!-- Crisp tartan accent lines -->
      <g stroke="#5D4232" stroke-width="1" opacity="0.38">
        <line x1="43" y1="14" x2="43" y2="76"/><line x1="82" y1="14" x2="82" y2="76"/>
        <line x1="121" y1="14" x2="121" y2="76"/><line x1="162" y1="14" x2="162" y2="76"/>
        <line x1="16" y1="31" x2="204" y2="31"/><line x1="16" y1="55" x2="204" y2="55"/>
      </g>
      <rect x="16" y="14" width="188" height="62" fill="url(#{{id}}-plaid-shade)"/>
    </g>
    <!-- Piped cushion outline -->
    <path d="M 20 56 C 18 30 34 16 56 16 L 164 16 C 186 16 202 30 200 56 C 200 68 188 72 176 72 L 44 72 C 32 72 20 68 20 56 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 24 62 L 196 62" stroke="${PALETTE.ink}" stroke-width="1.5" opacity="0.6"/>
  </g>`,
};

const musicRoomSideA: SvgAssetDef = {
  id: 'music-room-side-a',
  name: 'Violin and bow',
  ariaLabel: 'Varnished amber wooden acoustic violin with bow resting upright on a folding wooden A-frame stand',
  viewBox: '0 0 180 340',
  anchor: { x: 90, y: 320 },
  subAnchorKey: 'ground',
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-spruce" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F1B052"/>
      <stop offset="48%" stop-color="#D47E2A"/>
      <stop offset="100%" stop-color="#8C4514"/>
    </linearGradient>
    <linearGradient id="{{id}}-stand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8B5A32"/>
      <stop offset="50%" stop-color="#B07A48"/>
      <stop offset="100%" stop-color="#5A3418"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-violin-and-stand">
    ${castShadowEllipse(90, 322, 62, 11, 0.25)}

    <!-- Folding wooden A-frame violin floor stand -->
    <g id="{{id}}-stand-group">
      <path d="M 52 320 L 82 224 L 94 224 L 66 320 Z" fill="url(#{{id}}-stand)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 136 320 L 106 224 L 94 224 L 122 320 Z" fill="url(#{{id}}-stand)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Curved wooden cradle arms -->
      <path d="M 46 270 C 66 292 122 292 142 270" fill="none" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 46 270 C 66 292 122 292 142 270" fill="none" stroke="#9B663A" stroke-width="6.5" stroke-linecap="round"/>
    </g>

    <!-- Horsehair wooden violin bow leaning gracefully beside neck -->
    <g id="{{id}}-bow" transform="rotate(7 114 175)">
      <line x1="120" y1="22" x2="112" y2="306" stroke="${PALETTE.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="120" y1="22" x2="112" y2="306" stroke="#A65E2A" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="115" y1="26" x2="108" y2="294" stroke="#FAF2DE" stroke-width="1.5"/>
      <rect x="106" y="290" width="9" height="16" rx="2" fill="#2A1F22" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    </g>

    <!-- Varnished acoustic violin body -->
    <g id="{{id}}-violin" transform="rotate(6 90 165)">
      <!-- Scroll & pegbox -->
      <circle cx="90" cy="24" r="10" fill="#B56522" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="90" cy="24" r="4" fill="#6E3510"/>
      <rect x="83" y="32" width="14" height="36" rx="3" fill="#8C4818" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Four ebony tuning pegs -->
      <g stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linecap="round">
        <line x1="72" y1="42" x2="83" y2="42"/><line x1="97" y1="46" x2="108" y2="46"/>
        <line x1="72" y1="54" x2="83" y2="54"/><line x1="97" y1="58" x2="108" y2="58"/>
      </g>
      <circle cx="71" cy="42" r="3" fill="#2A1F22"/><circle cx="109" cy="46" r="3" fill="#2A1F22"/>
      <circle cx="71" cy="54" r="3" fill="#2A1F22"/><circle cx="109" cy="58" r="3" fill="#2A1F22"/>

      <!-- Graceful hourglass violin body -->
      <path d="M 90 118 C 66 118 48 134 50 158 C 52 174 64 182 62 192 C 60 202 44 210 40 232 C 36 266 58 292 90 292 C 122 292 144 266 140 232 C 136 210 120 202 118 192 C 116 182 128 174 130 158 C 132 134 114 118 90 118 Z"
            fill="url(#{{id}}-spruce)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Purfling inner contour & varnish gleam -->
      <path d="M 90 124 C 70 124 56 138 58 158 C 60 172 70 180 68 192 C 66 204 52 212 48 232 C 44 262 64 284 90 284 C 116 284 136 262 132 232 C 128 212 114 204 112 192 C 110 180 120 172 122 158 C 124 138 110 124 90 124 Z"
            fill="none" stroke="#6E3510" stroke-width="1.1" opacity="0.65"/>
      <ellipse cx="110" cy="242" rx="14" ry="26" fill="#FFE2A4" opacity="0.22"/>

      <!-- Carved dark f-holes -->
      <path d="M 68 196 C 64 208 62 222 58 234" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 112 196 C 116 208 118 222 122 234" fill="none" stroke="${PALETTE.inkDark}" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Ebony neck & fingerboard -->
      <polygon points="84,66 96,66 99,182 81,182" fill="#2A1F22" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
      <!-- Maple bridge -->
      <rect x="75" y="216" width="30" height="6" rx="1.5" fill="#F2D196" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <!-- Ebony tailpiece & chinrest -->
      <polygon points="82,234 98,234 94,284 86,284" fill="#2A1F22" stroke="${PALETTE.inkDark}" stroke-width="1.5"/>
      <ellipse cx="64" cy="272" rx="18" ry="11" transform="rotate(18 64 272)" fill="#382524" stroke="${PALETTE.inkDark}" stroke-width="1.6"/>
      <!-- Four fine steel strings -->
      <g stroke="#F8F2DC" stroke-width="0.9" opacity="0.88">
        <line x1="86" y1="64" x2="85" y2="236"/><line x1="89" y1="64" x2="88.5" y2="236"/>
        <line x1="91" y1="64" x2="91.5" y2="236"/><line x1="94" y1="64" x2="95" y2="236"/>
      </g>
    </g>
  </g>`,
};

const musicRoomSideB: SvgAssetDef = {
  id: 'music-room-side-b',
  name: 'Gramophone',
  ariaLabel: 'Vintage honey-oak turntable gramophone with fluted gleaming brass horn and black vinyl record',
  viewBox: '0 0 220 260',
  anchor: { x: 110, y: 244 },
  subAnchorKey: 'tabletop',
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-horn-mouth" cx="42%" cy="42%" r="58%">
      <stop offset="0%" stop-color="#8B5A14"/>
      <stop offset="46%" stop-color="#D79F32"/>
      <stop offset="82%" stop-color="#FBE289"/>
      <stop offset="100%" stop-color="#C28822"/>
    </radialGradient>
    <linearGradient id="{{id}}-horn-neck" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF0A8"/>
      <stop offset="52%" stop-color="#E0AA38"/>
      <stop offset="100%" stop-color="#8C5B14"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-gramophone">
    ${castShadowEllipse(112, 244, 88, 10, 0.25)}

    <!-- Honey-oak wooden gramophone plinth box with drawer & brass knob -->
    <g id="{{id}}-base-box">
      <rect x="28" y="182" width="160" height="58" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Stepped oak cornice & bottom base -->
      <rect x="22" y="172" width="172" height="14" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <rect x="22" y="234" width="172" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <!-- Recessed front drawer panel with brass pull knob -->
      <rect x="44" y="194" width="128" height="32" rx="2" fill="${PALETTE.oakMid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="108" cy="210" r="6.5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    </g>

    <!-- Spinning black vinyl record on brass turntable platter -->
    <g id="{{id}}-turntable">
      <ellipse cx="106" cy="172" rx="64" ry="15" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="106" cy="167" rx="58" ry="13" fill="#2A2730" stroke="${PALETTE.inkDark}" stroke-width="2"/>
      <!-- Subtle vinyl grooves -->
      <ellipse cx="106" cy="167" rx="46" ry="9.5" fill="none" stroke="#585464" stroke-width="1" opacity="0.65"/>
      <ellipse cx="106" cy="167" rx="34" ry="6.5" fill="none" stroke="#585464" stroke-width="1" opacity="0.65"/>
      <!-- Golden centre record label & spindle -->
      <ellipse cx="106" cy="167" rx="18" ry="4.5" fill="#E8B852" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="106" cy="166" r="2.6" fill="${PALETTE.inkDark}"/>
    </g>

    <!-- Curved brass support arm & reproducer needle resting on record -->
    <g id="{{id}}-tonearm">
      <path d="M 176 172 L 176 132 C 176 118 164 112 150 120" fill="none" stroke="${PALETTE.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 176 172 L 176 132 C 176 118 164 112 150 120" fill="none" stroke="url(#{{id}}-horn-neck)" stroke-width="6" stroke-linecap="round"/>
      <path d="M 164 148 L 138 164" stroke="${PALETTE.ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 164 148 L 138 164" stroke="${PALETTE.brassLight}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="136" cy="165" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>

    <!-- Fluted morning-glory golden brass gramophone horn -->
    <g id="{{id}}-horn">
      <!-- Tapered curved brass horn bell & elbow -->
      <path d="M 168 122 C 182 104 186 78 166 56 C 144 30 96 14 66 36 C 48 56 48 92 72 114 C 96 130 132 128 168 122 Z"
            fill="url(#{{id}}-horn-neck)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Scalloped flared morning-glory bell opening -->
      <path d="M 74 28 C 94 14 124 22 138 42 C 154 64 150 96 132 114 C 110 132 76 128 58 106 C 42 84 48 44 74 28 Z"
            fill="url(#{{id}}-horn-mouth)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Radial scalloped flute ridges inside the horn mouth -->
      <g stroke="#8E5C15" stroke-width="1.6" opacity="0.72">
        <line x1="104" y1="74" x2="72" y2="34"/>
        <line x1="104" y1="74" x2="108" y2="24"/>
        <line x1="104" y1="74" x2="138" y2="48"/>
        <line x1="104" y1="74" x2="144" y2="86"/>
        <line x1="104" y1="74" x2="118" y2="118"/>
        <line x1="104" y1="74" x2="76" y2="114"/>
        <line x1="104" y1="74" x2="54" y2="82"/>
      </g>
      <!-- Deep dark acoustic throat at center of horn -->
      <ellipse cx="106" cy="76" rx="16" ry="18" transform="rotate(-18 106 76)" fill="#5B350B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- Specular highlight glint on upper rim -->
      <path d="M 82 28 C 96 22 114 26 124 36" fill="none" stroke="#FFFCE0" stroke-width="3" opacity="0.75" stroke-linecap="round"/>
    </g>
  </g>`,
};

export const musicRoomArt: RoomArtDefinition = {
  roomId: 'music-room',
  name: 'Music Room',
  storey: 4,
  column: 'Right',
  family: 'Creative',
  lookNames: ['Velvet Recital', 'The Record Club'],
  shell: musicRoomShell,
  shellOverlay: musicRoomShellOverlay,
  supportingAssets: [
    musicRoomWallClaret,
    musicRoomWallPeacock,
    musicRoomFloorOak,
    musicRoomPaintingLandscape,
    musicRoomCurtainVelvet,
    musicRoomCurtainOpen,
    musicRoomRugPersian,
    musicRoomRugScalloped,
    musicRoomStandLamp,
    musicRoomStandCabinet,
  ],
  pairAssets: [
    musicRoomInstrumentA,
    musicRoomInstrumentB,
    musicRoomStoolA,
    musicRoomStoolB,
    musicRoomSideA,
    musicRoomSideB,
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
      hotspot: { x: 350, y: 175 },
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
      hotspot: { x: 145, y: 718 },
    },
    {
      slotId: 'wall-art',
      label: 'Wall picture',
      slotType: 'wall-art',
      x: 422,
      y: 146,
      width: 214,
      height: 136,
      zIndex: 28,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 528, y: 214 },
    },
    {
      slotId: 'curtain',
      label: 'Window curtain',
      slotType: 'curtain',
      x: 64,
      y: 88,
      width: 242,
      height: 572,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 135, y: 248 },
    },
    {
      slotId: 'rug',
      label: 'Music room rug',
      slotType: 'rug',
      x: 84,
      y: 632,
      width: 832,
      height: 112,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 525, y: 714 },
    },
    {
      slotId: 'side-stand',
      label: 'Lamp or record cabinet',
      slotType: 'lamp',
      x: 642,
      y: 150,
      width: 294,
      height: 530,
      zIndex: 46,
      editable: true,
      acceptsSharedTypes: ['lamp', 'furniture'],
      hotspot: { x: 742, y: 312 },
    },
    {
      slotId: 'instrument',
      label: 'Piano',
      slotType: 'feature',
      x: 118,
      y: 238,
      width: 538,
      height: 454,
      zIndex: 50,
      editable: true,
      hotspot: { x: 360, y: 424 },
    },
    {
      slotId: 'stool',
      label: 'Piano stool',
      slotType: 'seat',
      x: 204,
      y: 536,
      width: 220,
      height: 162,
      zIndex: 62,
      editable: true,
      hotspot: { x: 314, y: 616 },
    },
    {
      slotId: 'side',
      label: 'Side instrument',
      slotType: 'accessory',
      x: 622,
      y: 392,
      width: 152,
      height: 290,
      zIndex: 66,
      subAnchors: {
        ground: { x: 622, y: 392, width: 152, height: 290, zIndex: 66 },
        tabletop: { x: 740, y: 256, width: 186, height: 228, zIndex: 68 },
      },
      editable: true,
      hotspot: { x: 702, y: 546 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'music-room-instrument-a',
      slotId: 'instrument',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Luxury',
      starter: true,
      collections: ['Enchanted Castle', 'English Country Cottage'],
      stripOrder: 1,
    },
    {
      assetId: 'music-room-instrument-b',
      slotId: 'instrument',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 2,
    },
    {
      assetId: 'music-room-stool-a',
      slotId: 'stool',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'Strawberry Garden'],
      stripOrder: 3,
    },
    {
      assetId: 'music-room-stool-b',
      slotId: 'stool',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 4,
    },
    {
      assetId: 'music-room-side-a',
      slotId: 'side',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Enchanted Castle'],
      stripOrder: 5,
    },
    {
      assetId: 'music-room-side-b',
      slotId: 'side',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
      stripOrder: 6,
    },
    {
      assetId: 'music-room-wall-claret',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'Strawberry Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-wall-peacock',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-painting-landscape',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-curtain-velvet',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'Strawberry Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-curtain-open',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: false,
      freeStarterAlt: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'music-room-rug-persian',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['Enchanted Castle', 'English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-rug-scalloped',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'music-room-stand-lamp',
      slotId: 'side-stand',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Enchanted Castle'],
    },
    {
      assetId: 'music-room-stand-cabinet',
      slotId: 'side-stand',
      slotType: 'lamp',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
    },
  ],
  lookA: {
    wallpaper: 'music-room-wall-claret',
    floor: 'music-room-floor-oak',
    'wall-art': 'music-room-painting-landscape',
    curtain: 'music-room-curtain-velvet',
    rug: 'music-room-rug-persian',
    'side-stand': 'music-room-stand-lamp',
    instrument: 'music-room-instrument-a',
    stool: 'music-room-stool-a',
    side: 'music-room-side-a',
  },
  lookB: {
    wallpaper: 'music-room-wall-peacock',
    floor: 'music-room-floor-oak',
    'wall-art': 'music-room-painting-landscape',
    curtain: 'music-room-curtain-open',
    rug: 'music-room-rug-scalloped',
    'side-stand': 'music-room-stand-cabinet',
    instrument: 'music-room-instrument-b',
    stool: 'music-room-stool-b',
    side: 'music-room-side-b',
  },
  starterLayout: {
    wallpaper: 'music-room-wall-claret',
    floor: 'music-room-floor-oak',
    'wall-art': 'music-room-painting-landscape',
    curtain: 'music-room-curtain-velvet',
    rug: 'music-room-rug-persian',
    'side-stand': 'music-room-stand-lamp',
    instrument: 'music-room-instrument-a',
    stool: 'music-room-stool-a',
    side: 'music-room-side-a',
  },
};
