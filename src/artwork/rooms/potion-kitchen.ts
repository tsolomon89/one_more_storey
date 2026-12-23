import {
  PALETTE,
  castShadowEllipse,
  carvedOakRoomOverlay,
  oakFrameDefs,
  sparkleMarkup,
} from '../tokens';
import type { RoomArtDefinition, SvgAssetDef } from '../types';

/**
 * Helper: renders a small corked glass potion bottle for background apothecary shelves.
 */
function shelfBottle(
  x: number,
  baseY: number,
  w: number,
  h: number,
  liquid: string,
  highlight: string,
  round = false,
): string {
  const neckW = Math.max(10, w * 0.34);
  const neckX = x + (w - neckW) / 2;
  const bodyTop = baseY - h * 0.68;
  const bodyPath = round
    ? `<ellipse cx="${(x + w / 2).toFixed(1)}" cy="${(baseY - h * 0.34).toFixed(1)}" rx="${(w / 2).toFixed(1)}" ry="${(h * 0.34).toFixed(1)}" fill="${liquid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>`
    : `<rect x="${x.toFixed(1)}" y="${bodyTop.toFixed(1)}" width="${w.toFixed(1)}" height="${(h * 0.68).toFixed(1)}" rx="6" fill="${liquid}" stroke="${PALETTE.ink}" stroke-width="1.8"/>`;
  return `<g>
    ${bodyPath}
    <rect x="${neckX.toFixed(1)}" y="${(baseY - h * 0.88).toFixed(1)}" width="${neckW.toFixed(1)}" height="${(h * 0.24).toFixed(1)}" rx="2" fill="#F2ECE2" fill-opacity="0.7" stroke="${PALETTE.ink}" stroke-width="1.5"/>
    <rect x="${(neckX + 1.5).toFixed(1)}" y="${(baseY - h).toFixed(1)}" width="${(neckW - 3).toFixed(1)}" height="${(h * 0.14).toFixed(1)}" rx="2" fill="#C98F54" stroke="${PALETTE.ink}" stroke-width="1.4"/>
    <ellipse cx="${(x + w * 0.35).toFixed(1)}" cy="${(baseY - h * 0.42).toFixed(1)}" rx="${(w * 0.12).toFixed(1)}" ry="${(h * 0.16).toFixed(1)}" fill="${highlight}" opacity="0.62"/>
  </g>`;
}

const potionKitchenShell: SvgAssetDef = {
  id: 'potion-kitchen-shell',
  name: 'Potion kitchen stone alcove',
  ariaLabel: 'Cottage apothecary stone arch alcove with fixed wooden shelves, spellbooks, and climbing green ivy',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-stone-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#221636" stop-opacity="0.28"/>
      <stop offset="22%" stop-color="#221636" stop-opacity="0"/>
      <stop offset="86%" stop-color="#221636" stop-opacity="0"/>
      <stop offset="100%" stop-color="#221636" stop-opacity="0.24"/>
    </linearGradient>
    <linearGradient id="{{id}}-shelf" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D7B28E" stop-opacity="0.96"/>
      <stop offset="55%" stop-color="#9A725B" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#5E4038" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="{{id}}-plinth-stone" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#6B5A68"/>
      <stop offset="48%" stop-color="#877582"/>
      <stop offset="100%" stop-color="#5B4B59"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-stone-arch-relief">
    <!-- Subtle architectural depth wash keeping underlying stone colourway (plum or teal-amber) fully visible -->
    <rect x="64" y="60" width="872" height="560" fill="url(#{{id}}-stone-shade)"/>

    <!-- Fixed stone archway voussoir blocks & mortar lines -->
    <path d="M 206 620 L 206 348 C 206 184 336 112 500 112 C 664 112 794 184 794 348 L 794 620"
          fill="none" stroke="${PALETTE.ink}" stroke-width="3.2"/>
    <path d="M 164 620 L 164 346 C 164 148 314 78 500 78 C 686 78 836 148 836 346 L 836 620"
          fill="none" stroke="${PALETTE.ink}" stroke-width="2.4" opacity="0.72"/>
    <!-- Radial arch keystone mortar seams -->
    <g stroke="${PALETTE.ink}" stroke-width="1.8" opacity="0.62">
      <line x1="206" y1="316" x2="164" y2="306"/>
      <line x1="224" y1="252" x2="184" y2="232"/>
      <line x1="264" y1="194" x2="232" y2="164"/>
      <line x1="326" y1="148" x2="304" y2="112"/>
      <line x1="406" y1="120" x2="396" y2="82"/>
      <line x1="500" y1="112" x2="500" y2="76"/>
      <line x1="594" y1="120" x2="604" y2="82"/>
      <line x1="674" y1="148" x2="696" y2="112"/>
      <line x1="736" y1="194" x2="768" y2="164"/>
      <line x1="776" y1="252" x2="816" y2="232"/>
      <line x1="794" y1="316" x2="836" y2="306"/>
    </g>
    <!-- Subtle wall stone block courses left & right -->
    <g stroke="${PALETTE.ink}" stroke-width="1.4" opacity="0.34">
      <line x1="64" y1="244" x2="164" y2="244"/><line x1="64" y1="336" x2="164" y2="336"/>
      <line x1="64" y1="432" x2="164" y2="432"/><line x1="64" y1="528" x2="164" y2="528"/>
      <line x1="836" y1="244" x2="936" y2="244"/><line x1="836" y1="336" x2="936" y2="336"/>
      <line x1="836" y1="432" x2="936" y2="432"/><line x1="836" y1="528" x2="936" y2="528"/>
    </g>
  </g>

  <g id="{{id}}-apothecary-shelves">
    <!-- Left pillar shelves (2 tiers) -->
    <rect x="74" y="346" width="166" height="16" rx="3" fill="url(#{{id}}-shelf)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="74" y="454" width="174" height="16" rx="3" fill="url(#{{id}}-shelf)" stroke="${PALETTE.ink}" stroke-width="2.1"/>

    <!-- Center-left recessed alcove shelves (2 tiers) -->
    <rect x="242" y="294" width="196" height="16" rx="3" fill="url(#{{id}}-shelf)" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <rect x="242" y="388" width="144" height="16" rx="3" fill="url(#{{id}}-shelf)" stroke="${PALETTE.ink}" stroke-width="2.1"/>

    <!-- Right apothecary shelf (holds Pair 2 hero bottle cleanly at y=386!) -->
    <rect x="658" y="384" width="268" height="17" rx="3" fill="url(#{{id}}-shelf)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Right carved opaque stone grimoire book plinth (y=492..632, solid backing hides wall mortar & skirting) -->
    <rect x="758" y="510" width="156" height="122" fill="url(#{{id}}-plinth-stone)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="772" y="522" width="128" height="92" rx="3" fill="#6F5E6B" stroke="${PALETTE.ink}" stroke-width="1.6"/>
    <rect x="780" y="530" width="112" height="76" rx="2" fill="none" stroke="#9B8996" stroke-width="1.3" opacity="0.65"/>
    <rect x="752" y="620" width="168" height="14" rx="2" fill="#5D4D5A" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="748" y="492" width="174" height="18" rx="3" fill="url(#{{id}}-shelf)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Three leaning leather-bound potion spellbooks & herbal sprig on right plinth -->
    <g id="{{id}}-spellbooks">
      <path d="M 768 490 C 756 462 764 438 782 446 C 788 430 806 436 802 464 C 812 456 820 468 806 490 Z"
            fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <g transform="translate(822,424) rotate(11)">
        <rect x="0" y="0" width="24" height="68" rx="3" fill="#4D784B" stroke="${PALETTE.ink}" stroke-width="1.8"/>
        <line x1="2" y1="14" x2="22" y2="14" stroke="${PALETTE.brassLight}" stroke-width="2"/>
        <line x1="2" y1="54" x2="22" y2="54" stroke="${PALETTE.brassLight}" stroke-width="2"/>
      </g>
      <g transform="translate(852,422) rotate(14)">
        <rect x="0" y="0" width="26" height="70" rx="3" fill="#C97D3A" stroke="${PALETTE.ink}" stroke-width="1.8"/>
        <line x1="2" y1="16" x2="24" y2="16" stroke="${PALETTE.brassLight}" stroke-width="2"/>
        <line x1="2" y1="54" x2="24" y2="54" stroke="${PALETTE.brassLight}" stroke-width="2"/>
      </g>
      <g transform="translate(884,424) rotate(12)">
        <rect x="0" y="0" width="24" height="68" rx="3" fill="#B5463F" stroke="${PALETTE.ink}" stroke-width="1.8"/>
        <line x1="2" y1="14" x2="22" y2="14" stroke="${PALETTE.brassLight}" stroke-width="2"/>
        <line x1="2" y1="54" x2="22" y2="54" stroke="${PALETTE.brassLight}" stroke-width="2"/>
      </g>
    </g>
  </g>

  <g id="{{id}}-climbing-ivy">
    <!-- Lush green storybook ivy cascading from top-left and top-right corners -->
    <g fill="${PALETTE.leafMid}" stroke="${PALETTE.ink}" stroke-width="1.6">
      <path d="M 74 112 C 110 88 158 98 144 134 C 114 148 84 136 74 112 Z"/>
      <path d="M 134 96 C 176 72 222 86 204 128 C 174 138 142 126 134 96 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 192 92 C 234 74 276 92 254 134 C 224 142 198 122 192 92 Z"/>
      <path d="M 96 154 C 134 138 166 158 146 192 C 118 198 98 182 96 154 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 72 194 C 106 184 126 208 106 238 C 82 238 68 220 72 194 Z"/>
      <path d="M 244 102 C 276 86 308 104 290 140 C 266 146 248 128 244 102 Z" fill="${PALETTE.leafBright}"/>

      <path d="M 926 114 C 890 88 842 98 856 134 C 886 148 916 136 926 114 Z"/>
      <path d="M 866 96 C 824 72 778 86 796 128 C 826 138 858 126 866 96 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 904 156 C 866 140 834 160 854 194 C 882 200 902 184 904 156 Z" fill="${PALETTE.leafBright}"/>
      <path d="M 926 196 C 892 186 874 210 894 240 C 916 240 930 222 926 196 Z"/>
    </g>
  </g>`,
};

const potionKitchenOverlay: SvgAssetDef = {
  id: 'potion-kitchen-frame-overlay',
  name: 'Potion kitchen carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the potion kitchen',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>${oakFrameDefs('{{id}}')}</defs>
  ${carvedOakRoomOverlay('{{id}}', 'floral')}`,
};

/* ---------- Pair 1: Magical Cauldrons ---------- */

const potionVesselA: SvgAssetDef = {
  id: 'potion-kitchen-vessel-a',
  name: 'Midnight cauldron',
  ariaLabel: 'Midnight-blue enamelled cauldron decorated with a golden crescent moon, twinkling stars, and brass feet',
  viewBox: '0 0 376 300',
  anchor: { x: 188, y: 278 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-enamel" cx="46%" cy="38%" r="62%">
      <stop offset="0%" stop-color="#5B5288"/>
      <stop offset="52%" stop-color="#3A3364"/>
      <stop offset="86%" stop-color="#251F44"/>
      <stop offset="100%" stop-color="#191430"/>
    </radialGradient>
    <radialGradient id="{{id}}-ember" cx="50%" cy="94%" r="48%">
      <stop offset="0%" stop-color="#FFD966" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#F09E38" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#F09E38" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#9A6818"/>
      <stop offset="35%" stop-color="#FAE078"/>
      <stop offset="65%" stop-color="#E4AC3A"/>
      <stop offset="100%" stop-color="#835312"/>
    </linearGradient>
    <radialGradient id="{{id}}-brew" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#E8FFF2"/>
      <stop offset="60%" stop-color="#9EF0C5"/>
      <stop offset="100%" stop-color="#4EB38B"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(188, 280, 148, 16, 0.28)}
  </g>

  <g id="{{id}}-feet">
    <!-- Left curved golden lion-paw foot -->
    <path d="M 102 222 C 88 242 84 260 66 268 C 58 272 60 284 74 284 C 94 284 108 264 124 236 Z"
          fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Right curved golden lion-paw foot -->
    <path d="M 274 222 C 288 242 292 260 310 268 C 318 272 316 284 302 284 C 282 284 268 264 252 236 Z"
          fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Subtle back center foot -->
    <path d="M 178 244 L 198 244 L 194 270 L 182 270 Z" fill="#8C5B16" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>

  <g id="{{id}}-cauldron-body">
    <!-- Plump midnight-blue rounded cauldron vessel -->
    <path d="M 74 52 C 46 84 38 148 64 198 C 90 246 144 262 188 262 C 232 262 286 246 312 198 C 338 148 330 84 302 52 Z"
          fill="url(#{{id}}-enamel)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Warm golden hearth underside sheen -->
    <path d="M 74 52 C 46 84 38 148 64 198 C 90 246 144 262 188 262 C 232 262 286 246 312 198 C 338 148 330 84 302 52 Z"
          fill="url(#{{id}}-ember)"/>

    <!-- Rolled brass-lined cauldron mouth & glowing mint potion surface -->
    <ellipse cx="188" cy="48" rx="122" ry="22" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <ellipse cx="188" cy="48" rx="108" ry="15" fill="url(#{{id}}-brew)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="174" cy="46" rx="46" ry="6" fill="#FFFFFF" opacity="0.48"/>

    <!-- Twin hanging brass side rings -->
    <g id="{{id}}-handles">
      <circle cx="52" cy="108" r="22" fill="none" stroke="${PALETTE.ink}" stroke-width="11"/>
      <circle cx="52" cy="108" r="22" fill="none" stroke="url(#{{id}}-brass)" stroke-width="6.5"/>
      <circle cx="64" cy="96" r="10" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>

      <circle cx="324" cy="108" r="22" fill="none" stroke="${PALETTE.ink}" stroke-width="11"/>
      <circle cx="324" cy="108" r="22" fill="none" stroke="url(#{{id}}-brass)" stroke-width="6.5"/>
      <circle cx="312" cy="96" r="10" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>

    <!-- Sculpted golden crescent moon & starry enamel decoration -->
    <path d="M 204 106 C 170 106 146 132 150 166 C 154 200 186 218 218 206 C 228 202 234 196 238 188 C 210 196 184 180 180 156 C 176 134 188 114 208 106 Z"
          fill="#FCE27A" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    ${sparkleMarkup(114, 154, 14, '#FFF3A8', '#B87E1E')}
    ${sparkleMarkup(258, 158, 12, '#FFF3A8', '#B87E1E')}
    ${sparkleMarkup(236, 124, 9, '#FFF3A8', '#B87E1E')}
    ${sparkleMarkup(146, 198, 9, '#FFF3A8', '#B87E1E')}
    ${sparkleMarkup(234, 212, 10, '#FFF3A8', '#B87E1E')}
    <g fill="#FFF5BA" opacity="0.88">
      <circle cx="96" cy="126" r="3"/><circle cx="132" cy="116" r="2.6"/>
      <circle cx="272" cy="124" r="3"/><circle cx="282" cy="186" r="2.6"/>
      <circle cx="116" cy="196" r="2.4"/><circle cx="188" cy="232" r="2.8"/>
    </g>
  </g>`,
};

const potionVesselB: SvgAssetDef = {
  id: 'potion-kitchen-vessel-b',
  name: 'Copper sun cauldron',
  ariaLabel: 'Hammered antique copper cauldron embossed with a radiant golden sun medallion and brass feet',
  viewBox: '0 0 376 300',
  anchor: { x: 188, y: 278 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-copper" cx="44%" cy="38%" r="64%">
      <stop offset="0%" stop-color="#F6B87A"/>
      <stop offset="44%" stop-color="#C9733C"/>
      <stop offset="82%" stop-color="#964920"/>
      <stop offset="100%" stop-color="#612A10"/>
    </radialGradient>
    <radialGradient id="{{id}}-ember" cx="50%" cy="94%" r="48%">
      <stop offset="0%" stop-color="#FFE484" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#F4A542" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#F4A542" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#9A6818"/>
      <stop offset="35%" stop-color="#FAE078"/>
      <stop offset="65%" stop-color="#E4AC3A"/>
      <stop offset="100%" stop-color="#835312"/>
    </linearGradient>
    <radialGradient id="{{id}}-brew" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#FFFBE2"/>
      <stop offset="58%" stop-color="#FFD478"/>
      <stop offset="100%" stop-color="#E28B34"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-shadow">
    ${castShadowEllipse(188, 280, 148, 16, 0.28)}
  </g>

  <g id="{{id}}-feet">
    <path d="M 102 222 C 88 242 84 260 66 268 C 58 272 60 284 74 284 C 94 284 108 264 124 236 Z"
          fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 274 222 C 288 242 292 260 310 268 C 318 272 316 284 302 284 C 282 284 268 264 252 236 Z"
          fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 178 244 L 198 244 L 194 270 L 182 270 Z" fill="#8C5B16" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>

  <g id="{{id}}-cauldron-body">
    <path d="M 74 52 C 46 84 38 148 64 198 C 90 246 144 262 188 262 C 232 262 286 246 312 198 C 338 148 330 84 302 52 Z"
          fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 74 52 C 46 84 38 148 64 198 C 90 246 144 262 188 262 C 232 262 286 246 312 198 C 338 148 330 84 302 52 Z"
          fill="url(#{{id}}-ember)"/>
    <!-- Subtle hammered copper dimple texture highlights -->
    <g fill="#FFE4B4" opacity="0.2">
      <circle cx="96" cy="126" r="8"/><circle cx="118" cy="156" r="7"/><circle cx="94" cy="182" r="8"/>
      <circle cx="278" cy="134" r="8"/><circle cx="264" cy="176" r="7"/><circle cx="288" cy="166" r="6"/>
      <circle cx="136" cy="218" r="7"/><circle cx="242" cy="218" r="7"/>
    </g>

    <!-- Rolled copper rim & glowing golden honey potion -->
    <ellipse cx="188" cy="48" rx="122" ry="22" fill="url(#{{id}}-copper)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <ellipse cx="188" cy="48" rx="108" ry="15" fill="url(#{{id}}-brew)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <ellipse cx="174" cy="46" rx="46" ry="6" fill="#FFFFFF" opacity="0.52"/>

    <!-- Twin hanging brass side rings -->
    <g id="{{id}}-handles">
      <circle cx="52" cy="108" r="22" fill="none" stroke="${PALETTE.ink}" stroke-width="11"/>
      <circle cx="52" cy="108" r="22" fill="none" stroke="url(#{{id}}-brass)" stroke-width="6.5"/>
      <circle cx="64" cy="96" r="10" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>

      <circle cx="324" cy="108" r="22" fill="none" stroke="${PALETTE.ink}" stroke-width="11"/>
      <circle cx="324" cy="108" r="22" fill="none" stroke="url(#{{id}}-brass)" stroke-width="6.5"/>
      <circle cx="312" cy="96" r="10" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>

    <!-- Embossed 12-ray golden sun medallion -->
    <g transform="translate(188,162)">
      <path d="M 0 -64 L 11 -32 L 32 -54 L 24 -24 L 56 -32 L 32 -10 L 64 0 L 32 10 L 56 32 L 24 24 L 32 54 L 11 32 L 0 64 L -11 32 L -32 54 L -24 24 L -56 32 L -32 10 L -64 0 L -32 -10 L -56 -32 L -24 -24 L -32 -54 L -11 -32 Z"
            fill="#F9D25A" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="28" fill="#FFF2A8" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <circle cx="-6" cy="-6" r="10" fill="#FFFFFF" opacity="0.55"/>
    </g>
  </g>`,
};

/* ---------- Pair 2: Hero Apothecary Potion Flasks ---------- */

const potionBottleA: SvgAssetDef = {
  id: 'potion-kitchen-bottle-a',
  name: 'Green crystal flask',
  ariaLabel: 'Faceted green crystal potion flask glowing with sparkling emerald-mint elixir and a crystal diamond stopper',
  viewBox: '0 0 180 260',
  anchor: { x: 90, y: 244 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-glass" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#D8F3E4"/>
      <stop offset="45%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#A6DAC0"/>
    </linearGradient>
    <linearGradient id="{{id}}-elixir" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#76D88C"/>
      <stop offset="55%" stop-color="#4EB872"/>
      <stop offset="100%" stop-color="#C8F79A"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(90, 244, 48, 8, 0.24)}
  </g>
  <g id="{{id}}-flask">
    <!-- Faceted hexagonal crystal flask outer shell -->
    <polygon points="74,86 106,86 146,154 128,242 52,242 34,154"
             fill="url(#{{id}}-glass)" stroke="${PALETTE.ink}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Luminous green sparkling elixir inside lower facets -->
    <polygon points="40,156 140,156 124,236 56,236"
             fill="url(#{{id}}-elixir)" stroke="#387A50" stroke-width="1.5"/>
    <!-- Inner crystal facet bevel lines -->
    <polyline points="74,86 64,156 72,240" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.72"/>
    <polyline points="106,86 116,156 108,240" fill="none" stroke="#4D8A62" stroke-width="1.6" opacity="0.65"/>
    <line x1="36" y1="156" x2="144" y2="156" stroke="#E8FFF0" stroke-width="2" opacity="0.75"/>
    <!-- Rising potion sparkles & bubbles -->
    <g fill="#FFFEE2" opacity="0.88">
      <circle cx="76" cy="208" r="4"/><circle cx="104" cy="186" r="3.2"/>
      <circle cx="92" cy="170" r="2.4"/><circle cx="84" cy="222" r="2.6"/>
      <circle cx="110" cy="214" r="3"/>
    </g>
    <!-- Brass neck collar -->
    <rect x="68" y="68" width="44" height="18" rx="4" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Faceted diamond crystal stopper -->
    <polygon points="90,14 114,44 102,70 78,70 66,44"
             fill="#9BE4AE" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <polyline points="90,14 82,44 90,70" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/>
    <line x1="66" y1="44" x2="114" y2="44" stroke="#4D8A62" stroke-width="1.4" opacity="0.7"/>
  </g>`,
};

const potionBottleB: SvgAssetDef = {
  id: 'potion-kitchen-bottle-b',
  name: 'Amber flask',
  ariaLabel: 'Round glass apothecary flask glowing with golden-amber honey potion and a cork stopper',
  viewBox: '0 0 180 260',
  anchor: { x: 90, y: 244 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-glass" cx="35%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="52%" stop-color="#FFF2D6" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#D9B482" stop-opacity="0.72"/>
    </radialGradient>
    <radialGradient id="{{id}}-honey" cx="44%" cy="56%" r="58%">
      <stop offset="0%" stop-color="#FFF094"/>
      <stop offset="50%" stop-color="#F6B238"/>
      <stop offset="100%" stop-color="#C86D18"/>
    </radialGradient>
    <clipPath id="{{id}}-bulb">
      <circle cx="90" cy="172" r="68"/>
    </clipPath>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(90, 244, 52, 8, 0.24)}
  </g>
  <g id="{{id}}-flask">
    <!-- Cork stopper -->
    <polygon points="68,36 112,36 106,72 74,72" fill="#C9925A" stroke="${PALETTE.ink}" stroke-width="2.3" stroke-linejoin="round"/>
    <line x1="76" y1="46" x2="104" y2="46" stroke="#9B6634" stroke-width="1.4" opacity="0.7"/>
    <line x1="78" y1="58" x2="102" y2="58" stroke="#9B6634" stroke-width="1.4" opacity="0.7"/>
    <!-- Glass flared rim & neck -->
    <rect x="64" y="68" width="52" height="12" rx="5" fill="#FAF0DE" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="72" y="80" width="36" height="30" fill="url(#{{id}}-glass)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <!-- Spherical glass flask body -->
    <circle cx="90" cy="172" r="70" fill="url(#{{id}}-glass)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Glowing amber honey cordial liquid filling bottom two-thirds -->
    <g clip-path="url(#{{id}}-bulb)">
      <rect x="18" y="148" width="144" height="100" fill="url(#{{id}}-honey)"/>
      <ellipse cx="90" cy="148" rx="68" ry="12" fill="#FFE88A" stroke="#D18422" stroke-width="1.8"/>
      <g fill="#FFF9D6" opacity="0.82">
        <circle cx="68" cy="196" r="4.5"/><circle cx="108" cy="182" r="3.5"/>
        <circle cx="94" cy="212" r="3"/><circle cx="118" cy="204" r="2.6"/>
      </g>
    </g>
    <circle cx="90" cy="172" r="70" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Glossy curved glass reflection -->
    <path d="M 46 138 C 36 156 36 186 48 206" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.68" stroke-linecap="round"/>
  </g>`,
};

/* ---------- Pair 3: Overhead Hanging Lanterns ---------- */

const potionPendantA: SvgAssetDef = {
  id: 'potion-kitchen-pendant-a',
  name: 'Star pendant',
  ariaLabel: 'Hanging brass-framed spherical lantern with glowing golden star panels',
  viewBox: '0 0 200 260',
  anchor: { x: 100, y: 12 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-glass" cx="50%" cy="48%" r="54%">
      <stop offset="0%" stop-color="#FFFEE0"/>
      <stop offset="52%" stop-color="#FCE07A"/>
      <stop offset="100%" stop-color="#D49532"/>
    </radialGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8C5B16"/>
      <stop offset="45%" stop-color="#F7DB72"/>
      <stop offset="100%" stop-color="#7D4E10"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-chain">
    <ellipse cx="100" cy="22" rx="7" ry="12" fill="none" stroke="${PALETTE.ink}" stroke-width="5"/>
    <ellipse cx="100" cy="22" rx="7" ry="12" fill="none" stroke="#E5B242" stroke-width="2.4"/>
    <ellipse cx="100" cy="44" rx="7" ry="12" fill="none" stroke="${PALETTE.ink}" stroke-width="5"/>
    <ellipse cx="100" cy="44" rx="7" ry="12" fill="none" stroke="#E5B242" stroke-width="2.4"/>
    <circle cx="100" cy="64" r="9" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>
  <g id="{{id}}-globe">
    <circle cx="100" cy="148" r="76" fill="url(#{{id}}-glass)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <!-- Brass meridian & equator ribs -->
    <ellipse cx="100" cy="148" rx="34" ry="76" fill="none" stroke="${PALETTE.ink}" stroke-width="7"/>
    <ellipse cx="100" cy="148" rx="34" ry="76" fill="none" stroke="#D9A034" stroke-width="3.6"/>
    <path d="M 28 118 Q 100 132 172 118" fill="none" stroke="${PALETTE.ink}" stroke-width="6"/>
    <path d="M 28 118 Q 100 132 172 118" fill="none" stroke="#D9A034" stroke-width="3"/>
    <path d="M 28 178 Q 100 192 172 178" fill="none" stroke="${PALETTE.ink}" stroke-width="6"/>
    <path d="M 28 178 Q 100 192 172 178" fill="none" stroke="#D9A034" stroke-width="3"/>
    <!-- Radiant golden stars inside glowing panes -->
    <polygon points="100,130 106,143 120,145 109,154 112,168 100,161 88,168 91,154 80,145 94,143"
             fill="#FFFDE8" stroke="#C28822" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="48,136 52,146 62,147 54,154 56,164 48,159 40,164 42,154 34,147 44,146"
             fill="#FFFDE8" stroke="#C28822" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="152,136 156,146 166,147 158,154 160,164 152,159 144,164 146,154 138,147 148,146"
             fill="#FFFDE8" stroke="#C28822" stroke-width="1.3" stroke-linejoin="round"/>
    <!-- Top brass crown & bottom finial drop -->
    <path d="M 78 76 C 84 64 116 64 122 76 Z" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <path d="M 84 222 C 92 232 108 232 116 222 Z" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="100" cy="238" r="7" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

const potionPendantB: SvgAssetDef = {
  id: 'potion-kitchen-pendant-b',
  name: 'Bee lantern',
  ariaLabel: 'Glowing golden beehive hanging lantern decorated with a detailed honeybee emblem',
  viewBox: '0 0 200 260',
  anchor: { x: 100, y: 12 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-hive" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D9942A"/>
      <stop offset="38%" stop-color="#FFF5AD"/>
      <stop offset="68%" stop-color="#FAD45B"/>
      <stop offset="100%" stop-color="#B97318"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8C5B16"/>
      <stop offset="45%" stop-color="#F7DB72"/>
      <stop offset="100%" stop-color="#7D4E10"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-chain">
    <ellipse cx="100" cy="22" rx="7" ry="12" fill="none" stroke="${PALETTE.ink}" stroke-width="5"/>
    <ellipse cx="100" cy="22" rx="7" ry="12" fill="none" stroke="#E5B242" stroke-width="2.4"/>
    <ellipse cx="100" cy="44" rx="7" ry="12" fill="none" stroke="${PALETTE.ink}" stroke-width="5"/>
    <ellipse cx="100" cy="44" rx="7" ry="12" fill="none" stroke="#E5B242" stroke-width="2.4"/>
    <circle cx="100" cy="64" r="9" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>
  <g id="{{id}}-beehive">
    <!-- Stacked glowing horizontal skep beehive coils -->
    <rect x="66" y="72" width="68" height="22" rx="11" fill="url(#{{id}}-hive)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="46" y="92" width="108" height="26" rx="13" fill="url(#{{id}}-hive)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="30" y="116" width="140" height="28" rx="14" fill="url(#{{id}}-hive)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="24" y="142" width="152" height="30" rx="15" fill="url(#{{id}}-hive)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="32" y="170" width="136" height="28" rx="14" fill="url(#{{id}}-hive)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <rect x="48" y="196" width="104" height="24" rx="12" fill="url(#{{id}}-hive)" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <!-- Bottom brass finial -->
    <path d="M 80 220 C 90 230 110 230 120 220 Z" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <circle cx="100" cy="236" r="7" fill="url(#{{id}}-brass)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Detailed honeybee ornament centered on beehive -->
    <g transform="translate(100,148)">
      <!-- Gossamer bee wings -->
      <ellipse cx="-22" cy="-6" rx="20" ry="10" transform="rotate(-18 -22 -6)" fill="#FFFDF4" fill-opacity="0.82" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="22" cy="-6" rx="20" ry="10" transform="rotate(18 22 -6)" fill="#FFFDF4" fill-opacity="0.82" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <ellipse cx="-16" cy="8" rx="13" ry="7" transform="rotate(16 -16 8)" fill="#FFFDF4" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <ellipse cx="16" cy="8" rx="13" ry="7" transform="rotate(-16 16 8)" fill="#FFFDF4" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="1.6"/>
      <!-- Striped bee body & antennae -->
      <ellipse cx="0" cy="8" rx="10" ry="16" fill="#F2B834" stroke="${PALETTE.ink}" stroke-width="2"/>
      <line x1="-9" y1="4" x2="9" y2="4" stroke="${PALETTE.ink}" stroke-width="3.2"/>
      <line x1="-9" y1="12" x2="9" y2="12" stroke="${PALETTE.ink}" stroke-width="3.2"/>
      <circle cx="0" cy="-12" r="7.5" fill="#4B3022"/>
      <path d="M -3 -18 C -7 -26 -12 -28 -14 -26 M 3 -18 C 7 -26 12 -28 14 -26" fill="none" stroke="${PALETTE.ink}" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  </g>`,
};

/* ---------- Supporting Assets (Stone Walls, Floors, Crystals, Shelf Bottles, Steam, Glow) ---------- */

const potionWallMoonwater: SvgAssetDef = {
  id: 'potion-kitchen-wall-moonwater',
  name: 'Plum stone apothecary wall',
  ariaLabel: 'Plum-violet cottage stone apothecary wall surrounding a starry midnight alcove',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-plum" x1="0" y1="0" x2="1" y2="0.5">
      <stop offset="0%" stop-color="#6B4A7C"/>
      <stop offset="50%" stop-color="#8A659B"/>
      <stop offset="100%" stop-color="#644476"/>
    </linearGradient>
    <radialGradient id="{{id}}-alcove" cx="50%" cy="46%" r="58%">
      <stop offset="0%" stop-color="#4A3E78"/>
      <stop offset="62%" stop-color="#322854"/>
      <stop offset="100%" stop-color="#22193B"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-plum)"/>
    <!-- Deep starry midnight stone recess inside arch -->
    <path d="M 142 560 L 142 288 C 142 124 272 52 436 52 C 600 52 730 124 730 288 L 730 560 Z"
          fill="url(#{{id}}-alcove)"/>
    <!-- Faint arcane stardust speckles in alcove -->
    <g fill="#E6D6FF" opacity="0.55">
      <circle cx="340" cy="142" r="2"/><circle cx="494" cy="118" r="2.2"/>
      <circle cx="536" cy="204" r="2"/><circle cx="364" cy="236" r="1.8"/>
      <circle cx="468" cy="262" r="2.2"/><circle cx="292" cy="368" r="2"/>
    </g>
  </g>`,
};

const potionWallSunbeam: SvgAssetDef = {
  id: 'potion-kitchen-wall-sunbeam',
  name: 'Honey-amber & teal stone wall',
  ariaLabel: 'Sage-teal mossy stone apothecary wall surrounding a glowing honey-amber arched alcove',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-teal" x1="0" y1="0" x2="1" y2="0.5">
      <stop offset="0%" stop-color="#66827B"/>
      <stop offset="50%" stop-color="#84A29A"/>
      <stop offset="100%" stop-color="#5E7973"/>
    </linearGradient>
    <radialGradient id="{{id}}-alcove" cx="50%" cy="48%" r="58%">
      <stop offset="0%" stop-color="#C9884A"/>
      <stop offset="60%" stop-color="#9A5F32"/>
      <stop offset="100%" stop-color="#6E3E1F"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-teal)"/>
    <path d="M 142 560 L 142 288 C 142 124 272 52 436 52 C 600 52 730 124 730 288 L 730 560 Z"
          fill="url(#{{id}}-alcove)"/>
  </g>`,
};

const potionFloorMoonwater: SvgAssetDef = {
  id: 'potion-kitchen-floor-moonwater',
  name: 'Lavender flagstone floor',
  ariaLabel: 'Plum-lavender cobbled apothecary stone floor tiles',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6A4D7C"/>
      <stop offset="45%" stop-color="#987BA8"/>
      <stop offset="100%" stop-color="#7A5D8C"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-flagstones">
    <rect x="0" y="24" width="872" height="126" fill="url(#{{id}}-stone)"/>
    <g stroke="#4E3460" stroke-width="2" opacity="0.62">
      <line x1="0" y1="54" x2="872" y2="54"/>
      <line x1="0" y1="92" x2="872" y2="92"/>
      <line x1="0" y1="130" x2="872" y2="130"/>
      <line x1="144" y1="24" x2="128" y2="54"/><line x1="340" y1="24" x2="332" y2="54"/>
      <line x1="540" y1="24" x2="548" y2="54"/><line x1="736" y1="24" x2="752" y2="54"/>
      <line x1="224" y1="54" x2="208" y2="92"/><line x1="444" y1="54" x2="444" y2="92"/>
      <line x1="654" y1="54" x2="670" y2="92"/>
      <line x1="132" y1="92" x2="112" y2="130"/><line x1="352" y1="92" x2="342" y2="130"/>
      <line x1="564" y1="92" x2="574" y2="130"/><line x1="766" y1="92" x2="786" y2="130"/>
    </g>
    <rect x="0" y="2" width="872" height="22" fill="#5D426E" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

const potionFloorSunbeam: SvgAssetDef = {
  id: 'potion-kitchen-floor-sunbeam',
  name: 'Sandstone hearth flagstones',
  ariaLabel: 'Warm honey-sandstone cobbled apothecary hearth floor tiles',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9A7250"/>
      <stop offset="45%" stop-color="#CCA076"/>
      <stop offset="100%" stop-color="#AD825B"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-flagstones">
    <rect x="0" y="24" width="872" height="126" fill="url(#{{id}}-stone)"/>
    <g stroke="#6C492E" stroke-width="2" opacity="0.6">
      <line x1="0" y1="54" x2="872" y2="54"/>
      <line x1="0" y1="92" x2="872" y2="92"/>
      <line x1="0" y1="130" x2="872" y2="130"/>
      <line x1="144" y1="24" x2="128" y2="54"/><line x1="340" y1="24" x2="332" y2="54"/>
      <line x1="540" y1="24" x2="548" y2="54"/><line x1="736" y1="24" x2="752" y2="54"/>
      <line x1="224" y1="54" x2="208" y2="92"/><line x1="444" y1="54" x2="444" y2="92"/>
      <line x1="654" y1="54" x2="670" y2="92"/>
      <line x1="132" y1="92" x2="112" y2="130"/><line x1="352" y1="92" x2="342" y2="130"/>
      <line x1="564" y1="92" x2="574" y2="130"/><line x1="766" y1="92" x2="786" y2="130"/>
    </g>
    <rect x="0" y="2" width="872" height="22" fill="#825E3F" stroke="${PALETTE.ink}" stroke-width="2"/>
  </g>`,
};

const potionCrystalsLavender: SvgAssetDef = {
  id: 'potion-kitchen-crystals-lavender',
  name: 'Lavender amethyst crystals',
  ariaLabel: 'Glowing multifaceted amethyst-lavender crystal cluster seated on a carved stone pedestal',
  viewBox: '0 0 214 210',
  anchor: { x: 107, y: 194 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-crys-l" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F6DCFF"/>
      <stop offset="52%" stop-color="#C28EE8"/>
      <stop offset="100%" stop-color="#7B4BA8"/>
    </linearGradient>
    <linearGradient id="{{id}}-crys-r" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E8C6FF"/>
      <stop offset="55%" stop-color="#A66FD4"/>
      <stop offset="100%" stop-color="#61368A"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(107, 194, 88, 12, 0.24)}
  </g>
  <g id="{{id}}-pedestal">
    <path d="M 22 156 L 192 156 L 188 190 C 160 202 54 202 26 190 Z" fill="#C49A8E" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="107" cy="156" rx="85" ry="14" fill="#DDB4A8" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <path d="M 44 176 Q 62 168 80 176 Q 107 168 134 176 Q 152 168 170 176" fill="none" stroke="#855E5A" stroke-width="1.8"/>
  </g>
  <g id="{{id}}-crystal-spires" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round">
    <!-- Left angled spire -->
    <polygon points="32,88 54,78 86,158 48,158" fill="url(#{{id}}-crys-l)"/>
    <line x1="46" y1="84" x2="66" y2="156" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>
    <!-- Tall central crystal spire -->
    <polygon points="104,18 136,48 132,162 74,162 70,54" fill="url(#{{id}}-crys-r)"/>
    <polygon points="104,18 104,162 74,162 70,54" fill="url(#{{id}}-crys-l)"/>
    <line x1="104" y1="22" x2="104" y2="160" stroke="#FFFFFF" stroke-width="2.2" opacity="0.72"/>
    <!-- Mid-right spire -->
    <polygon points="146,54 166,76 154,160 120,160 124,78" fill="url(#{{id}}-crys-l)"/>
    <!-- Small outer right crystal -->
    <polygon points="182,94 192,114 174,158 148,158 162,106" fill="url(#{{id}}-crys-r)"/>
    <!-- Front little translucent crystal -->
    <polygon points="74,98 94,116 90,162 56,162 58,118" fill="#F2D8FF"/>
  </g>`,
};

const potionCrystalsSunlight: SvgAssetDef = {
  id: 'potion-kitchen-crystals-sunlight',
  name: 'Sunlight citrine crystals',
  ariaLabel: 'Glowing golden-citrine crystal cluster on a leaf-carved sandstone pedestal',
  viewBox: '0 0 214 210',
  anchor: { x: 107, y: 194 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-crys-l" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBE0"/>
      <stop offset="48%" stop-color="#FCE068"/>
      <stop offset="100%" stop-color="#D99124"/>
    </linearGradient>
    <linearGradient id="{{id}}-crys-r" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF2A8"/>
      <stop offset="55%" stop-color="#EEAE38"/>
      <stop offset="100%" stop-color="#B86A14"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shadow">
    ${castShadowEllipse(107, 194, 88, 12, 0.24)}
  </g>
  <g id="{{id}}-pedestal">
    <path d="M 22 156 L 192 156 L 188 190 C 160 202 54 202 26 190 Z" fill="#CFA882" stroke="${PALETTE.ink}" stroke-width="2.3"/>
    <ellipse cx="107" cy="156" rx="85" ry="14" fill="#E6C6A0" stroke="${PALETTE.ink}" stroke-width="2.1"/>
    <path d="M 44 176 Q 62 168 80 176 Q 107 168 134 176 Q 152 168 170 176" fill="none" stroke="#8C6540" stroke-width="1.8"/>
  </g>
  <g id="{{id}}-crystal-spires" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round">
    <polygon points="32,88 54,78 86,158 48,158" fill="url(#{{id}}-crys-l)"/>
    <polygon points="104,18 136,48 132,162 74,162 70,54" fill="url(#{{id}}-crys-r)"/>
    <polygon points="104,18 104,162 74,162 70,54" fill="url(#{{id}}-crys-l)"/>
    <line x1="104" y1="22" x2="104" y2="160" stroke="#FFFFFF" stroke-width="2.2" opacity="0.78"/>
    <polygon points="146,54 166,76 154,160 120,160 124,78" fill="url(#{{id}}-crys-l)"/>
    <polygon points="182,94 192,114 174,158 148,158 162,106" fill="url(#{{id}}-crys-r)"/>
    <polygon points="74,98 94,116 90,162 56,162 58,118" fill="#FFF7C4"/>
  </g>`,
};

const potionBottlesPastel: SvgAssetDef = {
  id: 'potion-kitchen-bottles-pastel',
  name: 'Pastel moonwater apothecary flasks',
  ariaLabel: 'Glowing pastel pink, lavender, aqua, and golden apothecary bottles arranged on the stone shelves',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-shelf-collection">
    <!-- Left upper shelf -->
    ${shelfBottle(118, 345, 34, 62, '#8AD8C8', '#FFFFFF', false)}
    ${shelfBottle(162, 345, 38, 80, '#F0B6C8', '#FFFFFF', false)}
    <!-- Left lower shelf -->
    ${shelfBottle(104, 453, 30, 74, '#D6B8EA', '#FFFFFF', false)}
    ${shelfBottle(142, 453, 48, 92, '#EE82B8', '#FFE4F2', true)}
    ${shelfBottle(194, 453, 34, 58, '#F6C29E', '#FFFFFF', true)}
    <!-- Back upper shelf -->
    ${shelfBottle(276, 293, 36, 56, '#E498D2', '#FFFFFF', true)}
    ${shelfBottle(318, 293, 36, 72, '#F4D47A', '#FFFFFF', true)}
    ${shelfBottle(366, 293, 52, 92, '#EB78C4', '#FFE8F6', false)}
    <!-- Back lower shelf -->
    ${shelfBottle(272, 387, 42, 74, '#BA92E8', '#FFFFFF', true)}
    ${shelfBottle(326, 387, 40, 70, '#F090BE', '#FFFFFF', true)}
    <!-- Right shelf flanking hero bottle slot (x=744..844 kept clear for Pair 2!) -->
    ${shelfBottle(674, 383, 34, 54, '#CA9CE6', '#FFFFFF', false)}
    ${shelfBottle(712, 383, 34, 72, '#9A88E4', '#FFFFFF', true)}
    ${shelfBottle(852, 383, 44, 102, '#F0B660', '#FFF7D6', false)}
  </g>`,
};

const potionBottlesHoney: SvgAssetDef = {
  id: 'potion-kitchen-bottles-honey',
  name: 'Honey cordial apothecary bottles',
  ariaLabel: 'Warm glowing golden honey, apricot, and ruby cordial flasks arranged along the stone shelves',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <g id="{{id}}-shelf-collection">
    <!-- Left upper shelf -->
    ${shelfBottle(112, 345, 42, 66, '#F2AF3C', '#FFF5C4', true)}
    ${shelfBottle(162, 345, 38, 86, '#F7CE5E', '#FFFBE0', false)}
    <!-- Left lower shelf -->
    ${shelfBottle(98, 453, 34, 72, '#EEAA3A', '#FFF5C4', false)}
    ${shelfBottle(138, 453, 50, 92, '#F7C64A', '#FFFCE0', true)}
    ${shelfBottle(194, 453, 34, 58, '#E69A32', '#FFF5C4', false)}
    <!-- Back upper shelf -->
    ${shelfBottle(274, 293, 46, 66, '#F5BA44', '#FFF5C4', true)}
    ${shelfBottle(334, 293, 44, 86, '#F8CE56', '#FFFBE0', false)}
    <!-- Back lower shelf -->
    ${shelfBottle(268, 387, 48, 76, '#F7C446', '#FFFBE0', true)}
    ${shelfBottle(324, 387, 42, 68, '#E67A48', '#FFE4C4', true)}
    <!-- Right shelf flanking hero bottle slot (x=744..844 kept clear for Pair 2!) -->
    ${shelfBottle(684, 383, 46, 76, '#E06444', '#FFD8C4', true)}
    ${shelfBottle(846, 383, 52, 104, '#F5B83E', '#FFF8D0', false)}
  </g>`,
};

const potionSteamMint: SvgAssetDef = {
  id: 'potion-kitchen-steam-mint',
  name: 'Mint moonwater vapour',
  ariaLabel: 'Swirling luminous mint-emerald magical steam ribbons rising from the cauldron',
  viewBox: '0 0 336 316',
  anchor: { x: 168, y: 298 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-mist" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#D6FFE8" stop-opacity="0.9"/>
      <stop offset="52%" stop-color="#8DF0C6" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#76D8C2" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-steam-ribbons">
    <!-- Wide glowing outer swirl -->
    <path d="M 168 300 C 122 266 106 232 146 196 C 186 162 246 144 218 96 C 194 56 126 56 172 18 C 198 32 186 68 232 94 C 276 120 264 176 206 212 C 166 236 178 272 204 300 Z"
          fill="url(#{{id}}-mist)"/>
    <!-- Secondary inner spiral ribbon -->
    <path d="M 152 296 C 98 256 88 206 146 168 C 192 138 202 106 162 72 C 134 48 164 26 192 22 C 154 42 182 68 216 98 C 244 124 220 166 168 198 C 134 218 148 262 178 296 Z"
          fill="#E8FFF4" opacity="0.58"/>
    <path d="M 164 294 C 124 258 130 220 172 186 C 218 148 228 110 184 68"
          fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.65" stroke-linecap="round"/>
  </g>`,
};

const potionSteamApricot: SvgAssetDef = {
  id: 'potion-kitchen-steam-apricot',
  name: 'Golden sunbeam steam',
  ariaLabel: 'Swirling warm apricot and honey-gold magical steam curls rising from the cauldron',
  viewBox: '0 0 336 316',
  anchor: { x: 168, y: 298 },
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-mist" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#FFF5C4" stop-opacity="0.92"/>
      <stop offset="52%" stop-color="#FFBC74" stop-opacity="0.66"/>
      <stop offset="100%" stop-color="#F69B62" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-steam-ribbons">
    <path d="M 168 300 C 122 266 106 232 146 196 C 186 162 246 144 218 96 C 194 56 126 56 172 18 C 198 32 186 68 232 94 C 276 120 264 176 206 212 C 166 236 178 272 204 300 Z"
          fill="url(#{{id}}-mist)"/>
    <path d="M 152 296 C 98 256 88 206 146 168 C 192 138 202 106 162 72 C 134 48 164 26 192 22 C 154 42 182 68 216 98 C 244 124 220 166 168 198 C 134 218 148 262 178 296 Z"
          fill="#FFF8DF" opacity="0.6"/>
    <path d="M 164 294 C 124 258 130 220 172 186 C 218 148 228 110 184 68"
          fill="none" stroke="#FFFCE8" stroke-width="5" opacity="0.68" stroke-linecap="round"/>
  </g>`,
};

const potionGlowMoonwater: SvgAssetDef = {
  id: 'potion-kitchen-glow-moonwater',
  name: 'Moonwater arcane shimmer',
  ariaLabel: 'Soft mint-green cauldron glow, golden lantern halo, and floating arcane sparkles',
  viewBox: '0 0 600 440',
  anchor: { x: 300, y: 220 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-mint-aura" cx="44%" cy="68%" r="44%">
      <stop offset="0%" stop-color="#A6FCD6" stop-opacity="0.44"/>
      <stop offset="56%" stop-color="#7EE8C0" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#7EE8C0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-lantern-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF4B4" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#FFE070" stop-opacity="0.16"/>
      <stop offset="84%" stop-color="#FFE070" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFE070" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-glow-layer">
    <ellipse cx="268" cy="286" rx="196" ry="132" fill="url(#{{id}}-mint-aura)"/>
    <circle cx="486" cy="118" r="102" fill="url(#{{id}}-lantern-aura)"/>
    ${sparkleMarkup(216, 178, 8, '#EAFFF4', '#5FC29C')}
    ${sparkleMarkup(322, 138, 7, '#EAFFF4', '#5FC29C')}
    ${sparkleMarkup(184, 266, 6.5, '#FFF8D4', '#C99838')}
    ${sparkleMarkup(348, 256, 7.5, '#EAFFF4', '#5FC29C')}
    ${sparkleMarkup(258, 92, 6, '#FFF8D4', '#C99838')}
    <circle cx="298" cy="204" r="3" fill="#FFFFFF" opacity="0.82"/>
    <circle cx="230" cy="236" r="2.6" fill="#D4FFE8" opacity="0.82"/>
    <circle cx="334" cy="296" r="2.8" fill="#FFF8D0" opacity="0.82"/>
  </g>`,
};

const potionGlowSunbeam: SvgAssetDef = {
  id: 'potion-kitchen-glow-sunbeam',
  name: 'Sunbeam cordial radiance',
  ariaLabel: 'Warm golden cauldron radiance, honey lantern halo, and floating sunlit sparkles',
  viewBox: '0 0 600 440',
  anchor: { x: 300, y: 220 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-gold-aura" cx="44%" cy="68%" r="44%">
      <stop offset="0%" stop-color="#FFF0A0" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#FFBA64" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFBA64" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-lantern-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF6BA" stop-opacity="0.48"/>
      <stop offset="55%" stop-color="#FFCF62" stop-opacity="0.16"/>
      <stop offset="84%" stop-color="#FFCF62" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FFCF62" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-glow-layer">
    <ellipse cx="268" cy="286" rx="196" ry="132" fill="url(#{{id}}-gold-aura)"/>
    <circle cx="486" cy="118" r="102" fill="url(#{{id}}-lantern-aura)"/>
    ${sparkleMarkup(216, 178, 8, '#FFFBE0', '#D99232')}
    ${sparkleMarkup(322, 138, 7, '#FFFBE0', '#D99232')}
    ${sparkleMarkup(184, 266, 6.5, '#FFF8D4', '#D99232')}
    ${sparkleMarkup(348, 256, 7.5, '#FFFBE0', '#D99232')}
    ${sparkleMarkup(258, 92, 6, '#FFF8D4', '#D99232')}
    <circle cx="298" cy="204" r="3" fill="#FFFDE8" opacity="0.85"/>
    <circle cx="230" cy="236" r="2.6" fill="#FFE8A4" opacity="0.82"/>
    <circle cx="334" cy="296" r="2.8" fill="#FFF8D0" opacity="0.82"/>
  </g>`,
};

export const potionKitchenArt: RoomArtDefinition = {
  roomId: 'potion-kitchen',
  name: 'Potion Kitchen',
  storey: 3,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['Moonwater', 'Sunbeam Cordials'],
  shell: potionKitchenShell,
  shellOverlay: potionKitchenOverlay,
  supportingAssets: [
    potionKitchenOverlay,
    potionWallMoonwater,
    potionWallSunbeam,
    potionFloorMoonwater,
    potionFloorSunbeam,
    potionCrystalsLavender,
    potionCrystalsSunlight,
    potionBottlesPastel,
    potionBottlesHoney,
    potionSteamMint,
    potionSteamApricot,
    potionGlowMoonwater,
    potionGlowSunbeam,
  ],
  pairAssets: [
    potionVesselA,
    potionVesselB,
    potionBottleA,
    potionBottleB,
    potionPendantA,
    potionPendantB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Alcove stone',
      slotType: 'wallpaper',
      x: 64,
      y: 60,
      width: 872,
      height: 560,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 460, y: 150 },
    },
    {
      slotId: 'floor',
      label: 'Flagstones',
      slotType: 'floor',
      x: 64,
      y: 596,
      width: 872,
      height: 150,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 860, y: 700 },
    },
    {
      slotId: 'crystals',
      label: 'Crystal cluster',
      slotType: 'plant',
      x: 84,
      y: 454,
      width: 214,
      height: 210,
      zIndex: 42,
      editable: true,
      acceptsSharedTypes: ['plant', 'tabletop'],
      hotspot: { x: 186, y: 556 },
    },
    {
      slotId: 'shelf-bottles',
      label: 'Shelf bottles',
      slotType: 'accessory',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 46,
      editable: true,
      hotspot: { x: 318, y: 266 },
    },
    {
      slotId: 'vessel',
      label: 'Cauldron',
      slotType: 'furniture',
      x: 312,
      y: 392,
      width: 376,
      height: 300,
      zIndex: 50,
      editable: true,
      hotspot: { x: 500, y: 552 },
    },
    {
      slotId: 'bottle',
      label: 'Potion flask',
      slotType: 'tabletop',
      x: 744,
      y: 248,
      width: 98,
      height: 142,
      zIndex: 56,
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 792, y: 318 },
    },
    {
      slotId: 'pendant',
      label: 'Hanging lantern',
      slotType: 'lamp',
      x: 636,
      y: 80,
      width: 170,
      height: 222,
      zIndex: 68,
      editable: true,
      acceptsSharedTypes: ['lamp'],
      hotspot: { x: 722, y: 196 },
    },
    {
      slotId: 'steam',
      label: 'Cauldron steam',
      slotType: 'feature',
      x: 332,
      y: 122,
      width: 336,
      height: 316,
      zIndex: 86,
      editable: true,
      hotspot: { x: 496, y: 278 },
    },
    {
      slotId: 'ambient',
      label: 'Magical glow',
      slotType: 'ambient',
      x: 240,
      y: 104,
      width: 600,
      height: 440,
      zIndex: 90,
      editable: true,
      hotspot: { x: 590, y: 256 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'potion-kitchen-vessel-a',
      slotId: 'vessel',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 1,
    },
    {
      assetId: 'potion-kitchen-vessel-b',
      slotId: 'vessel',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Luxury',
      starter: false,
      collections: ['Enchanted Castle', 'Fairy Garden'],
      stripOrder: 2,
    },
    {
      assetId: 'potion-kitchen-bottle-a',
      slotId: 'bottle',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Fairy Garden', 'Enchanted Castle'],
      stripOrder: 3,
    },
    {
      assetId: 'potion-kitchen-bottle-b',
      slotId: 'bottle',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Woodland Friends', 'Fairy Garden'],
      stripOrder: 4,
    },
    {
      assetId: 'potion-kitchen-pendant-a',
      slotId: 'pendant',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 5,
    },
    {
      assetId: 'potion-kitchen-pendant-b',
      slotId: 'pendant',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      stripOrder: 6,
    },
    // Supporting stone walls, flagstones, crystals, bottles, steam, and glows
    {
      assetId: 'potion-kitchen-wall-moonwater',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
    },
    {
      assetId: 'potion-kitchen-wall-sunbeam',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Fairy Garden', 'Enchanted Castle'],
    },
    {
      assetId: 'potion-kitchen-floor-moonwater',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
    },
    {
      assetId: 'potion-kitchen-floor-sunbeam',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'potion-kitchen-crystals-lavender',
      slotId: 'crystals',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
    },
    {
      assetId: 'potion-kitchen-crystals-sunlight',
      slotId: 'crystals',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
    },
    {
      assetId: 'potion-kitchen-bottles-pastel',
      slotId: 'shelf-bottles',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Candy Kingdom'],
    },
    {
      assetId: 'potion-kitchen-bottles-honey',
      slotId: 'shelf-bottles',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'potion-kitchen-steam-mint',
      slotId: 'steam',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Fairy Garden'],
    },
    {
      assetId: 'potion-kitchen-steam-apricot',
      slotId: 'steam',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Standard',
      starter: false,
      collections: ['Rainbow Dreams', 'Enchanted Castle'],
    },
    {
      assetId: 'potion-kitchen-glow-moonwater',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'potion-kitchen-glow-sunbeam',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'special-room-features',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
    },
  ],
  lookA: {
    wallpaper: 'potion-kitchen-wall-moonwater',
    floor: 'potion-kitchen-floor-moonwater',
    crystals: 'potion-kitchen-crystals-lavender',
    'shelf-bottles': 'potion-kitchen-bottles-pastel',
    vessel: 'potion-kitchen-vessel-a',
    bottle: 'potion-kitchen-bottle-a',
    pendant: 'potion-kitchen-pendant-a',
    steam: 'potion-kitchen-steam-mint',
    ambient: 'potion-kitchen-glow-moonwater',
  },
  lookB: {
    wallpaper: 'potion-kitchen-wall-sunbeam',
    floor: 'potion-kitchen-floor-sunbeam',
    crystals: 'potion-kitchen-crystals-sunlight',
    'shelf-bottles': 'potion-kitchen-bottles-honey',
    vessel: 'potion-kitchen-vessel-b',
    bottle: 'potion-kitchen-bottle-b',
    pendant: 'potion-kitchen-pendant-b',
    steam: 'potion-kitchen-steam-apricot',
    ambient: 'potion-kitchen-glow-sunbeam',
  },
  starterLayout: {
    wallpaper: 'potion-kitchen-wall-moonwater',
    floor: 'potion-kitchen-floor-moonwater',
    crystals: 'potion-kitchen-crystals-lavender',
    'shelf-bottles': 'potion-kitchen-bottles-pastel',
    vessel: 'potion-kitchen-vessel-a',
    bottle: 'potion-kitchen-bottle-a',
    pendant: 'potion-kitchen-pendant-a',
    steam: 'potion-kitchen-steam-mint',
    ambient: 'potion-kitchen-glow-moonwater',
  },
};
