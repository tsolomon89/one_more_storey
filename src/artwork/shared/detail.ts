import type { DesignCollection, PriceTier, ShopCategory, SlotType, SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  contactShadowEllipse,
  foreshortenedBraidedRugMarkup,
  handDrawnStarPath,
  handDrawnStrawberryMarkup,
  linGrad,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  seededRng,
  sparkleGlintPath,
  velvetToothPattern,
  wavyOakPictureFrameMarkup,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

export interface SharedShopItemSpec {
  asset: SvgAssetDef;
  slotType: SlotType;
  category: ShopCategory;
  tier: PriceTier;
  starter: boolean;
  freeStarterAlt: boolean;
  collections: DesignCollection[];
  crossRoomCompatible: boolean;
}

function buildStorybookStrawberryWallBody(): string {
  const r = seededRng(701);
  const berries: string[] = [];
  for (let row = 0; row < 11; row += 1) {
    const baseY = 84 + row * 48;
    const stagger = (row % 2) * 34;
    for (let col = 0; col < 14; col += 1) {
      const x = 62 + stagger + col * 68 + (r() - 0.5) * 14;
      const y = baseY + (r() - 0.5) * 14;
      if (x < 54 || x > 946 || y < 80 || y > 578) continue;
      const sc = round2(0.52 + r() * 0.15);
      const rot = round2((r() - 0.5) * 16);
      const op = y < 110 ? round2(0.8 + r() * 0.12) : round2(0.86 + r() * 0.12);
      berries.push(
        `<use href="#{{id}}-berry" transform="translate(${round2(x)} ${round2(y)}) rotate(${rot}) scale(${sc})" opacity="${op}"/>`,
      );
    }
  }
  return `
  <defs>
    ${linGrad('{{id}}-bg', [[0, '#EAB65D'], [0.24, '#F6CB77'], [0.64, '#FCDD92'], [1, '#E6B25E']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-glow-center', [[0, '#FFF5C4', 0.62], [0.54, '#FCE29B', 0.28], [1, '#E2A64F', 0]], 0.48, 0.46, 0.54)}
    ${radGrad('{{id}}-mottle-a', [[0, '#CC8838', 0.18], [1, '#CC8838', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-mottle-b', [[0, '#FFF7D2', 0.36], [1, '#FFF7D2', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-top-shade', [[0, '#8A4E1A', 0.18], [0.55, '#B06E2C', 0.05], [1, '#B06E2C', 0]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-berry-grad', [[0, '#FF8F57'], [0.36, '#E24529'], [0.78, '#B62518'], [1, '#841911']], 0.38, 0.28, 0.72)}
    ${paperToothPattern('{{id}}-paper', '#FFF6D4', '#9A5B20', 512, 0.2, 0.14)}
    <g id="{{id}}-berry">
      ${handDrawnStrawberryMarkup({ bodyFill: 'url(#{{id}}-berry-grad)', stroke: '#7D2216', strokeWidth: 1.05, detailed: false })}
    </g>
  </defs>
  <g id="{{id}}-ochre-wash">
    <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-bg)"/>
    <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-glow-center)"/>
    <ellipse cx="180" cy="180" rx="220" ry="150" fill="url(#{{id}}-mottle-a)"/>
    <ellipse cx="640" cy="140" rx="260" ry="140" fill="url(#{{id}}-mottle-a)"/>
    <ellipse cx="470" cy="360" rx="260" ry="190" fill="url(#{{id}}-mottle-b)"/>
    <ellipse cx="320" cy="480" rx="210" ry="130" fill="url(#{{id}}-mottle-a)" opacity="0.65"/>
    <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-paper)"/>
  </g>
  <g id="{{id}}-strawberry-motifs">
    ${berries.join('\n    ')}
  </g>
  <g id="{{id}}-corner-shading">
    <rect x="40" y="44" width="920" height="114" fill="url(#{{id}}-top-shade)"/>
    <rect x="40" y="538" width="920" height="48" fill="#8C4F1C" opacity="0.12"/>
  </g>`;
}

function buildStorybookStarWallBody(): string {
  const heroStars: ReadonlyArray<readonly [number, number, number, number]> = [
    [336, 134, 17, -10], [292, 92, 9, 8], [398, 96, 11, -6], [516, 102, 10, 12],
    [608, 92, 14, -8], [678, 88, 10, 15], [768, 96, 12, -12], [872, 108, 11, 7],
    [66, 260, 10, -8], [62, 344, 11, 14], [70, 422, 9, -6], [76, 488, 11, 10], [82, 548, 12, -12],
    [354, 198, 10, 12], [326, 258, 9, -8], [454, 318, 15, -14], [520, 304, 9, 6],
    [594, 312, 16, 11], [634, 240, 10, -10], [628, 154, 11, 8], [386, 156, 9, 10],
    [408, 376, 14, -9], [442, 434, 10, 12], [624, 356, 10, -7], [608, 412, 12, 14],
    [630, 470, 10, -6], [428, 496, 10, 8], [468, 534, 9, -11], [626, 542, 11, 9],
    [466, 374, 8.5, 16], [566, 350, 9.5, -12], [584, 466, 8.5, 8], [488, 464, 9, -9],
    [186, 514, 11, 6], [286, 496, 12, -10], [362, 540, 10, 14], [556, 548, 11, -8],
    [714, 212, 13, 10], [818, 224, 11, -12], [906, 260, 10, 8],
    [742, 346, 14, -6], [852, 368, 11, 12], [728, 474, 12, -10], [866, 492, 13, 6],
  ];
  const starEls = heroStars.map(([x, y, rad, rot]) => {
    const d = handDrawnStarPath(x, y, rad, rad * 0.48, rot);
    const op = y < 115 ? 0.85 : 0.94;
    return `<path d="${d}" fill="url(#{{id}}-gold)" stroke="#8F6120" stroke-width="1.15" opacity="${op}"/>`;
  });
  const r = seededRng(809);
  const dust: string[] = [];
  for (let i = 0; i < 62; i += 1) {
    const x = round2(60 + r() * 880);
    const y = round2(76 + r() * 498);
    if (i % 3 === 0) {
      const sr = round2(3.2 + r() * 2.8);
      dust.push(`<path d="${sparkleGlintPath(x, y, sr)}" fill="#FCE694" opacity="${round2(0.55 + r() * 0.35)}"/>`);
    } else {
      const cr = round2(1.4 + r() * 1.6);
      dust.push(`<circle cx="${x}" cy="${y}" r="${cr}" fill="#FFF0B0" opacity="${round2(0.45 + r() * 0.4)}"/>`);
    }
  }
  return `
  <defs>
    ${linGrad('{{id}}-bg', [[0, '#555883'], [0.26, '#6E72A0'], [0.64, '#7E82B0'], [1, '#5D618D']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-glow-center', [[0, '#9DA1CC', 0.48], [0.54, '#7E82AF', 0.16], [1, '#454872', 0.22]], 0.5, 0.44, 0.56)}
    ${radGrad('{{id}}-mottle-dark', [[0, '#3C3F69', 0.28], [1, '#3C3F69', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-mottle-light', [[0, '#B5B8DE', 0.25], [1, '#B5B8DE', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-top-shade', [[0, '#2E3058', 0.26], [0.5, '#414470', 0.08], [1, '#414470', 0]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-gold', [[0, '#FFF8C8'], [0.45, '#FCD969'], [0.88, '#E4A838'], [1, '#C58420']], 0.36, 0.32, 0.72)}
    ${paperToothPattern('{{id}}-paper', '#C7CAEA', '#2E3158', 613, 0.14, 0.12)}
  </defs>
  <g id="{{id}}-violet-wash">
    <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-bg)"/>
    <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-glow-center)"/>
    <ellipse cx="190" cy="170" rx="220" ry="150" fill="url(#{{id}}-mottle-dark)"/>
    <ellipse cx="720" cy="150" rx="260" ry="140" fill="url(#{{id}}-mottle-dark)"/>
    <ellipse cx="480" cy="360" rx="260" ry="180" fill="url(#{{id}}-mottle-light)"/>
    <ellipse cx="300" cy="480" rx="200" ry="120" fill="url(#{{id}}-mottle-dark)" opacity="0.6"/>
    <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-paper)"/>
  </g>
  <g id="{{id}}-star-scatter">
    ${dust.join('\n    ')}
    ${starEls.join('\n    ')}
  </g>
  <g id="{{id}}-star-shading">
    <rect x="40" y="44" width="920" height="146" fill="url(#{{id}}-top-shade)"/>
    <rect x="40" y="534" width="920" height="52" fill="#2A2D54" opacity="0.24"/>
  </g>`;
}

function buildStorybookBotanicalFrameBody(): string {
  const artDefs = `
    ${radGrad('{{id}}-paper', [[0, '#FFFDF4'], [0.62, '#FAF0D6'], [1, '#ECDCBA']], 0.45, 0.35, 0.78)}
    ${radGrad('{{id}}-berry-grad', [[0, '#FF8D55'], [0.35, '#E44329'], [0.78, '#B62317'], [1, '#841811']], 0.36, 0.28, 0.72)}
    ${paperToothPattern('{{id}}-tooth', '#FFF8DC', '#A67A44', 1553, 0.22, 0.14)}`;
  const artContent = `
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-paper)"/>
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-tooth)"/>
    <rect x="36" y="34" width="130" height="104" fill="none" stroke="#C59858" stroke-width="0.9" opacity="0.5"/>
    <path d="M84 56 C98 70 116 64 134 56 M94 64 C88 80 86 92 88 102 M116 63 C124 72 130 82 132 90"
          fill="none" stroke="#4D6821" stroke-width="2.1"/>
    <g transform="translate(88 64) rotate(-142) scale(1.28)">${pointedLeafMarkup(28, 17, '#7D9E34', '#42561B')}</g>
    <g transform="translate(96 61) rotate(-52) scale(1.06)">${pointedLeafMarkup(24, 15, '#97B742', '#42561B')}</g>
    <g transform="translate(86 68) rotate(148) scale(1.16)">${pointedLeafMarkup(25, 14, '#6A8B2C', '#42561B')}</g>
    <g transform="translate(122 64) rotate(-18) scale(0.88)">${pointedLeafMarkup(22, 12, '#8CAE39', '#42561B')}</g>
    <g transform="translate(136 53)">
      <ellipse cx="0" cy="-7" rx="4.5" ry="5.5" fill="#FFFDF4" stroke="#8A6C3C" stroke-width="1"/>
      <ellipse cx="6.8" cy="-2.2" rx="4.5" ry="5.5" transform="rotate(72 6.8 -2.2)" fill="#FFFDF4" stroke="#8A6C3C" stroke-width="1"/>
      <ellipse cx="4.2" cy="5.8" rx="4.5" ry="5.5" transform="rotate(144 4.2 5.8)" fill="#FFFDF4" stroke="#8A6C3C" stroke-width="1"/>
      <ellipse cx="-4.2" cy="5.8" rx="4.5" ry="5.5" transform="rotate(216 -4.2 5.8)" fill="#FFFDF4" stroke="#8A6C3C" stroke-width="1"/>
      <ellipse cx="-6.8" cy="-2.2" rx="4.5" ry="5.5" transform="rotate(288 -6.8 -2.2)" fill="#FFFDF4" stroke="#8A6C3C" stroke-width="1"/>
      <circle cx="0" cy="0" r="3.8" fill="#F5C544" stroke="#9A6818" stroke-width="0.9"/>
    </g>
    <g transform="translate(88 106) rotate(4) scale(1.52)">
      ${handDrawnStrawberryMarkup({ bodyFill: 'url(#{{id}}-berry-grad)', stroke: '#7A1F14', strokeWidth: 0.95, detailed: true })}
    </g>
    <g transform="translate(130 96) rotate(-10) scale(1.32)">
      ${handDrawnStrawberryMarkup({ bodyFill: 'url(#{{id}}-berry-grad)', stroke: '#7A1F14', strokeWidth: 0.95, detailed: true })}
    </g>`;
  return wavyOakPictureFrameMarkup('{{id}}', artDefs, artContent, 1511);
}

function buildStorybookMoonFrameBody(): string {
  const artDefs = `
    ${linGrad('{{id}}-sky', [[0, '#363C74'], [0.44, '#565894'], [0.78, '#7F77AE'], [1, '#B39EC8']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-moon-halo', [[0, '#FFF8CC', 0.54], [0.48, '#F8E39A', 0.18], [1, '#F8E39A', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-cloud-hi', [[0, '#F0DEF0'], [0.55, '#D7C0DF'], [1, '#B59BC9']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-cloud-lo', [[0, '#D4BBD9'], [1, '#A68EBF']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-peak-far', [[0, '#9E8DC4'], [1, '#796AA6']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-peak-mid', [[0, '#786BA6'], [1, '#554E85']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-peak-near', [[0, '#554F84'], [1, '#3A3A64']], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#DDD8F6', '#24264D', 1657, 0.22, 0.2)}`;
  const artContent = `
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-sky)"/>
    <circle cx="127" cy="57" r="30" fill="url(#{{id}}-moon-halo)"/>
    <path d="M127 38 C111 41 105 57 112 70 C119 82 137 83 146 72 C133 74 123 65 123 54 C123 47 124 42 127 38 Z"
          fill="#FFF6C4" stroke="#C99C42" stroke-width="1.2"/>
    <path d="${sparkleGlintPath(48, 43, 4.4)}" fill="#FFF6C4" opacity="0.92"/>
    <path d="${sparkleGlintPath(80, 50, 3.3)}" fill="#FFF6C4" opacity="0.86"/>
    <path d="${sparkleGlintPath(154, 45, 3.8)}" fill="#FFF6C4" opacity="0.9"/>
    <path d="${sparkleGlintPath(98, 38, 2.9)}" fill="#FFF6C4" opacity="0.82"/>
    <path d="${sparkleGlintPath(66, 60, 2.8)}" fill="#FFF6C4" opacity="0.78"/>
    <circle cx="58" cy="54" r="1.4" fill="#FFF7CC" opacity="0.85"/>
    <circle cx="94" cy="64" r="1.3" fill="#FFF7CC" opacity="0.78"/>
    <circle cx="147" cy="68" r="1.4" fill="#FFF7CC" opacity="0.82"/>
    <circle cx="41" cy="58" r="1.2" fill="#FFF7CC" opacity="0.75"/>
    <circle cx="161" cy="60" r="1.3" fill="#FFF7CC" opacity="0.8"/>
    <circle cx="72" cy="36" r="1.1" fill="#FFF7CC" opacity="0.74"/>
    <circle cx="110" cy="44" r="1.1" fill="#FFF7CC" opacity="0.72"/>
    <path d="M28 104 C33 88 45 84 54 90 C58 76 74 72 86 82 C94 79 105 84 108 94 C117 92 124 98 124 106 L28 116 Z"
          fill="url(#{{id}}-cloud-hi)" stroke="#8A76AE" stroke-width="0.9"/>
    <path d="M114 104 C120 92 131 90 139 95 C146 86 161 86 170 95 L174 96 L174 118 L112 118 Z"
          fill="url(#{{id}}-cloud-lo)" stroke="#7F6CA4" stroke-width="0.85"/>
    <path d="M32 95 C42 86 52 88 58 92 M62 82 C72 75 82 78 88 85 M144 92 C154 88 164 90 170 96"
          fill="none" stroke="#FFF4FA" stroke-width="1.3" opacity="0.58"/>
    <path d="M28 118 L48 98 L62 108 L80 92 L98 109 L116 99 L136 112 L156 96 L174 108 L174 146 L28 146 Z"
          fill="url(#{{id}}-peak-far)" stroke="#6B5C96" stroke-width="1.05"/>
    <path d="M80 92 L90 105 L78 103 Z M156 96 L166 108 L153 106 Z M48 98 L56 108 L46 106 Z"
          fill="#CBB9E2" opacity="0.45"/>
    <path d="M28 126 L44 112 L64 123 L88 106 L112 124 L132 112 L152 122 L174 110 L174 146 L28 146 Z"
          fill="url(#{{id}}-peak-mid)" stroke="#4C447A" stroke-width="1.05"/>
    <path d="M88 106 L102 122 L87 120 Z M132 112 L143 122 L131 120 Z"
          fill="#9E90C8" opacity="0.34"/>
    <path d="M28 134 L50 124 L74 134 L104 125 L128 135 L154 124 L174 132 L174 146 L28 146 Z"
          fill="url(#{{id}}-peak-near)" stroke="#33325C" stroke-width="0.95"/>
    <path d="M30 144 Q74 133 118 141 Q148 134 174 140 L174 146 L30 146 Z" fill="#3B4562" opacity="0.88"/>
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-tooth)"/>`;
  return wavyOakPictureFrameMarkup('{{id}}', artDefs, artContent, 1619);
}

function buildStorybookOakFloorBody(): string {
  const plankHeights = [9, 10, 12, 13, 15, 17, 19, 20, 21, 22] as const;
  const plankColors: ReadonlyArray<readonly [string, string, string]> = [
    ['#9C6432', '#B57B42', '#A86F38'],
    ['#B67C43', '#C98E50', '#AE733B'],
    ['#A76F39', '#BE8347', '#C78E53'],
    ['#C2884B', '#D49C5C', '#B77D42'],
    ['#B2793F', '#CB9254', '#C0864B'],
    ['#CA9255', '#DDA666', '#BE8448'],
    ['#BE8449', '#D69D5E', '#CA9053'],
    ['#CFA064', '#E2B273', '#C68E52'],
    ['#C2894E', '#DAB072', '#CE9658'],
    ['#D29D60', '#E4B577', '#C88F52'],
  ];

  const r = seededRng(1201);
  const planksMarkup: string[] = [];
  let cy = 42;
  for (let row = 0; row < plankHeights.length; row += 1) {
    const ph = plankHeights[row]!;
    const nextY = cy + ph;
    const palette = plankColors[row]!;
    const joints: number[] = [];
    let jx = 120 + ((row * 167) % 210);
    while (jx < 890) {
      joints.push(jx);
      jx += 210 + Math.round(r() * 140);
    }
    const xs = [40, ...joints, 960];

    for (let s = 0; s < xs.length - 1; s += 1) {
      const x0 = xs[s]!;
      const x1 = xs[s + 1]!;
      const skew0 = x0 === 40 ? 0 : ((x0 - 500) / 500) * ph * 0.42;
      const skew1 = x1 === 960 ? 0 : ((x1 - 500) / 500) * ph * 0.42;
      const fill = palette[(s + row) % palette.length]!;
      planksMarkup.push(
        `<polygon points="${round2(x0)},${round2(cy)} ${round2(x1)},${round2(cy)} ${round2(x1 + skew1)},${round2(nextY)} ${round2(x0 + skew0)},${round2(nextY)}" fill="${fill}"/>`,
      );
      const gLines = 2 + (row > 4 ? 1 : 0);
      for (let g = 0; g < gLines; g += 1) {
        const gy = round2(cy + ((g + 0.5) / gLines) * ph + (r() - 0.5) * 1.4);
        const midX = round2((x0 + x1) * 0.5 + (r() - 0.5) * 35);
        const bend = round2((r() - 0.5) * 2.2);
        const dark = (g + s) % 2 === 0;
        planksMarkup.push(
          `<path d="M${round2(x0 + 8)} ${gy} Q${midX} ${round2(gy + bend)} ${round2(x1 - 8)} ${round2(gy + (r() - 0.5) * 1.2)}" fill="none" stroke="${dark ? '#6E3C18' : '#FBE0A8'}" stroke-width="${dark ? 0.85 : 0.8}" opacity="${dark ? 0.3 : 0.24}"/>`,
        );
      }
      if (row >= 3) {
        planksMarkup.push(
          `<line x1="${round2(x0 + 2)}" y1="${round2(cy + 1.2)}" x2="${round2(x1 - 2)}" y2="${round2(cy + 1.2)}" stroke="#FCE4AE" stroke-width="0.9" opacity="0.28"/>`,
        );
      }
      if (s > 0) {
        planksMarkup.push(
          `<line x1="${round2(x0)}" y1="${round2(cy)}" x2="${round2(x0 + skew0)}" y2="${round2(nextY)}" stroke="#5A2F13" stroke-width="1.25" opacity="0.62"/>`,
        );
      }
    }
    planksMarkup.push(
      `<line x1="40" y1="${round2(nextY)}" x2="960" y2="${round2(nextY)}" stroke="#5A2F13" stroke-width="${row > 5 ? 1.55 : 1.25}" opacity="${row > 5 ? 0.66 : 0.58}"/>`,
    );
    cy = nextY;
  }

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 919)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C6', '#5A2B0E', 937, 0.16, 0.16)}
    ${linGrad('{{id}}-baseboard', [[0, '#D9A058'], [0.24, '#BE813D'], [0.74, '#9B6027'], [1, '#6E3E16']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-wall-ao', [[0, '#3C1B09', 0.46], [0.36, '#5A2B10', 0.2], [1, '#5A2B10', 0]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-warm-pool', [[0, '#FFF5C4', 0.56], [0.45, '#FFE090', 0.28], [1, '#FFE090', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-mid-pool', [[0, '#FFEAB0', 0.28], [1, '#FFEAB0', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-side-l', [[0, '#441C08', 0.34], [1, '#441C08', 0]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-side-r', [[0, '#441C08', 0], [1, '#441C08', 0.28]], 0, 0, 1, 0)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-baseboard-group">
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-baseboard)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-wg-h)" opacity="0.5"/>
      <rect x="40" y="6" width="920" height="7" fill="#E3AD5E" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
      <line x1="44" y1="8.5" x2="956" y2="8.5" stroke="#FFF1C2" stroke-width="1.4" opacity="0.72"/>
      <line x1="44" y1="22" x2="956" y2="22" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.1" opacity="0.45"/>
      <rect x="40" y="36" width="920" height="6" fill="#8C5220" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.2"/>
    </g>
    <g id="{{id}}-planks">
      ${planksMarkup.join('\n      ')}
      <rect x="40" y="42" width="920" height="160" fill="url(#{{id}}-wg-h)" opacity="0.34"/>
      <rect x="40" y="42" width="920" height="160" fill="url(#{{id}}-tooth)" opacity="0.65"/>
    </g>
    <g id="{{id}}-lighting">
      <rect x="40" y="42" width="920" height="46" fill="url(#{{id}}-wall-ao)"/>
      <ellipse cx="835" cy="118" rx="165" ry="62" fill="url(#{{id}}-warm-pool)"/>
      <ellipse cx="560" cy="138" rx="220" ry="58" fill="url(#{{id}}-mid-pool)"/>
      <rect x="40" y="42" width="130" height="160" fill="url(#{{id}}-side-l)"/>
      <rect x="870" y="42" width="90" height="160" fill="url(#{{id}}-side-r)"/>
    </g>
  </g>`;
}

/* ============================================================================
 * PHASE 5 TRACK 2: SHARED STORYBOOK DETAIL BUILDERS (25 UPGRADED ASSETS)
 * Preserves the 6 verified Phase 3 Living Room / Cherry Rug assets untouched.
 * ========================================================================== */

/**
 * 7. Pale birch receding perspective floorboards (matches detail-oak-floor horizon y=42).
 */
function buildPaleBirchFloorBody(): string {
  const plankHeights = [9, 10, 12, 13, 15, 17, 19, 20, 21, 22, 24] as const;
  const plankColors: ReadonlyArray<readonly [string, string, string]> = [
    ['#D5B380', '#E4C594', '#CCA773'],
    ['#E3C594', '#EED4A6', '#D8B785'],
    ['#D9BA89', '#E9CC9C', '#E0C190'],
    ['#EAD0A2', '#F4DFB4', '#DFC08E'],
    ['#DFC090', '#EED3A4', '#E4C696'],
    ['#EED5A8', '#F8E4BC', '#E2C493'],
    ['#E5C899', '#F2DBAE', '#E9CD9E'],
    ['#F0D9AE', '#FAE8C4', '#E6CA9B'],
    ['#E7CB9C', '#F4DFB5', '#ECD1A3'],
    ['#F2DCB2', '#FBEAC7', '#E9CE9F'],
    ['#ECD3A5', '#F6E2BA', '#E3C696'],
  ];
  const r = seededRng(5071);
  const planks: string[] = [];
  let cy = 42;
  for (let row = 0; row < plankHeights.length; row += 1) {
    const ph = plankHeights[row]!;
    const nextY = cy + ph;
    const palette = plankColors[row]!;
    const joints: number[] = [];
    let jx = 135 + ((row * 179) % 210);
    while (jx < 890) {
      joints.push(jx);
      jx += 215 + Math.round(r() * 140);
    }
    const xs = [40, ...joints, 960];
    for (let s = 0; s < xs.length - 1; s += 1) {
      const x0 = xs[s]!;
      const x1 = xs[s + 1]!;
      const skew0 = x0 === 40 ? 0 : ((x0 - 500) / 500) * ph * 0.42;
      const skew1 = x1 === 960 ? 0 : ((x1 - 500) / 500) * ph * 0.42;
      const fill = palette[(s + row) % palette.length]!;
      planks.push(
        `<polygon points="${round2(x0)},${round2(cy)} ${round2(x1)},${round2(cy)} ${round2(x1 + skew1)},${round2(nextY)} ${round2(x0 + skew0)},${round2(nextY)}" fill="${fill}"/>`,
      );
      const gLines = 2 + (row > 4 ? 1 : 0);
      for (let g = 0; g < gLines; g += 1) {
        const gy = round2(cy + ((g + 0.5) / gLines) * ph + (r() - 0.5) * 1.4);
        const midX = round2((x0 + x1) * 0.5 + (r() - 0.5) * 35);
        const bend = round2((r() - 0.5) * 2);
        const dark = (g + s) % 2 === 0;
        planks.push(
          `<path d="M${round2(x0 + 8)} ${gy} Q${midX} ${round2(gy + bend)} ${round2(x1 - 8)} ${round2(gy + (r() - 0.5) * 1.1)}" fill="none" stroke="${dark ? '#9A7240' : '#FFFBF0'}" stroke-width="0.82" opacity="${dark ? 0.24 : 0.34}"/>`,
        );
      }
      if (row >= 3) {
        planks.push(
          `<line x1="${round2(x0 + 2)}" y1="${round2(cy + 1.2)}" x2="${round2(x1 - 2)}" y2="${round2(cy + 1.2)}" stroke="#FFFDF4" stroke-width="0.95" opacity="0.38"/>`,
        );
      }
      if (s > 0) {
        planks.push(
          `<line x1="${round2(x0)}" y1="${round2(cy)}" x2="${round2(x0 + skew0)}" y2="${round2(nextY)}" stroke="#8C6438" stroke-width="1.2" opacity="0.54"/>`,
        );
      }
    }
    planks.push(
      `<line x1="40" y1="${round2(nextY)}" x2="960" y2="${round2(nextY)}" stroke="#8A6236" stroke-width="${row > 5 ? 1.45 : 1.15}" opacity="${row > 5 ? 0.58 : 0.5}"/>`,
    );
    cy = nextY;
  }

  return `
  <defs>
    ${woodGradients('{{id}}', 'pale')}
    ${woodGrainPatterns('{{id}}', 'pale', 5077)}
    ${paperToothPattern('{{id}}-tooth', '#FFFDF2', '#8A6438', 5081, 0.18, 0.14)}
    ${linGrad('{{id}}-baseboard', [[0, '#F8E6BE'], [0.28, '#E6C690'], [0.76, '#C8A068'], [1, '#9E7848']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-wall-ao', [[0, '#5A3A18', 0.34], [0.36, '#7A5226', 0.14], [1, '#7A5226', 0]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sun-pool', [[0, '#FFFFEE', 0.62], [0.46, '#FFF2C2', 0.28], [1, '#FFF2C2', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-side-l', [[0, '#6B4620', 0.24], [1, '#6B4620', 0]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-side-r', [[0, '#6B4620', 0], [1, '#6B4620', 0.22]], 0, 0, 1, 0)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-baseboard-group">
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-baseboard)" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.7"/>
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-wg-h)" opacity="0.48"/>
      <rect x="40" y="6" width="920" height="7" fill="#FAF0D2" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.4"/>
      <line x1="44" y1="8.5" x2="956" y2="8.5" stroke="#FFFFFF" stroke-width="1.4" opacity="0.78"/>
      <line x1="44" y1="22" x2="956" y2="22" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.05" opacity="0.4"/>
      <rect x="40" y="36" width="920" height="6" fill="#BA925C" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.1"/>
    </g>
    <g id="{{id}}-planks">
      ${planks.join('\n      ')}
      <rect x="40" y="42" width="920" height="184" fill="url(#{{id}}-wg-h)" opacity="0.32"/>
      <rect x="40" y="42" width="920" height="184" fill="url(#{{id}}-tooth)" opacity="0.65"/>
    </g>
    <g id="{{id}}-lighting">
      <rect x="40" y="42" width="920" height="44" fill="url(#{{id}}-wall-ao)"/>
      <ellipse cx="480" cy="130" rx="280" ry="68" fill="url(#{{id}}-sun-pool)"/>
      <ellipse cx="810" cy="118" rx="160" ry="56" fill="url(#{{id}}-sun-pool)" opacity="0.7"/>
      <rect x="40" y="42" width="120" height="184" fill="url(#{{id}}-side-l)"/>
      <rect x="880" y="42" width="80" height="184" fill="url(#{{id}}-side-r)"/>
    </g>
  </g>`;
}

/**
 * 13. Perspective Tuscan terracotta & sunlit cream limestone cottage tiles (y=42..226).
 */
function buildTerracottaTileFloorBody(): string {
  const r = seededRng(5131);
  const ys = [42, 61, 84, 111, 144, 182, 226];
  const terraPalette = ['#D9825A', '#C8704A', '#DE8D66', '#BE6642', '#D47B52'];
  const creamPalette = ['#F6E6C6', '#ECD6B0', '#FAF0D6', '#E4CBA0', '#F2DFBC'];
  const tiles: string[] = [];

  for (let row = 0; row < ys.length - 1; row += 1) {
    const y0 = ys[row]!;
    const y1 = ys[row + 1]!;
    const t0 = (y0 - 42) / 184;
    const t1 = (y1 - 42) / 184;
    const span0 = 76 + t0 * 44;
    const span1 = 76 + t1 * 44;
    for (let col = -8; col <= 8; col += 1) {
      const tx0 = round2(500 + col * span0);
      const tx1 = round2(500 + (col + 1) * span0);
      const bx0 = round2(500 + col * span1);
      const bx1 = round2(500 + (col + 1) * span1);
      if (Math.max(tx1, bx1) < 36 || Math.min(tx0, bx0) > 964) continue;
      const isTerra = (row + col + 20) % 2 === 0;
      const pal = isTerra ? terraPalette : creamPalette;
      const fill = pal[(Math.abs(row * 5 + col * 3)) % pal.length]!;
      const hi = isTerra ? '#F4B694' : '#FFFDF4';
      tiles.push(
        `<polygon points="${tx0},${y0} ${tx1},${y0} ${bx1},${y1} ${bx0},${y1}" fill="${fill}" stroke="#7A4C32" stroke-width="${round2(1.25 + t0 * 0.45)}"/>` +
          `<line x1="${round2(tx0 + 3)}" y1="${round2(y0 + 1.8)}" x2="${round2(tx1 - 3)}" y2="${round2(y0 + 1.8)}" stroke="${hi}" stroke-width="1.15" opacity="0.45"/>`,
      );
      if (r() > 0.45) {
        const sx = round2((tx0 + tx1 + bx0 + bx1) / 4 + (r() - 0.5) * 14);
        const sy = round2((y0 + y1) / 2 + (r() - 0.5) * 6);
        tiles.push(`<circle cx="${sx}" cy="${sy}" r="${round2(0.9 + r() * 1.1)}" fill="#6B3A20" opacity="0.18"/>`);
      }
    }
  }

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 5139)}
    ${paperToothPattern('{{id}}-tooth', '#FFF6E0', '#6B381E', 5147, 0.24, 0.2)}
    ${linGrad('{{id}}-baseboard', [[0, '#D9A058'], [0.28, '#BC7E3B'], [0.78, '#955B24'], [1, '#6C3D16']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-wall-ao', [[0, '#3C1B09', 0.44], [0.4, '#5A2B10', 0.16], [1, '#5A2B10', 0]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sun', [[0, '#FFF8CC', 0.52], [0.48, '#FFE29C', 0.22], [1, '#FFE29C', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-side-l', [[0, '#441C08', 0.3], [1, '#441C08', 0]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-side-r', [[0, '#441C08', 0], [1, '#441C08', 0.28]], 0, 0, 1, 0)}
    <clipPath id="{{id}}-tile-clip"><rect x="40" y="42" width="920" height="184"/></clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-baseboard-group">
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-baseboard)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-wg-h)" opacity="0.46"/>
      <rect x="40" y="6" width="920" height="7" fill="#E3AD5E" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
      <line x1="44" y1="8.5" x2="956" y2="8.5" stroke="#FFF1C2" stroke-width="1.4" opacity="0.72"/>
      <rect x="40" y="36" width="920" height="6" fill="#8C5220" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.2"/>
    </g>
    <g id="{{id}}-tile-grid" clip-path="url(#{{id}}-tile-clip)">
      <rect x="40" y="42" width="920" height="184" fill="#B87049"/>
      ${tiles.join('\n      ')}
      <rect x="40" y="42" width="920" height="184" fill="url(#{{id}}-tooth)" opacity="0.72"/>
      <rect x="40" y="42" width="920" height="46" fill="url(#{{id}}-wall-ao)"/>
      <ellipse cx="520" cy="136" rx="280" ry="68" fill="url(#{{id}}-sun)"/>
      <rect x="40" y="42" width="110" height="184" fill="url(#{{id}}-side-l)"/>
      <rect x="890" y="42" width="70" height="184" fill="url(#{{id}}-side-r)"/>
    </g>
  </g>`;
}

/**
 * 14. Walnut perspective chevron parquet inlaid with gleaming celestial brass framing & star compasses.
 */
function buildStarlightParquetFloorBody(): string {
  const ys = [42, 59, 79, 102, 129, 160, 194, 226];
  const walnutTones = ['#6F4324', '#865430', '#5E371C', '#945F38', '#784A28', '#683E20'];
  const chevrons: string[] = [];

  for (let row = 0; row < ys.length - 1; row += 1) {
    const y0 = ys[row]!;
    const y1 = ys[row + 1]!;
    const t0 = (y0 - 42) / 184;
    const t1 = (y1 - 42) / 184;
    const w0 = 54 + t0 * 32;
    const w1 = 54 + t1 * 32;
    for (let col = -11; col <= 11; col += 1) {
      const x0 = round2(500 + col * w0);
      const x1 = round2(500 + (col + 1) * w0);
      const bx0 = round2(500 + col * w1);
      const bx1 = round2(500 + (col + 1) * w1);
      if (Math.max(x1, bx1) < 36 || Math.min(x0, bx0) > 964) continue;
      const isEven = (col + 20) % 2 === 0;
      const fill = walnutTones[(Math.abs(row * 3 + col * 2)) % walnutTones.length]!;
      const tipX = isEven ? x1 : x0;
      const tipBX = isEven ? bx1 : bx0;
      const drop = round2((y1 - y0) * 0.42);
      chevrons.push(
        `<polygon points="${x0},${y0} ${x1},${y0} ${bx1},${y1} ${bx0},${y1}" fill="${fill}" stroke="#3A1D0C" stroke-width="1.15"/>` +
          `<line x1="${round2((x0 + x1) / 2)}" y1="${y0}" x2="${tipBX}" y2="${round2(y0 + drop)}" stroke="#C89462" stroke-width="0.9" opacity="0.28"/>` +
          `<line x1="${tipX}" y1="${y0}" x2="${round2((bx0 + bx1) / 2)}" y2="${y1}" stroke="#361909" stroke-width="0.9" opacity="0.34"/>`,
      );
    }
  }

  return `
  <defs>
    ${woodGradients('{{id}}', 'walnut')}
    ${woodGrainPatterns('{{id}}', 'walnut', 5153)}
    ${paperToothPattern('{{id}}-tooth', '#E8C094', '#2C1408', 5167, 0.18, 0.2)}
    ${linGrad('{{id}}-baseboard', [[0, '#A67247'], [0.3, '#83522E'], [0.78, '#5E361B'], [1, '#3D200E']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-brass', [[0, '#BA7C1E'], [0.3, '#FCE07A'], [0.55, '#FFF6C0'], [0.82, '#D89A2A'], [1, '#8C5812']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-wall-ao', [[0, '#220E05', 0.5], [0.42, '#3A190A', 0.18], [1, '#3A190A', 0]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-glow', [[0, '#FFF2B2', 0.36], [0.55, '#E4A846', 0.12], [1, '#E4A846', 0]], 0.5, 0.5, 0.5)}
    <clipPath id="{{id}}-parq-clip"><rect x="40" y="42" width="920" height="184"/></clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-baseboard-group">
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-baseboard)" stroke="#381A0A" stroke-width="1.8"/>
      <rect x="40" y="10" width="920" height="32" fill="url(#{{id}}-wg-h)" opacity="0.46"/>
      <rect x="40" y="6" width="920" height="7" fill="#B88254" stroke="#381A0A" stroke-width="1.5"/>
      <line x1="44" y1="8.5" x2="956" y2="8.5" stroke="#F6D8AA" stroke-width="1.3" opacity="0.65"/>
      <rect x="40" y="36" width="920" height="6" fill="#522C14" stroke="#2D1408" stroke-width="1.2"/>
    </g>
    <g id="{{id}}-parquet" clip-path="url(#{{id}}-parq-clip)">
      <rect x="40" y="42" width="920" height="184" fill="#5E361B"/>
      ${chevrons.join('\n      ')}
      <rect x="40" y="42" width="920" height="184" fill="url(#{{id}}-wg-h)" opacity="0.34"/>
      <rect x="40" y="42" width="920" height="184" fill="url(#{{id}}-tooth)" opacity="0.62"/>
      <!-- Perspective-foreshortened brass inlaid border frame -->
      <polygon points="108,60 892,60 936,204 64,204" fill="none" stroke="url(#{{id}}-brass)" stroke-width="3.6" opacity="0.86"/>
      <polygon points="122,68 878,68 916,194 84,194" fill="none" stroke="#FFF4B8" stroke-width="1.4" stroke-dasharray="10 6" opacity="0.72"/>
      <!-- Foreshortened celestial brass compass inlays -->
      <g fill="url(#{{id}}-brass)" stroke="#5E3610" stroke-width="1.1">
        <ellipse cx="500" cy="130" rx="52" ry="18" fill="none" stroke="url(#{{id}}-brass)" stroke-width="2.2"/>
        <path d="${handDrawnStarPath(500, 130, 34, 13, 0, 0.36)}"/>
        <path d="${sparkleGlintPath(162, 130, 20, 0.42)}"/>
        <path d="${sparkleGlintPath(838, 130, 20, 0.42)}"/>
        <path d="${sparkleGlintPath(330, 102, 11, 0.42)}"/>
        <path d="${sparkleGlintPath(670, 102, 11, 0.42)}"/>
        <path d="${sparkleGlintPath(304, 168, 13, 0.42)}"/>
        <path d="${sparkleGlintPath(696, 168, 13, 0.42)}"/>
      </g>
      <ellipse cx="500" cy="132" rx="280" ry="64" fill="url(#{{id}}-glow)"/>
      <rect x="40" y="42" width="920" height="44" fill="url(#{{id}}-wall-ao)"/>
    </g>
  </g>`;
}

/**
 * 11. Watercolour seafoam shell wallpaper (fills x=40..960, y=44..632 seamlessly).
 */
function buildSeafoamShellWallBody(): string {
  const r = seededRng(5111);
  const shells: string[] = [];
  for (let row = 0; row < 8; row += 1) {
    const baseY = 90 + row * 70;
    const stagger = (row % 2) * 52;
    for (let col = 0; col < 10; col += 1) {
      const sx = round2(78 + stagger + col * 102 + (r() - 0.5) * 10);
      const sy = round2(baseY + (r() - 0.5) * 8);
      if (sx < 58 || sx > 942 || sy < 72 || sy > 596) continue;
      const sc = round2(0.88 + r() * 0.16);
      const rot = round2((r() - 0.5) * 14);
      const isStar = (row + col) % 4 === 2;
      shells.push(
        isStar
          ? `<use href="#{{id}}-starfish" transform="translate(${sx} ${sy}) rotate(${rot}) scale(${round2(sc * 0.82)})" opacity="${round2(0.78 + r() * 0.16)}"/>`
          : `<use href="#{{id}}-scallop" transform="translate(${sx} ${sy}) rotate(${rot}) scale(${sc})" opacity="${round2(0.82 + r() * 0.14)}"/>`,
      );
    }
  }
  const bubbles: string[] = [];
  for (let i = 0; i < 44; i += 1) {
    const bx = round2(62 + r() * 876);
    const by = round2(68 + r() * 530);
    const br = round2(1.8 + r() * 3.4);
    bubbles.push(
      `<circle cx="${bx}" cy="${by}" r="${br}" fill="#FFFDF4" fill-opacity="0.38" stroke="#FCE8A4" stroke-width="0.95" opacity="0.72"/>`,
    );
  }

  return `
  <defs>
    ${linGrad('{{id}}-sea-bg', [[0, '#86C9C4'], [0.34, '#A8DDD8'], [0.72, '#7CBFC1'], [1, '#589AA4']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sea-glow', [[0, '#DCF6F0', 0.58], [0.55, '#A2DAD5', 0.24], [1, '#4C8B96', 0]], 0.48, 0.42, 0.56)}
    ${radGrad('{{id}}-mottle-a', [[0, '#44828E', 0.2], [1, '#44828E', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-mottle-b', [[0, '#F0FDF8', 0.36], [1, '#F0FDF8', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-top-shade', [[0, '#2B5B66', 0.22], [0.55, '#3E7580', 0.06], [1, '#3E7580', 0]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-shell-grad', [[0, '#FFFFFF'], [0.5, '#FAF0DA'], [1, '#DFC49B']], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-paper', '#E8FAF6', '#2B5F6A', 5119, 0.2, 0.14)}
    <g id="{{id}}-scallop">
      <path d="M-19 7 C-22 -7 -12 -17 0 -18 C12 -17 22 -7 19 7 L10 14 L-10 14 Z" fill="#2A626D" opacity="0.16" transform="translate(1.5 2)"/>
      <path d="M-19 5 C-22 -9 -12 -19 0 -20 C12 -19 22 -9 19 5 L10 12 L-10 12 Z" fill="url(#{{id}}-shell-grad)" stroke="#33626C" stroke-width="1.4"/>
      <path d="M-8 10 L-12 14 L12 14 L8 10 Z" fill="#E8D0A8" stroke="#33626C" stroke-width="1.15"/>
      <g stroke="#5F8B90" stroke-width="1.05" fill="none" opacity="0.78">
        <path d="M0 10 L-14 -7"/><path d="M0 10 L-8 -16"/><path d="M0 10 L0 -19"/>
        <path d="M0 10 L8 -16"/><path d="M0 10 L14 -7"/>
      </g>
      <path d="M-11 -9 Q0 -16 11 -9" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.72"/>
      <circle cx="0" cy="-6" r="2.4" fill="#FFF8D2" opacity="0.88"/>
    </g>
    <g id="{{id}}-starfish">
      <path d="${handDrawnStarPath(1.5, 2, 16, 6.6, -8)}" fill="#2A626D" opacity="0.16"/>
      <path d="${handDrawnStarPath(0, 0, 16, 6.6, -8)}" fill="#FAD99B" stroke="#85582C" stroke-width="1.25"/>
      <circle cx="0" cy="0" r="2.3" fill="#FFFBE2"/>
    </g>
  </defs>
  <g id="{{id}}-sea-wash" stroke-linecap="round" stroke-linejoin="round">
    <rect x="40" y="44" width="920" height="588" fill="url(#{{id}}-sea-bg)"/>
    <rect x="40" y="44" width="920" height="588" fill="url(#{{id}}-sea-glow)"/>
    <ellipse cx="180" cy="180" rx="230" ry="150" fill="url(#{{id}}-mottle-a)"/>
    <ellipse cx="760" cy="170" rx="240" ry="140" fill="url(#{{id}}-mottle-a)"/>
    <ellipse cx="480" cy="360" rx="280" ry="190" fill="url(#{{id}}-mottle-b)"/>
    <rect x="40" y="44" width="920" height="588" fill="url(#{{id}}-paper)"/>
  </g>
  <g id="{{id}}-shell-motifs">
    ${bubbles.join('\n    ')}
    ${shells.join('\n    ')}
  </g>
  <g id="{{id}}-sea-shading">
    <rect x="40" y="44" width="920" height="122" fill="url(#{{id}}-top-shade)"/>
    <rect x="40" y="544" width="920" height="56" fill="#2B5B66" opacity="0.16"/>
  </g>`;
}

/**
 * 12. Royal claret damask tapestry wallpaper with ogee filigree lattice & jeweled golden crowns.
 */
function buildCastleTapestryWallBody(): string {
  const lattice: string[] = [];
  const crowns: string[] = [];
  const stepX = 112;
  const stepY = 112;
  for (let row = 0; row < 6; row += 1) {
    const cy = 96 + row * stepY;
    const offset = (row % 2) * (stepX / 2);
    for (let col = 0; col < 10; col += 1) {
      const cx = 64 + offset + col * stepX;
      if (cx < 44 || cx > 956 || cy > 620) continue;
      // Ornate Renaissance ogee filigree diamond frame with gold corner knots
      lattice.push(
        `<path d="M${cx} ${cy - 54} C${cx + 22} ${cy - 28} ${cx + 34} ${cy - 18} ${cx + 54} ${cy} C${cx + 34} ${cy + 18} ${cx + 22} ${cy + 28} ${cx} ${cy + 54} C${cx - 22} ${cy + 28} ${cx - 34} ${cy + 18} ${cx - 54} ${cy} C${cx - 34} ${cy - 18} ${cx - 22} ${cy - 28} ${cx} ${cy - 54} Z" fill="none" stroke="#F0C258" stroke-width="1.5" opacity="0.44"/>` +
          `<circle cx="${cx}" cy="${cy - 54}" r="2.4" fill="#F8D268" opacity="0.52"/>`,
      );
      crowns.push(`<use href="#{{id}}-crown" transform="translate(${cx} ${cy}) scale(0.88)" opacity="0.86"/>`);
    }
  }

  return `
  <defs>
    ${linGrad('{{id}}-claret', [[0, '#722E46'], [0.35, '#8A3B56'], [0.74, '#6A2840'], [1, '#48172A']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-candle-glow', [[0, '#C46880', 0.34], [0.54, '#8A3B54', 0.14], [1, '#320E1D', 0.28]], 0.5, 0.44, 0.58)}
    ${linGrad('{{id}}-gold', [[0, '#FFF4B2'], [0.45, '#ECC052'], [1, '#A86E1C']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-top-shade', [[0, '#2B0B18', 0.34], [0.5, '#461528', 0.1], [1, '#461528', 0]], 0, 0, 0, 1)}
    ${velvetToothPattern('{{id}}-velvet', '#B8647E', '#3A1120', 5129, 0.16, 0.2)}
    <g id="{{id}}-crown">
      <path d="M-18 10 L-20 -6 L-9 2 L0 -12 L9 2 L20 -6 L18 10 Z" fill="url(#{{id}}-gold)" stroke="#5E3610" stroke-width="1.2"/>
      <rect x="-18" y="8" width="36" height="5" rx="2" fill="#D49830" stroke="#5E3610" stroke-width="1"/>
      <circle cx="0" cy="-14" r="2.5" fill="#FFF8C8"/>
      <circle cx="-20" cy="-8" r="2" fill="#FFF8C8"/>
      <circle cx="20" cy="-8" r="2" fill="#FFF8C8"/>
      <circle cx="0" cy="4" r="2.3" fill="#D94456"/>
      <path d="M0 -34 L3 -26 L0 -20 L-3 -26 Z M-6 -26 Q0 -29 6 -26" fill="#E8BE5E" opacity="0.65"/>
    </g>
  </defs>
  <g id="{{id}}-tapestry-bg" stroke-linecap="round" stroke-linejoin="round">
    <rect x="40" y="44" width="920" height="588" fill="url(#{{id}}-claret)"/>
    <rect x="40" y="44" width="920" height="588" fill="url(#{{id}}-candle-glow)"/>
    <rect x="40" y="44" width="920" height="588" fill="url(#{{id}}-velvet)"/>
  </g>
  <g id="{{id}}-tapestry-motifs">
    ${lattice.join('\n    ')}
    ${crowns.join('\n    ')}
  </g>
  <g id="{{id}}-tapestry-shading">
    <rect x="40" y="44" width="920" height="132" fill="url(#{{id}}-top-shade)"/>
    <rect x="40" y="544" width="920" height="60" fill="#2A0B18" opacity="0.26"/>
  </g>`;
}

/**
 * 8. Tall antique brass arched reading lamp with 10-pleated translucent parchment-gold shade.
 */
function buildBrassReadingLampBody(): string {
  return `
  <defs>
    <filter id="{{id}}-soft-glow" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="9"/></filter>
    ${linGrad('{{id}}-brass', [[0, '#78460C'], [0.26, '#F4C654'], [0.5, '#FFF5B8'], [0.78, '#C88620'], [1, '#64380A']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-brass-knob', [[0, '#FFF8CC'], [0.42, '#F2C050'], [0.82, '#B2721A'], [1, '#64380A']], 0.36, 0.32, 0.68)}
    ${linGrad('{{id}}-shade', [[0, '#FFF7CC'], [0.3, '#FCE084'], [0.72, '#EAA83C'], [1, '#C67A1E']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-shade-in', [[0, '#FFFFFF'], [0.36, '#FFF7C4'], [0.78, '#F4BE4A'], [1, '#C98222']], 0.5, 0.54, 0.62)}
    ${radGrad('{{id}}-halo', [[0, '#FFFFE4', 0.72], [0.42, '#FFE484', 0.3], [0.78, '#FFD866', 0.08], [1, '#FFD866', 0]], 0.5, 0.36, 0.52)}
    ${paperToothPattern('{{id}}-tooth', '#FFFBE0', '#8C5214', 5089, 0.18, 0.16)}
    <clipPath id="{{id}}-shade-clip">
      <path d="M112 108 Q144 98 176 108 L198 160 Q144 174 90 160 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-glow-layer">
      <ellipse cx="144" cy="194" rx="78" ry="96" fill="url(#{{id}}-halo)" filter="url(#{{id}}-soft-glow)"/>
    </g>
    <g id="{{id}}-brass-stand">
      ${contactShadowEllipse(78, 405, 42, 10, 0.36)}
      <!-- Weighted stepped antique brass pedestal base -->
      <ellipse cx="78" cy="401" rx="38" ry="11" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
      <path d="M46 398 C50 384 62 378 78 378 C94 378 106 384 110 398 C96 404 60 404 46 398 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <ellipse cx="78" cy="380" rx="18" ry="5.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <path d="M52 396 Q78 402 104 396" fill="none" stroke="#FFF6C4" stroke-width="1.5" opacity="0.72"/>
      <!-- Sweeping forged gooseneck brass stem -->
      <path d="M78 380 L78 134 C78 52 146 52 146 104" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="14"/>
      <path d="M78 380 L78 134 C78 52 146 52 146 104" fill="none" stroke="#DC9E2C" stroke-width="8.8"/>
      <path d="M75 378 L75 134 C75 58 142 56 143 102" fill="none" stroke="#FFF6BC" stroke-width="2.6" opacity="0.82"/>
      <!-- Turned brass collar knuckle & top finial -->
      <ellipse cx="78" cy="214" rx="9" ry="5" fill="url(#{{id}}-brass-knob)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <path d="M132 105 C135 94 153 94 156 105 Z" fill="url(#{{id}}-brass-knob)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <circle cx="144" cy="92" r="6.5" fill="url(#{{id}}-brass-knob)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
    </g>
    <g id="{{id}}-pleated-shade">
      <!-- Glowing warm underside & incandescent bulb -->
      <ellipse cx="144" cy="160" rx="54" ry="13.5" fill="url(#{{id}}-shade-in)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <circle cx="144" cy="158" r="14" fill="#FFFFFF" opacity="0.92"/>
      <!-- 10-pleated scalloped bell shade -->
      <path d="M112 108 Q144 98 176 108 L198 160 Q144 174 90 160 Z" fill="url(#{{id}}-shade)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <g clip-path="url(#{{id}}-shade-clip)">
        <g stroke="#B87018" stroke-width="1.5" opacity="0.62">
          <line x1="118" y1="106" x2="100" y2="162"/><line x1="126" y1="104" x2="114" y2="165"/>
          <line x1="135" y1="102" x2="128" y2="167"/><line x1="144" y1="102" x2="144" y2="168"/>
          <line x1="153" y1="102" x2="160" y2="167"/><line x1="162" y1="104" x2="174" y2="165"/>
          <line x1="170" y1="106" x2="188" y2="162"/>
        </g>
        <g stroke="#FFFFEA" stroke-width="2" opacity="0.56">
          <line x1="122" y1="107" x2="107" y2="161"/><line x1="139" y1="105" x2="136" y2="165"/>
          <line x1="149" y1="105" x2="152" y2="165"/><line x1="166" y1="107" x2="181" y2="161"/>
        </g>
        <rect x="88" y="96" width="114" height="80" fill="url(#{{id}}-tooth)"/>
      </g>
      <!-- Braided golden trim along lower rim -->
      <path d="M90 159 Q144 173 198 159" fill="none" stroke="#8C5214" stroke-width="4.2"/>
      <path d="M90 159 Q144 173 198 159" fill="none" stroke="#FFE488" stroke-width="2" stroke-dasharray="5 3"/>
      <path d="M112 108 Q144 98 176 108" fill="none" stroke="#8C5214" stroke-width="3.2"/>
    </g>
  </g>`;
}

/**
 * 9. Rustic turned honey-oak cottage side table / stool matching 03-Reading-Room.png & 01-Living-Room.png!
 * Preserves exact tabletop height (cy=46, rx=80, ry=18) and grounded feet (y=196) so basket & daisy pitcher sit 100% flush!
 */
function buildTurnedOakSideTableBody(): string {
  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 5093)}
    ${paperToothPattern('{{id}}-tooth', '#FFF4CE', '#5E2E10', 5099, 0.2, 0.18)}
    ${linGrad('{{id}}-top', [[0, '#FCE3A0'], [0.42, '#E8B25C'], [0.85, '#C88436'], [1, '#A05E20']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-rim', [[0, '#CE8B3B'], [0.4, '#A46020'], [0.85, '#7E4414'], [1, '#582C0C']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-leg-back', [[0, '#9E5C20'], [0.5, '#7E4415'], [1, '#5A2E0E']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-top-clip">
      <ellipse cx="100" cy="46" rx="79" ry="17.5"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(100, 194, 72, 12, 0.34)}
      ${contactShadowEllipse(44, 196, 15, 5, 0.34)}
      ${contactShadowEllipse(156, 196, 15, 5, 0.34)}
      ${contactShadowEllipse(100, 189, 14, 4.5, 0.28)}
    </g>

    <!-- Authentic 3-legged splayed turned honey-oak tripod cottage stool/table (matches 03-Reading-Room.png!) -->
    <g id="{{id}}-legs">
      <!-- Recessed curved oak apron skirt under tabletop -->
      <path d="M40 56 C40 69 160 69 160 56 L154 74 C154 84 46 84 46 74 Z" fill="url(#{{id}}-leg-back)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <rect x="44" y="56" width="112" height="10" fill="#3A1806" opacity="0.34"/>

      <!-- Rear-center shaded tripod leg (set slightly back for clean 3-leg depth) -->
      <path d="M92 68 C91 78 91 86 93 94 L93 185 C93 190 107 190 107 185 L107 94 C109 86 109 78 108 68 Z"
            fill="url(#{{id}}-leg-back)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <line x1="97" y1="76" x2="97" y2="184" stroke="#E8BC76" stroke-width="1.6" opacity="0.48"/>

      <!-- Mortised curved tripod stretcher rails uniting all 3 splayed legs -->
      <path d="M56 144 Q100 138 144 144 L144 152 Q100 146 56 152 Z" fill="url(#{{id}}-leg-back)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <path d="M52 152 Q100 160 148 152 L148 161 Q100 169 52 161 Z" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <path d="M62 155 Q100 162 138 155" fill="none" stroke="#FFF0BE" stroke-width="1.2" opacity="0.58"/>

      <!-- Front-left splayed turned honey-oak leg -->
      <path d="M54 62 C52 72 49 80 51 89 L38 192 C38 197 53 197 54 192 L68 89 C70 80 67 72 68 62 Z"
            fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
      <path d="M57 70 L44 190" fill="none" stroke="#FFF2C4" stroke-width="2.2" opacity="0.76"/>
      <ellipse cx="59" cy="88" rx="8.5" ry="3.2" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>

      <!-- Front-right splayed turned honey-oak leg -->
      <path d="M146 62 C148 72 151 80 149 89 L162 192 C162 197 147 197 146 192 L132 89 C130 80 133 72 132 62 Z"
            fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
      <path d="M143 70 L156 190" fill="none" stroke="#FFF2C4" stroke-width="2.2" opacity="0.76"/>
      <ellipse cx="141" cy="88" rx="8.5" ry="3.2" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>

      <rect x="34" y="60" width="132" height="140" fill="url(#{{id}}-wg-v)" opacity="0.34" pointer-events="none"/>
    </g>

    <!-- Thick beveled round honey-oak tabletop (top surface cy=46, rx=80, ry=18) -->
    <g id="{{id}}-tabletop">
      <path d="M20 46 L20 57 C20 69 180 69 180 57 L180 46 Z" fill="url(#{{id}}-rim)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <ellipse cx="100" cy="46" rx="80" ry="18" fill="url(#{{id}}-top)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <g clip-path="url(#{{id}}-top-clip)">
        <rect x="20" y="28" width="160" height="36" fill="url(#{{id}}-wg-h)" opacity="0.54"/>
        <rect x="20" y="28" width="160" height="36" fill="url(#{{id}}-tooth)" opacity="0.55"/>
        <!-- Subtle joined tabletop plank seams -->
        <line x1="20" y1="40" x2="180" y2="40" stroke="#7A4216" stroke-width="1.05" opacity="0.46"/>
        <line x1="20" y1="52" x2="180" y2="52" stroke="#7A4216" stroke-width="1.05" opacity="0.46"/>
      </g>
      <ellipse cx="100" cy="45" rx="72" ry="13.5" fill="none" stroke="#FFF6CC" stroke-width="1.6" opacity="0.78"/>
      <path d="M28 57 Q100 69 172 57" fill="none" stroke="#F6C872" stroke-width="1.3" opacity="0.52"/>
    </g>
  </g>`;
}

/**
 * 10. Sunlit arched cottage window matching 01-Living-Room.png (260 x 440).
 */
function buildSunlitArchedWindowBody(): string {
  const r = seededRng(5101);
  const foliageDabs: string[] = [];
  const cols = ['#C8DA5A', '#A2BE44', '#86A83A', '#6A8F30', '#DDE476'];
  for (let i = 0; i < 36; i += 1) {
    const bx = round2(42 + r() * 176);
    const by = round2(240 + r() * 140);
    foliageDabs.push(
      `<ellipse cx="${bx}" cy="${by}" rx="${round2(10 + r() * 16)}" ry="${round2(8 + r() * 12)}" fill="${cols[i % cols.length]}" opacity="${round2(0.45 + r() * 0.34)}"/>`,
    );
  }
  const vineLeaves: ReadonlyArray<readonly [number, number, number, number, string]> = [
    [46, 326, -22, 1.15, '#5F8426'], [56, 280, 26, 1.1, '#8EB23C'], [44, 232, -32, 1.18, '#B8CE4C'],
    [60, 188, 18, 1.12, '#6A902B'], [48, 146, -24, 1.2, '#CEE060'], [66, 108, 34, 1.1, '#99B940'],
    [82, 78, -14, 1.14, '#DBE470'], [114, 54, 42, 1.04, '#88AA38'], [148, 56, 126, 1.06, '#C8DA5A'],
    [178, 76, 148, 1.12, '#769A32'], [198, 108, 166, 1.18, '#B6CE4D'], [210, 148, 152, 1.14, '#5E8226'],
    [206, 192, 174, 1.1, '#D3DF66'], [212, 238, 148, 1.06, '#8CB038'], [52, 366, 16, 1.04, '#A4C144'],
    [198, 128, 122, 1.0, '#D8E46E'], [68, 134, -46, 1.08, '#D7E26A'], [92, 92, 18, 1.02, '#A5C245'],
  ];

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 5107)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C6', '#693412', 5113, 0.16, 0.16)}
    ${linGrad('{{id}}-sky', [[0, '#B2DAF2'], [0.4, '#E0F0F8'], [0.74, '#FFF7D4'], [1, '#E6F0C0']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-reveal', [[0, '#9E5E24'], [0.5, '#C8843C'], [1, '#784016']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-sunbeam', [[0, '#FFFDE2', 0.36], [0.65, '#FFF6C8', 0.14], [1, '#FFF6C8', 0]], 0.7, 0, 0.2, 1)}
    <clipPath id="{{id}}-pane">
      <path d="M40 398 L40 148 C40 72 78 38 130 38 C182 38 220 72 220 148 L220 398 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 414 L22 144 C22 50 70 16 130 16 C190 16 238 50 238 144 L238 414 Z" fill="#46200B" opacity="0.2" transform="translate(3 4)"/>
    <path d="M20 412 L20 144 C20 50 70 16 130 16 C190 16 240 50 240 144 L240 412 Z" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.6"/>
    <path d="M20 412 L20 144 C20 50 70 16 130 16 C190 16 240 50 240 144 L240 412 Z" fill="url(#{{id}}-wg-v)" opacity="0.5"/>
    <path d="M27 404 L27 146 C27 58 74 24 130 24 C186 24 233 58 233 146 L233 404" fill="none" stroke="#FFF2C2" stroke-width="1.6" opacity="0.72"/>
    <path d="M32 404 L32 148 C32 64 74 30 130 30 C186 30 228 64 228 148 L228 404 Z" fill="url(#{{id}}-reveal)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>

    <g id="{{id}}-landscape" clip-path="url(#{{id}}-pane)">
      <rect x="36" y="34" width="188" height="368" fill="url(#{{id}}-sky)"/>
      <ellipse cx="90" cy="108" rx="38" ry="11" fill="#FFFFFF" opacity="0.56"/>
      <ellipse cx="174" cy="136" rx="44" ry="12" fill="#FFFBE8" opacity="0.52"/>
      <path d="M36 258 Q96 220 160 246 Q198 230 226 248 L226 402 L36 402 Z" fill="#A6BDD7"/>
      <path d="M36 292 Q108 258 180 286 Q208 274 226 288 L226 402 L36 402 Z" fill="#8BB070"/>
      <path d="M36 334 Q112 308 226 332 L226 402 L36 402 Z" fill="#638A38"/>
      ${foliageDabs.join('\n      ')}
      <path d="M46 376 C50 304 48 224 62 154 C74 96 98 54 132 44 C170 46 198 86 208 164 C210 198 206 232 202 254" fill="none" stroke="#536E22" stroke-width="1.9" opacity="0.8"/>
      ${vineLeaves.map(([lx, ly, rot, sc, fill]) => `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(22, 11.5, fill, '#4E6920')}</g>`).join('\n      ')}
      <polygon points="124,36 220,36 100,398 40,398" fill="url(#{{id}}-sunbeam)"/>
      <path d="M38 148 C38 72 78 38 130 38 C182 38 222 72 222 148 L222 162 C214 92 178 54 130 54 C82 54 46 92 38 162 Z" fill="#4A220A" opacity="0.24"/>
    </g>

    <g id="{{id}}-mullions">
      <g stroke="#5C3213" stroke-width="6.5" opacity="0.22">
        <line x1="86" y1="54" x2="86" y2="398"/><line x1="132" y1="38" x2="132" y2="398"/><line x1="178" y1="54" x2="178" y2="398"/>
        <line x1="40" y1="148" x2="220" y2="148"/><line x1="40" y1="228" x2="220" y2="228"/><line x1="40" y1="308" x2="220" y2="308"/>
      </g>
      <g stroke="#BC7A30" stroke-width="5.2">
        <line x1="84" y1="54" x2="84" y2="398"/><line x1="130" y1="38" x2="130" y2="398" stroke-width="6.2"/><line x1="176" y1="54" x2="176" y2="398"/>
        <line x1="40" y1="146" x2="220" y2="146" stroke-width="6"/><line x1="40" y1="226" x2="220" y2="226"/><line x1="40" y1="306" x2="220" y2="306"/>
      </g>
      <g stroke="#FCE09E" stroke-width="1.3" opacity="0.82">
        <line x1="85.5" y1="54" x2="85.5" y2="398"/><line x1="131.5" y1="38" x2="131.5" y2="398"/><line x1="177.5" y1="54" x2="177.5" y2="398"/>
        <line x1="40" y1="144.5" x2="220" y2="144.5"/><line x1="40" y1="224.5" x2="220" y2="224.5"/><line x1="40" y1="304.5" x2="220" y2="304.5"/>
      </g>
      <path d="M40 398 L40 148 C40 72 78 38 130 38 C182 38 220 72 220 148 L220 398 Z" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <rect x="10" y="396" width="240" height="22" rx="5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.5"/>
      <rect x="10" y="396" width="240" height="22" rx="5" fill="url(#{{id}}-wg-h)" opacity="0.5"/>
      <line x1="18" y1="402" x2="242" y2="402" stroke="#FFF4C6" stroke-width="1.8" opacity="0.8"/>
    </g>
  </g>`;
}

/**
 * 15. Wide foreshortened Peppermint Swirl luxury candy-striped braided oval rug (628 x 148).
 */
function buildPeppermintSwirlRugBody(): string {
  const cx = 314;
  const cy = 72;
  const rx = 286;
  const ry = 57;
  const scallops: string[] = [];
  const n = 36;
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * Math.PI * 2;
    const sx = round2(cx + Math.cos(a) * (rx + 4));
    const sy = round2(cy + Math.sin(a) * (ry + 3));
    const deg = round2((Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180) / Math.PI);
    const isBerry = i % 2 === 0;
    scallops.push(
      `<ellipse cx="${sx}" cy="${sy}" rx="17" ry="10.5" transform="rotate(${deg} ${sx} ${sy})" fill="${isBerry ? '#E25D6D' : '#FFF7EA'}" stroke="#782834" stroke-width="1.6"/>` +
        `<ellipse cx="${sx}" cy="${round2(sy - 1.5)}" rx="10" ry="4.5" transform="rotate(${deg} ${sx} ${sy})" fill="${isBerry ? '#FFA6B0' : '#FFFFFF'}" opacity="0.55"/>`,
    );
  }
  const spirals: string[] = [];
  for (let i = 0; i < 8; i += 1) {
    const a0 = (i / 8) * Math.PI * 2;
    const a1 = ((i + 0.48) / 8) * Math.PI * 2;
    const midA = a0 + 0.34;
    const x1 = round2(cx + Math.cos(a0) * 320);
    const y1 = round2(cy + Math.sin(a0) * 76);
    const x2 = round2(cx + Math.cos(a1) * 320);
    const y2 = round2(cy + Math.sin(a1) * 76);
    const c1x = round2(cx + Math.cos(midA) * 165);
    const c1y = round2(cy + Math.sin(midA) * 36);
    const c2x = round2(cx + Math.cos(midA + 0.36) * 165);
    const c2y = round2(cy + Math.sin(midA + 0.36) * 36);
    spirals.push(`<path d="M${cx} ${cy} Q${c1x} ${c1y} ${x1} ${y1} L${x2} ${y2} Q${c2x} ${c2y} ${cx} ${cy} Z" fill="url(#{{id}}-berry)"/>`);
  }

  return `
  <defs>
    ${paperToothPattern('{{id}}-wool', '#FFF9EE', '#6A2230', 5171, 0.26, 0.2)}
    ${radGrad('{{id}}-cream', [[0, '#FFFDF7'], [0.64, '#FAF0DC'], [1, '#E6CEB2']], 0.5, 0.46, 0.6)}
    ${linGrad('{{id}}-berry', [[0, '#F07884'], [0.48, '#D94D60'], [1, '#A62D40']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-gold', [[0, '#FFF4B8'], [0.5, '#EAB642'], [1, '#A66C18']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-oval-clip"><ellipse cx="${cx}" cy="${cy}" rx="${rx - 8}" ry="${ry - 3}"/></clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(cx, cy + 9, rx + 20, ry + 11, 0.26)}
    <g id="{{id}}-scallop-border">${scallops.join('')}</g>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx - 8}" ry="${ry - 3}" fill="url(#{{id}}-cream)" stroke="#782834" stroke-width="2.2"/>
    <g clip-path="url(#{{id}}-oval-clip)">
      ${spirals.join('\n      ')}
      <!-- Hand-hooked concentric wool pile texture & braided yarn stitch rings -->
      <g fill="none" stroke="#FFFDF6" stroke-width="1.35" stroke-dasharray="6 4" opacity="0.54">
        <ellipse cx="${cx}" cy="${cy}" rx="250" ry="47"/><ellipse cx="${cx}" cy="${cy}" rx="212" ry="39"/>
        <ellipse cx="${cx}" cy="${cy}" rx="172" ry="32"/><ellipse cx="${cx}" cy="${cy}" rx="132" ry="24"/>
        <ellipse cx="${cx}" cy="${cy}" rx="92" ry="17"/><ellipse cx="${cx}" cy="${cy}" rx="56" ry="10.5"/>
      </g>
      <g fill="none" stroke="#7A2232" stroke-width="0.95" stroke-dasharray="3 5" opacity="0.28">
        <ellipse cx="${cx}" cy="${cy}" rx="232" ry="43"/><ellipse cx="${cx}" cy="${cy}" rx="152" ry="28"/>
        <ellipse cx="${cx}" cy="${cy}" rx="74" ry="13.5"/>
      </g>
      <rect x="20" y="8" width="588" height="132" fill="url(#{{id}}-wool)"/>
    </g>
    <!-- Antique gold braided inner piping -->
    <ellipse cx="${cx}" cy="${cy}" rx="${rx - 18}" ry="${ry - 7}" fill="none" stroke="#8C5612" stroke-width="3.4"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx - 18}" ry="${ry - 7}" fill="none" stroke="url(#{{id}}-gold)" stroke-width="2.1" stroke-dasharray="8 4"/>
    <!-- Center peppermint candy blossom medallion -->
    <ellipse cx="${cx}" cy="${cy}" rx="42" ry="12.5" fill="#FFF9EE" stroke="#782834" stroke-width="2"/>
    <ellipse cx="${cx}" cy="${cy}" rx="32" ry="9" fill="none" stroke="#E46474" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="${handDrawnStarPath(cx, cy, 16, 7.5, 0, 0.36)}" fill="url(#{{id}}-gold)" stroke="#885212" stroke-width="1.1"/>
  </g>`;
}

/**
 * 16. Framed storybook watercolour: Coral reef, golden seahorse & clownfish (202 x 174).
 */
function buildCoralReefFrameBody(): string {
  const artDefs = `
    ${linGrad('{{id}}-water', [[0, '#A2E8E8'], [0.42, '#5AB5C8'], [0.85, '#2E7894'], [1, '#1E5470']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-sand', [[0, '#F6DCA8'], [0.6, '#DFBA7E'], [1, '#BA9258']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-ray', [[0, '#FFFFEE', 0.42], [1, '#FFFFEE', 0]], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#E8FCFA', '#1C4E64', 5181, 0.22, 0.16)}`;
  const artContent = `
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-water)"/>
    <!-- Shimmering underwater sunbeams -->
    <polygon points="56,28 84,28 66,144 38,144" fill="url(#{{id}}-ray)"/>
    <polygon points="110,28 134,28 124,144 96,144" fill="url(#{{id}}-ray)" opacity="0.78"/>
    <!-- Rippled sandy ocean floor -->
    <path d="M28 124 Q68 114 106 122 Q144 130 174 120 L174 146 L28 146 Z" fill="url(#{{id}}-sand)" stroke="#8E6C3E" stroke-width="1"/>
    <path d="M40 134 Q84 126 128 134 Q152 138 168 132" fill="none" stroke="#FFF4D0" stroke-width="1.2" opacity="0.6"/>
    <!-- Swaying olive sea kelp -->
    <path d="M46 130 C40 112 48 96 42 78 M158 126 C164 108 156 90 162 72" fill="none" stroke="#3B7E62" stroke-width="3.2"/>
    <g transform="translate(44 108) rotate(-130) scale(0.7)">${pointedLeafMarkup(20, 9, '#56A47A', '#2B5E48')}</g>
    <g transform="translate(45 92) rotate(-40) scale(0.65)">${pointedLeafMarkup(20, 9, '#68B88C', '#2B5E48')}</g>
    <g transform="translate(158 102) rotate(-140) scale(0.68)">${pointedLeafMarkup(20, 9, '#56A47A', '#2B5E48')}</g>
    <!-- Branching crimson & rose sea-fan coral -->
    <path d="M62 128 C58 110 48 98 54 84 M60 118 C68 104 76 96 72 82 M56 106 C50 100 44 96 44 90" fill="none" stroke="#E46858" stroke-width="4.2"/>
    <path d="M62 128 C58 110 48 98 54 84 M60 118 C68 104 76 96 72 82" fill="none" stroke="#FFA894" stroke-width="1.3" opacity="0.72"/>
    <path d="M142 128 C144 108 154 96 146 80 M142 116 C134 104 126 98 130 86" fill="none" stroke="#F08EA8" stroke-width="4"/>
    <!-- Sculpted golden seahorse with puffed belly, dorsal fin & curled tail -->
    <g id="{{id}}-seahorse">
      <path d="M84 85 C77 82 77 92 84 95" fill="#FCE27C" stroke="#7A4C12" stroke-width="1" opacity="0.88"/>
      <path d="M90 67 C95 66 98 69 98 73 L104 75 C104 77 102 78 97 77 C94 79 93 83 96 89 C100 96 97 104 90 109 C84 113 84 119 89 120 C93 120 94 116 91 115 C89 114 89 112 92 112 C97 113 98 122 90 123 C81 124 77 115 83 107 C87 102 89 96 86 90 C83 84 84 78 88 74 C85 71 86 68 90 67 Z"
            fill="#F8CE54" stroke="#7A4C12" stroke-width="1.35"/>
      <path d="M93 88 C95 93 94 98 90 102" fill="none" stroke="#FFF6C8" stroke-width="1.4" opacity="0.78"/>
      <path d="M89 67 L87 63 M93 67 L93 63" stroke="#7A4C12" stroke-width="1.1"/>
      <circle cx="93" cy="72" r="1.45" fill="#2A1808"/>
    </g>
    <!-- Striped coral clownfish -->
    <g transform="translate(122 94)">
      <path d="M12 0 L22 -7 L22 7 Z" fill="#F27E38" stroke="#6E2E10" stroke-width="1.2"/>
      <ellipse cx="0" cy="0" rx="13" ry="8" fill="#F68B3C" stroke="#6E2E10" stroke-width="1.3"/>
      <path d="M-3 -7.5 C-1 -2 -1 2 -3 7.5 M5 -6.5 C6 -2 6 2 5 6.5" fill="none" stroke="#FFFDF6" stroke-width="3.2"/>
      <circle cx="-7" cy="-1.5" r="1.6" fill="#2A1808"/>
    </g>
    <!-- Rising pearlescent bubbles -->
    <g fill="#FFFFFF" fill-opacity="0.58" stroke="#E8FCFF" stroke-width="0.9">
      <circle cx="88" cy="56" r="3.2"/><circle cx="96" cy="44" r="2.2"/><circle cx="114" cy="64" r="2.6"/><circle cx="136" cy="52" r="2"/>
    </g>
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-tooth)"/>`;
  return wavyOakPictureFrameMarkup('{{id}}', artDefs, artContent, 5189);
}

/**
 * 17. Framed storybook watercolour: Friendly green long-necked dinosaur in sunlit fern valley (202 x 174).
 */
function buildDinoMeadowFrameBody(): string {
  const artDefs = `
    ${linGrad('{{id}}-sky', [[0, '#AEDCF4'], [0.46, '#E4F3EC'], [0.85, '#FFF5C4'], [1, '#E6EEB0']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-dino', [[0, '#7FB66E'], [0.55, '#5B9254'], [1, '#3D6B3C']], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFFBE4', '#3D5624', 5197, 0.22, 0.16)}`;
  const artContent = `
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-sky)"/>
    <!-- Warm morning sun & soft clouds -->
    <circle cx="54" cy="52" r="14" fill="#FFF6B4" opacity="0.88"/>
    <circle cx="54" cy="52" r="9" fill="#FFFFEC"/>
    <path d="M98 54 C102 44 114 44 118 50 C124 46 136 48 138 56 Z" fill="#FFFDF6" opacity="0.82"/>
    <!-- Misty distant prehistoric peaks & sunlit hills -->
    <path d="M28 104 L52 76 L72 96 L94 78 L118 98 L142 82 L174 102 L174 144 L28 144 Z" fill="#A2B4C8"/>
    <path d="M28 112 Q78 92 132 108 Q154 102 174 110 L174 144 L28 144 Z" fill="#8BB264"/>
    <path d="M28 124 Q94 110 174 126 L174 144 L28 144 Z" fill="#639042"/>
    <!-- Towering prehistoric palm/fern tree on right -->
    <path d="M158 134 C156 108 158 84 152 64" fill="none" stroke="#7A4C24" stroke-width="5"/>
    <g transform="translate(152 64)">
      <g transform="rotate(-155)">${pointedLeafMarkup(28, 11, '#7CA83C', '#3F5C1C')}</g>
      <g transform="rotate(-118)">${pointedLeafMarkup(26, 10, '#96BE48', '#3F5C1C')}</g>
      <g transform="rotate(-48)">${pointedLeafMarkup(24, 10, '#6E9A34', '#3F5C1C')}</g>
      <g transform="rotate(162)">${pointedLeafMarkup(26, 10, '#628E2E', '#3F5C1C')}</g>
    </g>
    <!-- Gentle friendly shaded green Brontosaurus munching leaves -->
    <g id="{{id}}-dino-body">
      <ellipse cx="98" cy="134" rx="34" ry="5" fill="#2F4D1E" opacity="0.34"/>
      <path d="M52 130 C64 132 72 126 78 114 C84 100 100 94 114 96 C122 96 126 78 128 66 C130 56 140 54 147 60 C150 64 146 70 138 70 C134 88 132 116 128 133 L118 133 L118 119 L96 119 L96 133 L86 133 L86 124 C74 134 62 136 52 130 Z"
            fill="url(#{{id}}-dino)" stroke="#2F4E2A" stroke-width="1.7"/>
      <!-- Warm cream underbelly & dappled back spots -->
      <path d="M96 119 Q107 115 118 119 L118 112 Q107 109 96 112 Z" fill="#DDEAC2" opacity="0.78"/>
      <circle cx="96" cy="103" r="3" fill="#3D6B3C" opacity="0.65"/><circle cx="106" cy="100" r="3.6" fill="#3D6B3C" opacity="0.65"/>
      <circle cx="116" cy="104" r="2.6" fill="#3D6B3C" opacity="0.65"/>
      <circle cx="140" cy="61" r="1.5" fill="#24160A"/>
      <path d="M142 66 Q145 67 147 65" fill="none" stroke="#2F4E2A" stroke-width="1"/>
    </g>
    <!-- Foreground fern tufts & wildflowers -->
    <g transform="translate(46 138) rotate(-65) scale(0.7)">${pointedLeafMarkup(24, 10, '#88B442', '#3B561B')}</g>
    <g transform="translate(52 140) rotate(-32) scale(0.65)">${pointedLeafMarkup(22, 9, '#A2C84E', '#3B561B')}</g>
    <circle cx="68" cy="134" r="2.4" fill="#FFF8B8"/><circle cx="144" cy="136" r="2.4" fill="#FFB8C8"/>
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-tooth)"/>`;
  return wavyOakPictureFrameMarkup('{{id}}', artDefs, artContent, 5209);
}

/**
 * 18. Ornate gilded baroque frame holding twilight fairytale castle crest (202 x 174).
 */
function buildEnchantedCrestFrameBody(): string {
  const artDefs = `
    ${linGrad('{{id}}-dusk', [[0, '#2C2F64'], [0.42, '#5F5494'], [0.76, '#A87AB2'], [1, '#F2BE9C']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-castle-glow', [[0, '#FFF6BE', 0.6], [0.55, '#FFCC72', 0.2], [1, '#FFCC72', 0]], 0.5, 0.62, 0.45)}
    ${linGrad('{{id}}-gilt-frame', [[0, '#8C5812'], [0.22, '#F6CE62'], [0.48, '#FFF4B4'], [0.78, '#D29224'], [1, '#70420C']], 0, 0, 1, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2D6', '#2B1F4C', 5227, 0.22, 0.18)}`;
  const artContent = `
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-dusk)"/>
    <circle cx="101" cy="86" r="64" fill="url(#{{id}}-castle-glow)"/>
    <!-- Crescent moon & sparkling stars -->
    <path d="M52 40 C44 42 42 50 46 56 C50 61 58 61 62 56 C56 57 52 53 52 48 C52 44 52 42 52 40 Z" fill="#FFF6C4"/>
    <path d="${sparkleGlintPath(148, 44, 5.5)}" fill="#FFF8CC"/>
    <path d="${sparkleGlintPath(74, 42, 4)}" fill="#FFF8CC"/>
    <path d="${sparkleGlintPath(128, 38, 3.6)}" fill="#FFF8CC"/>
    <circle cx="158" cy="58" r="1.4" fill="#FFF8CC"/><circle cx="42" cy="70" r="1.3" fill="#FFF8CC"/>
    <!-- Misty twilight hills & pine silhouettes -->
    <path d="M28 118 Q68 98 104 112 Q140 96 174 114 L174 144 L28 144 Z" fill="#5A648C"/>
    <path d="M28 128 Q101 106 174 128 L174 144 L28 144 Z" fill="#3F6644"/>
    <!-- Winding golden path to castle gate -->
    <path d="M96 122 C92 130 112 134 106 144 L94 144 C98 136 84 130 92 122 Z" fill="#E8C68A" opacity="0.82"/>
    <!-- Fairytale multi-turreted stone castle with sunlit masonry & fluttering pennants -->
    <g stroke="#3A263C" stroke-width="1.35">
      <rect x="78" y="88" width="46" height="34" fill="#F4E6CE"/>
      <rect x="108" y="88" width="16" height="34" fill="#D9C2A2" stroke="none" opacity="0.58"/>
      <rect x="64" y="80" width="18" height="42" fill="#E6D2B6"/>
      <rect x="64" y="80" width="6" height="42" fill="#FFF8E8" stroke="none" opacity="0.46"/>
      <rect x="120" y="80" width="18" height="42" fill="#DFC8AA"/>
      <rect x="131" y="80" width="7" height="42" fill="#B69B84" stroke="none" opacity="0.42"/>
      <rect x="92" y="62" width="18" height="30" fill="#FAF0DC"/>
      <rect x="103" y="62" width="7" height="30" fill="#DAC2A4" stroke="none" opacity="0.44"/>
      <!-- Subtle painted masonry stone dashes & battlements -->
      <path d="M78 88 L78 83 L84 83 L84 88 L90 88 L90 83 L96 83 L96 88 M106 88 L106 83 L112 83 L112 88 L118 88 L118 83 L124 83 L124 88" fill="#EFE0C6" stroke-width="1.1"/>
      <g stroke="#9A7E68" stroke-width="0.85" opacity="0.55">
        <line x1="68" y1="106" x2="76" y2="106"/><line x1="124" y1="108" x2="132" y2="108"/>
        <line x1="82" y1="98" x2="90" y2="98"/><line x1="112" y1="102" x2="119" y2="102"/>
      </g>
      <!-- Spire roofs & fluttering crimson/gold pennants -->
      <polygon points="60,80 73,54 86,80" fill="#4C5EA4"/>
      <polygon points="60,80 73,54 73,80" fill="#7084C8" stroke="none" opacity="0.5"/>
      <polygon points="116,80 129,54 142,80" fill="#4C5EA4"/>
      <polygon points="116,80 129,54 129,80" fill="#7084C8" stroke="none" opacity="0.45"/>
      <polygon points="88,62 101,36 114,62" fill="#C44452"/>
      <polygon points="88,62 101,36 101,62" fill="#E46872" stroke="none" opacity="0.48"/>
      <path d="M101 36 L101 28 L112 31.5 L101 35 Z" fill="#F8CE56" stroke-width="0.9"/>
      <path d="M73 54 L73 48 L81 50.5 L73 53 Z M129 54 L129 48 L137 50.5 L129 53 Z" fill="#F8CE56" stroke-width="0.85"/>
      <!-- Glowing warm arched castle windows & grand gate -->
      <path d="M95 122 L95 106 C95 100 107 100 107 106 L107 122 Z" fill="#FFE688"/>
      <rect x="70" y="90" width="6" height="9" rx="3" fill="#FFF2A4"/>
      <rect x="126" y="90" width="6" height="9" rx="3" fill="#FFF2A4"/>
      <rect x="98" y="70" width="6" height="9" rx="3" fill="#FFF2A4"/>
    </g>
    <rect x="30" y="28" width="142" height="116" fill="url(#{{id}}-tooth)"/>`;
  return `
  ${wavyOakPictureFrameMarkup('{{id}}', artDefs, artContent, 5231)}
  <!-- Subtle antique gold inner fillet beading for luxury Enchanted Castle finish -->
  <rect x="29" y="27" width="144" height="118" rx="4" fill="none" stroke="url(#{{id}}-gilt-frame)" stroke-width="3.2"/>
  <circle cx="101" cy="14" r="4.5" fill="url(#{{id}}-gilt-frame)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.2"/>`;
}

/**
 * Draws a graceful arching feathered woodland fern frond with paired tapering pinnae leaflets.
 */
function featheredFernFrond(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  pairs: number,
  maxPinnaLen: number,
  fill: string,
  hi: string,
  ink = '#2B4A1A',
): string {
  const pinnae: string[] = [];
  for (let i = 1; i <= pairs; i += 1) {
    const t = i / (pairs + 1.2);
    const mt = 1 - t;
    const px = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
    const py = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
    const tx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
    const ty = 2 * mt * (cy - y0) + 2 * t * (y1 - cy);
    const lenT = Math.hypot(tx, ty) || 1;
    const ux = tx / lenT;
    const uy = ty / lenT;
    const nx = -uy;
    const ny = ux;
    // Natural fern profile: widest around t=0.32, tapering gracefully toward tip
    const env = Math.sin(Math.pow(t, 0.78) * Math.PI);
    const plen = Math.max(4.5, maxPinnaLen * (0.28 + 0.82 * env));
    const pw = Math.max(2.2, plen * 0.34);

    for (const side of [-1, 1] as const) {
      const tipX = round2(px + (nx * side * 0.84 + ux * 0.54) * plen);
      const tipY = round2(py + (ny * side * 0.84 + uy * 0.54) * plen);
      const midX = round2((px + tipX) * 0.5);
      const midY = round2((py + tipY) * 0.5);
      const c1x = round2(midX + ux * pw);
      const c1y = round2(midY + uy * pw);
      const c2x = round2(midX - ux * pw * 0.85);
      const c2y = round2(midY - uy * pw * 0.85);
      pinnae.push(
        `<path d="M${round2(px)} ${round2(py)} Q${c1x} ${c1y} ${tipX} ${tipY} Q${c2x} ${c2y} ${round2(px)} ${round2(py)} Z" fill="${side === 1 ? fill : hi}" stroke="${ink}" stroke-width="0.9"/>`,
      );
    }
  }
  return (
    `<g>` +
    `<path d="M${round2(x0)} ${round2(y0)} Q${round2(cx)} ${round2(cy)} ${round2(x1)} ${round2(y1)}" fill="none" stroke="${ink}" stroke-width="2" opacity="0.88"/>` +
    pinnae.join('') +
    `</g>`
  );
}

/**
 * Draws a layered English storybook cabbage rose blossom.
 */
function storybookRoseBloom(cx: number, cy: number, r: number, outer: string, mid: string, core: string, ink = '#6B2436'): string {
  const pts: string[] = [];
  for (let i = 0; i < 5; i += 1) {
    const a = (i * 72 - 18) * (Math.PI / 180);
    const px = round2(cx + Math.cos(a) * r * 0.48);
    const py = round2(cy + Math.sin(a) * r * 0.48);
    pts.push(`<circle cx="${px}" cy="${py}" r="${round2(r * 0.56)}" fill="${outer}" stroke="${ink}" stroke-width="1.1"/>`);
  }
  return (
    `<g>` +
    pts.join('') +
    `<circle cx="${cx}" cy="${cy}" r="${round2(r * 0.64)}" fill="${mid}" stroke="${ink}" stroke-width="1.05"/>` +
    `<path d="M${round2(cx - r * 0.36)} ${round2(cy - r * 0.06)} C${round2(cx - r * 0.24)} ${round2(cy - r * 0.42)} ${round2(cx + r * 0.36)} ${round2(cy - r * 0.34)} ${round2(cx + r * 0.34)} ${round2(cy + r * 0.1)} C${round2(cx + r * 0.32)} ${round2(cy + r * 0.4)} ${round2(cx - r * 0.24)} ${round2(cy + r * 0.38)} ${round2(cx - r * 0.22)} ${round2(cy + r * 0.08)} C${round2(cx - r * 0.2)} ${round2(cy - r * 0.14)} ${round2(cx + r * 0.12)} ${round2(cy - r * 0.16)} ${round2(cx + r * 0.12)} ${round2(cy + r * 0.06)}" fill="none" stroke="${core}" stroke-width="1.45"/>` +
    `<circle cx="${round2(cx - r * 0.12)}" cy="${round2(cy - r * 0.12)}" r="${round2(r * 0.2)}" fill="#FFF6F8" opacity="0.72"/>` +
    `</g>`
  );
}

/**
 * 20-22. Gracefully arched twin storybook curtains (`rainbow`, `floral`, `velvet`) — 320 x 460.
 * Arches cleanly along the upper window crown (y=12..46) with turned finials & lush gathered folds,
 * completely eliminating the legacy flat straight rod slashing across arched windows!
 */
function buildStorybookCurtainBody(variant: 'rainbow' | 'floral' | 'velvet'): string {
  const isRainbow = variant === 'rainbow';
  const isFloral = variant === 'floral';
  const leftClipD = 'M12 64 C42 26 90 10 136 9 C112 132 88 214 66 266 C96 318 110 384 102 454 Q56 460 12 452 Z';
  const rightClipD = 'M308 64 C278 26 230 10 184 9 C208 132 232 214 254 266 C224 318 210 384 218 454 Q264 460 308 452 Z';

  const pal = isRainbow
    ? {
        stroke: '#6D4E74', rod: '#D49A34', rodHi: '#FFF6C0',
        tieFill: '#F4C654', tieStroke: '#7A4C12', foldDark: '#9A74A8', foldHi: '#FFFFFF', op: '0.86',
      }
    : isFloral
      ? {
          stroke: '#5E3D2C', rod: '#9A6028', rodHi: '#FCE29C',
          tieFill: '#CF6C82', tieStroke: '#6B2436', foldDark: '#B89A76', foldHi: '#FFFDF6', op: '0.98',
        }
      : {
          stroke: '#3A111E', rod: '#CE9228', rodHi: '#FFF4B4',
          tieFill: '#ECC04C', tieStroke: '#5E340A', foldDark: '#360E1A', foldHi: '#D26E84', op: '0.99',
        };

  const floralPrint = isFloral
    ? `
    <g opacity="0.92">
      ${[
        [44, 78, 10], [84, 58, 9], [66, 136, 11], [34, 188, 10], [54, 234, 9], [40, 316, 11], [74, 372, 10], [44, 418, 10],
        [276, 78, 10], [236, 58, 9], [254, 136, 11], [286, 188, 10], [266, 234, 9], [280, 316, 11], [246, 372, 10], [276, 418, 10],
      ]
        .map(
          ([rx, ry, rr]) =>
            `<g transform="translate(${rx - 10} ${ry + 6}) rotate(-145) scale(0.7)">${pointedLeafMarkup(18, 9, '#7B9E44', '#425B20')}</g>` +
            `<g transform="translate(${rx + 8} ${ry + 6}) rotate(-28) scale(0.68)">${pointedLeafMarkup(18, 9, '#8CAE52', '#425B20')}</g>` +
            storybookRoseBloom(rx, ry, rr, '#EB869B', '#D65A76', '#FFD2DE'),
        )
        .join('')}
    </g>`
    : '';

  const goldTrim = variant === 'velvet'
    ? `
    <path d="M136 11 C112 132 88 214 66 266 C96 318 110 384 102 452" fill="none" stroke="#6E3E0C" stroke-width="6.5"/>
    <path d="M136 11 C112 132 88 214 66 266 C96 318 110 384 102 452" fill="none" stroke="#F8D264" stroke-width="3.4" stroke-dasharray="8 4"/>
    <path d="M184 11 C208 132 232 214 254 266 C224 318 210 384 218 452" fill="none" stroke="#6E3E0C" stroke-width="6.5"/>
    <path d="M184 11 C208 132 232 214 254 266 C224 318 210 384 218 452" fill="none" stroke="#F8D264" stroke-width="3.4" stroke-dasharray="8 4"/>`
    : '';

  const fabricFillDef = isRainbow
    ? linGrad('{{id}}-fabric', [[0, '#FAC2D0', 0.88], [0.34, '#FCE2AE', 0.84], [0.68, '#D8C4F2', 0.86], [1, '#A8D4F4', 0.9]], 0, 0, 0, 1)
    : isFloral
      ? linGrad('{{id}}-fabric', [[0, '#FDF5E6'], [0.5, '#F5E5CA'], [1, '#DEC6A2']], 0, 0, 1, 0)
      : linGrad('{{id}}-fabric', [[0, '#58192A'], [0.32, '#9A344E'], [0.64, '#762238'], [1, '#441220']], 0, 0, 1, 0);

  return `
  <defs>
    ${fabricFillDef}
    ${isFloral ? paperToothPattern('{{id}}-tex', '#FFFDF4', '#9A7852', 5241, 0.2, 0.16) : velvetToothPattern('{{id}}-tex', pal.foldHi, pal.foldDark, 5249, 0.16, 0.18)}
    ${linGrad('{{id}}-brass-tie', [[0, '#965E14'], [0.45, '#FCE27A'], [1, '#844E0E']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-left-clip"><path d="${leftClipD}"/></clipPath>
    <clipPath id="{{id}}-right-clip"><path d="${rightClipD}"/></clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Gracefully curved arched cornice rod hugging cottage window crown (y=6..64) with turned finials & curtain rings -->
    <g id="{{id}}-arched-rod">
      <path d="M8 62 C36 20 96 6 160 6 C224 6 284 20 312 62" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="9"/>
      <path d="M8 62 C36 20 96 6 160 6 C224 6 284 20 312 62" fill="none" stroke="${pal.rod}" stroke-width="5.2"/>
      <path d="M14 57 C42 19 98 7 160 7 C222 7 278 19 306 57" fill="none" stroke="${pal.rodHi}" stroke-width="1.6" opacity="0.8"/>
      <!-- Tiny decorative drapery rings threaded along curved rod -->
      <g fill="none" stroke="${pal.rod}" stroke-width="2.2">
        <circle cx="34" cy="40" r="3.6"/><circle cx="64" cy="23" r="3.6"/><circle cx="98" cy="13" r="3.6"/><circle cx="130" cy="8" r="3.6"/>
        <circle cx="286" cy="40" r="3.6"/><circle cx="256" cy="23" r="3.6"/><circle cx="222" cy="13" r="3.6"/><circle cx="190" cy="8" r="3.6"/>
      </g>
      <!-- Turned end finials & center crown rosette -->
      <circle cx="8" cy="63" r="7.5" fill="${pal.rod}" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <circle cx="312" cy="63" r="7.5" fill="${pal.rod}" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <circle cx="160" cy="6" r="6" fill="${pal.rodHi}" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
    </g>

    <!-- Soft drapery drop shadows -->
    <path d="${leftClipD}" fill="#261018" opacity="0.16" transform="translate(5 5)"/>
    <path d="${rightClipD}" fill="#261018" opacity="0.16" transform="translate(-5 5)"/>

    <!-- Left gathered pleated drapery panel -->
    <g id="{{id}}-left-panel" opacity="${pal.op}">
      <path d="${leftClipD}" fill="url(#{{id}}-fabric)" stroke="${pal.stroke}" stroke-width="2.2"/>
      <g clip-path="url(#{{id}}-left-clip)">
        <!-- Deep sculpted vertical curtain folds converging gracefully to the waist tieback -->
        <path d="M32 42 C36 126 36 206 30 266 C38 328 42 392 38 456" fill="none" stroke="${pal.foldDark}" stroke-width="9" opacity="0.28"/>
        <path d="M58 26 C56 118 52 202 44 266 C56 328 64 392 60 456" fill="none" stroke="${pal.foldDark}" stroke-width="8.5" opacity="0.32"/>
        <path d="M88 15 C80 114 68 200 56 266 C74 328 86 392 82 456" fill="none" stroke="${pal.foldDark}" stroke-width="8" opacity="0.28"/>
        <path d="M44 32 C46 120 44 204 38 266 C48 328 52 392 48 456" fill="none" stroke="${pal.foldHi}" stroke-width="5.5" opacity="0.44"/>
        <path d="M72 20 C68 114 60 200 50 266 C66 328 76 392 72 456" fill="none" stroke="${pal.foldHi}" stroke-width="5" opacity="0.4"/>
        <path d="M108 13 C94 114 78 200 62 266 C84 328 96 392 92 456" fill="none" stroke="${pal.foldHi}" stroke-width="4.5" opacity="0.36"/>
        ${floralPrint}
        <rect x="8" y="6" width="134" height="454" fill="url(#{{id}}-tex)"/>
      </g>
      <path d="${leftClipD}" fill="none" stroke="${pal.stroke}" stroke-width="2.2"/>
    </g>

    <!-- Right gathered pleated drapery panel -->
    <g id="{{id}}-right-panel" opacity="${pal.op}">
      <path d="${rightClipD}" fill="url(#{{id}}-fabric)" stroke="${pal.stroke}" stroke-width="2.2"/>
      <g clip-path="url(#{{id}}-right-clip)">
        <path d="M288 42 C284 126 284 206 290 266 C282 328 278 392 282 456" fill="none" stroke="${pal.foldDark}" stroke-width="9" opacity="0.28"/>
        <path d="M262 26 C264 118 268 202 276 266 C264 328 256 392 260 456" fill="none" stroke="${pal.foldDark}" stroke-width="8.5" opacity="0.32"/>
        <path d="M232 15 C240 114 252 200 264 266 C246 328 234 392 238 456" fill="none" stroke="${pal.foldDark}" stroke-width="8" opacity="0.28"/>
        <path d="M276 32 C274 120 276 204 282 266 C272 328 268 392 272 456" fill="none" stroke="${pal.foldHi}" stroke-width="5.5" opacity="0.44"/>
        <path d="M248 20 C252 114 260 200 270 266 C254 328 244 392 248 456" fill="none" stroke="${pal.foldHi}" stroke-width="5" opacity="0.4"/>
        <path d="M212 13 C226 114 242 200 258 266 C236 328 224 392 228 456" fill="none" stroke="${pal.foldHi}" stroke-width="4.5" opacity="0.36"/>
        ${floralPrint}
        <rect x="178" y="6" width="134" height="454" fill="url(#{{id}}-tex)"/>
      </g>
      <path d="${rightClipD}" fill="none" stroke="${pal.stroke}" stroke-width="2.2"/>
    </g>

    ${goldTrim}

    <!-- Sculpted sash tieback bows & flowing ribbon tails / bullion tassels -->
    <g id="{{id}}-tiebacks">
      <!-- Left waist tieback -->
      <path d="M10 262 Q40 274 70 262 L68 274 Q40 284 10 274 Z" fill="${pal.tieFill}" stroke="${pal.tieStroke}" stroke-width="1.8"/>
      <path d="M56 270 C74 256 86 268 70 280 M56 270 C40 258 34 270 46 278 M56 270 C48 288 58 312 64 328 M62 272 C74 290 78 310 74 326"
            fill="${pal.tieFill}" stroke="${pal.tieStroke}" stroke-width="1.8"/>
      <circle cx="58" cy="270" r="6" fill="${pal.tieFill}" stroke="${pal.tieStroke}" stroke-width="1.6"/>
      <!-- Right waist tieback -->
      <path d="M310 262 Q280 274 250 262 L252 274 Q280 284 310 274 Z" fill="${pal.tieFill}" stroke="${pal.tieStroke}" stroke-width="1.8"/>
      <path d="M264 270 C246 256 234 268 250 280 M264 270 C280 258 286 270 274 278 M264 270 C272 288 262 312 256 328 M258 272 C246 290 242 310 246 326"
            fill="${pal.tieFill}" stroke="${pal.tieStroke}" stroke-width="1.8"/>
      <circle cx="262" cy="270" r="6" fill="${pal.tieFill}" stroke="${pal.tieStroke}" stroke-width="1.6"/>
    </g>
  </g>`;
}

/**
 * 23. Lush arching multi-frond feathered woodland fern in hand-painted botanical cream stoneware pot!
 * Matches 02-Enchanted-Library.png Look B ("Firefly Hollow") left plant slot (120, 406, 204, 244).
 */
function buildWoodlandFernBody(): string {
  return `
  <defs>
    ${paperToothPattern('{{id}}-clay', '#FFFBF0', '#7D6044', 5261, 0.22, 0.18)}
    ${linGrad('{{id}}-pot', [[0, '#C8AE8E'], [0.24, '#F6E8CE'], [0.54, '#FFF8E8'], [0.84, '#E0C8A4'], [1, '#A88A6A']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-rim', [[0, '#FFFDF4'], [0.5, '#F2E2C4'], [1, '#C4A884']], 0, 0, 0, 1)}
    <clipPath id="{{id}}-pot-clip">
      <path d="M74 176 L166 176 L154 252 C136 262 104 262 86 252 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(120, 260, 58, 12, 0.34)}

    <!-- Back shaded forest-emerald arching fern fronds -->
    <g id="{{id}}-fern-back">
      ${featheredFernFrond(116, 172, 60, 114, 10, 128, 12, 16, '#3A6624', '#4B7A2D', '#243E14')}
      ${featheredFernFrond(124, 172, 180, 114, 230, 128, 12, 16, '#3A6624', '#4B7A2D', '#243E14')}
      ${featheredFernFrond(118, 170, 84, 88, 38, 48, 12, 16, '#447429', '#568834', '#243E14')}
      ${featheredFernFrond(122, 170, 156, 88, 202, 48, 12, 16, '#447429', '#568834', '#243E14')}
      ${featheredFernFrond(120, 170, 112, 86, 104, 18, 13, 16, '#4B7D2E', '#62983A', '#243E14')}
    </g>

    <!-- Mid moss-green & lush sunlit chartreuse feathered fern fronds -->
    <g id="{{id}}-fern-mid">
      ${featheredFernFrond(114, 174, 56, 144, 8, 178, 11, 15, '#5E9234', '#7DB042', '#2C4B18')}
      ${featheredFernFrond(126, 174, 184, 144, 232, 178, 11, 15, '#5E9234', '#7DB042', '#2C4B18')}
      ${featheredFernFrond(118, 172, 68, 102, 18, 82, 12, 16, '#76AC3C', '#9EC84C', '#2E4F18')}
      ${featheredFernFrond(122, 172, 172, 102, 222, 82, 12, 16, '#76AC3C', '#9EC84C', '#2E4F18')}
      ${featheredFernFrond(119, 170, 98, 92, 68, 28, 12, 15, '#86BC42', '#B4D654', '#2E4F18')}
      ${featheredFernFrond(121, 170, 146, 92, 174, 30, 12, 15, '#86BC42', '#B4D654', '#2E4F18')}
    </g>

    <!-- Hero sunlit top fountain fronds & curling fiddlehead shoots catching warm magical light -->
    <g id="{{id}}-fern-front">
      ${featheredFernFrond(120, 174, 126, 104, 134, 26, 12, 15, '#AED454', '#D6EC70', '#34541C')}
      ${featheredFernFrond(116, 176, 82, 142, 42, 158, 10, 14, '#9AC648', '#C8E262', '#34541C')}
      ${featheredFernFrond(124, 176, 160, 142, 198, 158, 10, 14, '#9AC648', '#C8E262', '#34541C')}
      <!-- Tender curled chartreuse fiddlehead sprouts emerging from crown -->
      <path d="M117 166 C112 146 104 132 108 124 C112 120 116 124 113 128" fill="none" stroke="#B6DA5C" stroke-width="2.4"/>
      <path d="M123 166 C128 144 136 130 132 122 C128 118 124 122 127 126" fill="none" stroke="#C4E46A" stroke-width="2.4"/>
    </g>

    <!-- Hand-thrown botanical cream stoneware pot (grounded at y=258 matching Enchanted Library floor!) -->
    <g id="{{id}}-stoneware-pot">
      <ellipse cx="120" cy="172" rx="48" ry="8" fill="#46321E" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
      <path d="M74 176 L166 176 L154 252 C136 262 104 262 86 252 Z" fill="url(#{{id}}-pot)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <g clip-path="url(#{{id}}-pot-clip)">
        <!-- Cast rim underside shadow & warm terracotta base glaze band -->
        <rect x="70" y="176" width="100" height="10" fill="#4A2A14" opacity="0.28"/>
        <path d="M78 238 Q120 248 162 238 L160 262 L80 262 Z" fill="#C98E5C" opacity="0.48"/>
        <!-- Hand-painted sage botanical fern sprig motif on pot belly (matches 02-Enchanted-Library.png!) -->
        <g stroke="#547438" fill="#70944C">
          <path d="M120 242 Q120 218 120 198" fill="none" stroke-width="1.7"/>
          <ellipse cx="111" cy="230" rx="7" ry="3.2" transform="rotate(-32 111 230)" stroke-width="0.9"/>
          <ellipse cx="129" cy="230" rx="7" ry="3.2" transform="rotate(32 129 230)" stroke-width="0.9"/>
          <ellipse cx="110" cy="218" rx="7.5" ry="3.4" transform="rotate(-34 110 218)" stroke-width="0.9"/>
          <ellipse cx="130" cy="218" rx="7.5" ry="3.4" transform="rotate(34 130 218)" stroke-width="0.9"/>
          <ellipse cx="112" cy="206" rx="6" ry="2.8" transform="rotate(-28 112 206)" stroke-width="0.9"/>
          <ellipse cx="128" cy="206" rx="6" ry="2.8" transform="rotate(28 128 206)" stroke-width="0.9"/>
          <ellipse cx="120" cy="196" rx="3.4" ry="5.5" stroke-width="0.9"/>
        </g>
        <path d="M88 184 L96 248" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.48"/>
        <rect x="70" y="174" width="100" height="88" fill="url(#{{id}}-clay)"/>
      </g>
      <path d="M74 176 L166 176 L154 252 C136 262 104 262 86 252 Z" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <!-- Rolled glazed stoneware rim lip -->
      <rect x="66" y="164" width="108" height="16" rx="6.5" fill="url(#{{id}}-rim)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <line x1="74" y1="168.5" x2="166" y2="168.5" stroke="#FFFFFF" stroke-width="1.7" opacity="0.82"/>
    </g>
  </g>`;
}

/**
 * 24. Luminous drooping lavender fairy bellflowers blossoming in a mossy celadon stoneware urn (240 x 280).
 */
function buildFairyBlossomBody(): string {
  const bell = (bx: number, by: number, rot: number, sc: number) => `
    <g transform="translate(${bx} ${by}) rotate(${rot}) scale(${sc})">
      <circle cx="0" cy="14" r="20" fill="url(#{{id}}-bell-glow)"/>
      <path d="M-4 -10 C-14 -4 -18 8 -20 18 Q-10 14 -6 22 Q0 15 6 22 Q10 14 20 18 C18 8 14 -4 4 -10 Z"
            fill="url(#{{id}}-petal)" stroke="#4E3474" stroke-width="1.6"/>
      <path d="M-8 16 Q0 24 8 16" fill="none" stroke="#FFF6B8" stroke-width="2" opacity="0.82"/>
      <circle cx="0" cy="17" r="3.4" fill="#FFF8B4"/>
      <path d="M-7 -9 L0 -15 L7 -9 Q0 -6 -7 -9 Z" fill="#5D8838" stroke="#36521E" stroke-width="1.1"/>
    </g>`;

  return `
  <defs>
    <filter id="{{id}}-fairy-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
    ${paperToothPattern('{{id}}-clay', '#F0F8EE', '#3B5440', 5273, 0.2, 0.18)}
    ${linGrad('{{id}}-urn', [[0, '#5A7860'], [0.28, '#8CB092'], [0.56, '#B4D0B6'], [0.85, '#789A7E'], [1, '#4C6852']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-petal', [[0, '#F4E4FF'], [0.45, '#CE9EF2'], [1, '#8C5CC2']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-bell-glow', [[0, '#FFF8C4', 0.65], [0.5, '#E4B8FF', 0.24], [1, '#E4B8FF', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(120, 260, 56, 12, 0.34)}

    <!-- Lush foliage sprays & gracefully arching fairy bellflower stems -->
    <g id="{{id}}-foliage">
      <g transform="translate(106 168) rotate(-145) scale(1.25)">${pointedLeafMarkup(34, 15, '#5A8834', '#2E4C1A')}</g>
      <g transform="translate(134 168) rotate(-35) scale(1.25)">${pointedLeafMarkup(34, 15, '#5A8834', '#2E4C1A')}</g>
      <g transform="translate(110 166) rotate(-118) scale(1.18)">${pointedLeafMarkup(32, 14, '#7AA842', '#2E4C1A')}</g>
      <g transform="translate(130 166) rotate(-62) scale(1.18)">${pointedLeafMarkup(32, 14, '#7AA842', '#2E4C1A')}</g>
      <g transform="translate(102 172) rotate(-168) scale(1.08)">${pointedLeafMarkup(28, 13, '#8EBA4C', '#2E4C1A')}</g>
      <g transform="translate(138 172) rotate(-12) scale(1.08)">${pointedLeafMarkup(28, 13, '#8EBA4C', '#2E4C1A')}</g>
      <!-- Graceful arching stems & slender bud tendrils -->
      <path d="M114 170 C94 128 66 98 48 82 M118 170 C106 112 92 66 86 42 M122 170 C128 110 134 62 146 38 M126 170 C148 126 174 96 192 84 M120 170 C118 128 116 90 116 56"
            fill="none" stroke="#3D6424" stroke-width="2.7"/>
      <path d="M112 146 C94 134 74 132 58 142 M128 146 C146 134 166 132 182 142" fill="none" stroke="#4D782C" stroke-width="2"/>
    </g>

    <!-- Luminous drooping fairy bellflowers & hanging lilac buds -->
    <g id="{{id}}-blossoms">
      ${bell(46, 94, 24, 0.88)}
      ${bell(76, 114, 18, 0.84)}
      ${bell(84, 54, 12, 0.96)}
      ${bell(116, 68, -2, 1.02)}
      ${bell(148, 50, -14, 0.94)}
      ${bell(164, 110, -20, 0.84)}
      ${bell(194, 96, -24, 0.88)}
      <!-- Dainty drooping unopened fairy buds -->
      <g fill="url(#{{id}}-petal)" stroke="#4E3474" stroke-width="1.3">
        <path d="M58 140 C52 146 53 156 59 158 C65 156 64 146 58 140 Z"/>
        <path d="M182 140 C176 146 175 156 181 158 C187 156 188 146 182 140 Z"/>
      </g>
      <!-- Floating magical golden fairy dust sparkles -->
      <g filter="url(#{{id}}-fairy-blur)" opacity="0.65">
        <circle cx="96" cy="96" r="8" fill="#FFF8B4"/><circle cx="154" cy="78" r="7" fill="#FFF8B4"/>
      </g>
      <path d="${sparkleGlintPath(98, 94, 8)}" fill="#FFFFE8" stroke="#D49622" stroke-width="0.7"/>
      <path d="${sparkleGlintPath(154, 74, 7)}" fill="#FFFFE8" stroke="#D49622" stroke-width="0.7"/>
      <path d="${sparkleGlintPath(62, 62, 6)}" fill="#FFFFE8" stroke="#D49622" stroke-width="0.7"/>
      <path d="${sparkleGlintPath(184, 62, 6)}" fill="#FFFFE8" stroke="#D49622" stroke-width="0.7"/>
    </g>

    <!-- Mossy celadon glazed ceramic urn with embossed vine band -->
    <g id="{{id}}-celadon-urn">
      <path d="M74 176 L166 176 C168 208 162 234 150 250 L156 260 L84 260 L90 250 C78 234 72 208 74 176 Z"
            fill="url(#{{id}}-urn)" stroke="#324A36" stroke-width="2.4"/>
      <!-- Soft mossy velvet patches hugging urn rim -->
      <path d="M74 178 C84 186 98 182 108 188 C122 182 138 188 152 182 L166 178 L166 170 L74 170 Z" fill="#6E9440" opacity="0.62"/>
      <path d="M84 212 Q102 202 120 212 Q138 222 156 212" fill="none" stroke="#E0F0DC" stroke-width="1.6" opacity="0.72"/>
      <path d="M88 186 L94 244" fill="none" stroke="#FFFFFF" stroke-width="3.6" opacity="0.38"/>
      <rect x="68" y="164" width="104" height="15" rx="6" fill="url(#{{id}}-urn)" stroke="#324A36" stroke-width="2.3"/>
      <line x1="76" y1="168.5" x2="164" y2="168.5" stroke="#EEF8EC" stroke-width="1.6" opacity="0.78"/>
      <rect x="70" y="164" width="100" height="98" fill="url(#{{id}}-clay)" opacity="0.55" pointer-events="none"/>
    </g>
  </g>`;
}

/**
 * 25. Sculpted blush-pink English cabbage rose topiary in a gilded fluted cream porcelain urn (240 x 280).
 */
function buildRoseTopiaryBody(): string {
  const leafSpots: ReadonlyArray<readonly [number, number, number, string]> = [
    [66, 94, -162, '#3D6A24'], [78, 56, -124, '#4C7E2E'], [118, 36, -90, '#5E9236'],
    [160, 56, -54, '#4C7E2E'], [174, 94, -18, '#3D6A24'], [166, 128, 22, '#3A6422'],
    [74, 128, 158, '#3A6422'], [98, 42, -108, '#78AA3E'], [142, 42, -72, '#78AA3E'],
    [66, 74, -144, '#6A9C38'], [174, 74, -36, '#6A9C38'], [120, 140, 90, '#4A7A2C'],
  ];
  const roses: ReadonlyArray<readonly [number, number, number]> = [
    [94, 62, 13], [122, 48, 14], [148, 64, 13], [78, 92, 13], [110, 82, 15],
    [142, 86, 14], [164, 96, 12], [90, 118, 13], [124, 114, 15], [150, 120, 13],
    [108, 136, 11], [136, 136, 11],
  ];

  return `
  <defs>
    ${paperToothPattern('{{id}}-porc', '#FFFDF6', '#7A5E42', 5281, 0.2, 0.16)}
    ${linGrad('{{id}}-urn', [[0, '#D4C2A6'], [0.28, '#FFFDF6'], [0.58, '#FAF0DC'], [0.86, '#DEC8A6'], [1, '#B49A7A']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-gold', [[0, '#8A5612'], [0.28, '#FCE27C'], [0.54, '#FFF6BC'], [0.8, '#D29224'], [1, '#6E400C']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-bush', [[0, '#72A43A'], [0.56, '#48762A'], [1, '#2B4C18']], 0.44, 0.38, 0.56)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(120, 262, 54, 11, 0.34)}

    <!-- Twisted wooden topiary trunk wrapped with dainty climbing ivy -->
    <g id="{{id}}-trunk">
      <path d="M113 134 C112 152 115 166 113 182 L127 182 C125 166 128 152 127 134 Z" fill="#8C5628" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <path d="M116 140 Q120 158 117 178" fill="none" stroke="#D89E5A" stroke-width="2" opacity="0.68"/>
      <path d="M112 174 C126 168 128 156 113 148" fill="none" stroke="#446E24" stroke-width="2"/>
      <g transform="translate(128 162) rotate(-24) scale(0.72)">${pointedLeafMarkup(18, 9, '#8EB842', '#345218')}</g>
      <g transform="translate(111 154) rotate(-156) scale(0.7)">${pointedLeafMarkup(18, 9, '#7AA43A', '#345218')}</g>
    </g>

    <!-- Lush sculpted English garden rose sphere -->
    <g id="{{id}}-rose-canopy">
      ${leafSpots.map(([lx, ly, rot, col]) => `<g transform="translate(${lx} ${ly}) rotate(${rot})">${pointedLeafMarkup(26, 13, col, '#264214')}</g>`).join('')}
      <circle cx="120" cy="92" r="56" fill="url(#{{id}}-bush)" stroke="#2A4816" stroke-width="2.2"/>
      <!-- Inner sunlit leaf tufts behind roses -->
      <g transform="translate(102 96) rotate(-135)">${pointedLeafMarkup(20, 10, '#88B442', '#2B4A16')}</g>
      <g transform="translate(138 96) rotate(-45)">${pointedLeafMarkup(20, 10, '#88B442', '#2B4A16')}</g>
      <!-- 12 layered blush-pink & cream cabbage roses -->
      ${roses.map(([rx, ry, rr], i) => storybookRoseBloom(rx, ry, rr, i % 3 === 0 ? '#F9C4D4' : '#F296B2', i % 3 === 0 ? '#EB8CA8' : '#DE688C', '#FFF0F4')).join('')}
    </g>

    <!-- Fluted classical cream-porcelain pedestal urn with gilded brass bands -->
    <g id="{{id}}-porcelain-urn">
      <path d="M78 184 L162 184 C162 212 152 232 138 242 L148 254 L92 254 L102 242 C88 232 78 212 78 184 Z"
            fill="url(#{{id}}-urn)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <!-- Classical vertical flutes on porcelain urn belly -->
      <g stroke="#B89E7E" stroke-width="1.35" opacity="0.65">
        <line x1="94" y1="190" x2="100" y2="236"/><line x1="107" y1="190" x2="110" y2="238"/>
        <line x1="120" y1="190" x2="120" y2="240"/><line x1="133" y1="190" x2="130" y2="238"/>
        <line x1="146" y1="190" x2="140" y2="236"/>
      </g>
      <!-- Burnished gilded-brass crown rim, waist ring & stepped foot -->
      <rect x="72" y="173" width="96" height="13" rx="4.5" fill="url(#{{id}}-gold)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <line x1="78" y1="177" x2="162" y2="177" stroke="#FFFFD4" stroke-width="1.5" opacity="0.82"/>
      <ellipse cx="120" cy="242" rx="22" ry="5" fill="url(#{{id}}-gold)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <rect x="84" y="250" width="72" height="12" rx="4" fill="url(#{{id}}-gold)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <line x1="90" y1="254" x2="150" y2="254" stroke="#FFFFD4" stroke-width="1.4" opacity="0.78"/>
      <rect x="74" y="174" width="92" height="88" fill="url(#{{id}}-porc)" opacity="0.48" pointer-events="none"/>
    </g>
  </g>`;
}

/**
 * 19. Sugar-plum fluted pastel rose glass table lantern with scalloped mint porcelain canopy (300 x 300).
 */
function buildSugarLanternBody(): string {
  return `
  <defs>
    <filter id="{{id}}-soft-glow" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="10"/></filter>
    ${radGrad('{{id}}-aura', [[0, '#FFFFE4', 0.72], [0.48, '#FFC4D8', 0.28], [1, '#FFC4D8', 0]], 0.5, 0.54, 0.5)}
    ${radGrad('{{id}}-rose-glass', [[0, '#FFFFEE'], [0.34, '#FFE6B8'], [0.66, '#FAB2C8'], [1, '#CE688B']], 0.5, 0.5, 0.54)}
    ${linGrad('{{id}}-mint', [[0, '#C4F0E2'], [0.46, '#7CC6B4'], [1, '#4C9284']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-brass', [[0, '#7E4C10'], [0.28, '#FCE27C'], [0.54, '#FFF6C0'], [0.8, '#D29224'], [1, '#6A3C0C']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-globe-clip">
      <path d="M94 156 C94 114 206 114 206 156 C206 206 186 244 150 250 C114 244 94 206 94 156 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <circle cx="150" cy="176" r="108" fill="url(#{{id}}-aura)" filter="url(#{{id}}-soft-glow)"/>
    ${contactShadowEllipse(150, 280, 68, 12, 0.34)}

    <!-- Stepped antique brass pedestal base with beaded collar -->
    <g id="{{id}}-base">
      <path d="M100 278 C104 252 196 252 200 278 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <ellipse cx="150" cy="252" rx="34" ry="7" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <path d="M110 272 Q150 278 190 272" fill="none" stroke="#FFF6C4" stroke-width="1.8" opacity="0.76"/>
    </g>

    <!-- Plump fluted rose-pink frosted glass lantern globe glowing with warm candlelight -->
    <g id="{{id}}-glass-globe">
      <path d="M94 156 C94 114 206 114 206 156 C206 206 186 244 150 250 C114 244 94 206 94 156 Z"
            fill="url(#{{id}}-rose-glass)" stroke="#843E58" stroke-width="2.1"/>
      <g clip-path="url(#{{id}}-globe-clip)">
        <!-- Inner glowing candle flame silhouette -->
        <ellipse cx="150" cy="182" rx="38" ry="44" fill="#FFF8DC" opacity="0.78" filter="url(#{{id}}-soft-glow)"/>
        <path d="M150 154 C161 172 162 194 150 202 C138 194 139 172 150 154 Z" fill="#FFFFF4" opacity="0.94"/>
        <!-- Sculpted glass flute ribs -->
        <g fill="none" stroke="#BC5C80" stroke-width="1.6" opacity="0.52">
          <path d="M122 126 C112 166 118 214 138 248"/><path d="M150 124 L150 250"/>
          <path d="M178 126 C188 166 182 214 162 248"/>
        </g>
        <path d="M108 148 C104 176 110 206 124 230" fill="none" stroke="#FFFFFF" stroke-width="5.2" opacity="0.78"/>
        <path d="M192 152 C196 174 192 198 182 218" fill="none" stroke="#FFE4EE" stroke-width="2.4" opacity="0.56"/>
      </g>
      <path d="M94 156 C94 114 206 114 206 156 C206 206 186 244 150 250 C114 244 94 206 94 156 Z"
            fill="none" stroke="#843E58" stroke-width="2.1"/>
    </g>

    <!-- Scalloped mint-pistachio porcelain ruffled canopy cap with gold beading & finial ring -->
    <g id="{{id}}-mint-cap">
      <path d="M78 134 C94 86 206 86 222 134 Q202 148 184 136 Q168 150 150 138 Q132 150 116 136 Q98 148 78 134 Z"
            fill="url(#{{id}}-mint)" stroke="#2F5A52" stroke-width="2.4"/>
      <path d="M96 122 C112 96 188 96 204 122" fill="none" stroke="#E8FFF8" stroke-width="2.4" opacity="0.65"/>
      <!-- Gold trim beads along scalloped edge -->
      <g fill="#FCE27C" stroke="#7A4C10" stroke-width="1.2">
        <circle cx="96" cy="141" r="4"/><circle cx="132" cy="143" r="4"/><circle cx="168" cy="143" r="4"/><circle cx="204" cy="141" r="4"/>
      </g>
      <path d="M130 98 C136 82 164 82 170 98 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <circle cx="150" cy="74" r="11" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.5"/>
      <circle cx="150" cy="74" r="11" fill="none" stroke="#F8D464" stroke-width="2.8"/>
    </g>
    <path d="${sparkleGlintPath(112, 166, 9)}" fill="#FFFFF4"/>
    <path d="${sparkleGlintPath(192, 178, 8)}" fill="#FFFFF4"/>
  </g>`;
}

/**
 * 29. Gilded filigree cut-crystal prism table lamp shimmering with golden starlight (300 x 300).
 */
function buildCrystalStarlightLampBody(): string {
  return `
  <defs>
    <filter id="{{id}}-soft-glow" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="10"/></filter>
    ${radGrad('{{id}}-aura', [[0, '#FFFFEA', 0.78], [0.46, '#FFE284', 0.34], [0.8, '#CFA8F2', 0.12], [1, '#CFA8F2', 0]], 0.5, 0.48, 0.5)}
    ${radGrad('{{id}}-crystal', [[0, '#FFFFFF'], [0.3, '#FFF8BE'], [0.66, '#E8C6F8'], [1, '#8C68BC']], 0.48, 0.44, 0.56)}
    ${linGrad('{{id}}-brass', [[0, '#78460C'], [0.28, '#FCE27C'], [0.54, '#FFF8C4'], [0.8, '#D29224'], [1, '#64380A']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-prism-clip">
      <polygon points="150,42 216,126 184,218 116,218 84,126"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <circle cx="150" cy="142" r="114" fill="url(#{{id}}-aura)" filter="url(#{{id}}-soft-glow)"/>
    ${contactShadowEllipse(150, 280, 68, 12, 0.34)}

    <!-- Sculpted stepped gilded lotus pedestal base -->
    <g id="{{id}}-pedestal">
      <path d="M96 278 C100 252 200 252 204 278 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <path d="M112 256 C118 242 182 242 188 256 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <rect x="132" y="216" width="36" height="34" rx="5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <ellipse cx="150" cy="233" rx="22" ry="6" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <path d="M108 272 Q150 278 192 272" fill="none" stroke="#FFF6C4" stroke-width="1.8" opacity="0.78"/>
    </g>

    <!-- Cut-crystal diamond prism chamber framed in delicate gold filigree -->
    <g id="{{id}}-crystal-prism">
      <polygon points="150,42 216,126 184,218 116,218 84,126" fill="url(#{{id}}-crystal)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
      <g clip-path="url(#{{id}}-prism-clip)">
        <!-- Faceted luminous prism refraction planes -->
        <polygon points="150,42 120,126 132,218 116,218 84,126" fill="#FFFFFF" opacity="0.34"/>
        <polygon points="150,42 216,126 184,218 168,218 180,126" fill="#5A3688" opacity="0.24"/>
        <polygon points="150,42 180,126 120,126" fill="#FFFFF4" opacity="0.46"/>
        <!-- Radiant glowing celestial starlight core -->
        <circle cx="150" cy="134" r="44" fill="#FFFFEC" opacity="0.65" filter="url(#{{id}}-soft-glow)"/>
        <path d="${handDrawnStarPath(150, 134, 26, 10, 0)}" fill="#FFFFFF" stroke="#E2A428" stroke-width="1.6"/>
        <!-- Gilded filigree mullions -->
        <g fill="none" stroke="#6E3E0C" stroke-width="5.2">
          <polyline points="150,42 120,126 132,218"/><polyline points="150,42 180,126 168,218"/>
          <line x1="84" y1="126" x2="216" y2="126"/>
        </g>
        <g fill="none" stroke="#FCE07A" stroke-width="2.6">
          <polyline points="150,42 120,126 132,218"/><polyline points="150,42 180,126 168,218"/>
          <line x1="84" y1="126" x2="216" y2="126"/>
        </g>
      </g>
      <polygon points="150,42 216,126 184,218 116,218 84,126" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
      <polygon points="150,46 211,126 181,214 119,214 89,126" fill="none" stroke="#FCE280" stroke-width="1.5" opacity="0.72"/>
      <!-- Crown finial -->
      <circle cx="150" cy="36" r="8" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    </g>
    <path d="${sparkleGlintPath(98, 92, 9)}" fill="#FFFFFF"/>
    <path d="${sparkleGlintPath(206, 98, 8)}" fill="#FFFFFF"/>
  </g>`;
}

/**
 * 26. Whimsical cross-hatched oak-cap acorn ceramic teapot & steaming honey-glazed mug (220 x 200).
 */
function buildAcornTeaBody(): string {
  const capHatch: string[] = [];
  for (let i = -3; i <= 4; i += 1) {
    const x = 92 + i * 11;
    capHatch.push(
      `<line x1="${x - 14}" y1="78" x2="${x + 14}" y2="114" stroke="#42200C" stroke-width="1.3" opacity="0.62"/>`,
      `<line x1="${x + 14}" y1="78" x2="${x - 14}" y2="114" stroke="#42200C" stroke-width="1.3" opacity="0.62"/>`,
    );
  }

  return `
  <defs>
    ${paperToothPattern('{{id}}-clay', '#FFF6DC', '#6B3A18', 5291, 0.2, 0.16)}
    ${radGrad('{{id}}-acorn', [[0, '#F6C886'], [0.42, '#D89552'], [0.82, '#A86428'], [1, '#784014']], 0.36, 0.38, 0.64)}
    ${linGrad('{{id}}-cap', [[0, '#9E6234'], [0.45, '#7A4622'], [1, '#4C2810']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-mug', [[0, '#FFFDF4'], [0.5, '#F4E2BE'], [1, '#D6B88C']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-cap-clip">
      <path d="M44 114 C50 78 134 78 140 114 Q92 124 44 114 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(92, 182, 54, 10, 0.32)}
    ${contactShadowEllipse(174, 181, 28, 7, 0.3)}

    <!-- Curved oak-twig spout & knotted branch handle -->
    <g id="{{id}}-teapot">
      <path d="M52 142 C32 136 22 114 34 102 C38 98 44 102 42 108 C36 116 42 126 56 128"
            fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="11"/>
      <path d="M52 142 C32 136 22 114 34 102 C38 98 44 102 42 108 C36 116 42 126 56 128"
            fill="none" stroke="#9C6232" stroke-width="6.5"/>
      <path d="M132 118 C154 112 158 148 132 156" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="10.5"/>
      <path d="M132 118 C154 112 158 148 132 156" fill="none" stroke="#9C6232" stroke-width="6"/>

      <!-- Plump caramel-glazed ceramic acorn teapot belly -->
      <path d="M48 116 C46 154 66 178 92 180 C118 178 138 154 136 116 Z" fill="url(#{{id}}-acorn)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <path d="M60 124 C56 144 64 162 76 170" fill="none" stroke="#FFF6D8" stroke-width="4.2" opacity="0.62"/>
      <!-- Cross-hatched oak acorn cap lid with curled stem finial & leaf -->
      <path d="M44 114 C50 78 134 78 140 114 Q92 124 44 114 Z" fill="url(#{{id}}-cap)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <g clip-path="url(#{{id}}-cap-clip)">
        ${capHatch.join('')}
        <path d="M54 94 Q92 84 130 94" fill="none" stroke="#E4AC72" stroke-width="2.6" opacity="0.58"/>
        <path d="M56 102 C64 90 80 86 96 87" fill="none" stroke="#FFF4DC" stroke-width="3.2" opacity="0.44"/>
      </g>
      <path d="M44 114 C50 78 134 78 140 114 Q92 124 44 114 Z" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <path d="M92 85 C92 72 98 64 106 62" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="6.8"/>
      <path d="M92 85 C92 72 98 64 106 62" fill="none" stroke="#8C5426" stroke-width="3.4"/>
      <g transform="translate(96 76) rotate(-26) scale(0.85)">${pointedLeafMarkup(24, 11, '#84AC3E', '#38521A')}</g>
    </g>

    <!-- Matching honey-cream botanical teacup with delicate dual-contrast rising tea steam -->
    <g id="{{id}}-mug-group">
      <path d="M168 124 C162 114 176 104 172 92 M178 122 C174 112 184 104 180 96" fill="none" stroke="#C8A274" stroke-width="3.4" opacity="0.34"/>
      <path d="M168 124 C162 114 176 104 172 92 M178 122 C174 112 184 104 180 96" fill="none" stroke="#FFFDF4" stroke-width="2" opacity="0.82"/>
      <path d="M188 148 C202 148 202 170 188 170" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="6.5"/>
      <path d="M188 148 C202 148 202 170 188 170" fill="none" stroke="#F4E2BE" stroke-width="3"/>
      <path d="M150 140 L192 140 L188 174 C180 180 162 180 154 174 Z" fill="url(#{{id}}-mug)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <ellipse cx="171" cy="140" rx="21" ry="4.5" fill="#B87638" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <!-- Tiny painted woodland leaf sprig on mug -->
      <path d="M171 171 L171 154" fill="none" stroke="#5A7E34" stroke-width="1.4"/>
      <ellipse cx="166" cy="162" rx="4.5" ry="2.2" transform="rotate(-32 166 162)" fill="#7EA444"/>
      <ellipse cx="176" cy="162" rx="4.5" ry="2.2" transform="rotate(32 176 162)" fill="#7EA444"/>
      <line x1="156" y1="146" x2="158" y2="170" stroke="#FFFFFF" stroke-width="2.5" opacity="0.64"/>
    </g>
  </g>`;
}

/**
 * 27. Crystal fairy snowglobe with glowing toadstool mushroom cottage & golden dust (220 x 200).
 */
function buildFairyGlobeBody(): string {
  return `
  <defs>
    ${woodGradients('{{id}}', 'walnut')}
    ${radGrad('{{id}}-glass', [[0, '#FFFFFF', 0.68], [0.46, '#D8F2FA', 0.28], [0.86, '#90C4DC', 0.42], [1, '#5A8EAE', 0.62]], 0.34, 0.28, 0.72)}
    ${radGrad('{{id}}-sky', [[0, '#E8F8FF'], [0.6, '#BEE2F4'], [1, '#84B4D8']], 0.5, 0.35, 0.65)}
    ${linGrad('{{id}}-cap', [[0, '#EC6656'], [0.55, '#C83B32'], [1, '#8C221E']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-brass', [[0, '#7E4C10'], [0.45, '#FCE27C'], [1, '#78460E']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-globe-clip"><circle cx="110" cy="92" r="62"/></clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(110, 184, 62, 11, 0.34)}

    <!-- Glass sphere interior miniature fairytale diorama -->
    <circle cx="110" cy="92" r="64" fill="url(#{{id}}-sky)" stroke="#3D5262" stroke-width="2.4"/>
    <g clip-path="url(#{{id}}-globe-clip)">
      <!-- Mossy emerald hill & miniature stepping path -->
      <ellipse cx="110" cy="148" rx="64" ry="26" fill="#689842" stroke="#365620" stroke-width="1.6"/>
      <path d="M106 136 C104 144 114 148 112 158 L100 158 C102 148 96 144 102 136 Z" fill="#EAD4A6"/>
      <!-- Tiny woodland fern tufts -->
      <g transform="translate(76 134) rotate(-135) scale(0.7)">${pointedLeafMarkup(22, 10, '#80AE40', '#324E1A')}</g>
      <g transform="translate(144 134) rotate(-45) scale(0.7)">${pointedLeafMarkup(22, 10, '#80AE40', '#324E1A')}</g>
      <!-- Adorable red-spotted toadstool mushroom cottage with glowing arched oak door -->
      <path d="M94 106 L126 106 C128 122 130 132 128 138 L92 138 C90 132 92 122 94 106 Z" fill="#FAF0D8" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <path d="M104 138 L104 123 C104 117 116 117 116 123 L116 138 Z" fill="#FFE684" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
      <circle cx="98" cy="120" r="3.4" fill="#FFF4A4" stroke="${STORYBOOK_INK.wood}" stroke-width="1.1"/>
      <circle cx="122" cy="120" r="3.4" fill="#FFF4A4" stroke="${STORYBOOK_INK.wood}" stroke-width="1.1"/>
      <path d="M74 110 C78 72 142 72 146 110 Q110 116 74 110 Z" fill="url(#{{id}}-cap)" stroke="#681B18" stroke-width="2"/>
      <circle cx="94" cy="92" r="5" fill="#FFFDF4"/><circle cx="114" cy="84" r="4.5" fill="#FFFDF4"/>
      <circle cx="128" cy="98" r="4.8" fill="#FFFDF4"/><circle cx="84" cy="102" r="3.2" fill="#FFFDF4"/>
      <!-- Drifting magical golden fairy dust & sparkles -->
      <path d="${sparkleGlintPath(76, 62, 6.5)}" fill="#FFFFE0" stroke="#D49420" stroke-width="0.6"/>
      <path d="${sparkleGlintPath(142, 66, 6)}" fill="#FFFFE0" stroke="#D49420" stroke-width="0.6"/>
      <path d="${sparkleGlintPath(112, 48, 5.5)}" fill="#FFFFE0" stroke="#D49420" stroke-width="0.6"/>
      <g fill="#FFFFDC" opacity="0.9">
        <circle cx="88" cy="54" r="2.2"/><circle cx="130" cy="52" r="2"/><circle cx="68" cy="82" r="1.8"/>
        <circle cx="152" cy="84" r="2"/><circle cx="100" cy="66" r="1.6"/>
      </g>
    </g>

    <!-- Translucent hand-blown glass reflection shell (dual-contrast over light & dark walls) -->
    <circle cx="110" cy="92" r="64" fill="url(#{{id}}-glass)" stroke="#3D5262" stroke-width="2.4"/>
    <circle cx="110" cy="92" r="61.5" fill="none" stroke="#FFFFFF" stroke-width="1.8" opacity="0.68"/>
    <path d="M68 60 C56 76 56 102 66 120" fill="none" stroke="#FFFFFF" stroke-width="5.5" opacity="0.8"/>
    <path d="M150 68 C156 80 156 96 150 108" fill="none" stroke="#E8FAFF" stroke-width="2.6" opacity="0.54"/>

    <!-- Sculpted walnut & gilded brass pedestal stand -->
    <g id="{{id}}-stand">
      <path d="M60 144 L160 144 L170 178 C144 186 76 186 50 178 Z" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <rect x="58" y="142" width="104" height="8" rx="3.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <rect x="86" y="158" width="48" height="14" rx="4" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
      <line x1="94" y1="165" x2="126" y2="165" stroke="#7A4810" stroke-width="1.4" opacity="0.72"/>
    </g>
  </g>`;
}

/**
 * 28. Gleaming miniature engraved antique brass celestial armillary astrolabe (220 x 200).
 */
function buildBrassAstrolabeBody(): string {
  const ticks: string[] = [];
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const x1 = round2(110 + Math.cos(a) * 51);
    const y1 = round2(82 + Math.sin(a) * 51);
    const x2 = round2(110 + Math.cos(a) * 56);
    const y2 = round2(82 + Math.sin(a) * 56);
    ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#5A320A" stroke-width="1.1"/>`);
  }

  return `
  <defs>
    ${linGrad('{{id}}-brass', [[0, '#72420A'], [0.26, '#F4C44E'], [0.5, '#FFF8C4'], [0.78, '#CE8C20'], [1, '#5E3408']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-sun', [[0, '#FFFFEE'], [0.48, '#FFE06A'], [1, '#C88018']], 0.44, 0.4, 0.6)}
    ${linGrad('{{id}}-wood', [[0, '#965A2A'], [0.5, '#6C3C1A'], [1, '#44220C']], 0, 0, 1, 0)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(110, 184, 54, 10, 0.34)}

    <!-- Turned brass & mahogany pedestal base -->
    <g id="{{id}}-pedestal">
      <path d="M68 180 C74 162 146 162 152 180 Z" fill="url(#{{id}}-wood)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
      <ellipse cx="110" cy="166" rx="28" ry="6" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <rect x="104" y="136" width="12" height="30" rx="3" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <ellipse cx="110" cy="150" rx="10" ry="4.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
      <path d="M76 176 Q110 182 144 176" fill="none" stroke="#D89E64" stroke-width="1.4" opacity="0.6"/>
    </g>

    <!-- Tilted celestial axis shaft -->
    <line x1="76" y1="30" x2="144" y2="134" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5"/>
    <line x1="76" y1="30" x2="144" y2="134" stroke="#F8D86C" stroke-width="2.4"/>
    <circle cx="75" cy="28" r="5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>

    <!-- Intersecting 3D antique brass armillary rings (true front/back depth!) -->
    <g id="{{id}}-rings" fill="none">
      <!-- Back meridian & ecliptic arcs -->
      <ellipse cx="110" cy="82" rx="54" ry="20" transform="rotate(-28 110 82)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="8.5"/>
      <ellipse cx="110" cy="82" rx="54" ry="20" transform="rotate(-28 110 82)" stroke="#B6781C" stroke-width="4.8"/>
      <ellipse cx="110" cy="82" rx="22" ry="54" transform="rotate(20 110 82)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="8.5"/>
      <ellipse cx="110" cy="82" rx="22" ry="54" transform="rotate(20 110 82)" stroke="#DA9E2C" stroke-width="4.8"/>
      <!-- Glowing golden celestial sun & orbiting crescent core -->
      <path d="${handDrawnStarPath(110, 82, 18, 8.5, 0)}" fill="#FCE276" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>
      <circle cx="110" cy="82" r="9.5" fill="url(#{{id}}-sun)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
      <path d="M138 66 C133 67 132 72 135 75 C137 77 141 77 143 74 C139 75 137 72 138 66 Z" fill="#FFF8CC" stroke="#7A4A10" stroke-width="1"/>
      <!-- Engraved outer degree ring -->
      <circle cx="110" cy="82" r="54" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="10"/>
      <circle cx="110" cy="82" r="54" stroke="url(#{{id}}-brass)" stroke-width="6.2"/>
      ${ticks.join('')}
      <!-- Bright specular outer ring highlight -->
      <path d="M68 48 A54 54 0 0 1 152 48" stroke="#FFFFD8" stroke-width="1.6" opacity="0.72"/>
    </g>
  </g>`;
}

/**
 * 30. Plush 3/4 organic storybook tufted emerald-velvet wingback armchair with scrolled arms & star cushion (400 x 400).
 */
function buildRoyalVelvetChairBody(): string {
  const backD =
    'M76 232 C56 174 52 104 78 66 C98 38 136 46 158 38 C176 30 224 30 242 38 C264 46 302 38 322 66 C348 104 344 174 324 232 Z';
  return `
  <defs>
    ${velvetToothPattern('{{id}}-nap', '#8FD6AE', '#0F2A1C', 5303, 0.24, 0.26)}
    ${radGrad('{{id}}-emerald', [[0, '#62AC83'], [0.4, '#347A56'], [0.78, '#1E5038'], [1, '#113022']], 0.44, 0.28, 0.68)}
    ${radGrad('{{id}}-wing-shade', [[0, '#4F9872'], [0.58, '#286446'], [1, '#133626']], 0.5, 0.4, 0.62)}
    ${radGrad('{{id}}-cushion', [[0, '#72BE94'], [0.42, '#3C8660'], [0.84, '#21563C'], [1, '#153828']], 0.46, 0.3, 0.66)}
    ${radGrad('{{id}}-tuft-dimple', [[0, '#0C2418', 0.52], [0.55, '#194630', 0.16], [1, '#194630', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-brass', [[0, '#78460C'], [0.28, '#FCE27C'], [0.54, '#FFF8C0'], [0.8, '#CE8C20'], [1, '#64380A']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-bolster', [[0, '#5460AA'], [0.5, '#303874'], [1, '#1B1F4A']], 0.44, 0.34, 0.64)}
    <clipPath id="{{id}}-back-clip"><path d="${backD}"/></clipPath>
    <clipPath id="{{id}}-cushion-clip">
      <path d="M84 242 C110 222 290 222 316 242 C326 266 324 298 310 310 C248 320 152 320 90 310 C76 298 74 266 84 242 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(200, 377, 142, 18, 0.36)}

    <!-- Rear shaded turned legs & front carved gilded cabriole bun legs (grounded at y=376) -->
    <g id="{{id}}-legs">
      <path d="M126 336 L142 336 L138 366 C132 370 124 370 122 366 Z" fill="#8C5818" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <path d="M258 336 L274 336 L278 366 C276 370 268 370 262 366 Z" fill="#8C5818" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <!-- Front left curved gilded leg + bun foot -->
      <path d="M88 334 L120 334 C118 350 116 362 114 372 C106 380 92 380 86 372 C86 362 88 348 88 334 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <ellipse cx="100" cy="368" rx="13" ry="7" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <path d="M94 342 L94 364" fill="none" stroke="#FFF6C4" stroke-width="2.2" opacity="0.72"/>
      <!-- Front right curved gilded leg + bun foot -->
      <path d="M280 334 L312 334 C312 348 314 362 314 372 C308 380 294 380 286 372 C284 362 282 350 280 334 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <ellipse cx="300" cy="368" rx="13" ry="7" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <path d="M294 342 L294 364" fill="none" stroke="#FFF6C4" stroke-width="2.2" opacity="0.72"/>
    </g>

    <!-- Sculpted Baroque scalloped Queen Anne winged velvet backrest -->
    <g id="{{id}}-wingback">
      <!-- Carved antique-gold rococo outer frame molding -->
      <path d="${backD}" fill="url(#{{id}}-emerald)" stroke="url(#{{id}}-brass)" stroke-width="10"/>
      <g clip-path="url(#{{id}}-back-clip)">
        <!-- Lush curved wingback side cheeks wrapping forward to shelter the reader -->
        <path d="M54 58 C88 76 106 124 104 236 L50 236 Z" fill="url(#{{id}}-wing-shade)"/>
        <path d="M346 58 C312 76 294 124 296 236 L350 236 Z" fill="url(#{{id}}-wing-shade)"/>
        <path d="M80 68 C100 104 106 162 102 232" fill="none" stroke="#0E2A1C" stroke-width="10" opacity="0.38"/>
        <path d="M320 68 C300 104 294 162 298 232" fill="none" stroke="#0E2A1C" stroke-width="10" opacity="0.38"/>
        <path d="M68 88 C78 124 84 168 82 212" fill="none" stroke="#8ED8B0" stroke-width="4" opacity="0.34"/>
        <path d="M332 88 C322 124 316 168 318 212" fill="none" stroke="#8ED8B0" stroke-width="4" opacity="0.34"/>

        <!-- Pillowy diamond button-tufting shading & soft creases -->
        <g stroke="#0F2D1E" stroke-width="2" opacity="0.46">
          <line x1="150" y1="98" x2="200" y2="138"/><line x1="250" y1="98" x2="200" y2="138"/>
          <line x1="150" y1="98" x2="200" y2="62"/><line x1="250" y1="98" x2="200" y2="62"/>
          <line x1="150" y1="178" x2="200" y2="138"/><line x1="250" y1="178" x2="200" y2="138"/>
          <line x1="150" y1="98" x2="114" y2="138"/><line x1="250" y1="98" x2="286" y2="138"/>
        </g>
        <!-- Soft radial dimple wells + gleaming gilded tuft buttons -->
        ${[
          [200, 66], [150, 98], [250, 98], [200, 138], [150, 178], [250, 178],
        ]
          .map(
            ([bx, by]) =>
              `<circle cx="${bx}" cy="${by}" r="14" fill="url(#{{id}}-tuft-dimple)"/>` +
              `<circle cx="${bx}" cy="${by}" r="5.2" fill="url(#{{id}}-brass)" stroke="#2A1808" stroke-width="1.25"/>`,
          )
          .join('')}
        <!-- Upper sunlit velvet crown sheen -->
        <path d="M126 54 Q200 34 274 54" fill="none" stroke="#9CE0BA" stroke-width="4.5" opacity="0.4"/>
        <rect x="52" y="28" width="296" height="212" fill="url(#{{id}}-nap)"/>
      </g>
      <path d="${backD}" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
      <!-- Carved gilded shell & star crest crowning the wingback -->
      <path d="M168 38 C178 18 222 18 232 38 Q200 48 168 38 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <path d="${handDrawnStarPath(200, 32, 9, 4, 0)}" fill="#FFF8CC"/>
    </g>

    <!-- Scalloped emerald apron skirt with gold bullion trim & plump domed velvet seat cushion -->
    <g id="{{id}}-seat">
      <path d="M78 300 L322 300 L316 338 Q258 348 200 342 Q142 348 84 338 Z" fill="#1D4B34" stroke="#10291D" stroke-width="2.6"/>
      <path d="M84 330 Q142 340 200 334 Q258 340 316 330" fill="none" stroke="url(#{{id}}-brass)" stroke-width="3.6" stroke-dasharray="7 3"/>
      <path d="M84 242 C110 222 290 222 316 242 C326 266 324 298 310 310 C248 320 152 320 90 310 C76 298 74 266 84 242 Z"
            fill="url(#{{id}}-cushion)" stroke="#10291D" stroke-width="2.6"/>
      <g clip-path="url(#{{id}}-cushion-clip)">
        <path d="M94 252 C142 234 258 234 306 252" fill="none" stroke="#9ADBB6" stroke-width="5.5" opacity="0.46"/>
        <path d="M82 296 Q200 312 318 296 L318 320 L82 320 Z" fill="#0F2A1C" opacity="0.34"/>
        <rect x="74" y="220" width="252" height="104" fill="url(#{{id}}-nap)" opacity="0.72"/>
      </g>
      <path d="M84 242 C110 222 290 222 316 242 C326 266 324 298 310 310 C248 320 152 320 90 310 C76 298 74 266 84 242 Z"
            fill="none" stroke="#10291D" stroke-width="2.6"/>
      <!-- Seat cushion gold piping cord -->
      <path d="M88 282 Q200 296 312 282" fill="none" stroke="#76C298" stroke-width="2" opacity="0.45"/>
    </g>

    <!-- Midnight-sapphire velvet celestial star throw pillow nestled comfortably in seat -->
    <g id="{{id}}-star-pillow" transform="translate(200 222) rotate(-3)">
      <path d="M-54 -34 C-20 -42 20 -42 54 -34 C62 -10 62 16 54 38 C20 46 -20 46 -54 38 C-62 16 -62 -10 -54 -34 Z"
            fill="url(#{{id}}-bolster)" stroke="#181A3E" stroke-width="2.4"/>
      <path d="M-50 -30 C-18 -37 18 -37 50 -30 C57 -8 57 14 50 34 C18 41 -18 41 -50 34 C-57 14 -57 -8 -50 -30 Z"
            fill="none" stroke="#F6CE62" stroke-width="2" stroke-dasharray="6 4"/>
      <path d="${handDrawnStarPath(0, 2, 22, 9.5, 0)}" fill="#FCE276" stroke="#8C5814" stroke-width="1.4"/>
      <path d="${sparkleGlintPath(-32, -12, 6)}" fill="#FFF6C0"/>
      <path d="${sparkleGlintPath(32, -10, 6)}" fill="#FFF6C0"/>
      <path d="${sparkleGlintPath(28, 20, 5)}" fill="#FFF6C0"/>
    </g>

    <!-- Lush outward-sweeping 3/4 rolled velvet scroll arms with brass nailhead trim -->
    <g id="{{id}}-arms">
      <!-- Left rolled scroll arm -->
      <path d="M44 218 C34 184 64 166 96 184 C112 194 114 222 108 258 C104 284 106 314 106 336 L68 336 C50 302 44 256 44 218 Z"
            fill="url(#{{id}}-emerald)" stroke="#10291D" stroke-width="2.6"/>
      <path d="M52 212 C48 188 76 180 94 196 C106 208 100 236 82 242 C64 246 54 232 52 212 Z"
            fill="#276244" stroke="#10291D" stroke-width="2.2"/>
      <path d="M56 204 C62 188 84 186 94 200" fill="none" stroke="#90D6AF" stroke-width="3" opacity="0.54"/>
      <path d="M62 240 C74 268 78 302 74 334" fill="none" stroke="url(#{{id}}-brass)" stroke-width="2.4" stroke-dasharray="2 6"/>
      <!-- Right rolled scroll arm -->
      <path d="M356 218 C366 184 336 166 304 184 C288 194 286 222 292 258 C296 284 294 314 294 336 L332 336 C350 302 356 256 356 218 Z"
            fill="url(#{{id}}-emerald)" stroke="#10291D" stroke-width="2.6"/>
      <path d="M348 212 C352 188 324 180 306 196 C294 208 300 236 318 242 C336 246 346 232 348 212 Z"
            fill="#276244" stroke="#10291D" stroke-width="2.2"/>
      <path d="M344 204 C338 188 316 186 306 200" fill="none" stroke="#90D6AF" stroke-width="3" opacity="0.54"/>
      <path d="M338 240 C326 268 322 302 326 334" fill="none" stroke="url(#{{id}}-brass)" stroke-width="2.4" stroke-dasharray="2 6"/>
    </g>
  </g>`;
}

/**
 * 31. Sculpted golden-brass & starry sapphire-enamel celestial scholar lectern (400 x 400).
 */
function buildStarlightLecternBody(): string {
  return `
  <defs>
    ${paperToothPattern('{{id}}-tooth', '#FFF6D8', '#222652', 5323, 0.2, 0.2)}
    ${linGrad('{{id}}-brass', [[0, '#72420A'], [0.22, '#F2BE48'], [0.48, '#FFF6BE'], [0.76, '#CA861E'], [1, '#5E3408']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-brass-v', [[0, '#FFF2A8'], [0.38, '#E6AA34'], [0.8, '#AA6A14'], [1, '#5E3408']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sapphire', [[0, '#5A6BB4'], [0.5, '#344080'], [1, '#1B224C']], 0.5, 0.44, 0.6)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(200, 382, 126, 15, 0.36)}

    <!-- Sculpted gilded-brass pedestal base with curved acanthus scroll brackets -->
    <g id="{{id}}-base-pillar">
      <path d="M90 380 C96 346 132 328 148 294 L148 186 L252 186 L252 294 C268 328 304 346 310 380 Z"
            fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
      <!-- Stepped plinth base molding -->
      <rect x="82" y="366" width="236" height="16" rx="5" fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <line x1="90" y1="370" x2="310" y2="370" stroke="#FFFFD4" stroke-width="1.8" opacity="0.78"/>
      <!-- Carved side scroll volutes supporting desk wings -->
      <path d="M148 192 C112 192 102 224 120 236 C134 244 146 230 138 220" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="12"/>
      <path d="M148 192 C112 192 102 224 120 236 C134 244 146 230 138 220" fill="none" stroke="#F4C652" stroke-width="7"/>
      <path d="M252 192 C288 192 298 224 280 236 C266 244 254 230 262 220" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="12"/>
      <path d="M252 192 C288 192 298 224 280 236 C266 244 254 230 262 220" fill="none" stroke="#F4C652" stroke-width="7"/>

      <!-- Recessed starry sapphire-enamel front pillar medallion -->
      <rect x="164" y="206" width="72" height="122" rx="10" fill="url(#{{id}}-sapphire)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
      <rect x="169" y="211" width="62" height="112" rx="7" fill="none" stroke="#FCE27C" stroke-width="1.6" opacity="0.82"/>
      <!-- Celestial star emblem & constellation dots -->
      <path d="${handDrawnStarPath(200, 268, 24, 9.5, 0)}" fill="#FCE47A" stroke="#7A4810" stroke-width="1.3"/>
      <path d="${sparkleGlintPath(200, 268, 12)}" fill="#FFFFFF"/>
      <circle cx="182" cy="230" r="2.2" fill="#FFF6C0"/><circle cx="218" cy="234" r="2.2" fill="#FFF6C0"/>
      <circle cx="184" cy="304" r="2.2" fill="#FFF6C0"/><circle cx="216" cy="306" r="2.2" fill="#FFF6C0"/>
    </g>

    <!-- Angled velvet-lined sapphire scholar reading desk with ornate brass scroll frame -->
    <g id="{{id}}-reading-desk">
      <!-- Crown crest behind desk top -->
      <path d="M168 106 C180 86 220 86 232 106 Z" fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <circle cx="200" cy="94" r="5" fill="#FFFFD4"/>
      <!-- Angled desk slab -->
      <path d="M74 106 L326 106 L354 188 L46 188 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
      <path d="M88 116 L312 116 L334 178 L66 178 Z" fill="url(#{{id}}-sapphire)" stroke="#7A4C10" stroke-width="2.2"/>
      <path d="M96 122 L304 122 L322 172 L78 172 Z" fill="none" stroke="#FCE07A" stroke-width="1.4" stroke-dasharray="8 4" opacity="0.72"/>
      <path d="${sparkleGlintPath(200, 146, 14, 0.65)}" fill="#FCE47A" opacity="0.72"/>
      <!-- Molded brass book-stop ledge lip -->
      <rect x="44" y="178" width="312" height="18" rx="6" fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.5"/>
      <line x1="54" y1="183" x2="346" y2="183" stroke="#FFFFD4" stroke-width="2" opacity="0.82"/>
      <rect x="46" y="106" width="308" height="276" fill="url(#{{id}}-tooth)" opacity="0.34" pointer-events="none"/>
    </g>
  </g>`;
}

export const detailAssets: SvgAssetDef[] = [
  // 1. detail-cherry-rug (Required — shown in 04-Decorating & 08-Decorating-on-a-laptop!)
  {
    id: 'detail-cherry-rug',
    name: 'Cherry rug',
    ariaLabel: 'Wide foreshortened scalloped rose-pink braided oval rug woven with white five-petal cherry blossoms',
    viewBox: '0 0 628 132',
    anchor: { x: 314, y: 64 },
    group: 'detail',
    body: foreshortenedBraidedRugMarkup('{{id}}', 'cherry'),
  },

  // 2. detail-wall-strawberries (Required — Living Room Look A)
  {
    id: 'detail-wall-strawberries',
    name: 'Strawberry ochre wallpaper',
    ariaLabel: 'Warm sunlit ochre cottage wallpaper patterned with small varied painted strawberries',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: buildStorybookStrawberryWallBody(),
  },

  // 3. detail-wall-stars (Required — Living Room Look B & free starter alt)
  {
    id: 'detail-wall-stars',
    name: 'Moonbeam star wallpaper',
    ariaLabel: 'Soft blue-violet twilight cottage wallpaper with watercolour paper washes and scattered golden five-point stars',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: buildStorybookStarWallBody(),
  },

  // 4. detail-frame-botanical (Required — Living Room Look A)
  {
    id: 'detail-frame-botanical',
    name: 'Strawberry botanical frame',
    ariaLabel: 'Carved wavy honey-oak picture frame holding a botanical painting of two ripe strawberries, leaves, and a white blossom',
    viewBox: '0 0 202 174',
    anchor: { x: 101, y: 87 },
    group: 'detail',
    body: buildStorybookBotanicalFrameBody(),
  },

  // 5. detail-frame-moon (Required — Living Room Look B & free starter alt)
  {
    id: 'detail-frame-moon',
    name: 'Crescent moon frame',
    ariaLabel: 'Carved wavy honey-oak picture frame holding a twilight painting of a glowing crescent moon, pastel clouds, and jagged alpine mountains',
    viewBox: '0 0 202 174',
    anchor: { x: 101, y: 87 },
    group: 'detail',
    body: buildStorybookMoonFrameBody(),
  },

  // 6. detail-oak-floor (Required — Living Room Look A)
  {
    id: 'detail-oak-floor',
    name: 'Honey-oak floor',
    ariaLabel: 'Warm honey-oak receding timber floorboards with layered skirting board, per-plank grain, and afternoon light',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: buildStorybookOakFloorBody(),
  },

  // 7. detail-pale-floor (Required — free starter alt & cottage option)
  {
    id: 'detail-pale-floor',
    name: 'Pale birch floor',
    ariaLabel: 'Light honey-birch receding cottage floorboards with moulded skirting board, delicate grain, and soft morning sunlight',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: buildPaleBirchFloorBody(),
  },

  // 8. detail-lamp-reading (Required — Living Room brass arched reading lamp)
  {
    id: 'detail-lamp-reading',
    name: 'Brass arched reading lamp',
    ariaLabel: 'Tall curved antique brass reading floor lamp with pleated golden dome shade casting warm light',
    viewBox: '0 0 220 420',
    anchor: { x: 86, y: 404 },
    group: 'detail',
    body: buildBrassReadingLampBody(),
  },

  // 9. detail-side-table (Required — Reading Room & Living Room turned oak side table)
  {
    id: 'detail-side-table',
    name: 'Turned oak side table',
    ariaLabel: 'Round turned honey-oak cottage side table with splayed baluster legs and cross-stretchers supporting tabletop pieces',
    viewBox: '0 0 200 210',
    anchor: { x: 100, y: 198 },
    group: 'detail',
    body: buildTurnedOakSideTableBody(),
  },

  // 10. detail-window-arch (Required — Sunlit arched cottage window)
  {
    id: 'detail-window-arch',
    name: 'Sunlit arched cottage window',
    ariaLabel: 'Arched honey-oak leaded window overlooking sunlit rolling hills framed by lush climbing ivy vines',
    viewBox: '0 0 260 440',
    anchor: { x: 130, y: 420 },
    group: 'detail',
    body: buildSunlitArchedWindowBody(),
  },

  // --- EXTRA CROSS-ROOM SHOP ITEMS COVERING ALL 10 CATEGORIES x 3 TIERS & ALL 10 COLLECTIONS ---

  // 11. detail-wall-sea-shells (Wallpaper · Special · Under the Sea)
  {
    id: 'detail-wall-sea-shells',
    name: 'Seafoam shell wallpaper',
    ariaLabel: 'Soft watercolour seafoam aquamarine wallpaper patterned with hand-painted cream scallop shells and golden bubbles',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: buildSeafoamShellWallBody(),
  },

  // 12. detail-wall-castle-tapestry (Wallpaper · Luxury · Enchanted Castle)
  {
    id: 'detail-wall-castle-tapestry',
    name: 'Enchanted castle tapestry',
    ariaLabel: 'Deep royal claret damask tapestry wallpaper embossed with antique golden crowns, fleur-de-lis junctions, and woven diamond lattice',
    viewBox: '0 0 1000 800',
    group: 'detail',
    body: buildCastleTapestryWallBody(),
  },

  // 13. detail-floor-terracotta-tile (Flooring · Special · Dinosaur Adventure / English Country Cottage)
  {
    id: 'detail-floor-terracotta-tile',
    name: 'Warm terracotta tile floor',
    ariaLabel: 'Perspective chequered hand-fired terracotta and sunlit cream limestone cottage floor tiles with oak skirting',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: buildTerracottaTileFloorBody(),
  },

  // 14. detail-floor-starlight-parquet (Flooring · Luxury · Rainbow Dreams / Moon and Stars)
  {
    id: 'detail-floor-starlight-parquet',
    name: 'Starlight inlaid parquet',
    ariaLabel: 'Polished dark walnut perspective herringbone parquet flooring inlaid with gleaming brass borders and celestial star compass motifs',
    viewBox: '0 0 1000 260',
    group: 'detail',
    body: buildStarlightParquetFloorBody(),
  },

  // 15. detail-rug-peppermint (Rugs · Luxury · Candy Kingdom)
  {
    id: 'detail-rug-peppermint',
    name: 'Peppermint swirl rug',
    ariaLabel: 'Wide foreshortened scalloped berry-and-cream braided candy swirl rug with golden inner piping and blossom center',
    viewBox: '0 0 628 148',
    anchor: { x: 314, y: 74 },
    group: 'detail',
    body: buildPeppermintSwirlRugBody(),
  },

  // 16. detail-frame-coral-reef (Pictures · Standard · Under the Sea)
  {
    id: 'detail-frame-coral-reef',
    name: 'Coral reef picture',
    ariaLabel: 'Carved wavy honey-oak frame holding a storybook watercolour of branching coral, shimmering turquoise waves, a golden seahorse, and reef fish',
    viewBox: '0 0 202 174',
    anchor: { x: 101, y: 87 },
    group: 'detail',
    body: buildCoralReefFrameBody(),
  },

  // 17. detail-frame-dino-meadow (Pictures · Special · Dinosaur Adventure)
  {
    id: 'detail-frame-dino-meadow',
    name: 'Friendly dinosaur picture',
    ariaLabel: 'Carved wavy honey-oak frame holding a storybook watercolour of a gentle green long-necked dinosaur nibbling leaves in a sunlit fern valley',
    viewBox: '0 0 202 174',
    anchor: { x: 101, y: 87 },
    group: 'detail',
    body: buildDinoMeadowFrameBody(),
  },

  // 18. detail-frame-enchanted-crest (Pictures · Luxury · Enchanted Castle)
  {
    id: 'detail-frame-enchanted-crest',
    name: 'Golden castle crest',
    ariaLabel: 'Ornate gilded baroque frame holding a twilight fairytale painting of a glowing turreted castle atop misty emerald hills',
    viewBox: '0 0 202 174',
    anchor: { x: 101, y: 87 },
    group: 'detail',
    body: buildEnchantedCrestFrameBody(),
  },

  // 19. detail-lamp-sugar-lantern (Lamps · Special · Candy Kingdom)
  {
    id: 'detail-lamp-sugar-lantern',
    name: 'Sugar-plum lantern',
    ariaLabel: 'Whimsical fluted pastel rose glass table lantern crowned with a scalloped mint porcelain canopy and warm candlelit glow',
    viewBox: '0 0 300 300',
    anchor: { x: 150, y: 280 },
    group: 'detail',
    body: buildSugarLanternBody(),
  },

  // 20. detail-curtain-rainbow-sheer (Curtains · Standard · Rainbow Dreams)
  {
    id: 'detail-curtain-rainbow-sheer',
    name: 'Rainbow sheer curtains',
    ariaLabel: 'Gracefully arched pastel peach, buttercream, lilac, and sky-blue gossamer sheer drapes gathered with golden tieback bows',
    viewBox: '0 0 320 460',
    anchor: { x: 160, y: 20 },
    group: 'detail',
    body: buildStorybookCurtainBody('rainbow'),
  },

  // 21. detail-curtain-floral-linen (Curtains · Special · English Country Cottage)
  {
    id: 'detail-curtain-floral-linen',
    name: 'Cottage floral curtains',
    ariaLabel: 'Warm cream woven linen arched cottage curtains printed with trailing rosebuds and sage leaves, gathered with dusty-rose ribbon bows',
    viewBox: '0 0 320 460',
    anchor: { x: 160, y: 20 },
    group: 'detail',
    body: buildStorybookCurtainBody('floral'),
  },

  // 22. detail-curtain-royal-velvet (Curtains · Luxury · Enchanted Castle)
  {
    id: 'detail-curtain-royal-velvet',
    name: 'Royal velvet drapes',
    ariaLabel: 'Rich pleated claret velvet arched drapes trimmed with antique gold braiding and twisted bullion tassel tiebacks',
    viewBox: '0 0 320 460',
    anchor: { x: 160, y: 20 },
    group: 'detail',
    body: buildStorybookCurtainBody('velvet'),
  },

  // 23. detail-plant-woodland-fern (Plants · Standard · Woodland Friends — Enchanted Library Look B!)
  {
    id: 'detail-plant-woodland-fern',
    name: 'Woodland ceramic fern',
    ariaLabel: 'Lush multi-frond arching feathered woodland fern growing in a hand-thrown botanical cream stoneware pot',
    viewBox: '0 0 240 280',
    anchor: { x: 120, y: 262 },
    group: 'detail',
    body: buildWoodlandFernBody(),
  },

  // 24. detail-plant-fairy-blossom (Plants · Special · Fairy Garden)
  {
    id: 'detail-plant-fairy-blossom',
    name: 'Fairy bellflower pot',
    ariaLabel: 'Luminous drooping lavender fairy bellflowers and trailing foliage blossoming from a mossy celadon stoneware urn',
    viewBox: '0 0 240 280',
    anchor: { x: 120, y: 262 },
    group: 'detail',
    body: buildFairyBlossomBody(),
  },

  // 25. detail-plant-rose-topiary (Plants · Luxury · English Country Cottage)
  {
    id: 'detail-plant-rose-topiary',
    name: 'Gilded rose topiary',
    ariaLabel: 'Sculpted flowering blush-pink cabbage rose topiary tree planted in a fluted gilded cream porcelain urn',
    viewBox: '0 0 240 280',
    anchor: { x: 120, y: 262 },
    group: 'detail',
    body: buildRoseTopiaryBody(),
  },

  // 26. detail-small-acorn-tea (Small decorations · Standard · Woodland Friends)
  {
    id: 'detail-small-acorn-tea',
    name: 'Acorn teapot & mug',
    ariaLabel: 'Whimsical cross-hatched oak-cap acorn ceramic teapot with twig spout beside a steaming honey-glazed botanical mug',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 184 },
    group: 'detail',
    body: buildAcornTeaBody(),
  },

  // 27. detail-small-fairy-globe (Small decorations · Special · Fairy Garden)
  {
    id: 'detail-small-fairy-globe',
    name: 'Fairy snowglobe',
    ariaLabel: 'Crystal fairy snowglobe holding a glowing red-spotted toadstool mushroom cottage, ferns, and swirling golden stardust on a carved walnut stand',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 184 },
    group: 'detail',
    body: buildFairyGlobeBody(),
  },

  // 28. detail-small-brass-astrolabe (Small decorations · Luxury · Moon and Stars)
  {
    id: 'detail-small-brass-astrolabe',
    name: 'Celestial brass astrolabe',
    ariaLabel: 'Gleaming miniature engraved antique brass armillary astrolabe with intersecting starry rings and golden sun-and-moon core',
    viewBox: '0 0 220 200',
    anchor: { x: 110, y: 184 },
    group: 'detail',
    body: buildBrassAstrolabeBody(),
  },

  // 29. detail-lamp-crystal-lantern (Lamps · Luxury · Enchanted Castle)
  {
    id: 'detail-lamp-crystal-lantern',
    name: 'Crystal starlight lamp',
    ariaLabel: 'Gilded filigree cut-crystal table lamp shimmering with warm golden starlight and pearlescent prism facets',
    viewBox: '0 0 300 300',
    anchor: { x: 150, y: 280 },
    group: 'detail',
    body: buildCrystalStarlightLampBody(),
  },

  // 30. detail-seat-royal-velvet (Furniture · Luxury · Enchanted Castle)
  {
    id: 'detail-seat-royal-velvet',
    name: 'Royal velvet reading chair',
    ariaLabel: 'Plush tufted emerald velvet luxury wingback reading armchair with gilded brass scroll trim, claw feet, and embroidered celestial cushion',
    viewBox: '0 0 400 400',
    anchor: { x: 200, y: 375 },
    group: 'detail',
    body: buildRoyalVelvetChairBody(),
  },

  // 31. detail-feature-starlight-lectern (Special room features · Luxury · Enchanted Castle / Moon and Stars)
  {
    id: 'detail-feature-starlight-lectern',
    name: 'Gilded starlight lectern',
    ariaLabel: 'Sculpted luxury golden-brass celestial scholar lectern adorned with starry sapphire enamel inlay and carved scroll brackets',
    viewBox: '0 0 400 400',
    anchor: { x: 200, y: 380 },
    group: 'detail',
    body: buildStarlightLecternBody(),
  },
];

/**
 * Shared cross-room shop catalogue entries exposed from `detail.ts` so every category,
 * every price tier (Standard / Special / Luxury), and all 10 design collections have
 * authentic equippable items across compatible rooms.
 */
export const sharedShopItems: SharedShopItemSpec[] = [
  {
    asset: detailAssets.find((a) => a.id === 'detail-cherry-rug')!,
    slotType: 'rug',
    category: 'rugs',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Strawberry Garden', 'Candy Kingdom'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-strawberries')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Standard',
    starter: true,
    freeStarterAlt: false,
    collections: ['Strawberry Garden', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-stars')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: true,
    collections: ['Moon and Stars', 'Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-sea-shells')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Under the Sea'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-wall-castle-tapestry')!,
    slotType: 'wallpaper',
    category: 'wallpaper',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-oak-floor')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Standard',
    starter: true,
    freeStarterAlt: false,
    collections: ['English Country Cottage', 'Woodland Friends'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-pale-floor')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: true,
    collections: ['English Country Cottage', 'Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-floor-terracotta-tile')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Dinosaur Adventure', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-floor-starlight-parquet')!,
    slotType: 'floor',
    category: 'flooring',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Moon and Stars', 'Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-botanical')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Standard',
    starter: true,
    freeStarterAlt: false,
    collections: ['Strawberry Garden', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-moon')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: true,
    collections: ['Moon and Stars'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-coral-reef')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Under the Sea'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-dino-meadow')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Dinosaur Adventure'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-frame-enchanted-crest')!,
    slotType: 'wall-art',
    category: 'pictures',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-rug-peppermint')!,
    slotType: 'rug',
    category: 'rugs',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Candy Kingdom', 'Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-lamp-sugar-lantern')!,
    slotType: 'side-light',
    category: 'lamps',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Candy Kingdom', 'Fairy Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-curtain-rainbow-sheer')!,
    slotType: 'curtain',
    category: 'curtains',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Rainbow Dreams'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-curtain-floral-linen')!,
    slotType: 'curtain',
    category: 'curtains',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['English Country Cottage', 'Strawberry Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-curtain-royal-velvet')!,
    slotType: 'curtain',
    category: 'curtains',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-plant-woodland-fern')!,
    slotType: 'plant',
    category: 'plants',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Woodland Friends', 'Dinosaur Adventure'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-plant-fairy-blossom')!,
    slotType: 'plant',
    category: 'plants',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Fairy Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-plant-rose-topiary')!,
    slotType: 'plant',
    category: 'plants',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['English Country Cottage', 'Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-small-acorn-tea')!,
    slotType: 'tabletop',
    category: 'small-decorations',
    tier: 'Standard',
    starter: false,
    freeStarterAlt: false,
    collections: ['Woodland Friends'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-small-fairy-globe')!,
    slotType: 'tabletop',
    category: 'small-decorations',
    tier: 'Special',
    starter: false,
    freeStarterAlt: false,
    collections: ['Fairy Garden'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-small-brass-astrolabe')!,
    slotType: 'tabletop',
    category: 'small-decorations',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Moon and Stars', 'Enchanted Castle'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-lamp-crystal-lantern')!,
    slotType: 'side-light',
    category: 'lamps',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle', 'Moon and Stars'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-seat-royal-velvet')!,
    slotType: 'seat',
    category: 'furniture',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle', 'English Country Cottage'],
    crossRoomCompatible: true,
  },
  {
    asset: detailAssets.find((a) => a.id === 'detail-feature-starlight-lectern')!,
    slotType: 'furniture',
    category: 'special-room-features',
    tier: 'Luxury',
    starter: false,
    freeStarterAlt: false,
    collections: ['Enchanted Castle', 'Moon and Stars'],
    crossRoomCompatible: true,
  },
];
