import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
import {
  PALETTE,
  carvedOakRoomOverlay,
  castShadowEllipse,
  oakFrameDefs,
  sparkleMarkup,
} from '../tokens';

/**
 * Storybook artwork for Storey 4, Centre — Secret Garden (Magical).
 * Looks: "The Hidden Door" / "Waterlily Wishes".
 */

function wisteriaCluster(cx: number, cy: number, scale = 1, p = '{{id}}'): string {
  return `
  <g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M 0 0 C -2 24 -4 52 0 84" fill="none" stroke="#6E4D88" stroke-width="2"/>
    <ellipse cx="-10" cy="12" rx="11" ry="9" fill="url(#${p}-wisteria-a)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="10" cy="14" rx="11" ry="9" fill="url(#${p}-wisteria-b)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="0" cy="22" rx="12" ry="10" fill="url(#${p}-wisteria-a)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="-11" cy="34" rx="10" ry="8.5" fill="url(#${p}-wisteria-b)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="9" cy="36" rx="10" ry="8.5" fill="url(#${p}-wisteria-a)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="-1" cy="48" rx="10" ry="8.5" fill="url(#${p}-wisteria-b)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
    <ellipse cx="-8" cy="60" rx="8.5" ry="7.5" fill="url(#${p}-wisteria-a)" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <ellipse cx="7" cy="62" rx="8.5" ry="7.5" fill="url(#${p}-wisteria-b)" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <ellipse cx="0" cy="74" rx="7.5" ry="7" fill="url(#${p}-wisteria-a)" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <ellipse cx="0" cy="86" rx="5.5" ry="6" fill="#E6D5F7" stroke="${PALETTE.ink}" stroke-width="1.1"/>
  </g>`;
}

function ivyLeaf(cx: number, cy: number, rot: number, scale = 1, fill = '#6E9B42'): string {
  return `
  <g transform="translate(${cx},${cy}) rotate(${rot}) scale(${scale})">
    <path d="M 0 -18 C 8 -14 14 -6 16 2 C 11 4 8 8 6 14 C 3 12 1 12 0 16 C -1 12 -3 12 -6 14 C -8 8 -11 4 -16 2 C -14 -6 -8 -14 0 -18 Z"
          fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M 0 -13 L 0 11 M 0 -2 L -8 2 M 0 -2 L 8 2" fill="none" stroke="#B7DA77" stroke-width="1" opacity="0.65"/>
  </g>`;
}

function tinyWhiteBlossom(cx: number, cy: number, r = 7): string {
  return `
  <g transform="translate(${cx},${cy})">
    <circle cx="0" cy="${(-r * 0.85).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF4" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="${(r * 0.82).toFixed(1)}" cy="${(-r * 0.25).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF4" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="${(r * 0.52).toFixed(1)}" cy="${(r * 0.72).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF4" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="${(-r * 0.52).toFixed(1)}" cy="${(r * 0.72).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF4" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="${(-r * 0.82).toFixed(1)}" cy="${(-r * 0.25).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF4" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="0" cy="0" r="${(r * 0.42).toFixed(1)}" fill="#F4C54C"/>
  </g>`;
}

const secretGardenShell: SvgAssetDef = {
  id: 'secret-garden-shell',
  name: 'Secret garden shell',
  ariaLabel: 'Enchanted mossy stone garden archway opening surrounded by subtle garden depth shadows',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-stone-arch" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D7C7A8"/>
      <stop offset="52%" stop-color="#B8A382"/>
      <stop offset="100%" stop-color="#8A765A"/>
    </linearGradient>
    <radialGradient id="{{id}}-nook-vignette" cx="50%" cy="46%" r="58%">
      <stop offset="55%" stop-color="#1E301B" stop-opacity="0"/>
      <stop offset="100%" stop-color="#1A2818" stop-opacity="0.34"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-garden-arch">
    <!-- Subtle inner garden recess vignette (transparent centre so foliage wall & mossy ground shine through) -->
    <rect x="64" y="60" width="872" height="684" fill="url(#{{id}}-nook-vignette)"/>
    <!-- Permanent weathered stone threshold sill under the circular door -->
    <path d="M 326 624 C 314 550 318 468 352 392 C 388 310 442 268 500 268 C 558 268 612 310 648 392 C 682 468 686 550 674 624 L 642 624 C 652 554 648 474 618 408 C 588 342 546 306 500 306 C 454 306 412 342 382 408 C 352 474 348 554 358 624 Z"
          fill="url(#{{id}}-stone-arch)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Recessed arch stone joint lines -->
    <g stroke="${PALETTE.inkSoft}" stroke-width="1.5" opacity="0.65">
      <line x1="336" y1="538" x2="366" y2="536"/>
      <line x1="348" y1="450" x2="378" y2="458"/>
      <line x1="382" y1="362" x2="408" y2="380"/>
      <line x1="438" y1="296" x2="454" y2="324"/>
      <line x1="562" y1="296" x2="546" y2="324"/>
      <line x1="618" y1="362" x2="592" y2="380"/>
      <line x1="652" y1="450" x2="622" y2="458"/>
      <line x1="664" y1="538" x2="634" y2="536"/>
    </g>
    <!-- Flat mossy limestone doorstep slab -->
    <path d="M 358 622 L 642 622 L 656 638 L 344 638 Z" fill="#C9BA9C" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
  </g>`,
};

const secretGardenShellOverlay: SvgAssetDef = {
  id: 'secret-garden-shell-overlay',
  name: 'Secret garden carved oak frame',
  ariaLabel: 'Carved honey-oak arch frame with botanical crown surrounding the secret garden',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

// --- Supporting assets for Secret Garden ---

const secretGardenWallIvy: SvgAssetDef = {
  id: 'secret-garden-wall-ivy',
  name: 'Ivy canopy wall',
  ariaLabel: 'Lush deep green secret garden wall covered in overlapping ivy vines and tiny white jasmine blooms',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-garden-bg" cx="50%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#476D33"/>
      <stop offset="55%" stop-color="#2D4C23"/>
      <stop offset="100%" stop-color="#1B3116"/>
    </radialGradient>
    <radialGradient id="{{id}}-dapple" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF5B8" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFF5B8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-ivy-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-garden-bg)"/>
    <!-- Soft dappled golden woodland sunlight peeking through upper canopy -->
    <circle cx="190" cy="110" r="95" fill="url(#{{id}}-dapple)"/>
    <circle cx="670" cy="105" r="105" fill="url(#{{id}}-dapple)"/>
    <circle cx="440" cy="85" r="85" fill="url(#{{id}}-dapple)"/>
    <!-- Rich layered leafy shrub shadows -->
    <g fill="#233F1C" opacity="0.8">
      <circle cx="70" cy="120" r="88"/><circle cx="170" cy="70" r="92"/><circle cx="310" cy="54" r="88"/>
      <circle cx="440" cy="48" r="96"/><circle cx="580" cy="56" r="90"/><circle cx="720" cy="76" r="92"/>
      <circle cx="818" cy="135" r="88"/><circle cx="62" cy="285" r="92"/><circle cx="815" cy="295" r="94"/>
    </g>
    <!-- Trailing upper ivy vine boughs -->
    <g fill="none" stroke="#3B5B25" stroke-width="5" stroke-linecap="round">
      <path d="M 10 85 C 120 120 220 72 340 94"/>
      <path d="M 862 85 C 752 125 650 78 530 98"/>
      <path d="M 35 160 C 80 250 56 350 94 460"/>
      <path d="M 838 155 C 790 255 814 355 776 465"/>
    </g>
    <!-- Layered storybook ivy leaves framing the arch -->
    ${ivyLeaf(52, 62, -25, 1.35, '#76A446')}
    ${ivyLeaf(114, 48, 18, 1.4, '#8BB852')}
    ${ivyLeaf(186, 66, -14, 1.3, '#5E8A36')}
    ${ivyLeaf(252, 46, 26, 1.35, '#82AE4B')}
    ${ivyLeaf(322, 62, -20, 1.25, '#6B993F')}
    ${ivyLeaf(392, 48, 15, 1.2, '#91BD57')}
    ${ivyLeaf(462, 54, -12, 1.25, '#6A973E')}
    ${ivyLeaf(534, 48, 22, 1.3, '#89B550')}
    ${ivyLeaf(606, 66, -24, 1.35, '#5D8A35')}
    ${ivyLeaf(678, 52, 14, 1.35, '#8CB953')}
    ${ivyLeaf(746, 64, -18, 1.4, '#6B993F')}
    ${ivyLeaf(816, 78, 28, 1.35, '#80AC4A')}
    ${ivyLeaf(44, 142, 42, 1.3, '#63913A')}
    ${ivyLeaf(112, 134, -32, 1.25, '#88B450')}
    ${ivyLeaf(182, 146, 20, 1.15, '#73A043')}
    ${ivyLeaf(692, 146, -22, 1.18, '#77A447')}
    ${ivyLeaf(762, 132, 34, 1.28, '#8CB854')}
    ${ivyLeaf(826, 158, -36, 1.3, '#639039')}
    ${ivyLeaf(46, 228, 52, 1.28, '#7CA848')}
    ${ivyLeaf(102, 222, -25, 1.2, '#5E8A36')}
    ${ivyLeaf(770, 226, 24, 1.22, '#64923B')}
    ${ivyLeaf(828, 242, -48, 1.3, '#82AF4C')}
    <!-- Clusters of dainty white jasmine blossoms in upper ivy -->
    ${tinyWhiteBlossom(174, 108, 8.5)}
    ${tinyWhiteBlossom(214, 92, 9.5)}
    ${tinyWhiteBlossom(246, 122, 8)}
    ${tinyWhiteBlossom(196, 148, 8.5)}
    ${tinyWhiteBlossom(228, 168, 7.5)}
    ${tinyWhiteBlossom(152, 164, 7.5)}
    ${tinyWhiteBlossom(654, 118, 8)}
    ${tinyWhiteBlossom(698, 142, 8.5)}
    ${tinyWhiteBlossom(736, 110, 7.5)}
  </g>`,
};

const secretGardenWallWisteria: SvgAssetDef = {
  id: 'secret-garden-wall-wisteria',
  name: 'Wisteria twilight wall',
  ariaLabel: 'Enchanted stone garden wall draped with cascading lavender wisteria blossoms and twilight vines',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-twilight-wall" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#6B5C82"/>
      <stop offset="55%" stop-color="#4A4266"/>
      <stop offset="100%" stop-color="#2D2946"/>
    </radialGradient>
    <radialGradient id="{{id}}-wisteria-a" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#F2E4FF"/>
      <stop offset="52%" stop-color="#C9A2EB"/>
      <stop offset="100%" stop-color="#9168BA"/>
    </radialGradient>
    <radialGradient id="{{id}}-wisteria-b" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#E5D1FC"/>
      <stop offset="55%" stop-color="#B488DD"/>
      <stop offset="100%" stop-color="#7C52A6"/>
    </radialGradient>
    <radialGradient id="{{id}}-golden-peek" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF2B0" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FFF2B0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-wisteria-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-twilight-wall)"/>
    <!-- Warm golden sunlit garden peeks on upper right -->
    <circle cx="800" cy="210" r="115" fill="url(#{{id}}-golden-peek)"/>
    <circle cx="150" cy="140" r="90" fill="#B59AD8" opacity="0.16"/>
    <!-- Subtle weathered masonry lines on walled garden -->
    <g stroke="#29223E" stroke-width="1.4" opacity="0.28">
      <line x1="0" y1="160" x2="872" y2="160"/><line x1="0" y1="240" x2="872" y2="240"/>
      <line x1="0" y1="320" x2="872" y2="320"/><line x1="0" y1="400" x2="872" y2="400"/>
      <line x1="0" y1="480" x2="872" y2="480"/>
    </g>
    <!-- Twisting woody wisteria trunk climbing left side & overarching -->
    <path d="M 68 480 C 46 370 62 280 116 210 C 160 154 226 112 310 88 C 220 92 146 112 88 158 C 46 218 28 330 44 480 Z"
          fill="#7D583B" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 80 280 C 134 222 192 184 256 164" fill="none" stroke="#7D583B" stroke-width="12" stroke-linecap="round"/>
    <path d="M 80 280 C 134 222 192 184 256 164" fill="none" stroke="${PALETTE.ink}" stroke-width="2" stroke-linecap="round"/>
    <!-- Fresh green foliage behind wisteria -->
    ${ivyLeaf(52, 68, -24, 1.3, '#89B44C')}
    ${ivyLeaf(140, 52, 18, 1.35, '#6F9B3D')}
    ${ivyLeaf(246, 56, -12, 1.3, '#97C058')}
    ${ivyLeaf(366, 48, 22, 1.25, '#76A444')}
    ${ivyLeaf(510, 50, -18, 1.25, '#89B54E')}
    ${ivyLeaf(620, 58, 16, 1.35, '#9BC35C')}
    ${ivyLeaf(726, 62, -20, 1.35, '#74A142')}
    ${ivyLeaf(822, 86, 26, 1.3, '#8CB750')}
    <!-- Abundant cascading lavender wisteria racemes across top arch -->
    ${wisteriaCluster(72, 108, 1.05, '{{id}}')}
    ${wisteriaCluster(146, 52, 1.3, '{{id}}')}
    ${wisteriaCluster(224, 62, 1.25, '{{id}}')}
    ${wisteriaCluster(306, 42, 1.25, '{{id}}')}
    ${wisteriaCluster(428, 36, 1.15, '{{id}}')}
    ${wisteriaCluster(556, 44, 1.2, '{{id}}')}
    ${wisteriaCluster(666, 78, 1.3, '{{id}}')}
    ${wisteriaCluster(746, 58, 1.25, '{{id}}')}
    ${wisteriaCluster(816, 118, 1.12, '{{id}}')}
  </g>`,
};

const secretGardenPathMoss: SvgAssetDef = {
  id: 'secret-garden-path-moss',
  name: 'Mossy stepping stones',
  ariaLabel: 'Velvety emerald moss garden floor with pale sandstone stepping stones and clover blossoms',
  viewBox: '0 0 872 148',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-moss-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#587C32"/>
      <stop offset="38%" stop-color="#7CA345"/>
      <stop offset="82%" stop-color="#96B856"/>
      <stop offset="100%" stop-color="#6B8E3A"/>
    </linearGradient>
    <linearGradient id="{{id}}-flagstone" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#EFE4CA"/>
      <stop offset="68%" stop-color="#D7C5A2"/>
      <stop offset="100%" stop-color="#B09B76"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-moss-path">
    <rect x="0" y="0" width="872" height="148" fill="url(#{{id}}-moss-ground)"/>
    <!-- Soft sunlit moss mounds -->
    <ellipse cx="436" cy="84" rx="260" ry="52" fill="#BBD674" opacity="0.32"/>
    <ellipse cx="145" cy="112" rx="140" ry="34" fill="#466828" opacity="0.35"/>
    <ellipse cx="735" cy="112" rx="140" ry="34" fill="#466828" opacity="0.35"/>
    <!-- Curved cream-sandstone stepping stones leading to round door -->
    <g id="{{id}}-stepping-stones">
      <ellipse cx="440" cy="40" rx="64" ry="15" fill="#425C24" opacity="0.35" transform="translate(0,4)"/>
      <ellipse cx="440" cy="40" rx="64" ry="15" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="482" cy="70" rx="76" ry="18" fill="#425C24" opacity="0.35" transform="translate(0,4)"/>
      <ellipse cx="482" cy="70" rx="76" ry="18" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="412" cy="106" rx="84" ry="20" fill="#425C24" opacity="0.35" transform="translate(0,5)"/>
      <ellipse cx="412" cy="106" rx="84" ry="20" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="322" cy="136" rx="78" ry="19" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
    <!-- Grass blades & tiny wildflowers scattered in moss -->
    <g stroke="#446525" stroke-width="1.6" stroke-linecap="round">
      <path d="M 122 108 L 116 94 M 126 108 L 130 92 M 234 92 L 228 78 M 240 94 L 246 80"/>
      <path d="M 616 104 L 610 90 M 622 106 L 628 92 M 748 118 L 742 102 M 754 118 L 760 104"/>
    </g>
    ${tinyWhiteBlossom(74, 114, 5.5)}
    ${tinyWhiteBlossom(118, 126, 6)}
    ${tinyWhiteBlossom(258, 118, 5.5)}
    ${tinyWhiteBlossom(606, 98, 5.5)}
    ${tinyWhiteBlossom(664, 122, 6)}
    ${tinyWhiteBlossom(788, 114, 5.5)}
    <!-- Tiny lilac clover blooms -->
    <circle cx="94" cy="104" r="4.5" fill="#C9A8E8" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="154" cy="122" r="4.5" fill="#C9A8E8" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="640" cy="106" r="4.5" fill="#C9A8E8" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
    <circle cx="722" cy="124" r="4.5" fill="#C9A8E8" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
  </g>`,
};

const secretGardenPathBlossom: SvgAssetDef = {
  id: 'secret-garden-path-blossom',
  name: 'Periwinkle mossy path',
  ariaLabel: 'Sunlit mossy garden floor sprinkled with periwinkle flowers and cream stepping stones',
  viewBox: '0 0 872 148',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-moss-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5B7E3E"/>
      <stop offset="44%" stop-color="#80A450"/>
      <stop offset="86%" stop-color="#9EB962"/>
      <stop offset="100%" stop-color="#709042"/>
    </linearGradient>
    <linearGradient id="{{id}}-flagstone" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#F5EAD2"/>
      <stop offset="70%" stop-color="#DCCAA8"/>
      <stop offset="100%" stop-color="#B5A07D"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-blossom-path">
    <rect x="0" y="0" width="872" height="148" fill="url(#{{id}}-moss-ground)"/>
    <ellipse cx="470" cy="86" rx="280" ry="50" fill="#CFE08A" opacity="0.34"/>
    <g id="{{id}}-stepping-stones">
      <ellipse cx="458" cy="40" rx="64" ry="15" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="500" cy="70" rx="76" ry="18" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="444" cy="106" rx="84" ry="20" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <ellipse cx="384" cy="138" rx="82" ry="18" fill="url(#{{id}}-flagstone)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>
    <!-- Dense pale-blue & lilac periwinkle borders -->
    <g stroke="${PALETTE.inkSoft}" stroke-width="0.9">
      <circle cx="52" cy="116" r="6" fill="#A6B7ED"/><circle cx="76" cy="126" r="5.5" fill="#C4B0EE"/>
      <circle cx="114" cy="118" r="6" fill="#A6B7ED"/><circle cx="164" cy="128" r="5.5" fill="#C4B0EE"/>
      <circle cx="232" cy="118" r="6" fill="#A6B7ED"/><circle cx="282" cy="126" r="5.5" fill="#C4B0EE"/>
      <circle cx="592" cy="108" r="6" fill="#A6B7ED"/><circle cx="634" cy="124" r="5.5" fill="#C4B0EE"/>
      <circle cx="718" cy="114" r="6" fill="#A6B7ED"/><circle cx="786" cy="124" r="5.5" fill="#C4B0EE"/>
      <circle cx="826" cy="112" r="6" fill="#A6B7ED"/>
    </g>
    ${tinyWhiteBlossom(94, 112, 5.5)}
    ${tinyWhiteBlossom(212, 128, 5.5)}
    ${tinyWhiteBlossom(672, 118, 6)}
    ${tinyWhiteBlossom(762, 108, 5.5)}
  </g>`,
};

const secretGardenFoliageFoxgloves: SvgAssetDef = {
  id: 'secret-garden-foliage-foxgloves',
  name: 'Ferns and pink foxgloves',
  ariaLabel: 'Arching woodland fern fronds on the left and tall blush-pink foxglove spires on the right',
  viewBox: '0 0 872 465',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-foxglove" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FBC5D4"/>
      <stop offset="60%" stop-color="#E68AA8"/>
      <stop offset="100%" stop-color="#B85678"/>
    </linearGradient>
    <linearGradient id="{{id}}-fern" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A8CF63"/>
      <stop offset="100%" stop-color="#588233"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-garden-borders">
    <!-- Left feathery woodland fern fronds & wild lavender flowers -->
    <g id="{{id}}-left-ferns">
      <!-- Tall lavender wildflower stems -->
      <path d="M 84 360 C 92 270 110 210 132 165 M 118 355 C 122 280 144 225 168 188 M 64 365 C 58 290 70 230 92 188"
            fill="none" stroke="#537A32" stroke-width="3" stroke-linecap="round"/>
      ${tinyWhiteBlossom(132, 162, 11)}
      ${tinyWhiteBlossom(168, 186, 10)}
      ${tinyWhiteBlossom(94, 186, 9.5)}
      ${tinyWhiteBlossom(114, 224, 10)}
      ${tinyWhiteBlossom(150, 232, 9)}
      <!-- Sweeping scalloped fern fronds -->
      <path d="M 28 386 C 58 308 118 258 198 252 C 154 278 122 314 102 368 Z" fill="url(#{{id}}-fern)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 38 416 C 84 344 156 298 242 308 C 186 332 146 364 114 414 Z" fill="#8BB54E" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 24 344 C 48 282 92 246 154 236 C 118 264 90 296 72 346 Z" fill="#6F9A3D" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Fern midribs -->
      <path d="M 36 382 C 84 316 136 278 192 256 M 48 410 C 106 346 168 318 234 310" fill="none" stroke="#DCEB9B" stroke-width="1.6" opacity="0.7"/>
    </g>

    <!-- Right tall blush-pink foxglove flower spires matching 11-Secret-Garden.png Look A -->
    <g id="{{id}}-right-foxgloves">
      <!-- Basal broad green foxglove leaves -->
      <path d="M 756 446 C 728 408 712 372 722 342 C 748 362 766 396 772 442 Z" fill="url(#{{id}}-fern)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 776 448 C 806 410 834 378 854 360 C 844 398 818 426 786 452 Z" fill="#6E993C" stroke="${PALETTE.ink}" stroke-width="2"/>
      <path d="M 762 444 C 756 396 762 356 774 328 C 786 356 788 398 780 446 Z" fill="#8BB54E" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Two tall flower stalks -->
      <path d="M 752 430 C 742 332 732 238 718 158" fill="none" stroke="#4D742C" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 778 430 C 788 320 804 218 826 122" fill="none" stroke="#4D742C" stroke-width="5" stroke-linecap="round"/>
      <!-- Nodding tubular foxglove bells on left spire -->
      ${[
        [720, 178, 0.72],
        [716, 206, 0.85],
        [734, 232, 0.92],
        [714, 260, 0.98],
        [738, 290, 1.02],
        [718, 322, 1.05],
      ]
        .map(
          ([x, y, s]) => `
        <g transform="translate(${x},${y}) scale(${s})">
          <path d="M 0 -10 C -14 -8 -24 6 -22 20 C -12 24 0 22 8 14 C 12 4 10 -8 0 -10 Z"
                fill="url(#{{id}}-foxglove)" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linejoin="round"/>
          <ellipse cx="-10" cy="18" rx="9" ry="4" fill="#9E3B5E" opacity="0.65"/>
          <circle cx="-11" cy="17" r="1.4" fill="#FFF2F6"/><circle cx="-6" cy="16" r="1.3" fill="#FFF2F6"/>
        </g>`,
        )
        .join('')}
      <!-- Nodding tubular foxglove bells on right spire -->
      ${[
        [818, 146, 0.74],
        [808, 176, 0.86],
        [824, 204, 0.94],
        [802, 234, 1.0],
        [822, 266, 1.06],
        [796, 298, 1.08],
      ]
        .map(
          ([x, y, s]) => `
        <g transform="translate(${x},${y}) scale(${s})">
          <path d="M 0 -10 C 14 -8 24 6 22 20 C 12 24 0 22 -8 14 C -12 4 -10 -8 0 -10 Z"
                fill="url(#{{id}}-foxglove)" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linejoin="round"/>
          <ellipse cx="10" cy="18" rx="9" ry="4" fill="#9E3B5E" opacity="0.65"/>
          <circle cx="11" cy="17" r="1.4" fill="#FFF2F6"/><circle cx="6" cy="16" r="1.3" fill="#FFF2F6"/>
        </g>`,
        )
        .join('')}
    </g>
  </g>`,
};

const secretGardenFoliageHydrangea: SvgAssetDef = {
  id: 'secret-garden-foliage-hydrangea',
  name: 'Blue hydrangea ceramic pots',
  ariaLabel: 'Pair of blue-and-white floral porcelain garden pots filled with blue hydrangeas and white daisies',
  viewBox: '0 0 872 465',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-pot-ceramic" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D7CFBD"/>
      <stop offset="36%" stop-color="#FBF7ED"/>
      <stop offset="76%" stop-color="#ECE4D2"/>
      <stop offset="100%" stop-color="#BEB5A2"/>
    </linearGradient>
    <radialGradient id="{{id}}-hydra-blue" cx="40%" cy="34%" r="66%">
      <stop offset="0%" stop-color="#DCE8FF"/>
      <stop offset="55%" stop-color="#98B2E8"/>
      <stop offset="100%" stop-color="#6A83C2"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-hydrangea-corner">
    <!-- Taller right blue-and-white hydrangea pot -->
    <g transform="translate(748,270)">
      ${castShadowEllipse(44, 158, 56, 12, 0.28)}
      <!-- Hydrangea green foliage -->
      <ellipse cx="12" cy="36" rx="28" ry="15" transform="rotate(-24 12 36)" fill="#6E993D" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="78" cy="34" rx="28" ry="15" transform="rotate(24 78 34)" fill="#7EA949" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="46" cy="22" rx="30" ry="16" fill="#5D8732" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Three lush blue-lavender hydrangea globes -->
      <g>
        <circle cx="16" cy="-8" r="32" fill="url(#{{id}}-hydra-blue)" stroke="${PALETTE.ink}" stroke-width="2"/>
        <circle cx="72" cy="-6" r="34" fill="url(#{{id}}-hydra-blue)" stroke="${PALETTE.ink}" stroke-width="2"/>
        <circle cx="58" cy="-42" r="28" fill="#B5C7F2" stroke="${PALETTE.ink}" stroke-width="2"/>
        <!-- Tiny hydrangea petal highlights -->
        <circle cx="8" cy="-16" r="7" fill="#E8EEFF" opacity="0.7"/>
        <circle cx="24" cy="-2" r="6" fill="#C4D4F8" opacity="0.7"/>
        <circle cx="64" cy="-14" r="7.5" fill="#E8EEFF" opacity="0.7"/>
        <circle cx="82" cy="0" r="6.5" fill="#C4D4F8" opacity="0.7"/>
        <circle cx="56" cy="-48" r="7" fill="#F0F4FF" opacity="0.75"/>
      </g>
      <!-- Tapered ceramic pot with cobalt floral pattern -->
      <path d="M 4 42 L 86 42 L 74 150 C 56 158 34 158 16 150 Z" fill="url(#{{id}}-pot-ceramic)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="0" y="34" width="90" height="12" rx="4" fill="url(#{{id}}-pot-ceramic)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Cobalt blue brushwork leaves on pot -->
      <path d="M 24 74 C 34 64 46 72 44 88 C 32 90 24 84 24 74 Z M 64 78 C 54 68 44 78 48 94 C 58 96 66 88 64 78 Z M 46 106 C 34 114 34 130 46 138 C 58 130 58 114 46 106 Z"
            fill="#4F70A8" opacity="0.78"/>
      <circle cx="45" cy="96" r="6" fill="#4F70A8" opacity="0.82"/>
    </g>

    <!-- Front-right smaller white daisy ceramic pot -->
    <g transform="translate(652,326)">
      ${castShadowEllipse(40, 118, 44, 10, 0.25)}
      <!-- Daisy leaves -->
      <ellipse cx="14" cy="34" rx="22" ry="10" transform="rotate(-28 14 34)" fill="#729D40" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <ellipse cx="66" cy="34" rx="22" ry="10" transform="rotate(28 66 34)" fill="#729D40" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- White garden daisies -->
      ${tinyWhiteBlossom(16, 16, 11)}
      ${tinyWhiteBlossom(40, 6, 12)}
      ${tinyWhiteBlossom(64, 18, 11)}
      ${tinyWhiteBlossom(28, 30, 10.5)}
      ${tinyWhiteBlossom(54, 30, 10.5)}
      <!-- Rounded blue-white porcelain pot -->
      <path d="M 10 42 L 70 42 C 78 72 72 104 58 116 C 46 122 34 122 22 116 C 8 104 2 72 10 42 Z"
            fill="url(#{{id}}-pot-ceramic)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="6" y="36" width="68" height="10" rx="4" fill="url(#{{id}}-pot-ceramic)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="40" cy="78" r="10" fill="none" stroke="#4F70A8" stroke-width="2.5" opacity="0.8"/>
      <circle cx="40" cy="78" r="4" fill="#4F70A8" opacity="0.8"/>
      <path d="M 22 68 Q 30 78 22 92 M 58 68 Q 50 78 58 92" fill="none" stroke="#4F70A8" stroke-width="2.4" stroke-linecap="round" opacity="0.78"/>
    </g>
  </g>`,
};

const secretGardenGlowFireflies: SvgAssetDef = {
  id: 'secret-garden-glow-fireflies',
  name: 'Golden glowworms',
  ariaLabel: 'Warm golden fairy lights and glowworms anchored along the upper ivy canopy arch',
  viewBox: '0 0 872 480',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-firefly-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFDE0" stop-opacity="1"/>
      <stop offset="32%" stop-color="#FFE46E" stop-opacity="0.78"/>
      <stop offset="70%" stop-color="#F7C242" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#F7C242" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-glowworms">
    <!-- Anchored strictly along upper ivy arch — never blocking the central round door -->
    ${[
      [112, 168, 34],
      [220, 158, 36],
      [482, 82, 34],
      [668, 126, 36],
      [754, 174, 34],
    ]
      .map(
        ([cx, cy, r]) => `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#{{id}}-firefly-halo)"/>
      <circle cx="${cx}" cy="${cy}" r="6.5" fill="#FFFDF0" stroke="#E0A52A" stroke-width="1.2"/>`,
      )
      .join('')}
    <!-- Delicate drifting fairy dust glints around upper frame -->
    ${sparkleMarkup(165, 118, 7)}
    ${sparkleMarkup(612, 92, 6.5)}
    ${sparkleMarkup(720, 146, 6)}
    ${sparkleMarkup(92, 224, 5.5)}
    ${sparkleMarkup(784, 232, 5.5)}
  </g>`,
};

const secretGardenGlowDragonflies: SvgAssetDef = {
  id: 'secret-garden-glow-dragonflies',
  name: 'Glowing dragonflies',
  ariaLabel: 'Two luminous golden dragonflies hovering beside the wisteria arch with sparkling motes',
  viewBox: '0 0 872 480',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-dfly-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF9C4" stop-opacity="0.75"/>
      <stop offset="60%" stop-color="#FFE073" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFE073" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-dragonflies">
    <!-- Anchored in upper-left wisteria bower — never obscuring central door -->
    <g transform="translate(178,312) rotate(-20)">
      <circle cx="0" cy="0" r="38" fill="url(#{{id}}-dfly-glow)"/>
      <ellipse cx="-18" cy="-8" rx="18" ry="5.5" transform="rotate(-14 -18 -8)" fill="#FFF8CC" opacity="0.88" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="-15" cy="4" rx="14" ry="4.5" transform="rotate(12 -15 4)" fill="#FFF8CC" opacity="0.82" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="18" cy="-8" rx="18" ry="5.5" transform="rotate(14 18 -8)" fill="#FFF8CC" opacity="0.88" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="15" cy="4" rx="14" ry="4.5" transform="rotate(-12 15 4)" fill="#FFF8CC" opacity="0.82" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="0" cy="6" rx="3" ry="18" fill="#F6C84C" stroke="${PALETTE.ink}" stroke-width="1.1"/>
      <circle cx="0" cy="-12" r="4" fill="#FFF3A8" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    </g>
    <g transform="translate(260,262) rotate(24)">
      <circle cx="0" cy="0" r="42" fill="url(#{{id}}-dfly-glow)"/>
      <ellipse cx="-20" cy="-8" rx="20" ry="6" transform="rotate(-14 -20 -8)" fill="#FFF8CC" opacity="0.9" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="-16" cy="4" rx="15" ry="4.8" transform="rotate(12 -16 4)" fill="#FFF8CC" opacity="0.82" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="20" cy="-8" rx="20" ry="6" transform="rotate(14 20 -8)" fill="#FFF8CC" opacity="0.9" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="16" cy="4" rx="15" ry="4.8" transform="rotate(-12 16 4)" fill="#FFF8CC" opacity="0.82" stroke="#D9A438" stroke-width="1"/>
      <ellipse cx="0" cy="8" rx="3.2" ry="20" fill="#F6C84C" stroke="${PALETTE.ink}" stroke-width="1.1"/>
      <circle cx="0" cy="-12" r="4.2" fill="#FFF3A8" stroke="${PALETTE.ink}" stroke-width="1.1"/>
    </g>
    ${sparkleMarkup(146, 274, 6)}
    ${sparkleMarkup(226, 294, 5)}
    ${sparkleMarkup(292, 232, 6.5)}
    ${sparkleMarkup(694, 178, 6)}
    ${sparkleMarkup(756, 212, 5.5)}
  </g>`,
};

// --- 6 Canonical Pair Cutouts (matching contracts/art.json & 11-Secret-Garden.png) ---

function roundGardenDoorBody(variant: 'ivy' | 'wisteria', p = '{{id}}'): string {
  const woodStops =
    variant === 'ivy'
      ? ['#88A866', '#698C4B', '#486832']
      : ['#5D989B', '#3E767A', '#265359'];
  const plankStroke = variant === 'ivy' ? '#365024' : '#1B3D42';
  const garland =
    variant === 'ivy'
      ? `
      <!-- Lush ivy & white jasmine blossom garland framing the circular stone arch -->
      ${ivyLeaf(94, 344, -68, 1.15, '#72A042')}
      ${ivyLeaf(74, 286, -84, 1.2, '#88B450')}
      ${ivyLeaf(72, 224, -76, 1.25, '#64923A')}
      ${ivyLeaf(92, 162, -52, 1.28, '#8CB854')}
      ${ivyLeaf(130, 108, -32, 1.28, '#6B983E')}
      ${ivyLeaf(184, 72, -16, 1.25, '#89B550')}
      ${ivyLeaf(250, 58, 0, 1.3, '#6F9C40')}
      ${ivyLeaf(316, 72, 18, 1.25, '#89B550')}
      ${ivyLeaf(370, 108, 34, 1.28, '#6B983E')}
      ${ivyLeaf(408, 162, 54, 1.28, '#8CB854')}
      ${ivyLeaf(428, 224, 76, 1.25, '#64923A')}
      ${ivyLeaf(426, 286, 84, 1.2, '#88B450')}
      ${ivyLeaf(406, 344, 68, 1.15, '#72A042')}
      ${ivyLeaf(112, 404, -44, 1.1, '#7CA949')}
      ${ivyLeaf(388, 404, 44, 1.1, '#7CA949')}
      ${tinyWhiteBlossom(122, 128, 9.5)}
      ${tinyWhiteBlossom(174, 82, 10)}
      ${tinyWhiteBlossom(218, 66, 9)}
      ${tinyWhiteBlossom(294, 72, 9.5)}
      ${tinyWhiteBlossom(358, 114, 9.5)}
      ${tinyWhiteBlossom(406, 192, 8.5)}
      ${tinyWhiteBlossom(90, 214, 8.5)}
      ${tinyWhiteBlossom(104, 384, 8.5)}`
      : `
      <!-- Twisting woody vine & cascading lilac wisteria blossoms framing the circular arch -->
      <path d="M 102 428 C 68 354 62 246 96 164 C 134 84 196 58 250 58 C 304 58 366 84 404 164 C 438 246 432 354 398 428"
            fill="none" stroke="#7E593C" stroke-width="11" stroke-linecap="round"/>
      <path d="M 102 428 C 68 354 62 246 96 164 C 134 84 196 58 250 58 C 304 58 366 84 404 164 C 438 246 432 354 398 428"
            fill="none" stroke="${PALETTE.ink}" stroke-width="2" stroke-linecap="round"/>
      ${ivyLeaf(118, 102, -32, 1.15, '#89B54E')}
      ${ivyLeaf(186, 68, -14, 1.2, '#6E9A3D')}
      ${ivyLeaf(250, 56, 0, 1.2, '#8CB852')}
      ${ivyLeaf(314, 68, 14, 1.2, '#6E9A3D')}
      ${ivyLeaf(382, 102, 32, 1.15, '#89B54E')}
      ${ivyLeaf(106, 404, -38, 1.1, '#7CA848')}
      ${ivyLeaf(394, 404, 38, 1.1, '#7CA848')}
      ${wisteriaCluster(90, 174, 1.05, p)}
      ${wisteriaCluster(146, 98, 1.15, p)}
      ${wisteriaCluster(232, 56, 1.05, p)}
      ${wisteriaCluster(290, 62, 1.08, p)}
      ${wisteriaCluster(366, 106, 1.16, p)}
      ${wisteriaCluster(412, 186, 1.06, p)}
      ${wisteriaCluster(82, 294, 0.9, p)}
      ${wisteriaCluster(418, 294, 0.9, p)}`;

  return `
  <defs>
    ${oakFrameDefs(p)}
    <linearGradient id="${p}-door-wood" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="${woodStops[2]}"/>
      <stop offset="32%" stop-color="${woodStops[1]}"/>
      <stop offset="68%" stop-color="${woodStops[0]}"/>
      <stop offset="100%" stop-color="${woodStops[2]}"/>
    </linearGradient>
    <linearGradient id="${p}-stone-ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E2D3B5"/>
      <stop offset="55%" stop-color="#C0AC8A"/>
      <stop offset="100%" stop-color="#907C5F"/>
    </linearGradient>
    <radialGradient id="${p}-porthole-glow" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#FFFDE0"/>
      <stop offset="58%" stop-color="#FCE488"/>
      <stop offset="100%" stop-color="#D9A83B"/>
    </radialGradient>
    <radialGradient id="${p}-wisteria-a" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#F2E4FF"/>
      <stop offset="52%" stop-color="#C9A2EB"/>
      <stop offset="100%" stop-color="#9168BA"/>
    </radialGradient>
    <radialGradient id="${p}-wisteria-b" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#E5D1FC"/>
      <stop offset="55%" stop-color="#B488DD"/>
      <stop offset="100%" stop-color="#7C52A6"/>
    </radialGradient>
    <clipPath id="${p}-door-circle">
      <path d="M 118 446 C 98 408 86 358 86 296 C 86 196 158 118 250 118 C 342 118 414 196 414 296 C 414 358 402 408 382 446 Z"/>
    </clipPath>
  </defs>
  <g id="${p}-garden-door">
    ${castShadowEllipse(250, 456, 168, 15, 0.24)}

    <!-- Weathered limestone circular arch surround -->
    <path d="M 94 452 C 70 408 58 352 58 292 C 58 176 142 88 250 88 C 358 88 442 176 442 292 C 442 352 430 408 406 452 Z"
          fill="url(#${p}-stone-ring)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Stone voussoir radial mortar joints -->
    <g stroke="${PALETTE.inkSoft}" stroke-width="1.6" opacity="0.68">
      <line x1="66" y1="364" x2="96" y2="354"/>
      <line x1="62" y1="276" x2="92" y2="278"/>
      <line x1="88" y1="186" x2="116" y2="202"/>
      <line x1="150" y1="116" x2="170" y2="142"/>
      <line x1="250" y1="88" x2="250" y2="118"/>
      <line x1="350" y1="116" x2="330" y2="142"/>
      <line x1="412" y1="186" x2="384" y2="202"/>
      <line x1="438" y1="276" x2="408" y2="278"/>
      <line x1="434" y1="364" x2="404" y2="354"/>
    </g>

    <!-- Recessed round planked wooden door -->
    <g clip-path="url(#${p}-door-circle)">
      <rect x="84" y="116" width="332" height="332" fill="url(#${p}-door-wood)"/>
      <!-- Vertical wooden plank seams & delicate grain strokes -->
      <g stroke="${plankStroke}" stroke-width="2" opacity="0.72">
        <line x1="138" y1="116" x2="138" y2="448"/>
        <line x1="194" y1="116" x2="194" y2="448"/>
        <line x1="250" y1="116" x2="250" y2="448"/>
        <line x1="306" y1="116" x2="306" y2="448"/>
        <line x1="362" y1="116" x2="362" y2="448"/>
      </g>
      <g stroke="#FFF8DC" stroke-width="1.1" opacity="0.18">
        <line x1="142" y1="120" x2="142" y2="446"/>
        <line x1="198" y1="120" x2="198" y2="446"/>
        <line x1="254" y1="120" x2="254" y2="446"/>
        <line x1="310" y1="120" x2="310" y2="446"/>
        <line x1="366" y1="120" x2="366" y2="446"/>
      </g>
      <!-- Inner top arch shadow cast by stone frame -->
      <path d="M 86 296 C 86 196 158 118 250 118 C 342 118 414 196 414 296" fill="none" stroke="${PALETTE.inkDark}" stroke-width="12" opacity="0.24"/>
    </g>
    <!-- Crisp inner doorway contour -->
    <path d="M 118 446 C 98 408 86 358 86 296 C 86 196 158 118 250 118 C 342 118 414 196 414 296 C 414 358 402 408 382 446 Z"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.6"/>

    <!-- Glowing golden 4-pane round brass porthole window -->
    <g id="${p}-porthole">
      <circle cx="250" cy="224" r="52" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <circle cx="250" cy="224" r="41" fill="url(#${p}-porthole-glow)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Cross brass muntins -->
      <rect x="246" y="182" width="8" height="84" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <rect x="208" y="220" width="84" height="8" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.3"/>
      <!-- Subtle pane reflection -->
      <path d="M 224 200 C 230 192 238 190 242 192" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.7" stroke-linecap="round"/>
    </g>

    <!-- Two antique brass strap hinges on left -->
    <g id="${p}-hinges">
      <rect x="86" y="254" width="38" height="22" rx="4" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="92" y="246" width="12" height="38" rx="3" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="114" cy="265" r="2.6" fill="${PALETTE.ink}"/>
      <rect x="92" y="346" width="38" height="22" rx="4" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="98" y="338" width="12" height="38" rx="3" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <circle cx="120" cy="357" r="2.6" fill="${PALETTE.ink}"/>
    </g>

    <!-- Gleaming round brass doorknob on right -->
    <g id="${p}-knob">
      <circle cx="352" cy="316" r="20" fill="${PALETTE.inkDark}" opacity="0.24" transform="translate(2,3)"/>
      <circle cx="352" cy="316" r="18" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="347" cy="310" r="5" fill="${PALETTE.brassBright}" opacity="0.85"/>
    </g>

    <!-- Living foliage garland around the stone doorway -->
    <g id="${p}-garland">
      ${garland}
    </g>
  </g>`;
}

const secretGardenDoorA: SvgAssetDef = {
  id: 'secret-garden-door-a',
  name: 'Ivy garden door',
  ariaLabel: 'Circular sage-green planked garden door with brass porthole window framed by ivy and white jasmine blossoms',
  viewBox: '0 0 500 480',
  anchor: { x: 250, y: 454 },
  group: 'room-pair',
  body: roundGardenDoorBody('ivy', '{{id}}'),
};

const secretGardenDoorB: SvgAssetDef = {
  id: 'secret-garden-door-b',
  name: 'Wisteria door',
  ariaLabel: 'Circular deep teal wooden garden door with brass porthole window crowned by cascading lilac wisteria',
  viewBox: '0 0 500 480',
  anchor: { x: 250, y: 454 },
  group: 'room-pair',
  body: roundGardenDoorBody('wisteria', '{{id}}'),
};

const secretGardenWaterA: SvgAssetDef = {
  id: 'secret-garden-water-a',
  name: 'Bird bath',
  ariaLabel: 'Classical carved limestone garden bird bath entwined with ivy and a small brown songbird perched on the rim',
  viewBox: '0 0 320 320',
  anchor: { x: 160, y: 298 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-stone" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#BBA786"/>
      <stop offset="38%" stop-color="#F1E5CB"/>
      <stop offset="76%" stop-color="#D7C4A2"/>
      <stop offset="100%" stop-color="#9E8A6A"/>
    </linearGradient>
    <radialGradient id="{{id}}-water" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#E4F6FF"/>
      <stop offset="55%" stop-color="#9BD0EA"/>
      <stop offset="100%" stop-color="#5B95B8"/>
    </radialGradient>
    <linearGradient id="{{id}}-bird" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D9A874"/>
      <stop offset="65%" stop-color="#A87444"/>
      <stop offset="100%" stop-color="#6F4724"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-bird-bath">
    ${castShadowEllipse(160, 298, 92, 14, 0.25)}

    <!-- Mossy circular stone plinth base -->
    <ellipse cx="160" cy="292" rx="72" ry="18" fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 96 286 C 102 268 124 258 160 258 C 196 258 218 268 224 286 C 204 298 116 298 96 286 Z"
          fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Delicate moss tufts around plinth -->
    <path d="M 92 294 Q 108 282 126 294 Q 154 284 184 296 Q 212 284 228 294" fill="none" stroke="#759E40" stroke-width="5" stroke-linecap="round" opacity="0.85"/>

    <!-- Sculpted baluster stone pedestal column -->
    <path d="M 134 148 L 186 148 C 178 176 196 206 192 232 C 188 250 198 260 206 268 L 114 268 C 122 260 132 250 128 232 C 124 206 142 176 134 148 Z"
          fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Climbing emerald ivy vine winding up pedestal -->
    <path d="M 132 260 C 148 238 178 214 166 184 C 158 168 148 160 156 148" fill="none" stroke="#537A30" stroke-width="2.6" stroke-linecap="round"/>
    ${ivyLeaf(142, 240, -32, 0.68, '#7CA848')}
    ${ivyLeaf(172, 212, 34, 0.72, '#8EB854')}
    ${ivyLeaf(154, 182, -26, 0.65, '#6E9A3E')}

    <!-- Carved scalloped bowl underside -->
    <path d="M 48 96 C 56 132 96 154 160 154 C 224 154 264 132 272 96 Z"
          fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Fluted gadrooning lines on bowl exterior -->
    <g stroke="${PALETTE.inkSoft}" stroke-width="1.4" opacity="0.55">
      <path d="M 88 112 Q 100 136 118 146"/>
      <path d="M 124 118 Q 130 140 138 150"/>
      <path d="M 160 120 L 160 152"/>
      <path d="M 196 118 Q 190 140 182 150"/>
      <path d="M 232 112 Q 220 136 202 146"/>
    </g>

    <!-- Wide elliptical stone rim and shimmering blue water basin -->
    <ellipse cx="160" cy="92" rx="116" ry="30" fill="url(#{{id}}-stone)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="160" cy="91" rx="96" ry="21" fill="url(#{{id}}-water)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Gentle concentric water ripples & bright droplet -->
    <ellipse cx="152" cy="91" rx="42" ry="9" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.72"/>
    <ellipse cx="152" cy="91" rx="18" ry="4" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.85"/>
    <circle cx="152" cy="87" r="3" fill="#FFFFFF" opacity="0.9"/>

    <!-- Sweet little songbird perched on right rim -->
    <g id="{{id}}-songbird" transform="translate(208,68)">
      <!-- Tail feathers -->
      <path d="M 14 -6 L 44 -16 L 40 -6 L 16 2 Z" fill="#8C5D32" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Plump round body -->
      <ellipse cx="0" cy="0" rx="22" ry="14" transform="rotate(-12 0 0)" fill="url(#{{id}}-bird)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Wing feather shading -->
      <path d="M -4 -4 C 6 -8 18 -4 20 4 C 10 8 -2 6 -4 -4 Z" fill="#8C5D32" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <!-- Little round head & beak -->
      <circle cx="-18" cy="-12" r="11" fill="url(#{{id}}-bird)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <polygon points="-28,-13 -38,-9 -27,-6" fill="#E3AD48" stroke="${PALETTE.ink}" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="-21" cy="-14" r="2.2" fill="${PALETTE.inkDark}"/>
      <circle cx="-21.6" cy="-14.6" r="0.8" fill="#FFFFFF"/>
      <!-- Perched tiny feet -->
      <path d="M -2 12 L -4 21 M 6 12 L 8 20" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linecap="round"/>
    </g>
  </g>`,
};

const secretGardenWaterB: SvgAssetDef = {
  id: 'secret-garden-water-b',
  name: 'Lily fountain',
  ariaLabel: 'Blue and gold scalloped ceramic tiled garden pool fountain with blooming pink waterlilies and arching water plume',
  viewBox: '0 0 320 320',
  anchor: { x: 160, y: 298 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-tile-blue" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#356488"/>
      <stop offset="35%" stop-color="#5B95BD"/>
      <stop offset="72%" stop-color="#457AA3"/>
      <stop offset="100%" stop-color="#294F6D"/>
    </linearGradient>
    <linearGradient id="{{id}}-stone-rim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#BDA988"/>
      <stop offset="40%" stop-color="#F2E7CF"/>
      <stop offset="78%" stop-color="#D9C7A5"/>
      <stop offset="100%" stop-color="#9E8A68"/>
    </linearGradient>
    <radialGradient id="{{id}}-pool-water" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#B9E7FA"/>
      <stop offset="56%" stop-color="#60A3CA"/>
      <stop offset="100%" stop-color="#366E94"/>
    </radialGradient>
    <linearGradient id="{{id}}-jet-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="55%" stop-color="#C9EEFF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#87C9E8" stop-opacity="0.45"/>
    </linearGradient>
    <clipPath id="{{id}}-basin-clip">
      <path d="M 24 186 C 32 254 88 292 160 292 C 232 292 288 254 296 186 C 266 210 218 222 160 222 C 102 222 54 210 24 186 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-lily-fountain">
    ${castShadowEllipse(160, 294, 118, 16, 0.28)}

    <!-- Tiled hemispherical fountain basin -->
    <path d="M 24 186 C 32 254 88 292 160 292 C 232 292 288 254 296 186 Z"
          fill="url(#{{id}}-tile-blue)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Scalloped golden Moroccan / fish-scale tile lattice across basin -->
    <g clip-path="url(#{{id}}-basin-clip)" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2" opacity="0.88">
      ${[0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) => {
          const x = 32 + i * 36;
          return `<path d="M ${x - 18} 204 Q ${x} 234 ${x + 18} 204"/>
                  <path d="M ${x} 232 Q ${x + 18} 262 ${x + 36} 232"/>
                  <path d="M ${x - 18} 260 Q ${x} 290 ${x + 18} 260"/>`;
        })
        .join('')}
    </g>
    <!-- Stone foot ring -->
    <ellipse cx="160" cy="288" rx="68" ry="12" fill="url(#{{id}}-stone-rim)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <path d="M 24 186 C 32 254 88 292 160 292 C 232 292 288 254 296 186" fill="none" stroke="${PALETTE.ink}" stroke-width="2.4"/>

    <!-- Wide sculpted limestone rim & shimmering blue water pool -->
    <ellipse cx="160" cy="182" rx="138" ry="42" fill="url(#{{id}}-stone-rim)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <ellipse cx="160" cy="182" rx="122" ry="33" fill="url(#{{id}}-pool-water)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Green notched lily pads floating on water -->
    <g id="{{id}}-lily-pads">
      <path d="M 102 184 A 28 11 0 1 1 82 178 L 102 184 Z" fill="#6D9B40" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <path d="M 222 186 A 28 11 0 1 0 242 180 L 222 186 Z" fill="#7CA84B" stroke="${PALETTE.ink}" stroke-width="1.5"/>
      <path d="M 142 198 A 20 8 0 1 1 128 194 L 142 198 Z" fill="#5D8936" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    </g>

    <!-- Two blooming pink waterlilies -->
    <g id="{{id}}-waterlilies">
      <!-- Left lotus -->
      <g transform="translate(96,174)">
        <path d="M 0 2 L -18 -4 C -10 -12 0 -10 0 2 Z M 0 2 L 18 -4 C 10 -12 0 -10 0 2 Z M 0 2 L -12 -14 C -4 -18 4 -12 0 2 Z M 0 2 L 12 -14 C 4 -18 -4 -12 0 2 Z M 0 2 L 0 -18 C -6 -10 6 -10 0 2 Z"
              fill="#FBC5D4" stroke="${PALETTE.ink}" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="0" cy="-3" r="4" fill="#F8CE52"/>
      </g>
      <!-- Right lotus -->
      <g transform="translate(226,174)">
        <path d="M 0 2 L -18 -4 C -10 -12 0 -10 0 2 Z M 0 2 L 18 -4 C 10 -12 0 -10 0 2 Z M 0 2 L -12 -14 C -4 -18 4 -12 0 2 Z M 0 2 L 12 -14 C 4 -18 -4 -12 0 2 Z M 0 2 L 0 -18 C -6 -10 6 -10 0 2 Z"
              fill="#FBC5D4" stroke="${PALETTE.ink}" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="0" cy="-3" r="4" fill="#F8CE52"/>
      </g>
    </g>

    <!-- Sparkling multi-stream arching fountain plume -->
    <g id="{{id}}-fountain-jet">
      <!-- Splash foam rings at center -->
      <ellipse cx="160" cy="182" rx="46" ry="12" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/>
      <ellipse cx="160" cy="182" rx="28" ry="8" fill="#E8FAFF" opacity="0.72"/>
      <!-- Arching translucent water curtain -->
      <path d="M 126 180 C 128 112 140 74 160 74 C 180 74 192 112 194 180 C 182 186 138 186 126 180 Z"
            fill="url(#{{id}}-jet-water)" stroke="#A7DEF5" stroke-width="1.4"/>
      <!-- Rising central water jet streams -->
      <path d="M 160 182 L 160 76 M 156 182 C 154 122 146 84 134 114 C 128 134 128 160 130 180 M 164 182 C 166 122 174 84 186 114 C 192 134 192 160 190 180"
            fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.88"/>
      <!-- Tiny sparkling mist droplets -->
      <circle cx="144" cy="68" r="2.6" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="176" cy="66" r="2.4" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="160" cy="58" r="3" fill="#FFFFFF" opacity="0.92"/>
      <circle cx="122" cy="136" r="2.2" fill="#E2F7FF" opacity="0.85"/>
      <circle cx="198" cy="134" r="2.2" fill="#E2F7FF" opacity="0.85"/>
    </g>
  </g>`,
};

const secretGardenAccentA: SvgAssetDef = {
  id: 'secret-garden-accent-a',
  name: 'Watering can',
  ariaLabel: 'Antique brushed-brass garden watering can with curved arched handle, botanical leaf relief, and rose sprinkler spout',
  viewBox: '0 0 240 220',
  anchor: { x: 112, y: 198 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-brass-body" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#A67428"/>
      <stop offset="32%" stop-color="#F6D87B"/>
      <stop offset="68%" stop-color="#DFAD44"/>
      <stop offset="100%" stop-color="#8B5C1B"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass-spout" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FCE491"/>
      <stop offset="65%" stop-color="#D49E35"/>
      <stop offset="100%" stop-color="#8F601D"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-watering-can">
    ${castShadowEllipse(108, 198, 68, 12, 0.24)}

    <!-- Long curved arched carry handle -->
    <path d="M 60 156 C 14 148 16 48 64 38 C 98 30 128 54 134 86"
          fill="none" stroke="${PALETTE.ink}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 60 156 C 14 148 16 48 64 38 C 98 30 128 54 134 86"
          fill="none" stroke="url(#{{id}}-brass-spout)" stroke-width="9" stroke-linecap="round"/>

    <!-- Long tapered watering spout & perforated sprinkler rose -->
    <path d="M 140 166 L 200 72 L 210 80 L 154 178 Z"
          fill="url(#{{id}}-brass-spout)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 192 64 C 198 54 218 62 224 78 C 228 88 220 96 208 92 L 190 78 Z"
          fill="url(#{{id}}-brass-spout)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Sprinkler rose face with perforated holes -->
    <ellipse cx="216" cy="72" rx="16" ry="9" transform="rotate(42 216 72)" fill="#FCE597" stroke="${PALETTE.ink}" stroke-width="2"/>
    <g fill="${PALETTE.ink}">
      <circle cx="212" cy="68" r="1.4"/><circle cx="218" cy="72" r="1.4"/><circle cx="222" cy="77" r="1.4"/>
      <circle cx="216" cy="64" r="1.3"/><circle cx="209" cy="73" r="1.3"/><circle cx="215" cy="78" r="1.3"/>
    </g>

    <!-- Tapered cylindrical watering can body -->
    <path d="M 54 88 L 146 88 L 156 184 C 156 196 130 202 100 202 C 70 202 44 196 44 184 Z"
          fill="url(#{{id}}-brass-body)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Half-covered top splash guard & opening -->
    <ellipse cx="100" cy="88" rx="46" ry="12" fill="#8C5E1C" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 54 88 C 54 80 74 75 100 75 L 100 99 C 74 99 54 95 54 88 Z"
          fill="url(#{{id}}-brass-spout)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    <!-- Rim molding rings -->
    <path d="M 53 96 C 72 103 128 103 147 96" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <path d="M 45 180 C 70 190 130 190 155 180" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8"/>

    <!-- Embossed botanical leafy sprig relief on body -->
    <g fill="#EBC258" stroke="#7A4F14" stroke-width="1.5" stroke-linejoin="round">
      <path d="M 76 172 C 92 152 106 132 122 114" fill="none" stroke="#7A4F14" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="88" cy="144" rx="11" ry="5.5" transform="rotate(-48 88 144)"/>
      <ellipse cx="106" cy="154" rx="11" ry="5.5" transform="rotate(14 106 154)"/>
      <ellipse cx="102" cy="126" rx="10" ry="5" transform="rotate(-40 102 126)"/>
      <ellipse cx="118" cy="136" rx="10" ry="5" transform="rotate(16 118 136)"/>
      <ellipse cx="124" cy="114" rx="8.5" ry="4.5" transform="rotate(-24 124 114)"/>
    </g>
  </g>`,
};

const secretGardenAccentB: SvgAssetDef = {
  id: 'secret-garden-accent-b',
  name: 'Garden lantern',
  ariaLabel: 'Ornate spherical antique brass and glass garden lantern with warm glowing candle and leafy brass filigree',
  viewBox: '0 0 240 220',
  anchor: { x: 120, y: 202 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-lantern-glow" cx="50%" cy="48%" r="55%">
      <stop offset="0%" stop-color="#FFFDF0"/>
      <stop offset="38%" stop-color="#FFE680"/>
      <stop offset="76%" stop-color="#E7B342"/>
      <stop offset="100%" stop-color="#B07A22"/>
    </radialGradient>
    <radialGradient id="{{id}}-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFEE96" stop-opacity="0.44"/>
      <stop offset="52%" stop-color="#FFEE96" stop-opacity="0.14"/>
      <stop offset="78%" stop-color="#FFEE96" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFEE96" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-garden-lantern">
    ${castShadowEllipse(120, 202, 54, 10, 0.25)}
    <circle cx="120" cy="122" r="82" fill="url(#{{id}}-aura)"/>

    <!-- Top brass carrying ring -->
    <circle cx="120" cy="30" r="14" fill="none" stroke="${PALETTE.ink}" stroke-width="7"/>
    <circle cx="120" cy="30" r="14" fill="none" stroke="${PALETTE.brassLight}" stroke-width="3.6"/>

    <!-- Turned flared brass pedestal foot -->
    <path d="M 96 174 L 144 174 C 148 186 160 192 164 198 C 148 206 92 206 76 198 C 80 192 92 186 96 174 Z"
          fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="120" cy="176" rx="34" ry="8" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Glowing spherical glass lantern globe -->
    <circle cx="120" cy="122" r="56" fill="url(#{{id}}-lantern-glow)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <!-- Inner luminous flame core -->
    <path d="M 120 96 C 129 112 132 126 120 136 C 108 126 111 112 120 96 Z" fill="#FFFDF5" opacity="0.92"/>
    <!-- Curved meridian brass ribs & delicate climbing leaf filigree -->
    <ellipse cx="120" cy="122" rx="28" ry="56" fill="none" stroke="${PALETTE.brassMid}" stroke-width="4.2"/>
    <ellipse cx="120" cy="122" rx="28" ry="56" fill="none" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <line x1="65" y1="122" x2="175" y2="122" stroke="${PALETTE.brassMid}" stroke-width="3.8"/>
    <line x1="65" y1="122" x2="175" y2="122" stroke="${PALETTE.ink}" stroke-width="1.2"/>
    <!-- Botanical leaf filigree hugging glass globe -->
    <g fill="#7FA54B" stroke="${PALETTE.ink}" stroke-width="1.2">
      <ellipse cx="80" cy="112" rx="9" ry="4.5" transform="rotate(-38 80 112)"/>
      <ellipse cx="86" cy="136" rx="9" ry="4.5" transform="rotate(28 86 136)"/>
      <ellipse cx="160" cy="112" rx="9" ry="4.5" transform="rotate(38 160 112)"/>
      <ellipse cx="154" cy="136" rx="9" ry="4.5" transform="rotate(-28 154 136)"/>
    </g>

    <!-- Stepped domed brass cap & neck collar -->
    <path d="M 80 74 C 92 52 148 52 160 74 Z" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="120" cy="74" rx="42" ry="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="120" cy="52" r="9" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

export const secretGardenArt: RoomArtDefinition = {
  roomId: 'secret-garden',
  name: 'Secret Garden',
  storey: 4,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['The Hidden Door', 'Waterlily Wishes'],
  shell: secretGardenShell,
  shellOverlay: secretGardenShellOverlay,
  supportingAssets: [
    secretGardenWallIvy,
    secretGardenWallWisteria,
    secretGardenPathMoss,
    secretGardenPathBlossom,
    secretGardenFoliageFoxgloves,
    secretGardenFoliageHydrangea,
    secretGardenGlowFireflies,
    secretGardenGlowDragonflies,
  ],
  pairAssets: [
    secretGardenDoorA,
    secretGardenDoorB,
    secretGardenWaterA,
    secretGardenWaterB,
    secretGardenAccentA,
    secretGardenAccentB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Garden canopy',
      slotType: 'wallpaper',
      x: 64,
      y: 60,
      width: 872,
      height: 560,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 205, y: 155 },
    },
    {
      slotId: 'floor',
      label: 'Garden path',
      slotType: 'floor',
      x: 64,
      y: 600,
      width: 872,
      height: 148,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 495, y: 702 },
    },
    {
      slotId: 'foliage',
      label: 'Garden plants',
      slotType: 'plant',
      x: 64,
      y: 260,
      width: 872,
      height: 465,
      zIndex: 35,
      editable: true,
      acceptsSharedTypes: ['plant'],
      hotspot: { x: 832, y: 462 },
    },
    {
      slotId: 'door',
      label: 'Garden door',
      slotType: 'feature',
      x: 274,
      y: 184,
      width: 452,
      height: 438,
      zIndex: 50,
      editable: true,
      hotspot: { x: 500, y: 405 },
    },
    {
      slotId: 'water',
      label: 'Garden water feature',
      slotType: 'furniture',
      x: 82,
      y: 452,
      width: 288,
      height: 268,
      zIndex: 62,
      editable: true,
      hotspot: { x: 224, y: 586 },
    },
    {
      slotId: 'accent',
      label: 'Garden accent',
      slotType: 'accessory',
      x: 668,
      y: 545,
      width: 196,
      height: 176,
      zIndex: 72,
      editable: true,
      acceptsSharedTypes: ['accessory', 'side-light'],
      hotspot: { x: 762, y: 638 },
    },
    {
      slotId: 'ambient',
      label: 'Garden light',
      slotType: 'ambient',
      x: 64,
      y: 70,
      width: 872,
      height: 480,
      zIndex: 90,
      editable: true,
      hotspot: { x: 716, y: 178 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'secret-garden-door-a',
      slotId: 'door',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
      stripOrder: 1,
    },
    {
      assetId: 'secret-garden-door-b',
      slotId: 'door',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Moon and Stars'],
      stripOrder: 2,
    },
    {
      assetId: 'secret-garden-water-a',
      slotId: 'water',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Fairy Garden'],
      stripOrder: 3,
    },
    {
      assetId: 'secret-garden-water-b',
      slotId: 'water',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Under the Sea'],
      stripOrder: 4,
    },
    {
      assetId: 'secret-garden-accent-a',
      slotId: 'accent',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'secret-garden-accent-b',
      slotId: 'accent',
      slotType: 'accessory',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Moon and Stars'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'secret-garden-wall-ivy',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'secret-garden-wall-wisteria',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'secret-garden-path-moss',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'secret-garden-path-blossom',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'English Country Cottage'],
    },
    {
      assetId: 'secret-garden-foliage-foxgloves',
      slotId: 'foliage',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'secret-garden-foliage-hydrangea',
      slotId: 'foliage',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
    },
    {
      assetId: 'secret-garden-glow-fireflies',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Fairy Garden', 'Moon and Stars'],
    },
    {
      assetId: 'secret-garden-glow-dragonflies',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
    },
  ],
  lookA: {
    wallpaper: 'secret-garden-wall-ivy',
    floor: 'secret-garden-path-moss',
    foliage: 'secret-garden-foliage-foxgloves',
    door: 'secret-garden-door-a',
    water: 'secret-garden-water-a',
    accent: 'secret-garden-accent-a',
    ambient: 'secret-garden-glow-fireflies',
  },
  lookB: {
    wallpaper: 'secret-garden-wall-wisteria',
    floor: 'secret-garden-path-blossom',
    foliage: 'secret-garden-foliage-hydrangea',
    door: 'secret-garden-door-b',
    water: 'secret-garden-water-b',
    accent: 'secret-garden-accent-b',
    ambient: 'secret-garden-glow-dragonflies',
  },
  starterLayout: {
    wallpaper: 'secret-garden-wall-ivy',
    floor: 'secret-garden-path-moss',
    foliage: 'secret-garden-foliage-foxgloves',
    door: 'secret-garden-door-a',
    water: 'secret-garden-water-a',
    accent: 'secret-garden-accent-a',
    ambient: 'secret-garden-glow-fireflies',
  },
};
