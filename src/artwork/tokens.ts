/**
 * Shared storybook palette, contour tokens, and reusable vector building blocks
 * ensuring visual coherence across all 15 rooms and 50+ shared illustrations.
 */

export const PALETTE = {
  // Warm coloured-pencil / sepia storybook ink contours
  ink: '#4B3022',
  inkDark: '#361F15',
  inkSoft: '#6E4B37',
  inkGold: '#7C5318',
  inkMidnight: '#2A2546',

  // Carved honey-oak architectural timber
  oakHighlight: '#F7DAA1',
  oakLight: '#E7B770',
  oakMid: '#CC8E44',
  oakDeep: '#A36627',
  oakShadow: '#6F4017',

  // Warm walnut & mahogany
  walnutLight: '#A86D43',
  walnutMid: '#7D4927',
  walnutDeep: '#562F17',

  // Burnished brass & star gold
  brassBright: '#FFF7C2',
  brassLight: '#F9DC6D',
  brassMid: '#E0AA35',
  brassDeep: '#B37B1C',

  // Parchment & storybook cream
  creamBright: '#FFFBF2',
  creamLight: '#FDF5E6',
  creamMid: '#F4E5C9',
  creamDeep: '#E2CCA2',

  // Traditional cottage family
  berryLight: '#EA6B61',
  berryMid: '#CE433C',
  berryDeep: '#972624',
  ochreLight: '#F5D38E',
  ochreMid: '#E6B966',
  ochreDeep: '#C99646',
  sageLight: '#B4C79B',
  sageMid: '#88A36D',
  sageDeep: '#5A7346',
  forestBtn: '#385A34',
  forestDark: '#264024',
  roseLight: '#F4B6C2',
  roseMid: '#DF7F95',
  roseDeep: '#B1516B',

  // Magical storybook family
  twilightSky: '#3A3A6E',
  twilightMid: '#585896',
  twilightDeep: '#22214A',
  periwinkleLight: '#9FA3D4',
  periwinkleMid: '#787DB4',
  periwinkleDeep: '#54598F',
  plumLight: '#986C96',
  plumMid: '#6E456E',
  plumDeep: '#48294A',
  lavenderLight: '#D4BBE6',
  lavenderMid: '#AE8EC9',
  lavenderDeep: '#8363A2',
  glowGold: '#FFEE94',
  glowMint: '#B4F8CF',
  auroraCyan: '#72E5D8',

  // Creative studio family
  apricotLight: '#F8C496',
  apricotMid: '#EB975F',
  tealLight: '#7AC4BE',
  tealMid: '#438F8B',
  tealDeep: '#2A6362',
  sunflower: '#F3C74A',
  burgundy: '#8C2F47',
  coral: '#E57463',

  // Window sky & sunlit foliage
  skyDayTop: '#9CD2F2',
  skyDayHorizon: '#FFF3C9',
  leafBright: '#9BC45B',
  leafMid: '#67933E',
  leafDeep: '#3E6526',
} as const;

export const STROKE = {
  frame: 3.0,
  outline: 2.3,
  detail: 1.5,
  fine: 0.95,
  hairline: 0.65,
} as const;

/**
 * Standard shared defs for carved honey-oak frames, brass medallions, warm light,
 * and subtle paper vignette. Prefix every ID with `p` (defaults to `{{id}}`).
 */
export function oakFrameDefs(p = '{{id}}'): string {
  return `
  <linearGradient id="${p}-oak-v" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="${PALETTE.oakDeep}"/>
    <stop offset="22%" stop-color="${PALETTE.oakLight}"/>
    <stop offset="50%" stop-color="${PALETTE.oakHighlight}"/>
    <stop offset="78%" stop-color="${PALETTE.oakMid}"/>
    <stop offset="100%" stop-color="${PALETTE.oakShadow}"/>
  </linearGradient>
  <linearGradient id="${p}-oak-h" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${PALETTE.oakHighlight}"/>
    <stop offset="30%" stop-color="${PALETTE.oakLight}"/>
    <stop offset="70%" stop-color="${PALETTE.oakMid}"/>
    <stop offset="100%" stop-color="${PALETTE.oakShadow}"/>
  </linearGradient>
  <radialGradient id="${p}-brass-disc" cx="38%" cy="32%" r="65%">
    <stop offset="0%" stop-color="${PALETTE.brassBright}"/>
    <stop offset="45%" stop-color="${PALETTE.brassLight}"/>
    <stop offset="82%" stop-color="${PALETTE.brassMid}"/>
    <stop offset="100%" stop-color="${PALETTE.brassDeep}"/>
  </radialGradient>
  <linearGradient id="${p}-warm-keylight" x1="1" y1="0" x2="0.15" y2="0.85">
    <stop offset="0%" stop-color="#FFF5CC" stop-opacity="0.22"/>
    <stop offset="45%" stop-color="#FFEBB0" stop-opacity="0.08"/>
    <stop offset="100%" stop-color="#4B3022" stop-opacity="0.06"/>
  </linearGradient>`;
}

/**
 * Renders a 5-point bevelled brass star inside a carved medallion or standalone.
 */
export function brassStarMarkup(
  cx: number,
  cy: number,
  r: number,
  p = '{{id}}',
  withMedallion = true,
): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (-90 + i * 36) * (Math.PI / 180);
    const rad = i % 2 === 0 ? r : r * 0.44;
    pts.push(`${(cx + Math.cos(angle) * rad).toFixed(1)},${(cy + Math.sin(angle) * rad).toFixed(1)}`);
  }
  const medallion = withMedallion
    ? `<circle cx="${cx}" cy="${cy}" r="${(r * 1.48).toFixed(1)}" fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
       <circle cx="${cx}" cy="${cy}" r="${(r * 1.24).toFixed(1)}" fill="${PALETTE.oakDeep}" stroke="${PALETTE.ink}" stroke-width="1.4"/>`
    : '';
  return `<g>
    ${medallion}
    <polygon points="${pts.join(' ')}" fill="url(#${p}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="${(cx - r * 0.16).toFixed(1)}" cy="${(cy - r * 0.18).toFixed(1)}" r="${(r * 0.15).toFixed(1)}" fill="${PALETTE.brassBright}" opacity="0.85"/>
  </g>`;
}

/**
 * Renders a 4-point warm storybook sparkle glint.
 */
export function sparkleMarkup(cx: number, cy: number, r: number, fill = '#FFF5B8', stroke = '#C28B28'): string {
  const ir = r * 0.28;
  const d = `M ${cx} ${cy - r} Q ${cx + ir * 0.6} ${cy - ir * 0.6} ${cx + r} ${cy} Q ${cx + ir * 0.6} ${cy + ir * 0.6} ${cx} ${cy + r} Q ${cx - ir * 0.6} ${cy + ir * 0.6} ${cx - r} ${cy} Q ${cx - ir * 0.6} ${cy - ir * 0.6} ${cx} ${cy - r} Z`;
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="1" stroke-linejoin="round"/>`;
}

/**
 * Renders the canonical carved honey-oak cutaway room frame in 1000×800 room space.
 * Designed as a transparent-interior overlay so any room wallpaper, floor, and furniture
 * sit naturally recessed behind the bevelled timber pilasters, top carved arch, and sill.
 */
export function carvedOakRoomOverlay(
  p = '{{id}}',
  variant: 'floral' | 'stars' | 'arch' = 'floral',
): string {
  const topCrown =
    variant === 'stars'
      ? `
      <!-- Top horizontal cornice with corner brass star medallions -->
      <path d="M 28 34 L 972 34 L 972 78 L 938 78 Q 920 78 906 96 L 94 96 Q 80 78 62 78 L 28 78 Z"
            fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 52 54 L 948 54" stroke="${PALETTE.oakHighlight}" stroke-width="2.4" opacity="0.7" stroke-linecap="round"/>
      <path d="M 64 74 L 936 74" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.55" stroke-linecap="round"/>
      ${brassStarMarkup(46, 56, 17, p, true)}
      ${brassStarMarkup(954, 56, 17, p, true)}`
      : `
      <!-- Gently curved storybook arch crown with carved botanical fan -->
      <path d="M 22 96 C 22 44 68 38 154 36 C 310 32 426 24 454 18 C 476 12 524 12 546 18 C 574 24 690 32 846 36 C 932 38 978 44 978 96 L 978 134 L 936 134 C 932 94 892 78 814 76 C 680 72 560 66 500 84 C 440 66 320 72 186 76 C 108 78 68 94 64 134 L 22 134 Z"
            fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Carved inner bevel lines -->
      <path d="M 68 98 C 94 68 172 62 320 58 C 414 55 466 54 500 66 C 534 54 586 55 680 58 C 828 62 906 68 932 98"
            fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="2.2" opacity="0.8"/>
      <path d="M 78 110 C 104 82 178 74 324 70 C 414 68 468 68 500 80 C 532 68 586 68 676 70 C 822 74 896 82 922 110"
            fill="none" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.55"/>
      <!-- Centre carved fan / botanical rosette -->
      <g transform="translate(500,45)">
        <path d="M -42 12 C -34 -12 -18 -20 0 -22 C 18 -20 34 -12 42 12 C 22 18 -22 18 -42 12 Z"
              fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
        <path d="M 0 10 L 0 -14 M 0 10 C -8 -2 -16 -9 -26 -6 M 0 10 C 8 -2 16 -9 26 -6 M 0 10 C -5 -6 -10 -15 -14 -14 M 0 10 C 5 -6 10 -15 14 -14"
              fill="none" stroke="${PALETTE.ink}" stroke-width="1.7" stroke-linecap="round"/>
      </g>
      <!-- Carved corner leaf scrolls -->
      <path d="M 38 112 C 36 66 56 54 88 58 C 66 70 54 84 52 108" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M 962 112 C 964 66 944 54 912 58 C 934 70 946 84 948 108" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linecap="round"/>`;

  return `
  <g id="${p}-oak-frame">
    <!-- Left vertical pilaster -->
    <rect x="26" y="76" width="38" height="674" fill="url(#${p}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="38" y1="90" x2="38" y2="736" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <line x1="52" y1="90" x2="52" y2="736" stroke="${PALETTE.oakShadow}" stroke-width="1.5" opacity="0.6"/>
    <!-- Left capital & plinth collars -->
    <rect x="19" y="132" width="52" height="16" rx="5" fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="19" y="718" width="52" height="22" rx="4" fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Right vertical pilaster -->
    <rect x="936" y="76" width="38" height="674" fill="url(#${p}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="948" y1="90" x2="948" y2="736" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <line x1="962" y1="90" x2="962" y2="736" stroke="${PALETTE.oakShadow}" stroke-width="1.5" opacity="0.6"/>
    <!-- Right capital & plinth collars -->
    <rect x="929" y="132" width="52" height="16" rx="5" fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="929" y="718" width="52" height="22" rx="4" fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    ${topCrown}

    <!-- Bottom floor-frame sill -->
    <rect x="14" y="744" width="972" height="34" rx="7" fill="url(#${p}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="28" y1="755" x2="972" y2="755" stroke="${PALETTE.oakHighlight}" stroke-width="2.2" opacity="0.75" stroke-linecap="round"/>
    <line x1="28" y1="769" x2="972" y2="769" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.6" stroke-linecap="round"/>
  </g>`;
}

/**
 * Generates warm storybook wood floorboards inside a rectangle.
 */
export function floorPlanksMarkup(
  x: number,
  y: number,
  w: number,
  h: number,
  p = '{{id}}',
  tone: 'oak' | 'pale' | 'walnut' = 'oak',
): string {
  const stops =
    tone === 'pale'
      ? ['#F3E2C3', '#E4CBA0', '#CCA874']
      : tone === 'walnut'
        ? ['#9C6A42', '#7B4C2B', '#5A341C']
        : ['#D6A164', '#B97E41', '#8E5827'];
  const seamColor = tone === 'pale' ? '#9C7B52' : '#523118';
  const rows = 7;
  const rowH = h / rows;
  const lines: string[] = [];
  for (let i = 1; i < rows; i++) {
    const ry = (y + i * rowH).toFixed(1);
    lines.push(`<line x1="${x}" y1="${ry}" x2="${x + w}" y2="${ry}" stroke="${seamColor}" stroke-width="1.4" opacity="0.55"/>`);
    const offset = (i % 3) * 145 + 110;
    for (let sx = x + offset; sx < x + w - 40; sx += 260) {
      lines.push(
        `<line x1="${sx}" y1="${(y + (i - 1) * rowH).toFixed(1)}" x2="${sx - 12}" y2="${ry}" stroke="${seamColor}" stroke-width="1.2" opacity="0.45"/>`,
      );
    }
  }
  return `
  <defs>
    <linearGradient id="${p}-floor-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${stops[2]}"/>
      <stop offset="22%" stop-color="${stops[1]}"/>
      <stop offset="72%" stop-color="${stops[0]}"/>
      <stop offset="100%" stop-color="${stops[1]}"/>
    </linearGradient>
    <radialGradient id="${p}-floor-sun" cx="62%" cy="48%" r="48%">
      <stop offset="0%" stop-color="#FFF5CE" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFF5CE" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="${p}-floor-planks">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${p}-floor-bg)"/>
    ${lines.join('\n    ')}
    <!-- Soft upper wall shadow & sunlight wash -->
    <rect x="${x}" y="${y}" width="${w}" height="24" fill="${PALETTE.inkDark}" opacity="0.18"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${p}-floor-sun)"/>
    <!-- Skirting board -->
    <rect x="${x}" y="${y - 22}" width="${w}" height="22" fill="${stops[1]}" stroke="${PALETTE.ink}" stroke-width="2"/>
    <line x1="${x}" y1="${y - 16}" x2="${x + w}" y2="${y - 16}" stroke="${stops[0]}" stroke-width="1.8" opacity="0.7"/>
  </g>`;
}

/**
 * Generates an illustrated row of storybook book spines with gold bands,
 * subtle highlights, and varied heights/widths inside a shelf recess.
 */
export function decorativeBookRow(
  x: number,
  baselineY: number,
  totalWidth: number,
  maxHeight: number,
  seed = 1,
): string {
  const colors = [
    ['#C8463A', '#9A2B24'],
    ['#3D6B99', '#27486B'],
    ['#54854E', '#375B33'],
    ['#D4943A', '#A36B1E'],
    ['#7B528C', '#563464'],
    ['#3A827E', '#245855'],
    ['#C96848', '#96442A'],
    ['#5B649E', '#3C4373'],
  ];
  const out: string[] = [];
  let cursor = x + 3;
  let idx = seed;
  while (cursor < x + totalWidth - 14) {
    const w = 13 + ((idx * 7) % 10);
    if (cursor + w > x + totalWidth - 3) break;
    const h = maxHeight - 4 - ((idx * 11) % 14);
    const by = baselineY - h;
    const [fill, shade] = colors[idx % colors.length];
    const hasStar = idx % 4 === 0;
    const bandY1 = by + 11;
    const bandY2 = baselineY - 12;
    out.push(
      `<g>
        <rect x="${cursor.toFixed(1)}" y="${by.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
        <rect x="${(cursor + w - 4).toFixed(1)}" y="${(by + 1).toFixed(1)}" width="3.5" height="${(h - 2).toFixed(1)}" rx="1" fill="${shade}" opacity="0.55"/>
        <line x1="${(cursor + 2.5).toFixed(1)}" y1="${(by + 3).toFixed(1)}" x2="${(cursor + 2.5).toFixed(1)}" y2="${(baselineY - 3).toFixed(1)}" stroke="#FFF7DF" stroke-width="1.1" opacity="0.32"/>
        <line x1="${(cursor + 1.5).toFixed(1)}" y1="${bandY1.toFixed(1)}" x2="${(cursor + w - 1.5).toFixed(1)}" y2="${bandY1.toFixed(1)}" stroke="${PALETTE.brassLight}" stroke-width="1.6"/>
        <line x1="${(cursor + 1.5).toFixed(1)}" y1="${bandY2.toFixed(1)}" x2="${(cursor + w - 1.5).toFixed(1)}" y2="${bandY2.toFixed(1)}" stroke="${PALETTE.brassLight}" stroke-width="1.6"/>
        ${hasStar ? `<circle cx="${(cursor + w / 2).toFixed(1)}" cy="${(by + h * 0.48).toFixed(1)}" r="2.2" fill="${PALETTE.brassLight}"/>` : ''}
      </g>`,
    );
    cursor += w + 1.5;
    idx += 1;
  }
  return out.join('\n');
}

/** Soft contact shadow ellipse under grounded furniture. */
export function castShadowEllipse(cx: number, cy: number, rx: number, ry: number, opacity = 0.24): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${PALETTE.inkDark}" opacity="${opacity}"/>`;
}
