import type { RoomArtDefinition, SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  contactShadowEllipse,
  handDrawnStarPath,
  linGrad,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  seededRng,
  sparkleGlintPath,
  storybookRoomFrameMarkup,
  woodGradients,
} from '../storybook';

/* ============================================================================
 * Helpers for Potion Kitchen: true-glass apothecary bottles, ivy garlands,
 * hammered copper dimples, masonry courses, and glowing crystal clusters
 * ========================================================================== */

interface BottleSpec {
  x: number;
  baseY: number;
  w: number;
  h: number;
  shape: 'round' | 'tall' | 'square' | 'pear' | 'rainbow';
  liqTop: string;
  liqMid: string;
  liqBot: string;
  fillFrac?: number;
  glowColor?: string;
}

/**
 * Renders a luminous translucent glass apothecary bottle with cork stopper,
 * liquid meniscus, bubbles, and dual-contrast rim highlights that stay crisp
 * over BOTH dark Moonwater indigo AND warm Sunbeam honey-gold walls.
 */
function glassApothecaryBottle(b: BottleSpec, idx: number): string {
  const cx = round2(b.x + b.w / 2);
  const fillFrac = b.fillFrac ?? 0.62;
  const neckW = round2(Math.max(11, b.w * 0.3));
  const neckX = round2(cx - neckW / 2);
  const neckTop = round2(b.baseY - b.h * 0.87);
  const bodyTop = round2(b.baseY - b.h * 0.68);
  const bodyH = round2(b.h * 0.68);
  const liqH = round2(bodyH * fillFrac);
  const liqY = round2(b.baseY - liqH);
  const rimW = round2(neckW + 6);
  const rimX = round2(cx - rimW / 2);
  const corkW = round2(neckW - 1.5);
  const corkX = round2(cx - corkW / 2);
  const corkTop = round2(b.baseY - b.h);
  const corkH = round2(b.h * 0.16);
  const idTag = `{{id}}-b${idx}`;

  let bodyPath: string;
  if (b.shape === 'round') {
    const rx = round2(b.w / 2);
    const ry = round2(bodyH * 0.52);
    const cy = round2(b.baseY - ry);
    bodyPath = `M${round2(cx - neckW * 0.48)} ${round2(bodyTop - 2)} C${round2(cx - rx * 1.08)} ${round2(cy - ry * 0.48)} ${round2(cx - rx * 1.06)} ${round2(cy + ry * 0.92)} ${round2(cx - rx * 0.5)} ${b.baseY} L${round2(cx + rx * 0.5)} ${b.baseY} C${round2(cx + rx * 1.06)} ${round2(cy + ry * 0.92)} ${round2(cx + rx * 1.08)} ${round2(cy - ry * 0.48)} ${round2(cx + neckW * 0.48)} ${round2(bodyTop - 2)} Z`;
  } else if (b.shape === 'pear') {
    bodyPath = `M${round2(cx - neckW * 0.46)} ${round2(bodyTop - 6)} C${round2(cx - b.w * 0.2)} ${round2(bodyTop + bodyH * 0.25)} ${round2(b.x - 1)} ${round2(b.baseY - bodyH * 0.46)} ${round2(b.x + 2)} ${round2(b.baseY - bodyH * 0.2)} C${round2(b.x + 5)} ${b.baseY} ${round2(b.x + b.w - 5)} ${b.baseY} ${round2(b.x + b.w - 2)} ${round2(b.baseY - bodyH * 0.2)} C${round2(b.x + b.w + 1)} ${round2(b.baseY - bodyH * 0.46)} ${round2(cx + b.w * 0.2)} ${round2(bodyTop + bodyH * 0.25)} ${round2(cx + neckW * 0.46)} ${round2(bodyTop - 6)} Z`;
  } else if (b.shape === 'tall' || b.shape === 'rainbow') {
    bodyPath = `M${round2(cx - neckW * 0.48)} ${round2(bodyTop - 2)} C${round2(b.x + 4)} ${round2(bodyTop + 4)} ${b.x} ${round2(bodyTop + 14)} ${b.x} ${round2(bodyTop + 22)} L${b.x} ${round2(b.baseY - 7)} Q${b.x} ${b.baseY} ${round2(b.x + 7)} ${b.baseY} L${round2(b.x + b.w - 7)} ${b.baseY} Q${round2(b.x + b.w)} ${b.baseY} ${round2(b.x + b.w)} ${round2(b.baseY - 7)} L${round2(b.x + b.w)} ${round2(bodyTop + 22)} C${round2(b.x + b.w)} ${round2(bodyTop + 14)} ${round2(b.x + b.w - 4)} ${round2(bodyTop + 4)} ${round2(cx + neckW * 0.48)} ${round2(bodyTop - 2)} Z`;
  } else {
    bodyPath = `M${round2(b.x + 5)} ${bodyTop} L${round2(b.x + b.w - 5)} ${bodyTop} Q${round2(b.x + b.w)} ${bodyTop} ${round2(b.x + b.w)} ${round2(bodyTop + 6)} L${round2(b.x + b.w)} ${round2(b.baseY - 6)} Q${round2(b.x + b.w)} ${b.baseY} ${round2(b.x + b.w - 6)} ${b.baseY} L${round2(b.x + 6)} ${b.baseY} Q${b.x} ${b.baseY} ${b.x} ${round2(b.baseY - 6)} L${b.x} ${round2(bodyTop + 6)} Q${b.x} ${bodyTop} ${round2(b.x + 5)} ${bodyTop} Z`;
  }

  const glowCol = b.glowColor ?? b.liqMid;
  const specX = round2(b.x + b.w * 0.24);
  const specY1 = round2(bodyTop + bodyH * 0.16);
  const specY2 = round2(b.baseY - bodyH * 0.22);

  return `
    <g>
      <!-- Soft shelf contact shadow & warm colored caustic light pool on stone shelf -->
      <ellipse cx="${cx}" cy="${round2(b.baseY + 2)}" rx="${round2(b.w * 0.48)}" ry="3.5" fill="#22101E" opacity="0.34"/>
      <ellipse cx="${cx}" cy="${round2(b.baseY + 2.5)}" rx="${round2(b.w * 0.56)}" ry="4.6" fill="${glowCol}" opacity="0.24"/>
      <ellipse cx="${cx}" cy="${round2(b.baseY - bodyH * 0.36)}" rx="${round2(b.w * 0.78)}" ry="${round2(bodyH * 0.6)}" fill="${glowCol}" opacity="0.22"/>
      <!-- Cork stopper with beveled top & cork grain -->
      <polygon points="${round2(corkX - 1.2)},${corkTop} ${round2(corkX + corkW + 1.2)},${corkTop} ${round2(corkX + corkW - 1)},${round2(corkTop + corkH + 2.2)} ${round2(corkX + 1)},${round2(corkTop + corkH + 2.2)}"
               fill="#CE9154" stroke="#543018" stroke-width="1.45"/>
      <ellipse cx="${cx}" cy="${corkTop}" rx="${round2(corkW * 0.54)}" ry="1.8" fill="#E6B278" stroke="#543018" stroke-width="1.05"/>
      <line x1="${round2(corkX + 2)}" y1="${round2(corkTop + corkH * 0.52)}" x2="${round2(corkX + corkW - 2)}" y2="${round2(corkTop + corkH * 0.52)}" stroke="#8F5A26" stroke-width="0.95" opacity="0.72"/>
      <!-- Translucent glass neck & flared glass rim (legible on both dark & warm walls) -->
      <rect x="${neckX}" y="${neckTop}" width="${neckW}" height="${round2(bodyTop - neckTop + 4)}" fill="#FFFDF6" fill-opacity="0.3" stroke="#4D2F24" stroke-width="1.45"/>
      <rect x="${rimX}" y="${round2(neckTop - 2.5)}" width="${rimW}" height="6" rx="2.8" fill="#FFFDF4" fill-opacity="0.66" stroke="#4D2F24" stroke-width="1.45"/>
      <line x1="${round2(rimX + 2.5)}" y1="${round2(neckTop - 0.5)}" x2="${round2(rimX + rimW - 2.5)}" y2="${round2(neckTop - 0.5)}" stroke="#FFFFFF" stroke-width="1.35" opacity="0.9"/>
      <!-- Translucent glass body shell -->
      <path d="${bodyPath}" fill="#FFFDF6" fill-opacity="0.24" stroke="#4A2E24" stroke-width="1.65"/>
      <!-- Glowing potion liquid clipped cleanly inside glass wall -->
      <g clip-path="url(#${idTag}-clip)">
        <rect x="${round2(b.x - 2)}" y="${liqY}" width="${round2(b.w + 4)}" height="${round2(liqH + 4)}" fill="url(#${idTag}-liq)"/>
        <!-- Luminous liquid meniscus surface -->
        <ellipse cx="${cx}" cy="${liqY}" rx="${round2(b.w * 0.48)}" ry="${round2(Math.max(2.6, b.w * 0.085))}" fill="${b.liqTop}" opacity="0.94"/>
        <ellipse cx="${cx}" cy="${liqY}" rx="${round2(b.w * 0.42)}" ry="${round2(Math.max(1.8, b.w * 0.055))}" fill="#FFFFFF" opacity="0.58"/>
        <!-- Glowing magic micro-bubbles inside elixir -->
        <circle cx="${round2(cx - b.w * 0.16)}" cy="${round2(b.baseY - liqH * 0.46)}" r="2.1" fill="#FFFFFF" opacity="0.82"/>
        <circle cx="${round2(cx + b.w * 0.14)}" cy="${round2(b.baseY - liqH * 0.65)}" r="1.5" fill="#FFFFFF" opacity="0.76"/>
        <circle cx="${round2(cx + b.w * 0.04)}" cy="${round2(b.baseY - liqH * 0.28)}" r="1.5" fill="#FFFCE6" opacity="0.82"/>
        <!-- Bright glowing bottom thickness reflection inside thick glass base -->
        <ellipse cx="${cx}" cy="${round2(b.baseY - 3.2)}" rx="${round2(b.w * 0.4)}" ry="3.6" fill="#FFFFEC" opacity="0.64"/>
      </g>
      <!-- Dual-contrast crisp inner white rim & outer contour so bottle silhouette pops over any wall -->
      <path d="${bodyPath}" fill="none" stroke="#FFFDF6" stroke-width="1.2" opacity="0.58"/>
      <path d="${bodyPath}" fill="none" stroke="#4A2E24" stroke-width="1.65"/>
      <!-- Glossy curved specular window glint on left glass cheek -->
      <path d="M${specX} ${specY1} Q${round2(specX - 2.6)} ${round2((specY1 + specY2) / 2)} ${round2(specX + 1)} ${specY2}"
            fill="none" stroke="#FFFFFF" stroke-width="${round2(Math.max(2.2, b.w * 0.07))}" opacity="0.82" stroke-linecap="round"/>
      <line x1="${round2(neckX + 2.4)}" y1="${round2(neckTop + 4)}" x2="${round2(neckX + 2.4)}" y2="${round2(bodyTop - 1)}" stroke="#FFFFFF" stroke-width="1.4" opacity="0.76"/>
    </g>`;
}

function bottleDefs(specs: readonly BottleSpec[]): string {
  return specs
    .map((b, idx) => {
      const cx = round2(b.x + b.w / 2);
      const neckW = round2(Math.max(11, b.w * 0.3));
      const bodyTop = round2(b.baseY - b.h * 0.68);
      const bodyH = round2(b.h * 0.68);
      const idTag = `{{id}}-b${idx}`;
      let clipPathD: string;
      if (b.shape === 'round') {
        const rx = round2(b.w / 2 - 2.2);
        const ry = round2(bodyH * 0.5 - 2);
        const cy = round2(b.baseY - ry - 1.5);
        clipPathD = `M${round2(cx - neckW * 0.4)} ${bodyTop} C${round2(cx - rx * 1.06)} ${round2(cy - ry * 0.45)} ${round2(cx - rx * 1.04)} ${round2(cy + ry * 0.9)} ${round2(cx - rx * 0.48)} ${round2(b.baseY - 2.2)} L${round2(cx + rx * 0.48)} ${round2(b.baseY - 2.2)} C${round2(cx + rx * 1.04)} ${round2(cy + ry * 0.9)} ${round2(cx + rx * 1.06)} ${round2(cy - ry * 0.45)} ${round2(cx + neckW * 0.4)} ${bodyTop} Z`;
      } else if (b.shape === 'pear') {
        clipPathD = `M${round2(cx - neckW * 0.4)} ${bodyTop} C${round2(cx - b.w * 0.18)} ${round2(bodyTop + bodyH * 0.25)} ${round2(b.x + 1.5)} ${round2(b.baseY - bodyH * 0.45)} ${round2(b.x + 4)} ${round2(b.baseY - bodyH * 0.2)} C${round2(b.x + 6.5)} ${round2(b.baseY - 2.2)} ${round2(b.x + b.w - 6.5)} ${round2(b.baseY - 2.2)} ${round2(b.x + b.w - 4)} ${round2(b.baseY - bodyH * 0.2)} C${round2(b.x + b.w - 1.5)} ${round2(b.baseY - bodyH * 0.45)} ${round2(cx + b.w * 0.18)} ${round2(bodyTop + bodyH * 0.25)} ${round2(cx + neckW * 0.4)} ${bodyTop} Z`;
      } else {
        clipPathD = `M${round2(b.x + 2.4)} ${round2(bodyTop + 2)} L${round2(b.x + b.w - 2.4)} ${round2(bodyTop + 2)} L${round2(b.x + b.w - 2.4)} ${round2(b.baseY - 2.4)} L${round2(b.x + 2.4)} ${round2(b.baseY - 2.4)} Z`;
      }
      const grad =
        b.shape === 'rainbow'
          ? linGrad(`${idTag}-liq`, [[0, '#72B2F8'], [0.42, '#5BD0C0'], [0.78, '#A6E878'], [1, '#F6EE88']], 0, 0, 0, 1)
          : linGrad(`${idTag}-liq`, [[0, b.liqTop], [0.45, b.liqMid], [1, b.liqBot]], 0, 0, 0, 1);
      return `${grad}<clipPath id="${idTag}-clip"><path d="${clipPathD}"/></clipPath>`;
    })
    .join('\n    ');
}

/**
 * Draws a rich 3-lobed English garden ivy leaf with sunlit specular half-wash & veins.
 */
function storybookIvyLeaf(len: number, fill: string, hi: string, ink = '#2C4214'): string {
  const w = round2(len * 0.48);
  return (
    `<path d="M0 0 C${round2(len * 0.14)} ${round2(-w * 0.78)} ${round2(len * 0.34)} ${round2(-w * 1.06)} ${round2(len * 0.46)} ${round2(-w * 0.66)} ` +
    `C${round2(len * 0.62)} ${round2(-w * 0.78)} ${round2(len * 0.84)} ${round2(-w * 0.42)} ${len} 0 ` +
    `C${round2(len * 0.84)} ${round2(w * 0.42)} ${round2(len * 0.62)} ${round2(w * 0.78)} ${round2(len * 0.46)} ${round2(w * 0.66)} ` +
    `C${round2(len * 0.34)} ${round2(w * 1.06)} ${round2(len * 0.14)} ${round2(w * 0.78)} 0 0 Z" fill="${fill}" stroke="${ink}" stroke-width="1.35"/>` +
    `<path d="M${round2(len * 0.06)} 0 C${round2(len * 0.32)} ${round2(-w * 0.72)} ${round2(len * 0.72)} ${round2(-w * 0.36)} ${round2(len * 0.94)} 0 Z" fill="${hi}" opacity="0.34"/>` +
    `<path d="M${round2(len * 0.06)} 0 Q${round2(len * 0.48)} -1 ${round2(len * 0.9)} 0 ` +
    `M${round2(len * 0.28)} 0 L${round2(len * 0.44)} ${round2(-w * 0.56)} M${round2(len * 0.28)} 0 L${round2(len * 0.44)} ${round2(w * 0.56)} ` +
    `M${round2(len * 0.56)} 0 L${round2(len * 0.7)} ${round2(-w * 0.34)} M${round2(len * 0.56)} 0 L${round2(len * 0.7)} ${round2(w * 0.34)}" ` +
    `fill="none" stroke="${ink}" stroke-width="0.9" opacity="0.64"/>`
  );
}

/**
 * Generates lush, full storybook cascading ivy clusters tightly framing both upper arch corners.
 */
function potionIvyGarlands(): string {
  // [x, y, rotDeg, len, fill, hi]
  const backShadowLeaves: ReadonlyArray<readonly [number, number, number, number, string, string]> = [
    // Upper-left deep woodland shadow canopy hugging oak frame & stone arch
    [48, 272, 126, 36, '#2F4A15', '#5C8028'], [62, 224, 148, 42, '#2B4513', '#567A24'],
    [94, 198, 114, 42, '#345218', '#62882C'], [128, 166, 134, 44, '#2E4915', '#5A7E28'],
    [168, 132, 118, 44, '#324E17', '#60842A'], [212, 102, 102, 42, '#2F4A15', '#5C8028'],
    [262, 84, 94, 40, '#335017', '#60862B'], [314, 78, 84, 38, '#2E4815', '#587C26'],
    [364, 72, 68, 34, '#345218', '#62882C'], [138, 224, 96, 36, '#2B4513', '#567A24'],
    [188, 182, 112, 38, '#2F4A15', '#5C8028'], [246, 140, 104, 38, '#324E17', '#60842A'],
    [298, 124, 92, 36, '#2E4815', '#587C26'],
    // Upper-right deep woodland shadow canopy
    [762, 72, 44, 34, '#324E17', '#60842A'], [806, 92, 54, 40, '#2B4513', '#567A24'],
    [848, 116, 66, 42, '#345218', '#62882C'], [884, 150, 74, 44, '#2E4815', '#587C26'],
    [914, 192, 92, 42, '#324E17', '#60842A'], [928, 238, 106, 36, '#2B4513', '#567A24'],
    [822, 150, 98, 36, '#2F4A15', '#5C8028'], [860, 184, 112, 38, '#324E17', '#60842A'],
    [888, 228, 126, 36, '#2E4815', '#587C26'], [936, 156, 64, 40, '#335017', '#60862B'],
  ];

  const midLeaves: ReadonlyArray<readonly [number, number, number, number, string, string]> = [
    // Left varied mid-tone ivy leaves
    [58, 294, 144, 32, '#5B8426', '#AED04C'], [80, 248, 156, 38, '#68922E', '#BADA56'],
    [114, 212, 128, 42, '#709B32', '#C2E05C'], [150, 178, 146, 42, '#628C2A', '#B4D452'],
    [186, 146, 118, 44, '#74A034', '#C6E460'], [228, 116, 104, 40, '#66902D', '#B8D854'],
    [276, 94, 96, 40, '#729D33', '#C4E25E'], [328, 86, 78, 36, '#68922E', '#BADA56'],
    [376, 82, 54, 30, '#74A034', '#C6E460'], [162, 230, 104, 34, '#648E2C', '#B6D653'],
    [222, 172, 96, 36, '#709B32', '#C2E05C'], [284, 144, 88, 34, '#68922E', '#BADA56'],
    [88, 166, 148, 38, '#567E24', '#A6C648'], [142, 120, 124, 40, '#5E8728', '#B0D04E'],
    [200, 80, 112, 38, '#66902D', '#B8D854'],
    // Right varied mid-tone ivy leaves
    [778, 84, 48, 34, '#68922E', '#BADA56'], [818, 106, 62, 38, '#729D33', '#C4E25E'],
    [858, 132, 72, 42, '#66902D', '#B8D854'], [892, 168, 86, 42, '#74A034', '#C6E460'],
    [914, 208, 104, 38, '#68922E', '#BADA56'], [848, 166, 112, 36, '#709B32', '#C2E05C'],
    [876, 212, 124, 36, '#628C2A', '#B4D452'], [906, 256, 118, 32, '#6C9630', '#BEDC58'],
    [932, 134, 46, 36, '#5E8728', '#B0D04E'], [874, 96, 42, 36, '#68922E', '#BADA56'],
  ];

  const backlitLeaves: ReadonlyArray<readonly [number, number, number, number, string, string]> = [
    // Left bright sunlit foreground ivy leaves catching warm room light (natural size taper!)
    [70, 268, 138, 34, '#9AC042', '#EAFA88'], [104, 232, 122, 38, '#B2D250', '#F4FF9C'],
    [138, 198, 144, 38, '#A4C846', '#EEFA8E'], [168, 162, 108, 40, '#B8D654', '#F6FFA0'],
    [206, 130, 124, 38, '#A6CA48', '#F0FC90'], [254, 108, 106, 38, '#B6D452', '#F4FF9C'],
    [296, 98, 86, 36, '#A2C645', '#ECFA8A'], [346, 92, 68, 32, '#B2D250', '#F4FF9C'],
    [130, 254, 96, 30, '#B6D452', '#F4FF9C'], [216, 190, 88, 32, '#A4C846', '#EEFA8E'],
    [280, 158, 82, 30, '#B8D654', '#F6FFA0'], [178, 108, 134, 36, '#98BE40', '#E8F884'],
    [108, 146, 152, 36, '#A4C846', '#EEFA8E'],
    // Right bright sunlit foreground ivy leaves
    [794, 104, 58, 34, '#A6CA48', '#F0FC90'], [834, 124, 72, 38, '#B6D452', '#F4FF9C'],
    [872, 154, 58, 38, '#A2C645', '#ECFA8A'], [898, 190, 82, 38, '#B8D654', '#F6FFA0'],
    [858, 192, 128, 34, '#B2D250', '#F4FF9C'], [888, 232, 108, 34, '#A4C846', '#EEFA8E'],
    [840, 224, 146, 30, '#B8D654', '#F6FFA0'], [920, 228, 94, 30, '#9CC242', '#EAFA88'],
    [894, 120, 42, 34, '#AECE4C', '#F2FF96'],
  ];

  const renderTier = (list: ReadonlyArray<readonly [number, number, number, number, string, string]>) =>
    list
      .map(
        ([lx, ly, rot, len, fill, hi]) =>
          `<g transform="translate(${lx} ${ly}) rotate(${rot})">${storybookIvyLeaf(len, fill, hi)}</g>`,
      )
      .join('\n      ');

  return `
    <g id="{{id}}-climbing-ivy">
      <!-- Deep cascading shadow cast by ivy onto stone arch -->
      <path d="M52 296 C96 226 164 156 248 106 C306 72 368 68 416 86 L416 54 L52 54 Z" fill="#1D2B10" opacity="0.22"/>
      <path d="M746 76 C806 94 872 148 924 242 L950 242 L950 54 L746 54 Z" fill="#1D2B10" opacity="0.22"/>
      <!-- Woody dark-olive trailing ivy vines -->
      <path d="M56 300 C88 232 146 166 218 118 C278 78 346 68 408 84" fill="none" stroke="#314616" stroke-width="3.6" opacity="0.88"/>
      <path d="M108 238 C144 210 186 190 226 164 M236 112 C272 128 302 152 324 186" fill="none" stroke="#3E561C" stroke-width="2.4" opacity="0.82"/>
      <path d="M760 76 C822 98 878 148 918 228 C928 248 936 270 940 288" fill="none" stroke="#314616" stroke-width="3.4" opacity="0.88"/>
      <path d="M842 132 C864 174 870 212 850 256" fill="none" stroke="#3E561C" stroke-width="2.3" opacity="0.82"/>
      ${renderTier(backShadowLeaves)}
      ${renderTier(midLeaves)}
      ${renderTier(backlitLeaves)}
    </g>`;
}

/**
 * Generates shared apothecary masonry wall + chunky 3D curved stone archway voussoirs
 * with visible inner stone soffit + recessed glowing alcove + carved left crystal wainscot
 * + matching carved stone right grimoire plinth.
 */
function buildApothecaryWallBody(p: string, theme: 'moonwater' | 'sunbeam'): string {
  const isMoon = theme === 'moonwater';
  const r = seededRng(isMoon ? 8101 : 8201);

  const wallPal = isMoon
    ? {
        bg0: '#67457B', bg1: '#89629E', bg2: '#5B3B6E',
        stone0: '#9F79B2', stone1: '#86609B', stone2: '#714E86', stoneHi: '#D4B4E4', mortar: '#3D254D',
        soffit0: '#7B5A92', soffit1: '#563D6E', soffitGlow: '#9EF2D6',
        alcove0: '#5F5596', alcove1: '#3D316A', alcove2: '#231944', alcoveBot: '#6B4E80',
        plinthMain: '#8E67A1', plinthDark: '#65457A', plinthRecess: '#76518B', plinthHi: '#C6A3D6',
        wainscot: '#75518B', wainscotDark: '#57396B',
        toothL: '#F0DEFF', toothD: '#221236',
      }
    : {
        bg0: '#627E74', bg1: '#829E92', bg2: '#536D65',
        stone0: '#9AB2A4', stone1: '#7E998D', stone2: '#668075', stoneHi: '#CFDCD0', mortar: '#384C45',
        soffit0: '#849A8A', soffit1: '#5D7066', soffitGlow: '#FFD682',
        alcove0: '#DE9A52', alcove1: '#A46230', alcove2: '#693B1D', alcoveBot: '#BD7D46',
        plinthMain: '#8BA297', plinthDark: '#61796F', plinthRecess: '#748C82', plinthHi: '#BFD2C6',
        wainscot: '#6D887D', wainscotDark: '#4D655C',
        toothL: '#FFF4DC', toothD: '#382618',
      };

  // Wall coordinate space: 912 x 632 mapped 1:1 to room (x + 44, y + 48)
  // Symmetric storybook stone archway calibrated to exact board inner opening:
  // room [248, 114, 806, 665] -> wall [204, 66, 762, 617] (center cx=483 -> room 527)!
  const archOuterD = 'M126 620 L126 340 C126 112 276 2 483 2 C690 2 840 112 840 340 L840 620 L782 620 L782 340 C782 152 652 48 483 48 C314 48 184 152 184 340 L184 620 Z';
  const archSoffitOuterD = 'M184 620 L184 340 C184 152 314 48 483 48 C652 48 782 152 782 340 L782 620 Z';
  const archInnerD = 'M204 620 L204 344 C204 170 326 66 483 66 C640 66 762 170 762 344 L762 620 Z';

  // Radial dressed stone voussoirs around the symmetric chunky arch ring + inner soffit joints
  const archJoints: string[] = [];
  const soffitJoints: string[] = [];
  const stoneBlocks: string[] = [];
  const cxA = 483;
  const cyA = 342;
  const rxSoffit = 279;
  const rySoffit = 276;
  const rxIn = 299;
  const ryIn = 294;
  const rxOut = 357;
  const ryOut = 344;
  const angles = [178, 162, 146, 130, 114, 98, 82, 66, 50, 34, 18, 2];
  for (let i = 0; i < angles.length - 1; i += 1) {
    const a0 = (-angles[i]! * Math.PI) / 180;
    const a1 = (-angles[i + 1]! * Math.PI) / 180;
    const x0s = round2(cxA + Math.cos(a0) * rxSoffit);
    const y0s = round2(cyA + Math.sin(a0) * rySoffit);
    const x0i = round2(cxA + Math.cos(a0) * rxIn);
    const y0i = round2(cyA + Math.sin(a0) * ryIn);
    const x0o = round2(cxA + Math.cos(a0) * rxOut);
    const y0o = round2(cyA + Math.sin(a0) * ryOut);
    const x1i = round2(cxA + Math.cos(a1) * rxIn);
    const y1i = round2(cyA + Math.sin(a1) * ryIn);
    const x1o = round2(cxA + Math.cos(a1) * rxOut);
    const y1o = round2(cyA + Math.sin(a1) * ryOut);
    const fill = i % 3 === 0 ? wallPal.stone0 : i % 3 === 1 ? wallPal.stone1 : wallPal.stone2;
    stoneBlocks.push(
      `<polygon points="${x0i},${y0i} ${x0o},${y0o} ${x1o},${y1o} ${x1i},${y1i}" fill="${fill}" opacity="${round2(0.46 + (i % 2) * 0.14)}"/>`,
    );
    archJoints.push(
      `<line x1="${x0i}" y1="${y0i}" x2="${x0o}" y2="${y0o}" stroke="${wallPal.mortar}" stroke-width="2.2" opacity="0.72"/>`,
      `<line x1="${round2(x0i + 1.8)}" y1="${round2(y0i + 1.2)}" x2="${round2(x0o + 1.8)}" y2="${round2(y0o + 1.2)}" stroke="${wallPal.stoneHi}" stroke-width="1.2" opacity="0.44"/>`,
    );
    soffitJoints.push(
      `<line x1="${x0s}" y1="${y0s}" x2="${x0i}" y2="${y0i}" stroke="${wallPal.mortar}" stroke-width="1.6" opacity="0.56"/>`,
    );
  }

  // Left & right outer pier hand-dressed masonry courses
  const pierCourses: string[] = [];
  for (let row = 0; row < 10; row += 1) {
    const y = 64 + row * 54;
    const jx = 58 + ((row * 47) % 86);
    const colA = row % 2 === 0 ? wallPal.stone0 : wallPal.stone1;
    const colB = row % 2 === 0 ? wallPal.stone2 : wallPal.stone0;
    pierCourses.push(
      `<rect x="0" y="${y}" width="${jx}" height="54" fill="${colA}" opacity="0.24"/>`,
      `<rect x="${jx}" y="${y}" width="${184 - jx}" height="54" fill="${colB}" opacity="0.22"/>`,
      `<line x1="0" y1="${y}" x2="184" y2="${y}" stroke="${wallPal.mortar}" stroke-width="1.7" opacity="0.56"/>`,
      `<line x1="0" y1="${y + 2}" x2="184" y2="${y + 2}" stroke="${wallPal.stoneHi}" stroke-width="1" opacity="0.32"/>`,
      `<line x1="${jx}" y1="${y}" x2="${jx}" y2="${y + 54}" stroke="${wallPal.mortar}" stroke-width="1.5" opacity="0.5"/>`,
      // Right outer pier masonry behind shelf & plinth (wall x=782..912)
      `<rect x="782" y="${y}" width="130" height="54" fill="${colB}" opacity="0.22"/>`,
      `<line x1="782" y1="${y}" x2="912" y2="${y}" stroke="${wallPal.mortar}" stroke-width="1.6" opacity="0.52"/>`,
      `<line x1="782" y1="${y + 2}" x2="912" y2="${y + 2}" stroke="${wallPal.stoneHi}" stroke-width="0.9" opacity="0.28"/>`,
    );
  }

  // Soft stardust / golden dust motes floating inside recessed alcove wall
  const motes: string[] = [];
  for (let i = 0; i < 42; i += 1) {
    const mx = round2(226 + r() * 556);
    const my = round2(96 + r() * 380);
    const mr = round2(0.9 + r() * 1.9);
    const col = isMoon ? (i % 3 === 0 ? '#D8FFF0' : '#F2E2FF') : (i % 3 === 0 ? '#FFF7C4' : '#FFD496');
    motes.push(`<circle cx="${mx}" cy="${my}" r="${mr}" fill="${col}" opacity="${round2(0.28 + r() * 0.46)}"/>`);
  }

  return `
  <defs>
    ${paperToothPattern(`${p}-tooth`, wallPal.toothL, wallPal.toothD, isMoon ? 8117 : 8219, 0.22, 0.24)}
    <filter id="${p}-soft-blur" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="10"/></filter>
    ${linGrad(`${p}-wall-bg`, [[0, wallPal.bg0], [0.5, wallPal.bg1], [1, wallPal.bg2]], 0, 0, 1, 0.4)}
    ${radGrad(`${p}-alcove-bg`, [[0, wallPal.alcove0], [0.52, wallPal.alcove1], [0.86, wallPal.alcove2], [1, wallPal.alcove2]], 0.5, 0.46, 0.62)}
    ${radGrad(`${p}-alcove-glow`, isMoon
      ? [[0, '#AEFAD8', 0.42], [0.46, '#6CD4B4', 0.18], [1, '#6CD4B4', 0]]
      : [[0, '#FFEA9C', 0.5], [0.48, '#F4AC4E', 0.22], [1, '#F4AC4E', 0]], 0.52, 0.56, 0.48)}
    ${linGrad(`${p}-alcove-floor-bounce`, [[0, wallPal.alcoveBot, 0], [0.68, wallPal.alcoveBot, 0.3], [1, wallPal.alcoveBot, 0.56]], 0, 0, 0, 1)}
    ${linGrad(`${p}-arch-ring`, [[0, wallPal.stone0], [0.48, wallPal.stone1], [1, wallPal.stone2]], 0, 0, 1, 0.7)}
    ${linGrad(`${p}-soffit-grad`, [[0, wallPal.soffit0], [0.55, wallPal.soffit1], [1, wallPal.soffit0]], 0, 0, 1, 1)}
    ${linGrad(`${p}-plinth-v`, [[0, wallPal.plinthMain], [0.62, wallPal.plinthRecess], [1, wallPal.plinthDark]], 0, 0, 1, 0)}
    <clipPath id="${p}-arch-ring-clip"><path d="${archOuterD}"/></clipPath>
    <clipPath id="${p}-soffit-clip"><path d="${archSoffitOuterD}"/></clipPath>
    <clipPath id="${p}-alcove-clip"><path d="${archInnerD}"/></clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Outer dressed cottage stone wall backdrop -->
    <rect x="0" y="0" width="912" height="632" fill="url(#${p}-wall-bg)"/>
    ${pierCourses.join('\n    ')}

    <!-- Carved recessed left crystal wainscot alcove (wall x=12..188, y=408..614) -->
    <g id="${p}-left-wainscot">
      <rect x="14" y="408" width="174" height="206" fill="${wallPal.wainscot}" stroke="${wallPal.mortar}" stroke-width="1.8"/>
      <rect x="28" y="424" width="144" height="178" rx="3" fill="${wallPal.wainscotDark}" opacity="0.52" stroke="${wallPal.mortar}" stroke-width="1.4"/>
      <rect x="36" y="432" width="128" height="162" rx="2" fill="none" stroke="${wallPal.stoneHi}" stroke-width="1.2" opacity="0.34"/>
      <!-- Vertical fluted panel shadow lines -->
      <line x1="78" y1="432" x2="78" y2="594" stroke="${wallPal.mortar}" stroke-width="1.2" opacity="0.32"/>
      <line x1="122" y1="432" x2="122" y2="594" stroke="${wallPal.mortar}" stroke-width="1.2" opacity="0.32"/>
    </g>

    <!-- 3D recessed inner stone arch soffit band catching warm/cool room glow -->
    <path d="${archSoffitOuterD}" fill="url(#${p}-soffit-grad)"/>
    <g clip-path="url(#${p}-soffit-clip)">
      ${soffitJoints.join('\n      ')}
      <!-- Luminous cauldron/steam light kissing the stone soffit underside -->
      <path d="${archInnerD}" fill="none" stroke="${wallPal.soffitGlow}" stroke-width="16" opacity="0.28" filter="url(#${p}-soft-blur)"/>
      <rect x="180" y="56" width="690" height="560" fill="url(#${p}-tooth)" opacity="0.58"/>
    </g>

    <!-- Deep recessed arched alcove interior with velvety soft stone-to-alcove reveal -->
    <path d="${archInnerD}" fill="url(#${p}-alcove-bg)"/>
    <g clip-path="url(#${p}-alcove-clip)">
      <rect x="200" y="76" width="648" height="540" fill="url(#${p}-alcove-glow)"/>
      <rect x="200" y="420" width="648" height="196" fill="url(#${p}-alcove-floor-bounce)"/>
      <!-- Subtle distant dressed-stone block courses inside alcove back wall -->
      <g stroke="${wallPal.mortar}" stroke-width="1.15" opacity="0.22">
        <line x1="206" y1="176" x2="842" y2="176"/>
        <line x1="206" y1="260" x2="842" y2="260"/>
        <line x1="206" y1="344" x2="842" y2="344"/>
        <line x1="206" y1="428" x2="842" y2="428"/>
        <line x1="206" y1="512" x2="842" y2="512"/>
      </g>
      ${motes.join('\n      ')}
      <!-- Soft blurred architectural shadow reveal along inner arch curve (seamless soft transition!) -->
      <path d="${archInnerD}" fill="none" stroke="#180D24" stroke-width="26" opacity="0.34" filter="url(#${p}-soft-blur)"/>
      <path d="${archInnerD}" fill="none" stroke="#180D24" stroke-width="8" opacity="0.28"/>
      <rect x="200" y="76" width="648" height="540" fill="url(#${p}-tooth)" opacity="0.68"/>
    </g>

    <!-- Chunky carved front dressed-stone archway ring (voussoirs) -->
    <path d="${archOuterD}" fill="url(#${p}-arch-ring)" stroke="${wallPal.mortar}" stroke-width="2.1"/>
    <g clip-path="url(#${p}-arch-ring-clip)">
      ${stoneBlocks.join('\n      ')}
      ${archJoints.join('\n      ')}
      <!-- Warm/cool edge bevel catching alcove light along the arch inner lip -->
      <path d="${archSoffitOuterD}" fill="none" stroke="${wallPal.stoneHi}" stroke-width="5" opacity="0.5"/>
      <path d="${archSoffitOuterD}" fill="none" stroke="${wallPal.soffitGlow}" stroke-width="3" opacity="0.34"/>
      <rect x="130" y="10" width="786" height="608" fill="url(#${p}-tooth)" opacity="0.78"/>
    </g>
    <path d="${archSoffitOuterD}" fill="none" stroke="${wallPal.mortar}" stroke-width="2.2" opacity="0.82"/>
    <path d="${archInnerD}" fill="none" stroke="${wallPal.mortar}" stroke-width="1.8" opacity="0.62"/>
    <path d="${archOuterD}" fill="none" stroke="${wallPal.mortar}" stroke-width="1.6" opacity="0.6"/>

    <!-- Matching sculpted carved-stone grimoire plinth on right (wall x=686..880, y=436..626) -->
    <g id="${p}-right-plinth">
      <!-- Cast stone shadow beneath projecting cornice & onto floor -->
      <polygon points="700,456 732,464 732,618 700,608" fill="${wallPal.plinthDark}" stroke="${wallPal.mortar}" stroke-width="2"/>
      <!-- Front panelled stone pedestal body -->
      <rect x="732" y="458" width="138" height="158" fill="url(#${p}-plinth-v)" stroke="${wallPal.mortar}" stroke-width="2.1"/>
      <!-- Cast underside cornice shadow stripe -->
      <rect x="733" y="458" width="136" height="11" fill="#1C0F26" opacity="0.28"/>
      <!-- Stepped molded recessed front panel -->
      <rect x="746" y="476" width="108" height="116" rx="2.5" fill="${wallPal.plinthRecess}" stroke="${wallPal.mortar}" stroke-width="1.7"/>
      <rect x="754" y="484" width="92" height="100" rx="1.5" fill="${wallPal.plinthDark}" fill-opacity="0.24" stroke="${wallPal.stoneHi}" stroke-width="1.35" stroke-opacity="0.56"/>
      <line x1="756" y1="486" x2="844" y2="486" stroke="${wallPal.mortar}" stroke-width="1.4" opacity="0.48"/>
      <!-- Stepped base plinth molding -->
      <polygon points="694,598 730,610 874,610 874,626 728,626 694,612" fill="${wallPal.plinthMain}" stroke="${wallPal.mortar}" stroke-width="2"/>
      <line x1="732" y1="613" x2="870" y2="613" stroke="${wallPal.stoneHi}" stroke-width="1.4" opacity="0.62"/>
      <!-- Projecting beveled stone tabletop cornice (room y=486 -> wall y=438) -->
      <polygon points="688,438 874,438 874,458 726,458 688,448" fill="${wallPal.plinthMain}" stroke="${wallPal.mortar}" stroke-width="2.1"/>
      <polygon points="688,438 874,438 874,444 726,444 688,442" fill="${wallPal.plinthHi}" opacity="0.56"/>
      <line x1="694" y1="441" x2="870" y2="441" stroke="#FFF8EE" stroke-width="1.2" opacity="0.54"/>
      <rect x="688" y="438" width="186" height="190" fill="url(#${p}-tooth)" opacity="0.6"/>
    </g>

    <!-- Matte stone colored-pencil paper tooth over entire wall -->
    <rect x="0" y="0" width="912" height="632" fill="url(#${p}-tooth)" opacity="0.45" pointer-events="none"/>
  </g>`;
}

/**
 * Generates hand-laid rounded perspective cottage flagstones (`0 0 912 116`)
 * with rich warm stone tint variation and luminous glowing hearth bounce beneath the cauldron.
 */
function buildFlagstoneFloorBody(p: string, theme: 'moonwater' | 'sunbeam'): string {
  const isMoon = theme === 'moonwater';
  const r = seededRng(isMoon ? 8351 : 8369);
  const pal = isMoon
    ? {
        base: '#7A5684', stones: ['#AD82AD', '#976E9C', '#C494B4', '#A47BA8', '#B889AD'],
        mortar: '#4B2E54', hi: '#F4D4EC', glowCore: '#FFECC8', glowMid: '#F5B8C8',
        skirt: '#674675',
      }
    : {
        base: '#A47154', stones: ['#D29E7C', '#BE8868', '#E0B08A', '#C89270', '#D8A482'],
        mortar: '#5E3922', hi: '#FFF0D0', glowCore: '#FFF5BE', glowMid: '#FAC478',
        skirt: '#80553B',
      };

  const rows = [14, 38, 69, 112];
  const joints: ReadonlyArray<readonly number[]> = [
    [118, 256, 392, 524, 658, 792],
    [72, 206, 342, 488, 622, 756, 854],
    [144, 304, 462, 628, 782],
  ];

  const blocks: string[] = [];
  for (let ri = 0; ri < rows.length - 1; ri += 1) {
    const y0 = rows[ri]!;
    const y1 = rows[ri + 1]!;
    const xs = [0, ...joints[ri]!, 912];
    for (let j = 0; j < xs.length - 1; j += 1) {
      const x0 = xs[j]!;
      const x1 = xs[j + 1]!;
      const s0 = round2(((x0 - 456) / 456) * (y1 - y0) * 0.44);
      const s1 = round2(((x1 - 456) / 456) * (y1 - y0) * 0.44);
      const bx0 = Math.max(0, x0 + s0);
      const bx1 = Math.min(912, x1 + s1);
      const col = pal.stones[(ri * 3 + j) % pal.stones.length]!;
      const pad = 2.4;
      // Hand-dressed slightly beveled organic cobble path with rounded corners
      const d =
        `M${round2(x0 + pad + 4)} ${round2(y0 + pad)} L${round2(x1 - pad - 4)} ${round2(y0 + pad)} ` +
        `Q${round2(x1 - pad)} ${round2(y0 + pad)} ${round2(x1 - pad + s1 * 0.14)} ${round2(y0 + pad + 4)} ` +
        `L${round2(bx1 - pad)} ${round2(y1 - pad - 4)} Q${round2(bx1 - pad)} ${round2(y1 - pad)} ${round2(bx1 - pad - 5)} ${round2(y1 - pad)} ` +
        `L${round2(bx0 + pad + 5)} ${round2(y1 - pad)} Q${round2(bx0 + pad)} ${round2(y1 - pad)} ${round2(bx0 + pad)} ${round2(y1 - pad - 4)} ` +
        `L${round2(x0 + pad + s0 * 0.14)} ${round2(y0 + pad + 4)} Q${round2(x0 + pad)} ${round2(y0 + pad)} ${round2(x0 + pad + 4)} ${round2(y0 + pad)} Z`;
      blocks.push(
        `<path d="${d}" fill="${col}" stroke="${pal.mortar}" stroke-width="1.35" opacity="0.94"/>` +
          `<line x1="${round2(x0 + 8)}" y1="${round2(y0 + 4.2)}" x2="${round2(x1 - 8)}" y2="${round2(y0 + 4.2)}" stroke="${pal.hi}" stroke-width="1.4" opacity="0.48"/>`,
      );
      // Tiny weathered stone speckle dots
      for (let k = 0; k < 2; k += 1) {
        const sx = round2(x0 + 14 + r() * Math.max(10, x1 - x0 - 28));
        const sy = round2(y0 + 6 + r() * (y1 - y0 - 12));
        blocks.push(`<circle cx="${sx}" cy="${sy}" r="${round2(0.8 + r() * 1.1)}" fill="${pal.mortar}" opacity="0.22"/>`);
      }
    }
  }

  return `
  <defs>
    ${paperToothPattern(`${p}-tooth`, pal.hi, pal.mortar, isMoon ? 8311 : 8329, 0.24, 0.22)}
    <filter id="${p}-glow-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
    ${radGrad(`${p}-cauldron-bounce`, [[0, pal.glowCore, 0.84], [0.42, pal.glowMid, 0.46], [0.8, pal.glowMid, 0.14], [1, pal.glowMid, 0]], 0.5, 0.52, 0.5)}
    ${linGrad(`${p}-back-ao`, [[0, '#2B1426', 0.46], [0.42, '#2B1426', 0.14], [1, '#2B1426', 0]], 0, 0, 0, 1)}
    ${linGrad(`${p}-edge-l`, [[0, '#2E162A', 0.36], [1, '#2E162A', 0]], 0, 0, 1, 0)}
    ${linGrad(`${p}-edge-r`, [[0, '#2E162A', 0], [1, '#2E162A', 0.36]], 0, 0, 1, 0)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <rect x="0" y="0" width="912" height="14" fill="${pal.skirt}" stroke="${pal.mortar}" stroke-width="1.6"/>
    <rect x="0" y="14" width="912" height="102" fill="${pal.base}"/>
    ${blocks.join('\n    ')}
    <!-- Warm luminous glowing cauldron reflection pool spreading across center flagstones -->
    <ellipse cx="477" cy="66" rx="296" ry="50" fill="url(#${p}-cauldron-bounce)" filter="url(#${p}-glow-blur)"/>
    <rect x="0" y="14" width="912" height="102" fill="url(#${p}-tooth)" opacity="0.78"/>
    <rect x="0" y="14" width="912" height="30" fill="url(#${p}-back-ao)"/>
    <rect x="0" y="14" width="76" height="102" fill="url(#${p}-edge-l)"/>
    <rect x="836" y="14" width="76" height="102" fill="url(#${p}-edge-r)"/>
  </g>`;
}

/**
 * Generates luminous translucent amethyst-lavender or sunlit golden-citrine crystal clusters
 * seated on a richly sculpted leaf-carved circular sandstone pedestal (`0 0 212 222`).
 */
function buildCrystalClusterBody(p: string, variant: 'lavender' | 'sunlight'): string {
  const isLav = variant === 'lavender';
  const pal = isLav
    ? {
        l0: '#FFFFFF', l1: '#FADFFF', l2: '#BC72EA', l3: '#6E32A4',
        r0: '#F4CEFF', r1: '#9C52D4', r2: '#542086',
        core: '#FFFFFF', coreGlow: '#F2B8FF', aura: '#E8A8FF', front: '#FFF2FF', stroke: '#7B42AC',
        pedTop: '#E5BEB2', pedBody: '#C4958A', pedShade: '#7A4E4A', pedCarve: '#6E4440', pedHi: '#F6DDD4',
      }
    : {
        l0: '#FFFFFF', l1: '#FFFAA8', l2: '#F8BC32', l3: '#BE6E10',
        r0: '#FFEC8E', r1: '#E29820', r2: '#9E520A',
        core: '#FFFFFF', coreGlow: '#FFF088', aura: '#FFE26A', front: '#FFFFE4', stroke: '#B06210',
        pedTop: '#ECCAA0', pedBody: '#CC9F74', pedShade: '#845938', pedCarve: '#724B2C', pedHi: '#FCE4C4',
      };

  return `
  <defs>
    ${paperToothPattern(`${p}-tooth`, '#FFF8EC', pal.pedShade, isLav ? 8419 : 8429, 0.2, 0.2)}
    <filter id="${p}-gem-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8.5"/></filter>
    ${linGrad(`${p}-cl`, [[0, pal.l0], [0.24, pal.l1], [0.64, pal.l2], [1, pal.l3]], 0.1, 0, 0.85, 1)}
    ${linGrad(`${p}-cr`, [[0, pal.r0], [0.46, pal.r1], [1, pal.r2]], 0, 0, 1, 1)}
    ${radGrad(`${p}-aura`, [[0, pal.aura, 0.56], [0.52, pal.aura, 0.2], [1, pal.aura, 0]], 0.5, 0.52, 0.5)}
    ${radGrad(`${p}-core-rad`, [[0, pal.core, 0.94], [0.42, pal.coreGlow, 0.62], [1, pal.coreGlow, 0]], 0.5, 0.5, 0.5)}
    ${linGrad(`${p}-ped`, [[0, pal.pedShade], [0.2, pal.pedBody], [0.5, pal.pedTop], [0.8, pal.pedBody], [1, pal.pedShade]], 0, 0, 1, 0)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Radiant translucent gemstone aura & floor contact shadow -->
    <circle cx="106" cy="114" r="98" fill="url(#${p}-aura)"/>
    ${contactShadowEllipse(106, 206, 96, 13, 0.36)}

    <!-- Richly sculpted botanical leaf-carved sandstone pedestal (grounded at y=206) -->
    <g id="${p}-pedestal">
      <path d="M12 160 L200 160 L198 196 C168 210 44 210 14 196 Z" fill="url(#${p}-ped)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <ellipse cx="106" cy="160" rx="94" ry="13.5" fill="${pal.pedTop}" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <!-- Glowing gemstone light pool cast directly onto the sandstone pedestal top -->
      <ellipse cx="106" cy="160" rx="76" ry="10" fill="${pal.coreGlow}" opacity="0.54" filter="url(#${p}-gem-blur)"/>
      <!-- Upper & lower carved sandstone cornice grooves -->
      <path d="M14 171 C46 180 166 180 198 171" fill="none" stroke="${pal.pedCarve}" stroke-width="1.4" opacity="0.7"/>
      <path d="M14 193 C46 203 166 203 198 193" fill="none" stroke="${pal.pedCarve}" stroke-width="1.4" opacity="0.68"/>
      <!-- Deeply carved sunken botanical leaf relief around drum -->
      <g stroke="${pal.pedCarve}" stroke-width="1.45">
        <path d="M22 183 Q42 174 62 183 Q84 192 106 183 Q128 174 150 183 Q170 192 190 183" fill="none" opacity="0.82"/>
        <path d="M26 183 C34 175 46 175 52 181 C44 188 34 189 26 183 Z" fill="${pal.pedShade}" opacity="0.52"/>
        <path d="M62 184 C70 177 82 178 88 186 C78 192 68 191 62 184 Z" fill="${pal.pedShade}" opacity="0.52"/>
        <path d="M96 184 C104 176 116 176 122 183 C114 190 104 190 96 184 Z" fill="${pal.pedShade}" opacity="0.52"/>
        <path d="M130 184 C138 178 150 178 156 186 C148 192 138 191 130 184 Z" fill="${pal.pedShade}" opacity="0.52"/>
        <path d="M164 183 C172 175 184 175 190 182 C182 188 172 189 164 183 Z" fill="${pal.pedShade}" opacity="0.52"/>
      </g>
      <path d="M22 196 C54 206 158 206 190 196" fill="none" stroke="${pal.pedHi}" stroke-width="1.3" opacity="0.56"/>
      <rect x="12" y="148" width="188" height="62" fill="url(#${p}-tooth)" opacity="0.58"/>
    </g>

    <!-- Translucent multifaceted luminous crystal spires (delicate gemstone-tinted contours, NO heavy dark blocks!) -->
    <g id="${p}-spires" stroke="${pal.stroke}" stroke-width="1.35">
      <!-- Far-left tilted translucent spire -->
      <polygon points="14,94 40,80 82,162 46,164" fill="url(#${p}-cl)" opacity="0.94"/>
      <polygon points="40,80 62,102 82,162 58,162" fill="url(#${p}-cr)" opacity="0.9"/>
      <polygon points="14,94 40,80 48,116 32,126" fill="#FFFFFF" opacity="0.46" stroke="none"/>
      <line x1="39" y1="82" x2="60" y2="160" stroke="#FFFFFF" stroke-width="2.2" opacity="0.88"/>

      <!-- Back-left secondary translucent spire -->
      <polygon points="56,64 78,52 96,162 62,162" fill="url(#${p}-cr)" opacity="0.92"/>
      <polygon points="56,64 78,52 80,96 62,102" fill="#FFFFFF" opacity="0.34" stroke="none"/>
      <line x1="72" y1="56" x2="80" y2="160" stroke="#FFFFFF" stroke-width="1.8" opacity="0.78"/>

      <!-- Hero tall central hexagonal crystal spire -->
      <polygon points="102,10 138,48 130,164 70,164 62,50" fill="url(#${p}-cr)" opacity="0.95"/>
      <polygon points="102,10 105,54 102,164 70,164 62,50" fill="url(#${p}-cl)" opacity="0.96"/>
      <polygon points="102,10 138,48 105,54" fill="${pal.front}" opacity="0.94"/>
      <polygon points="102,10 105,54 62,50" fill="#FFFFFF" opacity="0.62" stroke="none"/>
      <!-- Internal diagonal translucent crystal refraction shafts -->
      <polygon points="74,78 104,56 102,116 70,126" fill="#FFFFFF" opacity="0.32" stroke="none"/>
      <polygon points="105,94 134,82 130,142 103,148" fill="${pal.front}" opacity="0.28" stroke="none"/>
      <line x1="102" y1="12" x2="105" y2="54" stroke="#FFFFFF" stroke-width="2.8" opacity="0.96"/>
      <line x1="105" y1="54" x2="102" y2="162" stroke="#FFFFFF" stroke-width="2.6" opacity="0.88"/>
      <line x1="62" y1="50" x2="105" y2="54" stroke="#FFFFFF" stroke-width="2" opacity="0.82"/>

      <!-- Mid-right angled crystal spire -->
      <polygon points="156,58 178,80 152,164 118,164 128,82" fill="url(#${p}-cl)" opacity="0.95"/>
      <polygon points="156,58 178,80 152,164 138,164 150,86" fill="url(#${p}-cr)" opacity="0.9"/>
      <polygon points="156,58 150,86 128,82" fill="#FFFFFF" opacity="0.68" stroke="none"/>
      <line x1="156" y1="60" x2="144" y2="162" stroke="#FFFFFF" stroke-width="2.3" opacity="0.9"/>

      <!-- Far-right little angled crystal -->
      <polygon points="190,102 200,120 174,162 152,162 168,110" fill="url(#${p}-cl)" opacity="0.92"/>
      <line x1="188" y1="104" x2="164" y2="160" stroke="#FFFFFF" stroke-width="1.8" opacity="0.82"/>

      <!-- Front translucent luminous baby-crystal pair -->
      <polygon points="80,108 98,124 96,164 64,164 66,124" fill="${pal.front}" opacity="0.94"/>
      <polygon points="80,108 98,124 96,164 82,164" fill="url(#${p}-cl)" opacity="0.88"/>
      <line x1="80" y1="110" x2="82" y2="162" stroke="#FFFFFF" stroke-width="2.3" opacity="0.94"/>

      <polygon points="124,116 138,132 134,164 108,164 110,132" fill="${pal.front}" opacity="0.94"/>
      <line x1="124" y1="118" x2="122" y2="162" stroke="#FFFFFF" stroke-width="2" opacity="0.9"/>
    </g>

    <!-- Glowing white-hot inner quartz luminescence radiating from crystal cluster heart -->
    <ellipse cx="106" cy="146" rx="54" ry="26" fill="url(#${p}-core-rad)" filter="url(#${p}-gem-blur)" opacity="0.82"/>
    <!-- Delicate gemstone tip sparkle glints -->
    <path d="${sparkleGlintPath(102, 12, 8.5)}" fill="#FFFFFF" opacity="0.92"/>
    <path d="${sparkleGlintPath(156, 58, 6.5)}" fill="#FFFFFF" opacity="0.85"/>
    <path d="${sparkleGlintPath(40, 80, 6)}" fill="#FFFFFF" opacity="0.82"/>
  </g>`;
}

/* ============================================================================
 * 1. ROOM SHELL: Fixed Apothecary Shelves, Spellbooks, Herbal Sprig & Ivy (z=20)
 * ========================================================================== */

const potionKitchenShell: SvgAssetDef = {
  id: 'potion-kitchen-shell',
  name: 'Potion kitchen stone alcove',
  ariaLabel: 'Cottage apothecary stone shelves, spellbooks with fresh botanical herb sprig, and climbing storybook ivy',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${paperToothPattern('{{id}}-tooth', '#FFF2DC', '#4A2B26', 8017, 0.2, 0.18)}
    ${linGrad('{{id}}-shelf-top', [[0, '#EBCEC0'], [0.45, '#C49E90'], [1, '#8E6B62']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-shelf-face', [[0, '#D4B2A2'], [0.5, '#A68378'], [1, '#6C4E4A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-shelf-ao', [[0, '#221020', 0.48], [1, '#221020', 0]], 0, 0, 0, 1)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Fixed carved dressed-stone apothecary shelves (matching 08-Potion-Kitchen.png exact heights!) -->
    <g id="{{id}}-apothecary-shelves">
      <!-- Left upper shelf (top y=318, x=72..242) -->
      <rect x="74" y="336" width="166" height="16" fill="url(#{{id}}-shelf-ao)"/>
      <rect x="72" y="318" width="170" height="19" rx="3" fill="url(#{{id}}-shelf-face)" stroke="#4A302C" stroke-width="2"/>
      <rect x="74" y="319" width="166" height="5" rx="1.5" fill="#F6DFD0" opacity="0.62"/>
      <line x1="76" y1="325" x2="238" y2="325" stroke="#5A3A36" stroke-width="1" opacity="0.46"/>
      <line x1="156" y1="324" x2="156" y2="336" stroke="#4A302C" stroke-width="1.1" opacity="0.45"/>

      <!-- Left lower shelf (top y=448, x=72..274) -->
      <rect x="74" y="467" width="198" height="18" fill="url(#{{id}}-shelf-ao)"/>
      <rect x="72" y="448" width="202" height="20" rx="3" fill="url(#{{id}}-shelf-face)" stroke="#4A302C" stroke-width="2"/>
      <rect x="74" y="449" width="198" height="5.2" rx="1.5" fill="#F6DFD0" opacity="0.64"/>
      <line x1="76" y1="455" x2="270" y2="455" stroke="#5A3A36" stroke-width="1" opacity="0.46"/>
      <line x1="176" y1="454" x2="176" y2="467" stroke="#4A302C" stroke-width="1.1" opacity="0.45"/>

      <!-- Mid-left alcove upper shelf (top y=274, x=244..480) -->
      <rect x="246" y="292" width="232" height="16" fill="url(#{{id}}-shelf-ao)"/>
      <rect x="244" y="274" width="236" height="19" rx="3" fill="url(#{{id}}-shelf-face)" stroke="#4A302C" stroke-width="2"/>
      <rect x="246" y="275" width="232" height="5" rx="1.5" fill="#F6DFD0" opacity="0.62"/>
      <line x1="248" y1="281" x2="476" y2="281" stroke="#5A3A36" stroke-width="1" opacity="0.46"/>
      <line x1="364" y1="280" x2="364" y2="292" stroke="#4A302C" stroke-width="1.1" opacity="0.42"/>

      <!-- Mid-left alcove lower shelf (top y=376, x=244..404) -->
      <rect x="246" y="394" width="156" height="16" fill="url(#{{id}}-shelf-ao)"/>
      <rect x="244" y="376" width="160" height="19" rx="3" fill="url(#{{id}}-shelf-face)" stroke="#4A302C" stroke-width="2"/>
      <rect x="246" y="377" width="156" height="5" rx="1.5" fill="#F6DFD0" opacity="0.62"/>
      <line x1="248" y1="383" x2="400" y2="383" stroke="#5A3A36" stroke-width="1" opacity="0.46"/>

      <!-- Right apothecary shelf holding Pair 2 hero bottle cleanly at y=366! (x=646..922) -->
      <rect x="648" y="385" width="272" height="17" fill="url(#{{id}}-shelf-ao)"/>
      <rect x="646" y="366" width="276" height="20" rx="3" fill="url(#{{id}}-shelf-face)" stroke="#4A302C" stroke-width="2"/>
      <rect x="648" y="367" width="272" height="5.2" rx="1.5" fill="#F6DFD0" opacity="0.66"/>
      <line x1="650" y1="373" x2="918" y2="373" stroke="#5A3A36" stroke-width="1" opacity="0.46"/>
      <line x1="786" y1="372" x2="786" y2="385" stroke="#4A302C" stroke-width="1.1" opacity="0.42"/>
      <rect x="70" y="272" width="854" height="200" fill="url(#{{id}}-tooth)" opacity="0.34" pointer-events="none"/>
    </g>

    <!-- Fresh botanical herb sprig & 3 leaning antique leather grimoires on right stone plinth (top y=486) -->
    <g id="{{id}}-spellbooks">
      <!-- Lush graceful branching apothecary herb sprig -->
      <g id="{{id}}-herb-sprig">
        <path d="M790 486 C784 460 780 430 798 394 M787 472 C772 458 756 446 742 438 M784 446 C770 432 760 416 752 400 M788 456 C798 442 806 426 814 414"
              fill="none" stroke="#3D561B" stroke-width="2.5"/>
        <g transform="translate(794 402) rotate(-52) scale(1.16)">${pointedLeafMarkup(28, 13, '#A8CC4C', '#344B16')}</g>
        <g transform="translate(788 428) rotate(-132) scale(1.14)">${pointedLeafMarkup(28, 13, '#88B03E', '#344B16')}</g>
        <g transform="translate(784 452) rotate(-156) scale(1.12)">${pointedLeafMarkup(26, 12.5, '#B4D456', '#344B16')}</g>
        <g transform="translate(762 416) rotate(-136) scale(1.06)">${pointedLeafMarkup(26, 12, '#9EC246', '#344B16')}</g>
        <g transform="translate(758 446) rotate(-162) scale(1.02)">${pointedLeafMarkup(24, 11.5, '#7FA638', '#344B16')}</g>
        <g transform="translate(790 442) rotate(-28) scale(1.04)">${pointedLeafMarkup(26, 12, '#7EA636', '#344B16')}</g>
        <g transform="translate(780 472) rotate(-142) scale(1.02)">${pointedLeafMarkup(24, 11.5, '#9AC046', '#344B16')}</g>
        <g transform="translate(794 466) rotate(-42) scale(0.98)">${pointedLeafMarkup(24, 11.5, '#8EB442', '#344B16')}</g>
        <g transform="translate(806 424) rotate(-40) scale(0.94)">${pointedLeafMarkup(22, 10.5, '#B4D456', '#344B16')}</g>
      </g>

      <!-- Leaning spellbook 1: Moss green leather with gold herb tooling -->
      <g transform="translate(820 404) rotate(13)">
        <rect x="0" y="0" width="26" height="82" rx="3" fill="#5D7D46" stroke="#362014" stroke-width="1.9"/>
        <rect x="2" y="2" width="6" height="78" rx="1" fill="#82A462" opacity="0.45"/>
        <rect x="19" y="2" width="5" height="78" rx="1" fill="#3B542A" opacity="0.52"/>
        <line x1="2" y1="13" x2="24" y2="13" stroke="#F8DB7A" stroke-width="1.9"/>
        <line x1="2" y1="68" x2="24" y2="68" stroke="#F8DB7A" stroke-width="1.9"/>
        <path d="M13 30 L13 52 M13 36 L8 42 M13 42 L18 46" fill="none" stroke="#F8DB7A" stroke-width="1.35"/>
      </g>
      <!-- Leaning spellbook 2: Honey-amber leather with gold emblem -->
      <g transform="translate(852 399) rotate(14)">
        <rect x="0" y="0" width="28" height="87" rx="3" fill="#DC9038" stroke="#362014" stroke-width="1.9"/>
        <rect x="2" y="2" width="7" height="83" rx="1" fill="#F8BC64" opacity="0.48"/>
        <rect x="20" y="2" width="6" height="83" rx="1" fill="#9A5818" opacity="0.52"/>
        <line x1="2" y1="14" x2="26" y2="14" stroke="#FFF2BC" stroke-width="2"/>
        <line x1="2" y1="72" x2="26" y2="72" stroke="#FFF2BC" stroke-width="2"/>
        <path d="M14 34 L16 42 L22 44 L16 46 L14 54 L12 46 L6 44 L12 42 Z" fill="#FFF2BC" opacity="0.88"/>
      </g>
      <!-- Leaning spellbook 3: Terracotta-crimson leather -->
      <g transform="translate(886 404) rotate(13)">
        <rect x="0" y="0" width="26" height="82" rx="3" fill="#C45440" stroke="#362014" stroke-width="1.9"/>
        <rect x="2" y="2" width="6" height="78" rx="1" fill="#E87C64" opacity="0.45"/>
        <rect x="19" y="2" width="5" height="78" rx="1" fill="#82281C" opacity="0.52"/>
        <line x1="2" y1="13" x2="24" y2="13" stroke="#F8DB7A" stroke-width="1.9"/>
        <line x1="2" y1="68" x2="24" y2="68" stroke="#F8DB7A" stroke-width="1.9"/>
        <circle cx="13" cy="41" r="4" fill="none" stroke="#F8DB7A" stroke-width="1.4"/>
      </g>
    </g>

    <!-- Cascading storybook ivy garlands draping upper stone arch corners -->
    ${potionIvyGarlands()}
  </g>`,
};

/* ============================================================================
 * 2. FOREGROUND CARVED OAK FRAME OVERLAY (z=100)
 * ========================================================================== */

const potionKitchenOverlay: SvgAssetDef = {
  id: 'potion-kitchen-frame-overlay',
  name: 'Potion kitchen carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the potion kitchen',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}', { floorCornerTone: '#9C788A' }),
};

/* ============================================================================
 * 3. PAIR 1: MAGICAL CAULDRONS (slot x=325, y=406, width=382, height=306)
 *    1:1 calibrated to observations.json: outer handles room x=333..699,
 *    top rim room y=418, cabriole lion-paw feet grounded at room y=705
 *    (span x=381..659), and liquid mouth centered at local (191, 32) ->
 *    room (516, 438) matching BOTH steam plumes to the exact pixel!
 * ========================================================================== */

const CAULDRON_POT_PATH =
  'M60 48 C44 64 20 112 25 168 C32 224 92 268 191 268 C290 268 350 224 357 168 C362 112 338 64 322 48 Z';

function cauldronCabrioleFeetMarkup(brassGradId: string): string {
  return `
    <!-- Sculpted curved cabriole scroll-knee lion-paw brass feet gripping belly front (grounded at y=299 -> room y=705!) -->
    <g id="{{id}}-feet-front">
      <!-- Left cabriole scroll-knee leg (paw toe outer x=52 -> room 381) -->
      <path d="M88 218 C103 212 116 228 110 246 C102 264 94 282 82 293 C73 300 52 300 52 290 C52 282 60 280 66 274 C74 262 78 240 80 228 C81 222 84 220 88 218 Z"
            fill="url(#${brassGradId})" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <path d="M92 226 C101 231 101 244 93 256 C87 266 78 280 68 290" fill="none" stroke="#FFF2A8" stroke-width="2.5" opacity="0.78"/>
      <path d="M86 232 C90 238 88 248 82 258" fill="none" stroke="#6E3E0A" stroke-width="1.5" opacity="0.68"/>
      <path d="M58 294 C64 290 70 290 75 295" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>

      <!-- Right cabriole scroll-knee leg (paw toe outer x=330 -> room 659) -->
      <path d="M294 218 C279 212 266 228 272 246 C280 264 288 282 300 293 C309 300 330 300 330 290 C330 282 322 280 316 274 C308 262 304 240 302 228 C301 222 298 220 294 218 Z"
            fill="url(#${brassGradId})" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <path d="M290 226 C281 231 281 244 289 256 C295 266 304 280 314 290" fill="none" stroke="#FFF2A8" stroke-width="2.5" opacity="0.78"/>
      <path d="M296 232 C292 238 294 248 300 258" fill="none" stroke="#6E3E0A" stroke-width="1.5" opacity="0.68"/>
      <path d="M307 295 C312 290 318 290 324 294" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
    </g>`;
}

function cauldronHandlesMarkup(brassGradId: string): string {
  return `
    <!-- Clean hanging forged brass drop rings suspended from curved shoulder brackets (outer span local x=8..374 -> room 333..699!) -->
    <g id="{{id}}-handles">
      <!-- Left drop ring & sculpted lug collar -->
      <ellipse cx="32" cy="106" rx="19" ry="21" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="12.5"/>
      <ellipse cx="32" cy="106" rx="19" ry="21" fill="none" stroke="url(#${brassGradId})" stroke-width="7.6"/>
      <path d="M18 96 A17 19 0 0 0 34 125" fill="none" stroke="#FFF4B4" stroke-width="2" opacity="0.76"/>
      <path d="M40 72 C52 70 62 78 58 88 C54 96 42 96 34 90 C28 84 32 74 40 72 Z" fill="url(#${brassGradId})" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <path d="M38 78 Q46 76 52 82" fill="none" stroke="#FFF6C4" stroke-width="1.8" opacity="0.78"/>

      <!-- Right drop ring & sculpted lug collar -->
      <ellipse cx="350" cy="106" rx="19" ry="21" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="12.5"/>
      <ellipse cx="350" cy="106" rx="19" ry="21" fill="none" stroke="url(#${brassGradId})" stroke-width="7.6"/>
      <path d="M364 96 A17 19 0 0 1 348 125" fill="none" stroke="#FFF4B4" stroke-width="2" opacity="0.76"/>
      <path d="M342 72 C330 70 320 78 324 88 C328 96 340 96 348 90 C354 84 350 74 342 72 Z" fill="url(#${brassGradId})" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <path d="M344 78 Q336 76 330 82" fill="none" stroke="#FFF6C4" stroke-width="1.8" opacity="0.78"/>
    </g>`;
}

function buildMidnightCauldronBody(): string {
  const r = seededRng(8501);
  const stardust: string[] = [];
  for (let i = 0; i < 120; i += 1) {
    // Blazing concentrated golden hearth-ember sparks across lower belly + twinkling cosmic stars above
    const isHearth = i < 76;
    const x = round2(isHearth ? 94 + r() * 194 : 44 + r() * 294);
    const y = round2(isHearth ? 202 + r() * 62 : 60 + r() * 184);
    const rad = round2(isHearth ? 1.0 + r() * 2.2 : 0.75 + r() * 1.6);
    const col = isHearth ? (i % 3 === 0 ? '#FFF27A' : i % 3 === 1 ? '#FFB428' : '#FF821C') : (i % 3 === 0 ? '#DCFFF0' : '#FFF4B8');
    stardust.push(`<circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" opacity="${round2(0.52 + r() * 0.46)}"/>`);
  }

  return `
  <defs>
    ${paperToothPattern('{{id}}-tooth', '#EAE0FF', '#140D2A', 8513, 0.24, 0.24)}
    <filter id="{{id}}-glow-blur" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="8.5"/></filter>
    ${radGrad('{{id}}-enamel', [[0, '#62569C'], [0.46, '#3E3474'], [0.82, '#251E4C'], [1, '#161032']], 0.48, 0.4, 0.6)}
    ${radGrad('{{id}}-mint-refl', [[0, '#C8FFE8', 0.62], [0.44, '#7CECC6', 0.28], [1, '#7CECC6', 0]], 0.5, 0.14, 0.48)}
    <!-- Richly saturated fiery warm amber-gold hearth radiance (no muddy beige!) -->
    ${radGrad('{{id}}-hearth-glow', [[0, '#FFF272', 0.98], [0.24, '#FFBA2C', 0.9], [0.54, '#E86E16', 0.64], [0.82, '#A63A12', 0.24], [1, '#A63A12', 0]], 0.5, 0.94, 0.52)}
    ${linGrad('{{id}}-brass', [[0, '#72420B'], [0.24, '#ECA830'], [0.5, '#FFE47A'], [0.76, '#C8801C'], [1, '#603508']], 0, 0, 1, 0.35)}
    ${linGrad('{{id}}-brass-v', [[0, '#FFE47E'], [0.34, '#E8A832'], [0.76, '#AE6C14'], [1, '#5E3408']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-bowl-in', [[0, '#2C2254'], [0.65, '#4A3F7A'], [1, '#7EDDC0']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-brew', [[0, '#FAFFFC'], [0.44, '#B6FAD8'], [0.82, '#5CC49A'], [1, '#317A64']], 0.5, 0.52, 0.56)}
    <clipPath id="{{id}}-body-clip">
      <path d="${CAULDRON_POT_PATH}"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Grounded flagstone contact shadow (y=299 -> room y=705) -->
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(191, 297, 160, 16, 0.36)}
      ${contactShadowEllipse(72, 299, 24, 6.5, 0.36)}
      ${contactShadowEllipse(310, 299, 24, 6.5, 0.36)}
    </g>

    <!-- Petite rounded rear center brass paw peeking underneath -->
    <g id="{{id}}-rear-foot">
      <path d="M178 260 L204 260 C204 272 200 282 191 282 C182 282 178 272 178 260 Z"
            fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
    </g>

    <!-- Plump starry midnight-indigo enamelled cauldron vessel -->
    <g id="{{id}}-cauldron-body">
      <path d="${CAULDRON_POT_PATH}" fill="url(#{{id}}-enamel)" stroke="#1B1432" stroke-width="2.6"/>

      <g clip-path="url(#{{id}}-body-clip)">
        <!-- Cool luminous mint-emerald bounce light across upper cauldron shoulder -->
        <ellipse cx="191" cy="52" rx="150" ry="50" fill="url(#{{id}}-mint-refl)" filter="url(#{{id}}-glow-blur)"/>
        <!-- Blazing fiery golden-amber hearth radiance glowing up lower belly -->
        <ellipse cx="191" cy="256" rx="134" ry="82" fill="url(#{{id}}-hearth-glow)" filter="url(#{{id}}-glow-blur)"/>
        <ellipse cx="191" cy="264" rx="74" ry="26" fill="#FFE868" opacity="0.72" filter="url(#{{id}}-glow-blur)"/>
        <!-- Colored-pencil matte cosmic enamel tooth & rich shimmering gold embers -->
        <rect x="18" y="42" width="346" height="232" fill="url(#{{id}}-tooth)"/>
        ${stardust.join('\n        ')}
        <!-- Soft curved metallic side sheen highlights -->
        <path d="M54 88 C36 134 44 186 78 224" fill="none" stroke="#ABA4E2" stroke-width="8" opacity="0.28"/>
        <path d="M328 88 C346 134 338 186 304 224" fill="none" stroke="#ABA4E2" stroke-width="7" opacity="0.24"/>
      </g>
      <path d="${CAULDRON_POT_PATH}" fill="none" stroke="#1B1432" stroke-width="2.6"/>

      <!-- Sleek rolled brass collar showing interior bowl depth & luminous mint moonwater brew (top edge y=12 -> room 418!) -->
      <ellipse cx="191" cy="34" rx="136" ry="21" fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <ellipse cx="191" cy="31" rx="131" ry="17" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <ellipse cx="191" cy="31" rx="118" ry="12.5" fill="url(#{{id}}-bowl-in)" stroke="#241C48" stroke-width="1.4"/>
      <!-- Glowing moonwater potion surface nestled cleanly inside mouth (center 191, 32 -> room 516, 438) -->
      <ellipse cx="191" cy="34" rx="112" ry="9.5" fill="url(#{{id}}-brew)" stroke="#2D705C" stroke-width="1.3"/>
      <ellipse cx="191" cy="33" rx="76" ry="5.5" fill="#FFFFFF" opacity="0.68"/>
      <path d="M72 45 C124 56 258 56 310 45" fill="none" stroke="#FFF4B4" stroke-width="2.2" opacity="0.78"/>

      <!-- Sculpted golden crescent moon & constellation stars matching 08-Potion-Kitchen.png -->
      <path d="M215 98 C175 98 150 129 154 165 C158 201 194 221 230 207 C240 203 246 196 250 188 C219 198 189 180 185 153 C181 128 196 106 219 98 Z"
            fill="#FDE274" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M200 106 C175 117 163 142 169 169 C175 190 196 202 219 200" fill="none" stroke="#FFFFF2" stroke-width="2.4" opacity="0.76"/>
      <path d="${sparkleGlintPath(112, 152, 19)}" fill="#FFF6B8" stroke="#B67C1A" stroke-width="1.2"/>
      <path d="${sparkleGlintPath(272, 158, 18)}" fill="#FFF6B8" stroke="#B67C1A" stroke-width="1.2"/>
      <path d="${sparkleGlintPath(244, 118, 13)}" fill="#FFF6B8" stroke="#B67C1A" stroke-width="1.1"/>
      <path d="${sparkleGlintPath(142, 198, 12)}" fill="#FFF6B8" stroke="#B67C1A" stroke-width="1"/>
      <path d="${sparkleGlintPath(242, 208, 14)}" fill="#FFF6B8" stroke="#B67C1A" stroke-width="1.1"/>
      <path d="${sparkleGlintPath(86, 122, 10.5)}" fill="#FFF6B8" stroke="#B67C1A" stroke-width="0.95"/>
      <path d="${sparkleGlintPath(294, 128, 10)}" fill="#FFF6B8" stroke="#B67C1A" stroke-width="0.95"/>

      ${cauldronHandlesMarkup('{{id}}-brass')}
    </g>

    <!-- Front sculpted cabriole lion-paw legs gripping lower cauldron belly -->
    ${cauldronCabrioleFeetMarkup('{{id}}-brass')}
  </g>`;
}

function buildCopperCauldronBody(): string {
  // Organic hand-hammered copper planishing facets curving naturally across the plump 3D cauldron belly!
  const r = seededRng(8543);
  const dimples: string[] = [];
  for (let row = 0; row < 12; row += 1) {
    const tY = row / 11;
    const y = round2(58 + tY * 200);
    const halfW = round2(Math.sin(0.28 + tY * 2.52) * 156);
    const step = 17;
    const count = Math.max(5, Math.floor((halfW * 2) / step));
    for (let c = 0; c < count; c += 1) {
      const fracX = count > 1 ? (c / (count - 1)) * 2 - 1 : 0;
      const dx = round2(191 + fracX * halfW + (row % 2 === 0 ? 5 : -5) + (r() - 0.5) * 4.5);
      const dy = round2(y + (r() - 0.5) * 4);
      const foreshorten = Math.max(0.42, Math.cos(fracX * 1.12));
      const rx = round2((7.6 + r() * 3.4) * foreshorten);
      const ry = round2(5.8 + r() * 2.5);
      const rot = round2(fracX * (tY - 0.45) * 28 + (r() - 0.5) * 14);
      const shadeFill = Math.abs(fracX) > 0.62 ? '#541E08' : '#7A300F';
      const hiFill = tY > 0.72 || tY < 0.24 ? '#FFE4A2' : '#FFA858';
      dimples.push(
        `<ellipse cx="${dx}" cy="${dy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${dx} ${dy})" fill="${shadeFill}" opacity="${round2(0.2 + r() * 0.16)}"/>` +
          `<ellipse cx="${round2(dx - 1.2 * foreshorten)}" cy="${round2(dy - 1.2)}" rx="${round2(rx * 0.72)}" ry="${round2(ry * 0.62)}" transform="rotate(${rot} ${dx} ${dy})" fill="${hiFill}" opacity="${round2(0.16 + r() * 0.16)}"/>`,
      );
    }
  }

  return `
  <defs>
    ${paperToothPattern('{{id}}-tooth', '#FFECC8', '#4A1D08', 8563, 0.24, 0.22)}
    <filter id="{{id}}-glow-blur" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="8.5"/></filter>
    ${radGrad('{{id}}-copper', [[0, '#F6AA5E'], [0.42, '#C8662B'], [0.76, '#8F3C15'], [1, '#521D08']], 0.48, 0.42, 0.62)}
    ${radGrad('{{id}}-liquid-refl', [[0, '#FFF6B4', 0.74], [0.44, '#FFBA4E', 0.36], [1, '#FFBA4E', 0]], 0.5, 0.14, 0.48)}
    ${radGrad('{{id}}-hearth-glow', [[0, '#FFF69A', 0.94], [0.3, '#FCA834', 0.72], [0.68, '#D4681C', 0.28], [1, '#D4681C', 0]], 0.5, 0.94, 0.5)}
    ${linGrad('{{id}}-brass', [[0, '#72420B'], [0.24, '#ECA830'], [0.5, '#FFE47A'], [0.76, '#C8801C'], [1, '#603508']], 0, 0, 1, 0.35)}
    ${linGrad('{{id}}-copper-rim', [[0, '#FFD496'], [0.34, '#E08640'], [0.74, '#A44C1C'], [1, '#5E240B']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-bowl-in', [[0, '#6A2E10'], [0.6, '#A65622'], [1, '#F6B856']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-brew', [[0, '#FFFFF2'], [0.44, '#FFE68C'], [0.82, '#EC9E34'], [1, '#B85F18']], 0.5, 0.52, 0.56)}
    ${radGrad('{{id}}-sun-disc', [[0, '#FFFFF4'], [0.48, '#FFE26E'], [0.85, '#E89E24'], [1, '#C47614']], 0.46, 0.42, 0.58)}
    <clipPath id="{{id}}-body-clip">
      <path d="${CAULDRON_POT_PATH}"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(191, 297, 160, 16, 0.36)}
      ${contactShadowEllipse(72, 299, 24, 6.5, 0.36)}
      ${contactShadowEllipse(310, 299, 24, 6.5, 0.36)}
    </g>

    <g id="{{id}}-rear-foot">
      <path d="M178 260 L204 260 C204 272 200 282 191 282 C182 282 178 272 178 260 Z"
            fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
    </g>

    <!-- Hand-hammered antique copper cauldron -->
    <g id="{{id}}-cauldron-body">
      <path d="${CAULDRON_POT_PATH}" fill="url(#{{id}}-copper)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>

      <g clip-path="url(#{{id}}-body-clip)">
        <!-- Curved 3D hammered copper planishing facets across entire vessel -->
        ${dimples.join('\n        ')}
        <!-- Warm golden liquid reflection washing across upper copper shoulder -->
        <ellipse cx="191" cy="52" rx="150" ry="52" fill="url(#{{id}}-liquid-refl)" filter="url(#{{id}}-glow-blur)"/>
        <!-- Radiant glowing ember & hearth bounce under lower copper belly -->
        <ellipse cx="191" cy="256" rx="134" ry="76" fill="url(#{{id}}-hearth-glow)" filter="url(#{{id}}-glow-blur)"/>
        <rect x="18" y="42" width="346" height="232" fill="url(#{{id}}-tooth)"/>
        <!-- Burnished copper specular side curvature catchlights -->
        <path d="M54 88 C36 134 44 186 78 224" fill="none" stroke="#FFE0A4" stroke-width="8" opacity="0.34"/>
        <path d="M328 88 C346 134 338 186 304 224" fill="none" stroke="#FFE0A4" stroke-width="7" opacity="0.3"/>
      </g>
      <path d="${CAULDRON_POT_PATH}" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>

      <!-- Sleek rolled copper lip showing warm interior bowl & golden honey cordial brew (top edge y=12 -> room 418!) -->
      <ellipse cx="191" cy="34" rx="136" ry="21" fill="url(#{{id}}-copper-rim)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <ellipse cx="191" cy="31" rx="131" ry="17" fill="url(#{{id}}-copper)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <ellipse cx="191" cy="31" rx="118" ry="12.5" fill="url(#{{id}}-bowl-in)" stroke="#5E280E" stroke-width="1.4"/>
      <ellipse cx="191" cy="34" rx="112" ry="9.5" fill="url(#{{id}}-brew)" stroke="#9C5416" stroke-width="1.3"/>
      <ellipse cx="191" cy="33" rx="78" ry="5.5" fill="#FFFFFF" opacity="0.72"/>
      <path d="M72 45 C124 56 258 56 310 45" fill="none" stroke="#FFE8B0" stroke-width="2.4" opacity="0.82"/>

      <!-- Embossed sculpted 12-ray radiant golden sun medallion matching ref-items.png -->
      <g transform="translate(191 156)">
        <circle cx="0" cy="4" r="56" fill="#5A2208" opacity="0.32"/>
        <path d="M0 -80 L10.5 -35 L38 -68 L25 -28 L68 -39 L34 -12.5 L76 0 L34 12.5 L68 39 L25 28 L38 68 L10.5 35 L0 80 L-10.5 35 L-38 68 L-25 28 L-68 39 L-34 12.5 L-76 0 L-34 -12.5 L-68 -39 L-25 -28 L-38 -68 L-10.5 -35 Z"
              fill="#FCD458" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <g stroke="#FFF8C8" stroke-width="1.35" opacity="0.76">
          <line x1="0" y1="-70" x2="0" y2="-33"/><line x1="0" y1="33" x2="0" y2="70"/>
          <line x1="-68" y1="0" x2="-33" y2="0"/><line x1="33" y1="0" x2="68" y2="0"/>
          <line x1="-48" y1="-48" x2="-22" y2="-22"/><line x1="22" y1="22" x2="48" y2="48"/>
          <line x1="48" y1="-48" x2="22" y2="-22"/><line x1="-22" y1="22" x2="-48" y2="48"/>
        </g>
        <circle cx="0" cy="0" r="31" fill="url(#{{id}}-sun-disc)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="24.5" fill="none" stroke="#FFFAD4" stroke-width="1.8" opacity="0.82"/>
        <circle cx="-8" cy="-8" r="10" fill="#FFFFFF" opacity="0.6"/>
      </g>

      ${cauldronHandlesMarkup('{{id}}-brass')}
    </g>

    <!-- Front sculpted cabriole lion-paw legs gripping lower cauldron belly -->
    ${cauldronCabrioleFeetMarkup('{{id}}-brass')}
  </g>`;
}

const potionVesselA: SvgAssetDef = {
  id: 'potion-kitchen-vessel-a',
  name: 'Midnight cauldron',
  ariaLabel: 'Midnight-blue enamelled cauldron decorated with a golden crescent moon, starry shimmer, mint liquid reflections, and brass feet',
  viewBox: '0 0 382 306',
  anchor: { x: 191, y: 299 },
  group: 'room-pair',
  body: buildMidnightCauldronBody(),
};

const potionVesselB: SvgAssetDef = {
  id: 'potion-kitchen-vessel-b',
  name: 'Copper sun cauldron',
  ariaLabel: 'Hammered antique copper cauldron embossed with a radiant golden sun medallion, warm cordial reflections, and brass feet',
  viewBox: '0 0 382 306',
  anchor: { x: 191, y: 299 },
  group: 'room-pair',
  body: buildCopperCauldronBody(),
};

/* ============================================================================
 * 4. PAIR 2: HERO APOTHECARY POTION FLASKS (slot x=752, y=230, w=92, h=136)
 *    Transparent dual-contrast glass rims stay crisp over ANY wall colour!
 * ========================================================================== */

const potionBottleA: SvgAssetDef = {
  id: 'potion-kitchen-bottle-a',
  name: 'Green crystal flask',
  ariaLabel: 'Faceted green crystal potion flask glowing with sparkling emerald-mint elixir and a diamond crystal stopper',
  viewBox: '0 0 180 260',
  anchor: { x: 90, y: 248 },
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-glass', [[0, '#F0FFF6', 0.62], [0.46, '#FFFFFF', 0.36], [1, '#A6DFC2', 0.56]], 0, 0, 1, 0.35)}
    ${linGrad('{{id}}-elixir', [[0, '#7EE89A'], [0.32, '#42A866'], [0.72, '#86DC6A'], [1, '#F6FF9C']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-caustic', [[0, '#FFFFC8', 0.9], [0.5, '#C8FA7A', 0.45], [1, '#C8FA7A', 0]], 0.5, 0.88, 0.46)}
    ${linGrad('{{id}}-stopper', [[0, '#F2FFF6'], [0.45, '#92E4AC'], [1, '#448C5E']], 0, 0, 1, 1)}
    ${linGrad('{{id}}-brass', [[0, '#8E5A14'], [0.42, '#FCE27C'], [0.75, '#D89A2C'], [1, '#784810']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-hex-clip">
      <polygon points="76,92 104,92 144,152 128,244 52,244 36,152"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(90, 248, 48, 8, 0.34)}

    <!-- Faceted translucent hexagonal crystal glass body -->
    <polygon points="76,92 104,92 144,152 128,244 52,244 36,152"
             fill="url(#{{id}}-glass)" stroke="#3D2B22" stroke-width="2.4"/>

    <g clip-path="url(#{{id}}-hex-clip)">
      <!-- Sparkling emerald-to-lime-gold magic elixir filling lower faceted chamber -->
      <polygon points="34,152 146,152 130,244 50,244" fill="url(#{{id}}-elixir)"/>
      <rect x="34" y="152" width="112" height="94" fill="url(#{{id}}-caustic)"/>
      <!-- Glowing crystal liquid meniscus plane -->
      <polygon points="38,152 66,144 114,144 142,152 114,160 66,160" fill="#F2FFF4" opacity="0.9" stroke="#4D9B64" stroke-width="1.2"/>
      <!-- Faceted internal crystalline planes -->
      <polygon points="76,92 64,152 72,244 52,244 36,152" fill="#FFFFFF" opacity="0.28"/>
      <polygon points="104,92 144,152 128,244 108,244 116,152" fill="#1D5632" opacity="0.26"/>
      <!-- Thick glowing crystal bottom refraction bar -->
      <polygon points="52,236 72,232 108,232 128,236 126,244 54,244" fill="#FFFFD8" opacity="0.68"/>
      <!-- Glowing sparkling potion bubbles & tiny stardust -->
      <g fill="#FFFFEE" opacity="0.92">
        <circle cx="76" cy="204" r="4.6"/><circle cx="104" cy="184" r="3.6"/>
        <circle cx="92" cy="170" r="2.8"/><circle cx="84" cy="222" r="3.4"/>
        <circle cx="110" cy="212" r="3.2"/><circle cx="64" cy="188" r="2.6"/>
        <circle cx="96" cy="196" r="2.1"/>
      </g>
    </g>

    <!-- Crisp facet bevel ridges & dual-contrast transparent glass rim -->
    <polyline points="76,92 64,152 72,244" fill="none" stroke="#FFFFFF" stroke-width="2.8" opacity="0.9"/>
    <polyline points="104,92 116,152 108,244" fill="none" stroke="#36744C" stroke-width="1.8" opacity="0.72"/>
    <line x1="36" y1="152" x2="64" y2="152" stroke="#FFFFFF" stroke-width="2" opacity="0.78"/>
    <polygon points="76,92 104,92 144,152 128,244 52,244 36,152" fill="none" stroke="#FFFDF6" stroke-width="1.5" opacity="0.68"/>
    <polygon points="76,92 104,92 144,152 128,244 52,244 36,152" fill="none" stroke="#3D2B22" stroke-width="2.4"/>

    <!-- Beveled brass neck collar & flared lip -->
    <rect x="70" y="76" width="40" height="16" rx="3.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
    <rect x="64" y="68" width="52" height="10" rx="4.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
    <line x1="70" y1="71.5" x2="110" y2="71.5" stroke="#FFF9D0" stroke-width="1.7" opacity="0.86"/>

    <!-- Faceted emerald diamond crystal stopper -->
    <polygon points="90,10 116,40 102,68 78,68 64,40" fill="url(#{{id}}-stopper)" stroke="#3D2B22" stroke-width="2.2"/>
    <polygon points="90,10 80,40 90,68 78,68 64,40" fill="#FFFFFF" opacity="0.4"/>
    <polyline points="90,10 80,40 90,68" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.92"/>
    <line x1="64" y1="40" x2="116" y2="40" stroke="#3B7A52" stroke-width="1.5" opacity="0.74"/>
  </g>`,
};

const potionBottleB: SvgAssetDef = {
  id: 'potion-kitchen-bottle-b',
  name: 'Amber flask',
  ariaLabel: 'Round transparent glass apothecary flask glowing with golden-amber honey potion and a cork stopper',
  viewBox: '0 0 180 260',
  anchor: { x: 90, y: 248 },
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-glass', [[0, '#FFFFFF', 0.66], [0.54, '#FFF8E6', 0.26], [0.88, '#E6C494', 0.4], [1, '#BA8E5A', 0.6]], 0.34, 0.3, 0.7)}
    ${radGrad('{{id}}-honey', [[0, '#FFFFCC'], [0.4, '#FEC43C'], [0.8, '#DE7E18'], [1, '#A44C0C']], 0.44, 0.56, 0.58)}
    <clipPath id="{{id}}-bulb-clip">
      <circle cx="90" cy="174" r="68"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(90, 248, 54, 8, 0.34)}

    <!-- Cork stopper with natural cork texture & bevel -->
    <polygon points="66,34 114,34 107,72 73,72" fill="#CE9256" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
    <ellipse cx="90" cy="34" rx="24" ry="5.5" fill="#E8B67C" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
    <g stroke="#8A5424" stroke-width="1.3" opacity="0.7">
      <line x1="74" y1="46" x2="104" y2="46"/><line x1="76" y1="58" x2="102" y2="58"/>
      <circle cx="82" cy="52" r="1.3" fill="#8A5424"/><circle cx="98" cy="42" r="1.2" fill="#8A5424"/>
    </g>

    <!-- Transparent flared glass rim & neck (legible over both dark indigo & warm honey walls) -->
    <rect x="72" y="76" width="36" height="34" fill="#FFFDF6" fill-opacity="0.34" stroke="#4D2F24" stroke-width="2.1"/>
    <rect x="62" y="66" width="56" height="12" rx="5.5" fill="#FFFDF4" fill-opacity="0.72" stroke="#4D2F24" stroke-width="2.1"/>
    <line x1="68" y1="70" x2="112" y2="70" stroke="#FFFFFF" stroke-width="2.1" opacity="0.9"/>
    <line x1="77" y1="80" x2="77" y2="108" stroke="#FFFFFF" stroke-width="2.6" opacity="0.8"/>

    <!-- Plump spherical glass flask body -->
    <circle cx="90" cy="174" r="71" fill="url(#{{id}}-glass)" stroke="#4D2F24" stroke-width="2.5"/>

    <g clip-path="url(#{{id}}-bulb-clip)">
      <!-- Glowing amber-gold honey cordial filling lower 65% -->
      <rect x="18" y="146" width="144" height="102" fill="url(#{{id}}-honey)"/>
      <!-- Luminous meniscus ring -->
      <ellipse cx="90" cy="146" rx="68" ry="12.5" fill="#FFF098" stroke="#D2821C" stroke-width="1.8"/>
      <ellipse cx="90" cy="145" rx="56" ry="7.5" fill="#FFFFE4" opacity="0.72"/>
      <!-- Sparkling golden bubbles -->
      <g fill="#FFFFE6" opacity="0.9">
        <circle cx="68" cy="198" r="4.8"/><circle cx="108" cy="184" r="3.8"/>
        <circle cx="94" cy="214" r="3.4"/><circle cx="120" cy="204" r="2.8"/>
        <circle cx="78" cy="176" r="2.5"/><circle cx="56" cy="210" r="2.8"/>
      </g>
      <!-- Thick luminous caustic golden refraction inside rounded glass base -->
      <path d="M40 222 Q90 250 140 222" fill="none" stroke="#FFFFD6" stroke-width="7.5" opacity="0.76"/>
      <path d="M52 232 Q90 248 128 232" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.7"/>
    </g>

    <!-- Dual-contrast inner luminous glass rim & outer ink line -->
    <circle cx="90" cy="174" r="68.5" fill="none" stroke="#FFFDF6" stroke-width="2" opacity="0.72"/>
    <circle cx="90" cy="174" r="71" fill="none" stroke="#4D2F24" stroke-width="2.5"/>
    <!-- Glossy curved window reflection highlights -->
    <path d="M44 136 C32 158 34 188 48 208" fill="none" stroke="#FFFFFF" stroke-width="6.8" opacity="0.82"/>
    <path d="M138 148 C146 164 146 184 138 200" fill="none" stroke="#FFF8DC" stroke-width="3.4" opacity="0.54"/>
  </g>`,
};

/* ============================================================================
 * 5. PAIR 3: OVERHEAD HANGING LANTERNS (slot x=620, y=66, w=168, h=218)
 * ========================================================================== */

const potionPendantA: SvgAssetDef = {
  id: 'potion-kitchen-pendant-a',
  name: 'Star pendant',
  ariaLabel: 'Hanging brass-framed spherical lantern with glowing golden star panels',
  viewBox: '0 0 200 262',
  anchor: { x: 100, y: 12 },
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-halo', [[0, '#FFFFE4', 0.74], [0.46, '#FFE068', 0.3], [1, '#FFE068', 0]], 0.5, 0.56, 0.48)}
    <!-- Warm frosted champagne-gold lantern glass glowing intensely from center -->
    ${radGrad('{{id}}-glass', [[0, '#FFFFF6'], [0.34, '#FFF2A2'], [0.7, '#F0CA6C'], [0.92, '#C88D36'], [1, '#98601C']], 0.5, 0.5, 0.54)}
    ${radGrad('{{id}}-core-glow', [[0, '#FFFFF8', 0.9], [0.48, '#FFD858', 0.46], [1, '#FFD858', 0]], 0.5, 0.5, 0.46)}
    ${linGrad('{{id}}-brass', [[0, '#78460C'], [0.3, '#FAD86C'], [0.68, '#D49226'], [1, '#643A0A']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-globe-clip">
      <circle cx="100" cy="150" r="73"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <circle cx="100" cy="150" r="96" fill="url(#{{id}}-halo)"/>

    <!-- Forged brass suspension chain links (top link at y=12 -> room y=78.4!) -->
    <g id="{{id}}-chain">
      <ellipse cx="100" cy="22" rx="6.5" ry="11" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.2"/>
      <ellipse cx="100" cy="22" rx="6.5" ry="11" fill="none" stroke="#ECC04C" stroke-width="2.6"/>
      <ellipse cx="100" cy="42" rx="6.5" ry="11" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.2"/>
      <ellipse cx="100" cy="42" rx="6.5" ry="11" fill="none" stroke="#ECC04C" stroke-width="2.6"/>
      <circle cx="100" cy="61" r="10.5" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.5"/>
      <circle cx="100" cy="61" r="10.5" fill="none" stroke="#F4CB5C" stroke-width="2.8"/>
    </g>

    <!-- Spherical glowing warm candlelit frosted-glass & brass-ribbed star lantern -->
    <g id="{{id}}-globe">
      <circle cx="100" cy="150" r="74" fill="url(#{{id}}-glass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>

      <g clip-path="url(#{{id}}-globe-clip)">
        <circle cx="100" cy="150" r="64" fill="url(#{{id}}-core-glow)"/>
        <!-- Radiant glowing golden stars in all 9 curved brass-framed frosted panels -->
        <path d="${handDrawnStarPath(100, 150, 24, 11, 0)}" fill="#FFFFFA" stroke="#D48E1C" stroke-width="1.6"/>
        <path d="${handDrawnStarPath(44, 150, 16, 7.5, -8)}" fill="#FFF8BE" stroke="#C27E1A" stroke-width="1.4"/>
        <path d="${handDrawnStarPath(156, 150, 16, 7.5, 8)}" fill="#FFF8BE" stroke="#C27E1A" stroke-width="1.4"/>
        <path d="${handDrawnStarPath(100, 102, 15, 7, 0)}" fill="#FFF8BE" stroke="#C27E1A" stroke-width="1.3"/>
        <path d="${handDrawnStarPath(58, 105, 12, 5.5, -12)}" fill="#FFEE9C" stroke="#BC7A18" stroke-width="1.2"/>
        <path d="${handDrawnStarPath(142, 105, 12, 5.5, 12)}" fill="#FFEE9C" stroke="#BC7A18" stroke-width="1.2"/>
        <path d="${handDrawnStarPath(100, 198, 15, 7, 0)}" fill="#FFF4AC" stroke="#C27E1A" stroke-width="1.3"/>
        <path d="${handDrawnStarPath(58, 195, 12, 5.5, 12)}" fill="#FFEA90" stroke="#BC7A18" stroke-width="1.2"/>
        <path d="${handDrawnStarPath(142, 195, 12, 5.5, -12)}" fill="#FFEA90" stroke="#BC7A18" stroke-width="1.2"/>

        <!-- Chunky antiqued brass meridian & latitude ribs -->
        <ellipse cx="100" cy="150" rx="34" ry="74" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="8.2"/>
        <ellipse cx="100" cy="150" rx="34" ry="74" fill="none" stroke="#E4AA34" stroke-width="4.4"/>
        <ellipse cx="100" cy="150" rx="34" ry="74" fill="none" stroke="#FFF4B8" stroke-width="1.2" opacity="0.62"/>
        <path d="M24 122 Q100 134 176 122" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="7.4"/>
        <path d="M24 122 Q100 134 176 122" fill="none" stroke="#E4AA34" stroke-width="3.8"/>
        <path d="M24 178 Q100 190 176 178" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="7.4"/>
        <path d="M24 178 Q100 190 176 178" fill="none" stroke="#E4AA34" stroke-width="3.8"/>
      </g>
      <circle cx="100" cy="150" r="74" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
      <circle cx="100" cy="150" r="71" fill="none" stroke="#F8D872" stroke-width="1.8" opacity="0.72"/>

      <!-- Sculpted stepped brass crown cap & bottom finial drop (finial bottom y=244 -> room y=280.3!) -->
      <path d="M74 79 C82 63 118 63 126 79 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <rect x="82" y="76" width="36" height="5.5" rx="2.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
      <path d="M80 222 C90 233 110 233 120 222 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <circle cx="100" cy="238" r="7.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    </g>
  </g>`,
};

const potionPendantB: SvgAssetDef = {
  id: 'potion-kitchen-pendant-b',
  name: 'Bee lantern',
  ariaLabel: 'Glowing golden skep beehive hanging lantern decorated with a detailed honeybee emblem',
  viewBox: '0 0 200 262',
  anchor: { x: 100, y: 12 },
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-halo', [[0, '#FFFFE4', 0.74], [0.46, '#FFD658', 0.3], [1, '#FFD658', 0]], 0.5, 0.56, 0.48)}
    ${linGrad('{{id}}-hive', [[0, '#AE5E10'], [0.22, '#F2B232'], [0.48, '#FFFFBE'], [0.76, '#EEAA2C'], [1, '#984E0C']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-core', [[0, '#FFFFEE', 0.74], [0.55, '#FFE670', 0.3], [1, '#FFE670', 0]], 0.5, 0.56, 0.48)}
    ${linGrad('{{id}}-brass', [[0, '#78460C'], [0.3, '#FAD86C'], [0.68, '#D49226'], [1, '#643A0A']], 0, 0, 1, 0)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <circle cx="100" cy="158" r="96" fill="url(#{{id}}-halo)"/>

    <!-- Forged brass suspension chain links (top link at y=12 -> room y=78.4!) -->
    <g id="{{id}}-chain">
      <ellipse cx="100" cy="22" rx="6.5" ry="11" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.2"/>
      <ellipse cx="100" cy="22" rx="6.5" ry="11" fill="none" stroke="#ECC04C" stroke-width="2.6"/>
      <ellipse cx="100" cy="42" rx="6.5" ry="11" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.2"/>
      <ellipse cx="100" cy="42" rx="6.5" ry="11" fill="none" stroke="#ECC04C" stroke-width="2.6"/>
      <circle cx="100" cy="61" r="10.5" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.5"/>
      <circle cx="100" cy="61" r="10.5" fill="none" stroke="#F4CB5C" stroke-width="2.8"/>
    </g>

    <!-- Plump glowing woven golden beehive skep coils (outer width 162 -> room x=620..762, bottom finial y=258 -> room y=292.5!) -->
    <g id="{{id}}-beehive">
      <rect x="62" y="76" width="76" height="23" rx="11.5" fill="url(#{{id}}-hive)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="42" y="97" width="116" height="27" rx="13.5" fill="url(#{{id}}-hive)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="25" y="122" width="150" height="29" rx="14.5" fill="url(#{{id}}-hive)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="19" y="149" width="162" height="32" rx="16" fill="url(#{{id}}-hive)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="27" y="179" width="146" height="29" rx="14.5" fill="url(#{{id}}-hive)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="46" y="206" width="108" height="26" rx="13" fill="url(#{{id}}-hive)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>

      <ellipse cx="100" cy="162" rx="70" ry="54" fill="url(#{{id}}-core)"/>

      <g stroke="#924C0C" stroke-width="1.7" opacity="0.58">
        <line x1="66" y1="97" x2="134" y2="97"/><line x1="46" y1="122" x2="154" y2="122"/>
        <line x1="29" y1="149" x2="171" y2="149"/><line x1="31" y1="179" x2="169" y2="179"/>
        <line x1="50" y1="206" x2="150" y2="206"/>
      </g>
      <g stroke="#A25810" stroke-width="1.35" opacity="0.5">
        <line x1="78" y1="78" x2="76" y2="96"/><line x1="100" y1="77" x2="100" y2="96"/><line x1="122" y1="78" x2="124" y2="96"/>
        <line x1="60" y1="99" x2="58" y2="121"/><line x1="86" y1="98" x2="85" y2="121"/><line x1="114" y1="98" x2="115" y2="121"/><line x1="140" y1="99" x2="142" y2="121"/>
        <line x1="46" y1="124" x2="44" y2="148"/><line x1="74" y1="123" x2="73" y2="148"/><line x1="126" y1="123" x2="127" y2="148"/><line x1="154" y1="124" x2="156" y2="148"/>
        <line x1="42" y1="151" x2="40" y2="178"/><line x1="158" y1="151" x2="160" y2="178"/>
        <line x1="52" y1="181" x2="50" y2="205"/><line x1="82" y1="180" x2="81" y2="205"/><line x1="118" y1="180" x2="119" y2="205"/><line x1="148" y1="181" x2="150" y2="205"/>
        <line x1="72" y1="208" x2="70" y2="230"/><line x1="100" y1="207" x2="100" y2="230"/><line x1="128" y1="208" x2="130" y2="230"/>
      </g>
      <g stroke="#FFFFEC" stroke-width="2.2" opacity="0.68">
        <line x1="76" y1="83" x2="124" y2="83"/><line x1="56" y1="106" x2="144" y2="106"/>
        <line x1="40" y1="132" x2="160" y2="132"/><line x1="34" y1="161" x2="166" y2="161"/>
        <line x1="44" y1="189" x2="156" y2="189"/><line x1="62" y1="215" x2="138" y2="215"/>
      </g>

      <!-- Sculpted top & bottom turned brass caps -->
      <path d="M74 78 C84 64 116 64 126 78 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <path d="M78 232 C88 244 112 244 122 232 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <circle cx="100" cy="250" r="8" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>

      <!-- Crisp dark-contoured jewel-like storybook honeybee (legible even at 375px phone!) -->
      <g transform="translate(100 161)">
        <ellipse cx="-22" cy="-6" rx="20" ry="8.5" transform="rotate(-14 -22 -6)" fill="#FFFDF6" fill-opacity="0.78" stroke="#361C0A" stroke-width="1.9"/>
        <ellipse cx="22" cy="-6" rx="20" ry="8.5" transform="rotate(14 22 -6)" fill="#FFFDF6" fill-opacity="0.78" stroke="#361C0A" stroke-width="1.9"/>
        <path d="M-8 -4 Q-20 -8 -34 -8 M8 -4 Q20 -8 34 -8" fill="none" stroke="#7A5226" stroke-width="1.15" opacity="0.75"/>
        <ellipse cx="-14" cy="6.5" rx="12" ry="5.6" transform="rotate(18 -14 6.5)" fill="#FFFDF6" fill-opacity="0.7" stroke="#361C0A" stroke-width="1.65"/>
        <ellipse cx="14" cy="6.5" rx="12" ry="5.6" transform="rotate(-18 14 6.5)" fill="#FFFDF6" fill-opacity="0.7" stroke="#361C0A" stroke-width="1.65"/>
        <path d="M0 -8 C8 -8 11 0 9.5 11 C8 19.5 3 26 0 28 C-3 26 -8 19.5 -9.5 11 C-11 0 -8 -8 0 -8 Z"
              fill="#F4B828" stroke="#361C0A" stroke-width="2.1"/>
        <line x1="-9" y1="2" x2="9" y2="2" stroke="#361C0A" stroke-width="3.2"/>
        <line x1="-9" y1="10.5" x2="9" y2="10.5" stroke="#361C0A" stroke-width="3.2"/>
        <line x1="-6.5" y1="18.5" x2="6.5" y2="18.5" stroke="#361C0A" stroke-width="2.6"/>
        <circle cx="0" cy="-12.5" r="6.4" fill="#361C0A"/>
        <path d="M-2.5 -18 C-5.5 -25 -10.5 -26 -12.5 -24 M2.5 -18 C5.5 -25 10.5 -26 12.5 -24" fill="none" stroke="#361C0A" stroke-width="1.8"/>
      </g>
    </g>
  </g>`,
};

/* ============================================================================
 * 6. SUPPORTING ASSETS (Stone Walls, Flagstones, Crystals, Shelf Bottles, Steam, Glow)
 * ========================================================================== */

const potionWallMoonwater: SvgAssetDef = {
  id: 'potion-kitchen-wall-moonwater',
  name: 'Plum stone apothecary wall',
  ariaLabel: 'Plum-violet cottage stone apothecary wall with carved stone archway, deep starry midnight alcove, and matching carved stone grimoire plinth',
  viewBox: '0 0 912 632',
  group: 'room-support',
  body: buildApothecaryWallBody('{{id}}', 'moonwater'),
};

const potionWallSunbeam: SvgAssetDef = {
  id: 'potion-kitchen-wall-sunbeam',
  name: 'Honey-amber & teal stone wall',
  ariaLabel: 'Mossy sage-teal stone apothecary wall with carved archway, warm glowing honey-amber alcove, and matching sage stone grimoire plinth',
  viewBox: '0 0 912 632',
  group: 'room-support',
  body: buildApothecaryWallBody('{{id}}', 'sunbeam'),
};

const potionFloorMoonwater: SvgAssetDef = {
  id: 'potion-kitchen-floor-moonwater',
  name: 'Lavender flagstone floor',
  ariaLabel: 'Plum-lavender cobbled apothecary stone flagstones glowing warmly beneath the cauldron',
  viewBox: '0 0 912 116',
  group: 'room-support',
  body: buildFlagstoneFloorBody('{{id}}', 'moonwater'),
};

const potionFloorSunbeam: SvgAssetDef = {
  id: 'potion-kitchen-floor-sunbeam',
  name: 'Sandstone hearth flagstones',
  ariaLabel: 'Warm honey-sandstone cobbled apothecary hearth flagstones glowing beneath the cauldron',
  viewBox: '0 0 912 116',
  group: 'room-support',
  body: buildFlagstoneFloorBody('{{id}}', 'sunbeam'),
};

const potionCrystalsLavender: SvgAssetDef = {
  id: 'potion-kitchen-crystals-lavender',
  name: 'Lavender amethyst crystals',
  ariaLabel: 'Glowing multifaceted amethyst-lavender crystal cluster seated on a leaf-carved sandstone pedestal',
  viewBox: '0 0 212 222',
  anchor: { x: 106, y: 206 },
  group: 'room-support',
  body: buildCrystalClusterBody('{{id}}', 'lavender'),
};

const potionCrystalsSunlight: SvgAssetDef = {
  id: 'potion-kitchen-crystals-sunlight',
  name: 'Sunlight citrine crystals',
  ariaLabel: 'Glowing golden-citrine crystal cluster seated on a leaf-carved sandstone pedestal',
  viewBox: '0 0 212 222',
  anchor: { x: 106, y: 206 },
  group: 'room-support',
  body: buildCrystalClusterBody('{{id}}', 'sunlight'),
};

const PASTEL_BOTTLES: readonly BottleSpec[] = [
  // Left upper shelf (baseY=318)
  { x: 118, baseY: 318, w: 38, h: 66, shape: 'square', liqTop: '#A4F5DE', liqMid: '#68CFAF', liqBot: '#E8F296', fillFrac: 0.65, glowColor: '#8CF0CE' },
  { x: 168, baseY: 318, w: 36, h: 90, shape: 'tall', liqTop: '#FFE496', liqMid: '#F4AF42', liqBot: '#E6843A', fillFrac: 0.58, glowColor: '#FFD678' },
  // Left lower shelf (baseY=448)
  { x: 108, baseY: 448, w: 34, h: 94, shape: 'tall', liqTop: '#F0DCFF', liqMid: '#C6A0E8', liqBot: '#F2DC96', fillFrac: 0.6, glowColor: '#DFC2FF' },
  { x: 146, baseY: 448, w: 54, h: 108, shape: 'round', liqTop: '#FFB8E0', liqMid: '#EE74BE', liqBot: '#C84E96', fillFrac: 0.68, glowColor: '#FF9CD6' },
  { x: 202, baseY: 448, w: 38, h: 74, shape: 'round', liqTop: '#FFEBC2', liqMid: '#F6B882', liqBot: '#E88A6C', fillFrac: 0.62, glowColor: '#FFD6A4' },
  // Mid-left alcove upper shelf (baseY=274)
  { x: 290, baseY: 274, w: 40, h: 64, shape: 'round', liqTop: '#EAD0FF', liqMid: '#B88AE8', liqBot: '#8E62C4', fillFrac: 0.64, glowColor: '#D6B2FF' },
  { x: 334, baseY: 274, w: 42, h: 88, shape: 'pear', liqTop: '#FFF2A8', liqMid: '#E6C258', liqBot: '#C89832', fillFrac: 0.56, glowColor: '#FFE888' },
  { x: 388, baseY: 274, w: 58, h: 112, shape: 'round', liqTop: '#FFC2EA', liqMid: '#EB70C4', liqBot: '#C4449A', fillFrac: 0.72, glowColor: '#FF9CE0' },
  // Mid-left alcove lower shelf (baseY=376)
  { x: 282, baseY: 376, w: 44, h: 76, shape: 'round', liqTop: '#E4CCFF', liqMid: '#AE82E4', liqBot: '#845EC0', fillFrac: 0.64, glowColor: '#CEAEFF' },
  { x: 338, baseY: 376, w: 42, h: 74, shape: 'round', liqTop: '#FFC2DC', liqMid: '#EC78B2', liqBot: '#C84E8A', fillFrac: 0.66, glowColor: '#FF9EC8' },
  // Right shelf flanking Pair 2 hero bottle slot (x=754..830 kept completely clear; baseY=366!)
  { x: 664, baseY: 366, w: 36, h: 64, shape: 'round', liqTop: '#F4C4F0', liqMid: '#D87CE0', liqBot: '#A852BA', fillFrac: 0.65, glowColor: '#E8A4F0' },
  { x: 706, baseY: 366, w: 46, h: 84, shape: 'round', liqTop: '#D4B8FF', liqMid: '#9872E6', liqBot: '#6C4EC0', fillFrac: 0.68, glowColor: '#BEA0FF' },
  { x: 836, baseY: 366, w: 46, h: 112, shape: 'tall', liqTop: '#FFE88A', liqMid: '#F4AE3C', liqBot: '#D67822', fillFrac: 0.72, glowColor: '#FFD674' },
];

const HONEY_BOTTLES: readonly BottleSpec[] = [
  // Left upper shelf (baseY=318)
  { x: 108, baseY: 318, w: 48, h: 72, shape: 'round', liqTop: '#FFF094', liqMid: '#F6B438', liqBot: '#D67C1A', fillFrac: 0.66, glowColor: '#FFD868' },
  { x: 162, baseY: 318, w: 38, h: 98, shape: 'pear', liqTop: '#FFF6AC', liqMid: '#FAD04E', liqBot: '#DF8E22', fillFrac: 0.62, glowColor: '#FFE47A' },
  // Left lower shelf (baseY=448)
  { x: 96, baseY: 448, w: 38, h: 96, shape: 'tall', liqTop: '#FFF2A0', liqMid: '#F4B63A', liqBot: '#CE781A', fillFrac: 0.68, glowColor: '#FFD66C' },
  { x: 140, baseY: 448, w: 56, h: 106, shape: 'round', liqTop: '#FFF6B2', liqMid: '#F8C642', liqBot: '#D6841C', fillFrac: 0.7, glowColor: '#FFE278' },
  { x: 202, baseY: 448, w: 38, h: 72, shape: 'round', liqTop: '#FFE88A', liqMid: '#EC9E2C', liqBot: '#C46816', fillFrac: 0.65, glowColor: '#FFCE62' },
  // Mid-left alcove upper shelf (baseY=274)
  { x: 274, baseY: 274, w: 28, h: 32, shape: 'round', liqTop: '#FFF094', liqMid: '#EEAE34', liqBot: '#C47218', fillFrac: 0.68, glowColor: '#FFD464' },
  { x: 306, baseY: 274, w: 46, h: 76, shape: 'pear', liqTop: '#FFF6AC', liqMid: '#F8C440', liqBot: '#D4801A', fillFrac: 0.64, glowColor: '#FFE076' },
  { x: 364, baseY: 274, w: 48, h: 98, shape: 'tall', liqTop: '#FFF8BA', liqMid: '#FAD04C', liqBot: '#DC8A20', fillFrac: 0.7, glowColor: '#FFE684' },
  // Mid-left alcove lower shelf (baseY=376)
  { x: 272, baseY: 376, w: 54, h: 86, shape: 'round', liqTop: '#FFF4A8', liqMid: '#F8C242', liqBot: '#D47E1A', fillFrac: 0.68, glowColor: '#FFE074' },
  { x: 332, baseY: 376, w: 48, h: 76, shape: 'round', liqTop: '#FFBA88', liqMid: '#E66844', liqBot: '#BA3A24', fillFrac: 0.66, glowColor: '#FF9870' },
  // Right shelf flanking Pair 2 hero bottle slot (x=754..830 kept completely clear; baseY=366!)
  { x: 688, baseY: 366, w: 48, h: 86, shape: 'round', liqTop: '#FFB282', liqMid: '#DE583E', liqBot: '#AD2E1E', fillFrac: 0.68, glowColor: '#FF926C' },
  { x: 836, baseY: 366, w: 58, h: 108, shape: 'tall', liqTop: '#FFF2A0', liqMid: '#F6B638', liqBot: '#D27818', fillFrac: 0.72, glowColor: '#FFD86A' },
];

const potionBottlesPastel: SvgAssetDef = {
  id: 'potion-kitchen-bottles-pastel',
  name: 'Pastel moonwater apothecary flasks',
  ariaLabel: 'Glowing translucent pastel pink, lavender, aqua, and golden apothecary bottles arranged on the stone shelves',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${bottleDefs(PASTEL_BOTTLES)}
  </defs>
  <g id="{{id}}-shelf-collection" stroke-linecap="round" stroke-linejoin="round">
    ${PASTEL_BOTTLES.map((b, i) => glassApothecaryBottle(b, i)).join('')}
  </g>`,
};

const potionBottlesHoney: SvgAssetDef = {
  id: 'potion-kitchen-bottles-honey',
  name: 'Honey cordial apothecary bottles',
  ariaLabel: 'Warm glowing translucent golden honey, apricot, and ruby cordial flasks arranged along the stone shelves',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${bottleDefs(HONEY_BOTTLES)}
  </defs>
  <g id="{{id}}-shelf-collection" stroke-linecap="round" stroke-linejoin="round">
    ${HONEY_BOTTLES.map((b, i) => glassApothecaryBottle(b, i)).join('')}
  </g>`,
};

const potionSteamMint: SvgAssetDef = {
  id: 'potion-kitchen-steam-mint',
  name: 'Mint moonwater vapour',
  ariaLabel: 'Swirling luminous mint-emerald magical steam curls rising from the cauldron mouth and lighting the alcove',
  viewBox: '0 0 330 332',
  anchor: { x: 165, y: 330 },
  group: 'room-support',
  body: `
  <defs>
    <filter id="{{id}}-haze-blur" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="{{id}}-feather-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5"/></filter>
    <filter id="{{id}}-wisp-blur" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="1.6"/></filter>
    ${radGrad('{{id}}-bloom', [[0, '#C8FFE4', 0.62], [0.46, '#7EF0C8', 0.28], [1, '#7EF0C8', 0]], 0.5, 0.72, 0.5)}
    ${linGrad('{{id}}-mist-outer', [[0, '#E8FFF4', 0.92], [0.35, '#98F6CE', 0.68], [0.76, '#6ADAB8', 0.36], [1, '#58C4B0', 0]], 0, 1, 0, 0)}
    ${linGrad('{{id}}-mist-core', [[0, '#FFFFFF', 0.95], [0.4, '#DCFFEE', 0.78], [0.8, '#A6F6D8', 0.36], [1, '#A6F6D8', 0]], 0, 1, 0, 0)}
    ${linGrad('{{id}}-strand-fade', [[0, '#FFFFFF', 0.88], [0.65, '#E4FFF4', 0.68], [0.92, '#B6FAD8', 0.28], [1, '#B6FAD8', 0]], 0, 1, 0, 0)}
  </defs>
  <g id="{{id}}-steam-ribbons" stroke-linecap="round" stroke-linejoin="round">
    <!-- Wide velvety local mint vapour radiance lighting alcove stones & bottles behind -->
    <ellipse cx="165" cy="218" rx="144" ry="136" fill="url(#{{id}}-bloom)" filter="url(#{{id}}-haze-blur)"/>
    <!-- Luminous churning mist pooling directly on cauldron liquid mouth (y=320..330) -->
    <ellipse cx="165" cy="326" rx="108" ry="14" fill="#DCFFF0" opacity="0.82" filter="url(#{{id}}-feather-blur)"/>
    <ellipse cx="165" cy="326" rx="76" ry="8.5" fill="#FFFFFF" opacity="0.72" filter="url(#{{id}}-wisp-blur)"/>

    <!-- Feathery outer billowing S-curve mint vapour halo (soft blurred edges!) -->
    <g filter="url(#{{id}}-feather-blur)" opacity="0.78">
      <path d="M132 328 C84 298 68 250 112 214 C154 180 228 176 218 134 C208 94 128 102 128 66 C128 36 178 24 202 12 C232 28 228 62 188 78 C154 92 194 102 238 124 C276 144 268 192 212 226 C174 248 184 290 214 328 Z"
            fill="url(#{{id}}-mist-outer)"/>
    </g>

    <!-- Lush mid-layer translucent billowing vapour swirls -->
    <g filter="url(#{{id}}-wisp-blur)">
      <path d="M148 326 C100 292 78 248 116 210 C150 176 214 172 208 134 C202 100 132 102 126 66 C122 40 162 24 190 16 C158 38 158 64 196 86 C244 114 252 166 196 204 C152 234 152 278 194 326 Z"
            fill="url(#{{id}}-mist-core)" opacity="0.82"/>
      <!-- Soft curled left vapour eddy puff -->
      <path d="M136 312 C94 282 72 242 104 210 C128 186 164 198 154 224 C146 244 118 240 116 220"
            fill="none" stroke="url(#{{id}}-mist-core)" stroke-width="14" opacity="0.62"/>
      <!-- Delicate luminous internal gossamer filigree strands fading softly into air -->
      <path d="M158 326 C122 288 104 248 144 214 C188 178 240 158 220 124 C200 92 142 90 148 56 C154 34 184 22 206 16"
            fill="none" stroke="url(#{{id}}-strand-fade)" stroke-width="5.6" opacity="0.86"/>
      <path d="M178 326 C152 288 148 256 188 224 C230 190 256 160 232 128 C214 104 176 94 172 68"
            fill="none" stroke="url(#{{id}}-strand-fade)" stroke-width="3.6" opacity="0.72"/>
      <path d="M142 322 C104 282 96 240 134 204 C168 172 200 148 180 114 C166 90 134 84 138 58"
            fill="none" stroke="url(#{{id}}-strand-fade)" stroke-width="3" opacity="0.66"/>
    </g>
  </g>`,
};

const potionSteamApricot: SvgAssetDef = {
  id: 'potion-kitchen-steam-apricot',
  name: 'Golden sunbeam steam',
  ariaLabel: 'Swirling warm apricot and honey-gold magical steam curls rising from the cauldron and warming the alcove',
  viewBox: '0 0 330 332',
  anchor: { x: 165, y: 330 },
  group: 'room-support',
  body: `
  <defs>
    <filter id="{{id}}-haze-blur" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="{{id}}-feather-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5"/></filter>
    <filter id="{{id}}-wisp-blur" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="1.6"/></filter>
    ${radGrad('{{id}}-bloom', [[0, '#FFF4B2', 0.66], [0.46, '#FFC062', 0.3], [1, '#FFC062', 0]], 0.5, 0.72, 0.5)}
    ${linGrad('{{id}}-mist-outer', [[0, '#FFFAD8', 0.94], [0.36, '#FFCA72', 0.72], [0.74, '#F6A056', 0.44], [1, '#E8864E', 0.08]], 0, 1, 0, 0)}
    ${linGrad('{{id}}-mist-core', [[0, '#FFFFFF', 0.96], [0.42, '#FFF2C0', 0.82], [0.82, '#FFD284', 0.48], [1, '#FFD284', 0.1]], 0, 1, 0, 0)}
    ${linGrad('{{id}}-strand-fade', [[0, '#FFFFFF', 0.9], [0.68, '#FFF4CC', 0.76], [0.92, '#FFD28A', 0.42], [1, '#FFD28A', 0.06]], 0, 1, 0, 0)}
  </defs>
  <g id="{{id}}-steam-ribbons" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="165" cy="218" rx="146" ry="138" fill="url(#{{id}}-bloom)" filter="url(#{{id}}-haze-blur)"/>
    <ellipse cx="165" cy="326" rx="108" ry="14" fill="#FFF8C8" opacity="0.86" filter="url(#{{id}}-feather-blur)"/>
    <ellipse cx="165" cy="326" rx="76" ry="8.5" fill="#FFFFFF" opacity="0.78" filter="url(#{{id}}-wisp-blur)"/>

    <!-- Feathery outer golden honey-apricot double-volute plume (matches 08-Potion-Kitchen.png Look B!) -->
    <g filter="url(#{{id}}-feather-blur)" opacity="0.82">
      <path d="M134 328 C84 302 58 254 96 218 C132 184 196 196 194 236 C192 266 154 270 146 244 C138 214 184 196 218 168 C256 138 238 98 184 96 C132 94 120 62 152 34 C178 10 156 -2 126 10 C104 18 106 38 124 38 C110 26 128 12 154 18 C188 26 202 62 168 88 C138 110 212 100 248 130 C282 158 264 210 210 244 C178 264 182 296 214 328 Z"
            fill="url(#{{id}}-mist-outer)"/>
    </g>

    <!-- Lush translucent golden ribbons + spiral eddies -->
    <g filter="url(#{{id}}-wisp-blur)">
      <path d="M154 326 C106 296 80 252 114 218 C144 188 184 202 182 234 C180 256 154 258 152 238 C150 210 194 190 222 162 C248 136 226 104 178 102 C132 100 124 68 156 38 C176 20 162 6 134 12 C116 16 116 32 128 34"
            fill="none" stroke="url(#{{id}}-mist-core)" stroke-width="18" opacity="0.82"/>
      <!-- Delicate incandescent filigree steam strands -->
      <path d="M164 326 C128 294 106 254 136 224 C164 196 214 176 230 148 C246 120 212 104 170 100 C130 96 130 66 160 36 C174 22 162 12 140 14"
            fill="none" stroke="url(#{{id}}-strand-fade)" stroke-width="5.6" opacity="0.88"/>
      <path d="M180 326 C164 290 176 260 210 232 C242 204 258 168 238 138"
            fill="none" stroke="url(#{{id}}-strand-fade)" stroke-width="3.6" opacity="0.72"/>
      <path d="M138 322 C96 292 84 252 112 222 C136 196 168 208 168 234 C168 246 156 248 152 236"
            fill="none" stroke="url(#{{id}}-strand-fade)" stroke-width="3.2" opacity="0.72"/>
    </g>
  </g>`,
};

const potionGlowMoonwater: SvgAssetDef = {
  id: 'potion-kitchen-glow-moonwater',
  name: 'Moonwater arcane shimmer',
  ariaLabel: 'Soft mint-green cauldron glow, golden lantern halo, alcove light bounce, and floating arcane sparkles',
  viewBox: '0 0 680 480',
  anchor: { x: 340, y: 240 },
  group: 'room-support',
  body: `
  <defs>
    <filter id="{{id}}-soft-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
    ${radGrad('{{id}}-mint-aura', [[0, '#BAFFE4', 0.5], [0.48, '#7AE8C2', 0.22], [1, '#7AE8C2', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-lantern-aura', [[0, '#FFF8C4', 0.54], [0.48, '#FFE072', 0.22], [0.88, '#FFE072', 0], [1, '#FFE072', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-bottle-kiss', [[0, '#B6FCE0', 0.24], [1, '#B6FCE0', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g id="{{id}}-glow-layer" pointer-events="none">
    <!-- Local mint glow lighting cauldron mouth, recessed alcove arch, and adjacent shelf bottles -->
    <ellipse cx="336" cy="296" rx="238" ry="158" fill="url(#{{id}}-mint-aura)" filter="url(#{{id}}-soft-glow)"/>
    <ellipse cx="212" cy="238" rx="92" ry="72" fill="url(#{{id}}-bottle-kiss)"/>
    <ellipse cx="478" cy="248" rx="96" ry="66" fill="url(#{{id}}-bottle-kiss)"/>
    <circle cx="511" cy="122" r="126" fill="url(#{{id}}-lantern-aura)" filter="url(#{{id}}-soft-glow)"/>
    <!-- Crisp floating 4-point arcane sparkles & glowing dust motes -->
    <path d="${sparkleGlintPath(236, 266, 11)}" fill="#F4FFFA" stroke="#5BC09A" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(366, 154, 10)}" fill="#F4FFFA" stroke="#5BC09A" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(402, 244, 12)}" fill="#F4FFFA" stroke="#5BC09A" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(452, 286, 10)}" fill="#FFF8D4" stroke="#C8942E" stroke-width="0.85"/>
    <path d="${sparkleGlintPath(324, 62, 10)}" fill="#F4FFFA" stroke="#5BC09A" stroke-width="0.85"/>
    <path d="${sparkleGlintPath(142, 344, 7.5)}" fill="#FFF6C4" stroke="#C8942E" stroke-width="0.8"/>
    <path d="${sparkleGlintPath(292, 198, 8)}" fill="#F4FFFA" stroke="#5BC09A" stroke-width="0.8"/>
    <g fill="#FFFFFF" opacity="0.88">
      <circle cx="284" cy="194" r="3"/><circle cx="388" cy="122" r="2.6"/>
      <circle cx="436" cy="198" r="2.8"/><circle cx="268" cy="304" r="3.2"/>
      <circle cx="424" cy="322" r="2.8"/><circle cx="322" cy="222" r="2.4"/>
      <circle cx="364" cy="308" r="3"/><circle cx="292" cy="96" r="2.2"/>
      <circle cx="256" cy="154" r="2.1"/><circle cx="412" cy="166" r="2.3"/>
    </g>
  </g>`,
};

const potionGlowSunbeam: SvgAssetDef = {
  id: 'potion-kitchen-glow-sunbeam',
  name: 'Sunbeam cordial radiance',
  ariaLabel: 'Warm golden cauldron radiance, honey lantern halo, warm alcove bounce, and floating sunlit sparkles',
  viewBox: '0 0 680 480',
  anchor: { x: 340, y: 240 },
  group: 'room-support',
  body: `
  <defs>
    <filter id="{{id}}-soft-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
    ${radGrad('{{id}}-gold-aura', [[0, '#FFF6AC', 0.52], [0.48, '#FFBA5C', 0.22], [1, '#FFBA5C', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-lantern-aura', [[0, '#FFF8C4', 0.56], [0.48, '#FFD060', 0.22], [0.88, '#FFD060', 0], [1, '#FFD060', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-bottle-kiss', [[0, '#FFE896', 0.26], [1, '#FFE896', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g id="{{id}}-glow-layer" pointer-events="none">
    <ellipse cx="336" cy="296" rx="238" ry="158" fill="url(#{{id}}-gold-aura)" filter="url(#{{id}}-soft-glow)"/>
    <ellipse cx="212" cy="238" rx="92" ry="72" fill="url(#{{id}}-bottle-kiss)"/>
    <ellipse cx="478" cy="248" rx="96" ry="66" fill="url(#{{id}}-bottle-kiss)"/>
    <circle cx="511" cy="122" r="126" fill="url(#{{id}}-lantern-aura)" filter="url(#{{id}}-soft-glow)"/>
    <path d="${sparkleGlintPath(236, 266, 11)}" fill="#FFFEE4" stroke="#D88E2A" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(366, 154, 10)}" fill="#FFFEE4" stroke="#D88E2A" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(402, 244, 12)}" fill="#FFFEE4" stroke="#D88E2A" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(452, 286, 10)}" fill="#FFFEE4" stroke="#D88E2A" stroke-width="0.85"/>
    <path d="${sparkleGlintPath(388, 66, 9)}" fill="#FFFEE4" stroke="#D88E2A" stroke-width="0.85"/>
    <path d="${sparkleGlintPath(142, 344, 7.5)}" fill="#FFF6C4" stroke="#D88E2A" stroke-width="0.8"/>
    <path d="${sparkleGlintPath(292, 198, 8)}" fill="#FFFEE4" stroke="#D88E2A" stroke-width="0.8"/>
    <g fill="#FFFDF2" opacity="0.9">
      <circle cx="284" cy="194" r="3"/><circle cx="388" cy="122" r="2.6"/>
      <circle cx="436" cy="198" r="2.8"/><circle cx="268" cy="304" r="3.2"/>
      <circle cx="424" cy="322" r="2.8"/><circle cx="322" cy="222" r="2.4"/>
      <circle cx="364" cy="308" r="3"/><circle cx="292" cy="96" r="2.2"/>
      <circle cx="256" cy="154" r="2.1"/><circle cx="412" cy="166" r="2.3"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 7. ROOM DEFINITION, CALIBRATED SLOTS & CATALOGUE METADATA
 * ========================================================================== */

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
      x: 44,
      y: 48,
      width: 912,
      height: 632,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 488, y: 150 },
    },
    {
      slotId: 'floor',
      label: 'Flagstones',
      slotType: 'floor',
      x: 44,
      y: 651,
      width: 912,
      height: 109,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 860, y: 710 },
    },
    {
      slotId: 'crystals',
      label: 'Crystal cluster',
      slotType: 'plant',
      x: 88,
      y: 484,
      width: 212,
      height: 222,
      zIndex: 42,
      editable: true,
      acceptsSharedTypes: ['plant', 'tabletop'],
      hotspot: { x: 194, y: 592 },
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
      hotspot: { x: 344, y: 246 },
    },
    {
      slotId: 'vessel',
      label: 'Cauldron',
      slotType: 'furniture',
      x: 329,
      y: 406,
      width: 382,
      height: 306,
      zIndex: 50,
      editable: true,
      hotspot: { x: 520, y: 562 },
    },
    {
      slotId: 'bottle',
      label: 'Potion flask',
      slotType: 'tabletop',
      x: 744,
      y: 242,
      width: 92,
      height: 132,
      zIndex: 56,
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 790, y: 304 },
    },
    {
      slotId: 'pendant',
      label: 'Hanging lantern',
      slotType: 'lamp',
      x: 604,
      y: 68,
      width: 174,
      height: 228,
      zIndex: 68,
      editable: true,
      acceptsSharedTypes: ['lamp'],
      hotspot: { x: 691, y: 186 },
    },
    {
      slotId: 'steam',
      label: 'Cauldron steam',
      slotType: 'feature',
      x: 355,
      y: 108,
      width: 330,
      height: 332,
      zIndex: 86,
      editable: true,
      hotspot: { x: 520, y: 280 },
    },
    {
      slotId: 'ambient',
      label: 'Magical glow',
      slotType: 'ambient',
      x: 180,
      y: 80,
      width: 680,
      height: 480,
      zIndex: 88,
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
