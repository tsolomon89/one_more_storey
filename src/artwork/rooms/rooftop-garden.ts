import {
  STORYBOOK_INK,
  contactShadowEllipse,
  handDrawnStarPath,
  linGrad,
  paperToothPattern,
  radGrad,
  round2,
  seededRng,
  storybookRoomFrameMarkup,
  woodGrainPatterns,
  woodGradients,
} from '../storybook';
import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';

/**
 * Storybook artwork for Storey 5, Right — Rooftop Garden (Creative).
 * Looks: "Rose Terrace" / "The Sky Picnic".
 * Calibrated directly to docs/sprints/OMS-Full-Graphics/reference/boards/15-Rooftop-Garden.png
 * and artifacts/oms/full-graphics/measure/final/observations.json.
 */

const GARDEN_INK = '#4E3622';
const IRON_INK = '#3A4054';
const LEAF_INK = '#344B1E';
const ROSE_INK = '#883B54';
const GOLD_INK = '#754814';
const STONE_INK = '#614D3A';

/* ============================================================================
 * Shared Floral, Wicker, Ceramic & Architectural Helpers
 * ============================================================================ */

/**
 * Painterly multi-petal ruffled English cabbage rose (outer blush petals, mid coral cups, deep rose heart).
 */
function englishRose(cx: number, cy: number, r = 18, rot = 0): string {
  const outer = [0, 72, 144, 216, 288]
    .map(
      (deg) =>
        `<ellipse cx="0" cy="${round2(-r * 0.44)}" rx="${round2(r * 0.62)}" ry="${round2(r * 0.56)}" transform="rotate(${deg + rot})" fill="#FCCAD8" stroke="${ROSE_INK}" stroke-width="1.15"/>`,
    )
    .join('');
  const mid = [36, 108, 180, 252, 324]
    .map(
      (deg) =>
        `<ellipse cx="0" cy="${round2(-r * 0.28)}" rx="${round2(r * 0.46)}" ry="${round2(r * 0.42)}" transform="rotate(${deg + rot})" fill="#F398B2" stroke="${ROSE_INK}" stroke-width="1.0"/>`,
    )
    .join('');
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)})" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="0" cy="0" r="${round2(r * 0.96)}" fill="#EAA0B6"/>
    ${outer}
    ${mid}
    <circle cx="0" cy="0" r="${round2(r * 0.36)}" fill="#DE6E8E" stroke="${ROSE_INK}" stroke-width="0.95"/>
    <path d="M ${round2(-r * 0.24)} ${round2(-r * 0.06)} C ${round2(-r * 0.08)} ${round2(-r * 0.3)} ${round2(r * 0.26)} ${round2(-r * 0.2)} ${round2(r * 0.18)} ${round2(r * 0.14)} C ${round2(r * 0.04)} ${round2(r * 0.28)} ${round2(-r * 0.2)} ${round2(r * 0.16)} 0 0"
          fill="#C24C6E" stroke="${ROSE_INK}" stroke-width="0.9"/>
    <path d="M ${round2(-r * 0.52)} ${round2(-r * 0.5)} C ${round2(-r * 0.2)} ${round2(-r * 0.78)} ${round2(r * 0.24)} ${round2(-r * 0.72)} ${round2(r * 0.48)} ${round2(-r * 0.42)}"
          fill="none" stroke="#FFF4F7" stroke-width="1.4" opacity="0.72"/>
  </g>`;
}

function roseLeaf(cx: number, cy: number, rot: number, scale = 1, fill = '#6E9B3B'): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0 -17 C 8 -10 10 2 0 15 C -10 2 -8 -10 0 -17 Z" fill="${fill}" stroke="${LEAF_INK}" stroke-width="1.2"/>
    <path d="M 0 -13 L 0 11 M 0 -3 L -5 1 M 0 1 L 5 5" fill="none" stroke="#D5EC8E" stroke-width="0.85" opacity="0.68"/>
  </g>`;
}

function wisteriaLeafSpray(
  ox: number,
  oy: number,
  rotDeg: number,
  scale = 1,
  tone: 'dark' | 'mid' | 'sun' = 'mid',
): string {
  const fills =
    tone === 'dark'
      ? ['#4C7626', '#628E34']
      : tone === 'sun'
        ? ['#B2D65E', '#CDE87A']
        : ['#78A53C', '#98C24F'];
  const leafAt = (x: number, y: number, r: number, s: number, f: string) => `
    <g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
      <path d="M 0 -15 C 6.5 -8 7.5 3 0 14 C -7.5 3 -6.5 -8 0 -15 Z" fill="${f}" stroke="${LEAF_INK}" stroke-width="1.15"/>
      <path d="M 0 -11 L 0 10" fill="none" stroke="#E0F29E" stroke-width="0.8" opacity="0.72"/>
    </g>`;
  return `
  <g transform="translate(${round2(ox)} ${round2(oy)}) rotate(${round2(rotDeg)}) scale(${round2(scale)})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0 0 Q 2 -24 0 -52" fill="none" stroke="${LEAF_INK}" stroke-width="2.0"/>
    ${leafAt(-13, -12, -56, 0.85, fills[0]!)}
    ${leafAt(13, -12, 56, 0.85, fills[1]!)}
    ${leafAt(-14, -30, -46, 0.94, fills[1]!)}
    ${leafAt(14, -30, 46, 0.94, fills[0]!)}
    ${leafAt(-10, -46, -32, 0.86, fills[0]!)}
    ${leafAt(10, -46, 32, 0.86, fills[1]!)}
    ${leafAt(0, -60, 0, 0.9, fills[1]!)}
  </g>`;
}

function wisteriaRaceme(cx: number, cy: number, scale = 1, swayDeg = 0, p = '{{id}}'): string {
  const florets: Array<[number, number, number, number, string]> = [
    [-15, 10, 1.0, -24, 'a'], [14, 12, 1.0, 22, 'b'], [0, 16, 1.08, 4, 'c'],
    [-18, 25, 0.96, -28, 'b'], [16, 27, 0.96, 26, 'a'], [-5, 31, 1.02, -10, 'c'], [8, 34, 0.98, 12, 'a'],
    [-15, 44, 0.92, -22, 'a'], [14, 46, 0.92, 20, 'b'], [-1, 50, 0.96, -4, 'c'],
    [-12, 61, 0.86, -18, 'b'], [11, 63, 0.86, 18, 'a'], [0, 68, 0.88, 6, 'c'],
    [-8, 78, 0.8, -14, 'a'], [8, 80, 0.8, 14, 'b'], [0, 88, 0.8, -4, 'c'],
    [-5, 98, 0.68, -10, 'b'], [5, 100, 0.68, 10, 'a'], [0, 110, 0.6, 0, 'c'],
  ];
  const body = florets
    .map(([x, y, s, rot, k]) => {
      const grad = k === 'a' ? `url(#${p}-wis-hi)` : k === 'b' ? `url(#${p}-wis-mid)` : `url(#${p}-wis-deep)`;
      return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
        <path d="M 0 -8.5 C 7.5 -7.5 11 0 6.5 8.5 C 2.5 12 -2.5 12 -6.5 8.5 C -11 0 -7.5 -7.5 0 -8.5 Z" fill="${grad}" stroke="#593B72" stroke-width="1.0"/>
        <path d="M -2.5 -4.5 C 0 -6.5 3.5 -4.5 4.5 0" fill="none" stroke="#FFF7FF" stroke-width="1.0" opacity="0.6" stroke-linecap="round"/>
      </g>`;
    })
    .join('');
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(swayDeg)}) scale(${round2(scale)})" stroke-linejoin="round">
    <path d="M 0 -4 C -2 34 -2 76 0 108" fill="none" stroke="#5E466E" stroke-width="2.0" stroke-linecap="round"/>
    ${body}
  </g>`;
}

function hydrangeaGlobe(cx: number, cy: number, r: number, seed: number, p: string): string {
  const rng = seededRng(seed);
  const tones = ['#DCE6FF', '#BCCDF8', '#A2B8F0', '#8DA3E2', '#C5B8F2', '#EEF3FF'];
  const florets: string[] = [];
  for (let i = 0; i < 24; i += 1) {
    const ring = i < 6 ? 0.34 : i < 14 ? 0.68 : 0.94;
    const ang = (i / (i < 6 ? 6 : i < 14 ? 8 : 10)) * Math.PI * 2 + rng() * 0.45;
    const fx = cx + Math.cos(ang) * r * ring * (0.85 + rng() * 0.2);
    const fy = cy + Math.sin(ang) * r * ring * (0.82 + rng() * 0.2);
    const fr = r * (0.22 + rng() * 0.08);
    const toneIdx = fy < cy - r * 0.15 ? (i % 2 === 0 ? 0 : 5) : fy > cy + r * 0.25 ? 3 : 1 + (i % 4);
    const fill = tones[toneIdx]!;
    const rot = round2(rng() * 90);
    florets.push(`
      <g transform="translate(${round2(fx)} ${round2(fy)}) rotate(${rot})">
        <ellipse cx="0" cy="${round2(-fr * 0.56)}" rx="${round2(fr * 0.44)}" ry="${round2(fr * 0.56)}" fill="${fill}" stroke="#57689E" stroke-width="0.8"/>
        <ellipse cx="${round2(fr * 0.56)}" cy="0" rx="${round2(fr * 0.56)}" ry="${round2(fr * 0.44)}" fill="${fill}" stroke="#57689E" stroke-width="0.8"/>
        <ellipse cx="0" cy="${round2(fr * 0.56)}" rx="${round2(fr * 0.44)}" ry="${round2(fr * 0.56)}" fill="${fill}" stroke="#57689E" stroke-width="0.8"/>
        <ellipse cx="${round2(-fr * 0.56)}" cy="0" rx="${round2(fr * 0.56)}" ry="${round2(fr * 0.44)}" fill="${fill}" stroke="#57689E" stroke-width="0.8"/>
        <circle cx="0" cy="0" r="${round2(fr * 0.18)}" fill="#F6F1C8"/>
      </g>`);
  }
  return `
  <g>
    <circle cx="${round2(cx)}" cy="${round2(cy)}" r="${round2(r)}" fill="url(#${p}-hydra-base)" stroke="#4E5F92" stroke-width="1.5"/>
    ${florets.join('')}
  </g>`;
}

/* ============================================================================
 * 1. Architectural Shell & Carved Honey-Oak Cutaway Frame (with Corner Stars!)
 *    Pergola fixed-feature target: [96, 197, 918, 679]
 * ============================================================================ */

function mansardSlateTiles(): string {
  const tiles: string[] = [];
  const rows = [146, 168, 190, 212, 234, 256];
  rows.forEach((y, r) => {
    const rightX = 420 + r * 12;
    const offset = (r % 2) * 18;
    for (let x = 44 - offset; x < rightX; x += 36) {
      const shade = (r + Math.floor(x / 36)) % 3 === 0 ? '#576285' : (r + Math.floor(x / 36)) % 3 === 1 ? '#495373' : '#636E92';
      tiles.push(`<rect x="${x}" y="${y}" width="35" height="21" rx="2" fill="${shade}" stroke="#2F3752" stroke-width="1.2"/>`);
      tiles.push(`<line x1="${x + 3}" y1="${y + 2.5}" x2="${x + 32}" y2="${y + 2.5}" stroke="#8995BA" stroke-width="0.9" opacity="0.32"/>`);
    }
  });
  return tiles.join('');
}

const rooftopGardenShell: SvgAssetDef = {
  id: 'rooftop-garden-shell',
  name: 'Rooftop terrace shell',
  ariaLabel:
    'Open-air rooftop terrace with shingled slate mansard roof, red-brick cottage chimney, wrought-iron balcony railing, stone parapet, and carved honey-oak timber pergola',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 853)}
    ${linGrad('{{id}}-slate', [[0, '#6B7699'], [0.55, '#4A5474'], [1, '#333B56']], 0, 0, 0.2, 1)}
    ${linGrad('{{id}}-brick', [[0, '#C26546'], [0.46, '#DF8562'], [0.85, '#B2563A'], [1, '#8D3F2A']], 0, 0, 1, 0.15)}
    ${linGrad('{{id}}-parapet', [[0, '#EFE2C9'], [0.48, '#D2BE9D'], [1, '#A48E6E']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-brass', [[0, '#FFF8CC'], [0.42, '#F2C658'], [0.85, '#B87B1E'], [1, '#7D4F12']], 0.38, 0.32, 0.7)}
    ${paperToothPattern('{{id}}-tooth', '#FFF8E4', '#4B321E', 857, 0.18, 0.16)}
    <clipPath id="{{id}}-mansard-clip">
      <polygon points="44,144 416,144 484,274 44,274"/>
    </clipPath>
    <clipPath id="{{id}}-right-roof-clip">
      <polygon points="884,270 956,434 956,640 884,640"/>
    </clipPath>
  </defs>

  <g id="{{id}}-terrace-architecture" stroke-linecap="round" stroke-linejoin="round">
    <!-- Upper-left shingled slate mansard roof & decorative wrought-iron cresting -->
    <g id="{{id}}-mansard-left">
      <path d="M 48 136 L 418 136" stroke="${IRON_INK}" stroke-width="3.6"/>
      <g fill="none" stroke="${IRON_INK}" stroke-width="2.2">
        ${[76, 122, 168, 214, 260, 306, 352, 392]
          .map((x) => `<path d="M ${x - 20} 136 Q ${x} 102 ${x + 20} 136 M ${x} 94 L ${x} 136"/><circle cx="${x}" cy="92" r="2.6" fill="${IRON_INK}"/>`)
          .join('')}
      </g>
      <!-- Molded oak roof cornice & brass ball finial -->
      <rect x="44" y="136" width="380" height="12" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <path d="M 404 136 C 406 118 414 112 420 100 C 426 112 434 118 436 136 Z" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.8"/>
      <circle cx="420" cy="108" r="10" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.8"/>
      <circle cx="420" cy="92" r="4.5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.5"/>

      <polygon points="44,146 416,146 484,274 44,274" fill="url(#{{id}}-slate)" stroke="${IRON_INK}" stroke-width="2.2"/>
      <g clip-path="url(#{{id}}-mansard-clip)">
        ${mansardSlateTiles()}
      </g>
      <polygon points="44,146 416,146 484,274 44,274" fill="none" stroke="${IRON_INK}" stroke-width="2.2"/>
    </g>

    <!-- Upper-right cottage red-brick chimney & steep right mansard slope -->
    <g id="{{id}}-chimney-right">
      <!-- Twin terracotta chimney pots -->
      <path d="M 776 146 L 780 112 L 802 112 L 806 146 Z" fill="#C96440" stroke="${GARDEN_INK}" stroke-width="2.0"/>
      <rect x="777" y="110" width="28" height="7" rx="2" fill="#DF805A" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <path d="M 804 146 L 808 102 L 832 102 L 836 146 Z" fill="#D8754E" stroke="${GARDEN_INK}" stroke-width="2.0"/>
      <rect x="805" y="100" width="30" height="7" rx="2" fill="#EB9068" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <!-- Stepped brick chimney stack -->
      <polygon points="758,150 854,150 854,284 758,284" fill="url(#{{id}}-brick)" stroke="${GARDEN_INK}" stroke-width="2.2"/>
      <polygon points="754,148 860,148 860,162 754,162" fill="#E38D68" stroke="${GARDEN_INK}" stroke-width="2.0"/>
      <polygon points="764,162 850,162 850,172 764,172" fill="#C66B4A" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <!-- Brick mortar courses -->
      <g stroke="#7A3622" stroke-width="1.25" opacity="0.64">
        <line x1="758" y1="186" x2="854" y2="186"/><line x1="758" y1="202" x2="854" y2="202"/>
        <line x1="758" y1="218" x2="854" y2="218"/><line x1="758" y1="234" x2="854" y2="234"/>
        <line x1="758" y1="250" x2="854" y2="250"/><line x1="758" y1="266" x2="854" y2="266"/>
        <line x1="786" y1="172" x2="786" y2="186"/><line x1="822" y1="172" x2="822" y2="186"/>
        <line x1="804" y1="186" x2="804" y2="202"/><line x1="836" y1="186" x2="836" y2="202"/>
        <line x1="782" y1="202" x2="782" y2="218"/><line x1="818" y1="202" x2="818" y2="218"/>
        <line x1="802" y1="218" x2="802" y2="234"/><line x1="834" y1="218" x2="834" y2="234"/>
      </g>
      <!-- Right sloped mansard wall -->
      <polygon points="884,270 956,434 956,640 884,640" fill="url(#{{id}}-slate)" stroke="${IRON_INK}" stroke-width="2.2"/>
      <g clip-path="url(#{{id}}-right-roof-clip)" stroke="#2F3752" stroke-width="1.25" opacity="0.65">
        <line x1="884" y1="316" x2="956" y2="316"/><line x1="884" y1="354" x2="956" y2="354"/>
        <line x1="884" y1="392" x2="956" y2="392"/><line x1="884" y1="430" x2="956" y2="430"/>
        <line x1="884" y1="468" x2="956" y2="468"/><line x1="884" y1="506" x2="956" y2="506"/>
      </g>
      <path d="M 884 268 L 956 434" stroke="url(#{{id}}-wood-h)" stroke-width="12"/>
      <path d="M 884 268 L 956 434" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
    </g>

    <!-- Ornate dark wrought-iron rooftop balustrade railing & stone parapet curb -->
    <g id="{{id}}-parapet-railing">
      <rect x="132" y="484" width="736" height="8.5" rx="2.5" fill="#3B4256" stroke="#222634" stroke-width="1.8"/>
      <rect x="132" y="514" width="736" height="5.5" rx="2" fill="#3B4256" stroke="#222634" stroke-width="1.4"/>
      <rect x="132" y="624" width="736" height="9" rx="2.5" fill="#3B4256" stroke="#222634" stroke-width="1.8"/>
      <!-- Delicate wrought-iron vertical pickets & Gothic arched loops -->
      <g stroke="#363D50" stroke-width="2.7" fill="none">
        ${Array.from({ length: 24 }, (_, i) => {
          const x = 154 + i * 30;
          return `<line x1="${x}" y1="490" x2="${x}" y2="626"/>
                  ${i < 23 ? `<path d="M ${x} 514 C ${x + 6} 492 ${x + 24} 492 ${x + 30} 514"/>` : ''}
                  ${i < 23 && i % 2 === 0 ? `<path d="M ${x + 8} 568 C ${x + 12} 540 ${x + 18} 596 ${x + 22} 568"/>` : ''}`;
        }).join('')}
      </g>
      <!-- Gleaming brass finial spires on railing posts matching 15-Rooftop-Garden.png -->
      <g fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.5">
        ${[206, 304, 668]
          .map(
            (x) => `
          <rect x="${x - 3.5}" y="484" width="7" height="146" fill="#363D50" stroke="#222634" stroke-width="1.4"/>
          <path d="M ${x - 7} 484 C ${x - 6} 466 ${x - 2} 458 ${x} 448 C ${x + 2} 458 ${x + 6} 466 ${x + 7} 484 Z"/>
          <circle cx="${x}" cy="472" r="5.8"/>`,
          )
          .join('')}
      </g>
      <!-- Weathered stone parapet curb along terrace edge -->
      <rect x="44" y="632" width="912" height="22" rx="2" fill="url(#{{id}}-parapet)" stroke="${STONE_INK}" stroke-width="2.1"/>
      <line x1="50" y1="637" x2="950" y2="637" stroke="#FFF9E8" stroke-width="1.6" opacity="0.7"/>
      <!-- Carved stone corner pedestal ledge tucked strictly behind right pot (invisible behind Rose Pot in Look A, supports Lavender Tub in swaps!) -->
      <path d="M 836 596 L 908 596 L 910 610 L 834 610 Z" fill="url(#{{id}}-parapet)" stroke="${STONE_INK}" stroke-width="1.8"/>
      <rect x="840" y="610" width="64" height="58" fill="#BEA98A" stroke="${STONE_INK}" stroke-width="1.7"/>
    </g>

    <!-- Carved honey-oak rooftop pergola (EXACT fixed-feature bounds: x=98..916, y=197..679!) -->
    <g id="{{id}}-pergola-timber">
      <!-- Left vertical carved oak pergola post & finial (x=98..146, y=197..679) -->
      <rect x="104" y="254" width="38" height="410" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="104" y="254" width="38" height="410" fill="url(#{{id}}-wg-v)" opacity="0.48" stroke="none"/>
      <line x1="114" y1="262" x2="114" y2="658" stroke="#FCE7B4" stroke-width="1.4" opacity="0.58"/>
      <rect x="98" y="662" width="50" height="17" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="98" y="236" width="50" height="18" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M 108 236 C 110 218 118 210 123 197 C 128 210 136 218 138 236 Z" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.8"/>
      <circle cx="123" cy="212" r="8.5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.7"/>

      <!-- Right vertical carved oak pergola post & finial (x=868..916, y=197..679) -->
      <rect x="872" y="254" width="38" height="410" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="872" y="254" width="38" height="410" fill="url(#{{id}}-wg-v)" opacity="0.48" stroke="none"/>
      <line x1="882" y1="262" x2="882" y2="658" stroke="#FCE7B4" stroke-width="1.4" opacity="0.58"/>
      <rect x="866" y="662" width="50" height="17" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="866" y="236" width="50" height="18" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M 876 236 C 878 218 886 210 891 197 C 896 210 904 218 906 236 Z" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.8"/>
      <circle cx="891" cy="212" r="8.5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.7"/>

      <!-- Curved arched timber corner knee braces -->
      <path d="M 142 368 C 148 316 184 282 246 280 L 210 280 C 170 284 146 310 142 344 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M 872 368 C 866 316 830 282 768 280 L 804 280 C 844 284 868 310 872 344 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>

      <!-- Heavy overhead horizontal pergola crossbeam (y=248..282, swing anchor at y=276!) -->
      <rect x="114" y="250" width="786" height="30" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <rect x="114" y="250" width="786" height="30" rx="4" fill="url(#{{id}}-wg-h)" opacity="0.5" stroke="none"/>
      <line x1="122" y1="256" x2="892" y2="256" stroke="#FCEAB8" stroke-width="1.8" opacity="0.74"/>
      <line x1="122" y1="274" x2="892" y2="274" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4" opacity="0.48"/>
    </g>
  </g>`,
};

const rooftopGardenShellOverlay: SvgAssetDef = {
  id: 'rooftop-garden-shell-overlay',
  name: 'Rooftop garden oak arch frame',
  ariaLabel:
    'Carved honey-oak rooftop terrace cutaway frame with botanical crown crest and bottom brass star corner medallions',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  ${storybookRoomFrameMarkup('{{id}}', { floorCornerTone: '#9C7E6C' })}
  <defs>
    ${radGrad('{{id}}-star-gold', [[0, '#FFFAD0'], [0.45, '#F6C85A'], [0.85, '#C4821E'], [1, '#845212']], 0.4, 0.35, 0.68)}
  </defs>
  <!-- Bottom carved oak square medallions with raised gleaming brass stars matching 15-Rooftop-Garden.png -->
  <g id="{{id}}-corner-stars" stroke="${STORYBOOK_INK.wood}" stroke-linejoin="round">
    <rect x="14" y="724" width="44" height="44" rx="5" fill="#D59A50" stroke-width="2.2"/>
    <rect x="19" y="729" width="34" height="34" rx="3" fill="#B27232" stroke-width="1.4"/>
    <path d="${handDrawnStarPath(36, 746, 14, 6.2, 0)}" fill="url(#{{id}}-star-gold)" stroke="${GOLD_INK}" stroke-width="1.5"/>

    <rect x="942" y="724" width="44" height="44" rx="5" fill="#D59A50" stroke-width="2.2"/>
    <rect x="947" y="729" width="34" height="34" rx="3" fill="#B27232" stroke-width="1.4"/>
    <path d="${handDrawnStarPath(964, 746, 14, 6.2, 0)}" fill="url(#{{id}}-star-gold)" stroke="${GOLD_INK}" stroke-width="1.5"/>
  </g>`,
};

/* ============================================================================
 * 2. Sky & Storybook Village Skylines (`sky-day` & `sky-sunset`)
 * ============================================================================ */

const rooftopGardenSkyDay: SvgAssetDef = {
  id: 'rooftop-garden-sky-day',
  name: 'Sunny village skyline',
  ariaLabel:
    'Bright pastel blue morning sky with soft clouds overlooking rolling green hills, treetops, chimneys, church spires, and storybook village rooftops',
  viewBox: '0 0 912 606',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-day-sky', [[0, '#78A6E4'], [0.38, '#A9CDF4'], [0.68, '#DAEBFB'], [1, '#FFF5DC']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-far', [[0, '#B2CBA0'], [1, '#8EB17A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-mid', [[0, '#8DB168'], [1, '#668C48']], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFFDF4', '#5A769C', 863, 0.16, 0.14)}
  </defs>
  <g id="{{id}}-day-skyline" stroke-linejoin="round" stroke-linecap="round">
    <rect x="0" y="0" width="912" height="606" fill="url(#{{id}}-day-sky)"/>

    <!-- Soft billowing watercolor clouds -->
    <g fill="#FFFDF8" opacity="0.88">
      <path d="M 190 282 C 194 256 226 248 250 258 C 266 236 308 234 326 254 C 350 248 378 264 374 284 Z"/>
      <path d="M 412 248 C 420 222 456 214 484 228 C 506 202 554 202 574 226 C 600 220 626 238 622 256 Z"/>
      <path d="M 628 318 C 636 294 670 288 696 300 C 718 282 758 286 772 308 C 792 306 806 322 800 336 Z"/>
      <ellipse cx="322" cy="340" rx="88" ry="20" opacity="0.7"/>
      <ellipse cx="556" cy="316" rx="94" ry="22" opacity="0.74"/>
    </g>

    <!-- Distant sunlit green rolling valley hills -->
    <path d="M 0 412 Q 156 368 316 392 Q 496 356 672 382 Q 790 364 912 384 L 912 606 L 0 606 Z" fill="url(#{{id}}-hill-far)"/>
    <path d="M 0 442 Q 184 402 364 426 Q 558 392 738 420 Q 832 406 912 418 L 912 606 L 0 606 Z" fill="url(#{{id}}-hill-mid)"/>

    <!-- Distant clustered European storybook village rooftops, chimneys & twin slate church steeples -->
    <g id="{{id}}-village-rooftops">
      <!-- Twin slate church spires right-of-center matching 15-Rooftop-Garden.png -->
      <rect x="492" y="408" width="26" height="58" fill="#EFE4CC" stroke="${STONE_INK}" stroke-width="1.2"/>
      <polygon points="489,408 505,346 521,408" fill="#7882A4" stroke="#48506B" stroke-width="1.25"/>
      <rect x="524" y="418" width="22" height="48" fill="#E6DAC2" stroke="${STONE_INK}" stroke-width="1.15"/>
      <polygon points="521,418 535,368 549,418" fill="#8892B2" stroke="#48506B" stroke-width="1.2"/>
      <circle cx="505" cy="422" r="3.5" fill="#5D647E"/>

      <!-- Left village cottages with terracotta pitched roofs & little chimneys -->
      <rect x="206" y="424" width="38" height="36" fill="#F4E7CF" stroke="${STONE_INK}" stroke-width="1.1"/>
      <rect x="232" y="400" width="7" height="14" fill="#B86448" stroke="${STONE_INK}" stroke-width="0.9"/>
      <polygon points="200,424 225,402 250,424" fill="#D57356" stroke="#85402C" stroke-width="1.1"/>

      <rect x="336" y="416" width="46" height="40" fill="#F6EAD4" stroke="${STONE_INK}" stroke-width="1.15"/>
      <rect x="366" y="388" width="8" height="16" fill="#BA6448" stroke="${STONE_INK}" stroke-width="0.95"/>
      <polygon points="330,416 359,392 388,416" fill="#DC7A5C" stroke="#85402C" stroke-width="1.15"/>
      <rect x="348" y="426" width="7" height="9" fill="#6F7D96"/><rect x="364" y="426" width="7" height="9" fill="#6F7D96"/>

      <rect x="394" y="426" width="40" height="34" fill="#EDE0C8" stroke="${STONE_INK}" stroke-width="1.1"/>
      <polygon points="389,426 414,406 439,426" fill="#C9694E" stroke="#85402C" stroke-width="1.1"/>

      <!-- Mid-right village cottages & chimneys -->
      <rect x="562" y="422" width="44" height="36" fill="#F5E8D0" stroke="${STONE_INK}" stroke-width="1.1"/>
      <rect x="590" y="396" width="7" height="14" fill="#B86448" stroke="${STONE_INK}" stroke-width="0.9"/>
      <polygon points="556,422 584,400 612,422" fill="#D67458" stroke="#85402C" stroke-width="1.1"/>

      <rect x="646" y="424" width="42" height="34" fill="#ECE0CA" stroke="${STONE_INK}" stroke-width="1.1"/>
      <polygon points="640,424 667,402 694,424" fill="#7E89A8" stroke="#4D5570" stroke-width="1.1"/>

      <rect x="720" y="426" width="38" height="32" fill="#F4E7CF" stroke="${STONE_INK}" stroke-width="1.1"/>
      <polygon points="714,426 739,406 764,426" fill="#CE6D52" stroke="#85402C" stroke-width="1.1"/>
    </g>

    <!-- Lush layered midground woodland treetops & hedgerows right behind balustrade -->
    <g fill="#739B4B" stroke="#4D6E2E" stroke-width="1.1">
      <circle cx="152" cy="466" r="42"/><circle cx="272" cy="462" r="38"/><circle cx="322" cy="468" r="34"/>
      <circle cx="464" cy="466" r="36"/><circle cx="566" cy="468" r="36"/><circle cx="628" cy="462" r="38"/>
      <circle cx="712" cy="466" r="38"/><circle cx="788" cy="462" r="42"/>
    </g>
    <g fill="#92B85B" opacity="0.65">
      <circle cx="146" cy="454" r="24"/><circle cx="268" cy="450" r="22"/><circle cx="460" cy="454" r="22"/>
      <circle cx="624" cy="450" r="22"/><circle cx="708" cy="454" r="22"/>
    </g>
    <rect x="0" y="492" width="912" height="114" fill="#5D843B"/>

    <rect x="0" y="0" width="912" height="606" fill="url(#{{id}}-tooth)" opacity="0.72" pointer-events="none"/>
  </g>`,
};

const rooftopGardenSkySunset: SvgAssetDef = {
  id: 'rooftop-garden-sky-sunset',
  name: 'Golden sunset skyline',
  ariaLabel:
    'Luminous lavender, rose-pink, and glowing golden sunset sky dipping over distant backlit village rooftops and valley hills',
  viewBox: '0 0 912 606',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-sunset-sky', [[0, '#7876BA'], [0.28, '#B68DC4'], [0.54, '#EE9FB0'], [0.74, '#FCC392'], [0.9, '#FFE69C'], [1, '#FFF8CC']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-setting-sun', [[0, '#FFFFF2', 0.98], [0.22, '#FFEC94', 0.9], [0.54, '#FFBA7A', 0.42], [1, '#FFBA7A', 0]], 0.5, 0.5, 0.5)}
    ${paperToothPattern('{{id}}-tooth', '#FFF5E0', '#6B486A', 877, 0.17, 0.15)}
  </defs>
  <g id="{{id}}-sunset-skyline" stroke-linejoin="round" stroke-linecap="round">
    <rect x="0" y="0" width="912" height="606" fill="url(#{{id}}-sunset-sky)"/>

    <!-- Radiant golden setting sun glowing above right-center horizon -->
    <circle cx="620" cy="392" r="154" fill="url(#{{id}}-setting-sun)"/>
    <circle cx="620" cy="392" r="26" fill="#FFFFF4" opacity="0.96"/>

    <!-- Warm watercolor rose-gold sunset cloud bands -->
    <g opacity="0.82">
      <path d="M 176 286 C 206 266 286 266 332 284 C 368 272 414 278 430 296 L 166 298 Z" fill="#F2B2BA"/>
      <path d="M 384 318 C 424 294 504 294 558 312 C 594 298 648 304 666 324 L 372 326 Z" fill="#FBC4A8"/>
      <path d="M 544 268 C 584 248 666 250 718 268 C 750 258 784 266 794 282 L 534 282 Z" fill="#EEB0BC"/>
      <path d="M 224 352 C 284 334 396 336 462 354 L 214 358 Z" fill="#FFE0A6"/>
      <path d="M 526 364 C 584 344 696 346 762 366 L 516 368 Z" fill="#FFF0B6"/>
    </g>

    <!-- Layered purple-mauve twilight valley hills & backlit village silhouettes -->
    <path d="M 0 418 Q 186 382 372 406 Q 558 380 744 402 L 912 394 L 912 606 L 0 606 Z" fill="#9E89A6"/>
    <path d="M 0 446 Q 214 416 426 436 Q 638 412 912 430 L 912 606 L 0 606 Z" fill="#776B8A"/>

    <!-- Distant backlit village rooftops, chimneys & church spire along golden sunset horizon -->
    <g fill="#7A6D8C" stroke="#FFE09C" stroke-width="0.9" stroke-opacity="0.48">
      <polygon points="384,442 396,368 408,442"/>
      <rect x="412" y="424" width="12" height="22"/>
      <polygon points="222,442 246,412 270,442"/>
      <polygon points="282,442 308,414 334,442"/>
      <polygon points="344,442 366,418 388,442"/>
      <polygon points="484,442 510,414 536,442"/>
      <rect x="524" y="406" width="6" height="14"/>
      <polygon points="564,442 590,416 616,442"/>
      <polygon points="668,442 694,412 720,442"/>
      <rect x="706" y="404" width="6" height="14"/>
    </g>
    <!-- Dark twilight treetops along horizon below parapet -->
    <g fill="#615B78">
      <circle cx="156" cy="468" r="40"/><circle cx="282" cy="466" r="36"/><circle cx="446" cy="468" r="38"/>
      <circle cx="586" cy="470" r="34"/><circle cx="718" cy="464" r="38"/><circle cx="812" cy="466" r="40"/>
    </g>
    <rect x="0" y="492" width="912" height="114" fill="#514A66"/>

    <rect x="0" y="0" width="912" height="606" fill="url(#{{id}}-tooth)" opacity="0.72" pointer-events="none"/>
  </g>`,
};

/* ============================================================================
 * 3. Perspective Terracotta & Sunset Flagstone Floors
 * ============================================================================ */

const rooftopGardenFloorFlagstone: SvgAssetDef = {
  id: 'rooftop-garden-floor-flagstone',
  name: 'Terracotta terrace flagstones',
  ariaLabel: 'Warm weathered sandstone and terracotta paved rooftop terrace flagstones in perspective',
  viewBox: '0 0 912 130',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-stone-base', [[0, '#B99882'], [0.38, '#D7B99E'], [0.78, '#CAA78B'], [1, '#B38F74']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-sunwash', [[0, '#FFF6DA', 0.36], [0.65, '#FFF6DA', 0.08], [1, '#FFF6DA', 0]], 0.72, 0, 0.25, 1)}
    ${linGrad('{{id}}-parapet-ao', [[0, '#5A3E2E', 0.34], [0.35, '#5A3E2E', 0.08], [1, '#5A3E2E', 0]], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFF5DC', '#684B36', 881, 0.2, 0.18)}
  </defs>
  <g id="{{id}}-flagstones">
    <rect x="0" y="0" width="912" height="130" fill="url(#{{id}}-stone-base)"/>
    <!-- Subtle individual weathered flagstone tonal patches -->
    <polygon points="154,0 308,0 290,34 128,34" fill="#E8CFB4" opacity="0.38"/>
    <polygon points="456,0 606,0 622,34 456,34" fill="#B58E74" opacity="0.28"/>
    <polygon points="290,34 456,34 456,74 264,74" fill="#ECD4BA" opacity="0.36"/>
    <polygon points="622,34 784,34 818,74 644,74" fill="#C49C80" opacity="0.3"/>
    <polygon points="94,74 264,74 234,130 48,130" fill="#B7927A" opacity="0.28"/>
    <polygon points="456,74 644,74 676,130 456,130" fill="#E9D0B6" opacity="0.32"/>

    <!-- Perspective flagstone mortar joints -->
    <g stroke="#7A5B47" stroke-width="1.8" opacity="0.68">
      <line x1="0" y1="34" x2="912" y2="34"/>
      <line x1="0" y1="74" x2="912" y2="74"/>
      <line x1="0" y1="118" x2="912" y2="118"/>
      <line x1="154" y1="0" x2="72" y2="130"/><line x1="308" y1="0" x2="246" y2="130"/>
      <line x1="456" y1="0" x2="456" y2="130"/><line x1="606" y1="0" x2="668" y2="130"/>
      <line x1="758" y1="0" x2="842" y2="130"/>
    </g>
    <g stroke="#FFF6E2" stroke-width="1.1" opacity="0.34">
      <line x1="0" y1="36" x2="912" y2="36"/><line x1="0" y1="76" x2="912" y2="76"/>
    </g>
    <rect x="0" y="0" width="912" height="130" fill="url(#{{id}}-sunwash)"/>
    <rect x="0" y="0" width="912" height="28" fill="url(#{{id}}-parapet-ao)"/>
    <rect x="0" y="0" width="912" height="130" fill="url(#{{id}}-tooth)" opacity="0.72"/>
  </g>`,
};

const rooftopGardenFloorSunset: SvgAssetDef = {
  id: 'rooftop-garden-floor-sunset',
  name: 'Sunset golden flagstones',
  ariaLabel: 'Weathered rooftop flagstones bathed in warm diagonal golden sunset light bars shining through the balustrade',
  viewBox: '0 0 912 130',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-stone-sunset', [[0, '#967A86'], [0.45, '#BA9496'], [1, '#A67F80']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-gold-ray', [[0, '#FFE48E', 0.72], [0.55, '#FFC676', 0.42], [1, '#F8B06E', 0.14]], 1, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2D6', '#563C46', 883, 0.2, 0.18)}
  </defs>
  <g id="{{id}}-sunset-flagstones">
    <rect x="0" y="0" width="912" height="130" fill="url(#{{id}}-stone-sunset)"/>
    <g stroke="#5D444E" stroke-width="1.8" opacity="0.62">
      <line x1="0" y1="34" x2="912" y2="34"/><line x1="0" y1="74" x2="912" y2="74"/><line x1="0" y1="118" x2="912" y2="118"/>
      <line x1="154" y1="0" x2="72" y2="130"/><line x1="308" y1="0" x2="246" y2="130"/>
      <line x1="456" y1="0" x2="456" y2="130"/><line x1="606" y1="0" x2="668" y2="130"/>
      <line x1="758" y1="0" x2="842" y2="130"/>
    </g>
    <!-- Diagonal golden sunset light shafts streaming across flagstones matching 15-Rooftop-Garden.png Look B -->
    <polygon points="328,0 388,0 202,130 124,130" fill="url(#{{id}}-gold-ray)"/>
    <polygon points="444,0 518,0 342,130 256,130" fill="url(#{{id}}-gold-ray)"/>
    <polygon points="572,0 648,0 488,130 398,130" fill="url(#{{id}}-gold-ray)"/>
    <polygon points="698,0 762,0 622,130 546,130" fill="url(#{{id}}-gold-ray)" opacity="0.72"/>
    <rect x="0" y="0" width="912" height="130" fill="url(#{{id}}-tooth)" opacity="0.7"/>
  </g>`,
};

/* ============================================================================
 * 4. Lush Climbing Pergola Florals (`pergola-roses` & `pergola-wisteria` + lanterns)
 * ============================================================================ */

function buildPergolaRoseCanopy(): string {
  const rng = seededRng(887);
  const darkLeaves: string[] = [];
  const brightLeaves: string[] = [];

  // Rich climbing foliage arch hugging both posts and cascading across overhead beam (local y=60..390)
  const vinePts: Array<[number, number, number]> = [
    // Left post climbing vines (local x=62..118, y=130..395)
    [68, 384, -42], [96, 362, 34], [62, 336, -54], [98, 314, 28], [72, 286, -38], [108, 264, 42],
    [66, 238, -48], [104, 212, 32], [82, 186, -34], [122, 168, 26], [96, 144, -28], [138, 128, 18],
    // Overhead beam rose garland (local x=140..780, y=68..170)
    [172, 114, -22], [208, 134, 26], [244, 102, -16], [284, 128, 22], [322, 96, -20], [362, 122, 18],
    [404, 102, -14], [446, 126, 22], [488, 98, -18], [530, 124, 16], [574, 102, -22], [616, 126, 24],
    [658, 104, -18], [698, 130, 26], [736, 118, -24], [774, 146, 30],
    // Right post climbing vines (local x=786..852, y=150..390)
    [806, 174, -28], [842, 198, 38], [798, 224, -36], [846, 250, 44], [804, 276, -32], [844, 304, 36],
    [806, 334, -28], [838, 362, 40], [812, 386, -24],
  ];
  for (const [x, y, rot] of vinePts) {
    darkLeaves.push(roseLeaf(x - 12, y + 6, rot - 26, 1.48, '#385E1E'));
    darkLeaves.push(roseLeaf(x + 14, y - 5, rot + 24, 1.44, '#4F7A29'));
    darkLeaves.push(roseLeaf(x, y + 12, rot + 8, 1.32, '#456D24'));
    brightLeaves.push(roseLeaf(x + (rng() - 0.5) * 14, y + (rng() - 0.5) * 12, rot, 1.2, '#86B344'));
    brightLeaves.push(roseLeaf(x + 15, y + 10, rot + 42, 1.05, '#A6CE58'));
  }

  // Lush trailing rose shoots attached DIRECTLY to the underside of the pergola beam (zero floating sprigs!)
  const sprays = [
    wisteriaLeafSpray(134, 152, 142, 0.85, 'mid'),
    wisteriaLeafSpray(238, 146, 156, 0.78, 'sun'),
    wisteriaLeafSpray(682, 148, -154, 0.78, 'sun'),
    wisteriaLeafSpray(782, 158, -138, 0.86, 'mid'),
  ];

  // 24 lush multi-petal English garden roses clustered organically along the pergola!
  const roses: Array<[number, number, number, number]> = [
    [66, 344, 15, 10], [88, 296, 19, -14], [62, 248, 17, 22], [96, 226, 21, -8],
    [78, 174, 20, 14], [122, 154, 23, -18], [174, 128, 20, 8], [218, 106, 24, 16],
    [268, 134, 19, -12], [312, 92, 22, 24], [354, 114, 18, -6], [408, 104, 21, 14],
    [454, 124, 20, -20], [504, 96, 22, 10], [554, 118, 18, -14], [604, 102, 20, 18],
    [664, 114, 23, -8], [718, 138, 20, 16], [768, 176, 24, -12], [818, 152, 18, 20],
    [826, 214, 21, -16], [798, 266, 17, 12], [834, 298, 19, -10], [814, 346, 15, 22],
  ];

  return `${darkLeaves.join('')}${sprays.join('')}${brightLeaves.join('')}${roses.map(([x, y, r, rot]) => englishRose(x, y, r, rot)).join('')}`;
}

const rooftopGardenPergolaRoses: SvgAssetDef = {
  id: 'rooftop-garden-pergola-roses',
  name: 'Climbing pink rose pergola',
  ariaLabel:
    'Lush climbing rose foliage overflowing with ruffled blush-pink English garden roses arching across the wooden rooftop pergola',
  viewBox: '0 0 912 460',
  group: 'room-support',
  body: `
  <g id="{{id}}-rose-arch">
    <!-- Twisting woody climbing rose canes hugging both posts & top beam -->
    <g fill="none" stroke="#5E4026" stroke-width="5.5" stroke-linecap="round">
      <path d="M 80 398 C 70 304 82 214 114 146 C 176 112 316 100 456 104 C 606 100 738 118 796 158 C 824 222 832 308 824 396"/>
    </g>
    ${buildPergolaRoseCanopy()}
  </g>`,
};

function hangingTerraceLantern(cx: number, cy: number, chainLen: number, p: string): string {
  return `
  <g transform="translate(${round2(cx)} ${round2(cy)})" stroke-linecap="round" stroke-linejoin="round">
    <line x1="0" y1="0" x2="0" y2="${chainLen}" stroke="${GOLD_INK}" stroke-width="3.6" stroke-dasharray="6 3"/>
    <line x1="0" y1="0" x2="0" y2="${chainLen}" stroke="#F6D574" stroke-width="1.5" stroke-dasharray="6 3"/>
    <circle cx="0" cy="${chainLen + 28}" r="62" fill="url(#${p}-lantern-aura)"/>
    <circle cx="0" cy="${chainLen + 28}" r="25" fill="url(#${p}-lantern-light)" stroke="${GOLD_INK}" stroke-width="2.1"/>
    <ellipse cx="0" cy="${chainLen + 28}" rx="12" ry="25" fill="none" stroke="${GOLD_INK}" stroke-width="2.8"/>
    <ellipse cx="0" cy="${chainLen + 28}" rx="12" ry="25" fill="none" stroke="#F8D87A" stroke-width="1.3"/>
    <line x1="-25" y1="${chainLen + 28}" x2="25" y2="${chainLen + 28}" stroke="${GOLD_INK}" stroke-width="2.6"/>
    <line x1="-25" y1="${chainLen + 28}" x2="25" y2="${chainLen + 28}" stroke="#F8D87A" stroke-width="1.2"/>
    <path d="M 0 ${chainLen + 14} C 6 ${chainLen + 24} 7 ${chainLen + 33} 0 ${chainLen + 38} C -7 ${chainLen + 33} -6 ${chainLen + 24} 0 ${chainLen + 14} Z" fill="#FFFFFF" opacity="0.92"/>
    <path d="M -18 ${chainLen + 6} C -12 ${chainLen - 6} 12 ${chainLen - 6} 18 ${chainLen + 6} Z" fill="url(#${p}-brass)" stroke="${GOLD_INK}" stroke-width="1.9"/>
    <ellipse cx="0" cy="${chainLen + 6}" rx="20" ry="4.5" fill="url(#${p}-brass)" stroke="${GOLD_INK}" stroke-width="1.6"/>
    <circle cx="0" cy="${chainLen + 56}" r="5.2" fill="url(#${p}-brass)" stroke="${GOLD_INK}" stroke-width="1.6"/>
  </g>`;
}

const rooftopGardenPergolaWisteria: SvgAssetDef = {
  id: 'rooftop-garden-pergola-wisteria',
  name: 'Wisteria pergola and lanterns',
  ariaLabel:
    'Lush compound wisteria vines and cascading violet-lavender racemes draping across the wooden pergola with two glowing hanging golden lanterns',
  viewBox: '0 0 912 460',
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-brass', [[0, '#FFF8CC'], [0.42, '#F2C658'], [0.85, '#B87B1E'], [1, '#7D4F12']], 0.38, 0.32, 0.7)}
    ${radGrad('{{id}}-wis-hi', [[0, '#FAF2FF'], [0.52, '#D8B8F6'], [1, '#A47BD2']], 0.38, 0.3, 0.7)}
    ${radGrad('{{id}}-wis-mid', [[0, '#EFE0FF'], [0.52, '#C298EA'], [1, '#8A5FBA']], 0.4, 0.32, 0.7)}
    ${radGrad('{{id}}-wis-deep', [[0, '#DFC4FA'], [0.54, '#AA7CD8'], [1, '#7248A0']], 0.42, 0.34, 0.72)}
    ${radGrad('{{id}}-lantern-light', [[0, '#FFFFF4'], [0.42, '#FFE97E'], [0.82, '#E5A22E'], [1, '#B87616']], 0.5, 0.48, 0.56)}
    ${radGrad('{{id}}-lantern-aura', [[0, '#FFEE92', 0.62], [0.52, '#FFD266', 0.22], [1, '#FFD266', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g id="{{id}}-wisteria-pergola">
    <!-- Lush spreading horizontal & draping compound wisteria foliage canopy across pergola beam -->
    <g id="{{id}}-wisteria-foliage">
      ${wisteriaLeafSpray(76, 206, -54, 1.15, 'dark')}
      ${wisteriaLeafSpray(114, 144, -64, 1.25, 'mid')}
      ${wisteriaLeafSpray(196, 134, -48, 1.3, 'sun')}
      ${wisteriaLeafSpray(268, 130, 52, 1.28, 'mid')}
      ${wisteriaLeafSpray(364, 128, -56, 1.32, 'sun')}
      ${wisteriaLeafSpray(456, 126, 48, 1.32, 'mid')}
      ${wisteriaLeafSpray(548, 128, -52, 1.32, 'sun')}
      ${wisteriaLeafSpray(642, 130, 56, 1.28, 'mid')}
      ${wisteriaLeafSpray(728, 138, -46, 1.28, 'sun')}
      ${wisteriaLeafSpray(802, 158, 62, 1.24, 'mid')}
      ${wisteriaLeafSpray(834, 214, 58, 1.12, 'dark')}
      ${wisteriaLeafSpray(158, 146, 146, 0.92, 'mid')}
      ${wisteriaLeafSpray(492, 144, 158, 0.85, 'sun')}
      ${wisteriaLeafSpray(756, 150, -142, 0.94, 'mid')}
    </g>

    <!-- Abundant cascading lavender wisteria flower racemes parting cleanly around both glowing hanging lanterns -->
    <g id="{{id}}-wisteria-blooms">
      ${wisteriaRaceme(76, 182, 1.06, 6, '{{id}}')}
      ${wisteriaRaceme(136, 126, 1.24, -4, '{{id}}')}
      ${wisteriaRaceme(196, 108, 1.18, 5, '{{id}}')}
      ${wisteriaRaceme(332, 102, 1.22, -5, '{{id}}')}
      ${wisteriaRaceme(404, 114, 1.14, 4, '{{id}}')}
      ${wisteriaRaceme(486, 100, 1.22, -4, '{{id}}')}
      ${wisteriaRaceme(568, 106, 1.24, 5, '{{id}}')}
      ${wisteriaRaceme(726, 118, 1.22, 4, '{{id}}')}
      ${wisteriaRaceme(786, 158, 1.18, -5, '{{id}}')}
      ${wisteriaRaceme(828, 206, 1.02, 4, '{{id}}')}
    </g>

    <!-- Two warm glowing hanging golden terrace lanterns suspended cleanly in the open arches (unobstructed!) -->
    ${hangingTerraceLantern(274, 152, 62, '{{id}}')}
    ${hangingTerraceLantern(658, 152, 54, '{{id}}')}
  </g>`,
};

/* ============================================================================
 * 5. Left Corner Planters (`corner-boxwood` & `corner-hydrangea`)
 * ============================================================================ */

function boxwoodShrubLeaves(): string {
  const rng = seededRng(899);
  const leaves: string[] = [];
  const palette = ['#3D6420', '#58852C', '#74A33A', '#96BF4A', '#B5D65C', '#D6EC7E'];
  for (let i = 0; i < 88; i += 1) {
    const r = Math.sqrt(rng()) * 59;
    const ang = rng() * Math.PI * 2;
    const x = 92 + Math.cos(ang) * r * 1.04;
    const y = 92 + Math.sin(ang) * r * 0.94;
    const rot = round2((ang * 180) / Math.PI + 90 + (rng() - 0.5) * 35);
    const sc = round2(0.5 + rng() * 0.34);
    const toneIdx = y < 74 ? 3 + Math.floor(rng() * 3) : y > 114 ? Math.floor(rng() * 3) : 1 + Math.floor(rng() * 4);
    leaves.push(
      `<ellipse cx="${round2(x)}" cy="${round2(y)}" rx="${round2(10.5 * sc)}" ry="${round2(6.0 * sc)}" transform="rotate(${rot} ${round2(x)} ${round2(y)})" fill="${palette[toneIdx]}" stroke="${LEAF_INK}" stroke-width="0.78"/>`,
    );
  }
  return leaves.join('');
}

const rooftopGardenCornerBoxwood: SvgAssetDef = {
  id: 'rooftop-garden-corner-boxwood',
  name: 'Terracotta boxwood pot',
  ariaLabel: 'Textured clipped leafy boxwood shrub planted in a warm weathered terracotta terrace pot',
  viewBox: '0 0 184 248',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-clay', [[0, '#9A4D2A'], [0.3, '#E48956'], [0.68, '#C86A3B'], [1, '#843B1E']], 0, 0, 1, 0.1)}
    ${paperToothPattern('{{id}}-clay-tooth', '#FFE6C4', '#6E3218', 907, 0.24, 0.2)}
  </defs>
  <g id="{{id}}-boxwood-pot" stroke-linejoin="round" stroke-linecap="round">
    ${contactShadowEllipse(92, 232, 60, 11, 0.3, '#4B3222')}
    <path d="M 38 144 L 146 144 L 130 228 C 114 236 70 236 54 228 Z" fill="url(#{{id}}-clay)" stroke="${GARDEN_INK}" stroke-width="2.3"/>
    <path d="M 38 144 L 146 144 L 130 228 C 114 236 70 236 54 228 Z" fill="url(#{{id}}-clay-tooth)" opacity="0.82" stroke="none"/>
    <path d="M 28 130 L 156 130 L 152 150 C 126 158 58 158 32 150 Z" fill="url(#{{id}}-clay)" stroke="${GARDEN_INK}" stroke-width="2.3"/>
    <line x1="36" y1="136" x2="148" y2="136" stroke="#FFD6AE" stroke-width="1.8" opacity="0.58"/>
    <!-- Dense organic multi-leaf clipped boxwood dome -->
    <circle cx="92" cy="94" r="56" fill="#3B611E"/>
    ${boxwoodShrubLeaves()}
  </g>`,
};

const rooftopGardenCornerHydrangea: SvgAssetDef = {
  id: 'rooftop-garden-corner-hydrangea',
  name: 'Blue hydrangea ceramic pot',
  ariaLabel: 'Blue-and-white Delft floral porcelain garden planter brimming with powder-blue multi-floret hydrangeas',
  viewBox: '0 0 184 248',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-china', [[0, '#C4B9A6'], [0.32, '#FCF8EE'], [0.72, '#EAE1CE'], [1, '#B2A690']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-hydra-base', [[0, '#D2E0FF'], [0.55, '#8DA6E2'], [1, '#5D74B2']], 0.42, 0.34, 0.68)}
    ${paperToothPattern('{{id}}-pot-tooth', '#FFFDF4', '#5A4E3C', 911, 0.2, 0.16)}
    <clipPath id="{{id}}-jar-clip">
      <path d="M 40 138 C 20 172 26 214 48 232 C 68 240 116 240 136 232 C 158 214 164 172 144 138 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-hydrangea-pot" stroke-linejoin="round" stroke-linecap="round">
    ${contactShadowEllipse(92, 232, 60, 11, 0.3, '#4B3222')}
    <g stroke="${LEAF_INK}" stroke-width="1.7">
      <ellipse cx="30" cy="126" rx="28" ry="12" transform="rotate(-24 30 126)" fill="#628E34"/>
      <ellipse cx="154" cy="126" rx="28" ry="12" transform="rotate(24 154 126)" fill="#78A43E"/>
      <ellipse cx="92" cy="118" rx="38" ry="16" fill="#4E7828"/>
      <ellipse cx="48" cy="136" rx="24" ry="10" transform="rotate(-12 48 136)" fill="#88B448"/>
      <ellipse cx="136" cy="136" rx="24" ry="10" transform="rotate(12 136 136)" fill="#88B448"/>
    </g>
    ${hydrangeaGlobe(92, 60, 32, 919, '{{id}}')}
    ${hydrangeaGlobe(52, 94, 34, 929, '{{id}}')}
    ${hydrangeaGlobe(130, 96, 34, 937, '{{id}}')}

    <path d="M 40 138 C 20 172 26 214 48 232 C 68 240 116 240 136 232 C 158 214 164 172 144 138 Z"
          fill="url(#{{id}}-china)" stroke="${STONE_INK}" stroke-width="2.3"/>
    <g clip-path="url(#{{id}}-jar-clip)">
      <g fill="#5274B2" stroke="#3C5B94" stroke-width="0.85" opacity="0.84">
        <path d="M 42 222 C 64 196 78 168 92 150 C 106 168 120 196 142 222" fill="none" stroke="#4C6CA6" stroke-width="2.4"/>
        <g transform="translate(92 184)">
          <ellipse cx="0" cy="-11" rx="6" ry="9.5"/><ellipse cx="10.5" cy="-2.5" rx="9.5" ry="6" transform="rotate(14 10.5 -2.5)"/>
          <ellipse cx="-10.5" cy="-2.5" rx="9.5" ry="6" transform="rotate(-14 -10.5 -2.5)"/>
          <ellipse cx="6.5" cy="9.5" rx="6" ry="8.5" transform="rotate(-22 6.5 9.5)"/>
          <ellipse cx="-6.5" cy="9.5" rx="6" ry="8.5" transform="rotate(22 -6.5 9.5)"/>
          <circle cx="0" cy="0" r="3.8" fill="#F2ECE0"/>
        </g>
        <ellipse cx="54" cy="176" rx="10" ry="4.5" transform="rotate(-34 54 176)"/>
        <ellipse cx="130" cy="176" rx="10" ry="4.5" transform="rotate(34 130 176)"/>
        <ellipse cx="60" cy="212" rx="10" ry="4.5" transform="rotate(-24 60 212)"/>
        <ellipse cx="124" cy="212" rx="10" ry="4.5" transform="rotate(24 124 212)"/>
      </g>
      <path d="M 40 138 C 20 172 26 214 48 232 C 68 240 116 240 136 232 C 158 214 164 172 144 138 Z"
            fill="url(#{{id}}-pot-tooth)" opacity="0.72" stroke="none"/>
    </g>
    <path d="M 40 138 C 20 172 26 214 48 232 C 68 240 116 240 136 232 C 158 214 164 172 144 138 Z"
          fill="none" stroke="${STONE_INK}" stroke-width="2.3"/>
    <ellipse cx="92" cy="138" rx="54" ry="9.5" fill="url(#{{id}}-china)" stroke="${STONE_INK}" stroke-width="2.2"/>
  </g>`,
};

/* ============================================================================
 * 6. Pair 1: Terrace Seating (`seating-a` Bistro Set & `seating-b` Striped Swing + Table)
 *    Exact observations.json subAnchors:
 *      bistro: [264, 508, 726, 740], contact y=738
 *      swing:  [240, 276, 938, 732], contact x=611..933, y=731
 * ============================================================================ */

const rooftopGardenSeatingA: SvgAssetDef = {
  id: 'rooftop-garden-seating-a',
  name: 'Bistro set',
  ariaLabel:
    'Delicate cream wrought-iron French café bistro table flanked by two scrolling heart-back chairs with rose-brocade cushions',
  viewBox: '0 0 472 240',
  anchor: { x: 236, y: 234 },
  subAnchorKey: 'bistro',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-iron', [[0, '#DDD1BC'], [0.46, '#FFFDF7'], [1, '#C4B499']], 0, 0, 1, 0.2)}
    ${radGrad('{{id}}-rose-seat', [[0, '#FFD4DF'], [0.55, '#EC92A8'], [1, '#C4647E']], 0.45, 0.36, 0.68)}
    ${paperToothPattern('{{id}}-brocade', '#FFF4F7', '#B2526B', 941, 0.26, 0.22)}
  </defs>
  <g id="{{id}}-bistro-set" stroke-linecap="round" stroke-linejoin="round">
    <!-- Crisp cast shadows grounding iron legs & tripod on flagstones -->
    ${contactShadowEllipse(84, 232, 66, 8, 0.28, '#4E372A')}
    ${contactShadowEllipse(236, 233, 72, 8.5, 0.3, '#4E372A')}
    ${contactShadowEllipse(388, 232, 66, 8, 0.28, '#4E372A')}

    <!-- LEFT FRENCH WROUGHT-IRON BISTRO CHAIR -->
    <g id="{{id}}-chair-left">
      <path d="M 38 144 C 28 84 12 42 36 16 C 60 -2 104 6 112 40 C 120 74 110 112 106 144"
            fill="none" stroke="${GARDEN_INK}" stroke-width="9.5"/>
      <path d="M 38 144 C 28 84 12 42 36 16 C 60 -2 104 6 112 40 C 120 74 110 112 106 144"
            fill="none" stroke="#FAF3E6" stroke-width="5.2"/>
      <!-- Ornate scrolling heart filigree inside chair back -->
      <path d="M 72 138 C 68 96 36 62 48 34 C 58 18 88 28 82 56 C 78 76 58 84 72 106 M 74 106 C 92 86 106 60 94 36"
            fill="none" stroke="${GARDEN_INK}" stroke-width="6.2"/>
      <path d="M 72 138 C 68 96 36 62 48 34 C 58 18 88 28 82 56 C 78 76 58 84 72 106 M 74 106 C 92 86 106 60 94 36"
            fill="none" stroke="#FAF3E6" stroke-width="3.0"/>
      <!-- Slender tapered iron legs + curved arched stretcher -->
      <g fill="none">
        <path d="M 46 154 C 42 184 34 210 24 232 M 74 160 C 74 186 72 208 70 226 M 148 156 C 154 186 158 210 164 232 M 126 160 C 126 186 126 208 124 224"
              stroke="${GARDEN_INK}" stroke-width="8.2"/>
        <path d="M 46 154 C 42 184 34 210 24 232 M 74 160 C 74 186 72 208 70 226 M 148 156 C 154 186 158 210 164 232 M 126 160 C 126 186 126 208 124 224"
              stroke="#FAF3E6" stroke-width="4.2"/>
        <path d="M 38 192 Q 96 170 154 192" stroke="${GARDEN_INK}" stroke-width="6.0"/>
        <path d="M 38 192 Q 96 170 154 192" stroke="#FAF3E6" stroke-width="2.8"/>
      </g>
      <ellipse cx="98" cy="150" rx="58" ry="15" fill="url(#{{id}}-iron)" stroke="${GARDEN_INK}" stroke-width="2.1"/>
      <ellipse cx="98" cy="142" rx="52" ry="13.5" fill="url(#{{id}}-rose-seat)" stroke="${GARDEN_INK}" stroke-width="1.9"/>
      <ellipse cx="98" cy="142" rx="50" ry="12.5" fill="url(#{{id}}-brocade)" opacity="0.82"/>
      <ellipse cx="98" cy="139" rx="38" ry="7.5" fill="#FFE4EC" opacity="0.48"/>
    </g>

    <!-- RIGHT FRENCH WROUGHT-IRON BISTRO CHAIR (mirrored) -->
    <g id="{{id}}-chair-right">
      <path d="M 434 144 C 444 84 460 42 436 16 C 412 -2 368 6 360 40 C 352 74 362 112 366 144"
            fill="none" stroke="${GARDEN_INK}" stroke-width="9.5"/>
      <path d="M 434 144 C 444 84 460 42 436 16 C 412 -2 368 6 360 40 C 352 74 362 112 366 144"
            fill="none" stroke="#FAF3E6" stroke-width="5.2"/>
      <path d="M 400 138 C 404 96 436 62 424 34 C 414 18 384 28 390 56 C 394 76 414 84 400 106 M 398 106 C 380 86 366 60 378 36"
            fill="none" stroke="${GARDEN_INK}" stroke-width="6.2"/>
      <path d="M 400 138 C 404 96 436 62 424 34 C 414 18 384 28 390 56 C 394 76 414 84 400 106 M 398 106 C 380 86 366 60 378 36"
            fill="none" stroke="#FAF3E6" stroke-width="3.0"/>
      <g fill="none">
        <path d="M 426 154 C 430 184 438 210 448 232 M 398 160 C 398 186 400 208 402 226 M 324 156 C 318 186 314 210 308 232 M 346 160 C 346 186 346 208 348 224"
              stroke="${GARDEN_INK}" stroke-width="8.2"/>
        <path d="M 426 154 C 430 184 438 210 448 232 M 398 160 C 398 186 400 208 402 226 M 324 156 C 318 186 314 210 308 232 M 346 160 C 346 186 346 208 348 224"
              stroke="#FAF3E6" stroke-width="4.2"/>
        <path d="M 434 192 Q 376 170 318 192" stroke="${GARDEN_INK}" stroke-width="6.0"/>
        <path d="M 434 192 Q 376 170 318 192" stroke="#FAF3E6" stroke-width="2.8"/>
      </g>
      <ellipse cx="374" cy="150" rx="58" ry="15" fill="url(#{{id}}-iron)" stroke="${GARDEN_INK}" stroke-width="2.1"/>
      <ellipse cx="374" cy="142" rx="52" ry="13.5" fill="url(#{{id}}-rose-seat)" stroke="${GARDEN_INK}" stroke-width="1.9"/>
      <ellipse cx="374" cy="142" rx="50" ry="12.5" fill="url(#{{id}}-brocade)" opacity="0.82"/>
      <ellipse cx="374" cy="139" rx="38" ry="7.5" fill="#FFE4EC" opacity="0.48"/>
    </g>

    <!-- CENTRAL ROUND WROUGHT-IRON BISTRO TABLE (top surface room y=552..576!) -->
    <g id="{{id}}-bistro-table">
      <g fill="none">
        <path d="M 229 74 L 229 198 C 229 224 194 238 176 226 C 166 218 172 202 186 206" stroke="${GARDEN_INK}" stroke-width="9.5"/>
        <path d="M 229 74 L 229 198 C 229 224 194 238 176 226 C 166 218 172 202 186 206" stroke="#FAF3E6" stroke-width="5.0"/>
        <path d="M 243 74 L 243 198 C 243 224 278 238 296 226 C 306 218 300 202 286 206" stroke="${GARDEN_INK}" stroke-width="9.5"/>
        <path d="M 243 74 L 243 198 C 243 224 278 238 296 226 C 306 218 300 202 286 206" stroke="#FAF3E6" stroke-width="5.0"/>
        <path d="M 236 74 L 236 224" stroke="${GARDEN_INK}" stroke-width="8.5"/>
        <path d="M 236 74 L 236 224" stroke="#FAF3E6" stroke-width="4.4"/>
        <!-- Decorative filigree scroll under-table brackets -->
        <path d="M 186 78 C 194 108 228 112 228 88 M 286 78 C 278 108 244 112 244 88" stroke="${GARDEN_INK}" stroke-width="6.5"/>
        <path d="M 186 78 C 194 108 228 112 228 88 M 286 78 C 278 108 244 112 244 88" stroke="#FAF3E6" stroke-width="3.2"/>
      </g>
      <ellipse cx="236" cy="148" rx="13" ry="6" fill="url(#{{id}}-iron)" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <ellipse cx="236" cy="64" rx="114" ry="24" fill="#C4B49A" stroke="${GARDEN_INK}" stroke-width="2.2"/>
      <ellipse cx="236" cy="57" rx="114" ry="22" fill="url(#{{id}}-iron)" stroke="${GARDEN_INK}" stroke-width="2.3"/>
      <ellipse cx="236" cy="57" rx="96" ry="16" fill="none" stroke="#B6A489" stroke-width="1.5" stroke-dasharray="7 4"/>
    </g>
  </g>`,
};

const rooftopGardenSeatingB: SvgAssetDef = {
  id: 'rooftop-garden-seating-b',
  name: 'Striped swing',
  ariaLabel:
    'Honey-oak hanging pergola bench swing suspended on braided ropes with blue-striped cushion and pillows, paired with a rustic picnic side table draped in blue gingham',
  viewBox: '0 0 706 462',
  thumbnailViewBox: '0 10 230 416',
  anchor: { x: 102, y: 0 },
  subAnchorKey: 'swing',
  group: 'room-pair',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 947)}
    ${linGrad('{{id}}-periwinkle', [[0, '#BDC7EA'], [0.55, '#8A97C8'], [1, '#616FA2']], 0, 0, 1, 1)}
    ${radGrad('{{id}}-brass', [[0, '#FFF8CC'], [0.42, '#F2C658'], [0.85, '#B87B1E'], [1, '#7D4F12']], 0.38, 0.32, 0.7)}
    ${paperToothPattern('{{id}}-linen', '#FFF8E8', '#5D6692', 953, 0.22, 0.18)}
    <clipPath id="{{id}}-cushion-clip">
      <path d="M 22 326 L 176 326 C 184 326 186 342 184 362 L 16 362 C 14 342 16 326 22 326 Z"/>
    </clipPath>
    <clipPath id="{{id}}-cloth-clip">
      <path d="M 432 300 L 542 300 L 566 400 L 464 400 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-swing-and-table" stroke-linecap="round" stroke-linejoin="round">
    <!-- Ground shadows under suspended swing & rustic picnic table legs -->
    ${contactShadowEllipse(100, 434, 92, 10, 0.22, '#4A3646')}
    ${contactShadowEllipse(454, 452, 232, 12, 0.3, '#4A3646')}

    <!-- Braided hemp ropes anchored directly into overhead pergola crossbeam (y=2 -> room y=276!) -->
    <g id="{{id}}-ropes">
      <line x1="16" y1="2" x2="12" y2="294" stroke="${GARDEN_INK}" stroke-width="9"/>
      <line x1="16" y1="2" x2="12" y2="294" stroke="#E8BE6E" stroke-width="5.2"/>
      <line x1="16" y1="6" x2="12" y2="290" stroke="#9A6824" stroke-width="1.8" stroke-dasharray="6 5"/>

      <line x1="25" y1="2" x2="26" y2="338" stroke="${GARDEN_INK}" stroke-width="9"/>
      <line x1="25" y1="2" x2="26" y2="338" stroke="#F0CA7E" stroke-width="5.2"/>
      <line x1="25" y1="6" x2="26" y2="334" stroke="#9A6824" stroke-width="1.8" stroke-dasharray="6 5"/>

      <line x1="172" y1="2" x2="174" y2="294" stroke="${GARDEN_INK}" stroke-width="9"/>
      <line x1="172" y1="2" x2="174" y2="294" stroke="#E8BE6E" stroke-width="5.2"/>
      <line x1="172" y1="6" x2="174" y2="290" stroke="#9A6824" stroke-width="1.8" stroke-dasharray="6 5"/>

      <line x1="181" y1="2" x2="188" y2="338" stroke="${GARDEN_INK}" stroke-width="9"/>
      <line x1="181" y1="2" x2="188" y2="338" stroke="#F0CA7E" stroke-width="5.2"/>
      <line x1="181" y1="6" x2="188" y2="334" stroke="#9A6824" stroke-width="1.8" stroke-dasharray="6 5"/>

      <circle cx="20" cy="6" r="6.5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.5"/>
      <circle cx="177" cy="6" r="6.5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.5"/>
    </g>

    <!-- Honey-oak slatted hanging porch bench swing (room x=214..408, clearly left of shared picnic table!) -->
    <g id="{{id}}-bench-swing">
      <path d="M 18 332 L 18 242 C 62 214 138 214 182 242 L 182 332 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <g stroke="${STORYBOOK_INK.wood}" stroke-width="1.7">
        ${[38, 60, 82, 104, 126, 148, 166]
          .map((x) => `<rect x="${x}" y="228" width="11" height="102" rx="2" fill="url(#{{id}}-wood-v)"/>`)
          .join('')}
      </g>
      <path d="M 13 242 C 58 212 142 212 187 242 L 184 254 C 140 226 60 226 16 254 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M 20 242 C 62 218 138 218 180 242" fill="none" stroke="#FCEAB8" stroke-width="1.5" opacity="0.68"/>

      <!-- Periwinkle linen side pillows & central botanical-embroidered cream cushion -->
      <g id="{{id}}-swing-pillows">
        <path d="M 24 264 C 42 256 62 258 76 266 C 80 288 78 312 72 328 L 24 328 C 20 308 20 282 24 264 Z"
              fill="url(#{{id}}-periwinkle)" stroke="${GARDEN_INK}" stroke-width="2.0"/>
        <path d="M 24 264 C 42 256 62 258 76 266 C 80 288 78 312 72 328 L 24 328 C 20 308 20 282 24 264 Z"
              fill="url(#{{id}}-linen)" opacity="0.72" stroke="none"/>

        <path d="M 124 266 C 138 258 158 256 176 264 C 180 282 180 308 176 328 L 128 328 C 122 312 120 288 124 266 Z"
              fill="url(#{{id}}-periwinkle)" stroke="${GARDEN_INK}" stroke-width="2.0"/>
        <path d="M 124 266 C 138 258 158 256 176 264 C 180 282 180 308 176 328 L 128 328 C 122 312 120 288 124 266 Z"
              fill="url(#{{id}}-linen)" opacity="0.72" stroke="none"/>

        <path d="M 70 272 C 88 265 112 265 130 272 C 134 294 134 314 128 329 C 110 333 90 333 72 329 C 66 314 66 294 70 272 Z"
              fill="#FAF1DC" stroke="${GARDEN_INK}" stroke-width="2.0"/>
        <path d="M 80 313 C 92 296 108 286 120 281" fill="none" stroke="#628C3C" stroke-width="1.9"/>
        <ellipse cx="92" cy="293" rx="7.5" ry="3.8" transform="rotate(-36 92 293)" fill="#86B24A"/>
        <ellipse cx="109" cy="300" rx="7.5" ry="3.8" transform="rotate(24 109 300)" fill="#86B24A"/>
        <circle cx="101" cy="292" r="4.2" fill="#E8B852"/>
      </g>

      <!-- Vertical striped blue-and-cream bench cushion -->
      <g clip-path="url(#{{id}}-cushion-clip)">
        <rect x="14" y="324" width="174" height="42" fill="#FAF2DC"/>
        ${[24, 48, 72, 96, 120, 144, 168]
          .map((x) => `<rect x="${x}" y="324" width="12" height="42" fill="#7D8EC0"/>`)
          .join('')}
        <rect x="14" y="324" width="174" height="42" fill="url(#{{id}}-linen)" opacity="0.6"/>
      </g>
      <path d="M 22 326 L 176 326 C 184 326 186 342 184 362 L 16 362 C 14 342 16 326 22 326 Z"
            fill="none" stroke="${GARDEN_INK}" stroke-width="2.0"/>

      <!-- Honey-oak swing side armrests & base seat frame -->
      <rect x="8" y="358" width="184" height="22" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M 6 292 L 24 292 L 24 380 L 9 380 Z" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M 176 292 L 194 292 L 191 380 L 176 380 Z" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="2" y="282" width="28" height="14" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <rect x="170" y="282" width="28" height="14" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    </g>

    <!-- RUSTIC HONEY-OAK COMPANION PICNIC TABLE (room x=412..930, tabletop y=548..582, grounds Tea set, Picnic basket & Lavender tub!) -->
    <g id="{{id}}-picnic-table">
      <!-- Angled A-frame rustic timber legs grounded cleanly at local y=456 -> room y=730 -->
      <polygon points="222,316 246,316 218,442 194,442" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <polygon points="264,320 288,320 266,456 240,456" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <polygon points="644,316 668,316 698,456 672,456" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <polygon points="622,316 644,316 662,438 640,438" fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.0"/>
      <!-- Cross stretcher rail -->
      <rect x="224" y="400" width="448" height="16" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>

      <!-- Wide flat honey-oak tabletop matching Bistro table height (local y=274..308 -> room y=548..582!) -->
      <polygon points="188,308 706,308 680,274 214,274" fill="#F0C982" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <polygon points="188,308 706,308 680,274 214,274" fill="url(#{{id}}-wg-h)" opacity="0.46" stroke="none"/>
      <rect x="188" y="308" width="518" height="18" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <line x1="196" y1="313" x2="698" y2="313" stroke="#FCEAB8" stroke-width="1.6" opacity="0.72"/>

      <!-- Draped blue-and-white gingham picnic cloth hanging cleanly to right of shared accessory bay -->
      <g clip-path="url(#{{id}}-cloth-clip)">
        <rect x="430" y="298" width="138" height="104" fill="#FAF4E4"/>
        <g fill="#8DA2D0" opacity="0.62">
          <rect x="446" y="298" width="16" height="104"/><rect x="478" y="298" width="16" height="104"/>
          <rect x="510" y="298" width="16" height="104"/><rect x="542" y="298" width="16" height="104"/>
          <rect x="430" y="312" width="138" height="15"/><rect x="430" y="342" width="138" height="15"/>
          <rect x="430" y="372" width="138" height="15"/>
        </g>
      </g>
      <path d="M 432 300 L 542 300 L 566 400 L 464 400 Z" fill="none" stroke="${GARDEN_INK}" stroke-width="2.0"/>

      <!-- Small porcelain dish of warm peaches tucked neatly between accessory bay & right flower pot -->
      <g transform="translate(464 264)">
        <ellipse cx="40" cy="24" rx="34" ry="8.5" fill="#FAF3E2" stroke="${GARDEN_INK}" stroke-width="1.8"/>
        <circle cx="24" cy="14" r="10.5" fill="#F29456" stroke="${GARDEN_INK}" stroke-width="1.5"/>
        <circle cx="54" cy="15" r="10.5" fill="#EB7E4C" stroke="${GARDEN_INK}" stroke-width="1.5"/>
        <circle cx="38" cy="8" r="11" fill="#FBB46C" stroke="${GARDEN_INK}" stroke-width="1.5"/>
        <circle cx="34" cy="4" r="3" fill="#FFF2C8" opacity="0.68"/>
      </g>
    </g>
  </g>`,
};

/* ============================================================================
 * 7. Pair 2: Tabletop Accessories (`accessory-a` Tea Set & `accessory-b` Picnic Basket)
 *    Exact observations.json subAnchors:
 *      teaset: [400.5, 486.5, 592.9, 555.7]
 *      basket: [703.4, 488.9, 829.3, 590.9]
 * ============================================================================ */

const rooftopGardenAccessoryA: SvgAssetDef = {
  id: 'rooftop-garden-accessory-a',
  name: 'Tea set',
  ariaLabel:
    'Cream porcelain floral English rose teapot with gilded trim flanked by two matching rose teacups on saucers',
  viewBox: '0 0 202 82',
  anchor: { x: 101, y: 76 },
  subAnchorKey: 'teaset',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-china', [[0, '#FFFFFF'], [0.54, '#FBF3E0'], [1, '#DAC8A8']], 0.38, 0.3, 0.7)}
    ${radGrad('{{id}}-brass', [[0, '#FFF8CC'], [0.42, '#F2C658'], [0.85, '#B87B1E'], [1, '#7D4F12']], 0.38, 0.32, 0.7)}
  </defs>
  <g id="{{id}}-tea-set" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(101, 75, 86, 6, 0.24, '#4E372A')}

    <!-- Central cream porcelain rose teapot -->
    <g id="{{id}}-teapot">
      <path d="M 70 46 C 54 44 46 32 42 24 C 48 22 54 26 60 31 C 64 36 70 38 76 38 Z"
            fill="url(#{{id}}-china)" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <path d="M 128 32 C 146 26 150 48 136 60 C 130 64 124 64 120 62"
            fill="none" stroke="${GARDEN_INK}" stroke-width="6.5"/>
      <path d="M 128 32 C 146 26 150 48 136 60 C 130 64 124 64 120 62"
            fill="none" stroke="#FAF2DE" stroke-width="3.2"/>
      <ellipse cx="101" cy="50" rx="34" ry="26" fill="url(#{{id}}-china)" stroke="${GARDEN_INK}" stroke-width="2.0"/>
      <path d="M 80 26 C 88 14 114 14 122 26 Z" fill="url(#{{id}}-china)" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <ellipse cx="101" cy="26" rx="22" ry="5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.4"/>
      <circle cx="101" cy="13" r="5.5" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.5"/>
      <g fill="#7CA846" stroke="${LEAF_INK}" stroke-width="0.8">
        <ellipse cx="86" cy="52" rx="8.5" ry="4" transform="rotate(-26 86 52)"/>
        <ellipse cx="116" cy="52" rx="8.5" ry="4" transform="rotate(26 116 52)"/>
        <ellipse cx="101" cy="62" rx="8" ry="3.8"/>
      </g>
      ${englishRose(101, 50, 10, 12)}
    </g>

    <!-- Left teacup & saucer -->
    <g id="{{id}}-cup-left" transform="translate(4 36)">
      <ellipse cx="30" cy="36" rx="26" ry="7" fill="url(#{{id}}-china)" stroke="${GARDEN_INK}" stroke-width="1.7"/>
      <ellipse cx="30" cy="35" rx="20" ry="4.5" fill="none" stroke="#D9A338" stroke-width="1.3"/>
      <path d="M 14 16 L 46 16 C 44 30 38 35 30 35 C 22 35 16 30 14 16 Z" fill="url(#{{id}}-china)" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <path d="M 45 20 C 53 20 53 30 43 30" fill="none" stroke="${GARDEN_INK}" stroke-width="3.6"/>
      <path d="M 45 20 C 53 20 53 30 43 30" fill="none" stroke="#FAF2DE" stroke-width="1.8"/>
      <line x1="15" y1="17" x2="45" y2="17" stroke="#D9A338" stroke-width="1.8"/>
      ${englishRose(30, 25, 5.2, -10)}
    </g>

    <!-- Right teacup & saucer -->
    <g id="{{id}}-cup-right" transform="translate(138 36)">
      <ellipse cx="30" cy="36" rx="26" ry="7" fill="url(#{{id}}-china)" stroke="${GARDEN_INK}" stroke-width="1.7"/>
      <ellipse cx="30" cy="35" rx="20" ry="4.5" fill="none" stroke="#D9A338" stroke-width="1.3"/>
      <path d="M 14 16 L 46 16 C 44 30 38 35 30 35 C 22 35 16 30 14 16 Z" fill="url(#{{id}}-china)" stroke="${GARDEN_INK}" stroke-width="1.8"/>
      <path d="M 45 20 C 53 20 53 30 43 30" fill="none" stroke="${GARDEN_INK}" stroke-width="3.6"/>
      <path d="M 45 20 C 53 20 53 30 43 30" fill="none" stroke="#FAF2DE" stroke-width="1.8"/>
      <line x1="15" y1="17" x2="45" y2="17" stroke="#D9A338" stroke-width="1.8"/>
      ${englishRose(30, 25, 5.2, 16)}
    </g>
  </g>`,
};

function wickerWeavePattern(p: string): string {
  const strips: string[] = [];
  for (let row = 0; row < 5; row += 1) {
    const y = 55 + row * 9.5;
    const offset = (row % 2) * 11;
    for (let x = 8 - offset; x < 126; x += 22) {
      strips.push(`<rect x="${x}" y="${y}" width="19" height="8" rx="3" fill="${(row + Math.floor(x / 22)) % 2 === 0 ? '#E8B862' : '#D29A46'}" stroke="#78491B" stroke-width="1.1"/>`);
      strips.push(`<line x1="${x + 3}" y1="${y + 2}" x2="${x + 16}" y2="${y + 2}" stroke="#FFF0B8" stroke-width="0.9" opacity="0.56"/>`);
    }
  }
  return `<g clip-path="url(#${p}-basket-clip)">${strips.join('')}</g>`;
}

const rooftopGardenAccessoryB: SvgAssetDef = {
  id: 'rooftop-garden-accessory-b',
  name: 'Picnic basket',
  ariaLabel:
    'Interlocking hand-woven honey-wicker picnic hamper basket with braided carry handle, leather latch strap, and gleaming brass buckle',
  viewBox: '0 0 138 112',
  anchor: { x: 69, y: 106 },
  subAnchorKey: 'basket',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-wicker', [[0, '#F5D084'], [0.52, '#D89E4C'], [1, '#9A6424']], 0, 0, 0.5, 1)}
    ${linGrad('{{id}}-leather', [[0, '#C88044'], [0.55, '#9C5C2A'], [1, '#6E3B18']], 0, 0, 0, 1)}
    <clipPath id="{{id}}-basket-clip">
      <path d="M 10 52 L 128 52 L 122 100 C 120 106 112 108 104 108 L 34 108 C 26 108 18 106 16 100 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-picnic-basket" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(69, 106, 56, 7, 0.28, '#4E3622')}

    <!-- Braided arched wicker carry handle (top reaches local y=8 -> room y=490 matching board!) -->
    <path d="M 38 48 C 38 4 100 4 100 48" fill="none" stroke="${GARDEN_INK}" stroke-width="13.5"/>
    <path d="M 38 48 C 38 4 100 4 100 48" fill="none" stroke="url(#{{id}}-wicker)" stroke-width="8.5"/>
    <path d="M 40 42 C 44 12 94 12 98 42" fill="none" stroke="#804E1C" stroke-width="1.8" stroke-dasharray="5 5"/>

    <!-- Interlocking woven wicker hamper body -->
    <path d="M 10 52 L 128 52 L 122 100 C 120 106 112 108 104 108 L 34 108 C 26 108 18 106 16 100 Z"
          fill="url(#{{id}}-wicker)" stroke="${GARDEN_INK}" stroke-width="2.2"/>
    ${wickerWeavePattern('{{id}}')}
    <path d="M 10 52 L 128 52 L 122 100 C 120 106 112 108 104 108 L 34 108 C 26 108 18 106 16 100 Z"
          fill="none" stroke="${GARDEN_INK}" stroke-width="2.2"/>

    <!-- Overhanging braided hamper lid -->
    <path d="M 7 46 C 7 35 20 32 69 32 C 118 32 131 35 131 46 L 131 56 L 7 56 Z"
          fill="url(#{{id}}-wicker)" stroke="${GARDEN_INK}" stroke-width="2.2"/>
    <line x1="12" y1="45" x2="126" y2="45" stroke="#FCE5A8" stroke-width="1.8" opacity="0.72"/>
    <line x1="12" y1="51" x2="126" y2="51" stroke="#855420" stroke-width="1.6" stroke-dasharray="6 4"/>

    <!-- Stitched saddle-leather clasp strap & gleaming brass buckle -->
    <rect x="60" y="32" width="18" height="50" rx="4" fill="url(#{{id}}-leather)" stroke="${GARDEN_INK}" stroke-width="1.9"/>
    <rect x="58" y="60" width="22" height="18" rx="4" fill="none" stroke="${GARDEN_INK}" stroke-width="4.5"/>
    <rect x="58" y="60" width="22" height="18" rx="4" fill="none" stroke="#F8D87A" stroke-width="2.1"/>
    <line x1="68" y1="69" x2="76" y2="69" stroke="#F8D87A" stroke-width="2.0"/>
  </g>`,
};

/* ============================================================================
 * 8. Pair 3: Terrace Flower Pots (`pot-a` Rose Pot & `pot-b` Lavender Tub)
 *    Exact observations.json subAnchors:
 *      rosepot:  [774.7, 510.8, 937.9, 729.2]
 *      lavender: [817.4, 416.1, 943.3, 599.4]
 * ============================================================================ */

const rooftopGardenPotA: SvgAssetDef = {
  id: 'rooftop-garden-pot-a',
  name: 'Rose pot',
  ariaLabel:
    'Warm hand-thrown terracotta flowerpot overflowing with serrated greenery and ruffled pink English garden roses',
  viewBox: '0 0 174 230',
  anchor: { x: 87, y: 218 },
  subAnchorKey: 'rosepot',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-clay', [[0, '#9A4D2A'], [0.3, '#E48956'], [0.68, '#C86A3B'], [1, '#843B1E']], 0, 0, 1, 0.1)}
    ${paperToothPattern('{{id}}-clay-tooth', '#FFE6C4', '#6E3218', 967, 0.24, 0.2)}
  </defs>
  <g id="{{id}}-rose-pot" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(87, 218, 56, 10, 0.28, '#4E3622')}

    <!-- Rich full dark-green rose shrub base + layered serrated foliage fanning around blooms -->
    <ellipse cx="87" cy="96" rx="64" ry="44" fill="#3F6722" stroke="${LEAF_INK}" stroke-width="1.6"/>
    ${roseLeaf(22, 98, -62, 1.34, '#4E7A28')}
    ${roseLeaf(152, 98, 62, 1.34, '#58852E')}
    ${roseLeaf(38, 56, -46, 1.28, '#689536')}
    ${roseLeaf(136, 56, 46, 1.28, '#689536')}
    ${roseLeaf(62, 38, -22, 1.22, '#7EA940')}
    ${roseLeaf(112, 38, 22, 1.22, '#7EA940')}
    ${roseLeaf(87, 26, 0, 1.3, '#88B446')}
    ${roseLeaf(52, 114, -28, 1.24, '#7EA940')}
    ${roseLeaf(122, 114, 28, 1.24, '#7EA940')}
    ${roseLeaf(32, 74, -52, 1.15, '#96BF4E')}
    ${roseLeaf(142, 74, 52, 1.15, '#96BF4E')}
    ${roseLeaf(87, 118, 4, 1.24, '#96BF4E')}

    <!-- Weathered terracotta flowerpot -->
    <path d="M 34 134 L 140 134 L 124 216 C 108 224 66 224 50 216 Z" fill="url(#{{id}}-clay)" stroke="${GARDEN_INK}" stroke-width="2.3"/>
    <path d="M 34 134 L 140 134 L 124 216 C 108 224 66 224 50 216 Z" fill="url(#{{id}}-clay-tooth)" opacity="0.82" stroke="none"/>
    <path d="M 26 120 L 148 120 L 144 140 C 118 148 56 148 30 140 Z" fill="url(#{{id}}-clay)" stroke="${GARDEN_INK}" stroke-width="2.3"/>
    <line x1="34" y1="126" x2="140" y2="126" stroke="#FFD6AE" stroke-width="1.8" opacity="0.58"/>

    <!-- Lush cluster of 7 ruffled pink English roses & buds -->
    ${englishRose(46, 86, 18, -14)}
    ${englishRose(128, 84, 18, 18)}
    ${englishRose(74, 48, 17, 8)}
    ${englishRose(108, 54, 16, -20)}
    ${englishRose(88, 92, 22, 10)}
    ${englishRose(58, 114, 14, -8)}
    ${englishRose(118, 112, 14, 14)}
  </g>`,
};

const rooftopGardenPotB: SvgAssetDef = {
  id: 'rooftop-garden-pot-b',
  name: 'Lavender tub',
  ariaLabel:
    'Hand-painted blue-and-white Delft floral porcelain planter bursting with fragrant purple lavender flower spikes',
  viewBox: '0 0 138 194',
  anchor: { x: 69, y: 184 },
  subAnchorKey: 'lavender',
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-ceramic', [[0, '#C4B9A6'], [0.32, '#FCF8EE'], [0.72, '#EAE1CE'], [1, '#B2A690']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-lav', [[0, '#E2C4FC'], [0.52, '#A278D4'], [1, '#6D48A2']], 0, 0, 1, 1)}
    ${paperToothPattern('{{id}}-pot-tooth', '#FFFDF4', '#5A4E3C', 971, 0.2, 0.16)}
    <clipPath id="{{id}}-tub-clip">
      <path d="M 28 112 C 12 138 16 170 36 184 C 52 190 86 190 102 184 C 122 170 126 138 110 112 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-lavender-tub" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(69, 184, 44, 7.5, 0.26, '#4E3622')}

    <!-- Abundant radiating spikes of fragrant purple English lavender -->
    <g id="{{id}}-lavender-spikes">
      ${[
        [20, 48, -32], [32, 30, -22], [46, 18, -12], [60, 12, -4], [74, 12, 4],
        [88, 18, 12], [102, 30, 22], [116, 48, 32],
        [40, 40, -16], [54, 28, -8], [69, 24, 0], [84, 28, 8], [98, 40, 16],
      ]
        .map(
          ([x, y, rot]) => `
        <g transform="translate(${x} ${y}) rotate(${rot})">
          <line x1="0" y1="6" x2="0" y2="86" stroke="#5F8450" stroke-width="2.1"/>
          <ellipse cx="0" cy="4" rx="4.2" ry="5.5" fill="url(#{{id}}-lav)" stroke="#503578" stroke-width="0.95"/>
          <ellipse cx="-3.6" cy="13" rx="4" ry="5.2" fill="url(#{{id}}-lav)" stroke="#503578" stroke-width="0.95"/>
          <ellipse cx="3.6" cy="15" rx="4" ry="5.2" fill="#C49CF0" stroke="#503578" stroke-width="0.95"/>
          <ellipse cx="-3.4" cy="24" rx="4" ry="5" fill="#C49CF0" stroke="#503578" stroke-width="0.95"/>
          <ellipse cx="3.4" cy="26" rx="4" ry="5" fill="url(#{{id}}-lav)" stroke="#503578" stroke-width="0.95"/>
          <ellipse cx="-2.8" cy="35" rx="3.8" ry="4.8" fill="url(#{{id}}-lav)" stroke="#503578" stroke-width="0.95"/>
          <ellipse cx="2.8" cy="37" rx="3.8" ry="4.8" fill="#B68CE6" stroke="#503578" stroke-width="0.95"/>
        </g>`,
        )
        .join('')}
      <!-- Narrow silvery-sage basal lavender foliage tufts -->
      <g fill="#7EA662" stroke="${LEAF_INK}" stroke-width="1.2">
        <path d="M 48 112 Q 30 92 22 76 Q 40 94 56 112 Z"/>
        <path d="M 90 112 Q 108 92 116 76 Q 98 94 82 112 Z"/>
        <ellipse cx="69" cy="108" rx="28" ry="8"/>
      </g>
    </g>

    <!-- Rounded cobalt-blue & white floral Delft ceramic tub -->
    <path d="M 28 112 C 12 138 16 170 36 184 C 52 190 86 190 102 184 C 122 170 126 138 110 112 Z"
          fill="url(#{{id}}-ceramic)" stroke="${STONE_INK}" stroke-width="2.2"/>
    <g clip-path="url(#{{id}}-tub-clip)">
      <g fill="#5274B2" opacity="0.84">
        <path d="M 28 176 C 46 156 58 134 69 122 C 80 134 92 156 110 176" fill="none" stroke="#4A6AA4" stroke-width="2.0"/>
        <g transform="translate(69 148) scale(0.76)">
          <ellipse cx="0" cy="-10" rx="6" ry="9"/><ellipse cx="10" cy="-2" rx="9" ry="6"/><ellipse cx="-10" cy="-2" rx="9" ry="6"/>
          <ellipse cx="6" cy="9" rx="6" ry="8.5" transform="rotate(-20 6 9)"/><ellipse cx="-6" cy="9" rx="6" ry="8.5" transform="rotate(20 -6 9)"/>
          <circle cx="0" cy="0" r="3.6" fill="#F2ECE0"/>
        </g>
        <ellipse cx="38" cy="144" rx="8.5" ry="4" transform="rotate(-32 38 144)"/>
        <ellipse cx="100" cy="144" rx="8.5" ry="4" transform="rotate(32 100 144)"/>
      </g>
      <path d="M 28 112 C 12 138 16 170 36 184 C 52 190 86 190 102 184 C 122 170 126 138 110 112 Z"
            fill="url(#{{id}}-pot-tooth)" opacity="0.7" stroke="none"/>
    </g>
    <path d="M 28 112 C 12 138 16 170 36 184 C 52 190 86 190 102 184 C 122 170 126 138 110 112 Z"
          fill="none" stroke="${STONE_INK}" stroke-width="2.2"/>
    <ellipse cx="69" cy="112" rx="44" ry="8" fill="url(#{{id}}-ceramic)" stroke="${STONE_INK}" stroke-width="2.0"/>
  </g>`,
};

/* ============================================================================
 * 9. Room Art Definition & Exact Calibrated Slots (`contracts/rooms.json`)
 * ============================================================================ */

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
      x: 44,
      y: 48,
      width: 912,
      height: 606,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 500, y: 174 },
    },
    {
      slotId: 'floor',
      label: 'Terrace flagstones',
      slotType: 'floor',
      x: 44,
      y: 632,
      width: 912,
      height: 130,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 498, y: 722 },
    },
    {
      slotId: 'seating',
      label: 'Terrace seating',
      slotType: 'feature',
      x: 224,
      y: 274,
      width: 706,
      height: 462,
      zIndex: 48,
      editable: true,
      subAnchors: {
        bistro: { x: 243, y: 500, width: 504, height: 244 },
        swing: { x: 224, y: 274, width: 706, height: 462 },
      },
      hotspot: { x: 440, y: 610 },
    },
    {
      slotId: 'pergola-vines',
      label: 'Pergola flowers',
      slotType: 'curtain',
      x: 44,
      y: 120,
      width: 912,
      height: 460,
      zIndex: 52,
      editable: true,
      acceptsSharedTypes: ['curtain', 'plant'],
      hotspot: { x: 496, y: 242 },
    },
    {
      slotId: 'corner-pot',
      label: 'Left corner planter',
      slotType: 'plant',
      x: 54,
      y: 496,
      width: 184,
      height: 248,
      zIndex: 56,
      editable: true,
      acceptsSharedTypes: ['plant'],
      hotspot: { x: 146, y: 616 },
    },
    {
      slotId: 'pot',
      label: 'Terrace flower pot',
      slotType: 'plant',
      x: 770,
      y: 506,
      width: 174,
      height: 230,
      zIndex: 60,
      editable: true,
      acceptsSharedTypes: ['plant'],
      subAnchors: {
        rosepot: { x: 770, y: 506, width: 174, height: 230 },
        lavender: { x: 812, y: 398, width: 138, height: 194 },
      },
      hotspot: { x: 862, y: 584 },
    },
    {
      slotId: 'accessory',
      label: 'Tabletop picnic',
      slotType: 'tabletop',
      x: 406,
      y: 486,
      width: 196,
      height: 82,
      zIndex: 66,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'accessory'],
      subAnchors: {
        teaset: { x: 406, y: 486, width: 196, height: 82 },
        basket: { x: 435, y: 456, width: 138, height: 112 },
      },
      hotspot: { x: 504, y: 520 },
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
