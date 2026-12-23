/**
 * Shared pure-SVG storybook drawing library for One More Storey.
 * Synthesised from the Living Room multi-route graphics pilot (`drawn`, `layered`, `hybrid`):
 * - Strict `src/artwork/sanitize.ts` & `art:check` compliance (no rasters, CSS/style, scripts, external links).
 * - Instance-safe `{{id}}` ID prefixing so multiple mounted scenes never collide.
 * - Coprime matte coloured-pencil & cold-press paper texture tiles (no visible periodic tiling).
 * - Organic carved honey-oak framing with seamless `rx=44` bottom-corner spandrel coverage.
 * - Reusable perspective-foreshortened braided rugs, painterly book spines, botanical vines, and warm lighting.
 */

export const STORYBOOK_INK = {
  wood: '#6B3819',
  woodDeep: '#4B240E',
  woodSoft: '#8A4E27',
  crimson: '#6B1B17',
  crimsonSoft: '#8A2A22',
  blue: '#3F4372',
  blueSoft: '#595E92',
  gold: '#885416',
  goldSoft: '#A86E22',
  leaf: '#475A20',
  sage: '#4F5E2B',
  lav: '#634E84',
  rose: '#8B4A62',
} as const;

export type WoodTone = 'oak' | 'walnut' | 'pale';

export function seededRng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = ((Math.imul(s, 16807) % 2147483647) + 2147483647) % 2147483647 || 1;
    return s / 2147483647;
  };
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export type GradientStopSpec = string | readonly [number, string] | readonly [number, string, number];

export function svgStops(list: readonly GradientStopSpec[]): string {
  return list
    .map((entry, idx) => {
      if (typeof entry === 'string') {
        const off = list.length === 1 ? 0 : idx / (list.length - 1);
        return `<stop offset="${round2(off)}" stop-color="${entry}"/>`;
      }
      const [off, color, op] = entry;
      const opAttr = op !== undefined ? ` stop-opacity="${round2(op)}"` : '';
      return `<stop offset="${round2(off)}" stop-color="${color}"${opAttr}/>`;
    })
    .join('');
}

export function linGrad(
  id: string,
  stops: readonly GradientStopSpec[],
  x1 = 0,
  y1 = 0,
  x2 = 0,
  y2 = 1,
): string {
  return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${svgStops(stops)}</linearGradient>`;
}

export function radGrad(
  id: string,
  stops: readonly GradientStopSpec[],
  cx = 0.5,
  cy = 0.5,
  r = 0.5,
  fx?: number,
  fy?: number,
): string {
  const fAttr = fx !== undefined && fy !== undefined ? ` fx="${fx}" fy="${fy}"` : '';
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fAttr}>${svgStops(stops)}</radialGradient>`;
}

/**
 * Warm matte wood gradients calibrated to 01-Living-Room.png's golden coloured-pencil timber.
 */
export function woodGradients(p = '{{id}}', tone: WoodTone = 'oak'): string {
  if (tone === 'walnut') {
    return [
      linGrad(`${p}-wood-h`, [[0, '#BA8559'], [0.22, '#9A643B'], [0.58, '#7A4926'], [0.88, '#5C3318'], [1, '#44230F']], 0, 0, 0, 1),
      linGrad(`${p}-wood-v`, [[0, '#62381B'], [0.24, '#986239'], [0.48, '#B68054'], [0.78, '#7E4C29'], [1, '#522C14']], 0, 0, 1, 0),
      linGrad(`${p}-wood-dark`, [[0, '#6B3E1E'], [0.5, '#522C14'], [1, '#381B0B']], 0, 0, 0, 1),
    ].join('\n');
  }
  if (tone === 'pale') {
    return [
      linGrad(`${p}-wood-h`, [[0, '#FDF1D4'], [0.24, '#F1D9AA'], [0.6, '#DFBE86'], [0.9, '#C49C62'], [1, '#A47D47']], 0, 0, 0, 1),
      linGrad(`${p}-wood-v`, [[0, '#C7A068'], [0.24, '#EED5A4'], [0.48, '#FBF0D2'], [0.78, '#DBB77E'], [1, '#B38B54']], 0, 0, 1, 0),
      linGrad(`${p}-wood-dark`, [[0, '#C9A26A'], [0.5, '#AE8650'], [1, '#8D6838']], 0, 0, 0, 1),
    ].join('\n');
  }
  return [
    linGrad(`${p}-wood-h`, [[0, '#FAD586'], [0.22, '#ECB259'], [0.58, '#D58C38'], [0.88, '#B36A22'], [1, '#8B4C16']], 0, 0, 0, 1),
    linGrad(`${p}-wood-v`, [[0, '#B06922'], [0.22, '#E5A850'], [0.48, '#F8CF7D'], [0.78, '#CD8434'], [1, '#8F5019']], 0, 0, 1, 0),
    linGrad(`${p}-wood-dark`, [[0, '#A35E20'], [0.5, '#824616'], [1, '#5D2E0E']], 0, 0, 0, 1),
  ].join('\n');
}

/**
 * Coprime (137 x 43) directional wood-grain patterns (`#p-wg-h` horizontal & `#p-wg-v` vertical).
 */
export function woodGrainPatterns(p = '{{id}}', tone: WoodTone = 'oak', seed = 101): string {
  const r = seededRng(seed);
  const w = 137;
  const h = 43;
  const lightStroke = tone === 'walnut' ? '#E4BA8E' : tone === 'pale' ? '#FFFBF0' : '#FFF3C6';
  const darkStroke = tone === 'walnut' ? '#3B1C0B' : tone === 'pale' ? '#9C7848' : '#733813';
  const lightSegs: string[] = [];
  const darkSegs: string[] = [];
  for (let i = 0; i < 22; i += 1) {
    const y = round2((i / 22) * h + (r() - 0.5) * 0.8);
    const wave = round2((r() - 0.5) * 3.4);
    const mid = round2(28 + r() * 78);
    const d = `M-4 ${y} Q${mid} ${round2(y + wave)} ${w + 4} ${y}`;
    if (i % 2 === 0) lightSegs.push(d);
    else darkSegs.push(d);
  }
  const knot1 = 'M22 13 Q59 7 96 14 Q62 20 22 13 Z';
  const knot2 = 'M74 32 Q105 28 129 33 Q104 37 74 32 Z';
  return `
  <pattern id="${p}-wg-h" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
    <path d="${lightSegs.join(' ')}" fill="none" stroke="${lightStroke}" stroke-width="0.9" opacity="0.26"/>
    <path d="${darkSegs.join(' ')}" fill="none" stroke="${darkStroke}" stroke-width="0.82" opacity="0.24"/>
    <path d="${knot1}" fill="none" stroke="${darkStroke}" stroke-width="0.68" opacity="0.18"/>
    <path d="${knot2}" fill="none" stroke="${lightStroke}" stroke-width="0.68" opacity="0.2"/>
  </pattern>
  <pattern id="${p}-wg-v" width="${w}" height="${h}" patternUnits="userSpaceOnUse" patternTransform="rotate(90)" href="#${p}-wg-h"/>`;
}

/**
 * Coprime (73 x 61) isotropic cold-press watercolour paper & coloured-pencil tooth pattern (zero visible tiling).
 */
export function paperToothPattern(
  id: string,
  lightColor: string,
  darkColor: string,
  seed = 203,
  lightOp = 0.18,
  darkOp = 0.14,
): string {
  const r = seededRng(seed);
  const w = 73;
  const h = 61;
  const dLight: string[] = [];
  const dDark: string[] = [];
  for (let i = 0; i < 190; i += 1) {
    const x = round2(r() * w);
    const y = round2(r() * h);
    const ang = r() * Math.PI * 2;
    const len = 0.65 + r() * 1.15;
    const dx = round2(Math.cos(ang) * len);
    const dy = round2(Math.sin(ang) * len);
    const cmd = `M${x} ${y}l${dx} ${dy}`;
    if (i % 2 === 0) dLight.push(cmd);
    else dDark.push(cmd);
  }
  return `
  <pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
    <path d="${dLight.join('')}" fill="none" stroke="${lightColor}" stroke-width="0.78" opacity="${lightOp}" stroke-linecap="round"/>
    <path d="${dDark.join('')}" fill="none" stroke="${darkColor}" stroke-width="0.74" opacity="${darkOp}" stroke-linecap="round"/>
  </pattern>`;
}

/**
 * Coprime (29 x 23) matte coloured-pencil velvet nap & subtle brocade chenille texture.
 */
export function velvetToothPattern(
  id: string,
  lightColor: string,
  darkColor: string,
  seed = 407,
  lightOp = 0.22,
  darkOp = 0.22,
): string {
  const r = seededRng(seed);
  const w = 29;
  const h = 23;
  const swirlsLight = [
    'M2 4.5 C4 1.5 8.5 2 7.2 5.4 C6 7.4 3.4 6.2 4.8 4.4',
    'M14 2.8 C17 1.2 21.5 3.4 19.6 6.8 C17.8 8.4 14.8 7 16.5 5.2',
    'M4 13 C7.2 10 11.8 11.8 10.4 15.2 C9 17.2 5.2 15.8 7 13.8',
    'M16.5 13.5 C20 11 25 13.5 23.2 17 C21.5 19 18 17.2 19.8 15.2',
    'M10 20.2 C12.5 18 16.4 19.4 15 22',
  ];
  const swirlsDark = [
    'M1.2 9.2 C4.2 7.4 7.2 10 4.2 11.8',
    'M11 7.4 C13.8 5.8 16.8 9.2 13.4 11.2',
    'M23.5 2.2 C26.2 1.8 27.6 4.4 24.8 5.8',
    'M2 18.4 C4.8 16.6 8.2 19.4 5.8 21.2',
    'M14.5 17.8 C17.2 16 20.4 18.8 18 21.2',
  ];
  const pencilLight: string[] = [];
  const pencilDark: string[] = [];
  for (let i = 0; i < 110; i += 1) {
    const x = round2(r() * w);
    const y = round2(r() * h);
    const dx = round2((r() - 0.35) * 1.8);
    const dy = round2(0.35 + r() * 1.45);
    const seg = `M${x} ${y}l${dx} ${dy}`;
    if (i % 2 === 0) pencilLight.push(seg);
    else pencilDark.push(seg);
  }
  return `
  <pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
    <path d="${swirlsLight.join(' ')}" fill="none" stroke="${lightColor}" stroke-width="0.72" opacity="${round2(lightOp * 0.78)}" stroke-linecap="round"/>
    <path d="${swirlsDark.join(' ')}" fill="none" stroke="${darkColor}" stroke-width="0.72" opacity="${round2(darkOp * 0.86)}" stroke-linecap="round"/>
    <path d="${pencilLight.join('')}" fill="none" stroke="${lightColor}" stroke-width="0.65" opacity="${lightOp}" stroke-linecap="round"/>
    <path d="${pencilDark.join('')}" fill="none" stroke="${darkColor}" stroke-width="0.65" opacity="${darkOp}" stroke-linecap="round"/>
  </pattern>`;
}

/**
 * Hand-drawn 5-point soft star path centered at (cx, cy), optionally foreshortened by sy.
 */
export function handDrawnStarPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  rotDeg = 0,
  sy = 1,
): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const ang = ((-90 + rotDeg + i * 36) * Math.PI) / 180;
    const rad = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${round2(cx + Math.cos(ang) * rad)} ${round2(cy + Math.sin(ang) * rad * sy)}`);
  }
  return `M${pts.join(' L')} Z`;
}

/**
 * Delicate 4-point warm storybook sparkle glint.
 */
export function sparkleGlintPath(cx: number, cy: number, r: number, sy = 1): string {
  const ir = r * 0.25;
  return `M${round2(cx)} ${round2(cy - r * sy)} Q${round2(cx + ir * 0.5)} ${round2(cy - ir * 0.5 * sy)} ${round2(cx + r)} ${round2(cy)} Q${round2(cx + ir * 0.5)} ${round2(cy + ir * 0.5 * sy)} ${round2(cx)} ${round2(cy + r * sy)} Q${round2(cx - ir * 0.5)} ${round2(cy + ir * 0.5 * sy)} ${round2(cx - r)} ${round2(cy)} Q${round2(cx - ir * 0.5)} ${round2(cy - ir * 0.5 * sy)} ${round2(cx)} ${round2(cy - r * sy)} Z`;
}

/**
 * Pointed veined botanical leaf starting at (0,0) pointing toward (+len, 0).
 */
export function pointedLeafMarkup(len = 24, width = 12, fill = '#84A33A', stroke = '#45571B'): string {
  const hw = width / 2;
  return `
    <path d="M0 0 C${round2(len * 0.26)} ${round2(-hw * 1.1)} ${round2(len * 0.74)} ${round2(-hw * 0.95)} ${len} 0 C${round2(len * 0.72)} ${round2(hw * 0.95)} ${round2(len * 0.26)} ${round2(hw * 1.1)} 0 0 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.05"/>
    <path d="M1 0 Q${round2(len * 0.5)} ${round2(-hw * 0.08)} ${round2(len * 0.88)} 0 M${round2(len * 0.34)} 0 L${round2(len * 0.5)} ${round2(-hw * 0.45)} M${round2(len * 0.38)} 0 L${round2(len * 0.54)} ${round2(hw * 0.45)} M${round2(len * 0.62)} 0 L${round2(len * 0.74)} ${round2(-hw * 0.35)}"
          fill="none" stroke="${stroke}" stroke-width="0.72" opacity="0.78"/>`;
}

/**
 * Hand-drawn strawberry motif centered near (0,0) for wallpaper, pillow, lamp, and botanical frame.
 */
export function handDrawnStrawberryMarkup(opts: {
  bodyFill: string;
  stroke?: string;
  strokeWidth?: number;
  detailed?: boolean;
}): string {
  const { bodyFill, stroke = '#7C2014', strokeWidth = 1.1, detailed = true } = opts;
  const seeds: ReadonlyArray<readonly [number, number]> = detailed
    ? [
        [-4.8, -3.5], [0.2, -4.2], [5.1, -3.2],
        [-5.8, 1.4], [-1.6, 1.0], [3.0, 1.2], [6.0, 2.0],
        [-3.5, 6.2], [1.2, 6.5], [4.0, 6.2],
        [-1.0, 10.6], [1.8, 10.4],
      ]
    : [
        [-3.6, -1.8], [1.2, -2.2], [4.2, -1.2],
        [-2.8, 3.4], [2.4, 3.6],
        [-0.2, 8.2],
      ];
  return `
    <path d="M0 -10.5 C-11.5 -12.5 -13.5 1.5 -6.5 10.5 C-3.2 14.8 -1.2 16 0.2 16 C1.8 16 4 14.5 7 10.2 C13.5 1.2 11.2 -12.5 0 -10.5 Z"
          fill="${bodyFill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>
    <path d="M-6.2 -5.8 C-7.8 -1.2 -6.2 4.5 -3.6 8.2" fill="none" stroke="#FFA57A" stroke-width="${round2(strokeWidth * 1.1)}" opacity="0.46"/>
    ${seeds.map(([sx, sy]) => `<ellipse cx="${sx}" cy="${sy}" rx="0.85" ry="1.25" transform="rotate(${sx < 0 ? 12 : -12} ${sx} ${sy})" fill="#FFE58F"/>`).join('')}
    <path d="M-8.5 -9.2 C-5.5 -13.8 -1.8 -11.5 0 -14.2 C1.8 -11.5 5.8 -13.8 8.8 -9.0 C5.6 -8.8 3.2 -9.8 2.8 -6.6 C1.4 -8.6 -0.2 -8.6 -0.8 -6.2 C-2.4 -9.2 -5.2 -8.5 -8.5 -9.2 Z"
          fill="#6C8B2D" stroke="#3E5418" stroke-width="${round2(strokeWidth * 0.78)}"/>
    <path d="M0 -13.4 C0.4 -16.2 1.2 -17.6 2.2 -18.5" fill="none" stroke="#4F6920" stroke-width="${round2(strokeWidth * 0.9)}"/>`;
}

/**
 * Lathe-turned honey-oak acorn bun foot symbol (origin at bottom center (0,0), height ~34).
 */
export function turnedBunFootDef(id: string, gradId: string): string {
  return `
  <g id="${id}" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5">
    <ellipse cx="0" cy="-31" rx="14" ry="4.5" fill="#481D0A" opacity="0.65" stroke="none"/>
    <path d="M-13 -31 C-19 -24 -16 -15 -9 -13 L-8 -4 C-8 0 8 0 8 -4 L9 -13 C16 -15 19 -24 13 -31 Z"
          fill="url(#${gradId})"/>
    <path d="M-13 -16 Q0 -12 13 -16" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.35"/>
    <path d="M-11 -22 Q-3 -25 5 -21" fill="none" stroke="#FFF4C2" stroke-width="1.6" opacity="0.68"/>
    <path d="M-5 -8 Q0 -6 4 -8" fill="none" stroke="#FFEBA2" stroke-width="1.25" opacity="0.58"/>
  </g>`;
}

/**
 * Soft directional ground contact shadow ellipse.
 */
export function contactShadowEllipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  opacity = 0.42,
  color = '#3C1808',
): string {
  return `<ellipse cx="${round2(cx)}" cy="${round2(cy)}" rx="${round2(rx)}" ry="${round2(ry)}" fill="${color}" opacity="${round2(opacity)}"/>`;
}

/**
 * Lush carved honey-oak storybook cutaway room frame (`0 0 1000 800`, outer bounds `[14, 12, 986, 782]`).
 * Synthesises rounded botanical corner acanthus petals, seamless central fan crest, directional matte woodgrain,
 * warm interior arch shadow, and seamless shaded bottom-corner spandrels covering RoomScene's `rx=44` clipPath.
 */
export function storybookRoomFrameMarkup(
  p = '{{id}}',
  opts: { floorCornerTone?: string } = {},
): string {
  const cornerFloorTone = opts.floorCornerTone ?? '#A86F36';
  const outerCrownPath =
    'M16 144 C12 94 9 48 21 30 C33 13 60 15 80 31 C152 24 300 22 418 23 C452 22 472 11 500 11 C528 11 548 22 582 23 C700 22 848 24 920 31 C940 15 967 13 979 30 C991 48 988 94 984 144 L946 144 C944 98 912 69 828 62 C714 54 566 53 500 70 C434 53 286 54 172 62 C88 69 56 98 54 144 Z';

  return `
  <defs>
    ${woodGradients(p, 'oak')}
    ${woodGrainPatterns(p, 'oak', 311)}
    ${paperToothPattern(`${p}-tooth`, '#FFF2C8', '#6B3412', 317, 0.16, 0.14)}
    ${linGrad(`${p}-arch-fill`, [[0, '#FAD482'], [0.24, '#ECB159'], [0.62, '#D38B37'], [0.88, '#B16821'], [1, '#8A4B16']], 0, 0, 0, 1)}
    ${linGrad(`${p}-sill`, [[0, '#FAD688'], [0.28, '#EAB057'], [0.72, '#CC8432'], [1, '#904F18']], 0, 0, 0, 1)}
    ${linGrad(`${p}-petal-hi`, [[0, '#FCDD95'], [0.55, '#E4A048'], [1, '#BA7224']], 0, 0, 0.4, 1)}
    ${linGrad(`${p}-petal-mid`, [[0, '#F3C46C'], [0.6, '#D48A37'], [1, '#A6611E']], 0, 0, 0.4, 1)}
    ${linGrad(`${p}-shadow-top`, [[0, '#441B08', 0.36], [0.46, '#59270D', 0.14], [1, '#59270D', 0]], 0, 0, 0, 1)}
    ${linGrad(`${p}-shadow-l`, [[0, '#441B08', 0.3], [1, '#441B08', 0]], 0, 0, 1, 0)}
    ${linGrad(`${p}-shadow-r`, [[0, '#441B08', 0], [1, '#441B08', 0.3]], 0, 0, 1, 0)}
    <g id="${p}-acanthus-l">
      <!-- Plump, lush rounded carved botanical acanthus petals turning the upper corner (zero sharp wedges!) -->
      <path d="M23 132 C15 96 14 54 27 33 C37 19 52 24 49 41 C45 64 38 96 36 130 Z"
            fill="url(#${p}-petal-hi)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
      <path d="M36 126 C33 88 45 50 69 36 C82 28 92 40 81 53 C64 72 52 98 48 126 Z"
            fill="url(#${p}-petal-mid)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.55"/>
      <path d="M51 114 C61 82 81 60 107 52 C117 49 119 60 108 66 C87 77 69 94 58 118 Z"
            fill="url(#${p}-petal-mid)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.45"/>
      <path d="M24 128 C21 96 23 64 31 44 C35 35 42 36 41 45 C37 68 33 96 32 126"
            fill="none" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.15" opacity="0.65"/>
      <path d="M40 116 C40 84 51 58 72 44 M60 104 C70 80 86 67 104 59"
            fill="none" stroke="#FCE8B6" stroke-width="1.3" opacity="0.68"/>
      <path d="M27 106 C24 76 26 48 35 37" fill="none" stroke="#FCE8B6" stroke-width="1.35" opacity="0.7"/>
    </g>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Seamless shaded floor spandrels covering RoomScene.tsx rx=44 bottom corners (zero pale notches!) -->
    <g id="${p}-corner-spandrels" pointer-events="none">
      <path d="M44 714 L88 758 L44 758 Z" fill="${cornerFloorTone}"/>
      <path d="M44 714 L88 758 L44 758 Z" fill="#462009" opacity="0.28"/>
      <line x1="52" y1="736" x2="72" y2="736" stroke="#5A2F13" stroke-width="1.3" opacity="0.55"/>
      <path d="M956 714 L912 758 L956 758 Z" fill="${cornerFloorTone}"/>
      <path d="M956 714 L912 758 L956 758 Z" fill="#462009" opacity="0.22"/>
      <line x1="928" y1="736" x2="948" y2="736" stroke="#5A2F13" stroke-width="1.3" opacity="0.55"/>
    </g>

    <!-- Soft recessed interior shadow under the arch & beside pilasters -->
    <g id="${p}-interior-shadow" pointer-events="none">
      <path d="M50 156 C54 100 86 68 174 61 C286 53 434 51 500 69 C566 51 714 53 826 61 C914 68 946 100 950 156 L950 198 C930 124 894 92 812 85 C698 75 566 73 500 93 C434 73 302 75 188 85 C106 92 70 124 50 198 Z"
            fill="url(#${p}-shadow-top)"/>
      <rect x="52" y="142" width="22" height="614" fill="url(#${p}-shadow-l)"/>
      <rect x="926" y="142" width="22" height="614" fill="url(#${p}-shadow-r)"/>
    </g>

    <!-- Left and right fluted vertical honey-oak pilasters -->
    <g id="${p}-pilasters">
      <rect x="22" y="144" width="32" height="614" fill="url(#${p}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="22" y="144" width="32" height="614" fill="url(#${p}-wg-v)" opacity="0.62"/>
      <rect x="22" y="144" width="32" height="614" fill="url(#${p}-tooth)" opacity="0.72"/>
      <line x1="31" y1="156" x2="31" y2="716" stroke="#FCE7B2" stroke-width="1.35" opacity="0.58"/>
      <line x1="38" y1="156" x2="38" y2="716" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.2" opacity="0.52"/>
      <line x1="45" y1="156" x2="45" y2="716" stroke="#F6D896" stroke-width="1.05" opacity="0.45"/>
      <line x1="50" y1="156" x2="50" y2="716" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.3" opacity="0.36"/>

      <rect x="946" y="144" width="32" height="614" fill="url(#${p}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="946" y="144" width="32" height="614" fill="url(#${p}-wg-v)" opacity="0.62"/>
      <rect x="946" y="144" width="32" height="614" fill="url(#${p}-tooth)" opacity="0.72"/>
      <line x1="955" y1="156" x2="955" y2="716" stroke="#FCE7B2" stroke-width="1.35" opacity="0.58"/>
      <line x1="962" y1="156" x2="962" y2="716" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.2" opacity="0.52"/>
      <line x1="969" y1="156" x2="969" y2="716" stroke="#F6D896" stroke-width="1.05" opacity="0.45"/>
      <line x1="974" y1="156" x2="974" y2="716" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.3" opacity="0.36"/>
    </g>

    <!-- Upper carved honey-oak arch crown -->
    <g id="${p}-crown">
      <path d="${outerCrownPath}" fill="url(#${p}-arch-fill)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="${outerCrownPath}" fill="url(#${p}-wg-h)" opacity="0.58"/>
      <path d="${outerCrownPath}" fill="url(#${p}-tooth)" opacity="0.68"/>
      <!-- Continuous flowing inner arch moulding bead & sunlit edge -->
      <path d="M58 136 C64 91 102 62 186 55 C298 47 434 46 500 62 C566 46 702 47 814 55 C898 62 936 91 942 136"
            fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5" opacity="0.68"/>
      <path d="M62 132 C68 87 106 59 188 52 C298 44 434 43 500 59 C566 43 702 44 812 52 C894 59 932 87 938 132"
            fill="none" stroke="#FAE7B4" stroke-width="1.35" opacity="0.64"/>
      <path d="M92 34 C172 28 302 27 424 27 M576 27 C698 27 828 28 908 34"
            fill="none" stroke="#FCEBBE" stroke-width="1.35" opacity="0.58"/>

      <!-- Rounded botanical corner acanthus leaf scrolls -->
      <use href="#${p}-acanthus-l"/>
      <use href="#${p}-acanthus-l" transform="translate(1000 0) scale(-1 1)"/>

      <!-- Central 5-petal carved botanical crest integrated organically into crown -->
      <g id="${p}-crest-fan" transform="translate(500, 39)">
        <path d="M-48 11 C-32 17 -14 20 0 21 C14 20 32 17 48 11"
              fill="none" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.25" opacity="0.58"/>
        <path d="M0 11 C-6 -3 -5 -16 0 -21 C5 -16 6 -3 0 11 Z" fill="url(#${p}-petal-hi)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.35"/>
        <path d="M-4 11 C-16 -1 -24 -12 -17 -18 C-10 -19 -5 -6 -3 9 Z" fill="url(#${p}-petal-mid)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
        <path d="M4 11 C16 -1 24 -12 17 -18 C10 -19 5 -6 3 9 Z" fill="url(#${p}-petal-mid)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
        <path d="M-8 12 C-24 7 -38 0 -36 -6 C-32 -12 -18 -4 -8 8 Z" fill="url(#${p}-petal-hi)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
        <path d="M8 12 C24 7 38 0 36 -6 C32 -12 18 -4 8 8 Z" fill="url(#${p}-petal-hi)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
        <path d="M0 6 L0 -15 M-6 6 C-12 -3 -15 -9 -15 -13 M6 6 C12 -3 15 -9 15 -13 M-12 7 C-21 3 -28 0 -31 -3 M12 7 C21 3 28 0 31 -3"
              fill="none" stroke="#FCEBC0" stroke-width="1.1" opacity="0.65"/>
        <ellipse cx="0" cy="12" rx="7" ry="3.6" fill="#F2C374" stroke="${STORYBOOK_INK.wood}" stroke-width="1.2"/>
      </g>
    </g>

    <!-- Turned shoulder capitals and lower plinth collars -->
    <g id="${p}-collars">
      <rect x="14" y="139" width="48" height="14" rx="6.5" fill="url(#${p}-sill)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="20" y1="143.5" x2="56" y2="143.5" stroke="#FFF3CA" stroke-width="1.5" opacity="0.76"/>
      <rect x="18" y="153" width="40" height="7" rx="3" fill="url(#${p}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>

      <rect x="938" y="139" width="48" height="14" rx="6.5" fill="url(#${p}-sill)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="944" y1="143.5" x2="980" y2="143.5" stroke="#FFF3CA" stroke-width="1.5" opacity="0.76"/>
      <rect x="942" y="153" width="40" height="7" rx="3" fill="url(#${p}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>

      <rect x="14" y="714" width="49" height="13" rx="6" fill="url(#${p}-sill)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="20" y1="718" x2="57" y2="718" stroke="#FFF3CA" stroke-width="1.5" opacity="0.76"/>
      <rect x="17" y="727" width="44" height="29" rx="3" fill="url(#${p}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="17" y="727" width="44" height="29" rx="3" fill="url(#${p}-wg-v)" opacity="0.55"/>

      <rect x="937" y="714" width="49" height="13" rx="6" fill="url(#${p}-sill)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="943" y1="718" x2="980" y2="718" stroke="#FFF3CA" stroke-width="1.5" opacity="0.76"/>
      <rect x="939" y="727" width="44" height="29" rx="3" fill="url(#${p}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="939" y="727" width="44" height="29" rx="3" fill="url(#${p}-wg-v)" opacity="0.55"/>
    </g>

    <!-- Clear honey-oak lower floor sill -->
    <g id="${p}-sill-group">
      <rect x="14" y="754" width="972" height="28" rx="6.5" fill="url(#${p}-sill)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="14" y="754" width="972" height="28" rx="6.5" fill="url(#${p}-wg-h)" opacity="0.65"/>
      <rect x="14" y="754" width="972" height="28" rx="6.5" fill="url(#${p}-tooth)" opacity="0.62"/>
      <line x1="24" y1="760" x2="976" y2="760" stroke="#FFF3CA" stroke-width="1.6" opacity="0.8"/>
      <line x1="24" y1="773.5" x2="976" y2="773.5" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4" opacity="0.48"/>
    </g>
  </g>`;
}

/**
 * Ornate wavy cottage ogee honey-oak picture frame (`0 0 202 174`).
 */
export function wavyOakPictureFrameMarkup(
  p: string,
  artDefs: string,
  artContent: string,
  seed = 1511,
): string {
  const outerPath =
    'M22 14 C46 16 74 14 101 8 C128 14 156 16 180 14 C191 13 196 20 193 32 C190 54 191 74 194 87 C191 100 190 120 193 142 C196 154 191 161 180 160 C156 158 128 160 101 166 C74 160 46 158 22 160 C11 161 6 154 9 142 C12 120 11 100 8 87 C11 74 12 54 9 32 C6 20 11 13 22 14 Z';
  const groovePath =
    'M27 20 C50 22 76 20 101 15 C126 20 152 22 175 20 C183 19 187 24 185 34 C182 54 183 74 186 87 C183 100 182 120 185 140 C187 150 183 155 175 154 C152 152 126 154 101 159 C76 154 50 152 27 154 C19 155 15 150 17 140 C20 120 19 100 16 87 C19 74 20 54 17 34 C15 24 19 19 27 20 Z';

  return `
  <defs>
    ${linGrad(`${p}-goldoak`, [[0, '#FBE09F'], [0.22, '#EEBC6A'], [0.58, '#D99945'], [0.88, '#BC772D'], [1, '#98581E']], 0, 0, 0, 1)}
    ${woodGrainPatterns(p, 'oak', seed)}
    <clipPath id="${p}-art-clip">
      <rect x="30" y="28" width="142" height="116" rx="3"/>
    </clipPath>
    ${artDefs}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="${p}-shadow">
      <path d="${outerPath}" transform="translate(3 5)" fill="#3F1C08" opacity="0.22"/>
    </g>
    <g id="${p}-frame">
      <path d="${outerPath}" fill="url(#${p}-goldoak)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="${outerPath}" fill="url(#${p}-wg-h)" opacity="0.54"/>
      <path d="${groovePath}" fill="none" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.35" opacity="0.72"/>
      <path d="M24 16 C48 18 75 16 101 11 C127 16 154 18 178 16" fill="none" stroke="#FFF4CC" stroke-width="1.45" opacity="0.84"/>
      <rect x="26" y="24" width="150" height="124" rx="4" fill="#BA782E" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
    </g>
    <g id="${p}-artwork" clip-path="url(#${p}-art-clip)">
      ${artContent}
      <rect x="30" y="28" width="142" height="6" fill="#462009" opacity="0.18"/>
      <rect x="30" y="28" width="5" height="116" fill="#462009" opacity="0.14"/>
    </g>
    <rect x="30" y="28" width="142" height="116" rx="3" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
  </g>`;
}

/**
 * Generates an irregular row of 14-16 painterly cloth & leather storybook spines seated on `baselineY`.
 */
export function painterlyBookRowMarkup(
  startX: number,
  endX: number,
  baselineY: number,
  bayTopY: number,
  seed: number,
): string {
  const bookPalettes: ReadonlyArray<readonly [string, string, string, string]> = [
    ['#C83B30', '#E4604D', '#8C1E19', '#F8D676'], // ruby crimson
    ['#DC6C2E', '#F29250', '#9C4015', '#FCE08A'], // burnt orange
    ['#3E6295', '#6288BC', '#243E64', '#F7D774'], // royal navy
    ['#6B8C3E', '#8DB05A', '#425E22', '#F8E08E'], // olive moss
    ['#DB9E34', '#F2BE5A', '#9C6816', '#FFF2BC'], // honey mustard
    ['#7C508D', '#A073B3', '#4E2C5E', '#F7D57E'], // royal plum
    ['#C5483D', '#E26C60', '#87241D', '#FCE290'], // vermilion red
    ['#CC7E36', '#E6A25A', '#8E4E18', '#FFF0B6'], // amber leather
    ['#545C96', '#7982BF', '#333968', '#F9DF86'], // twilight indigo
    ['#9C6040', '#BE825E', '#673B22', '#FCE49A'], // chestnut leather
    ['#487877', '#6B9C9A', '#294E4E', '#F7DF94'], // muted cottage teal
  ];

  const r = seededRng(seed);
  const out: string[] = [];
  let cx = startX;
  let bIdx = 0;
  while (cx < endX - 11) {
    const remaining = endX - cx;
    let bw = 11.5 + Math.floor(r() * 8.5);
    if (remaining < bw + 10) bw = remaining;
    if (bw < 9.5) break;
    const bh = 62 + Math.floor(r() * 18);
    const maxH = baselineY - bayTopY - 4.5;
    const clampedH = Math.min(bh, maxH);
    const by = baselineY - clampedH;
    const pal = bookPalettes[(seed + bIdx * 5 + Math.floor(r() * 3)) % bookPalettes.length]!;
    const [mid, hi, sh, foil] = pal;
    const lean =
      bIdx > 0 && cx + bw < endX - 15 && (bIdx % 5 === 2 || bIdx % 7 === 4)
        ? round2((r() - 0.5) * 2.8)
        : 0;
    const gOpen = lean !== 0 ? `<g transform="rotate(${lean} ${round2(cx + bw / 2)} ${baselineY})">` : '<g>';
    const hasDoubleBand = bIdx % 3 !== 1;
    const hasEmblem = bIdx % 2 === 0;
    const hasLabel = bIdx % 4 === 1;
    out.push(`
      ${gOpen}
        <rect x="${round2(cx + 1.2)}" y="${round2(by - 2)}" width="${round2(bw - 2.4)}" height="2.8" rx="0.9" fill="#F5E5C2" stroke="#623516" stroke-width="0.65"/>
        <rect x="${round2(cx)}" y="${round2(by)}" width="${round2(bw)}" height="${round2(clampedH)}" rx="2.4" fill="${mid}" stroke="#5C3014" stroke-width="1.05"/>
        <rect x="${round2(cx + 1.1)}" y="${round2(by + 1.3)}" width="${round2(Math.max(2, bw * 0.24))}" height="${round2(clampedH - 2.6)}" rx="0.9" fill="${hi}" opacity="0.46"/>
        <rect x="${round2(cx + bw - Math.max(2.4, bw * 0.24))}" y="${round2(by + 1.1)}" width="${round2(Math.max(2.2, bw * 0.22))}" height="${round2(clampedH - 2.2)}" rx="0.9" fill="${sh}" opacity="0.58"/>
        <line x1="${round2(cx + 1.2)}" y1="${round2(by + 8.5)}" x2="${round2(cx + bw - 1.2)}" y2="${round2(by + 8.5)}" stroke="${foil}" stroke-width="1.3" opacity="0.86"/>
        ${hasDoubleBand ? `<line x1="${round2(cx + 1.2)}" y1="${round2(by + 12.2)}" x2="${round2(cx + bw - 1.2)}" y2="${round2(by + 12.2)}" stroke="${foil}" stroke-width="0.95" opacity="0.7"/>` : ''}
        <line x1="${round2(cx + 1.2)}" y1="${round2(baselineY - 10.5)}" x2="${round2(cx + bw - 1.2)}" y2="${round2(baselineY - 10.5)}" stroke="${foil}" stroke-width="1.3" opacity="0.86"/>
        ${hasLabel ? `<rect x="${round2(cx + 2.1)}" y="${round2(by + 19)}" width="${round2(bw - 4.2)}" height="11" rx="1.1" fill="#FFF3D2" opacity="0.65" stroke="#5C3014" stroke-width="0.5"/>` : ''}
        ${hasEmblem && !hasLabel ? `<ellipse cx="${round2(cx + bw / 2)}" cy="${round2(by + clampedH * 0.48)}" rx="${round2(Math.min(2.6, bw * 0.22))}" ry="3.4" fill="${foil}" opacity="0.8"/>` : ''}
      </g>`);
    cx += bw + 0.45;
    bIdx += 1;
  }
  return out.join('');
}

/**
 * Heavy carved honey-oak 5-tier bookcase (`0 0 320 620`).
 * Strictly preserves `LivingRoomShelf.tsx` `SHELF_BASELINES = [151, 253, 355, 457, 559]` and `SHELF_BAY_X = 52`.
 * Single fluted left pilaster + flush right tuck behind the room's right oak pillar.
 */
export function carvedOakBookcaseMarkup(p = '{{id}}', includeComparisonSpines = false): string {
  const baselines = [151, 253, 355, 457, 559] as const;
  const bayTops = [66, 167, 269, 371, 473] as const;

  const baysMarkup = baselines
    .map((baseY, idx) => {
      const topY = bayTops[idx]!;
      const bayH = baseY - topY;
      const spines = includeComparisonSpines
        ? painterlyBookRowMarkup(49.5, 307, baseY, topY, 2113 + idx * 101)
        : '';
      return `
      <g id="${p}-bay-${idx + 1}">
        <rect x="46" y="${topY}" width="265" height="${bayH}" fill="url(#${p}-recess)"/>
        <rect x="46" y="${topY}" width="265" height="${bayH}" fill="url(#${p}-wg-v)" opacity="0.28"/>
        <polygon points="46,${topY} 55,${topY + 4} 55,${baseY - 6} 46,${baseY}" fill="url(#${p}-sidewall-l)" opacity="0.88"/>
        <polygon points="311,${topY} 303,${topY + 4} 303,${baseY - 6} 311,${baseY}" fill="url(#${p}-sidewall-r)" opacity="0.88"/>
        <polygon points="46,${baseY} 55,${baseY - 7} 303,${baseY - 7} 311,${baseY}" fill="url(#${p}-shelf-ledge)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="0.9"/>
        ${spines}
        ${includeComparisonSpines ? `<rect x="46" y="${topY}" width="265" height="${bayH}" fill="url(#${p}-tooth)" opacity="0.44"/>` : ''}
        <rect x="46" y="${topY}" width="265" height="${includeComparisonSpines ? 21 : 26}" fill="url(#${p}-bay-top-ao)"/>
        ${
          idx < 4
            ? `
        <rect x="45" y="${baseY}" width="271" height="16" rx="2" fill="url(#${p}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
        <rect x="45" y="${baseY}" width="271" height="16" rx="2" fill="url(#${p}-wg-h)" opacity="0.56"/>
        <rect x="45" y="${baseY}" width="271" height="16" rx="2" fill="url(#${p}-tooth)" opacity="0.55"/>
        <line x1="49" y1="${baseY + 3.2}" x2="311" y2="${baseY + 3.2}" stroke="#FAE7B4" stroke-width="1.35" opacity="0.72"/>
        <line x1="49" y1="${baseY + 12.5}" x2="311" y2="${baseY + 12.5}" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.2" opacity="0.5"/>`
            : ''
        }
      </g>`;
    })
    .join('\n');

  return `
  <defs>
    ${woodGradients(p, 'oak')}
    ${woodGrainPatterns(p, 'oak', includeComparisonSpines ? 1721 : 1709)}
    ${paperToothPattern(`${p}-tooth`, '#FFF0C2', '#4F240A', includeComparisonSpines ? 1747 : 1733, 0.16, 0.16)}
    ${linGrad(`${p}-recess`, [[0, '#3C1D0B'], [0.16, '#592E13'], [0.58, '#7A4720'], [1, '#8E572A']], 0, 0, 0, 1)}
    ${linGrad(`${p}-sidewall-l`, [[0, '#502910'], [1, '#8A5226']], 0, 0, 1, 0)}
    ${linGrad(`${p}-sidewall-r`, [[0, '#8A5226'], [1, '#4C260E']], 0, 0, 1, 0)}
    ${linGrad(`${p}-shelf-ledge`, [[0, '#9E6129'], [0.65, '#C4813A'], [1, '#E6AD5C']], 0, 0, 0, 1)}
    ${linGrad(`${p}-bay-top-ao`, [[0, '#2A1205', 0.62], [0.45, '#3E1C0A', 0.24], [1, '#3E1C0A', 0]], 0, 0, 0, 1)}
    ${radGrad(`${p}-floor-shadow`, [[0, '#361606', 0.5], [0.72, '#4A200B', 0.18], [1, '#4A200B', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="${p}-contact-shadow">
      <ellipse cx="164" cy="582" rx="154" ry="11" fill="url(#${p}-floor-shadow)"/>
    </g>
    <g id="${p}-top-stack">
      <polygon points="196,44 203,14 219,16 212,44" fill="#A66A36" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>
      <polygon points="212,44 220,18 234,20 227,44" fill="#7D4927" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>
      <polygon points="227,44 233,24 246,26 241,44" fill="#9A5B30" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.35"/>
      <rect x="68" y="30" width="112" height="14" rx="3" fill="#7C568F" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
      <line x1="78" y1="30" x2="78" y2="44" stroke="#F7D57E" stroke-width="1.7"/>
      <line x1="168" y1="30" x2="168" y2="44" stroke="#F7D57E" stroke-width="1.7"/>
      <line x1="82" y1="37" x2="162" y2="37" stroke="#E5C8F0" stroke-width="1" opacity="0.55"/>
      <rect x="60" y="18" width="124" height="13" rx="3" fill="#C94B40" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
      <line x1="74" y1="18" x2="74" y2="31" stroke="#FCE08E" stroke-width="1.7"/>
      <line x1="170" y1="18" x2="170" y2="31" stroke="#FCE08E" stroke-width="1.7"/>
      <rect x="82" y="9" width="84" height="10" rx="2.5" fill="#9E8F4E" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.35"/>
    </g>
    <g id="${p}-cabinet-body">
      <rect x="14" y="54" width="304" height="522" rx="3" fill="url(#${p}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      ${baysMarkup}
      <rect x="309" y="58" width="9" height="518" fill="url(#${p}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>
    </g>
    <g id="${p}-pilaster-left">
      <rect x="11" y="62" width="36" height="492" fill="url(#${p}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="11" y="62" width="36" height="492" fill="url(#${p}-wg-v)" opacity="0.58"/>
      <rect x="11" y="62" width="36" height="492" fill="url(#${p}-tooth)" opacity="0.6"/>
      <rect x="19" y="92" width="6" height="450" rx="2" fill="#8C4F1E" opacity="0.42" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="0.9"/>
      <rect x="30" y="92" width="6" height="450" rx="2" fill="#8C4F1E" opacity="0.42" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="0.9"/>
      <line x1="26.5" y1="90" x2="26.5" y2="544" stroke="#FAE7B4" stroke-width="1.3" opacity="0.62"/>
      <rect x="7" y="62" width="44" height="24" rx="2.5" fill="url(#${p}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <line x1="15" y1="68" x2="15" y2="82" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4" opacity="0.7"/>
      <line x1="24" y1="68" x2="24" y2="82" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4" opacity="0.7"/>
      <line x1="33" y1="68" x2="33" y2="82" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4" opacity="0.7"/>
      <line x1="42" y1="68" x2="42" y2="82" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4" opacity="0.7"/>
      <rect x="9" y="84" width="40" height="6" rx="2" fill="url(#${p}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>
    </g>
    <g id="${p}-cornice">
      <path d="M0 44 L318 44 L318 56 L6 56 Z" fill="url(#${p}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M0 44 L318 44 L318 56 L6 56 Z" fill="url(#${p}-wg-h)" opacity="0.58"/>
      <path d="M0 44 L318 44 L318 56 L6 56 Z" fill="url(#${p}-tooth)" opacity="0.58"/>
      <line x1="8" y1="48" x2="312" y2="48" stroke="#FAE7B4" stroke-width="1.6" opacity="0.72"/>
      <rect x="6" y="55" width="312" height="9" rx="2" fill="url(#${p}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <line x1="12" y1="59" x2="312" y2="59" stroke="#E5A852" stroke-width="1.1" opacity="0.52"/>
    </g>
    <g id="${p}-plinth">
      <rect x="45" y="559" width="273" height="20" rx="2" fill="url(#${p}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="45" y="559" width="273" height="20" rx="2" fill="url(#${p}-wg-h)" opacity="0.58"/>
      <rect x="45" y="559" width="273" height="20" rx="2" fill="url(#${p}-tooth)" opacity="0.58"/>
      <line x1="49" y1="563" x2="314" y2="563" stroke="#FAE7B4" stroke-width="1.4" opacity="0.72"/>
      <line x1="49" y1="573.5" x2="314" y2="573.5" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.2" opacity="0.48"/>
      <rect x="5" y="550" width="46" height="7" rx="2" fill="url(#${p}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <rect x="3" y="557" width="48" height="23" rx="2.5" fill="url(#${p}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="10" y="562" width="34" height="12" rx="1.5" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.2" opacity="0.72"/>
    </g>
  </g>`;
}

/**
 * Shallow foreshortened 26-lobe braided scalloped oval rug (`0 0 628 132`) matching `62.6%` exact room width.
 * Supports `meadow`, `stardust`, and `cherry` motifs cleanly across Living Room & Decorating previews.
 */
export function foreshortenedBraidedRugMarkup(
  p = '{{id}}',
  variant: 'meadow' | 'stardust' | 'cherry',
): string {
  const cx = 314;
  const cy = 64;
  const rxRim = 288;
  const ryRim = 45.5;
  const rxCenter = 268;
  const ryCenter = 39.5;
  const lobeN = 34;

  // Perspective-foreshortened arc length (weighted so lobes curve smoothly around high-curvature oval ends with zero ear bulge!)
  const samples = 720;
  const cumS: number[] = [0];
  for (let k = 1; k <= samples; k += 1) {
    const a0 = ((k - 1) / samples) * Math.PI * 2;
    const a1 = (k / samples) * Math.PI * 2;
    const dx = rxRim * (Math.cos(a1) - Math.cos(a0));
    const dy = ryRim * 3.1 * (Math.sin(a1) - Math.sin(a0));
    cumS.push(cumS[k - 1]! + Math.hypot(dx, dy));
  }
  const totalS = cumS[samples]!;

  const palette =
    variant === 'meadow'
      ? {
          field: [[0, '#A5B777'], [0.48, '#8C9E5E'], [0.86, '#75884B'], [1, '#5D703A']] as const,
          rim: [[0, '#EAEBB5'], [0.64, '#D6DAA0'], [1, '#B4BA7D']] as const,
          rimStroke: '#5C6A32',
          rimThick: '#9EA568',
          innerArch: '#92A062',
          toothL: '#EBF0B8',
          toothD: '#4E5D2A',
          sunColor: '#FFF8CA',
          sunOp: 0.24,
          dotFill: null,
          dotStroke: null,
        }
      : variant === 'stardust'
        ? {
            field: [[0, '#AEA0D4'], [0.52, '#9585BD'], [0.88, '#7D6BA6'], [1, '#67558F']] as const,
            rim: [[0, '#DFCCEC'], [0.64, '#C6ADD9'], [1, '#A487BD']] as const,
            rimStroke: '#664E84',
            rimThick: '#957AAF',
            innerArch: '#987DB2',
            toothL: '#E8DCFA',
            toothD: '#4D3C71',
            sunColor: '#FFF5E0',
            sunOp: 0.18,
            dotFill: '#FBE082',
            dotStroke: '#9B6E24',
          }
        : {
            field: [[0, '#FBD7DF'], [0.52, '#F0A8B8'], [0.88, '#DA8398'], [1, '#BC657B']] as const,
            rim: [[0, '#FFE4EA'], [0.64, '#F5BCC8'], [1, '#DA93A5']] as const,
            rimStroke: '#8A485E',
            rimThick: '#C98395',
            innerArch: '#C97B90',
            toothL: '#FFF4F7',
            toothD: '#8A4358',
            sunColor: '#FFF8EC',
            sunOp: 0.22,
            dotFill: '#FFF6D8',
            dotStroke: '#B86E82',
          };

  const shadowLobes: string[] = [];
  const thicknessLobes: string[] = [];
  const outlineLobes: string[] = [];
  const fillLobes: string[] = [];
  const detailLobes: string[] = [];

  for (let i = 0; i < lobeN; i += 1) {
    // Anchor lobe i=0 at a=0 (right tip) and i=14 at a=pi (left tip) so oval ends form smooth continuous crochet arches!
    const targetS = (i / lobeN) * totalS;
    let lo = 0;
    let hi = samples;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cumS[mid]! < targetS) lo = mid + 1;
      else hi = mid;
    }
    const a = (lo / samples) * Math.PI * 2;
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const lx = cx + cosA * rxRim;
    const ly = cy + sinA * ryRim;
    const lrx = 18.6 - Math.abs(cosA) * 4.4;
    const lry = 9.2 - Math.abs(cosA) * 1.4;
    shadowLobes.push(
      `<ellipse cx="${round2(lx)}" cy="${round2(ly + 3.9)}" rx="${round2(lrx + 1.4)}" ry="${round2(lry + 0.9)}" fill="#381808" opacity="0.21"/>`,
    );
    thicknessLobes.push(
      `<ellipse cx="${round2(lx)}" cy="${round2(ly + 2.3)}" rx="${round2(lrx)}" ry="${round2(lry)}" fill="${palette.rimThick}" stroke="${palette.rimStroke}" stroke-width="2.1"/>`,
    );
    outlineLobes.push(
      `<ellipse cx="${round2(lx)}" cy="${round2(ly)}" rx="${round2(lrx)}" ry="${round2(lry)}" fill="${palette.rimStroke}" stroke="${palette.rimStroke}" stroke-width="2.3"/>`,
    );
    fillLobes.push(
      `<ellipse cx="${round2(lx)}" cy="${round2(ly)}" rx="${round2(lrx - 0.5)}" ry="${round2(lry - 0.3)}" fill="url(#${p}-rim)"/>`,
    );
    const dotX = cx + cosA * (rxRim - 11);
    const dotY = cy + sinA * (ryRim - 2.5);
    detailLobes.push(`
      <g>
        <ellipse cx="${round2(lx)}" cy="${round2(ly)}" rx="${round2(lrx * 0.64)}" ry="${round2(lry * 0.62)}" fill="none" stroke="${palette.innerArch}" stroke-width="1.15" opacity="0.76"/>
        <ellipse cx="${round2(lx)}" cy="${round2(ly)}" rx="${round2(lrx * 0.38)}" ry="${round2(lry * 0.36)}" fill="none" stroke="${palette.innerArch}" stroke-width="0.85" opacity="0.52"/>
        ${palette.dotFill ? `<ellipse cx="${round2(dotX)}" cy="${round2(dotY)}" rx="3.1" ry="1.8" fill="${palette.dotFill}" stroke="${palette.dotStroke}" stroke-width="0.65"/>` : ''}
      </g>`);
  }

  // Concentric braided coils inside the oval field
  const coils: string[] = [];
  const ringCount = 8;
  for (let i = 0; i < ringCount; i += 1) {
    const frac = 1 - (i + 0.45) / (ringCount + 0.3);
    const rxi = round2(rxCenter * frac);
    const ryi = round2(ryCenter * frac);
    if (variant === 'meadow') {
      coils.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rxi}" ry="${ryi}" fill="none" stroke="#576934" stroke-width="1.65" opacity="0.7"/>`);
      coils.push(`<ellipse cx="${cx}" cy="${cy}" rx="${round2(rxi - 4.4)}" ry="${round2(ryi - 0.85)}" fill="none" stroke="#CAD896" stroke-width="2.05" stroke-dasharray="5.5 4.2" opacity="0.76"/>`);
      coils.push(`<ellipse cx="${cx}" cy="${cy}" rx="${round2(rxi - 8.4)}" ry="${round2(ryi - 1.65)}" fill="none" stroke="#62763D" stroke-width="1.35" stroke-dasharray="3.8 5.2" opacity="0.6"/>`);
    } else if (variant === 'stardust') {
      coils.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rxi}" ry="${ryi}" fill="none" stroke="#6C5995" stroke-width="1.2" opacity="0.38"/>`);
      coils.push(`<ellipse cx="${cx}" cy="${cy}" rx="${round2(rxi - 4)}" ry="${round2(ryi - 0.8)}" fill="none" stroke="#D5C6EC" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.46"/>`);
    } else {
      coils.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rxi}" ry="${ryi}" fill="none" stroke="#BC6A80" stroke-width="1.15" opacity="0.36"/>`);
      coils.push(`<ellipse cx="${cx}" cy="${cy}" rx="${round2(rxi - 4)}" ry="${round2(ryi - 0.8)}" fill="none" stroke="#FFE9EE" stroke-width="1.3" stroke-dasharray="6 5" opacity="0.54"/>`);
    }
  }

  let centerOrnament = '';
  let extraDefs = '';
  if (variant === 'stardust') {
    extraDefs = radGrad(`${p}-star`, [[0, '#FFF8C4'], [0.55, '#FAD666'], [1, '#DA9E2E']], 0.42, 0.36, 0.7);
    const stars: ReadonlyArray<readonly [number, number, number, number, number]> = [
      [314, 64, 24.5, 11.2, 0],
      [152, 63, 15, 7, -10],
      [476, 63, 15, 7, 8],
      [228, 45, 12.2, 5.7, -6],
      [404, 45, 12.2, 5.7, 10],
      [214, 83, 11.8, 5.5, 12],
      [278, 90, 10.2, 4.8, -8],
      [416, 81, 14.2, 6.6, -5],
    ];
    const dots: ReadonlyArray<readonly [number, number]> = [
      [190, 53], [270, 52], [362, 52], [444, 54],
      [180, 75], [246, 73], [368, 79], [454, 75], [338, 89],
    ];
    centerOrnament =
      stars
        .map(
          ([sx, sy, ro, ri, rot]) =>
            `<path d="${handDrawnStarPath(sx, sy, ro, ri, rot, 0.55)}" fill="url(#${p}-star)" stroke="#9A6D1C" stroke-width="1.15"/>`,
        )
        .join('\n      ') +
      '\n      ' +
      dots
        .map(([dx, dy]) => `<ellipse cx="${dx}" cy="${dy}" rx="3.1" ry="1.75" fill="#FCE58E" opacity="0.9"/>`)
        .join('\n      ');
  } else if (variant === 'cherry') {
    // 5-petal white cherry blossoms, blush buds & tiny sage leaves matching 04-Decorating.png!
    const blossoms: ReadonlyArray<readonly [number, number, number]> = [
      [314, 64, 1.25], [164, 62, 0.92], [464, 62, 0.92],
      [234, 46, 0.85], [394, 46, 0.85], [228, 82, 0.85], [402, 82, 0.85],
    ];
    const buds: ReadonlyArray<readonly [number, number]> = [
      [198, 54], [274, 52], [358, 52], [434, 56],
      [194, 74], [270, 78], [356, 78], [438, 74],
    ];
    centerOrnament =
      blossoms
        .map(
          ([bx, by, sc]) => `
      <g transform="translate(${bx} ${by}) scale(${sc} ${round2(sc * 0.62)})">
        <ellipse cx="-10" cy="4" rx="7" ry="3.5" transform="rotate(-24 -10 4)" fill="#7EA044" stroke="#486022" stroke-width="0.9"/>
        <ellipse cx="10" cy="-3" rx="6.5" ry="3.2" transform="rotate(22 10 -3)" fill="#8DB04E" stroke="#486022" stroke-width="0.9"/>
        <circle cx="0" cy="-6.5" r="5" fill="#FFFDF6" stroke="#A65E72" stroke-width="1"/>
        <circle cx="6.2" cy="-2" r="5" fill="#FFFDF6" stroke="#A65E72" stroke-width="1"/>
        <circle cx="3.8" cy="5.4" r="5" fill="#FFFDF6" stroke="#A65E72" stroke-width="1"/>
        <circle cx="-3.8" cy="5.4" r="5" fill="#FFFDF6" stroke="#A65E72" stroke-width="1"/>
        <circle cx="-6.2" cy="-2" r="5" fill="#FFFDF6" stroke="#A65E72" stroke-width="1"/>
        <circle cx="0" cy="0" r="3.6" fill="#F8CD54" stroke="#A67418" stroke-width="0.8"/>
      </g>`,
        )
        .join('') +
      buds
        .map(
          ([dx, dy]) =>
            `<ellipse cx="${dx}" cy="${dy}" rx="3.4" ry="2.1" fill="#FFF2F5" stroke="#B2627A" stroke-width="0.7" opacity="0.9"/>`,
        )
        .join('');
  }

  return `
  <defs>
    ${radGrad(`${p}-field`, palette.field, 0.55, 0.44, 0.58)}
    ${radGrad(`${p}-rim`, palette.rim, 0.5, 0.35, 0.7)}
    ${radGrad(`${p}-sun`, [[0, palette.sunColor, palette.sunOp], [1, palette.sunColor, 0]], 0.68, 0.42, 0.48)}
    ${paperToothPattern(`${p}-fibre`, palette.toothL, palette.toothD, variant === 'meadow' ? 2801 : variant === 'stardust' ? 2819 : 2837, 0.26, 0.2)}
    ${extraDefs}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="${p}-shadow">
      <ellipse cx="${cx}" cy="${cy + 4.8}" rx="${rxRim + 15}" ry="${ryRim + 8.5}" fill="#351607" opacity="0.21"/>
      ${shadowLobes.join('\n      ')}
    </g>
    <g id="${p}-scallop-rim">
      ${thicknessLobes.join('\n      ')}
      ${outlineLobes.join('\n      ')}
      ${fillLobes.join('\n      ')}
      <ellipse cx="${cx}" cy="${cy}" rx="${rxRim - 11}" ry="${ryRim - 2.6}" fill="url(#${p}-rim)"/>
      ${detailLobes.join('\n      ')}
    </g>
    <g id="${p}-woven-center">
      <ellipse cx="${cx}" cy="${cy}" rx="${rxCenter}" ry="${ryCenter}" fill="url(#${p}-field)" stroke="${palette.rimStroke}" stroke-width="1.8"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rxCenter}" ry="${ryCenter}" fill="url(#${p}-fibre)"/>
      ${coils.join('\n      ')}
      ${centerOrnament}
      <ellipse cx="${cx}" cy="${cy}" rx="${rxCenter}" ry="${ryCenter}" fill="url(#${p}-sun)"/>
    </g>
  </g>`;
}
