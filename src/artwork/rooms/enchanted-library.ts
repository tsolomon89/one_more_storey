import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { oakFrameDefs } from '../tokens';

/**
 * Deterministic PRNG for repeatable hand-drawn colored-pencil variations
 * across Enchanted Library shelves, ivy foliage, starfields, and woven textures.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Radiant 8-point storybook starburst with tapered concave rays. */
function starBurstPath(cx: number, cy: number, rOuter: number, rDiag: number, rInner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (-90 + i * 22.5) * (Math.PI / 180);
    const rad = i % 4 === 0 ? rOuter : i % 2 === 0 ? rDiag : rInner;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `M ${pts[0]} L ${pts.slice(1).join(' L ')} Z`;
}

function fourPointStar(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill = '#FFF8CC',
  stroke = '#B97C1B',
  sw = 0.9,
): string {
  const ix = rx * 0.22;
  const iy = ry * 0.22;
  const d =
    `M ${cx.toFixed(1)} ${(cy - ry).toFixed(1)} ` +
    `Q ${(cx + ix * 0.55).toFixed(1)} ${(cy - iy * 0.55).toFixed(1)} ${(cx + rx).toFixed(1)} ${cy.toFixed(1)} ` +
    `Q ${(cx + ix * 0.55).toFixed(1)} ${(cy + iy * 0.55).toFixed(1)} ${cx.toFixed(1)} ${(cy + ry).toFixed(1)} ` +
    `Q ${(cx - ix * 0.55).toFixed(1)} ${(cy + iy * 0.55).toFixed(1)} ${(cx - rx).toFixed(1)} ${cy.toFixed(1)} ` +
    `Q ${(cx - ix * 0.55).toFixed(1)} ${(cy - iy * 0.55).toFixed(1)} ${cx.toFixed(1)} ${(cy - ry).toFixed(1)} Z`;
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

function fivePointStar(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  rotDeg = 0,
): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (-90 + rotDeg + i * 36) * (Math.PI / 180);
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
}

/** Shared warm colored-pencil woodgrain & paper-tooth pattern defs (allowlist-safe). */
function woodAndPaperDefs(p: string): string {
  return `
  <pattern id="${p}-wood-grain-h" width="74" height="24" patternUnits="userSpaceOnUse">
    <path d="M 0 5 Q 19 3 38 6 T 74 5" fill="none" stroke="#854B1A" stroke-width="0.9" opacity="0.24"/>
    <path d="M 4 12 Q 26 14 48 11 T 74 12" fill="none" stroke="#FFF2CC" stroke-width="0.75" opacity="0.2"/>
    <path d="M 0 19 Q 22 17 44 20 T 74 18" fill="none" stroke="#6B3A14" stroke-width="0.85" opacity="0.22"/>
    <path d="M 14 9 L 27 9.4 M 46 16 L 62 15.6" fill="none" stroke="#5A3010" stroke-width="0.7" opacity="0.18" stroke-linecap="round"/>
  </pattern>
  <pattern id="${p}-wood-grain-v" width="24" height="74" patternUnits="userSpaceOnUse">
    <path d="M 5 0 Q 3 19 6 38 T 5 74" fill="none" stroke="#854B1A" stroke-width="0.9" opacity="0.24"/>
    <path d="M 12 4 Q 14 26 11 48 T 12 74" fill="none" stroke="#FFF2CC" stroke-width="0.75" opacity="0.2"/>
    <path d="M 19 0 Q 17 22 20 44 T 18 74" fill="none" stroke="#6B3A14" stroke-width="0.85" opacity="0.22"/>
  </pattern>
  <pattern id="${p}-pencil-tooth" width="43" height="37" patternUnits="userSpaceOnUse">
    <path d="M 4 7 L 11 6 M 22 14 L 31 15 M 9 26 L 18 25 M 29 31 L 38 30" stroke="#FFF6DC" stroke-width="0.8" opacity="0.09" stroke-linecap="round"/>
    <path d="M 14 4 L 20 5 M 3 18 L 10 19 M 24 22 L 32 21 M 15 33 L 23 34" stroke="#241630" stroke-width="0.85" opacity="0.11" stroke-linecap="round"/>
    <circle cx="8" cy="12" r="0.8" fill="#FFF8DC" opacity="0.08"/>
    <circle cx="34" cy="9" r="0.9" fill="#1D122A" opacity="0.09"/>
    <circle cx="20" cy="29" r="0.8" fill="#FFF8DC" opacity="0.07"/>
  </pattern>`;
}

/**
 * Generates hand-varied antique leather book spines for the recessed library shelves.
 * Supports subtle leans, colored-pencil vertical shading, gold celestial/botanical
 * spine tooling, shelf-overhang shadow, and distance-based warm/mint bounce light.
 */
function enchantedBookRow(
  xStart: number,
  xEnd: number,
  baselineY: number,
  maxH: number,
  seed: number,
  theme: 'golden' | 'hollow',
): string {
  const rand = mulberry32(seed);
  const palette: ReadonlyArray<readonly [string, string, string]> =
    theme === 'golden'
      ? [
          ['#BA4336', '#7A221B', '#E87058'], // Crimson leather
          ['#436094', '#263A60', '#6E8CC0'], // Sapphire indigo
          ['#7E4C82', '#4F2B54', '#A874AC'], // Royal plum
          ['#CC7B32', '#8B4A16', '#EEA45A'], // Burnished copper
          ['#4B7A54', '#2C4E34', '#74A37C'], // Forest teal-green
          ['#A03C4C', '#67202D', '#CC6476'], // Claret burgundy
          ['#545896', '#333666', '#7E82BD'], // Twilight blue
          ['#C8943B', '#885D1A', '#ECBC64'], // Antique ochre
        ]
      : [
          ['#A24438', '#67241C', '#CE6D5A'], // Russet berry
          ['#4D6E4F', '#2D4530', '#759874'], // Woodland sage
          ['#6A4E80', '#402B54', '#9576AE'], // Heather plum
          ['#BE8036', '#7E4E16', '#E2AC5E'], // Honey ochre
          ['#3B6670', '#214048', '#628E98'], // Pine teal
          ['#8F503A', '#5A2D1E', '#BA785E'], // Chestnut bark
          ['#4B5B87', '#2C3859', '#7585B2'], // Slate dusk
          ['#718240', '#475423', '#99AB62'], // Moss olive
        ];

  const out: string[] = [];
  let cursor = xStart + 2;
  let bookIdx = 0;

  while (cursor < xEnd - 12.5) {
    const remaining = xEnd - cursor - 2;
    let w = 13.5 + rand() * 7.5;
    if (remaining < 24) {
      w = Math.min(remaining, 20.5);
    }
    if (w < 11.5) break;

    const h = maxH - 3 - rand() * 14;
    const by = baselineY - h;
    const [mid, dark, lit] = palette[Math.floor(rand() * palette.length)]!;
    const cx = cursor + w / 2;

    let tilt = 0;
    if (bookIdx > 0 && remaining > 28 && rand() < 0.18) {
      tilt = (rand() < 0.5 ? -1 : 1) * (1.8 + rand() * 2.1);
    }

    // Distance-based warm golden or emerald-mint bounce light facing the hovering book
    const distCenter = Math.hypot(cx - 500, baselineY - h * 0.5 - 305);
    const bounceStrength = Math.max(0, Math.min(0.68, 1 - distCenter / 390));
    const bounceColor = theme === 'golden' ? '#FFE894' : '#C4FCE0';
    const bounceEdgeX = cx < 500 ? cursor + w - 2.2 : cursor + 2.2;

    const gold = theme === 'golden' ? '#F8DB7A' : '#F0D47E';
    const bandTop = by + 9 + rand() * 5;
    const bandBot = baselineY - 10 - rand() * 5;
    const emblemKind = Math.floor(rand() * 4);

    let emblem = '';
    if (emblemKind === 0) {
      const ey = by + h * 0.48;
      emblem =
        theme === 'golden'
          ? fourPointStar(cx, ey, 3.6, 4.6, '#FFF5BC', '#9A6414', 0.55)
          : `<path d="M ${cx.toFixed(1)} ${(ey + 7).toFixed(1)} Q ${(cx - 2).toFixed(1)} ${ey.toFixed(1)} ${cx.toFixed(1)} ${(ey - 7).toFixed(1)}" fill="none" stroke="${gold}" stroke-width="1.15" stroke-linecap="round"/>
             <ellipse cx="${(cx - 2.4).toFixed(1)}" cy="${(ey - 1.5).toFixed(1)}" rx="2.4" ry="1.2" transform="rotate(-32 ${(cx - 2.4).toFixed(1)} ${(ey - 1.5).toFixed(1)})" fill="${gold}"/>
             <ellipse cx="${(cx + 2.4).toFixed(1)}" cy="${(ey + 2.0).toFixed(1)}" rx="2.4" ry="1.2" transform="rotate(30 ${(cx + 2.4).toFixed(1)} ${(ey + 2.0).toFixed(1)})" fill="${gold}"/>`;
    } else if (emblemKind === 1 && w >= 15.5) {
      const ey = by + h * 0.36;
      emblem = `<rect x="${(cursor + 3.2).toFixed(1)}" y="${ey.toFixed(1)}" width="${(w - 6.4).toFixed(1)}" height="12" rx="1.6" fill="none" stroke="${gold}" stroke-width="1.1" opacity="0.88"/>`;
    } else if (emblemKind === 2) {
      const midY = by + h * 0.5;
      emblem = `<line x1="${(cursor + 1.4).toFixed(1)}" y1="${(midY - 2.5).toFixed(1)}" x2="${(cursor + w - 1.4).toFixed(1)}" y2="${(midY - 2.5).toFixed(1)}" stroke="${gold}" stroke-width="1.3" opacity="0.82"/>
        <line x1="${(cursor + 1.4).toFixed(1)}" y1="${(midY + 2.5).toFixed(1)}" x2="${(cursor + w - 1.4).toFixed(1)}" y2="${(midY + 2.5).toFixed(1)}" stroke="${gold}" stroke-width="1.3" opacity="0.82"/>`;
    } else {
      emblem = `<circle cx="${cx.toFixed(1)}" cy="${(by + h * 0.48).toFixed(1)}" r="2.2" fill="${gold}" opacity="0.88"/>`;
    }

    const x0 = cursor.toFixed(1);
    const y0 = by.toFixed(1);
    const wf = w.toFixed(1);
    const transformAttr = tilt !== 0 ? ` transform="rotate(${tilt.toFixed(1)} ${cx.toFixed(1)} ${baselineY.toFixed(1)})"` : '';

    out.push(
      `<g${transformAttr}>` +
        `<path d="M ${(cursor + 1.2).toFixed(1)} ${(by + 2.8).toFixed(1)} Q ${cx.toFixed(1)} ${(by - 0.8).toFixed(1)} ${(cursor + w - 1.2).toFixed(1)} ${(by + 2.8).toFixed(1)} L ${(cursor + w - 0.6).toFixed(1)} ${(baselineY - 1).toFixed(1)} Q ${cx.toFixed(1)} ${(baselineY + 0.6).toFixed(1)} ${(cursor + 0.6).toFixed(1)} ${(baselineY - 1).toFixed(1)} Z" fill="${mid}" stroke="#2F1C14" stroke-width="1.35" stroke-linejoin="round"/>` +
        `<rect x="${(cursor + w - 4.2).toFixed(1)}" y="${(by + 2).toFixed(1)}" width="3.5" height="${(h - 3.2).toFixed(1)}" rx="1" fill="${dark}" opacity="0.56"/>` +
        `<rect x="${(cursor + 1.5).toFixed(1)}" y="${(by + 2.4).toFixed(1)}" width="2.8" height="${(h - 4).toFixed(1)}" rx="1" fill="${lit}" opacity="0.36"/>` +
        `<line x1="${(cursor + w * 0.44).toFixed(1)}" y1="${(by + 5).toFixed(1)}" x2="${(cursor + w * 0.44).toFixed(1)}" y2="${(baselineY - 5).toFixed(1)}" stroke="${dark}" stroke-width="0.7" opacity="0.28"/>` +
        `<line x1="${(cursor + 1.4).toFixed(1)}" y1="${bandTop.toFixed(1)}" x2="${(cursor + w - 1.4).toFixed(1)}" y2="${bandTop.toFixed(1)}" stroke="${gold}" stroke-width="1.5" opacity="0.86"/>` +
        `<line x1="${(cursor + 1.4).toFixed(1)}" y1="${bandBot.toFixed(1)}" x2="${(cursor + w - 1.4).toFixed(1)}" y2="${bandBot.toFixed(1)}" stroke="${gold}" stroke-width="1.45" opacity="0.84"/>` +
        emblem +
        (bounceStrength > 0.08
          ? `<line x1="${bounceEdgeX.toFixed(1)}" y1="${(by + 4).toFixed(1)}" x2="${bounceEdgeX.toFixed(1)}" y2="${(baselineY - 3).toFixed(1)}" stroke="${bounceColor}" stroke-width="1.6" opacity="${(bounceStrength * 0.72).toFixed(2)}" stroke-linecap="round"/>`
          : '') +
        `<rect x="${x0}" y="${y0}" width="${wf}" height="${Math.min(10, h * 0.16).toFixed(1)}" fill="#190E16" opacity="0.22"/>` +
        `</g>`,
    );

    cursor += w + (tilt !== 0 ? 2.4 : 1.0);
    bookIdx += 1;
  }

  return out.join('\n    ');
}

/**
 * Generates an organic pointed 3-lobed botanical ivy leaf with midrib and side veins.
 */
function ivyLeaf(
  x: number,
  y: number,
  scale: number,
  rotDeg: number,
  fill: string,
  vein: string,
  highlight: string,
): string {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rotDeg.toFixed(1)}) scale(${scale.toFixed(2)})">
    <path d="M 0 16 C -11 14 -21 6 -19 -3 C -17 -9 -10 -7 -8 -12 C -6 -20 -2 -26 0 -29 C 2 -26 6 -20 8 -12 C 10 -7 17 -9 19 -3 C 21 6 11 14 0 16 Z"
          fill="${fill}" stroke="#2A4018" stroke-width="1.55" stroke-linejoin="round"/>
    <path d="M 0 13 C -7 9 -13 3 -12 -2 C -10 -5 -6 -4 -4 -9 C -2 -14 -1 -21 0 -23 C 1 -16 5 -11 8 -6 C 11 -2 7 8 0 13 Z"
          fill="${highlight}" opacity="0.34"/>
    <path d="M 0 14 L 0 -22 M 0 4 L -11 -1 M 0 4 L 11 -1 M 0 -5 L -7 -10 M 0 -5 L 7 -10"
          fill="none" stroke="${vein}" stroke-width="1.15" stroke-linecap="round" opacity="0.7"/>
  </g>`;
}

/** 5-petal cream woodland blossom with warm golden stamen center. */
function creamBlossom(x: number, y: number, scale = 1): string {
  const petals: string[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (-90 + i * 72) * (Math.PI / 180);
    const px = Math.cos(a) * 9.5;
    const py = Math.sin(a) * 9.5;
    petals.push(
      `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="6.6" ry="5.4" transform="rotate(${(i * 72).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="#FFFDF2" stroke="#5A4225" stroke-width="1.3"/>`,
    );
  }
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${scale.toFixed(2)})">
    <circle cx="0" cy="1.5" r="14" fill="#233716" opacity="0.22"/>
    ${petals.join('')}
    <circle cx="0" cy="0" r="4.8" fill="#F6C84C" stroke="#7A4C18" stroke-width="1.15"/>
    <circle cx="-1.2" cy="-1.2" r="1.5" fill="#FFF9D4"/>
  </g>`;
}

// ============================================================================
// 1. ROOM SHELL: Tall Semicircular Carved Honey-Oak Library Archway (z=20)
// ============================================================================
const enchantedLibraryShell: SvgAssetDef = {
  id: 'enchanted-library-shell',
  name: 'Enchanted Library circular oak arch shell',
  ariaLabel:
    'Grand semicircular carved honey-oak library archway enclosing recessed floor-to-ceiling bookshelves',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodAndPaperDefs('{{id}}')}
    <linearGradient id="{{id}}-arch-face" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#D29246"/>
      <stop offset="28%" stop-color="#EAB86D"/>
      <stop offset="56%" stop-color="#F7D796"/>
      <stop offset="82%" stop-color="#C8863B"/>
      <stop offset="100%" stop-color="#9A5D22"/>
    </linearGradient>
    <linearGradient id="{{id}}-arch-soffit" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5E3516"/>
      <stop offset="45%" stop-color="#8A5222"/>
      <stop offset="100%" stop-color="#6B3D18"/>
    </linearGradient>
    <linearGradient id="{{id}}-pier-v" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9C6024"/>
      <stop offset="28%" stop-color="#E6B265"/>
      <stop offset="58%" stop-color="#F5D38E"/>
      <stop offset="86%" stop-color="#BE7C34"/>
      <stop offset="100%" stop-color="#764419"/>
    </linearGradient>
    <filter id="{{id}}-arch-drop" x="-6%" y="-6%" width="112%" height="112%">
      <feGaussianBlur stdDeviation="5.5"/>
    </filter>
  </defs>

  <!-- Soft recessed drop shadow cast inward from the grand circular oak arch onto the shelves -->
  <g id="{{id}}-shadow">
    <path d="M 102 622 L 102 356 A 398 288 0 0 1 898 356 L 898 622"
          fill="none" stroke="#1E100A" stroke-width="18" opacity="0.34" filter="url(#{{id}}-arch-drop)"/>
    <ellipse cx="80" cy="628" rx="34" ry="7" fill="#2A160B" opacity="0.32"/>
    <ellipse cx="920" cy="628" rx="34" ry="7" fill="#2A160B" opacity="0.32"/>
  </g>

  <!-- Primary tall semicircular carved honey-oak arch structure (inner crown y≈68..70, base y≈614..626) -->
  <g id="{{id}}-structure">
    <path d="M 96 622 L 96 356 A 404 292 0 0 1 904 356 L 904 622 L 886 622 L 886 358 A 386 286 0 0 0 114 358 L 114 622 Z"
          fill="url(#{{id}}-arch-soffit)" stroke="#3B2112" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 52 622 L 52 356 A 448 326 0 0 1 948 356 L 948 622 L 896 622 L 896 356 A 396 286 0 0 0 104 356 L 104 622 Z"
          fill="url(#{{id}}-arch-face)" stroke="#482917" stroke-width="2.8" stroke-linejoin="round"/>
    <rect x="52" y="366" width="52" height="250" fill="url(#{{id}}-pier-v)" stroke="#482917" stroke-width="2.4"/>
    <rect x="896" y="366" width="52" height="250" fill="url(#{{id}}-pier-v)" stroke="#482917" stroke-width="2.4"/>
  </g>

  <!-- Colored-pencil woodgrain and carved arch moulding flutes -->
  <g id="{{id}}-surface-strokes">
    <path d="M 54 620 L 54 356 A 446 324 0 0 1 946 356 L 946 620 L 898 620 L 898 356 A 398 288 0 0 0 102 356 L 102 620 Z"
          fill="url(#{{id}}-wood-grain-h)" opacity="0.88"/>
    <rect x="54" y="368" width="48" height="246" fill="url(#{{id}}-wood-grain-v)" opacity="0.85"/>
    <rect x="898" y="368" width="48" height="246" fill="url(#{{id}}-wood-grain-v)" opacity="0.85"/>
    <path d="M 65 356 A 435 314 0 0 1 935 356" fill="none" stroke="#6E3D16" stroke-width="2.2" opacity="0.65"/>
    <path d="M 78 356 A 422 304 0 0 1 922 356" fill="none" stroke="#FFF2CC" stroke-width="2.1" opacity="0.58"/>
    <path d="M 91 356 A 409 294 0 0 1 909 356" fill="none" stroke="#5D3313" stroke-width="2.3" opacity="0.72"/>
    <path d="M 66 382 L 66 590 M 78 382 L 78 590 M 90 382 L 90 590" fill="none" stroke="#6E3D16" stroke-width="1.6" opacity="0.55"/>
    <path d="M 910 382 L 910 590 M 922 382 L 922 590 M 934 382 L 934 590" fill="none" stroke="#6E3D16" stroke-width="1.6" opacity="0.55"/>
  </g>

  <!-- Moulded impost capitals & stepped column base plinths -->
  <g id="{{id}}-trim">
    <rect x="48" y="352" width="64" height="14" rx="3.5" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.2"/>
    <rect x="52" y="366" width="56" height="9" rx="2.5" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="1.9"/>
    <rect x="888" y="352" width="64" height="14" rx="3.5" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.2"/>
    <rect x="892" y="366" width="56" height="9" rx="2.5" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="1.9"/>
    <rect x="50" y="590" width="60" height="13" rx="3" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.1"/>
    <rect x="46" y="603" width="68" height="24" rx="3.5" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.4"/>
    <rect x="890" y="590" width="60" height="13" rx="3" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.1"/>
    <rect x="886" y="603" width="68" height="24" rx="3.5" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.4"/>
  </g>

  <!-- Warm upper-right golden catchlights along arch & capitals -->
  <g id="{{id}}-highlights" fill="none" stroke="#FFF4CE" stroke-linecap="round">
    <path d="M 540 50 A 438 316 0 0 1 912 248" stroke-width="2.6" opacity="0.58"/>
    <path d="M 164 188 A 428 308 0 0 1 482 52" stroke-width="2.0" opacity="0.44"/>
    <line x1="54" y1="356" x2="106" y2="356" stroke-width="1.8" opacity="0.65"/>
    <line x1="894" y1="356" x2="946" y2="356" stroke-width="1.8" opacity="0.65"/>
    <line x1="52" y1="607" x2="108" y2="607" stroke-width="1.6" opacity="0.55"/>
    <line x1="892" y1="607" x2="948" y2="607" stroke-width="1.6" opacity="0.55"/>
  </g>
  <g id="{{id}}-ornament">
    <path d="M 488 58 Q 500 52 512 58 Q 500 66 488 58 Z" fill="#E8B86A" stroke="#5B3315" stroke-width="1.3" opacity="0.62"/>
  </g>`,
};

// ============================================================================
// 2. FOREGROUND OAK FRAME OVERLAY WITH STAR MEDALLIONS & rx=44 SPANDRELS (z=100)
// ============================================================================
const enchantedLibraryOverlay: SvgAssetDef = {
  id: 'enchanted-library-frame',
  name: 'Enchanted Library star oak frame',
  ariaLabel: 'Carved honey-oak frame with corner brass star medallions',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodAndPaperDefs('{{id}}')}
    <linearGradient id="{{id}}-corner-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A6703D"/>
      <stop offset="55%" stop-color="#B98249"/>
      <stop offset="100%" stop-color="#8B5628"/>
    </linearGradient>
    <radialGradient id="{{id}}-star-coin" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFF7C8"/>
      <stop offset="48%" stop-color="#F7CE5E"/>
      <stop offset="84%" stop-color="#D4942A"/>
      <stop offset="100%" stop-color="#9A6016"/>
    </radialGradient>
    <filter id="{{id}}-frame-ao" x="-4%" y="-4%" width="108%" height="108%">
      <feGaussianBlur stdDeviation="4.5"/>
    </filter>
  </defs>

  <!-- Seamless opaque corner spandrel backing covering RoomScene's rx=44 interior clipPath -->
  <g id="{{id}}-shadow">
    <path d="M 44 712 L 44 762 L 96 762 L 96 748 C 68 746 58 738 56 712 Z" fill="url(#{{id}}-corner-floor)"/>
    <path d="M 956 712 L 956 762 L 904 762 L 904 748 C 932 746 942 738 944 712 Z" fill="url(#{{id}}-corner-floor)"/>
    <line x1="48" y1="734" x2="88" y2="734" stroke="#5A3316" stroke-width="1.3" opacity="0.48"/>
    <line x1="912" y1="734" x2="952" y2="734" stroke="#5A3316" stroke-width="1.3" opacity="0.48"/>
    <path d="M 55 54 L 55 748 M 945 54 L 945 748 M 55 54 L 945 54"
          fill="none" stroke="#221208" stroke-width="10" opacity="0.24" filter="url(#{{id}}-frame-ao)"/>
    <line x1="54" y1="746" x2="946" y2="746" stroke="#26140A" stroke-width="6" opacity="0.28" filter="url(#{{id}}-frame-ao)"/>
  </g>

  <!-- Carved honey-oak pilasters, top crown beam, and bottom sill -->
  <g id="{{id}}-structure">
    <rect x="20" y="54" width="36" height="698" fill="url(#{{id}}-oak-v)" stroke="#482917" stroke-width="2.6"/>
    <rect x="944" y="54" width="36" height="698" fill="url(#{{id}}-oak-v)" stroke="#482917" stroke-width="2.6"/>
    <rect x="46" y="18" width="908" height="36" rx="5" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.6"/>
    <path d="M 44 52 L 94 52 C 74 60 62 72 56 96 L 44 96 Z" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.0" stroke-linejoin="round"/>
    <path d="M 956 52 L 906 52 C 926 60 938 72 944 96 L 956 96 Z" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.0" stroke-linejoin="round"/>
    <rect x="14" y="748" width="972" height="34" rx="6" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.8"/>
  </g>

  <!-- Colored-pencil woodgrain & vertical flutes -->
  <g id="{{id}}-surface-strokes">
    <rect x="22" y="56" width="32" height="692" fill="url(#{{id}}-wood-grain-v)" opacity="0.9"/>
    <rect x="946" y="56" width="32" height="692" fill="url(#{{id}}-wood-grain-v)" opacity="0.9"/>
    <rect x="48" y="20" width="904" height="32" fill="url(#{{id}}-wood-grain-h)" opacity="0.9"/>
    <rect x="16" y="750" width="968" height="30" fill="url(#{{id}}-wood-grain-h)" opacity="0.92"/>
    <line x1="31" y1="86" x2="31" y2="714" stroke="#FFF1C8" stroke-width="1.7" opacity="0.58"/>
    <line x1="45" y1="86" x2="45" y2="714" stroke="#6E3D16" stroke-width="1.6" opacity="0.55"/>
    <line x1="955" y1="86" x2="955" y2="714" stroke="#FFF1C8" stroke-width="1.7" opacity="0.58"/>
    <line x1="969" y1="86" x2="969" y2="714" stroke="#6E3D16" stroke-width="1.6" opacity="0.55"/>
    <line x1="86" y1="30" x2="914" y2="30" stroke="#FFF2CC" stroke-width="1.9" opacity="0.65" stroke-linecap="round"/>
    <line x1="86" y1="44" x2="914" y2="44" stroke="#6E3D16" stroke-width="1.6" opacity="0.52" stroke-linecap="round"/>
    <line x1="30" y1="759" x2="970" y2="759" stroke="#FFF2CC" stroke-width="2.0" opacity="0.68" stroke-linecap="round"/>
    <line x1="30" y1="772" x2="970" y2="772" stroke="#6E3D16" stroke-width="1.7" opacity="0.56" stroke-linecap="round"/>
  </g>

  <!-- Moulded pilaster plinth collars -->
  <g id="{{id}}-trim">
    <rect x="14" y="712" width="48" height="14" rx="4" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.2"/>
    <rect x="16" y="726" width="44" height="24" rx="3" fill="url(#{{id}}-oak-v)" stroke="#482917" stroke-width="2.2"/>
    <rect x="938" y="712" width="48" height="14" rx="4" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.2"/>
    <rect x="940" y="726" width="44" height="24" rx="3" fill="url(#{{id}}-oak-v)" stroke="#482917" stroke-width="2.2"/>
  </g>

  <!-- Broken sunlit edge catchlights -->
  <g id="{{id}}-highlights" fill="none" stroke="#FFF6D6" stroke-linecap="round">
    <line x1="112" y1="22" x2="412" y2="22" stroke-width="1.7" opacity="0.55"/>
    <line x1="560" y1="22" x2="884" y2="22" stroke-width="1.8" opacity="0.62"/>
    <line x1="974" y1="120" x2="974" y2="390" stroke-width="1.5" opacity="0.44"/>
    <line x1="20" y1="715" x2="56" y2="715" stroke-width="1.5" opacity="0.58"/>
    <line x1="944" y1="715" x2="980" y2="715" stroke-width="1.5" opacity="0.58"/>
  </g>

  <!-- Corner carved oak-and-brass 5-point star medallions -->
  <g id="{{id}}-ornament">
    ${[46, 954]
      .map(
        (mx) => `
    <g id="{{id}}-medallion-${mx}">
      <circle cx="${mx}" cy="46" r="35" fill="url(#{{id}}-oak-h)" stroke="#482917" stroke-width="2.8"/>
      <circle cx="${mx}" cy="46" r="28" fill="none" stroke="#FFF2CC" stroke-width="1.5" opacity="0.68"/>
      <circle cx="${mx}" cy="46" r="25" fill="#9A5C22" stroke="#482917" stroke-width="2.0"/>
      <circle cx="${mx}" cy="46" r="22.5" fill="#B5722E" opacity="0.72"/>
      <polygon points="${fivePointStar(mx, 46, 20.5, 8.6, 0)}" fill="url(#{{id}}-star-coin)" stroke="#4A2914" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="${mx - 3}" cy="42" r="2.6" fill="#FFFBE0" opacity="0.82"/>
    </g>`,
      )
      .join('')}
  </g>`,
};

// ============================================================================
// 3. LOOK A WALL & GOLDEN-LIT BOOKSHELVES: The Golden Pages (z=10)
// ============================================================================
const enchantedWallGolden: SvgAssetDef = {
  id: 'enchanted-library-wall-golden',
  name: 'Golden Pages starry shelves',
  ariaLabel:
    'Twilight plum arch spandrels and towering golden-lit honey-oak library shelves opening onto a starry nebula',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodAndPaperDefs('{{id}}')}
    <linearGradient id="{{id}}-spandrel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5B457C"/>
      <stop offset="55%" stop-color="#443364"/>
      <stop offset="100%" stop-color="#2D2148"/>
    </linearGradient>
    <radialGradient id="{{id}}-nebula" cx="50%" cy="36%" r="54%">
      <stop offset="0%" stop-color="#76549B"/>
      <stop offset="32%" stop-color="#483570"/>
      <stop offset="68%" stop-color="#2A204C"/>
      <stop offset="100%" stop-color="#191330"/>
    </radialGradient>
    <radialGradient id="{{id}}-book-bounce" cx="50%" cy="42%" r="38%">
      <stop offset="0%" stop-color="#FFE892" stop-opacity="0.58"/>
      <stop offset="44%" stop-color="#F5AF46" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#3A2658" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-mist-fade" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#604480" stop-opacity="0.86"/>
      <stop offset="55%" stop-color="#3B2B5C" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#281E44" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-shelf-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E6B264"/>
      <stop offset="35%" stop-color="#C4833A"/>
      <stop offset="82%" stop-color="#8F5520"/>
      <stop offset="100%" stop-color="#5B3314"/>
    </linearGradient>
    <linearGradient id="{{id}}-upright-wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#764319"/>
      <stop offset="32%" stop-color="#DA9E50"/>
      <stop offset="68%" stop-color="#B97832"/>
      <stop offset="100%" stop-color="#633614"/>
    </linearGradient>
    <clipPath id="{{id}}-arch-inside">
      <path d="M 102 616 L 102 356 A 398 288 0 0 1 898 356 L 898 616 Z"/>
    </clipPath>
  </defs>

  <!-- Twilight plum upper spandrel walls (stopped cleanly at lowered baseboard line y=616) -->
  <g id="{{id}}-structure">
    <rect x="44" y="46" width="912" height="570" fill="url(#{{id}}-spandrel)"/>
    <ellipse cx="148" cy="116" rx="92" ry="54" fill="#735A9C" opacity="0.28"/>
    <ellipse cx="852" cy="116" rx="92" ry="54" fill="#735A9C" opacity="0.28"/>
    <rect x="44" y="46" width="912" height="570" fill="url(#{{id}}-pencil-tooth)"/>
  </g>

  <!-- Recessed starry library bookcase cavern -->
  <g id="{{id}}-cavern" clip-path="url(#{{id}}-arch-inside)">
    <rect x="102" y="64" width="796" height="552" fill="url(#{{id}}-nebula)"/>
    <rect x="102" y="64" width="796" height="552" fill="url(#{{id}}-book-bounce)"/>
    <rect x="102" y="64" width="796" height="552" fill="url(#{{id}}-pencil-tooth)"/>

    <rect x="102" y="64" width="194" height="520" fill="#170E24" opacity="0.28"/>
    <rect x="704" y="64" width="194" height="520" fill="#170E24" opacity="0.28"/>

    <!-- Two vertical oak bookcase uprights -->
    <rect x="294" y="64" width="20" height="522" fill="url(#{{id}}-upright-wood)" stroke="#3D2212" stroke-width="2.1"/>
    <rect x="686" y="64" width="20" height="522" fill="url(#{{id}}-upright-wood)" stroke="#3D2212" stroke-width="2.1"/>
    <rect x="294" y="64" width="20" height="522" fill="url(#{{id}}-wood-grain-v)" opacity="0.8"/>
    <rect x="686" y="64" width="20" height="522" fill="url(#{{id}}-wood-grain-v)" opacity="0.8"/>

    <!-- Five richly stocked tiers of antique leather-bound books -->
    ${[
      { sy: 176, maxH: 78, leftCenterEnd: 422, rightCenterStart: 578, seed: 101 },
      { sy: 274, maxH: 78, leftCenterEnd: 404, rightCenterStart: 596, seed: 207 },
      { sy: 374, maxH: 78, leftCenterEnd: 374, rightCenterStart: 626, seed: 313 },
      { sy: 472, maxH: 78, leftCenterEnd: 448, rightCenterStart: 552, seed: 419 },
      { sy: 568, maxH: 78, leftCenterEnd: 440, rightCenterStart: 560, seed: 523 },
    ]
      .map(
        (row, idx) => `
    <g id="{{id}}-tier-${idx + 1}">
      ${enchantedBookRow(106, 293, row.sy, row.maxH, row.seed, 'golden')}
      ${enchantedBookRow(315, row.leftCenterEnd, row.sy, row.maxH, row.seed + 31, 'golden')}
      ${enchantedBookRow(row.rightCenterStart, 685, row.sy, row.maxH, row.seed + 67, 'golden')}
      ${enchantedBookRow(707, 894, row.sy, row.maxH, row.seed + 97, 'golden')}
      <!-- Continuous recessed oak shelf plank; tiers 1-2 softly veiled in center by starry nebula mist -->
      <rect x="102" y="${row.sy}" width="796" height="14" fill="url(#{{id}}-shelf-wood)" stroke="#3D2212" stroke-width="1.85"/>
      <rect x="102" y="${row.sy}" width="796" height="14" fill="url(#{{id}}-wood-grain-h)" opacity="0.72"/>
      <line x1="106" y1="${row.sy + 3}" x2="894" y2="${row.sy + 3}" stroke="#FFF0C2" stroke-width="1.3" opacity="0.5"/>
      <rect x="102" y="${row.sy + 14}" width="796" height="10" fill="#180D1B" opacity="0.32"/>
    </g>`,
      )
      .join('')}

    <!-- Soft starry nebula mist veiling center shelf spans behind the floating constellation & book -->
    <ellipse cx="500" cy="204" rx="112" ry="122" fill="url(#{{id}}-mist-fade)"/>
    <ellipse cx="500" cy="252" rx="116" ry="88" fill="url(#{{id}}-book-bounce)" opacity="0.88"/>

    <!-- Moulded oak library skirting dado along bottom of bookcase (y=582..616) -->
    <rect x="102" y="582" width="796" height="34" fill="url(#{{id}}-shelf-wood)" stroke="#3D2212" stroke-width="2"/>
    <line x1="104" y1="588" x2="896" y2="588" stroke="#FFEBB8" stroke-width="1.4" opacity="0.48"/>
    <rect x="102" y="608" width="796" height="8" fill="#21120A" opacity="0.32"/>
  </g>

  <!-- Spandrel corner 8-point golden stars & sparkles -->
  <g id="{{id}}-ornament">
    <path d="${starBurstPath(136, 118, 22, 10, 4.2)}" fill="#FFE88A" stroke="#8C5916" stroke-width="1.2"/>
    <path d="${starBurstPath(864, 118, 22, 10, 4.2)}" fill="#FFE88A" stroke="#8C5916" stroke-width="1.2"/>
    ${fourPointStar(94, 166, 9, 11, '#FFF4BA', '#8C5916', 0.9)}
    ${fourPointStar(906, 166, 9, 11, '#FFF4BA', '#8C5916', 0.9)}
    <circle cx="176" cy="84" r="2.6" fill="#FFEFA8" opacity="0.88"/>
    <circle cx="824" cy="84" r="2.6" fill="#FFEFA8" opacity="0.88"/>
    <circle cx="114" cy="92" r="2" fill="#FFF8D2" opacity="0.8"/>
    <circle cx="886" cy="92" r="2" fill="#FFF8D2" opacity="0.8"/>
  </g>
  <g id="{{id}}-shadow"/>
  <g id="{{id}}-surface-strokes"/>
  <g id="{{id}}-highlights"/>
  <g id="{{id}}-trim"/>`,
};

// ============================================================================
// 4. LOOK B WALL & EMERALD OAK BOOKSHELVES: Firefly Hollow (z=10)
// ============================================================================
const enchantedWallHollow: SvgAssetDef = {
  id: 'enchanted-library-wall-hollow',
  name: 'Firefly Hollow emerald shelves',
  ariaLabel:
    'Woodland emerald-green painted library shelves glowing with soft forest light behind the arch',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${woodAndPaperDefs('{{id}}')}
    <linearGradient id="{{id}}-moss" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3E6139"/>
      <stop offset="55%" stop-color="#2E4C2D"/>
      <stop offset="100%" stop-color="#1E3420"/>
    </linearGradient>
    <radialGradient id="{{id}}-glade" cx="50%" cy="38%" r="54%">
      <stop offset="0%" stop-color="#5FAD7E"/>
      <stop offset="34%" stop-color="#34684B"/>
      <stop offset="70%" stop-color="#204233"/>
      <stop offset="100%" stop-color="#142921"/>
    </radialGradient>
    <radialGradient id="{{id}}-mint-bounce" cx="50%" cy="44%" r="38%">
      <stop offset="0%" stop-color="#D0FFE4" stop-opacity="0.52"/>
      <stop offset="50%" stop-color="#6DD69B" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#1F3E2F" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-glade-mist" cx="50%" cy="46%" r="50%">
      <stop offset="0%" stop-color="#4A8862" stop-opacity="0.86"/>
      <stop offset="56%" stop-color="#2B563E" stop-opacity="0.54"/>
      <stop offset="100%" stop-color="#1B3629" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-green-shelf" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#87AB64"/>
      <stop offset="38%" stop-color="#5E8347"/>
      <stop offset="82%" stop-color="#3E5E32"/>
      <stop offset="100%" stop-color="#273E21"/>
    </linearGradient>
    <linearGradient id="{{id}}-green-upright" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#324E29"/>
      <stop offset="32%" stop-color="#7EA15E"/>
      <stop offset="68%" stop-color="#597B44"/>
      <stop offset="100%" stop-color="#2A4223"/>
    </linearGradient>
    <clipPath id="{{id}}-arch-inside">
      <path d="M 102 616 L 102 356 A 398 288 0 0 1 898 356 L 898 616 Z"/>
    </clipPath>
  </defs>

  <!-- Deep mossy forest spandrel walls (stopped cleanly at lowered baseboard y=616) -->
  <g id="{{id}}-structure">
    <rect x="44" y="46" width="912" height="570" fill="url(#{{id}}-moss)"/>
    <ellipse cx="144" cy="126" rx="88" ry="52" fill="#4D7744" opacity="0.28"/>
    <ellipse cx="856" cy="126" rx="88" ry="52" fill="#5D894D" opacity="0.34"/>
    <rect x="44" y="46" width="912" height="570" fill="url(#{{id}}-pencil-tooth)"/>
  </g>

  <!-- Recessed woodland emerald bookcase cavern -->
  <g id="{{id}}-cavern" clip-path="url(#{{id}}-arch-inside)">
    <rect x="102" y="64" width="796" height="552" fill="url(#{{id}}-glade)"/>
    <rect x="102" y="64" width="796" height="552" fill="url(#{{id}}-mint-bounce)"/>
    <rect x="102" y="64" width="796" height="552" fill="url(#{{id}}-pencil-tooth)"/>

    <rect x="102" y="64" width="194" height="520" fill="#102119" opacity="0.26"/>
    <rect x="704" y="64" width="194" height="520" fill="#102119" opacity="0.26"/>

    <rect x="294" y="64" width="20" height="522" fill="url(#{{id}}-green-upright)" stroke="#23371D" stroke-width="2.1"/>
    <rect x="686" y="64" width="20" height="522" fill="url(#{{id}}-green-upright)" stroke="#23371D" stroke-width="2.1"/>
    <rect x="294" y="64" width="20" height="522" fill="url(#{{id}}-wood-grain-v)" opacity="0.68"/>
    <rect x="686" y="64" width="20" height="522" fill="url(#{{id}}-wood-grain-v)" opacity="0.68"/>

    <!-- Five woodland tiers of antique botanical-gilt books -->
    ${[
      { sy: 176, maxH: 78, leftCenterEnd: 432, rightCenterStart: 568, seed: 611 },
      { sy: 274, maxH: 78, leftCenterEnd: 416, rightCenterStart: 584, seed: 719 },
      { sy: 374, maxH: 78, leftCenterEnd: 386, rightCenterStart: 614, seed: 823 },
      { sy: 472, maxH: 78, leftCenterEnd: 446, rightCenterStart: 554, seed: 929 },
      { sy: 568, maxH: 78, leftCenterEnd: 434, rightCenterStart: 566, seed: 1031 },
    ]
      .map(
        (row, idx) => `
    <g id="{{id}}-tier-${idx + 1}">
      ${enchantedBookRow(106, 293, row.sy, row.maxH, row.seed, 'hollow')}
      ${enchantedBookRow(315, row.leftCenterEnd, row.sy, row.maxH, row.seed + 37, 'hollow')}
      ${enchantedBookRow(row.rightCenterStart, 685, row.sy, row.maxH, row.seed + 71, 'hollow')}
      ${enchantedBookRow(707, 894, row.sy, row.maxH, row.seed + 103, 'hollow')}
      <rect x="102" y="${row.sy}" width="796" height="14" fill="url(#{{id}}-green-shelf)" stroke="#23371D" stroke-width="1.85"/>
      <rect x="102" y="${row.sy}" width="796" height="14" fill="url(#{{id}}-wood-grain-h)" opacity="0.65"/>
      <line x1="106" y1="${row.sy + 3}" x2="894" y2="${row.sy + 3}" stroke="#D6EEB4" stroke-width="1.2" opacity="0.45"/>
      <rect x="102" y="${row.sy + 14}" width="796" height="10" fill="#112217" opacity="0.34"/>
    </g>`,
      )
      .join('')}

    <!-- Soft luminous forest mist veiling upper center shelf spans -->
    <ellipse cx="500" cy="204" rx="108" ry="122" fill="url(#{{id}}-glade-mist)"/>
    <ellipse cx="500" cy="252" rx="112" ry="88" fill="url(#{{id}}-mint-bounce)" opacity="0.86"/>

    <!-- Forest-green library dado baseboard (y=582..616) -->
    <rect x="102" y="582" width="796" height="34" fill="url(#{{id}}-green-shelf)" stroke="#23371D" stroke-width="2"/>
    <line x1="104" y1="588" x2="896" y2="588" stroke="#C5E6A6" stroke-width="1.3" opacity="0.42"/>
    <rect x="102" y="608" width="796" height="8" fill="#132218" opacity="0.34"/>
  </g>
  <g id="{{id}}-shadow"/>
  <g id="{{id}}-surface-strokes"/>
  <g id="{{id}}-highlights"/>
  <g id="{{id}}-trim"/>
  <g id="{{id}}-ornament"/>`,
};

// ============================================================================
// 5. ARCH GARLANDS A: Golden Star Constellation Cascade (z=32)
// ============================================================================
const enchantedArchStars: SvgAssetDef = {
  id: 'enchanted-library-arch-stars',
  name: 'Golden star arch motes',
  ariaLabel: 'Delicate golden sparkles and constellation glints crowning the library arch',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-star-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFBE0" stop-opacity="0.86"/>
      <stop offset="44%" stop-color="#FFD86B" stop-opacity="0.36"/>
      <stop offset="100%" stop-color="#F7B838" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-mote" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="52%" stop-color="#FFE88A" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#F5BA3A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-highlights">
    <ellipse cx="500" cy="196" rx="134" ry="102" fill="url(#{{id}}-star-glow)" opacity="0.58"/>
    <circle cx="500" cy="172" r="50" fill="url(#{{id}}-star-glow)"/>
    <circle cx="456" cy="132" r="20" fill="url(#{{id}}-mote)"/>
    <circle cx="548" cy="154" r="24" fill="url(#{{id}}-mote)"/>
    <circle cx="444" cy="212" r="22" fill="url(#{{id}}-mote)"/>
    <circle cx="556" cy="208" r="20" fill="url(#{{id}}-mote)"/>
  </g>
  <g id="{{id}}-ornament">
    <path d="${starBurstPath(500, 172, 38, 16, 5.2)}" fill="#FFF9D2" stroke="#C88722" stroke-width="1.35" stroke-linejoin="round"/>
    <path d="${starBurstPath(500, 172, 22, 9, 3.2)}" fill="#FFFFFF" opacity="0.9"/>
    ${[
      [512, 96, 9, 13],
      [476, 108, 7, 10],
      [554, 112, 10, 14],
      [456, 132, 11, 16],
      [506, 128, 8, 11],
      [548, 154, 13, 18],
      [426, 154, 8, 11],
      [472, 158, 6, 8],
      [584, 174, 9, 12],
      [444, 212, 11, 15],
      [556, 208, 11, 15],
      [414, 194, 7, 10],
      [474, 222, 8, 11],
      [528, 220, 9, 13],
      [602, 230, 7, 10],
      [392, 234, 7, 10],
      [348, 290, 7, 9],
      [652, 290, 7, 9],
      [368, 206, 6, 8],
      [632, 204, 6, 8],
    ]
      .map(([sx, sy, rx, ry]) => fourPointStar(sx, sy, rx, ry, '#FFF9CC', '#BF801C', 0.9))
      .join('\n    ')}
    ${[
      [436, 114, 2.8], [492, 102, 2.2], [534, 124, 2.5], [574, 142, 2.4],
      [416, 172, 2.3], [462, 186, 2.6], [532, 190, 2.4], [588, 204, 2.2],
      [428, 234, 2.6], [494, 238, 2.9], [568, 236, 2.5], [382, 262, 2.3],
      [618, 262, 2.4], [454, 246, 2.2], [542, 248, 2.2], [358, 338, 2.2],
      [642, 338, 2.2], [442, 98, 2.0], [562, 98, 2.0],
    ]
      .map(
        ([mx, my, mr]) =>
          `<circle cx="${mx}" cy="${my}" r="${(mr * 2.5).toFixed(1)}" fill="url(#{{id}}-mote)" opacity="0.68"/><circle cx="${mx}" cy="${my}" r="${mr}" fill="#FFFBE0"/>`,
      )
      .join('\n    ')}
  </g>
  <g id="{{id}}-shadow"/>
  <g id="{{id}}-structure"/>
  <g id="{{id}}-surface-strokes"/>
  <g id="{{id}}-trim"/>`,
};

// ============================================================================
// 6. ARCH GARLANDS B: Lush Overlapping Emerald Ivy, Sunbeams & Magic (z=32)
// ============================================================================
const enchantedArchIvy: SvgAssetDef = {
  id: 'enchanted-library-arch-ivy',
  name: 'Blooming emerald ivy arch',
  ariaLabel:
    'Trailing woodland green ivy vines with cream five-petal blossoms draping the entire library archway',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sunbeam" x1="1" y1="0" x2="0.15" y2="0.85">
      <stop offset="0%" stop-color="#FFF7BE" stop-opacity="0.52"/>
      <stop offset="52%" stop-color="#EAF7A0" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#D8F2A8" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="{{id}}-firefly-orb" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="36%" stop-color="#FFF5A6" stop-opacity="0.94"/>
      <stop offset="70%" stop-color="#A8F5BE" stop-opacity="0.36"/>
      <stop offset="100%" stop-color="#76E3A6" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-wisp" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#C2FCD6" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#8EF2BA" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#E4FFD8" stop-opacity="0.12"/>
    </linearGradient>
    <filter id="{{id}}-wisp-blur" x="-30%" y="-20%" width="160%" height="140%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
  </defs>

  <!-- Woodland sunlit moss glaze along arch & dappled upper-right forest sunbeams -->
  <g id="{{id}}-highlights">
    <path d="M 52 622 L 52 356 A 448 326 0 0 1 948 356 L 948 622 L 896 622 L 896 356 A 396 286 0 0 0 104 356 L 104 622 Z"
          fill="#4A7A3A" opacity="0.28"/>
    <polygon points="824,52 948,52 948,256 672,364 612,280" fill="url(#{{id}}-sunbeam)"/>
    <polygon points="732,52 814,52 608,248 564,206" fill="url(#{{id}}-sunbeam)" opacity="0.72"/>
  </g>

  <!-- Deep back-layer shadow foliage filling both upper spandrels & arch perimeter -->
  <g id="{{id}}-shadow">
    ${[
      [78, 92, 1.32, -24], [134, 84, 1.38, 18], [192, 74, 1.34, -14], [254, 68, 1.28, 22],
      [76, 152, 1.3, 30], [116, 134, 1.34, -36], [84, 218, 1.24, -18],
      [922, 92, 1.32, 24], [866, 84, 1.38, -18], [808, 74, 1.34, 14], [746, 68, 1.28, -22],
      [924, 152, 1.3, -30], [884, 134, 1.34, 36], [916, 218, 1.24, 18],
      [330, 66, 1.22, -16], [420, 62, 1.24, 14], [580, 62, 1.24, -14], [670, 66, 1.22, 16],
      [74, 310, 1.18, -32], [72, 420, 1.18, 24], [74, 530, 1.2, -28],
      [926, 310, 1.18, 32], [928, 420, 1.18, -24], [926, 530, 1.2, 28],
    ]
      .map(([lx, ly, ls, lr]) => ivyLeaf(lx, ly, ls, lr, '#2C4A1B', '#1B3010', '#4A7328'))
      .join('\n    ')}
  </g>

  <!-- Twisting gnarled woody woodland vine stems climbing up both piers and draping the arch -->
  <g id="{{id}}-structure" fill="none" stroke-linecap="round">
    <path d="M 74 616 C 54 544 102 478 72 410 C 48 348 96 286 116 226 C 148 152 246 92 388 66 C 458 54 532 54 612 66"
          stroke="#4A3018" stroke-width="8.8"/>
    <path d="M 74 616 C 54 544 102 478 72 410 C 48 348 96 286 116 226 C 148 152 246 92 388 66 C 458 54 532 54 612 66"
          stroke="#8E6B38" stroke-width="4.4"/>
    <path d="M 98 614 C 122 556 78 492 108 424 C 126 376 82 324 108 264"
          stroke="#3E5C24" stroke-width="5.4"/>
    <path d="M 926 616 C 950 548 902 478 928 408 C 948 348 902 284 880 222 C 846 146 746 88 606 64"
          stroke="#4A3018" stroke-width="8.8"/>
    <path d="M 926 616 C 950 548 902 478 928 408 C 948 348 902 284 880 222 C 846 146 746 88 606 64"
          stroke="#8E6B38" stroke-width="4.4"/>
    <path d="M 902 614 C 878 552 924 486 894 416 C 878 368 920 318 896 258"
          stroke="#3E5C24" stroke-width="5.4"/>
    <!-- Drooping inner vine sprays hanging into the upper arch opening -->
    <path d="M 224 118 C 218 158 194 176 184 202 M 356 76 C 362 114 348 136 338 158 M 566 64 C 556 106 572 136 584 162 M 748 102 C 770 138 758 176 742 204 M 856 178 C 836 212 848 242 862 268"
          stroke="#4B6C28" stroke-width="3.6"/>
  </g>

  <!-- 56 layered mid & sunlit chartreuse veined ivy leaves in organic overlapping clusters -->
  <g id="{{id}}-trim">
    ${[
      // Left pier & abundant upper-left spandrel cluster
      [72, 596, 1.0, -38, '#486E29', '#2C4618', '#7EA945'],
      [106, 578, 0.9, 34, '#6E983A', '#3E5E1E', '#ACCB5A'],
      [64, 542, 1.02, -52, '#588231', '#314D1B', '#94BA4D'],
      [98, 516, 0.92, 22, '#82AA44', '#476922', '#C2DA6A'],
      [70, 474, 1.0, -40, '#4C732B', '#2D4719', '#84AE47'],
      [108, 442, 0.9, 42, '#739C3C', '#3F5F1F', '#B2CE5D'],
      [66, 408, 1.02, -30, '#628B35', '#36521C', '#A0C352'],
      [98, 372, 0.92, 28, '#8AB149', '#4D6F25', '#CBE273'],
      [70, 332, 1.0, -44, '#51782D', '#2F4A1A', '#8AB34A'],
      [112, 298, 0.98, 26, '#7DA440', '#446521', '#BCD665'],
      [76, 266, 1.06, -34, '#668F37', '#38541D', '#A4C655'],
      [122, 228, 1.04, 18, '#92B84D', '#517327', '#D2E777'],
      [84, 192, 1.1, -46, '#567F30', '#304C1A', '#92B74B'],
      [148, 168, 1.08, 28, '#7EA642', '#456621', '#BDD766'],
      [98, 126, 1.14, -18, '#6E983A', '#3E5E1E', '#ACCB5A'],
      [158, 114, 1.16, 22, '#96BC50', '#537628', '#D6EB7B'],
      [206, 98, 1.12, -26, '#628B35', '#36521C', '#A0C352'],
      [194, 166, 0.88, 144, '#88AF48', '#4D6F25', '#C8DF71'],
      [252, 82, 1.14, 18, '#9AC053', '#547829', '#DAEE80'],
      [296, 98, 1.02, 42, '#6A9438', '#39551D', '#A8C858'],
      [238, 142, 0.9, 134, '#7FA742', '#466822', '#BED867'],
      [346, 76, 1.08, -14, '#7EA642', '#456621', '#BDD766'],
      [392, 72, 1.12, 26, '#99BF52', '#547729', '#D9ED7F'],
      [350, 128, 0.86, 152, '#86AD47', '#4C6E25', '#C6DD6F'],
      [432, 92, 0.94, 142, '#6F983A', '#3E5E1E', '#AECB5B'],
      [464, 66, 1.0, -18, '#608934', '#35511C', '#9CC050'],
      // Center-right & abundant upper-right sunlit spandrel cluster
      [536, 68, 1.04, 22, '#7EA642', '#456621', '#BDD766'],
      [578, 88, 1.12, 144, '#9AC053', '#547729', '#DAEE80'],
      [564, 128, 0.88, 164, '#A8CB5D', '#5C802D', '#E6F48D'],
      [626, 74, 1.06, -24, '#6A9438', '#3B581E', '#A8C858'],
      [666, 102, 1.0, 154, '#8EB44B', '#4E7026', '#CEE375'],
      [712, 80, 1.14, -18, '#9FC356', '#567A2A', '#DFEF84'],
      [756, 98, 1.12, 34, '#7EA642', '#446521', '#BDD766'],
      [798, 84, 1.12, -26, '#A9CC5E', '#597D2B', '#E7F58E'],
      [744, 148, 0.92, 136, '#8CB24A', '#4B6D24', '#CCE174'],
      [836, 122, 1.14, 24, '#84AC46', '#466822', '#C4DC6E'],
      [884, 104, 1.1, -30, '#B0D264', '#5C802D', '#ECF894'],
      [866, 168, 1.08, 42, '#749E3D', '#3E5E1E', '#B3CF5E'],
      [918, 158, 1.08, -20, '#9CC154', '#527428', '#DCF082'],
      [884, 212, 1.02, 36, '#86AD47', '#476922', '#C6DD6F'],
      [928, 224, 1.04, -30, '#668F37', '#36521C', '#A4C655'],
      [854, 246, 0.86, 146, '#90B64C', '#507227', '#D0E576'],
      [898, 276, 1.0, 44, '#8CB24A', '#4D6F25', '#CCE174'],
      [932, 310, 1.02, -22, '#6E983A', '#3E5E1E', '#ACCB5A'],
      [898, 356, 0.94, 32, '#82AA44', '#476922', '#C2DA6A'],
      [932, 396, 1.02, -38, '#588231', '#314D1B', '#94BA4D'],
      [900, 444, 0.94, 28, '#80A843', '#466822', '#C0D968'],
      [932, 488, 1.0, -34, '#50772C', '#2E4819', '#88B149'],
      [898, 534, 0.92, 36, '#729B3C', '#3F5F1F', '#B1CD5D'],
      [930, 578, 1.0, -28, '#4A702A', '#2C4618', '#82AC46'],
      [902, 602, 0.9, 26, '#648E36', '#37541D', '#A2C554'],
    ]
      .map(([lx, ly, ls, lr, f, v, h]) =>
        ivyLeaf(lx as number, ly as number, ls as number, lr as number, f as string, v as string, h as string),
      )
      .join('\n    ')}
  </g>

  <!-- Cream 5-petal woodland blossoms, glowing mint magic ribbon, and warm firefly orbs -->
  <g id="{{id}}-ornament">
    ${[
      [126, 148, 0.98],
      [84, 274, 1.0],
      [414, 86, 0.88],
      [718, 170, 0.92],
      [872, 206, 0.98],
      [914, 174, 0.9],
      [182, 106, 0.82],
    ]
      .map(([bx, by, bs]) => creamBlossom(bx, by, bs))
      .join('\n    ')}

    <!-- Swirling luminous emerald-mint magic ribbon rising from the open woodland book -->
    <path d="M 500 282 C 524 252 570 232 544 196 C 522 162 464 166 476 130 C 484 106 522 100 548 86"
          fill="none" stroke="#92F8C0" stroke-width="15" opacity="0.38" stroke-linecap="round" filter="url(#{{id}}-wisp-blur)"/>
    <path d="M 500 282 C 524 252 570 232 544 196 C 522 162 464 166 476 130 C 484 106 522 100 548 86"
          fill="none" stroke="url(#{{id}}-wisp)" stroke-width="5.4" stroke-linecap="round"/>
    <path d="M 498 274 C 518 250 558 234 536 202 C 516 170 474 172 484 138"
          fill="none" stroke="#F4FFEC" stroke-width="2.1" opacity="0.78" stroke-linecap="round"/>

    <!-- Warm golden-glowing fireflies drifting through the cavern -->
    ${[
      [496, 126, 17],
      [524, 174, 19],
      [430, 208, 18],
      [588, 220, 18],
      [478, 236, 15],
      [632, 198, 15],
      [408, 254, 15],
      [612, 262, 14],
      [446, 148, 12],
      [564, 144, 13],
      [378, 290, 12],
      [642, 310, 13],
      [388, 352, 12],
      [616, 350, 12],
      [458, 102, 11],
      [554, 116, 12],
    ]
      .map(
        ([fx, fy, fr]) =>
          `<circle cx="${fx}" cy="${fy}" r="${fr}" fill="url(#{{id}}-firefly-orb)"/>` +
          `<circle cx="${fx}" cy="${fy}" r="${Math.max(2.6, fr * 0.24).toFixed(1)}" fill="#FFFDF0"/>`,
      )
      .join('\n    ')}
  </g>
  <g id="{{id}}-surface-strokes"/>`,
};

// ============================================================================
// 7. RUG A: Celestial Sun Woven Oval Rug (676x152, wavy + straight sun rays)
// ============================================================================
const enchantedRugSun: SvgAssetDef = {
  id: 'enchanted-library-rug-sun',
  name: 'Celestial sun rug',
  ariaLabel:
    'Oval midnight-indigo rug woven with a radiant golden sun, tiny stars, and copper scroll border',
  viewBox: '0 0 676 152',
  anchor: { x: 338, y: 76 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-indigo" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#6263A2"/>
      <stop offset="56%" stop-color="#454784"/>
      <stop offset="100%" stop-color="#2D2F64"/>
    </radialGradient>
    <linearGradient id="{{id}}-copper-rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DF804A"/>
      <stop offset="48%" stop-color="#C25E34"/>
      <stop offset="100%" stop-color="#8B3B1E"/>
    </linearGradient>
    <radialGradient id="{{id}}-sun-disc" cx="46%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#FFFBE0"/>
      <stop offset="56%" stop-color="#FCE07A"/>
      <stop offset="100%" stop-color="#DF9E2C"/>
    </radialGradient>
    <pattern id="{{id}}-weave" width="22" height="10" patternUnits="userSpaceOnUse">
      <path d="M 0 5 Q 5.5 3.4 11 5 T 22 5" fill="none" stroke="#FFF4D0" stroke-width="0.7" opacity="0.11"/>
      <path d="M 0 9 Q 5.5 7.6 11 9 T 22 9" fill="none" stroke="#181736" stroke-width="0.8" opacity="0.14"/>
    </pattern>
    <filter id="{{id}}-rug-blur" x="-6%" y="-20%" width="112%" height="140%">
      <feGaussianBlur stdDeviation="3.2"/>
    </filter>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="338" cy="83" rx="328" ry="63" fill="#231209" opacity="0.34" filter="url(#{{id}}-rug-blur)"/>
    <ellipse cx="338" cy="80" rx="324" ry="61" fill="#2A160B" opacity="0.28"/>
  </g>

  <g id="{{id}}-structure">
    <ellipse cx="338" cy="75" rx="322" ry="61" fill="url(#{{id}}-copper-rim)" stroke="#482515" stroke-width="2.6"/>
    <ellipse cx="338" cy="74" rx="284" ry="52" fill="#EBB95C" stroke="#5A3318" stroke-width="1.5"/>
    <ellipse cx="338" cy="74" rx="276" ry="49.5" fill="url(#{{id}}-indigo)" stroke="#754A20" stroke-width="1.3"/>
  </g>

  <g id="{{id}}-surface-strokes">
    <ellipse cx="338" cy="74" rx="276" ry="49.5" fill="url(#{{id}}-weave)"/>
    <ellipse cx="338" cy="74" rx="242" ry="43" fill="none" stroke="#7274B4" stroke-width="0.9" opacity="0.32"/>
    <ellipse cx="338" cy="74" rx="200" ry="35.5" fill="none" stroke="#242552" stroke-width="0.9" opacity="0.28"/>
    <ellipse cx="338" cy="74" rx="154" ry="27.5" fill="none" stroke="#7274B4" stroke-width="0.85" opacity="0.26"/>
    <g stroke="#6E2E14" stroke-width="1.2" opacity="0.52" fill="none">
      ${Array.from({ length: 52 }, (_, i) => {
        const a = (i / 52) * Math.PI * 2;
        const x1 = 338 + Math.cos(a) * 319;
        const y1 = 75 + Math.sin(a) * 59.5;
        const x2 = 338 + Math.cos(a + 0.08) * 308;
        const y2 = 75 + Math.sin(a + 0.08) * 57;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
      }).join('')}
    </g>
  </g>

  <!-- Copper border decorative golden filigree scrolls & stars -->
  <g id="{{id}}-trim">
    <ellipse cx="338" cy="74.5" rx="303" ry="56" fill="none" stroke="#F6CE66" stroke-width="1.2" stroke-dasharray="10 6" opacity="0.72"/>
    ${Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      const cx = 338 + Math.cos(a) * 302;
      const cy = 74.5 + Math.sin(a) * 55.8;
      return i % 2 === 0
        ? `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="7.6" ry="2.6" transform="rotate(${((a * 180) / Math.PI + 90).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="#FAD870" stroke="#7A441A" stroke-width="0.9" opacity="0.9"/>`
        : `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.7" fill="#FFECA4" stroke="#7A441A" stroke-width="0.7" opacity="0.88"/>`;
    }).join('')}
  </g>

  <!-- Radiant 16-ray alternating straight & wavy flaming golden sun + constellation stars -->
  <g id="{{id}}-ornament">
    <g stroke="#8E5B17" stroke-width="1.05" stroke-linejoin="round">
      ${Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const isStraight = i % 2 === 0;
        const tipR = isStraight ? 172 : 144;
        const baseR = 64;
        const spread = isStraight ? 0.125 : 0.105;
        const tx = 338 + Math.cos(a) * tipR;
        const ty = 74 + Math.sin(a) * (tipR * 0.275);
        const bx1 = 338 + Math.cos(a - spread) * baseR;
        const by1 = 74 + Math.sin(a - spread) * (baseR * 0.275);
        const bx2 = 338 + Math.cos(a + spread) * baseR;
        const by2 = 74 + Math.sin(a + spread) * (baseR * 0.275);
        if (isStraight) {
          return `<polygon points="${tx.toFixed(1)},${ty.toFixed(1)} ${bx1.toFixed(1)},${by1.toFixed(1)} ${bx2.toFixed(1)},${by2.toFixed(1)}" fill="#FCE282"/>`;
        }
        // Gracefully undulating wavy flame ray
        const midR1 = baseR + (tipR - baseR) * 0.42;
        const midR2 = baseR + (tipR - baseR) * 0.72;
        const cx1 = 338 + Math.cos(a + 0.08) * midR1;
        const cy1 = 74 + Math.sin(a + 0.08) * (midR1 * 0.275);
        const cx2 = 338 + Math.cos(a - 0.08) * midR2;
        const cy2 = 74 + Math.sin(a - 0.08) * (midR2 * 0.275);
        const cx3 = 338 + Math.cos(a + 0.03) * midR2;
        const cy3 = 74 + Math.sin(a + 0.03) * (midR2 * 0.275);
        return `<path d="M ${bx1.toFixed(1)} ${by1.toFixed(1)} Q ${cx1.toFixed(1)} ${cy1.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q ${cx2.toFixed(1)} ${cy2.toFixed(1)} ${cx3.toFixed(1)} ${cy3.toFixed(1)} L ${bx2.toFixed(1)} ${by2.toFixed(1)} Z" fill="#EDA938"/>`;
      }).join('')}
    </g>
    <ellipse cx="338" cy="74" rx="68" ry="18.5" fill="url(#{{id}}-sun-disc)" stroke="#9A6218" stroke-width="1.8"/>
    <ellipse cx="338" cy="74" rx="56" ry="14.5" fill="none" stroke="#FFFCE0" stroke-width="1.15" opacity="0.72"/>
    ${[
      [134, 74, 15, 7],
      [542, 74, 15, 7],
      [182, 50, 9.5, 4.8],
      [494, 50, 9.5, 4.8],
      [196, 98, 10, 5],
      [480, 98, 10, 5],
      [108, 60, 6.5, 3.2],
      [568, 60, 6.5, 3.2],
      [122, 92, 7, 3.5],
      [554, 92, 7, 3.5],
    ]
      .map(([sx, sy, rx, ry]) => fourPointStar(sx, sy, rx, ry, '#FFE98A', '#8E5B17', 0.8))
      .join('')}
    ${[
      [162, 64], [514, 64], [156, 88], [520, 88], [238, 42], [438, 42], [242, 108], [434, 108],
    ]
      .map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="2.2" fill="#FFF2B0" opacity="0.88"/>`)
      .join('')}
  </g>
  <g id="{{id}}-highlights">
    <path d="M 110 38 A 316 58 0 0 1 566 38" fill="none" stroke="#FFE9BA" stroke-width="1.8" opacity="0.45" stroke-linecap="round"/>
  </g>`,
};

// ============================================================================
// 8. RUG B: Woodland Fern Woven Oval Rug (676x152, fuller serrated fern fronds)
// ============================================================================
const enchantedRugFern: SvgAssetDef = {
  id: 'enchanted-library-rug-fern',
  name: 'Woodland fern rug',
  ariaLabel:
    'Cream oval woven rug embroidered with symmetrical emerald fern fronds and a dark sage braided rim',
  viewBox: '0 0 676 152',
  anchor: { x: 338, y: 76 },
  group: 'room-support',
  body: `
  <defs>
    <radialGradient id="{{id}}-cream-field" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#F7EED4"/>
      <stop offset="68%" stop-color="#E7DAC0"/>
      <stop offset="100%" stop-color="#D2C29A"/>
    </radialGradient>
    <linearGradient id="{{id}}-sage-braid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#89A65E"/>
      <stop offset="52%" stop-color="#5E7E3F"/>
      <stop offset="100%" stop-color="#3C5626"/>
    </linearGradient>
    <pattern id="{{id}}-cream-weave" width="20" height="10" patternUnits="userSpaceOnUse">
      <path d="M 0 4.5 Q 5 3.2 10 4.5 T 20 4.5" fill="none" stroke="#9D8B62" stroke-width="0.75" opacity="0.22"/>
      <path d="M 0 8.5 Q 5 7.2 10 8.5 T 20 8.5" fill="none" stroke="#FFFBF0" stroke-width="0.7" opacity="0.28"/>
    </pattern>
    <filter id="{{id}}-rug-blur" x="-6%" y="-20%" width="112%" height="140%">
      <feGaussianBlur stdDeviation="3.2"/>
    </filter>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="338" cy="83" rx="328" ry="63" fill="#23140A" opacity="0.32" filter="url(#{{id}}-rug-blur)"/>
    <ellipse cx="338" cy="80" rx="324" ry="61" fill="#2A170B" opacity="0.24"/>
  </g>

  <g id="{{id}}-structure">
    <ellipse cx="338" cy="75" rx="322" ry="61" fill="url(#{{id}}-sage-braid)" stroke="#334620" stroke-width="2.6"/>
    <ellipse cx="338" cy="74" rx="294" ry="53.5" fill="url(#{{id}}-cream-field)" stroke="#536E38" stroke-width="1.8"/>
  </g>

  <g id="{{id}}-surface-strokes">
    <ellipse cx="338" cy="74" rx="294" ry="53.5" fill="url(#{{id}}-cream-weave)"/>
    <ellipse cx="338" cy="74" rx="270" ry="48" fill="none" stroke="#7A9454" stroke-width="1.15" opacity="0.54"/>
    <g stroke="#2C421A" stroke-width="1.45" opacity="0.6" fill="none" stroke-linecap="round">
      ${Array.from({ length: 64 }, (_, i) => {
        const a = (i / 64) * Math.PI * 2;
        const x1 = 338 + Math.cos(a) * 320;
        const y1 = 75 + Math.sin(a) * 60;
        const x2 = 338 + Math.cos(a + 0.08) * 297;
        const y2 = 75 + Math.sin(a + 0.08) * 54.5;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
      }).join('')}
    </g>
  </g>

  <!-- Inner botanical leaf garland weaving cleanly around the oval cream field -->
  <g id="{{id}}-trim" fill="#78994B" stroke="#3C5424" stroke-width="0.9">
    ${Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      const cx = 338 + Math.cos(a) * 280;
      const cy = 74 + Math.sin(a) * 50;
      const deg = (a * 180) / Math.PI + 90;
      return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="10.5" ry="3.5" transform="rotate(${deg.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})" opacity="0.88"/>`;
    }).join('')}
  </g>

  <!-- Seven lush, full-bodied symmetrical serrated emerald fern fronds -->
  <g id="{{id}}-ornament">
    ${(
      [
        [338, 26, 338, 72, 10, 29],
        [226, 32, 292, 72, 9, 26],
        [450, 32, 384, 72, 9, 26],
        [136, 54, 242, 86, 9, 23],
        [540, 54, 434, 86, 9, 23],
        [106, 90, 228, 108, 7, 19],
        [570, 90, 448, 108, 7, 19],
      ] as const
    )
      .map(([tx, ty, cx, cy, pairs, len]) => {
        const sx = 338;
        const sy = 116;
        const leaflets: string[] = [];
        for (let k = 1; k <= pairs; k++) {
          const t = k / (pairs + 0.7);
          const u = 1 - t;
          const px = u * u * sx + 2 * u * t * cx + t * t * tx;
          const py = u * u * sy + 2 * u * t * cy + t * t * ty;
          const dx = 2 * u * (cx - sx) + 2 * t * (tx - cx);
          const dy = 2 * u * (cy - sy) + 2 * t * (ty - cy);
          const ang = Math.atan2(dy, dx);
          const sz = len * (1.12 - t * 0.54);
          for (const side of [-1, 1]) {
            const la = ang + side * 0.92;
            const lx = px + Math.cos(la) * sz;
            const ly = py + Math.sin(la) * (sz * 0.44);
            const mx = (px + lx) / 2;
            const my = (py + ly) / 2;
            const deg = (Math.atan2(ly - py, lx - px) * 180) / Math.PI;
            const lfill = k % 2 === 0 ? '#6E9440' : '#4E722C';
            leaflets.push(
              `<ellipse cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" rx="${(sz * 0.58).toFixed(1)}" ry="${Math.max(2.9, sz * 0.21).toFixed(1)}" transform="rotate(${deg.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)})" fill="${lfill}" stroke="#2F461B" stroke-width="0.9"/>`,
            );
          }
        }
        return `<g>
          <path d="M ${sx} ${sy} Q ${cx} ${cy} ${tx} ${ty}" fill="none" stroke="#365020" stroke-width="2.2" stroke-linecap="round"/>
          ${leaflets.join('')}
        </g>`;
      })
      .join('\n    ')}
  </g>
  <g id="{{id}}-highlights">
    <path d="M 108 38 A 316 58 0 0 1 568 38" fill="none" stroke="#E4F2B8" stroke-width="1.8" opacity="0.46" stroke-linecap="round"/>
  </g>`,
};

// ============================================================================
// 9. PAIR 1A: Carved Mahogany Star Lectern (400x340, ground baseline y=288)
// ============================================================================
const enchantedLecternA: SvgAssetDef = {
  id: 'enchanted-library-lectern-a',
  name: 'Mahogany star lectern',
  ariaLabel:
    'Carved dark mahogany reading lectern with scrolling oak brackets and a golden eight-point star medallion',
  viewBox: '0 0 400 340',
  anchor: { x: 200, y: 288 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    ${woodAndPaperDefs('{{id}}')}
    <linearGradient id="{{id}}-mahog-body" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4B2412"/>
      <stop offset="28%" stop-color="#8E4D26"/>
      <stop offset="56%" stop-color="#783E1E"/>
      <stop offset="84%" stop-color="#5B2D15"/>
      <stop offset="100%" stop-color="#3D1C0D"/>
    </linearGradient>
    <linearGradient id="{{id}}-desk-top" x1="0.5" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stop-color="#E5A45C"/>
      <stop offset="32%" stop-color="#B46733"/>
      <stop offset="100%" stop-color="#7F421E"/>
    </linearGradient>
    <radialGradient id="{{id}}-book-reflect" cx="50%" cy="28%" r="60%">
      <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.72"/>
      <stop offset="56%" stop-color="#F7BE4A" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#9A5324" stop-opacity="0"/>
    </radialGradient>
    <filter id="{{id}}-lectern-shadow" x="-15%" y="-40%" width="130%" height="180%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="200" cy="292" rx="116" ry="15" fill="#1F0E08" opacity="0.34" filter="url(#{{id}}-lectern-shadow)"/>
    <ellipse cx="120" cy="289" rx="28" ry="6" fill="#231008" opacity="0.38"/>
    <ellipse cx="280" cy="289" rx="28" ry="6" fill="#231008" opacity="0.38"/>
  </g>

  <g id="{{id}}-structure">
    <!-- Sweeping waisted pedestal & sculpted arched scroll feet grounded at y=288 -->
    <path d="M 94 287 C 96 256 122 240 146 224 C 154 196 152 164 138 140 L 262 140 C 248 164 246 196 254 224 C 278 240 304 256 306 287 L 266 288 C 258 266 236 256 200 256 C 164 256 142 266 134 288 Z"
          fill="url(#{{id}}-mahog-body)" stroke="#35190C" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Carved S-curve scrolled corbel brackets beneath the desk lip -->
    <path d="M 76 138 C 74 160 98 170 116 156 C 124 150 134 154 142 168 L 148 136 Z"
          fill="url(#{{id}}-oak-h)" stroke="#35190C" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 324 138 C 326 160 302 170 284 156 C 276 150 266 154 258 168 L 252 136 Z"
          fill="url(#{{id}}-oak-h)" stroke="#35190C" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Prominent carved lotus scroll crest behind back desk rim (lowered slightly for luminous hover gap under book-a) -->
    <path d="M 156 62 C 164 46 176 44 186 48 C 190 36 210 36 214 48 C 224 44 236 46 244 62 Z"
          fill="url(#{{id}}-oak-h)" stroke="#35190C" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Slanted bevelled mahogany reading desk -->
    <path d="M 88 56 L 312 56 L 340 124 L 60 124 Z"
          fill="url(#{{id}}-desk-top)" stroke="#35190C" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Front bevelled book-stop moulding bar -->
    <path d="M 58 122 L 342 122 L 336 139 L 64 139 Z"
          fill="url(#{{id}}-oak-h)" stroke="#35190C" stroke-width="2.6" stroke-linejoin="round"/>
  </g>

  <g id="{{id}}-surface-strokes">
    <path d="M 146 144 L 254 144 L 248 232 L 152 232 Z" fill="url(#{{id}}-wood-grain-v)" opacity="0.76"/>
    <path d="M 94 64 L 306 64 L 328 118 L 72 118 Z" fill="url(#{{id}}-wood-grain-h)" opacity="0.82"/>
    <path d="M 100 66 L 300 66 L 320 114 L 80 114 Z" fill="#8C4B24" stroke="#EAB86D" stroke-width="1.6" opacity="0.86"/>
  </g>

  <g id="{{id}}-trim" fill="none" stroke-linecap="round">
    <path d="M 152 146 C 166 174 166 206 150 234 C 176 242 224 242 250 234 C 234 206 234 174 248 146 Z"
          fill="#552913" stroke="#E2A854" stroke-width="2.3"/>
    <path d="M 158 152 C 170 176 170 204 156 228 C 178 235 222 235 244 228 C 230 204 230 176 242 152 Z"
          stroke="#9B5E26" stroke-width="1.2" opacity="0.7"/>
    <path d="M 108 282 C 122 254 158 244 200 244 C 242 244 278 254 292 282"
          stroke="#E2A854" stroke-width="2.2" opacity="0.85"/>
    <path d="M 90 146 C 88 157 101 160 107 150" stroke="#4D2612" stroke-width="1.9"/>
    <path d="M 310 146 C 312 157 299 160 293 150" stroke="#4D2612" stroke-width="1.9"/>
    <path d="M 184 139 Q 200 153 216 139" fill="#C98940" stroke="#35190C" stroke-width="1.9"/>
  </g>

  <g id="{{id}}-ornament">
    <path d="${starBurstPath(200, 190, 30, 12.5, 4.8)}" fill="#FCE27A" stroke="#6B3D12" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="${starBurstPath(200, 190, 16, 6.5, 2.6)}" fill="#FFF9D6" opacity="0.9"/>
    <path d="M 200 54 L 200 32 M 200 52 C 191 44 180 42 172 48 M 200 52 C 209 44 220 42 228 48"
          fill="none" stroke="#5A3014" stroke-width="1.6" stroke-linecap="round"/>
  </g>

  <g id="{{id}}-highlights">
    <path d="M 94 64 L 306 64 L 326 116 L 74 116 Z" fill="url(#{{id}}-book-reflect)"/>
    <line x1="68" y1="126" x2="332" y2="126" stroke="#FFF4CC" stroke-width="2.0" opacity="0.76" stroke-linecap="round"/>
  </g>`,
};

// ============================================================================
// 10. PAIR 1B: Sculptural Gnarled Tree-Root Lectern (400x340, baseline y=288)
// ============================================================================
const enchantedLecternB: SvgAssetDef = {
  id: 'enchanted-library-lectern-b',
  name: 'Tree root lectern',
  ariaLabel:
    'Sculptural gnarled oak tree-stump reading lectern draped with emerald moss, woodland mushrooms, and white flowers',
  viewBox: '0 0 400 340',
  anchor: { x: 200, y: 288 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-bark" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5B351C"/>
      <stop offset="28%" stop-color="#9B673D"/>
      <stop offset="56%" stop-color="#BC8656"/>
      <stop offset="82%" stop-color="#7E4F2C"/>
      <stop offset="100%" stop-color="#482813"/>
    </linearGradient>
    <radialGradient id="{{id}}-heartwood" cx="50%" cy="44%" r="56%">
      <stop offset="0%" stop-color="#FFF7D6"/>
      <stop offset="46%" stop-color="#F2D294"/>
      <stop offset="84%" stop-color="#D5A662"/>
      <stop offset="100%" stop-color="#AD783C"/>
    </radialGradient>
    <radialGradient id="{{id}}-mint-pool" cx="50%" cy="42%" r="54%">
      <stop offset="0%" stop-color="#EBFFEA" stop-opacity="0.7"/>
      <stop offset="56%" stop-color="#A6F5BE" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#A6F5BE" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-moss-g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A2C852"/>
      <stop offset="56%" stop-color="#6D9638"/>
      <stop offset="100%" stop-color="#426320"/>
    </linearGradient>
    <filter id="{{id}}-stump-shadow" x="-15%" y="-40%" width="130%" height="180%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="200" cy="292" rx="156" ry="15" fill="#1F1208" opacity="0.34" filter="url(#{{id}}-stump-shadow)"/>
  </g>

  <g id="{{id}}-structure">
    <!-- Sculptural twisting gnarled oak trunk & organic roots tucked cleanly within x=54..372 -->
    <path d="M 54 287 C 84 264 116 236 134 192 C 144 164 132 128 86 106 L 314 106 C 272 132 254 166 266 196 C 284 240 332 266 372 287 L 316 288 C 298 272 276 260 264 286 L 236 286 C 228 264 212 252 198 286 L 166 286 C 154 264 136 254 108 288 Z"
          fill="url(#{{id}}-bark)" stroke="#3D2212" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Overlapping sculptural twisting woody roots for 3D depth -->
    <path d="M 148 158 C 154 206 132 252 88 286 L 126 287 C 156 260 176 236 186 196"
          fill="#946037" stroke="#3D2212" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M 192 146 C 204 196 190 242 152 286 L 182 286 C 208 258 220 226 218 184"
          fill="#A97446" stroke="#3D2212" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M 244 152 C 234 202 256 248 312 286 L 274 286 C 242 254 222 224 218 184"
          fill="#7D4F2C" stroke="#3D2212" stroke-width="2.1" stroke-linejoin="round"/>
    <!-- Deeply lobed natural oak cross-section tabletop -->
    <path d="M 78 98 C 74 82 104 70 144 74 C 166 64 234 64 256 74 C 298 70 328 82 322 98 C 316 112 284 120 256 116 C 236 128 164 128 144 116 C 114 120 84 112 78 98 Z"
          fill="url(#{{id}}-heartwood)" stroke="#3D2212" stroke-width="2.8" stroke-linejoin="round"/>
  </g>

  <g id="{{id}}-surface-strokes" fill="none" stroke-linecap="round">
    <!-- Wavy natural heartwood growth rings & fine wood checks -->
    <path d="M 102 96 C 102 82 146 74 200 76 C 254 74 298 82 298 96 C 296 110 252 118 200 116 C 148 118 104 110 102 96 Z" stroke="#A6743D" stroke-width="1.35" opacity="0.62"/>
    <ellipse cx="200" cy="95" rx="68" ry="13.5" stroke="#9C6A36" stroke-width="1.3" opacity="0.64"/>
    <ellipse cx="200" cy="95" rx="42" ry="8.2" stroke="#9C6A36" stroke-width="1.2" opacity="0.64"/>
    <ellipse cx="200" cy="95" rx="18" ry="3.8" stroke="#8C5C2C" stroke-width="1.1" opacity="0.6"/>
    <path d="M 200 95 L 246 82 M 200 95 L 150 104 M 200 95 L 222 108" stroke="#8C5C2C" stroke-width="1.0" opacity="0.45"/>
    <!-- Swirling gnarled bark crevices & sunlit ridge catchlights -->
    <path d="M 140 124 C 154 166 136 214 92 264" stroke="#3A1F0F" stroke-width="2.2" opacity="0.72"/>
    <path d="M 168 126 C 178 174 162 224 132 272" stroke="#3A1F0F" stroke-width="2.0" opacity="0.68"/>
    <path d="M 198 126 C 194 176 212 222 184 276" stroke="#3A1F0F" stroke-width="2.1" opacity="0.7"/>
    <path d="M 226 124 C 218 172 240 222 268 274" stroke="#3A1F0F" stroke-width="2.0" opacity="0.68"/>
    <path d="M 258 120 C 246 168 274 222 324 272" stroke="#3A1F0F" stroke-width="2.2" opacity="0.72"/>
    <path d="M 176 132 C 186 176 172 218 146 264" stroke="#ECC28A" stroke-width="1.7" opacity="0.56"/>
    <path d="M 208 132 C 206 176 222 218 202 266" stroke="#ECC28A" stroke-width="1.7" opacity="0.54"/>
    <path d="M 238 130 C 234 174 254 218 282 264" stroke="#ECC28A" stroke-width="1.6" opacity="0.5"/>
  </g>

  <!-- Tufted organic emerald moss draping over stump lobes & nestled in root forks -->
  <g id="{{id}}-trim" stroke="#30481B" stroke-width="1.6" stroke-linejoin="round">
    <path d="M 78 98 C 82 114 94 126 106 122 C 114 118 122 132 136 124 C 144 120 152 126 156 118 C 134 114 102 112 78 98 Z" fill="url(#{{id}}-moss-g)"/>
    <path d="M 230 122 C 242 134 256 126 268 134 C 282 138 296 124 308 122 C 316 118 320 108 322 98 C 296 112 260 116 230 122 Z" fill="url(#{{id}}-moss-g)"/>
    <path d="M 74 270 C 86 258 98 262 108 256 C 118 258 126 268 134 276 C 118 286 90 286 74 270 Z" fill="url(#{{id}}-moss-g)"/>
    <path d="M 258 268 C 270 256 284 260 294 256 C 306 260 314 268 322 276 C 304 286 274 286 258 268 Z" fill="url(#{{id}}-moss-g)"/>
  </g>

  <g id="{{id}}-ornament">
    <g fill="#7CA440" stroke="#30481B" stroke-width="1.3">
      <ellipse cx="102" cy="242" rx="10" ry="4.5" transform="rotate(-38 102 242)"/>
      <ellipse cx="122" cy="246" rx="9" ry="4" transform="rotate(26 122 246)"/>
      <ellipse cx="278" cy="238" rx="9.5" ry="4.2" transform="rotate(-24 278 238)"/>
      <ellipse cx="294" cy="248" rx="9" ry="4" transform="rotate(34 294 248)"/>
    </g>
    ${creamBlossom(114, 240, 0.72)}
    ${creamBlossom(284, 232, 0.66)}
    <g transform="translate(226,250)">
      <path d="M -5 10 Q -6 22 -4 34 L 4 34 Q 6 22 5 10 Z" fill="#F8E7C2" stroke="#452814" stroke-width="1.6"/>
      <path d="M -18 14 C -16 -3 16 -3 18 14 Q 0 18 -18 14 Z" fill="#DE9A3E" stroke="#452814" stroke-width="1.75"/>
      <ellipse cx="-6" cy="5" rx="3.2" ry="1.8" fill="#FFF2C6" opacity="0.8"/>
      <ellipse cx="6" cy="7" rx="2.6" ry="1.5" fill="#FFF2C6" opacity="0.75"/>
    </g>
    <g transform="translate(248,262)">
      <path d="M -4 8 Q -5 16 -3 24 L 3 24 Q 5 16 4 8 Z" fill="#F8E7C2" stroke="#452814" stroke-width="1.5"/>
      <path d="M -13 11 C -11 -2 11 -2 13 11 Q 0 14 -13 11 Z" fill="#E8AE4E" stroke="#452814" stroke-width="1.6"/>
      <ellipse cx="-3" cy="4" rx="2.4" ry="1.3" fill="#FFF4CC" opacity="0.8"/>
    </g>
    <g transform="translate(260,242)">
      <path d="M -3 6 Q -3 14 -2 20 L 2 20 Q 3 14 3 6 Z" fill="#F6E4BC" stroke="#452814" stroke-width="1.4"/>
      <path d="M -10 8 C -8 -1 8 -1 10 8 Z" fill="#D48E34" stroke="#452814" stroke-width="1.5"/>
    </g>
  </g>

  <g id="{{id}}-highlights">
    <ellipse cx="200" cy="95" rx="112" ry="23" fill="url(#{{id}}-mint-pool)"/>
  </g>`,
};

// ============================================================================
// 11. PAIR 2A: Faceted Antique Brass Star Lantern (260x300, baseline y=278)
// ============================================================================
const enchantedLanternA: SvgAssetDef = {
  id: 'enchanted-library-lantern-a',
  name: 'Brass lantern',
  ariaLabel: 'Faceted antique brass hexagonal lantern glowing with an etched golden star',
  viewBox: '0 0 260 300',
  anchor: { x: 130, y: 278 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-glass-glow" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#FFFFF6"/>
      <stop offset="44%" stop-color="#FFEC8E"/>
      <stop offset="82%" stop-color="#F2B43E"/>
      <stop offset="100%" stop-color="#CE7E1E"/>
    </radialGradient>
    <radialGradient id="{{id}}-halo" cx="50%" cy="50%" r="48%">
      <stop offset="0%" stop-color="#FFF5B6" stop-opacity="0.68"/>
      <stop offset="48%" stop-color="#F7C242" stop-opacity="0.26"/>
      <stop offset="82%" stop-color="#F7C242" stop-opacity="0"/>
      <stop offset="100%" stop-color="#F7C242" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-plinth" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#6B3E1C"/>
      <stop offset="32%" stop-color="#BC7E40"/>
      <stop offset="68%" stop-color="#965D2B"/>
      <stop offset="100%" stop-color="#532E14"/>
    </linearGradient>
    <filter id="{{id}}-base-blur" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
  </defs>

  <g id="{{id}}-highlights">
    <circle cx="130" cy="156" r="120" fill="url(#{{id}}-halo)"/>
  </g>
  <g id="{{id}}-shadow">
    <ellipse cx="130" cy="280" rx="68" ry="11" fill="#231208" opacity="0.34" filter="url(#{{id}}-base-blur)"/>
  </g>

  <g id="{{id}}-structure">
    <circle cx="130" cy="60" r="13.5" fill="none" stroke="#4D2B14" stroke-width="9"/>
    <circle cx="130" cy="60" r="13.5" fill="none" stroke="#E5B142" stroke-width="4.8"/>
    <circle cx="130" cy="60" r="13.5" fill="none" stroke="#FFF4BE" stroke-width="1.35" opacity="0.65"/>
    <path d="M 102 92 C 108 71 152 71 158 92 Z" fill="url(#{{id}}-brass-disc)" stroke="#482814" stroke-width="2.4"/>
    <!-- Bulbous faceted hexagonal roof crown -->
    <path d="M 64 126 C 76 104 94 94 130 92 C 166 94 184 104 196 126 Z" fill="url(#{{id}}-oak-h)" stroke="#482814" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Plumper faceted amber-gold glowing glass body -->
    <path d="M 64 126 L 196 126 C 192 164 182 196 172 212 L 88 212 C 78 196 68 164 64 126 Z" fill="url(#{{id}}-glass-glow)" stroke="#482814" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Lower turned brass pedestal -->
    <path d="M 88 212 L 172 212 L 158 230 L 102 230 Z" fill="url(#{{id}}-oak-h)" stroke="#482814" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M 106 228 L 154 228 L 150 242 L 110 242 Z" fill="url(#{{id}}-brass-disc)" stroke="#482814" stroke-width="2.2"/>
    <path d="M 104 240 L 156 240 C 170 244 176 250 176 256 Q 130 262 84 256 C 84 250 90 244 104 240 Z"
          fill="url(#{{id}}-brass-disc)" stroke="#482814" stroke-width="2.4"/>
    <!-- Turned oak plinth matching Look A -->
    <path d="M 74 254 L 186 254 L 188 274 Q 130 284 72 274 Z" fill="url(#{{id}}-plinth)" stroke="#3E2110" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="130" cy="254" rx="56" ry="7.5" fill="#D59A54" stroke="#482814" stroke-width="2"/>
  </g>

  <g id="{{id}}-trim" fill="none" stroke-linecap="round">
    <path d="M 106 94 C 98 106 94 116 92 126" stroke="#5A3314" stroke-width="2.0"/>
    <path d="M 154 94 C 162 106 166 116 168 126" stroke="#5A3314" stroke-width="2.0"/>
    <path d="M 92 126 C 94 160 98 188 104 212" stroke="#6E4016" stroke-width="3.2"/>
    <path d="M 168 126 C 166 160 162 188 156 212" stroke="#6E4016" stroke-width="3.2"/>
    <line x1="70" y1="129" x2="190" y2="129" stroke="#FFF4C2" stroke-width="1.6" opacity="0.74"/>
    <path d="M 88 252 Q 130 258 172 252" stroke="#FFF4C2" stroke-width="1.5" opacity="0.7"/>
  </g>

  <g id="{{id}}-ornament">
    <path d="${starBurstPath(130, 168, 34, 15, 5.2)}" fill="#FFFFF4" stroke="#D98B1E" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="${starBurstPath(82, 168, 11.5, 5.2, 2.3)}" fill="#FFF6C4" opacity="0.82"/>
    <path d="${starBurstPath(178, 168, 11.5, 5.2, 2.3)}" fill="#FFF6C4" opacity="0.82"/>
  </g>
  <g id="{{id}}-surface-strokes">
    <path d="M 82 264 Q 130 272 178 264" fill="none" stroke="#5A3014" stroke-width="1.2" opacity="0.45"/>
  </g>`,
};

// ============================================================================
// 12. PAIR 2B: Glowing Glass Firefly Jar (260x300, ground baseline y=278)
// ============================================================================
const enchantedLanternB: SvgAssetDef = {
  id: 'enchanted-library-lantern-b',
  name: 'Firefly jar',
  ariaLabel:
    'Glass firefly lantern jar with brass handle filled with glowing golden fireflies and meadow sprigs',
  viewBox: '0 0 260 300',
  anchor: { x: 130, y: 278 },
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <radialGradient id="{{id}}-jar-glow" cx="50%" cy="66%" r="58%">
      <stop offset="0%" stop-color="#FFFEE2" stop-opacity="0.96"/>
      <stop offset="44%" stop-color="#F2EA9A" stop-opacity="0.84"/>
      <stop offset="82%" stop-color="#9EB874" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#607E4A" stop-opacity="0.8"/>
    </radialGradient>
    <radialGradient id="{{id}}-aura" cx="50%" cy="64%" r="48%">
      <stop offset="0%" stop-color="#FFF6AA" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="#D6F298" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#9BE89C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-firefly" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="42%" stop-color="#FFF49E"/>
      <stop offset="100%" stop-color="#F6C844" stop-opacity="0"/>
    </radialGradient>
    <filter id="{{id}}-jar-shadow" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
  </defs>

  <g id="{{id}}-highlights">
    <circle cx="130" cy="190" r="112" fill="url(#{{id}}-aura)"/>
  </g>
  <g id="{{id}}-shadow">
    <ellipse cx="130" cy="280" rx="66" ry="10.5" fill="#1E1409" opacity="0.32" filter="url(#{{id}}-jar-shadow)"/>
  </g>

  <g id="{{id}}-structure">
    <path d="M 80 106 C 74 34 186 34 180 106" fill="none" stroke="#482914" stroke-width="10.5" stroke-linecap="round"/>
    <path d="M 80 106 C 74 34 186 34 180 106" fill="none" stroke="#E5B248" stroke-width="5.8" stroke-linecap="round"/>
    <path d="M 88 76 C 102 44 158 44 172 76" fill="none" stroke="#FFF4C2" stroke-width="1.6" opacity="0.7" stroke-linecap="round"/>
    <path d="M 88 118 L 172 118 C 194 126 202 146 202 174 L 202 246 C 202 268 182 278 130 278 C 78 278 58 268 58 246 L 58 174 C 58 146 66 126 88 118 Z"
          fill="url(#{{id}}-jar-glow)" stroke="#48301B" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 64 252 Q 130 274 196 252 Q 186 276 130 276 Q 74 276 64 252 Z" fill="#F4CE5C" opacity="0.54"/>
    <rect x="82" y="92" width="96" height="28" rx="9" fill="url(#{{id}}-oak-h)" stroke="#482914" stroke-width="2.6"/>
    <ellipse cx="130" cy="94" rx="46" ry="6.5" fill="#F6D57E" stroke="#482914" stroke-width="2"/>
  </g>

  <g id="{{id}}-ornament">
    <g fill="#6E943B" stroke="#36501E" stroke-width="1.4" opacity="0.9">
      <path d="M 96 268 Q 84 226 74 198" fill="none" stroke-width="2"/>
      <ellipse cx="80" cy="214" rx="9" ry="3.8" transform="rotate(-36 80 214)"/>
      <ellipse cx="94" cy="232" rx="10" ry="4" transform="rotate(28 94 232)"/>
      <ellipse cx="82" cy="248" rx="9" ry="3.8" transform="rotate(-24 82 248)"/>
      <path d="M 164 268 Q 176 226 186 196" fill="none" stroke-width="2"/>
      <ellipse cx="180" cy="212" rx="9" ry="3.8" transform="rotate(36 180 212)"/>
      <ellipse cx="166" cy="232" rx="10" ry="4" transform="rotate(-28 166 232)"/>
      <ellipse cx="178" cy="248" rx="9" ry="3.8" transform="rotate(24 178 248)"/>
      <path d="M 130 270 Q 124 234 132 204" fill="none" stroke-width="1.8"/>
      <ellipse cx="122" cy="236" rx="8" ry="3.4" transform="rotate(-32 122 236)"/>
      <ellipse cx="138" cy="226" rx="8" ry="3.4" transform="rotate(28 138 226)"/>
    </g>
    ${[
      [100, 174, 24],
      [158, 168, 26],
      [130, 214, 28],
      [94, 232, 18],
      [164, 234, 19],
      [126, 152, 14],
      [148, 250, 18],
    ]
      .map(
        ([fx, fy, fr]) =>
          `<circle cx="${fx}" cy="${fy}" r="${fr}" fill="url(#{{id}}-firefly)"/>` +
          `<circle cx="${fx}" cy="${fy}" r="${Math.max(3, fr * 0.21).toFixed(1)}" fill="#FFFFFF"/>`,
      )
      .join('')}
  </g>

  <g id="{{id}}-trim" fill="none" stroke-linecap="round">
    <path d="M 74 152 C 70 176 70 218 75 244" stroke="#FFFFFF" stroke-width="4.5" opacity="0.58"/>
    <path d="M 186 154 C 190 178 190 214 186 238" stroke="#FFF9D6" stroke-width="2.4" opacity="0.44"/>
    <line x1="88" y1="104" x2="172" y2="104" stroke="#FFF4C2" stroke-width="1.8" opacity="0.72"/>
    <line x1="88" y1="112" x2="172" y2="112" stroke="#6E4016" stroke-width="1.6" opacity="0.6"/>
  </g>
  <g id="{{id}}-surface-strokes"/>`,
};

// ============================================================================
// 13. PAIR 3A: Levitating Open Celestial Spellbook (380x214, Look A)
// ============================================================================
const enchantedBookA: SvgAssetDef = {
  id: 'enchanted-library-book-a',
  name: 'Celestial spellbook',
  ariaLabel:
    'Levitating open magical spellbook with glowing golden pages illuminating the mahogany lectern and starry shelves',
  viewBox: '0 0 380 214',
  anchor: { x: 190, y: 170 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-magic-halo" cx="50%" cy="58%" r="50%">
      <stop offset="0%" stop-color="#FFFDE0" stop-opacity="0.92"/>
      <stop offset="44%" stop-color="#FFD86B" stop-opacity="0.48"/>
      <stop offset="78%" stop-color="#F5A832" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F5A832" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-page-l" x1="0" y1="0" x2="1" y2="0.35">
      <stop offset="0%" stop-color="#FFFFF0"/>
      <stop offset="68%" stop-color="#FFF2BE"/>
      <stop offset="100%" stop-color="#E7BA5A"/>
    </linearGradient>
    <linearGradient id="{{id}}-page-r" x1="1" y1="0" x2="0" y2="0.35">
      <stop offset="0%" stop-color="#FFFFF0"/>
      <stop offset="68%" stop-color="#FFF2BE"/>
      <stop offset="100%" stop-color="#E7BA5A"/>
    </linearGradient>
    <linearGradient id="{{id}}-cover-indigo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5E5696"/>
      <stop offset="100%" stop-color="#2D2754"/>
    </linearGradient>
  </defs>

  <!-- Intense warm golden luminescence radiating downward onto lectern & upward into nebula -->
  <g id="{{id}}-highlights">
    <ellipse cx="190" cy="122" rx="186" ry="92" fill="url(#{{id}}-magic-halo)"/>
  </g>
  <g id="{{id}}-shadow"/>

  <!-- Dramatic swooping open glowing golden spellbook -->
  <g id="{{id}}-structure">
    <!-- Indigo leather outer covers with gold corner tips -->
    <path d="M 44 152 L 82 58 Q 138 48 190 74 Q 242 48 298 58 L 336 152 Q 252 140 190 166 Q 128 140 44 152 Z"
          fill="url(#{{id}}-cover-indigo)" stroke="#482914" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 44 152 L 62 149 L 52 134 Z" fill="#F4CA5E" stroke="#5A3614" stroke-width="1.1"/>
    <path d="M 336 152 L 318 149 L 328 134 Z" fill="#F4CA5E" stroke="#5A3614" stroke-width="1.1"/>
    <!-- Thick glowing gilded page edges -->
    <path d="M 52 146 L 86 60 Q 140 48 190 72 Q 240 48 294 60 L 328 146 Q 248 134 190 160 Q 132 134 52 146 Z"
          fill="#FAD472" stroke="#8C5418" stroke-width="2.0" stroke-linejoin="round"/>
    <!-- Swooping arched open left golden-cream page -->
    <path d="M 60 136 L 94 50 Q 144 42 190 70 L 190 152 Q 140 124 60 136 Z"
          fill="url(#{{id}}-page-l)" stroke="#9B601B" stroke-width="2.1" stroke-linejoin="round"/>
    <!-- Swooping arched open right golden-cream page -->
    <path d="M 320 136 L 286 50 Q 236 42 190 70 L 190 152 Q 240 124 320 136 Z"
          fill="url(#{{id}}-page-r)" stroke="#9B601B" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M 176 160 Q 190 172 204 160" fill="#463E74" stroke="#482914" stroke-width="2.4" stroke-linecap="round"/>
  </g>

  <!-- Fanned page-edge rulings & shimmering golden calligraphy script -->
  <g id="{{id}}-surface-strokes" fill="none" stroke-linecap="round">
    <path d="M 58 142 Q 134 130 188 156 M 322 142 Q 246 130 192 156" stroke="#C8872C" stroke-width="1.3" opacity="0.82"/>
    <path d="M 66 146 Q 136 136 188 160 M 314 146 Q 244 136 192 160" stroke="#A66A1E" stroke-width="1.1" opacity="0.72"/>
    ${[64, 74, 84, 94, 104, 114, 123]
      .map(
        (ly, i) =>
          `<path d="M ${(102 - i * 4.0).toFixed(1)} ${ly} Q ${(138 - i * 2).toFixed(1)} ${(ly - 5).toFixed(1)} 178 ${(ly + 8).toFixed(1)}" stroke="#D69C3E" stroke-width="1.2" opacity="0.62"/>`,
      )
      .join('')}
    ${[64, 74, 84, 94, 104, 114, 123]
      .map(
        (ly, i) =>
          `<path d="M 202 ${(ly + 8).toFixed(1)} Q ${(242 + i * 2).toFixed(1)} ${(ly - 5).toFixed(1)} ${(278 + i * 4.0).toFixed(1)} ${ly}" stroke="#D69C3E" stroke-width="1.2" opacity="0.62"/>`,
      )
      .join('')}
  </g>

  <!-- Subtle celestial gold margin star & crescent illuminations + sparkles -->
  <g id="{{id}}-ornament">
    <path d="M 109 62 C 103 63 101 69 104 73 C 107 77 113 77 115 73 C 110 74 108 70 108 67 C 108 65 108.5 63 109 62 Z"
          fill="#E29E2B" opacity="0.72"/>
    ${fourPointStar(268, 68, 4.8, 6.2, '#E29E2B', '#A66A1E', 0.55)}
    ${fourPointStar(72, 46, 7, 9, '#FFF9CC', '#C88722', 0.8)}
    ${fourPointStar(308, 48, 7, 9, '#FFF9CC', '#C88722', 0.8)}
    <circle cx="118" cy="34" r="2.8" fill="#FFFBE0"/>
    <circle cx="264" cy="36" r="2.6" fill="#FFFBE0"/>
  </g>
  <g id="{{id}}-trim">
    <path d="M 64 133 Q 140 120 190 148 Q 240 120 316 133" fill="none" stroke="#FFFFF6" stroke-width="2.4" opacity="0.88"/>
  </g>`,
};

// ============================================================================
// 14. PAIR 3B: Levitating Open Leaf-Bound Woodland Tome (380x214, Look B)
// ============================================================================
const enchantedBookB: SvgAssetDef = {
  id: 'enchanted-library-book-b',
  name: 'Leaf-bound tome',
  ariaLabel:
    'Levitating open forest-green botanical tome with luminous mint-lit pages illuminating the tree root lectern and shelves',
  viewBox: '0 0 380 214',
  anchor: { x: 190, y: 170 },
  group: 'room-pair',
  body: `
  <defs>
    <radialGradient id="{{id}}-mint-halo" cx="50%" cy="58%" r="50%">
      <stop offset="0%" stop-color="#F6FFF0" stop-opacity="0.9"/>
      <stop offset="44%" stop-color="#AEF7C4" stop-opacity="0.48"/>
      <stop offset="78%" stop-color="#65D692" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#65D692" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-page-l" x1="0" y1="0" x2="1" y2="0.35">
      <stop offset="0%" stop-color="#FCFFF4"/>
      <stop offset="68%" stop-color="#EAFCE0"/>
      <stop offset="100%" stop-color="#B8E4A4"/>
    </linearGradient>
    <linearGradient id="{{id}}-page-r" x1="1" y1="0" x2="0" y2="0.35">
      <stop offset="0%" stop-color="#FCFFF4"/>
      <stop offset="68%" stop-color="#EAFCE0"/>
      <stop offset="100%" stop-color="#B8E4A4"/>
    </linearGradient>
    <linearGradient id="{{id}}-emerald-cover" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#568246"/>
      <stop offset="100%" stop-color="#284624"/>
    </linearGradient>
    <radialGradient id="{{id}}-mote" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="48%" stop-color="#FFF49E"/>
      <stop offset="100%" stop-color="#8DF2B4" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-highlights">
    <ellipse cx="190" cy="122" rx="184" ry="92" fill="url(#{{id}}-mint-halo)"/>
  </g>
  <g id="{{id}}-shadow"/>

  <!-- Dramatic swooping open leaf-bound woodland tome (trimmed ~8% narrower & nestled slightly lower for exact board match) -->
  <g transform="translate(190 120) scale(0.91 0.92) translate(-190 -112)">
  <g id="{{id}}-structure">
    <path d="M 56 154 L 92 64 Q 142 54 190 78 Q 238 54 288 64 L 324 154 Q 246 142 190 168 Q 134 142 56 154 Z"
          fill="url(#{{id}}-emerald-cover)" stroke="#294222" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Brass corner clasps on visible outer cover corners -->
    <path d="M 56 154 L 74 151 L 64 136 Z" fill="#F2C95A" stroke="#5A3A14" stroke-width="1.2"/>
    <path d="M 324 154 L 306 151 L 316 136 Z" fill="#F2C95A" stroke="#5A3A14" stroke-width="1.2"/>
    <!-- Thick fanned luminous ivory-mint page edges -->
    <path d="M 64 148 L 96 66 Q 144 54 190 76 Q 236 54 284 66 L 316 148 Q 244 136 190 162 Q 136 136 64 148 Z"
          fill="#D4F2B6" stroke="#4D783E" stroke-width="1.9" stroke-linejoin="round"/>
    <!-- Swooping arched open left page -->
    <path d="M 70 138 L 102 56 Q 148 48 190 74 L 190 154 Q 144 128 70 138 Z"
          fill="url(#{{id}}-page-l)" stroke="#4F7D42" stroke-width="2.1" stroke-linejoin="round"/>
    <!-- Swooping arched open right page -->
    <path d="M 310 138 L 278 56 Q 232 48 190 74 L 190 154 Q 236 128 310 138 Z"
          fill="url(#{{id}}-page-r)" stroke="#4F7D42" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M 176 162 Q 190 174 204 162" fill="#32522B" stroke="#23381E" stroke-width="2.4" stroke-linecap="round"/>
  </g>

  <g id="{{id}}-surface-strokes" fill="none" stroke-linecap="round">
    <path d="M 68 144 Q 138 132 188 158 M 312 144 Q 242 132 192 158" stroke="#6E9A54" stroke-width="1.25" opacity="0.8"/>
    <path d="M 76 148 Q 140 138 188 162 M 304 148 Q 240 138 192 162" stroke="#51783B" stroke-width="1.05" opacity="0.68"/>
    ${[69, 79, 89, 99, 109, 119, 127]
      .map(
        (ly, i) =>
          `<path d="M ${(108 - i * 3.8).toFixed(1)} ${ly} Q ${(142 - i * 1.8).toFixed(1)} ${(ly - 4.5).toFixed(1)} 178 ${(ly + 8).toFixed(1)}" stroke="#79A35A" stroke-width="1.15" opacity="0.56"/>`,
      )
      .join('')}
    ${[69, 79, 89, 99, 109, 119, 127]
      .map(
        (ly, i) =>
          `<path d="M 202 ${(ly + 8).toFixed(1)} Q ${(238 + i * 1.8).toFixed(1)} ${(ly - 4.5).toFixed(1)} ${(272 + i * 3.8).toFixed(1)} ${ly}" stroke="#79A35A" stroke-width="1.15" opacity="0.56"/>`,
      )
      .join('')}
  </g>

  <g id="{{id}}-ornament">
    <path d="M 248 112 Q 252 94 260 76" fill="none" stroke="#659142" stroke-width="1.35" opacity="0.65" stroke-linecap="round"/>
    <ellipse cx="247" cy="94" rx="5.2" ry="2.2" transform="rotate(-32 247 94)" fill="#88B458" opacity="0.68"/>
    <ellipse cx="261" cy="88" rx="5.2" ry="2.2" transform="rotate(28 261 88)" fill="#88B458" opacity="0.68"/>
    ${[
      [58, 112, 12],
      [322, 114, 12],
      [92, 40, 11],
      [288, 44, 11],
      [152, 184, 10],
      [230, 182, 10],
    ]
      .map(
        ([mx, my, mr]) =>
          `<circle cx="${mx}" cy="${my}" r="${mr}" fill="url(#{{id}}-mote)"/><circle cx="${mx}" cy="${my}" r="2.8" fill="#FFFFF0"/>`,
      )
      .join('')}
  </g>
  <g id="{{id}}-trim">
    <path d="M 74 136 Q 144 124 190 150 Q 236 124 306 136" fill="none" stroke="#FAFFF2" stroke-width="2.3" opacity="0.88"/>
  </g>
  </g>`,
};

export const enchantedLibraryArt: RoomArtDefinition = {
  roomId: 'enchanted-library',
  name: 'Enchanted Library',
  storey: 1,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['The Golden Pages', 'Firefly Hollow'],
  shell: enchantedLibraryShell,
  shellOverlay: enchantedLibraryOverlay,
  supportingAssets: [
    enchantedLibraryOverlay,
    enchantedWallGolden,
    enchantedWallHollow,
    enchantedArchStars,
    enchantedArchIvy,
    enchantedRugSun,
    enchantedRugFern,
  ],
  pairAssets: [
    enchantedLecternA,
    enchantedLecternB,
    enchantedLanternA,
    enchantedLanternB,
    enchantedBookA,
    enchantedBookB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Library walls',
      slotType: 'wallpaper',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 214, y: 186 },
    },
    {
      slotId: 'flooring',
      label: 'Flooring',
      slotType: 'floor',
      x: 0,
      y: 576,
      width: 1000,
      height: 226,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 164, y: 702 },
    },
    {
      slotId: 'curtain',
      label: 'Arch garlands',
      slotType: 'curtain',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 790, y: 174 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 162,
      y: 600,
      width: 676,
      height: 152,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 500, y: 690 },
    },
    {
      slotId: 'lectern',
      label: 'Lectern',
      slotType: 'furniture',
      x: 300,
      y: 338,
      width: 400,
      height: 340,
      zIndex: 55,
      editable: true,
      hotspot: { x: 500, y: 538 },
    },
    {
      slotId: 'plant',
      label: 'Left corner',
      slotType: 'plant',
      x: 120,
      y: 406,
      width: 204,
      height: 244,
      zIndex: 62,
      editable: true,
      acceptsSharedTypes: ['plant', 'side-light'],
      hotspot: { x: 222, y: 546 },
    },
    {
      slotId: 'lantern',
      label: 'Lantern',
      slotType: 'side-light',
      x: 690,
      y: 406,
      width: 204,
      height: 244,
      zIndex: 65,
      editable: true,
      acceptsSharedTypes: ['side-light', 'plant'],
      hotspot: { x: 792, y: 546 },
    },
    {
      slotId: 'book',
      label: 'Floating tome',
      slotType: 'tabletop',
      x: 310,
      y: 210,
      width: 380,
      height: 214,
      zIndex: 78,
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 500, y: 316 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'enchanted-library-lectern-a',
      slotId: 'lectern',
      slotType: 'furniture',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 1,
    },
    {
      assetId: 'enchanted-library-lectern-b',
      slotId: 'lectern',
      slotType: 'furniture',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['Woodland Friends', 'Fairy Garden'],
      stripOrder: 2,
    },
    {
      assetId: 'enchanted-library-lantern-a',
      slotId: 'lantern',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'enchanted-library-lantern-b',
      slotId: 'lantern',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'enchanted-library-book-a',
      slotId: 'book',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'enchanted-library-book-b',
      slotId: 'book',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'enchanted-library-wall-golden',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
    },
    {
      assetId: 'enchanted-library-wall-hollow',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'enchanted-library-arch-stars',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'enchanted-library-arch-ivy',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'enchanted-library-rug-sun',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'enchanted-library-rug-fern',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
    },
  ],
  lookA: {
    wallpaper: 'enchanted-library-wall-golden',
    flooring: 'detail-oak-floor',
    curtain: 'enchanted-library-arch-stars',
    rug: 'enchanted-library-rug-sun',
    lectern: 'enchanted-library-lectern-a',
    plant: 'enchanted-library-lantern-a',
    lantern: 'enchanted-library-lantern-a',
    book: 'enchanted-library-book-a',
  },
  lookB: {
    wallpaper: 'enchanted-library-wall-hollow',
    flooring: 'detail-oak-floor',
    curtain: 'enchanted-library-arch-ivy',
    rug: 'enchanted-library-rug-fern',
    lectern: 'enchanted-library-lectern-b',
    plant: 'detail-plant-woodland-fern',
    lantern: 'enchanted-library-lantern-b',
    book: 'enchanted-library-book-b',
  },
  starterLayout: {
    wallpaper: 'enchanted-library-wall-golden',
    flooring: 'detail-oak-floor',
    curtain: 'enchanted-library-arch-stars',
    rug: 'enchanted-library-rug-sun',
    lectern: 'enchanted-library-lectern-a',
    plant: 'enchanted-library-lantern-a',
    lantern: 'enchanted-library-lantern-a',
    book: 'enchanted-library-book-a',
  },
};
