import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
import {
  PALETTE,
  brassStarMarkup,
  carvedOakRoomOverlay,
  castShadowEllipse,
  oakFrameDefs,
} from '../tokens';

/**
 * Storybook artwork for Storey 5, Right — Rooftop Garden (Creative).
 * Looks: "Rose Terrace" / "The Sky Picnic".
 */

function gardenRose(cx: number, cy: number, r = 17): string {
  return `
  <g transform="translate(${cx},${cy})">
    <circle cx="0" cy="0" r="${r}" fill="#FBC2D0" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <path d="M ${(-r * 0.68).toFixed(1)} ${(-r * 0.2).toFixed(1)} C ${(-r * 0.35).toFixed(1)} ${(-r * 0.85).toFixed(1)} ${(r * 0.55).toFixed(1)} ${(-r * 0.72).toFixed(1)} ${(r * 0.65).toFixed(1)} ${(r * 0.08).toFixed(1)} C ${(r * 0.48).toFixed(1)} ${(r * 0.72).toFixed(1)} ${(-r * 0.52).toFixed(1)} ${(r * 0.72).toFixed(1)} ${(-r * 0.58).toFixed(1)} ${(r * 0.12).toFixed(1)}"
          fill="#EC829D" stroke="${PALETTE.inkSoft}" stroke-width="1.1"/>
    <path d="M ${(-r * 0.32).toFixed(1)} ${(-r * 0.08).toFixed(1)} C ${(-r * 0.1).toFixed(1)} ${(-r * 0.45).toFixed(1)} ${(r * 0.34).toFixed(1)} ${(-r * 0.28).toFixed(1)} ${(r * 0.24).toFixed(1)} ${(r * 0.2).toFixed(1)} C ${(r * 0.05).toFixed(1)} ${(r * 0.38).toFixed(1)} ${(-r * 0.25).toFixed(1)} ${(r * 0.22).toFixed(1)} 0 0"
          fill="#C75374" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
  </g>`;
}

function wisteriaSpray(cx: number, cy: number, scale = 1, p = '{{id}}'): string {
  return `
  <g transform="translate(${cx},${cy}) scale(${scale})">
    <ellipse cx="-10" cy="14" rx="11" ry="9" fill="url(#${p}-wis-a)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="10" cy="16" rx="11" ry="9" fill="url(#${p}-wis-b)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="0" cy="26" rx="12" ry="10" fill="url(#${p}-wis-a)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="-10" cy="40" rx="10" ry="8.5" fill="url(#${p}-wis-b)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="9" cy="42" rx="10" ry="8.5" fill="url(#${p}-wis-a)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="0" cy="56" rx="9" ry="8" fill="url(#${p}-wis-b)" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <ellipse cx="-6" cy="70" rx="7.5" ry="7" fill="url(#${p}-wis-a)" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <ellipse cx="5" cy="74" rx="7" ry="6.5" fill="url(#${p}-wis-b)" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <ellipse cx="0" cy="86" rx="5.5" ry="6" fill="#E8D8FA" stroke="${PALETTE.ink}" stroke-width="1.1"/>
  </g>`;
}

const rooftopGardenShell: SvgAssetDef = {
  id: 'rooftop-garden-shell',
  name: 'Rooftop terrace shell',
  ariaLabel: 'Open-air rooftop terrace with mansard slate roof, brick chimney, honey-oak wooden pergola, stone parapet, and wrought-iron railing',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-slate" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#6B7596"/>
      <stop offset="55%" stop-color="#4D5776"/>
      <stop offset="100%" stop-color="#353D56"/>
    </linearGradient>
    <linearGradient id="{{id}}-brick" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#B85C42"/>
      <stop offset="52%" stop-color="#D97C5C"/>
      <stop offset="100%" stop-color="#9A4832"/>
    </linearGradient>
    <linearGradient id="{{id}}-parapet" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E8D8BC"/>
      <stop offset="55%" stop-color="#CBB694"/>
      <stop offset="100%" stop-color="#9D8768"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-terrace-architecture">
    <!-- Upper-left slate mansard roof & decorative wrought-iron cresting (sky remains open & transparent!) -->
    <g id="{{id}}-mansard-left">
      <!-- Iron roof ridge cresting -->
      <path d="M 66 154 L 386 154" stroke="#363B4D" stroke-width="3.6"/>
      <g fill="none" stroke="#363B4D" stroke-width="2.4">
        ${[88, 128, 168, 208, 248, 288, 328, 362]
          .map((x) => `<path d="M ${x - 14} 154 Q ${x} 122 ${x + 14} 154 M ${x} 118 L ${x} 154"/>`)
          .join('')}
      </g>
      <circle cx="386" cy="144" r="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Sloped slate mansard roof body -->
      <polygon points="64,158 386,158 432,272 64,272" fill="url(#{{id}}-slate)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Shingle rows -->
      <g stroke="#293048" stroke-width="1.4" opacity="0.65">
        <line x1="64" y1="184" x2="396" y2="184"/><line x1="64" y1="212" x2="408" y2="212"/><line x1="64" y1="242" x2="420" y2="242"/>
      </g>
    </g>

    <!-- Upper-right cottage red-brick chimney & sloped right roof edge -->
    <g id="{{id}}-chimney-right">
      <!-- Twin terracotta chimney pots -->
      <path d="M 792 154 L 796 128 L 818 128 L 822 154 Z" fill="#D5744C" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 824 154 L 828 134 L 848 134 L 852 154 Z" fill="#C4653F" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Brick chimney stack -->
      <rect x="780" y="154" width="84" height="148" fill="url(#{{id}}-brick)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="772" y="150" width="100" height="14" rx="2" fill="#D98362" stroke="${PALETTE.ink}" stroke-width="2"/>
      <g stroke="#7C3422" stroke-width="1.2" opacity="0.62">
        <line x1="780" y1="178" x2="864" y2="178"/><line x1="780" y1="196" x2="864" y2="196"/>
        <line x1="780" y1="214" x2="864" y2="214"/><line x1="780" y1="232" x2="864" y2="232"/>
        <line x1="808" y1="164" x2="808" y2="178"/><line x1="836" y1="178" x2="836" y2="196"/>
        <line x1="804" y1="196" x2="804" y2="214"/><line x1="834" y1="214" x2="834" y2="232"/>
      </g>
      <!-- Steep right slate mansard side slope -->
      <polygon points="870,280 936,410 936,600 870,600" fill="url(#{{id}}-slate)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    </g>

    <!-- Ornate dark wrought-iron rooftop balustrade railing & stone parapet curb -->
    <g id="{{id}}-parapet-railing">
      <!-- Top & bottom iron rails -->
      <rect x="166" y="466" width="668" height="9" rx="3" fill="#3B4256" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <rect x="166" y="582" width="668" height="9" rx="3" fill="#3B4256" stroke="${PALETTE.inkDark}" stroke-width="1.8"/>
      <!-- Vertical iron pickets & S-scroll filigree loops -->
      <g stroke="#3B4256" stroke-width="3.2" fill="none" stroke-linecap="round">
        ${Array.from({ length: 16 }, (_, i) => {
          const x = 186 + i * 42;
          return `<line x1="${x}" y1="474" x2="${x}" y2="584"/>
                  <path d="M ${x} 494 C ${x + 12} 474 ${x + 30} 474 ${x + 42} 494"/>
                  <path d="M ${x + 10} 532 C ${x + 16} 508 ${x + 26} 556 ${x + 32} 532"/>`;
        }).join('')}
      </g>
      <!-- Brass acorn finials on railing posts -->
      <g fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.5">
        <path d="M 332 468 L 340 442 L 348 468 Z"/><circle cx="340" cy="458" r="7"/>
        <path d="M 652 468 L 660 442 L 668 468 Z"/><circle cx="660" cy="458" r="7"/>
      </g>
      <!-- Low weathered stone parapet curb separating railing from terrace flagstones -->
      <rect x="64" y="590" width="872" height="24" rx="2" fill="url(#{{id}}-parapet)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <line x1="70" y1="596" x2="930" y2="596" stroke="#FAF2E0" stroke-width="1.8" opacity="0.72"/>
    </g>

    <!-- Sturdy honey-oak rooftop pergola posts and overhead crossbeam (structural swing anchor at y=266!) -->
    <g id="{{id}}-pergola-timber">
      <!-- Left vertical oak pergola post -->
      <rect x="130" y="252" width="44" height="352" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="120" y="242" width="64" height="16" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="152" cy="232" r="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Right vertical oak pergola post -->
      <rect x="826" y="252" width="44" height="352" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <rect x="816" y="242" width="64" height="16" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="848" cy="232" r="10" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Heavy horizontal pergola crossbeam (y=254..284) & carved knee braces -->
      <path d="M 174 334 L 236 280 L 210 280 L 174 312 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 826 334 L 764 280 L 790 280 L 826 312 Z" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="114" y="254" width="772" height="28" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
      <line x1="124" y1="262" x2="876" y2="262" stroke="${PALETTE.oakHighlight}" stroke-width="2" opacity="0.75"/>
    </g>
  </g>`,
};

const rooftopGardenShellOverlay: SvgAssetDef = {
  id: 'rooftop-garden-shell-overlay',
  name: 'Rooftop garden oak arch frame',
  ariaLabel: 'Carved honey-oak rooftop terrace arch frame with floral crown and bottom brass star corner medallions',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}
  ${brassStarMarkup(44, 756, 15, '{{id}}', true)}
  ${brassStarMarkup(956, 756, 15, '{{id}}', true)}`,
};

// --- Supporting assets for Rooftop Garden ---

const rooftopGardenSkyDay: SvgAssetDef = {
  id: 'rooftop-garden-sky-day',
  name: 'Sunny village skyline',
  ariaLabel: 'Bright pastel blue morning sky with soft clouds overlooking green wooded hills and storybook village rooftops',
  viewBox: '0 0 872 570',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-day-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#87B5E8"/>
      <stop offset="56%" stop-color="#C8E1F8"/>
      <stop offset="100%" stop-color="#FFF5D6"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-day-skyline">
    <rect x="0" y="0" width="872" height="570" fill="url(#{{id}}-day-sky)"/>
    <!-- Puffy storybook clouds -->
    <g fill="#FFFDF6" opacity="0.88">
      <ellipse cx="264" cy="240" rx="68" ry="22"/><ellipse cx="308" cy="232" rx="46" ry="20"/>
      <ellipse cx="520" cy="204" rx="74" ry="24"/><ellipse cx="578" cy="212" rx="52" ry="18"/>
      <ellipse cx="696" cy="284" rx="64" ry="20"/>
    </g>
    <!-- Distant blue-green rolling hills -->
    <path d="M 0 398 Q 160 356 320 384 Q 510 342 680 374 Q 785 352 872 372 L 872 570 L 0 570 Z" fill="#A9C48E"/>
    <path d="M 0 436 Q 180 398 370 424 Q 560 388 730 416 Q 815 404 872 414 L 872 570 L 0 570 Z" fill="#81A666"/>
    <!-- Distant storybook village cottages & twin church steeples -->
    <g id="{{id}}-village-rooftops">
      <!-- Tall distant church spire right of center -->
      <polygon points="482,422 496,326 510,422" fill="#7D85A4" stroke="${PALETTE.inkSoft}" stroke-width="1.2"/>
      <rect x="484" y="388" width="24" height="44" fill="#E9DEC8" stroke="${PALETTE.inkSoft}" stroke-width="1.1"/>
      <polygon points="528,426 538,354 548,426" fill="#8A92B0" stroke="${PALETTE.inkSoft}" stroke-width="1.1"/>
      <!-- Clustered red-tiled storybook village cottages -->
      <rect x="246" y="408" width="32" height="28" fill="#F2E4CA" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <polygon points="242,408 262,388 282,408" fill="#D57358" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <rect x="332" y="404" width="38" height="30" fill="#F2E4CA" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <polygon points="328,404 351,384 374,404" fill="#C9644B" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <rect x="424" y="408" width="36" height="28" fill="#EFE0C6" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <polygon points="420,408 442,390 464,408" fill="#D57358" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <rect x="576" y="406" width="42" height="30" fill="#F2E4CA" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <polygon points="572,406 597,386 622,406" fill="#C9644B" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <rect x="652" y="410" width="34" height="26" fill="#EFE0C6" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
      <polygon points="648,410 669,392 690,410" fill="#7D88A8" stroke="${PALETTE.inkSoft}" stroke-width="1"/>
    </g>
    <!-- Foreground treetops hugging below the parapet -->
    <g fill="#69924A">
      <circle cx="176" cy="442" r="38"/><circle cx="298" cy="448" r="34"/><circle cx="394" cy="444" r="36"/>
      <circle cx="546" cy="446" r="36"/><circle cx="634" cy="448" r="34"/><circle cx="744" cy="440" r="40"/>
    </g>
  </g>`,
};

const rooftopGardenSkySunset: SvgAssetDef = {
  id: 'rooftop-garden-sky-sunset',
  name: 'Golden sunset skyline',
  ariaLabel: 'Glowing golden, rose-pink, and soft lavender sunset sky dipping over distant village rooftops',
  viewBox: '0 0 872 570',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sunset-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8982C4"/>
      <stop offset="34%" stop-color="#C998C8"/>
      <stop offset="62%" stop-color="#F6B0A4"/>
      <stop offset="86%" stop-color="#FFE09C"/>
      <stop offset="100%" stop-color="#FFF5C4"/>
    </linearGradient>
    <radialGradient id="{{id}}-setting-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFDF2"/>
      <stop offset="35%" stop-color="#FFE488" stop-opacity="0.92"/>
      <stop offset="70%" stop-color="#FFB27A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFB27A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-sunset-skyline">
    <rect x="0" y="0" width="872" height="570" fill="url(#{{id}}-sunset-sky)"/>
    <!-- Luminous setting sun glowing above right-center horizon -->
    <circle cx="624" cy="390" r="142" fill="url(#{{id}}-setting-sun)"/>
    <circle cx="624" cy="390" r="30" fill="#FFFDF4" opacity="0.94"/>
    <!-- Warm rosy sunset cloud bands -->
    <g fill="#FFD4BC" opacity="0.72">
      <ellipse cx="280" cy="252" rx="92" ry="18"/>
      <ellipse cx="476" cy="284" rx="112" ry="20"/>
      <ellipse cx="642" cy="242" rx="88" ry="16"/>
      <ellipse cx="352" cy="328" rx="126" ry="16" fill="#FFE6B4" opacity="0.75"/>
    </g>
    <!-- Soft silhouetted twilight hills & village roofline -->
    <path d="M 0 412 Q 190 378 380 402 Q 560 376 740 398 L 872 392 L 872 570 L 0 570 Z" fill="#9A88A8"/>
    <path d="M 0 442 Q 210 416 420 434 Q 630 410 872 428 L 872 570 L 0 570 Z" fill="#6F6586"/>
    <!-- Silhouette spire & cottage roofs backlit by sunset -->
    <g fill="#7C6E90">
      <polygon points="392,438 404,358 416,438"/>
      <polygon points="246,438 268,408 290,438"/>
      <polygon points="326,438 352,410 378,438"/>
      <polygon points="512,438 536,412 560,438"/>
      <polygon points="682,438 708,410 734,438"/>
    </g>
  </g>`,
};

const rooftopGardenFloorFlagstone: SvgAssetDef = {
  id: 'rooftop-garden-floor-flagstone',
  name: 'Terracotta terrace flagstones',
  ariaLabel: 'Warm weathered sandstone and terracotta paved rooftop terrace tiles',
  viewBox: '0 0 872 144',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-stone-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#BC9B84"/>
      <stop offset="45%" stop-color="#D9BC9F"/>
      <stop offset="100%" stop-color="#C8A688"/>
    </linearGradient>
    <linearGradient id="{{id}}-sunwash" x1="0.8" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#FFF5D4" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFF5D4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-flagstones">
    <rect x="0" y="0" width="872" height="144" fill="url(#{{id}}-stone-base)"/>
    <!-- Perspective flagstone mortar courses -->
    <g stroke="#7C5E4A" stroke-width="1.8" opacity="0.65">
      <line x1="0" y1="34" x2="872" y2="34"/>
      <line x1="0" y1="74" x2="872" y2="74"/>
      <line x1="0" y1="116" x2="872" y2="116"/>
      <!-- Perspective radial stone joints -->
      <line x1="164" y1="0" x2="96" y2="144"/><line x1="308" y1="0" x2="266" y2="144"/>
      <line x1="436" y1="0" x2="436" y2="144"/><line x1="564" y1="0" x2="606" y2="144"/>
      <line x1="708" y1="0" x2="776" y2="144"/>
    </g>
    <!-- Soft subtle flagstone tint variations -->
    <polygon points="164,0 308,0 296,34 148,34" fill="#E6CCB0" opacity="0.35"/>
    <polygon points="436,34 576,34 592,74 436,74" fill="#BA9378" opacity="0.28"/>
    <polygon points="282,74 436,74 436,116 266,116" fill="#EAD0B4" opacity="0.32"/>
    <rect x="0" y="0" width="872" height="144" fill="url(#{{id}}-sunwash)"/>
  </g>`,
};

const rooftopGardenFloorSunset: SvgAssetDef = {
  id: 'rooftop-garden-floor-sunset',
  name: 'Sunset golden flagstones',
  ariaLabel: 'Weathered rooftop flagstones bathed in warm diagonal golden sunset rays',
  viewBox: '0 0 872 144',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-stone-sunset" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9A7E84"/>
      <stop offset="48%" stop-color="#C29C98"/>
      <stop offset="100%" stop-color="#B08982"/>
    </linearGradient>
    <linearGradient id="{{id}}-gold-ray" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFE08C" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#FFC478" stop-opacity="0.16"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-sunset-flagstones">
    <rect x="0" y="0" width="872" height="144" fill="url(#{{id}}-stone-sunset)"/>
    <!-- Perspective flagstone joints -->
    <g stroke="#5D464C" stroke-width="1.8" opacity="0.62">
      <line x1="0" y1="34" x2="872" y2="34"/><line x1="0" y1="74" x2="872" y2="74"/><line x1="0" y1="116" x2="872" y2="116"/>
      <line x1="164" y1="0" x2="96" y2="144"/><line x1="308" y1="0" x2="266" y2="144"/>
      <line x1="436" y1="0" x2="436" y2="144"/><line x1="564" y1="0" x2="606" y2="144"/>
      <line x1="708" y1="0" x2="776" y2="144"/>
    </g>
    <!-- Diagonal golden sunset light bars shining through railing matching Look B -->
    <polygon points="360,0 440,0 240,144 140,144" fill="url(#{{id}}-gold-ray)"/>
    <polygon points="500,0 590,0 410,144 300,144" fill="url(#{{id}}-gold-ray)"/>
    <polygon points="650,0 740,0 590,144 480,144" fill="url(#{{id}}-gold-ray)"/>
  </g>`,
};

const rooftopGardenPergolaRoses: SvgAssetDef = {
  id: 'rooftop-garden-pergola-roses',
  name: 'Climbing pink rose pergola',
  ariaLabel: 'Lush green climbing vines bursting with soft pink English garden roses arching over the wooden pergola',
  viewBox: '0 0 872 400',
  group: 'room-support',
  body: `
  <g id="{{id}}-rose-arch">
    <!-- Rich climbing rose foliage along posts and overarching beam -->
    <g fill="#6B983E" stroke="${PALETTE.ink}" stroke-width="1.5">
      ${[
        [72, 340, 24], [84, 286, 26], [96, 232, 28], [108, 178, 30], [132, 128, 34],
        [184, 102, 36], [248, 86, 36], [322, 82, 34], [396, 86, 34], [476, 84, 34],
        [554, 86, 36], [628, 92, 36], [698, 108, 34], [748, 144, 30], [774, 198, 28],
        [784, 254, 26], [794, 312, 24],
      ]
        .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`)
        .join('')}
    </g>
    <!-- Sunlit bright lime-green rose leaf highlights -->
    <g fill="#92BD54" stroke="${PALETTE.ink}" stroke-width="1.3">
      ${[
        [62, 306, -34], [106, 206, 26], [156, 114, -22], [218, 72, 16], [286, 68, -18],
        [362, 74, 22], [442, 68, -14], [520, 74, 18], [594, 76, -24], [674, 88, 24],
        [734, 124, -30], [786, 178, 34], [776, 276, -28],
      ]
        .map(([x, y, rot]) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="9.5" transform="rotate(${rot} ${x} ${y})"/>`)
        .join('')}
    </g>
    <!-- Abundant blooming blush-pink English garden roses -->
    ${gardenRose(74, 326, 15)}
    ${gardenRose(94, 256, 20)}
    ${gardenRose(78, 196, 16)}
    ${gardenRose(116, 146, 21)}
    ${gardenRose(168, 110, 19)}
    ${gardenRose(224, 92, 22)}
    ${gardenRose(286, 104, 19)}
    ${gardenRose(352, 82, 21)}
    ${gardenRose(428, 98, 18)}
    ${gardenRose(502, 84, 21)}
    ${gardenRose(580, 96, 20)}
    ${gardenRose(654, 92, 22)}
    ${gardenRose(718, 124, 20)}
    ${gardenRose(764, 174, 21)}
    ${gardenRose(786, 238, 18)}
    ${gardenRose(768, 294, 16)}
    ${gardenRose(796, 336, 14)}
  </g>`,
};

const rooftopGardenPergolaWisteria: SvgAssetDef = {
  id: 'rooftop-garden-pergola-wisteria',
  name: 'Wisteria pergola and lanterns',
  ariaLabel: 'Cascading violet-lavender wisteria vines draping over the wooden pergola with two glowing golden hanging lanterns',
  viewBox: '0 0 872 400',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-wis-a" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#F2E4FF"/>
      <stop offset="52%" stop-color="#C7A0EA"/>
      <stop offset="100%" stop-color="#8B62B4"/>
    </radialGradient>
    <radialGradient id="{{id}}-wis-b" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#E5D1FC"/>
      <stop offset="55%" stop-color="#B084DC"/>
      <stop offset="100%" stop-color="#754D9E"/>
    </radialGradient>
    <radialGradient id="{{id}}-lantern-light" cx="50%" cy="48%" r="54%">
      <stop offset="0%" stop-color="#FFFDF2"/>
      <stop offset="45%" stop-color="#FFE478"/>
      <stop offset="100%" stop-color="#DF9E2C"/>
    </radialGradient>
    <radialGradient id="{{id}}-lantern-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFEE96" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#FFEE96" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-wisteria-pergola">
    <!-- Two warm glowing hanging golden terrace lanterns suspended from pergola crossbeam -->
    <g transform="translate(264,128)">
      <line x1="0" y1="0" x2="0" y2="52" stroke="${PALETTE.ink}" stroke-width="3.6" stroke-dasharray="6 3"/>
      <circle cx="0" cy="76" r="56" fill="url(#{{id}}-lantern-aura)"/>
      <circle cx="0" cy="76" r="24" fill="url(#{{id}}-lantern-light)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="0" cy="76" rx="12" ry="24" fill="none" stroke="${PALETTE.brassMid}" stroke-width="2.2"/>
      <line x1="-24" y1="76" x2="24" y2="76" stroke="${PALETTE.brassMid}" stroke-width="2"/>
      <path d="M -18 56 C -12 44 12 44 18 56 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="0" cy="102" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    </g>
    <g transform="translate(652,128)">
      <line x1="0" y1="0" x2="0" y2="48" stroke="${PALETTE.ink}" stroke-width="3.6" stroke-dasharray="6 3"/>
      <circle cx="0" cy="72" r="56" fill="url(#{{id}}-lantern-aura)"/>
      <circle cx="0" cy="72" r="24" fill="url(#{{id}}-lantern-light)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="0" cy="72" rx="12" ry="24" fill="none" stroke="${PALETTE.brassMid}" stroke-width="2.2"/>
      <line x1="-24" y1="72" x2="24" y2="72" stroke="${PALETTE.brassMid}" stroke-width="2"/>
      <path d="M -18 52 C -12 40 12 40 18 52 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="0" cy="98" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    </g>

    <!-- Fresh green climbing foliage canopy along pergola top -->
    <g fill="#7EA944" stroke="${PALETTE.ink}" stroke-width="1.5">
      ${[
        [86, 226, 26], [116, 152, 30], [174, 108, 34], [250, 86, 36], [336, 78, 36],
        [432, 74, 38], [526, 78, 36], [612, 86, 36], [692, 104, 34], [758, 146, 30], [784, 214, 26],
      ]
        .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`)
        .join('')}
    </g>
    <!-- Abundant cascading lavender wisteria flower clusters -->
    ${wisteriaSpray(88, 168, 1.15, '{{id}}')}
    ${wisteriaSpray(146, 118, 1.32, '{{id}}')}
    ${wisteriaSpray(212, 92, 1.25, '{{id}}')}
    ${wisteriaSpray(316, 84, 1.35, '{{id}}')}
    ${wisteriaSpray(396, 104, 1.22, '{{id}}')}
    ${wisteriaSpray(492, 86, 1.34, '{{id}}')}
    ${wisteriaSpray(578, 96, 1.28, '{{id}}')}
    ${wisteriaSpray(698, 112, 1.3, '{{id}}')}
    ${wisteriaSpray(766, 164, 1.2, '{{id}}')}
  </g>`,
};

const rooftopGardenCornerBoxwood: SvgAssetDef = {
  id: 'rooftop-garden-corner-boxwood',
  name: 'Terracotta boxwood pot',
  ariaLabel: 'Clipped leafy green boxwood shrub planted in a warm terracotta terrace pot',
  viewBox: '0 0 170 254',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-clay" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#A65532"/>
      <stop offset="36%" stop-color="#E48854"/>
      <stop offset="72%" stop-color="#C96A3B"/>
      <stop offset="100%" stop-color="#8B4022"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-boxwood-pot">
    ${castShadowEllipse(85, 240, 56, 10, 0.25)}
    <path d="M 32 146 L 138 146 L 122 236 C 106 244 64 244 48 236 Z" fill="url(#{{id}}-clay)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 24 134 L 146 134 L 142 154 C 118 162 52 162 28 154 Z" fill="url(#{{id}}-clay)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Rounded clipped lush green boxwood dome -->
    <g fill="#5D8C36" stroke="${PALETTE.ink}" stroke-width="1.6">
      <circle cx="85" cy="96" r="56"/>
    </g>
    <g fill="#8BB84E" stroke="${PALETTE.ink}" stroke-width="1.3">
      <circle cx="48" cy="108" r="16"/><circle cx="62" cy="76" r="18"/><circle cx="88" cy="58" r="18"/>
      <circle cx="116" cy="78" r="17"/><circle cx="126" cy="108" r="16"/><circle cx="86" cy="96" r="20" fill="#9BC658"/>
      <circle cx="64" cy="122" r="14"/><circle cx="108" cy="122" r="14"/>
    </g>
  </g>`,
};

const rooftopGardenCornerHydrangea: SvgAssetDef = {
  id: 'rooftop-garden-corner-hydrangea',
  name: 'Blue hydrangea ceramic pot',
  ariaLabel: 'Blue-and-white floral porcelain garden planter brimming with powder-blue hydrangeas',
  viewBox: '0 0 170 254',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-china" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D7CEBC"/>
      <stop offset="38%" stop-color="#FBF7EE"/>
      <stop offset="76%" stop-color="#EBE2D0"/>
      <stop offset="100%" stop-color="#BDB39E"/>
    </linearGradient>
    <radialGradient id="{{id}}-hydra" cx="40%" cy="34%" r="65%">
      <stop offset="0%" stop-color="#DDE9FF"/>
      <stop offset="56%" stop-color="#98B2E8"/>
      <stop offset="100%" stop-color="#6B85C2"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-hydrangea-pot">
    ${castShadowEllipse(85, 240, 56, 10, 0.25)}
    <!-- Leaves behind hydrangeas -->
    <g fill="#6B983E" stroke="${PALETTE.ink}" stroke-width="1.6">
      <ellipse cx="32" cy="130" rx="26" ry="13" transform="rotate(-24 32 130)"/>
      <ellipse cx="138" cy="130" rx="26" ry="13" transform="rotate(24 138 130)"/>
      <ellipse cx="86" cy="122" rx="34" ry="16"/>
    </g>
    <!-- Lush powder-blue hydrangea blooms -->
    <circle cx="52" cy="96" r="32" fill="url(#{{id}}-hydra)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="118" cy="98" r="32" fill="url(#{{id}}-hydra)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="88" cy="64" r="30" fill="#B6C9F4" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="82" cy="56" r="8" fill="#EEF3FF" opacity="0.72"/>
    <circle cx="48" cy="88" r="7" fill="#EEF3FF" opacity="0.72"/>
    <circle cx="122" cy="90" r="7.5" fill="#EEF3FF" opacity="0.72"/>
    <!-- Rounded blue-white floral ceramic planter -->
    <path d="M 38 140 L 132 140 C 146 176 138 220 118 238 C 98 244 72 244 52 238 C 32 220 24 176 38 140 Z"
          fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="32" y="132" width="106" height="12" rx="4" fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="85" cy="188" r="14" fill="none" stroke="#4D70A8" stroke-width="3" opacity="0.82"/>
    <circle cx="85" cy="188" r="5" fill="#4D70A8" opacity="0.82"/>
    <path d="M 52 174 Q 66 188 52 208 M 118 174 Q 104 188 118 208" fill="none" stroke="#4D70A8" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`,
};

// --- 6 Canonical Pair Cutouts (matching contracts/art.json & 15-Rooftop-Garden.png) ---

const rooftopGardenSeatingA: SvgAssetDef = {
  id: 'rooftop-garden-seating-a',
  name: 'Bistro set',
  ariaLabel: 'Delicate white wrought-iron garden bistro table flanked by two scrolling heart-back chairs with blush pink cushions',
  viewBox: '0 0 620 450',
  anchor: { x: 310, y: 430 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-iron-white" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#DFD4C0"/>
      <stop offset="48%" stop-color="#FFFDF6"/>
      <stop offset="100%" stop-color="#C8B9A0"/>
    </linearGradient>
    <linearGradient id="{{id}}-seat-pink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBC3CE"/>
      <stop offset="62%" stop-color="#E78FA4"/>
      <stop offset="100%" stop-color="#C4657C"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-bistro-set">
    ${castShadowEllipse(124, 430, 74, 11, 0.24)}
    ${castShadowEllipse(322, 432, 92, 12, 0.26)}
    ${castShadowEllipse(516, 430, 74, 11, 0.24)}

    <!-- Left white wrought-iron café chair -->
    <g id="{{id}}-chair-left">
      <!-- Scrolling ornate iron heart-shaped backrest -->
      <path d="M 74 328 C 66 264 52 224 72 204 C 94 186 128 194 134 226 C 140 258 134 294 132 326"
            fill="none" stroke="${PALETTE.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 74 328 C 66 264 52 224 72 204 C 94 186 128 194 134 226 C 140 258 134 294 132 326"
            fill="none" stroke="#FAF3E6" stroke-width="5.6" stroke-linecap="round"/>
      <!-- Inner iron heart scroll filigree -->
      <path d="M 102 322 C 98 282 72 248 82 222 C 92 206 116 218 112 244 C 108 264 90 270 102 292"
            fill="none" stroke="${PALETTE.ink}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 102 322 C 98 282 72 248 82 222 C 92 206 116 218 112 244 C 108 264 90 270 102 292"
            fill="none" stroke="#FAF3E6" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Curved iron legs -->
      <g fill="none" stroke-linecap="round">
        <path d="M 80 344 C 76 378 72 406 66 428 M 108 350 C 110 378 108 402 106 420 M 182 344 C 188 378 194 406 200 428 M 162 350 C 164 378 164 402 162 420"
              stroke="${PALETTE.ink}" stroke-width="9"/>
        <path d="M 80 344 C 76 378 72 406 66 428 M 108 350 C 110 378 108 402 106 420 M 182 344 C 188 378 194 406 200 428 M 162 350 C 164 378 164 402 162 420"
              stroke="#FAF3E6" stroke-width="4.8"/>
        <path d="M 76 382 Q 130 364 186 382" stroke="${PALETTE.ink}" stroke-width="6.5"/>
        <path d="M 76 382 Q 130 364 186 382" stroke="#FAF3E6" stroke-width="3.2"/>
      </g>
      <!-- Blush-rose padded round café seat cushion -->
      <ellipse cx="132" cy="340" rx="64" ry="18" fill="url(#{{id}}-iron-white)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="132" cy="332" rx="56" ry="15" fill="url(#{{id}}-seat-pink)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="132" cy="329" rx="44" ry="9" fill="#FFDCE4" opacity="0.45"/>
    </g>

    <!-- Right white wrought-iron café chair (mirrored symmetry) -->
    <g id="{{id}}-chair-right">
      <path d="M 566 328 C 574 264 588 224 568 204 C 546 186 512 194 506 226 C 500 258 506 294 508 326"
            fill="none" stroke="${PALETTE.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 566 328 C 574 264 588 224 568 204 C 546 186 512 194 506 226 C 500 258 506 294 508 326"
            fill="none" stroke="#FAF3E6" stroke-width="5.6" stroke-linecap="round"/>
      <path d="M 538 322 C 542 282 568 248 558 222 C 548 206 524 218 528 244 C 532 264 550 270 538 292"
            fill="none" stroke="${PALETTE.ink}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 538 322 C 542 282 568 248 558 222 C 548 206 524 218 528 244 C 532 264 550 270 538 292"
            fill="none" stroke="#FAF3E6" stroke-width="3.2" stroke-linecap="round"/>
      <g fill="none" stroke-linecap="round">
        <path d="M 560 344 C 564 378 568 406 574 428 M 532 350 C 530 378 532 402 534 420 M 458 344 C 452 378 446 406 440 428 M 478 350 C 476 378 476 402 478 420"
              stroke="${PALETTE.ink}" stroke-width="9"/>
        <path d="M 560 344 C 564 378 568 406 574 428 M 532 350 C 530 378 532 402 534 420 M 458 344 C 452 378 446 406 440 428 M 478 350 C 476 378 476 402 478 420"
              stroke="#FAF3E6" stroke-width="4.8"/>
        <path d="M 564 382 Q 510 364 454 382" stroke="${PALETTE.ink}" stroke-width="6.5"/>
        <path d="M 564 382 Q 510 364 454 382" stroke="#FAF3E6" stroke-width="3.2"/>
      </g>
      <ellipse cx="508" cy="340" rx="64" ry="18" fill="url(#{{id}}-iron-white)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="508" cy="332" rx="56" ry="15" fill="url(#{{id}}-seat-pink)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="508" cy="329" rx="44" ry="9" fill="#FFDCE4" opacity="0.45"/>
    </g>

    <!-- Central round white wrought-iron filigree bistro table (flat tabletop surface at local x=322, y=282 -> room x=502, y=548!) -->
    <g id="{{id}}-bistro-table">
      <!-- Ornate scrolling S-curve iron pedestal legs -->
      <g fill="none" stroke-linecap="round">
        <path d="M 314 294 L 314 396 C 314 422 276 436 254 424 C 242 416 248 398 264 402" stroke="${PALETTE.ink}" stroke-width="10"/>
        <path d="M 314 294 L 314 396 C 314 422 276 436 254 424 C 242 416 248 398 264 402" stroke="#FAF3E6" stroke-width="5.6"/>
        <path d="M 330 294 L 330 396 C 330 422 368 436 390 424 C 402 416 396 398 380 402" stroke="${PALETTE.ink}" stroke-width="10"/>
        <path d="M 330 294 L 330 396 C 330 422 368 436 390 424 C 402 416 396 398 380 402" stroke="#FAF3E6" stroke-width="5.6"/>
        <path d="M 322 294 L 322 418" stroke="${PALETTE.ink}" stroke-width="9"/>
        <path d="M 322 294 L 322 418" stroke="#FAF3E6" stroke-width="4.8"/>
        <!-- Upper under-table scroll brackets -->
        <path d="M 272 296 C 282 324 314 326 314 304 M 372 296 C 362 324 330 326 330 304" stroke="${PALETTE.ink}" stroke-width="7"/>
        <path d="M 272 296 C 282 324 314 326 314 304 M 372 296 C 362 324 330 326 330 304" stroke="#FAF3E6" stroke-width="3.6"/>
      </g>
      <!-- Oval filigree tabletop centered at local (322, 282) -->
      <ellipse cx="322" cy="288" rx="108" ry="26" fill="#C9B99F" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <ellipse cx="322" cy="280" rx="108" ry="24" fill="url(#{{id}}-iron-white)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <ellipse cx="322" cy="280" rx="90" ry="17" fill="none" stroke="#B6A58A" stroke-width="1.6" stroke-dasharray="8 5"/>
    </g>
  </g>`,
};

const rooftopGardenSeatingB: SvgAssetDef = {
  id: 'rooftop-garden-seating-b',
  name: 'Striped swing',
  ariaLabel: 'Honey-oak hanging pergola bench swing with blue striped cushion and pillows paired with a rustic picnic side table',
  viewBox: '0 0 620 450',
  anchor: { x: 310, y: 0 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-periwinkle" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B6C0E4"/>
      <stop offset="60%" stop-color="#8794C4"/>
      <stop offset="100%" stop-color="#606E9E"/>
    </linearGradient>
    <clipPath id="{{id}}-cushion-clip">
      <path d="M 42 320 L 318 320 C 328 320 332 336 330 356 L 32 356 C 30 336 34 320 42 320 Z"/>
    </clipPath>
    <clipPath id="{{id}}-cloth-clip">
      <path d="M 432 292 L 516 292 L 526 392 L 434 392 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-swing-and-table">
    <!-- Ground shadows under suspended bench swing & sturdy wooden picnic table -->
    ${castShadowEllipse(180, 424, 154, 12, 0.2)}
    ${castShadowEllipse(406, 434, 152, 13, 0.28)}

    <!-- Twisted golden hemp ropes anchored straight up to overhead pergola crossbeam (y=0 -> room y=266!) -->
    <g id="{{id}}-ropes">
      <line x1="36" y1="0" x2="36" y2="334" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
      <line x1="36" y1="0" x2="36" y2="334" stroke="#E8BE6E" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="36" y1="4" x2="36" y2="330" stroke="#9A6824" stroke-width="2.2" stroke-dasharray="6 6"/>

      <line x1="324" y1="0" x2="324" y2="334" stroke="${PALETTE.ink}" stroke-width="11" stroke-linecap="round"/>
      <line x1="324" y1="0" x2="324" y2="334" stroke="#E8BE6E" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="324" y1="4" x2="324" y2="330" stroke="#9A6824" stroke-width="2.2" stroke-dasharray="6 6"/>
      <!-- Brass pergola mounting eye-bolts at y=4 -->
      <circle cx="36" cy="6" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="324" cy="6" r="7" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Honey-oak slatted hanging bench swing -->
    <g id="{{id}}-bench-swing">
      <!-- Arched slatted oak backrest -->
      <path d="M 38 326 L 38 230 C 106 196 254 196 322 230 L 322 326 Z"
            fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 52 320 L 52 238 C 114 210 246 210 308 238 L 308 320 Z" fill="#FFF2D6" opacity="0.16"/>
      <!-- Vertical wooden back slats -->
      <g stroke="${PALETTE.ink}" stroke-width="2">
        ${[74, 104, 134, 164, 194, 224, 254, 284]
          .map((x) => `<rect x="${x}" y="220" width="14" height="104" rx="2" fill="url(#{{id}}-oak-v)"/>`)
          .join('')}
      </g>
      <!-- Curved top crest rail -->
      <path d="M 32 230 C 104 194 256 194 328 230 L 324 244 C 254 210 106 210 36 244 Z"
            fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>

      <!-- Two dusty-periwinkle pillows + central floral-embroidered cream pillow -->
      <g id="{{id}}-swing-pillows">
        <path d="M 46 254 C 74 246 106 248 128 256 C 134 282 132 308 124 324 L 46 324 C 40 304 40 276 46 254 Z"
              fill="url(#{{id}}-periwinkle)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 232 256 C 254 248 286 246 314 254 C 320 276 320 304 314 324 L 236 324 C 228 308 226 282 232 256 Z"
              fill="url(#{{id}}-periwinkle)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Central cream embroidered floral pillow -->
        <path d="M 134 266 C 162 258 198 258 226 266 C 232 288 232 310 224 326 C 196 330 164 330 136 326 C 128 310 128 288 134 266 Z"
              fill="#FAF1DC" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 152 310 C 170 292 192 282 208 276" fill="none" stroke="#628C3C" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="168" cy="288" rx="9" ry="4.5" transform="rotate(-35 168 288)" fill="#85AF4E"/>
        <ellipse cx="192" cy="296" rx="9" ry="4.5" transform="rotate(24 192 296)" fill="#85AF4E"/>
        <circle cx="180" cy="288" r="5" fill="#E8B852"/>
      </g>

      <!-- Blue-and-cream vertical striped bench cushion -->
      <g clip-path="url(#{{id}}-cushion-clip)">
        <rect x="28" y="318" width="306" height="42" fill="#FAF0D8"/>
        ${[48, 84, 120, 156, 192, 228, 264, 300]
          .map((x) => `<rect x="${x}" y="318" width="18" height="42" fill="#7C8DBD"/>`)
          .join('')}
      </g>
      <path d="M 42 320 L 318 320 C 328 320 332 336 330 356 L 32 356 C 30 336 34 320 42 320 Z"
            fill="none" stroke="${PALETTE.ink}" stroke-width="2.2"/>

      <!-- Honey-oak swing side armrests & base seat frame -->
      <rect x="20" y="352" width="320" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <path d="M 18 286 L 44 286 L 44 374 L 22 374 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 316 286 L 342 286 L 338 374 L 316 374 Z" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="12" y="276" width="38" height="14" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="310" y="276" width="38" height="14" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>

    <!-- Sturdy honey-oak picnic side table (flat tabletop surface at EXACT SAME local x=322, y=282 -> room x=502, y=548!) -->
    <g id="{{id}}-picnic-table">
      <!-- Angled rustic A-frame wooden table legs -->
      <polygon points="274,296 300,296 276,432 252,432" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <polygon points="512,296 538,296 562,432 538,432" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Cross stretcher rail -->
      <rect x="278" y="378" width="256" height="16" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <!-- Thick flat honey-oak tabletop spanning local x=244..566 with top surface flush at y=278..288 -->
      <polygon points="244,284 566,284 558,272 254,272" fill="#F2CD8B" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="242" y="284" width="326" height="16" rx="3" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>

      <!-- Draped blue-and-white gingham picnic cloth hanging cleanly over right end -->
      <g clip-path="url(#{{id}}-cloth-clip)">
        <rect x="430" y="290" width="98" height="104" fill="#FAF4E4"/>
        <g fill="#8DA2D0" opacity="0.62">
          <rect x="444" y="290" width="16" height="104"/><rect x="476" y="290" width="16" height="104"/><rect x="508" y="290" width="16" height="104"/>
          <rect x="430" y="304" width="98" height="16"/><rect x="430" y="336" width="98" height="16"/><rect x="430" y="368" width="98" height="16"/>
        </g>
      </g>
      <path d="M 432 292 L 516 292 L 526 392 L 434 392 Z" fill="none" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>

      <!-- Charming small porcelain plate of warm peaches tucked on right end (leaving center x=322 wide open!) -->
      <g transform="translate(454,258)">
        <ellipse cx="42" cy="18" rx="36" ry="9" fill="#FAF3E2" stroke="${PALETTE.ink}" stroke-width="1.8"/>
        <circle cx="28" cy="10" r="11" fill="#F49A5E" stroke="${PALETTE.ink}" stroke-width="1.6"/>
        <circle cx="52" cy="11" r="11" fill="#F08250" stroke="${PALETTE.ink}" stroke-width="1.6"/>
        <circle cx="40" cy="4" r="11" fill="#F9B472" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      </g>
    </g>
  </g>`,
};

const rooftopGardenAccessoryA: SvgAssetDef = {
  id: 'rooftop-garden-accessory-a',
  name: 'Tea set',
  ariaLabel: 'Cream porcelain floral rose teapot with gold trim and two matching teacups on saucers',
  viewBox: '0 0 180 145',
  anchor: { x: 90, y: 132 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-china" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="56%" stop-color="#FBF3E0"/>
      <stop offset="100%" stop-color="#DFCFAF"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-tea-set">
    ${castShadowEllipse(90, 132, 74, 9, 0.24)}

    <!-- Floral rose cream porcelain teapot in centre -->
    <g id="{{id}}-teapot">
      <!-- Graceful pouring spout on left -->
      <path d="M 52 72 C 34 68 24 54 20 44 C 26 42 34 46 40 52 C 46 58 52 60 58 60 Z"
            fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Curved teacup handle on right -->
      <path d="M 122 58 C 142 52 148 76 132 90 C 126 94 120 94 116 92"
            fill="none" stroke="${PALETTE.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M 122 58 C 142 52 148 76 132 90 C 126 94 120 94 116 92"
            fill="none" stroke="#F8EED8" stroke-width="4.2" stroke-linecap="round"/>
      <!-- Plump round teapot body -->
      <ellipse cx="90" cy="82" rx="40" ry="34" fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <!-- Gold rim & domed teapot lid with brass knob -->
      <path d="M 66 52 C 74 38 106 38 114 52 Z" fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="90" cy="52" rx="25" ry="6" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <circle cx="90" cy="36" r="6.5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Painted pink English rose & sage leaves on teapot belly -->
      <g fill="#7EA94A" stroke="${PALETTE.inkSoft}" stroke-width="0.9">
        <ellipse cx="74" cy="84" rx="10" ry="4.5" transform="rotate(-28 74 84)"/>
        <ellipse cx="106" cy="84" rx="10" ry="4.5" transform="rotate(28 106 84)"/>
        <ellipse cx="90" cy="96" rx="9" ry="4.5"/>
      </g>
      ${gardenRose(90, 82, 12)}
    </g>

    <!-- Left matching teacup & gold-rimmed saucer -->
    <g id="{{id}}-cup-left" transform="translate(8,88)">
      <ellipse cx="32" cy="40" rx="28" ry="8" fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="32" cy="39" rx="22" ry="5" fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.4"/>
      <path d="M 14 18 L 50 18 C 48 34 42 40 32 40 C 22 40 16 34 14 18 Z" fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 48 22 C 57 22 57 34 46 34" fill="none" stroke="${PALETTE.ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 48 22 C 57 22 57 34 46 34" fill="none" stroke="#FAF2E0" stroke-width="2" stroke-linecap="round"/>
      <line x1="15" y1="19" x2="49" y2="19" stroke="${PALETTE.brassMid}" stroke-width="2"/>
      ${gardenRose(32, 29, 6)}
    </g>

    <!-- Right matching teacup & gold-rimmed saucer -->
    <g id="{{id}}-cup-right" transform="translate(108,88)">
      <ellipse cx="32" cy="40" rx="28" ry="8" fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="32" cy="39" rx="22" ry="5" fill="none" stroke="${PALETTE.brassMid}" stroke-width="1.4"/>
      <path d="M 14 18 L 50 18 C 48 34 42 40 32 40 C 22 40 16 34 14 18 Z" fill="url(#{{id}}-china)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 50 22 C 59 22 59 34 48 34" fill="none" stroke="${PALETTE.ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 50 22 C 59 22 59 34 48 34" fill="none" stroke="#FAF2E0" stroke-width="2" stroke-linecap="round"/>
      <line x1="15" y1="19" x2="49" y2="19" stroke="${PALETTE.brassMid}" stroke-width="2"/>
      ${gardenRose(32, 29, 6)}
    </g>
  </g>`,
};

const rooftopGardenAccessoryB: SvgAssetDef = {
  id: 'rooftop-garden-accessory-b',
  name: 'Picnic basket',
  ariaLabel: 'Hand-woven honey-wicker picnic hamper basket with braided handle, leather strap, and gleaming brass buckle',
  viewBox: '0 0 180 145',
  anchor: { x: 90, y: 132 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-wicker-hamper" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="#F2CA7E"/>
      <stop offset="52%" stop-color="#D49B4E"/>
      <stop offset="100%" stop-color="#9A6426"/>
    </linearGradient>
    <linearGradient id="{{id}}-leather" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C47E44"/>
      <stop offset="100%" stop-color="#7B451E"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-picnic-basket">
    ${castShadowEllipse(90, 132, 72, 9, 0.25)}

    <!-- Braided overarching wicker carry handle -->
    <path d="M 54 62 C 54 14 126 14 126 62" fill="none" stroke="${PALETTE.ink}" stroke-width="15" stroke-linecap="round"/>
    <path d="M 54 62 C 54 14 126 14 126 62" fill="none" stroke="url(#{{id}}-wicker-hamper)" stroke-width="10" stroke-linecap="round"/>
    <path d="M 56 54 C 60 22 120 22 124 54" fill="none" stroke="#85531E" stroke-width="2" stroke-dasharray="6 6"/>

    <!-- Woven rectangular honey-wicker basket body -->
    <path d="M 24 68 L 156 68 L 148 124 C 146 130 138 132 130 132 L 50 132 C 42 132 34 130 32 124 Z"
          fill="url(#{{id}}-wicker-hamper)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Woven horizontal & staggered vertical wicker strips -->
    <g stroke="#7D4D1C" stroke-width="1.6" opacity="0.72">
      <line x1="27" y1="82" x2="153" y2="82"/>
      <line x1="29" y1="96" x2="151" y2="96"/>
      <line x1="31" y1="110" x2="149" y2="110"/>
      <line x1="33" y1="122" x2="147" y2="122"/>
      <line x1="50" y1="68" x2="50" y2="132"/><line x1="74" y1="68" x2="74" y2="132"/>
      <line x1="106" y1="68" x2="106" y2="132"/><line x1="130" y1="68" x2="130" y2="132"/>
    </g>

    <!-- Hinged overhanging wicker hamper lid -->
    <path d="M 22 60 C 22 48 34 44 90 44 C 146 44 158 48 158 60 L 158 72 L 22 72 Z"
          fill="url(#{{id}}-wicker-hamper)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="26" y1="58" x2="154" y2="58" stroke="#F9DF9E" stroke-width="2" opacity="0.72"/>

    <!-- Central tan leather latch strap & gleaming brass buckle -->
    <rect x="81" y="44" width="18" height="58" rx="4" fill="url(#{{id}}-leather)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="78" y="76" width="24" height="20" rx="4" fill="none" stroke="${PALETTE.ink}" stroke-width="5"/>
    <rect x="78" y="76" width="24" height="20" rx="4" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.4"/>
    <line x1="88" y1="86" x2="96" y2="86" stroke="${PALETTE.brassLight}" stroke-width="2.4"/>
  </g>`,
};

const rooftopGardenPotA: SvgAssetDef = {
  id: 'rooftop-garden-pot-a',
  name: 'Rose pot',
  ariaLabel: 'Warm terracotta flowerpot overflowing with leafy greenery and blooming pink garden roses',
  viewBox: '0 0 190 250',
  anchor: { x: 95, y: 236 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-clay" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#A65532"/>
      <stop offset="36%" stop-color="#E48854"/>
      <stop offset="72%" stop-color="#C96A3B"/>
      <stop offset="100%" stop-color="#8B4022"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-rose-pot">
    ${castShadowEllipse(95, 236, 58, 10, 0.25)}

    <!-- Lush dark-green rose leaves arching out of pot -->
    <g fill="#5C8A36" stroke="${PALETTE.ink}" stroke-width="1.5">
      <ellipse cx="32" cy="116" rx="22" ry="11" transform="rotate(-28 32 116)"/>
      <ellipse cx="158" cy="116" rx="22" ry="11" transform="rotate(28 158 116)"/>
      <ellipse cx="48" cy="72" rx="22" ry="11" transform="rotate(-48 48 72)"/>
      <ellipse cx="142" cy="72" rx="22" ry="11" transform="rotate(48 142 72)"/>
      <ellipse cx="95" cy="52" rx="24" ry="12"/>
      <ellipse cx="70" cy="126" rx="20" ry="10" fill="#7CA846"/>
      <ellipse cx="120" cy="126" rx="20" ry="10" fill="#7CA846"/>
    </g>

    <!-- Classic ribbed terracotta pot -->
    <path d="M 40 144 L 150 144 L 132 232 C 116 240 74 240 58 232 Z"
          fill="url(#{{id}}-clay)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 32 132 L 158 132 L 154 152 C 128 160 62 160 36 152 Z"
          fill="url(#{{id}}-clay)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>

    <!-- Cluster of 6 blooming pink garden roses & buds -->
    ${gardenRose(52, 98, 19)}
    ${gardenRose(138, 96, 19)}
    ${gardenRose(84, 62, 18)}
    ${gardenRose(118, 66, 16)}
    ${gardenRose(94, 106, 22)}
    ${gardenRose(64, 128, 14)}
    ${gardenRose(126, 126, 14)}
  </g>`,
};

const rooftopGardenPotB: SvgAssetDef = {
  id: 'rooftop-garden-pot-b',
  name: 'Lavender tub',
  ariaLabel: 'Blue-and-white floral glazed ceramic tub planter bursting with fragrant purple lavender spikes',
  viewBox: '0 0 190 250',
  anchor: { x: 95, y: 236 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-ceramic" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D7CEBC"/>
      <stop offset="38%" stop-color="#FBF7EE"/>
      <stop offset="76%" stop-color="#EBE2D0"/>
      <stop offset="100%" stop-color="#BDB39E"/>
    </linearGradient>
    <linearGradient id="{{id}}-lav" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D2AEF8"/>
      <stop offset="55%" stop-color="#9A72CC"/>
      <stop offset="100%" stop-color="#6B479E"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-lavender-tub">
    ${castShadowEllipse(95, 236, 56, 10, 0.25)}

    <!-- Abundant radiating spikes of fragrant purple lavender -->
    <g id="{{id}}-lavender-spikes">
      ${[
        [36, 68, -28], [54, 48, -18], [74, 34, -8], [95, 28, 0],
        [116, 34, 8], [136, 48, 18], [154, 68, 28],
        [62, 62, -14], [128, 62, 14], [86, 50, -4], [104, 50, 4],
      ]
        .map(
          ([x, y, rot]) => `
        <g transform="translate(${x},${y}) rotate(${rot})">
          <line x1="0" y1="0" x2="0" y2="96" stroke="#628656" stroke-width="2.4" stroke-linecap="round"/>
          <ellipse cx="0" cy="4" rx="5.5" ry="7" fill="url(#{{id}}-lav)" stroke="${PALETTE.ink}" stroke-width="1.1"/>
          <ellipse cx="-4.5" cy="15" rx="5" ry="6.5" fill="url(#{{id}}-lav)" stroke="${PALETTE.ink}" stroke-width="1.1"/>
          <ellipse cx="4.5" cy="17" rx="5" ry="6.5" fill="#B58EE8" stroke="${PALETTE.ink}" stroke-width="1.1"/>
          <ellipse cx="-4" cy="28" rx="5" ry="6" fill="#B58EE8" stroke="${PALETTE.ink}" stroke-width="1.1"/>
          <ellipse cx="4" cy="30" rx="5" ry="6" fill="url(#{{id}}-lav)" stroke="${PALETTE.ink}" stroke-width="1.1"/>
          <ellipse cx="0" cy="42" rx="5" ry="6" fill="url(#{{id}}-lav)" stroke="${PALETTE.ink}" stroke-width="1.1"/>
        </g>`,
        )
        .join('')}
      <!-- Silvery-sage basal lavender foliage tufts -->
      <g fill="#7EA06E" stroke="${PALETTE.ink}" stroke-width="1.3">
        <ellipse cx="52" cy="134" rx="18" ry="8" transform="rotate(-24 52 134)"/>
        <ellipse cx="95" cy="132" rx="22" ry="9"/>
        <ellipse cx="138" cy="134" rx="18" ry="8" transform="rotate(24 138 134)"/>
      </g>
    </g>

    <!-- Rounded cobalt-blue & white floral porcelain planter pot -->
    <path d="M 42 142 L 148 142 C 162 178 154 218 132 234 C 110 242 80 242 58 234 C 36 218 28 178 42 142 Z"
          fill="url(#{{id}}-ceramic)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="36" y="134" width="118" height="12" rx="4" fill="url(#{{id}}-ceramic)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <!-- Cobalt blue botanical pattern -->
    <g fill="#4A6EA8" opacity="0.82">
      <circle cx="95" cy="190" r="8"/>
      <circle cx="95" cy="174" r="6"/><circle cx="95" cy="206" r="6"/>
      <circle cx="79" cy="190" r="6"/><circle cx="111" cy="190" r="6"/>
      <ellipse cx="58" cy="186" rx="10" ry="5" transform="rotate(-32 58 186)"/>
      <ellipse cx="132" cy="186" rx="10" ry="5" transform="rotate(32 132 186)"/>
      <ellipse cx="64" cy="210" rx="9" ry="4.5" transform="rotate(24 64 210)"/>
      <ellipse cx="126" cy="210" rx="9" ry="4.5" transform="rotate(-24 126 210)"/>
    </g>
  </g>`,
};

export const rooftopGardenArt: RoomArtDefinition = {
  roomId: 'rooftop-garden',
  name: 'Rooftop Garden',
  storey: 5,
  column: 'Right',
  family: 'Creative',
  lookNames: ['Rose Terrace', 'The Sky Picnic'],
  shell: rooftopGardenShell,
  shellOverlay: rooftopGardenShellOverlay,
  supportingAssets: [
    rooftopGardenSkyDay,
    rooftopGardenSkySunset,
    rooftopGardenFloorFlagstone,
    rooftopGardenFloorSunset,
    rooftopGardenPergolaRoses,
    rooftopGardenPergolaWisteria,
    rooftopGardenCornerBoxwood,
    rooftopGardenCornerHydrangea,
  ],
  pairAssets: [
    rooftopGardenSeatingA,
    rooftopGardenSeatingB,
    rooftopGardenAccessoryA,
    rooftopGardenAccessoryB,
    rooftopGardenPotA,
    rooftopGardenPotB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Terrace sky and skyline',
      slotType: 'wallpaper',
      x: 64,
      y: 50,
      width: 872,
      height: 570,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 500, y: 174 },
    },
    {
      slotId: 'floor',
      label: 'Terrace flagstones',
      slotType: 'floor',
      x: 64,
      y: 604,
      width: 872,
      height: 144,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 498, y: 722 },
    },
    {
      slotId: 'pergola-vines',
      label: 'Pergola flowers',
      slotType: 'curtain',
      x: 64,
      y: 152,
      width: 872,
      height: 400,
      zIndex: 34,
      editable: true,
      acceptsSharedTypes: ['curtain', 'plant'],
      hotspot: { x: 496, y: 242 },
    },
    {
      slotId: 'corner-pot',
      label: 'Left corner planter',
      slotType: 'plant',
      x: 72,
      y: 454,
      width: 170,
      height: 254,
      zIndex: 44,
      editable: true,
      acceptsSharedTypes: ['plant'],
      hotspot: { x: 152, y: 582 },
    },
    {
      slotId: 'seating',
      label: 'Terrace seating',
      slotType: 'feature',
      x: 180,
      y: 266,
      width: 620,
      height: 450,
      zIndex: 52,
      editable: true,
      hotspot: { x: 356, y: 582 },
    },
    {
      slotId: 'pot',
      label: 'Terrace flower pot',
      slotType: 'plant',
      x: 756,
      y: 468,
      width: 174,
      height: 238,
      zIndex: 60,
      editable: true,
      acceptsSharedTypes: ['plant'],
      hotspot: { x: 842, y: 584 },
    },
    {
      slotId: 'accessory',
      label: 'Tabletop picnic',
      slotType: 'tabletop',
      x: 416,
      y: 422,
      width: 172,
      height: 138,
      zIndex: 66,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'accessory'],
      hotspot: { x: 502, y: 494 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'rooftop-garden-seating-a',
      slotId: 'seating',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      stripOrder: 1,
    },
    {
      assetId: 'rooftop-garden-seating-b',
      slotId: 'seating',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Luxury',
      starter: false,
      collections: ['Rainbow Dreams', 'Fairy Garden'],
      stripOrder: 2,
    },
    {
      assetId: 'rooftop-garden-accessory-a',
      slotId: 'accessory',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'rooftop-garden-accessory-b',
      slotId: 'accessory',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'rooftop-garden-pot-a',
      slotId: 'pot',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'rooftop-garden-pot-b',
      slotId: 'pot',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'rooftop-garden-sky-day',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'rooftop-garden-sky-sunset',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['Rainbow Dreams', 'Moon and Stars'],
    },
    {
      assetId: 'rooftop-garden-floor-flagstone',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'rooftop-garden-floor-sunset',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Special',
      starter: false,
      collections: ['Rainbow Dreams', 'Fairy Garden'],
    },
    {
      assetId: 'rooftop-garden-pergola-roses',
      slotId: 'pergola-vines',
      slotType: 'curtain',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
    },
    {
      assetId: 'rooftop-garden-pergola-wisteria',
      slotId: 'pergola-vines',
      slotType: 'curtain',
      category: 'plants',
      tier: 'Luxury',
      starter: false,
      collections: ['Fairy Garden', 'Moon and Stars'],
    },
    {
      assetId: 'rooftop-garden-corner-boxwood',
      slotId: 'corner-pot',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'rooftop-garden-corner-hydrangea',
      slotId: 'corner-pot',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'English Country Cottage'],
    },
  ],
  lookA: {
    wallpaper: 'rooftop-garden-sky-day',
    floor: 'rooftop-garden-floor-flagstone',
    'pergola-vines': 'rooftop-garden-pergola-roses',
    'corner-pot': 'rooftop-garden-corner-boxwood',
    seating: 'rooftop-garden-seating-a',
    pot: 'rooftop-garden-pot-a',
    accessory: 'rooftop-garden-accessory-a',
  },
  lookB: {
    wallpaper: 'rooftop-garden-sky-sunset',
    floor: 'rooftop-garden-floor-sunset',
    'pergola-vines': 'rooftop-garden-pergola-wisteria',
    'corner-pot': 'rooftop-garden-corner-hydrangea',
    seating: 'rooftop-garden-seating-b',
    pot: 'rooftop-garden-pot-b',
    accessory: 'rooftop-garden-accessory-b',
  },
  starterLayout: {
    wallpaper: 'rooftop-garden-sky-day',
    floor: 'rooftop-garden-floor-flagstone',
    'pergola-vines': 'rooftop-garden-pergola-roses',
    'corner-pot': 'rooftop-garden-corner-boxwood',
    seating: 'rooftop-garden-seating-a',
    pot: 'rooftop-garden-pot-a',
    accessory: 'rooftop-garden-accessory-a',
  },
};
