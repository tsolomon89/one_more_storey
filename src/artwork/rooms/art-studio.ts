import type { RoomArtDefinition, SvgAssetDef } from '../types';

/**
 * Deterministic seeded PRNG (Mulberry32) for reproducible hand-drawn colored-pencil
 * tooth, watercolor paper mottling, woodgrain, stoneware speckles, and foliage variation.
 */
function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (n: number): string => n.toFixed(1);
const f2 = (n: number): string => n.toFixed(2);

/**
 * Warm sepia colored-pencil & studio ink tokens sampled directly from 09-Art-Studio.png.
 */
const INK = {
  deep: '#5C3317',
  warm: '#6F3E1C',
  soft: '#865028',
  leaf: '#384D18',
  cobalt: '#365490',
  iron: '#2C2E37',
} as const;

/**
 * Dual-layer coprime cold-press watercolor paper & colored-pencil tooth patterns.
 */
function paperToothDefs(
  p: string,
  darkStroke: string,
  lightStroke: string,
  seed: number,
  darkOp = 0.17,
  lightOp = 0.22,
): string {
  const rng = makeRng(seed);
  const darkMarks: string[] = [];
  const lightMarks: string[] = [];
  const dots: string[] = [];

  for (let i = 0; i < 46; i++) {
    const x = rng() * 57 + 2;
    const y = rng() * 57 + 2;
    const dx = (rng() - 0.5) * 7.0;
    const dy = (rng() - 0.5) * 4.2;
    darkMarks.push(`M${f1(x)} ${f1(y)}l${f1(dx)} ${f1(dy)}`);
  }
  for (let i = 0; i < 38; i++) {
    const x = rng() * 57 + 2;
    const y = rng() * 57 + 2;
    const dx = (rng() - 0.5) * 6.4;
    const dy = (rng() - 0.5) * 3.8;
    lightMarks.push(`M${f1(x)} ${f1(y)}l${f1(dx)} ${f1(dy)}`);
  }
  for (let i = 0; i < 36; i++) {
    const cx = rng() * 57 + 2;
    const cy = rng() * 57 + 2;
    const r = 0.52 + rng() * 0.58;
    const col = i % 2 === 0 ? darkStroke : lightStroke;
    const op = i % 2 === 0 ? darkOp : lightOp;
    dots.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f2(r)}" fill="${col}" opacity="${f2(op)}"/>`);
  }

  const longStrokes: string[] = [];
  const longLight: string[] = [];
  for (let i = 0; i < 34; i++) {
    const x = rng() * 100 + 4;
    const y = rng() * 96 + 4;
    const len = 8 + rng() * 13;
    const bow = (rng() - 0.5) * 3.8;
    const seg = `M${f1(x)} ${f1(y)}Q${f1(x + len * 0.5)} ${f1(y + bow)} ${f1(x + len)} ${f1(y + (rng() - 0.5) * 2.2)}`;
    if (i % 3 === 0) longLight.push(seg);
    else longStrokes.push(seg);
  }

  return `
  <pattern id="${p}-tooth-a" width="61" height="61" patternUnits="userSpaceOnUse">
    <path d="${darkMarks.join(' ')}" fill="none" stroke="${darkStroke}" stroke-width="0.90" stroke-linecap="round" opacity="${f2(darkOp)}"/>
    <path d="${lightMarks.join(' ')}" fill="none" stroke="${lightStroke}" stroke-width="0.90" stroke-linecap="round" opacity="${f2(lightOp)}"/>
    ${dots.join('')}
  </pattern>
  <pattern id="${p}-tooth-b" width="113" height="107" patternUnits="userSpaceOnUse">
    <path d="${longStrokes.join(' ')}" fill="none" stroke="${darkStroke}" stroke-width="0.88" stroke-linecap="round" opacity="${f2(darkOp * 0.94)}"/>
    <path d="${longLight.join(' ')}" fill="none" stroke="${lightStroke}" stroke-width="0.92" stroke-linecap="round" opacity="${f2(lightOp * 0.94)}"/>
  </pattern>`;
}

/**
 * Rich directional colored-pencil woodgrain pattern (horizontal + rotated vertical).
 */
function woodGrainDefs(p: string, seed: number, dark = '#7A3E14', light = '#FFF0BA'): string {
  const rng = makeRng(seed);
  const darkLines: string[] = [];
  const lightLines: string[] = [];
  for (let row = 0; row < 12; row++) {
    const y = row * 3.6 + 1.2;
    const qx = 30 + rng() * 78;
    const qy = y + (rng() - 0.5) * 2.8;
    darkLines.push(`M-4 ${f1(y)} Q${f1(qx)} ${f1(qy)} 144 ${f1(y)}`);
    const y2 = y + 1.75;
    const qx2 = 24 + rng() * 86;
    const qy2 = y2 + (rng() - 0.5) * 2.4;
    lightLines.push(`M-4 ${f1(y2)} Q${f1(qx2)} ${f1(qy2)} 144 ${f1(y2)}`);
  }
  return `
  <pattern id="${p}-wood-h" width="139" height="43" patternUnits="userSpaceOnUse">
    <path d="${darkLines.join(' ')}" fill="none" stroke="${dark}" stroke-width="1.0" opacity="0.38"/>
    <path d="${lightLines.join(' ')}" fill="none" stroke="${light}" stroke-width="0.92" opacity="0.32"/>
    <path d="M18 13 Q60 6 100 14 Q62 21 18 13 Z" fill="none" stroke="${dark}" stroke-width="0.82" opacity="0.26"/>
    <path d="M70 31 Q105 25 134 32 Q103 39 70 31 Z" fill="none" stroke="${light}" stroke-width="0.80" opacity="0.26"/>
  </pattern>
  <pattern id="${p}-wood-v" width="139" height="43" patternUnits="userSpaceOnUse" patternTransform="rotate(90)" href="#${p}-wood-h"/>`;
}

/**
 * Warm toasted honey-amber studio timber gradients matching 09-Art-Studio.png.
 */
function studioOakGrads(p: string): string {
  return `
  <linearGradient id="${p}-oak-h" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#FAD27E"/>
    <stop offset="22%" stop-color="#E7A548"/>
    <stop offset="64%" stop-color="#C9802D"/>
    <stop offset="92%" stop-color="#9E5A1A"/>
    <stop offset="100%" stop-color="#784011"/>
  </linearGradient>
  <linearGradient id="${p}-oak-v" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#9A591A"/>
    <stop offset="24%" stop-color="#D89138"/>
    <stop offset="56%" stop-color="#F4C165"/>
    <stop offset="84%" stop-color="#BF7727"/>
    <stop offset="100%" stop-color="#7E4514"/>
  </linearGradient>
  <linearGradient id="${p}-oak-dark" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#6B3711"/>
    <stop offset="44%" stop-color="#9A591C"/>
    <stop offset="78%" stop-color="#B46E27"/>
    <stop offset="100%" stop-color="#5E2F0E"/>
  </linearGradient>
  <linearGradient id="${p}-oak-top" x1="0" y1="0" x2="1" y2="0.2">
    <stop offset="0%" stop-color="#E2A046"/>
    <stop offset="48%" stop-color="#FAD07A"/>
    <stop offset="100%" stop-color="#DC953C"/>
  </linearGradient>`;
}

/**
 * Mineral-flecked stoneware ceramic glaze pattern.
 */
function stonewareSpeckleDef(p: string, seed: number): string {
  const rng = makeRng(seed);
  const flecks: string[] = [];
  for (let i = 0; i < 36; i++) {
    const x = rng() * 34 + 1.5;
    const y = rng() * 34 + 1.5;
    const r = 0.45 + rng() * 0.80;
    const col = i % 3 === 0 ? '#9C7650' : i % 3 === 1 ? '#B89470' : '#7D5B3B';
    flecks.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f2(r)}" fill="${col}" opacity="${f2(0.18 + rng() * 0.24)}"/>`);
  }
  return `
  <pattern id="${p}-stoneware" width="37" height="37" patternUnits="userSpaceOnUse">
    ${flecks.join('')}
  </pattern>`;
}

/**
 * Renders a classic notched heart-shaped botanical leaf (for Pothos & studio ivy)
 * with pinched drip-tip, split light/shade halves across the midrib, and lateral veins.
 */
function heartLeaf(
  x: number,
  y: number,
  len: number,
  w: number,
  deg: number,
  fill: string,
  shadeFill: string,
  stroke: string = INK.leaf,
  veinColor: string = '#E6F498',
): string {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})">
    <!-- Full notched heart silhouette with pinched organic drip-tip -->
    <path d="M 0 ${f1(-len * 0.08)} C ${f1(-w * 0.45)} ${f1(len * 0.12)} ${f1(-w * 1.15)} ${f1(-len * 0.08)} ${f1(-w * 1.02)} ${f1(-len * 0.46)} C ${f1(-w * 0.90)} ${f1(-len * 0.74)} ${f1(-w * 0.28)} ${f1(-len * 0.88)} 0 ${f1(-len)} C ${f1(w * 0.28)} ${f1(-len * 0.88)} ${f1(w * 0.90)} ${f1(-len * 0.74)} ${f1(w * 1.02)} ${f1(-len * 0.46)} C ${f1(w * 1.15)} ${f1(-len * 0.08)} ${f1(w * 0.45)} ${f1(len * 0.12)} 0 ${f1(-len * 0.08)} Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.35" stroke-linejoin="round"/>
    <!-- Subtle darker shaded right half along midrib for 3D leaf fold -->
    <path d="M 0 ${f1(-len * 0.08)} C ${f1(w * 0.45)} ${f1(len * 0.12)} ${f1(w * 1.15)} ${f1(-len * 0.08)} ${f1(w * 1.02)} ${f1(-len * 0.46)} C ${f1(w * 0.90)} ${f1(-len * 0.74)} ${f1(w * 0.28)} ${f1(-len * 0.88)} 0 ${f1(-len)} Z"
          fill="${shadeFill}" opacity="0.28"/>
    <!-- Curved central midrib & arched botanical veins -->
    <path d="M 0 ${f1(-len * 0.06)} C ${f1(-w * 0.08)} ${f1(-len * 0.40)} ${f1(w * 0.05)} ${f1(-len * 0.70)} 0 ${f1(-len * 0.92)}"
          fill="none" stroke="${veinColor}" stroke-width="1.0" stroke-linecap="round" opacity="0.78"/>
    <path d="M 0 ${f1(-len * 0.28)} Q ${f1(-w * 0.46)} ${f1(-len * 0.34)} ${f1(-w * 0.74)} ${f1(-len * 0.48)} M 0 ${f1(-len * 0.32)} Q ${f1(w * 0.46)} ${f1(-len * 0.38)} ${f1(w * 0.74)} ${f1(-len * 0.52)} M 0 ${f1(-len * 0.56)} Q ${f1(-w * 0.34)} ${f1(-len * 0.62)} ${f1(-w * 0.54)} ${f1(-len * 0.72)} M 0 ${f1(-len * 0.58)} Q ${f1(w * 0.34)} ${f1(-len * 0.64)} ${f1(w * 0.54)} ${f1(-len * 0.74)}"
          fill="none" stroke="${veinColor}" stroke-width="0.75" stroke-linecap="round" opacity="0.60"/>
  </g>`;
}

/**
 * Lush hand-drawn blooming sunflower with fuller overlapping warm amber & lemon petals.
 */
function storybookSunflower(cx: number, cy: number, r: number, seed: number): string {
  const rng = makeRng(seed);
  const backPetals: string[] = [];
  const frontPetals: string[] = [];
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a1 = ((i + 0.5) / n) * Math.PI * 2 + (rng() - 0.5) * 0.07;
    const len1 = r * (0.96 + rng() * 0.14);
    const w1 = r * (0.24 + rng() * 0.04);
    const deg1 = (a1 * 180) / Math.PI + 90;
    backPetals.push(
      `<path d="M 0 ${f1(-r * 0.30)} C ${f1(-w1)} ${f1(-r * 0.54)} ${f1(-w1 * 0.88)} ${f1(-len1 * 0.84)} 0 ${f1(-len1)} C ${f1(w1 * 0.88)} ${f1(-len1 * 0.84)} ${f1(w1)} ${f1(-r * 0.54)} 0 ${f1(-r * 0.30)} Z" transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(deg1)})" fill="#DC8E16" stroke="#7A4212" stroke-width="1.15" stroke-linejoin="round"/>`,
    );

    const a2 = (i / n) * Math.PI * 2 + (rng() - 0.5) * 0.06;
    const len2 = r * (1.02 + rng() * 0.13);
    const w2 = r * (0.25 + rng() * 0.04);
    const deg2 = (a2 * 180) / Math.PI + 90;
    const fill = i % 3 === 0 ? '#FEE254' : i % 3 === 1 ? '#FBC934' : '#F4B422';
    frontPetals.push(
      `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(deg2)})">
        <path d="M 0 ${f1(-r * 0.28)} C ${f1(-w2)} ${f1(-r * 0.52)} ${f1(-w2 * 0.86)} ${f1(-len2 * 0.84)} 0 ${f1(-len2)} C ${f1(w2 * 0.86)} ${f1(-len2 * 0.84)} ${f1(w2)} ${f1(-r * 0.52)} 0 ${f1(-r * 0.28)} Z" fill="${fill}" stroke="#754114" stroke-width="1.15" stroke-linejoin="round"/>
        <path d="M 0 ${f1(-r * 0.38)} L 0 ${f1(-len2 * 0.84)}" stroke="#C87812" stroke-width="0.78" opacity="0.54" stroke-linecap="round"/>
      </g>`,
    );
  }

  const seeds: string[] = [];
  for (let i = 0; i < 28; i++) {
    const ang = i * 2.39996;
    const rad = Math.sqrt((i + 0.5) / 28) * r * 0.38;
    const sx = cx + Math.cos(ang) * rad;
    const sy = cy + Math.sin(ang) * rad;
    const col = i % 3 === 0 ? '#C07A32' : i % 3 === 1 ? '#3B1D0B' : '#8A501E';
    seeds.push(`<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f2(r * 0.036)}" fill="${col}" opacity="0.90"/>`);
  }

  return `<g>
    ${backPetals.join('\n    ')}
    ${frontPetals.join('\n    ')}
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.44)}" fill="#683818" stroke="${INK.deep}" stroke-width="1.5"/>
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.39)}" fill="none" stroke="#C47C2C" stroke-width="2.2" stroke-dasharray="2.4 2.4" opacity="0.80"/>
    <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.31)}" fill="#4D2610"/>
    ${seeds.join('')}
    <ellipse cx="${f1(cx - r * 0.12)}" cy="${f1(cy - r * 0.13)}" rx="${f1(r * 0.12)}" ry="${f1(r * 0.08)}" transform="rotate(-24 ${f1(cx - r * 0.12)} ${f1(cy - r * 0.13)})" fill="#DC9F58" opacity="0.46"/>
  </g>`;
}

/**
 * Perspective oak & walnut floorboards with diagonal sunlit pools & pencil woodgrain.
 */
function studioFloorPlanks(p: string, tone: 'oak' | 'walnut'): string {
  const rng = makeRng(tone === 'oak' ? 901 : 902);
  const palettes =
    tone === 'oak'
      ? ['#C4884C', '#D2985A', '#BA7D44', '#DBA462', '#B4763E', '#CA8E52']
      : ['#8E5D38', '#7B4E2D', '#9B6840', '#6E4324', '#865633', '#94613A'];
  const seam = tone === 'oak' ? '#683A18' : '#3E200E';
  const grainDark = tone === 'oak' ? '#744019' : '#45230F';
  const grainLight = tone === 'oak' ? '#FCE4AE' : '#CA9462';

  const ys = [14, 27, 42, 60, 81, 105, 132, 150];
  const elems: string[] = [];

  for (let r = 0; r < ys.length - 1; r++) {
    const y0 = ys[r]!;
    const y1 = ys[r + 1]!;
    const joints: number[] = [0];
    let cx = 110 + ((r * 137) % 190);
    while (cx < 810) {
      joints.push(cx);
      cx += 210 + Math.round(rng() * 140);
    }
    joints.push(872);

    for (let j = 0; j < joints.length - 1; j++) {
      const x0 = joints[j]!;
      const x1 = joints[j + 1]!;
      const slant0 = ((x0 - 436) / 436) * (y1 - y0) * 0.34;
      const slant1 = ((x1 - 436) / 436) * (y1 - y0) * 0.34;
      const bx0 = j === 0 ? 0 : x0 + slant0;
      const bx1 = j === joints.length - 2 ? 872 : x1 + slant1;
      const fill = palettes[(r * 3 + j + Math.floor(rng() * 2)) % palettes.length]!;
      elems.push(
        `<polygon points="${f1(x0)},${y0} ${f1(x1)},${y0} ${f1(bx1)},${y1} ${f1(bx0)},${y1}" fill="${fill}"/>`,
      );
      const midY1 = y0 + (y1 - y0) * 0.34;
      const midY2 = y0 + (y1 - y0) * 0.72;
      const mx = (x0 + x1) * 0.5;
      elems.push(
        `<path d="M${f1(x0 + 6)} ${f1(midY1)} Q${f1(mx)} ${f1(midY1 + (rng() - 0.5) * 2.2)} ${f1(x1 - 6)} ${f1(midY1)}" fill="none" stroke="${grainDark}" stroke-width="0.95" opacity="0.36"/>`,
        `<path d="M${f1(x0 + 8)} ${f1(midY2)} Q${f1(mx)} ${f1(midY2 + (rng() - 0.5) * 2.2)} ${f1(x1 - 8)} ${f1(midY2)}" fill="none" stroke="${grainLight}" stroke-width="0.86" opacity="0.26"/>`,
      );
      if (j > 0) {
        elems.push(
          `<line x1="${f1(x0)}" y1="${y0}" x2="${f1(bx0)}" y2="${y1}" stroke="${seam}" stroke-width="1.35" opacity="0.66"/>`,
        );
      }
    }
    elems.push(
      `<line x1="0" y1="${y1}" x2="872" y2="${y1}" stroke="${seam}" stroke-width="${r >= 3 ? 1.55 : 1.25}" opacity="0.68"/>`,
      `<line x1="0" y1="${y0 + 1.4}" x2="872" y2="${y0 + 1.4}" stroke="${grainLight}" stroke-width="0.95" opacity="0.30"/>`,
    );
  }

  const sunStreaks =
    tone === 'oak'
      ? `<g filter="url(#${p}-sun-soft)" opacity="0.46">
          <polygon points="560,18 696,18 790,148 646,148" fill="#FFF1A6"/>
          <polygon points="736,24 872,24 872,148 818,148" fill="#FFEFA0"/>
          <polygon points="432,74 522,74 584,148 486,148" fill="#FFEAA0" opacity="0.58"/>
        </g>`
      : `<g filter="url(#${p}-sun-soft)" opacity="0.22">
          <polygon points="54,44 218,44 282,148 118,148" fill="#FFEFA8"/>
        </g>`;

  return `
  <defs>
    ${woodGrainDefs(p, tone === 'oak' ? 911 : 912, grainDark, grainLight)}
    ${paperToothDefs(p, grainDark, grainLight, tone === 'oak' ? 913 : 914, 0.17, 0.15)}
    <filter id="${p}-sun-soft" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="5.2"/>
    </filter>
    <linearGradient id="${p}-wall-ao" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#351908" stop-opacity="0.44"/>
      <stop offset="38%" stop-color="#4A240E" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#4A240E" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${p}-sun-pool" cx="76%" cy="68%" r="48%">
      <stop offset="0%" stop-color="#FFF0AE" stop-opacity="${tone === 'oak' ? '0.36' : '0.20'}"/>
      <stop offset="56%" stop-color="#FAD97C" stop-opacity="${tone === 'oak' ? '0.16' : '0.08'}"/>
      <stop offset="100%" stop-color="#FAD97C" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-side-vig" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3B1A08" stop-opacity="0.34"/>
      <stop offset="12%" stop-color="#3B1A08" stop-opacity="0"/>
      <stop offset="88%" stop-color="#3B1A08" stop-opacity="0"/>
      <stop offset="100%" stop-color="#3B1A08" stop-opacity="0.26"/>
    </linearGradient>
    <linearGradient id="${p}-skirt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${tone === 'oak' ? '#BA8550' : '#855836'}"/>
      <stop offset="45%" stop-color="${tone === 'oak' ? '#9C6A3D' : '#6A4124'}"/>
      <stop offset="100%" stop-color="${tone === 'oak' ? '#704523' : '#4C2B14'}"/>
    </linearGradient>
  </defs>
  <g id="${p}-floor-group">
    <rect x="0" y="0" width="872" height="14" fill="url(#${p}-skirt)"/>
    <line x1="0" y1="2" x2="872" y2="2" stroke="${grainLight}" stroke-width="1.4" opacity="0.45"/>
    <line x1="0" y1="14" x2="872" y2="14" stroke="#361808" stroke-width="2"/>
    <g id="${p}-planks">
      ${elems.join('\n      ')}
      <rect x="0" y="14" width="872" height="136" fill="url(#${p}-wood-h)" opacity="0.46"/>
      <rect x="0" y="14" width="872" height="136" fill="url(#${p}-tooth-a)" opacity="0.64"/>
    </g>
    <g id="${p}-lighting">
      ${sunStreaks}
      <rect x="0" y="14" width="872" height="40" fill="url(#${p}-wall-ao)"/>
      <rect x="0" y="14" width="872" height="136" fill="url(#${p}-sun-pool)"/>
      <rect x="0" y="14" width="872" height="136" fill="url(#${p}-side-vig)"/>
    </g>
  </g>`;
}

/**
 * Plump hand-painted cream-and-cobalt floral stoneware brush pot with 6 varied artist brushes.
 */
function stonewareBrushPotMarkup(p: string): string {
  return `
  <g id="${p}-brushes">
    <g transform="translate(49,118) rotate(-20)">
      <path d="M -5.5 14 L -4.2 -54 L 4.2 -54 L 5.5 14 Z" fill="url(#${p}-h-red)" stroke="${INK.deep}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M -5.2 -54 L -7.8 -76 L 7.8 -76 L 5.2 -54 Z" fill="url(#${p}-ferrule)" stroke="${INK.deep}" stroke-width="1.4" stroke-linejoin="round"/>
      <line x1="-6.2" y1="-62" x2="6.2" y2="-62" stroke="${INK.deep}" stroke-width="1" opacity="0.55"/>
      <path d="M -8.4 -76 C -11.5 -88 -12.4 -102 -11.2 -111 C -4 -114 4 -114 11.2 -111 C 12.4 -102 11.5 -88 8.4 -76 Z" fill="url(#${p}-bristle-a)" stroke="${INK.deep}" stroke-width="1.55" stroke-linejoin="round"/>
      <path d="M -6 -78 L -7 -108 M -2 -78 L -2.5 -109 M 2 -78 L 2.5 -109 M 6 -78 L 7 -108" stroke="#6E3F16" stroke-width="0.9" opacity="0.62" stroke-linecap="round"/>
      <path d="M -1 -82 L -1 -104" stroke="#FCE0A6" stroke-width="1.3" opacity="0.58" stroke-linecap="round"/>
    </g>
    <g transform="translate(61,116) rotate(-11)">
      <path d="M -4 14 L -3.2 -58 L 3.2 -58 L 4 14 Z" fill="url(#${p}-h-ochre)" stroke="${INK.deep}" stroke-width="1.5"/>
      <rect x="-4.6" y="-76" width="9.2" height="18" rx="1" fill="url(#${p}-ferrule)" stroke="${INK.deep}" stroke-width="1.35"/>
      <path d="M -5 -76 C -7.4 -90 -3.2 -102 0 -107 C 3.2 -102 7.4 -90 5 -76 Z" fill="url(#${p}-bristle-b)" stroke="${INK.deep}" stroke-width="1.45" stroke-linejoin="round"/>
      <path d="M -1.5 -78 C -2.2 -88 -1 -97 0 -102" stroke="#F4CFA0" stroke-width="0.95" opacity="0.55" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(74,116) rotate(-2)">
      <path d="M -4.4 16 L -3.6 -64 L 3.6 -64 L 4.4 16 Z" fill="url(#${p}-h-navy)" stroke="${INK.deep}" stroke-width="1.55"/>
      <rect x="-5.2" y="-84" width="10.4" height="20" rx="1.2" fill="url(#${p}-brass)" stroke="${INK.deep}" stroke-width="1.35"/>
      <path d="M -5.4 -84 C -8.2 -98 -4 -111 0 -115 C 4 -111 8.2 -98 5.4 -84 Z" fill="url(#${p}-bristle-a)" stroke="${INK.deep}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M -1.6 -86 C -2.4 -96 -1.2 -105 0 -110" stroke="#FBE0A4" stroke-width="1.05" opacity="0.6" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(88,116) rotate(7)">
      <path d="M -4.6 16 L -3.8 -68 L 3.8 -68 L 4.6 16 Z" fill="url(#${p}-h-wood)" stroke="${INK.deep}" stroke-width="1.55"/>
      <rect x="-5.6" y="-88" width="11.2" height="20" rx="1.2" fill="url(#${p}-ferrule)" stroke="${INK.deep}" stroke-width="1.35"/>
      <path d="M -6 -88 C -10.5 -104 -5.2 -121 0 -125 C 5.2 -121 10.5 -104 6 -88 Z" fill="url(#${p}-bristle-a)" stroke="${INK.deep}" stroke-width="1.55" stroke-linejoin="round"/>
      <path d="M -2.6 -91 C -4.2 -102 -2 -113 0 -119 M 2.2 -91 C 3.6 -101 2 -111 0.5 -117" stroke="#754318" stroke-width="0.9" opacity="0.6" fill="none"/>
      <path d="M -1 -94 C -1.8 -103 -0.8 -111 0 -116" stroke="#FCE3AC" stroke-width="1.2" opacity="0.58" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(100,118) rotate(14)">
      <path d="M -3.2 14 L -2.6 -54 L 2.6 -54 L 3.2 14 Z" fill="#4B424E" stroke="${INK.deep}" stroke-width="1.3"/>
      <rect x="-3.4" y="-70" width="6.8" height="16" rx="1" fill="url(#${p}-ferrule)" stroke="${INK.deep}" stroke-width="1.2"/>
      <path d="M -3.6 -70 C -5 -82 -2 -92 0 -97 C 2 -92 5 -82 3.6 -70 Z" fill="url(#${p}-bristle-b)" stroke="${INK.deep}" stroke-width="1.35"/>
    </g>
    <g transform="translate(109,120) rotate(22)">
      <path d="M -4.2 14 L -3.5 -58 L 3.5 -58 L 4.2 14 Z" fill="url(#${p}-h-red)" stroke="${INK.deep}" stroke-width="1.5"/>
      <rect x="-5" y="-76" width="10" height="18" rx="1.2" fill="url(#${p}-ferrule)" stroke="${INK.deep}" stroke-width="1.3"/>
      <path d="M -5.6 -76 C -8.8 -90 -4.5 -105 0 -110 C 4.5 -105 8.8 -90 5.6 -76 Z" fill="url(#${p}-bristle-a)" stroke="${INK.deep}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M -1.5 -80 C -2.5 -90 -1 -99 0 -104" stroke="#FCE3AC" stroke-width="1.05" opacity="0.55" fill="none" stroke-linecap="round"/>
    </g>
  </g>
  <g id="${p}-pot-vessel">
    <ellipse cx="75" cy="118" rx="36" ry="7.8" fill="#8C745A" stroke="${INK.deep}" stroke-width="1.95"/>
    <ellipse cx="75" cy="118.5" rx="28" ry="4.5" fill="#4E3828"/>
    <path d="M 38 121 C 22 145 24 185 45 205 C 61 212 89 212 105 205 C 126 185 128 145 112 121 C 94 129 56 129 38 121 Z"
          fill="url(#${p}-ceramic)" stroke="${INK.deep}" stroke-width="2.05" stroke-linejoin="round"/>
    <path d="M 38 121 C 22 145 24 185 45 205 C 61 212 89 212 105 205 C 126 185 128 145 112 121 C 94 129 56 129 38 121 Z"
          fill="url(#${p}-stoneware)"/>
    <path d="M 35 116 C 34 122 39 127 48 129 C 65 132 85 132 102 129 C 111 127 116 122 115 116 C 103 123 47 123 35 116 Z"
          fill="url(#${p}-ceramic)" stroke="${INK.deep}" stroke-width="1.85" stroke-linejoin="round"/>
    <g id="${p}-cobalt-art" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 75 202 C 74 185 75 170 76 154 M 74 193 C 56 184 44 172 40 156 M 76 191 C 94 182 106 170 110 154"
            fill="none" stroke="${INK.cobalt}" stroke-width="1.65" opacity="0.88"/>
      <path d="M 58 199 C 48 192 40 185 37 176 M 92 199 C 102 192 110 185 113 176"
            fill="none" stroke="#4D6BA8" stroke-width="1.4" opacity="0.82"/>
      <path d="M 67 192 C 55 188 50 180 56 177 C 62 179 66 185 67 192 Z" fill="#5474B4"/>
      <path d="M 83 192 C 95 188 100 180 94 177 C 88 179 84 185 83 192 Z" fill="#5474B4"/>
      <path d="M 48 172 C 37 169 34 161 40 158 C 45 160 48 166 48 172 Z" fill="#6484C2"/>
      <path d="M 102 172 C 113 169 116 161 110 158 C 105 160 102 166 102 172 Z" fill="#6484C2"/>
      <path d="M 58 148 C 50 142 48 135 54 133 C 60 136 61 142 58 148 Z" fill="#5C7CBA"/>
      <path d="M 92 148 C 100 142 102 135 96 133 C 90 136 89 142 92 148 Z" fill="#5C7CBA"/>
      <g transform="translate(75,163)" fill="#5878B8" stroke="#365188" stroke-width="0.9">
        <ellipse cx="0" cy="-9.5" rx="4.5" ry="7.8"/><ellipse cx="0" cy="9.5" rx="4.5" ry="7.8"/>
        <ellipse cx="-8.4" cy="-4.8" rx="4.5" ry="7.8" transform="rotate(-60 -8.4 -4.8)"/>
        <ellipse cx="8.4" cy="4.8" rx="4.5" ry="7.8" transform="rotate(-60 8.4 4.8)"/>
        <ellipse cx="8.4" cy="-4.8" rx="4.5" ry="7.8" transform="rotate(60 8.4 -4.8)"/>
        <ellipse cx="-8.4" cy="4.8" rx="4.5" ry="7.8" transform="rotate(60 -8.4 4.8)"/>
        <circle cx="0" cy="0" r="3.8" fill="#FBF2DE" stroke="#365188" stroke-width="0.85"/>
      </g>
      <g transform="translate(42,155) scale(0.64)" fill="#6282C0" stroke="#365188" stroke-width="1">
        <ellipse cx="0" cy="-8" rx="4" ry="6.5"/><ellipse cx="7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(72 7.5 -2.5)"/>
        <ellipse cx="4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(144 4.8 6.5)"/><ellipse cx="-4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(-144 -4.8 6.5)"/>
        <ellipse cx="-7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(-72 -7.5 -2.5)"/><circle cx="0" cy="0" r="3.2" fill="#FBF2DE"/>
      </g>
      <g transform="translate(108,155) scale(0.64)" fill="#6282C0" stroke="#365188" stroke-width="1">
        <ellipse cx="0" cy="-8" rx="4" ry="6.5"/><ellipse cx="7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(72 7.5 -2.5)"/>
        <ellipse cx="4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(144 4.8 6.5)"/><ellipse cx="-4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(-144 -4.8 6.5)"/>
        <ellipse cx="-7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(-72 -7.5 -2.5)"/><circle cx="0" cy="0" r="3.2" fill="#FBF2DE"/>
      </g>
      <circle cx="56" cy="187" r="2.3" fill="#5272B2"/><circle cx="94" cy="187" r="2.3" fill="#5272B2"/>
      <circle cx="75" cy="140" r="2.4" fill="#5272B2"/>
    </g>
    <path d="M 41 138 C 34 155 36 176 44 190" fill="none" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round" opacity="0.50"/>
    <path d="M 108 136 C 118 158 116 184 102 201" fill="none" stroke="#8C7358" stroke-width="4.8" stroke-linecap="round" opacity="0.30"/>
  </g>`;
}

function brushPotDefs(p: string): string {
  return `
  <radialGradient id="${p}-ceramic" cx="34%" cy="32%" r="70%">
    <stop offset="0%" stop-color="#FFFDF7"/>
    <stop offset="48%" stop-color="#F6EAD6"/>
    <stop offset="84%" stop-color="#DFCCB0"/>
    <stop offset="100%" stop-color="#BDA585"/>
  </radialGradient>
  <linearGradient id="${p}-h-red" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#8B2420"/><stop offset="45%" stop-color="#D44C42"/><stop offset="100%" stop-color="#7B1E1A"/>
  </linearGradient>
  <linearGradient id="${p}-h-ochre" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#9A5D1C"/><stop offset="48%" stop-color="#E8B04A"/><stop offset="100%" stop-color="#854E16"/>
  </linearGradient>
  <linearGradient id="${p}-h-navy" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#223B68"/><stop offset="48%" stop-color="#4A72B0"/><stop offset="100%" stop-color="#1E345A"/>
  </linearGradient>
  <linearGradient id="${p}-h-wood" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#8A5222"/><stop offset="48%" stop-color="#DAA058"/><stop offset="100%" stop-color="#784419"/>
  </linearGradient>
  <linearGradient id="${p}-ferrule" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#888D96"/><stop offset="38%" stop-color="#EAECEF"/><stop offset="70%" stop-color="#B9BFC9"/><stop offset="100%" stop-color="#6F747D"/>
  </linearGradient>
  <linearGradient id="${p}-brass" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#8E6018"/><stop offset="44%" stop-color="#FCE080"/><stop offset="100%" stop-color="#7D5212"/>
  </linearGradient>
  <linearGradient id="${p}-bristle-a" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#E4B064"/><stop offset="55%" stop-color="#BC7B35"/><stop offset="100%" stop-color="#7A481A"/>
  </linearGradient>
  <linearGradient id="${p}-bristle-b" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#B07A42"/><stop offset="55%" stop-color="#7A4B22"/><stop offset="100%" stop-color="#482911"/>
  </linearGradient>`;
}

/* ============================================================================
 * 1. ART STUDIO SHELL (Arched sunlit garden window, trailing vines, sill ledge)
 * ============================================================================ */

const artStudioShell: SvgAssetDef = {
  id: 'art-studio-shell',
  name: 'Art studio architecture',
  ariaLabel: 'Sunlit creative art studio with a recessed arched garden window, impressionist sunlit garden, trailing vines, honey-oak muntin lattice, and sunlit sill ledge',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${studioOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 905)}
    ${paperToothDefs('{{id}}', '#9A7D58', '#FFFBF0', 906, 0.14, 0.18)}
    <filter id="{{id}}-soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3.2"/>
    </filter>
    <filter id="{{id}}-foliage-blur" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <clipPath id="{{id}}-win-glass">
      <path d="M 96 450 L 96 212 C 96 138 140 102 195 102 C 250 102 294 138 294 212 L 294 450 Z"/>
    </clipPath>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#96CEF2"/>
      <stop offset="44%" stop-color="#D4ECFA"/>
      <stop offset="76%" stop-color="#FFF5D0"/>
      <stop offset="100%" stop-color="#F6E2A2"/>
    </linearGradient>
    <linearGradient id="{{id}}-hill-far" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C6DCAA"/>
      <stop offset="100%" stop-color="#9BBE7E"/>
    </linearGradient>
    <linearGradient id="{{id}}-tree-sun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ECEF86"/>
      <stop offset="52%" stop-color="#B4CE58"/>
      <stop offset="100%" stop-color="#7B9B3A"/>
    </linearGradient>
    <linearGradient id="{{id}}-tree-deep" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#88A840"/>
      <stop offset="60%" stop-color="#5B7C28"/>
      <stop offset="100%" stop-color="#3E581A"/>
    </linearGradient>
    <linearGradient id="{{id}}-plaster-casing" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#C9AE8A"/>
      <stop offset="30%" stop-color="#E5CEAC"/>
      <stop offset="72%" stop-color="#F0DEC2"/>
      <stop offset="100%" stop-color="#CEB38E"/>
    </linearGradient>
    <linearGradient id="{{id}}-plaster-reveal" x1="0" y1="0" x2="1" y2="0.5">
      <stop offset="0%" stop-color="#9E825E"/>
      <stop offset="44%" stop-color="#CCB390"/>
      <stop offset="82%" stop-color="#E7D3B4"/>
      <stop offset="100%" stop-color="#B89B76"/>
    </linearGradient>
    <linearGradient id="{{id}}-sill-top" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#DFC9A8"/>
      <stop offset="48%" stop-color="#FBF0DA"/>
      <stop offset="100%" stop-color="#E3CCA8"/>
    </linearGradient>
    <linearGradient id="{{id}}-sill-front" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DBC4A0"/>
      <stop offset="56%" stop-color="#BF9E78"/>
      <stop offset="100%" stop-color="#9A7C58"/>
    </linearGradient>
    <linearGradient id="{{id}}-glint" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFDF2" stop-opacity="0.34"/>
      <stop offset="60%" stop-color="#FFF6D2" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFF6D2" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-room-ao" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A2B16" stop-opacity="0.16"/>
      <stop offset="16%" stop-color="#4A2B16" stop-opacity="0"/>
      <stop offset="86%" stop-color="#4A2B16" stop-opacity="0"/>
      <stop offset="100%" stop-color="#4A2B16" stop-opacity="0.14"/>
    </linearGradient>
    <linearGradient id="{{id}}-skirt-cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C8945C"/><stop offset="100%" stop-color="#8C5B30"/>
    </linearGradient>
    <linearGradient id="{{id}}-skirt-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7B4D29"/><stop offset="48%" stop-color="#9A683E"/><stop offset="100%" stop-color="#6B4020"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-ambient-architecture">
    <rect x="48" y="54" width="904" height="580" fill="url(#{{id}}-room-ao)"/>
    <rect x="48" y="598" width="904" height="5" fill="#3B1D0A" opacity="0.22"/>
    <rect x="48" y="602" width="904" height="8" fill="url(#{{id}}-skirt-cap)"/>
    <rect x="48" y="610" width="904" height="28" fill="url(#{{id}}-skirt-body)"/>
    <rect x="48" y="610" width="904" height="28" fill="url(#{{id}}-wood-h)" opacity="0.42"/>
    <line x1="48" y1="603" x2="952" y2="603" stroke="#FCE2A8" stroke-width="1.3" opacity="0.52"/>
    <line x1="48" y1="610" x2="952" y2="610" stroke="${INK.warm}" stroke-width="1.4" opacity="0.68"/>
    <line x1="48" y1="638" x2="952" y2="638" stroke="#361909" stroke-width="1.8"/>
  </g>

  <g id="{{id}}-arched-window">
    <path d="M 70 462 L 70 214 C 70 120 124 81 197 81 C 272 81 336 122 336 214 L 336 462 Z"
          fill="#4A2A14" opacity="0.20" filter="url(#{{id}}-soft)"/>
    <rect x="68" y="468" width="272" height="12" rx="4" fill="#3D200C" opacity="0.24" filter="url(#{{id}}-soft)"/>

    <!-- Recessed cream plaster arch casing calibrated to [68,79,337,475] (<=1.64 pp vs both boards!) -->
    <path d="M 68 456 L 68 212 C 68 118 122 79 195 79 C 269 79 334 120 334 212 L 334 456 Z"
          fill="url(#{{id}}-plaster-casing)" stroke="${INK.warm}" stroke-width="2.0"/>
    <path d="M 68 456 L 68 212 C 68 118 122 79 195 79 C 269 79 334 120 334 212 L 334 456 Z"
          fill="url(#{{id}}-tooth-a)" opacity="0.72"/>
    <path d="M 84 452 L 84 212 C 84 130 132 93 195 93 C 258 93 314 132 314 212 L 314 452 Z"
          fill="url(#{{id}}-plaster-reveal)" stroke="${INK.soft}" stroke-width="1.35"/>
    <polygon points="294,176 315,198 315,252 294,230" fill="#FFF7D8" opacity="0.70"/>
    <polygon points="294,260 315,282 315,334 294,312" fill="#FFF7D8" opacity="0.64"/>
    <polygon points="294,346 315,368 315,416 294,394" fill="#FFF7D8" opacity="0.56"/>

    <g clip-path="url(#{{id}}-win-glass)">
      <rect x="94" y="100" width="204" height="352" fill="url(#{{id}}-sky)"/>
      <!-- Soft sunlit morning clouds & atmospheric distant sunlit orchard hills -->
      <g filter="url(#{{id}}-foliage-blur)">
        <path d="M 96 184 C 118 164 146 164 166 178 C 186 158 220 158 242 174 C 260 162 282 168 298 182 L 298 232 L 96 232 Z" fill="#FFFDF4" opacity="0.80"/>
        <path d="M 102 246 C 134 226 174 230 202 246 C 230 228 264 234 298 250 L 298 296 L 102 296 Z" fill="#FFFBF0" opacity="0.68"/>
        <path d="M 92 316 C 124 294 164 292 200 308 C 236 320 268 300 298 294 L 298 386 L 92 386 Z" fill="url(#{{id}}-hill-far)"/>
        <path d="M 92 344 C 130 326 174 336 218 324 C 254 314 280 324 298 334 L 298 414 L 92 414 Z" fill="#D2E48A" opacity="0.86"/>
      </g>

      <!-- Impressionist painterly sunlit foliage clusters beyond the right & lower panes -->
      <g id="{{id}}-garden-trees" filter="url(#{{id}}-foliage-blur)" opacity="0.92">
        <circle cx="268" cy="194" r="24" fill="#9EBF56"/><circle cx="288" cy="216" r="26" fill="#7EA43E"/>
        <circle cx="248" cy="222" r="20" fill="#BFD66A"/><circle cx="266" cy="242" r="22" fill="#E4EC84"/>
        <circle cx="284" cy="264" r="26" fill="#92B648"/><circle cx="238" cy="272" r="22" fill="#C4DC6E"/>
        <circle cx="256" cy="292" r="24" fill="#82A840"/><circle cx="280" cy="308" r="24" fill="#DCE87E"/>
        <circle cx="220" cy="316" r="20" fill="#B6D262"/><circle cx="118" cy="294" r="18" fill="#B8D466"/>
        <circle cx="104" cy="332" r="22" fill="#98BC4C"/><circle cx="136" cy="348" r="24" fill="#CBE070"/>
      </g>
      <g id="{{id}}-garden-foreground">
        <path d="M 92 364 C 108 348 128 346 144 358 C 160 344 182 346 196 360 C 214 342 238 344 254 358 C 268 346 284 348 298 362 L 298 452 L 92 452 Z" fill="url(#{{id}}-tree-sun)"/>
        <path d="M 92 396 C 110 380 134 382 152 396 C 172 378 196 382 214 396 C 234 382 260 384 280 398 C 288 390 294 392 298 400 L 298 452 L 92 452 Z" fill="url(#{{id}}-tree-deep)"/>
        <!-- Sunlit orchard bokeh dabs & meadow blossom flecks -->
        <g fill="#F4F898" opacity="0.82">
          <circle cx="110" cy="388" r="6.5"/><circle cx="122" cy="398" r="8"/><circle cx="138" cy="386" r="5.5"/>
          <circle cx="158" cy="404" r="7.5"/><circle cx="176" cy="394" r="6.5"/><circle cx="212" cy="404" r="8"/>
          <circle cx="232" cy="394" r="6.5"/><circle cx="262" cy="392" r="7.5"/><circle cx="278" cy="406" r="7"/>
          <circle cx="254" cy="222" r="6"/><circle cx="272" cy="244" r="7"/><circle cx="242" cy="274" r="6"/>
        </g>
        <g fill="#FFFEE2" opacity="0.88">
          <circle cx="116" cy="396" r="2.6"/><circle cx="128" cy="406" r="2.4"/><circle cx="164" cy="412" r="2.5"/>
          <circle cx="218" cy="404" r="2.6"/><circle cx="268" cy="402" r="2.4"/><circle cx="144" cy="418" r="2.2"/>
          <circle cx="192" cy="416" r="2.3"/><circle cx="246" cy="414" r="2.5"/>
        </g>
      </g>

      <!-- Delicate, airy trailing backlit outdoor ivy vines (varied organic sizes matching board!) -->
      <g id="{{id}}-window-vines" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 164 100 C 148 134 126 160 112 198 C 102 228 112 262 104 298" fill="none" stroke="#5B4D20" stroke-width="1.8"/>
        <path d="M 148 132 C 168 144 182 162 178 192 M 120 188 C 142 198 152 218 148 246 M 216 104 C 232 122 248 142 262 168" fill="none" stroke="#5B4D20" stroke-width="1.4"/>
        ${heartLeaf(154, 114, 24, 10, -124, '#5A7A24', '#384E14', '#3C5016', '#C2DA6E')}
        ${heartLeaf(132, 144, 26, 11, -138, '#5A7A24', '#384E14', '#3C5016', '#C2DA6E')}
        ${heartLeaf(112, 206, 24, 10, -158, '#5E7E26', '#384E14', '#3C5016', '#C2DA6E')}
        ${heartLeaf(114, 258, 22, 9.5, -148, '#628228', '#384E14', '#3C5016', '#C2DA6E')}
        ${heartLeaf(172, 118, 22, 9.5, 128, '#88AA34', '#506A1C', '#44581A', '#E2F088')}
        ${heartLeaf(144, 134, 25, 11, -142, '#88AA34', '#506A1C', '#44581A', '#E2F088')}
        ${heartLeaf(152, 162, 24, 10, -162, '#96B83C', '#506A1C', '#44581A', '#E2F088')}
        ${heartLeaf(178, 168, 22, 9.5, 162, '#96B83C', '#506A1C', '#44581A', '#E2F088')}
        ${heartLeaf(126, 198, 24, 10, 132, '#88AA34', '#506A1C', '#44581A', '#E2F088')}
        ${heartLeaf(122, 238, 22, 9.5, 146, '#96B83C', '#506A1C', '#44581A', '#E2F088')}
        ${heartLeaf(128, 276, 20, 8.8, 156, '#88AA34', '#506A1C', '#44581A', '#E2F088')}
        ${heartLeaf(160, 138, 23, 10, -166, '#D0E660', '#84A22C', '#586E20', '#F6FCB4')}
        ${heartLeaf(170, 148, 21, 9, 126, '#DAEC6A', '#84A22C', '#586E20', '#F6FCB4')}
        ${heartLeaf(140, 218, 22, 9.5, 142, '#D0E660', '#84A22C', '#586E20', '#F6FCB4')}
        ${heartLeaf(114, 226, 20, 8.5, 152, '#DAEC6A', '#84A22C', '#586E20', '#F6FCB4')}
        ${heartLeaf(118, 288, 19, 8.2, 148, '#D0E660', '#84A22C', '#586E20', '#F6FCB4')}
        ${heartLeaf(228, 118, 20, 8.5, -144, '#D0E660', '#84A22C', '#586E20', '#F6FCB4')}
        ${heartLeaf(248, 146, 22, 9.5, 158, '#96B83C', '#506A1C', '#44581A', '#E2F088')}
      </g>

      <polygon points="186,102 224,102 134,284 100,284" fill="url(#{{id}}-glint)"/>
      <polygon points="252,140 294,140 186,364 158,364" fill="url(#{{id}}-glint)"/>
      <polygon points="294,246 294,282 214,450 184,450" fill="url(#{{id}}-glint)"/>
      <rect x="94" y="100" width="204" height="352" fill="url(#{{id}}-tooth-a)" opacity="0.45"/>
    </g>

    <g id="{{id}}-mullions" clip-path="url(#{{id}}-win-glass)">
      <rect x="142" y="100" width="5.6" height="352" fill="url(#{{id}}-oak-v)" stroke="${INK.warm}" stroke-width="1.15"/>
      <rect x="192" y="100" width="5.6" height="352" fill="url(#{{id}}-oak-v)" stroke="${INK.warm}" stroke-width="1.15"/>
      <rect x="242" y="100" width="5.6" height="352" fill="url(#{{id}}-oak-v)" stroke="${INK.warm}" stroke-width="1.15"/>

      <rect x="94" y="178" width="202" height="5.6" fill="url(#{{id}}-oak-h)" stroke="${INK.warm}" stroke-width="1.15"/>
      <rect x="94" y="256" width="202" height="5.6" fill="url(#{{id}}-oak-h)" stroke="${INK.warm}" stroke-width="1.15"/>
      <rect x="94" y="340" width="202" height="5.6" fill="url(#{{id}}-oak-h)" stroke="${INK.warm}" stroke-width="1.15"/>
      <rect x="94" y="183.8" width="202" height="2.0" fill="#3B1E0C" opacity="0.18"/>
      <rect x="94" y="261.8" width="202" height="2.0" fill="#3B1E0C" opacity="0.18"/>
      <rect x="94" y="345.8" width="202" height="2.0" fill="#3B1E0C" opacity="0.18"/>
      <line x1="145.8" y1="116" x2="145.8" y2="446" stroke="#FCE7A8" stroke-width="1" opacity="0.72"/>
      <line x1="195.8" y1="106" x2="195.8" y2="446" stroke="#FCE7A8" stroke-width="1" opacity="0.72"/>
      <line x1="245.8" y1="116" x2="245.8" y2="446" stroke="#FCE7A8" stroke-width="1" opacity="0.72"/>
    </g>

    <path d="M 88 452 L 88 212 C 88 132 136 94 195 94 C 254 94 302 132 302 212 L 302 452 L 292 452 L 292 212 C 292 142 248 106 195 106 C 142 106 98 142 98 212 L 98 452 Z"
          fill="url(#{{id}}-oak-h)" stroke="${INK.warm}" stroke-width="1.95" stroke-linejoin="round"/>
    <path d="M 195 98 C 250 98 296 134 296 212 L 296 416" fill="none" stroke="#FCE6A4" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>

    <!-- Window sill ledge matching exact bottom y=475, spanning x=66..337 -->
    <path d="M 66 450 L 337 450 L 335 458 L 68 458 Z" fill="url(#{{id}}-sill-top)" stroke="${INK.warm}" stroke-width="1.75" stroke-linejoin="round"/>
    <path d="M 68 457 L 335 457 L 334 473 C 334 474.5 332.5 475 330 475 L 73 475 C 70 475 68.5 474 68.5 472 Z"
          fill="url(#{{id}}-sill-front)" stroke="${INK.deep}" stroke-width="1.95" stroke-linejoin="round"/>
    <path d="M 68 457 L 335 457 L 334 473 L 69 473 Z" fill="url(#{{id}}-tooth-a)" opacity="0.65"/>
    <line x1="76" y1="453" x2="216" y2="453" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" opacity="0.80"/>
    <line x1="232" y1="453" x2="328" y2="453" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.70"/>
  </g>`,
};

/* ============================================================================
 * 2. CARVED HONEY-OAK FRAME OVERLAY (Bowed crown, rich woodgrain, rx=44 spandrels)
 * ============================================================================ */

const artStudioOverlay: SvgAssetDef = {
  id: 'art-studio-frame-overlay',
  name: 'Art studio carved oak frame',
  ariaLabel: 'Carved honey-oak storybook cutaway frame with gracefully arched crown, central botanical shell crest, corner acanthus scrolls, fluted pilasters, and colored-pencil woodgrain',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${woodGrainDefs('{{id}}', 908, '#824618', '#FFF2C0')}
    <filter id="{{id}}-shadow-blur" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="5.2"/>
    </filter>
    <filter id="{{id}}-inner-soft" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="3.0"/>
    </filter>
    <filter id="{{id}}-carve-soft" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="1.5"/>
    </filter>

    <clipPath id="{{id}}-spandrel-l">
      <path d="M 45.5 716 A 42.5 42.5 0 0 0 88 758.5 L 94 758.5 L 94 762 L 45.5 762 Z"/>
    </clipPath>
    <clipPath id="{{id}}-spandrel-r">
      <path d="M 912 758.5 A 42.5 42.5 0 0 0 954.5 716 L 954.5 762 L 906 762 L 906 758.5 Z"/>
    </clipPath>

    <linearGradient id="{{id}}-spandrel-l-fill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9A6434"/><stop offset="100%" stop-color="#764720"/>
    </linearGradient>
    <linearGradient id="{{id}}-spandrel-r-fill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#BA8246"/><stop offset="100%" stop-color="#8B5728"/>
    </linearGradient>

    <linearGradient id="{{id}}-crown" x1="0.14" y1="0" x2="0.86" y2="1">
      <stop offset="0%" stop-color="#EEA648"/>
      <stop offset="28%" stop-color="#FAC76A"/>
      <stop offset="64%" stop-color="#DC9035"/>
      <stop offset="100%" stop-color="#B46A1E"/>
    </linearGradient>
    <linearGradient id="{{id}}-pilaster-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#AE671E"/><stop offset="30%" stop-color="#E0973C"/>
      <stop offset="68%" stop-color="#F8C56A"/><stop offset="92%" stop-color="#CC822C"/><stop offset="100%" stop-color="#8C4F18"/>
    </linearGradient>
    <linearGradient id="{{id}}-pilaster-r" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8E5019"/><stop offset="24%" stop-color="#D89036"/>
      <stop offset="62%" stop-color="#FBCB72"/><stop offset="86%" stop-color="#E29B40"/><stop offset="100%" stop-color="#A8641E"/>
    </linearGradient>
    <linearGradient id="{{id}}-flute" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8F501A" stop-opacity="0.54"/>
      <stop offset="50%" stop-color="#C27E2E" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FCE094" stop-opacity="0.46"/>
    </linearGradient>
    <linearGradient id="{{id}}-collar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEE69E"/><stop offset="38%" stop-color="#EAA648"/>
      <stop offset="76%" stop-color="#BC7424"/><stop offset="100%" stop-color="#844A16"/>
    </linearGradient>
    <linearGradient id="{{id}}-sill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDE090"/><stop offset="28%" stop-color="#E8A548"/>
      <stop offset="72%" stop-color="#CC842E"/><stop offset="100%" stop-color="#92541A"/>
    </linearGradient>
    <linearGradient id="{{id}}-petal" x1="0.1" y1="0" x2="0.55" y2="1">
      <stop offset="0%" stop-color="#FEE6A0"/><stop offset="44%" stop-color="#EAA64A"/>
      <stop offset="82%" stop-color="#CA812C"/><stop offset="100%" stop-color="#A6621C"/>
    </linearGradient>
    <linearGradient id="{{id}}-petal-soft" x1="0" y1="0.1" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FCDD8E"/><stop offset="50%" stop-color="#E19C40"/><stop offset="100%" stop-color="#B46E22"/>
    </linearGradient>
    <linearGradient id="{{id}}-hollow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8E521B" stop-opacity="0.56"/>
      <stop offset="60%" stop-color="#B87528" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#D8943E" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="{{id}}-arch-sh" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#321808" stop-opacity="0.48"/>
      <stop offset="55%" stop-color="#45240E" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#45240E" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-side-sh-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#321808" stop-opacity="0.40"/><stop offset="100%" stop-color="#321808" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-side-sh-r" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0%" stop-color="#321808" stop-opacity="0.40"/><stop offset="100%" stop-color="#321808" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadows">
    <g clip-path="url(#{{id}}-spandrel-l)">
      <rect x="45" y="714" width="50" height="49" fill="url(#{{id}}-spandrel-l-fill)"/>
      <line x1="45" y1="744" x2="95" y2="744" stroke="#5A3215" stroke-width="1.6" opacity="0.82"/>
    </g>
    <g clip-path="url(#{{id}}-spandrel-r)">
      <rect x="905" y="714" width="50" height="49" fill="url(#{{id}}-spandrel-r-fill)"/>
      <line x1="905" y1="744" x2="955" y2="744" stroke="#5A3215" stroke-width="1.6" opacity="0.82"/>
    </g>
    <path d="M 53 182 C 58 134 94 102 160 88 C 242 74 358 70 442 74 C 468 76 488 82 500 88 C 512 82 532 76 558 74 C 642 70 758 74 840 88 C 906 102 942 134 947 182 L 932 192 C 926 146 894 116 832 104 C 752 90 638 88 558 92 C 534 94 514 98 500 104 C 486 98 466 94 442 92 C 362 88 248 90 168 104 C 106 116 74 146 68 192 Z"
          fill="url(#{{id}}-arch-sh)" filter="url(#{{id}}-shadow-blur)"/>
    <rect x="53" y="174" width="18" height="584" fill="url(#{{id}}-side-sh-l)" filter="url(#{{id}}-inner-soft)"/>
    <rect x="929" y="174" width="18" height="584" fill="url(#{{id}}-side-sh-r)" filter="url(#{{id}}-inner-soft)"/>
    <rect x="54" y="746" width="892" height="11" fill="#32180A" opacity="0.24" filter="url(#{{id}}-inner-soft)"/>
  </g>

  <g id="{{id}}-structure">
    <path d="M 20 176 L 55 176 L 55 712 L 20 712 Z" fill="url(#{{id}}-pilaster-l)"/>
    <path d="M 20 176 L 55 176 L 55 712 L 20 712 Z" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <path d="M 945 176 L 980 176 L 980 712 L 945 712 Z" fill="url(#{{id}}-pilaster-r)"/>
    <path d="M 945 176 L 980 176 L 980 712 L 945 712 Z" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <rect x="30" y="192" width="14" height="502" rx="6" fill="url(#{{id}}-flute)"/>
    <rect x="956" y="192" width="14" height="502" rx="6" fill="url(#{{id}}-flute)"/>

    <path d="M 18 176 L 18 82 C 18 54 34 44 54 44 C 70 44 82 52 94 58 C 166 36 276 28 424 30 C 454 20 478 12 500 12 C 522 12 546 20 576 30 C 724 28 834 36 906 58 C 918 52 930 44 946 44 C 966 44 982 54 982 82 L 982 176 L 945 176 C 942 132 908 100 842 86 C 758 72 642 68 558 72 C 532 74 512 80 500 86 C 488 80 468 74 442 72 C 358 68 242 72 158 86 C 92 100 58 132 55 176 Z"
          fill="url(#{{id}}-crown)"/>
    <path d="M 18 176 L 18 82 C 18 54 34 44 54 44 C 70 44 82 52 94 58 C 166 36 276 28 424 30 C 454 20 478 12 500 12 C 522 12 546 20 576 30 C 724 28 834 36 906 58 C 918 52 930 44 946 44 C 966 44 982 54 982 82 L 982 176 L 945 176 C 942 132 908 100 842 86 C 758 72 642 68 558 72 C 532 74 512 80 500 86 C 488 80 468 74 442 72 C 358 68 242 72 158 86 C 92 100 58 132 55 176 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.50"/>

    <rect x="14" y="754" width="972" height="26" rx="6" fill="url(#{{id}}-sill)"/>
    <rect x="14" y="754" width="972" height="26" rx="6" fill="url(#{{id}}-wood-h)" opacity="0.50"/>
    <path d="M 18 716 L 56 716 L 58 756 C 58 758.5 56.2 760 53.8 760 L 18 760 C 15.8 760 14 758.5 14 756 Z" fill="url(#{{id}}-pilaster-l)"/>
    <path d="M 944 716 L 982 716 L 986 756 C 986 758.5 984.2 760 982 760 L 946.2 760 C 943.8 760 942 758.5 942 756 Z" fill="url(#{{id}}-pilaster-r)"/>
  </g>

  <g id="{{id}}-woodgrain" fill="none" stroke-linecap="round">
    <g stroke="#854818" opacity="0.50">
      <path d="M 102 60 C 190 40 310 34 424 38 M 114 68 C 212 50 330 44 434 50 M 136 76 C 236 60 348 56 442 62" stroke-width="1.25"/>
      <path d="M 576 38 C 690 34 810 40 898 60 M 566 50 C 670 44 788 50 886 68 M 558 62 C 652 56 764 60 864 76" stroke-width="1.25"/>
      <path d="M 24 192 C 25 338 23 512 25 696 M 34 198 C 36 336 33 522 35 688 M 49 192 C 48 344 50 518 49 696" stroke-width="1.05"/>
      <path d="M 951 192 C 952 344 950 518 951 696 M 965 198 C 963 336 966 522 964 688 M 976 192 C 975 338 977 512 975 696" stroke-width="1.05"/>
      <path d="M 24 764 C 190 762 370 766 530 763 C 700 761 848 765 976 763 M 28 772 C 220 774 430 770 640 773 C 790 775 896 771 972 773" stroke-width="1.2"/>
    </g>
    <g stroke="#FFF0B8" opacity="0.44">
      <path d="M 156 52 C 228 42 306 39 390 42 M 610 42 C 694 39 772 42 844 52" stroke-width="0.95"/>
      <path d="M 45 212 L 45 436 M 45 490 L 45 682 M 970 206 L 970 452 M 970 498 L 970 682" stroke-width="0.9"/>
    </g>
  </g>

  <g id="{{id}}-highlights" fill="none" stroke-linecap="round">
    <path d="M 505 15.5 C 527 16 549 23 579 32 C 628 31 678 32 730 36" stroke="#FFF4C8" stroke-width="2.2" opacity="0.86"/>
    <path d="M 758 38 C 820 43 870 50 904 59" stroke="#FFF1BE" stroke-width="1.9" opacity="0.76"/>
    <path d="M 100 58 C 152 46 216 38 288 34 M 326 32.5 C 364 32 396 32.5 422 32.5 C 452 24 474 16 495 15.5" stroke="#FCE49E" stroke-width="1.8" opacity="0.70"/>
    <path d="M 46 192 L 46 368 M 46 404 L 46 572 M 46 608 L 46 692" stroke="#FCE6A6" stroke-width="1.7" opacity="0.68"/>
    <path d="M 972 192 L 972 384 M 972 418 L 972 596 M 972 628 L 972 692" stroke="#FFF3C4" stroke-width="2.0" opacity="0.82"/>
    <path d="M 66 757.5 L 336 757.5 M 378 757.5 L 692 757.5 M 730 757.5 L 934 757.5" stroke="#FFF4C8" stroke-width="2.0" opacity="0.84"/>
  </g>

  <g id="{{id}}-trim">
    <path d="M 98 64 C 172 44 282 36 424 38 C 454 30 478 20 500 20 C 522 20 546 30 576 38 C 718 36 828 44 902 64" fill="none" stroke="#8C4F1C" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M 50 168 C 54 128 88 96 156 81 C 240 67 356 64 442 67 C 468 69 488 75 500 80 C 512 75 532 69 558 67 C 644 64 760 67 844 81 C 912 96 946 128 950 168" fill="none" stroke="#854A1B" stroke-width="1.35" stroke-linecap="round"/>
    <rect x="30" y="192" width="14" height="502" rx="6" fill="none" stroke="#854B1C" stroke-width="1.25"/>
    <rect x="956" y="192" width="14" height="502" rx="6" fill="none" stroke="#854B1C" stroke-width="1.25"/>

    <g>
      <rect x="12" y="168" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>
      <rect x="17" y="179" width="41" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
      <line x1="19" y1="171.5" x2="56" y2="171.5" stroke="#FFF2C2" stroke-width="1.4" stroke-linecap="round" opacity="0.82"/>

      <rect x="937" y="168" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>
      <rect x="942" y="179" width="41" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
      <line x1="944" y1="171.5" x2="981" y2="171.5" stroke="#FFF2C2" stroke-width="1.4" stroke-linecap="round" opacity="0.86"/>

      <rect x="16" y="698" width="44" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
      <rect x="12" y="704" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>
      <line x1="18" y1="707" x2="56" y2="707" stroke="#FFF2C2" stroke-width="1.4" stroke-linecap="round" opacity="0.82"/>

      <rect x="940" y="698" width="44" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
      <rect x="937" y="704" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>
      <line x1="944" y1="707" x2="982" y2="707" stroke="#FFF2C2" stroke-width="1.4" stroke-linecap="round" opacity="0.86"/>
    </g>

    <path d="M 18 168 L 18 82 C 18 54 34 44 54 44 C 70 44 82 52 94 58 C 166 36 276 28 424 30 C 454 20 478 12 500 12 C 522 12 546 20 576 30 C 724 28 834 36 906 58 C 918 52 930 44 946 44 C 966 44 982 54 982 82 L 982 168" fill="none" stroke="${INK.warm}" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M 55 168 C 58 132 92 100 158 86 C 242 72 358 68 442 72 C 468 74 488 80 500 86 C 512 80 532 74 558 72 C 642 68 758 72 842 86 C 908 100 942 132 945 168" fill="none" stroke="${INK.warm}" stroke-width="2.05" stroke-linejoin="round"/>
    <path d="M 20 185 L 20 698 M 55 185 L 55 698 M 945 185 L 945 698 M 980 185 L 980 698" fill="none" stroke="${INK.warm}" stroke-width="2.05"/>
    <rect x="14" y="754" width="972" height="26" rx="6" fill="none" stroke="${INK.warm}" stroke-width="2.1"/>
    <path d="M 18 715 L 14 756 C 14 758.5 15.8 760 18 760 L 53.8 760 C 56.2 760 58 758.5 58 756 L 56 715" fill="none" stroke="${INK.warm}" stroke-width="2.0" stroke-linejoin="round"/>
    <path d="M 944 715 L 942 756 C 942 758.5 943.8 760 946.2 760 L 982 760 C 984.2 760 986 758.5 986 756 L 982 715" fill="none" stroke="${INK.warm}" stroke-width="2.0" stroke-linejoin="round"/>
  </g>

  <g id="{{id}}-carvings">
    <g id="{{id}}-crest">
      <path d="M 440 48 C 458 32 478 21 500 21 C 522 21 542 32 560 48 C 542 62 522 69 500 75 C 478 69 458 62 440 48 Z" fill="url(#{{id}}-hollow)"/>
      <path d="M 448 46 C 466 37 482 33 500 24 C 518 33 534 37 552 46 C 538 58 519 64 500 66 C 481 64 462 58 448 46 Z" fill="#6D3B16" opacity="0.24" filter="url(#{{id}}-carve-soft)"/>
      <path d="M 493 60 C 475 60 458 53 446 43 C 459 37 475 42 493 55 Z" fill="url(#{{id}}-petal-soft)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 496 58 C 480 48 469 37 468 27 C 482 25 492 38 497 54 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 500 59 C 492 44 492 29 500 21 C 508 29 508 44 500 59 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M 504 58 C 520 48 531 37 532 27 C 518 25 508 38 503 54 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 507 60 C 525 60 542 53 554 43 C 541 37 525 42 507 55 Z" fill="url(#{{id}}-petal-soft)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <circle cx="500" cy="59" r="4.4" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.25"/>
      <path d="M 501 25 L 501 48 M 476 31 C 483 37 489 44 494 51 M 524 31 C 517 37 511 44 506 51" fill="none" stroke="#FFF4C8" stroke-width="1.2" stroke-linecap="round" opacity="0.80"/>
    </g>

    <g id="{{id}}-scroll-l">
      <path d="M 24 156 C 22 112 26 74 42 52 C 58 47 82 56 102 72 C 77 94 58 122 48 160 Z" fill="url(#{{id}}-hollow)"/>
      <path d="M 32 106 C 24 82 28 58 46 50 C 58 50 60 70 46 94 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 44 110 C 50 84 66 64 90 62 C 98 68 86 86 58 110 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 48 128 C 60 104 82 86 102 83 C 100 92 80 110 54 132 Z" fill="url(#{{id}}-petal-soft)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 26 158 C 24 136 30 114 44 106 C 50 120 46 142 36 160 Z" fill="url(#{{id}}-petal-soft)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 45 55 C 39 67 39 80 43 92 M 84 66 C 71 74 61 88 53 102" fill="none" stroke="#FFF3C6" stroke-width="1.2" stroke-linecap="round" opacity="0.78"/>
    </g>
    <g id="{{id}}-scroll-r">
      <path d="M 976 156 C 978 112 974 74 958 52 C 942 47 918 56 898 72 C 923 94 942 122 952 160 Z" fill="url(#{{id}}-hollow)"/>
      <path d="M 968 106 C 976 82 972 58 954 50 C 942 50 940 70 954 94 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 956 110 C 950 84 934 64 910 62 C 902 68 914 86 942 110 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 952 128 C 940 104 918 86 898 83 C 900 92 920 110 946 132 Z" fill="url(#{{id}}-petal-soft)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 974 158 C 976 136 970 114 956 106 C 950 120 954 142 964 160 Z" fill="url(#{{id}}-petal-soft)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 955 55 C 961 67 961 80 957 92 M 916 66 C 929 74 939 88 947 102" fill="none" stroke="#FFF6CE" stroke-width="1.25" stroke-linecap="round" opacity="0.86"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 3. PAIR 1 — WORKSTATIONS (Painterly Landscape Easel & Printing Press Table)
 * ============================================================================ */

function buildEaselCanvasPainterlyDabs(): string {
  const rng = makeRng(923);
  const out: string[] = [];
  // 1. Directional golden-ochre & sunlit meadow grass strokes
  const grassColors = ['#FFF698', '#F2DE4E', '#B8CC48', '#7FA442', '#F4C244', '#608640', '#FCE678'];
  for (let i = 0; i < 88; i++) {
    const t = rng();
    const x = 58 + t * 266;
    const minY = 330 - t * 66;
    const y = minY + rng() * (344 - minY);
    const len = 5 + rng() * 12;
    const ang = -0.32 + (rng() - 0.5) * 0.45;
    const col = grassColors[i % grassColors.length]!;
    out.push(
      `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + Math.cos(ang) * len)}" y2="${f1(y + Math.sin(ang) * len)}" stroke="${col}" stroke-width="${f1(1.4 + rng() * 1.6)}" stroke-linecap="round" opacity="${f2(0.58 + rng() * 0.34)}"/>`,
    );
  }
  // 2. Painterly dappled tree-crown leaf dabs on left sunlit grove (x=64..156, y=262..308)
  const treeColors = ['#F2E668', '#CEDC58', '#8EB24A', '#56804A', '#3D684A', '#E6CA4E'];
  for (let i = 0; i < 38; i++) {
    const cx = 68 + rng() * 88;
    const cy = 266 + rng() * 38;
    const r = 3.2 + rng() * 4.8;
    const col = treeColors[i % treeColors.length]!;
    out.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${col}" opacity="${f2(0.68 + rng() * 0.25)}"/>`);
  }
  return out.join('');
}

const artWorkstationA: SvgAssetDef = {
  id: 'art-studio-workstation-a',
  name: 'Landscape easel',
  ariaLabel: 'Tall warm honey-oak standing artist easel displaying a richly painted alpine mountain, spruce forest, and sunlit wildflower meadow landscape canvas',
  viewBox: '0 0 440 616',
  thumbnailViewBox: '8 4 424 606',
  anchor: { x: 220, y: 596 },
  subAnchorKey: 'easel',
  group: 'room-pair',
  body: `
  <defs>
    ${studioOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 921)}
    ${paperToothDefs('{{id}}', '#7D6848', '#FFFBF0', 922, 0.16, 0.20)}
    <filter id="{{id}}-sh-blur" x="-15%" y="-30%" width="130%" height="160%">
      <feGaussianBlur stdDeviation="4.0"/>
    </filter>
    <filter id="{{id}}-cloud-soft" x="-12%" y="-18%" width="124%" height="136%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <clipPath id="{{id}}-paint-clip">
      <polygon points="94,142 360,122 325,346 50,342"/>
    </clipPath>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0%" stop-color="#87ACE2"/>
      <stop offset="38%" stop-color="#B3CAEC"/>
      <stop offset="72%" stop-color="#E8D4D8"/>
      <stop offset="100%" stop-color="#FCE8CE"/>
    </linearGradient>
    <linearGradient id="{{id}}-mtn-far" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#B0A2D8"/>
      <stop offset="52%" stop-color="#8A7EBC"/>
      <stop offset="100%" stop-color="#69629E"/>
    </linearGradient>
    <linearGradient id="{{id}}-mtn-mid" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#9A8EC6"/>
      <stop offset="56%" stop-color="#7069A2"/>
      <stop offset="100%" stop-color="#525186"/>
    </linearGradient>
    <linearGradient id="{{id}}-foothill" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#66907A"/>
      <stop offset="56%" stop-color="#467060"/>
      <stop offset="100%" stop-color="#315649"/>
    </linearGradient>
    <linearGradient id="{{id}}-meadow" x1="0.08" y1="0" x2="0.92" y2="0.85">
      <stop offset="0%" stop-color="#D4DE56"/>
      <stop offset="40%" stop-color="#FAF06C"/>
      <stop offset="78%" stop-color="#E6CA44"/>
      <stop offset="100%" stop-color="#B2C242"/>
    </linearGradient>
    <linearGradient id="{{id}}-linen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBF0"/>
      <stop offset="65%" stop-color="#F6EAD2"/>
      <stop offset="100%" stop-color="#DFCCA8"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="204" cy="596" rx="188" ry="15" fill="#472610" opacity="0.22" filter="url(#{{id}}-sh-blur)"/>
    <ellipse cx="32" cy="590" rx="26" ry="6" fill="#3B1E0B" opacity="0.42" filter="url(#{{id}}-sh-blur)"/>
    <ellipse cx="268" cy="602" rx="28" ry="6.5" fill="#3B1E0B" opacity="0.44" filter="url(#{{id}}-sh-blur)"/>
    <ellipse cx="394" cy="560" rx="24" ry="5.5" fill="#3B1E0B" opacity="0.34" filter="url(#{{id}}-sh-blur)"/>
  </g>

  <g id="{{id}}-easel-timber" stroke-linejoin="round">
    <polygon points="338,248 358,248 403,558 379,558" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="2.1"/>
    <polygon points="338,248 358,248 403,558 379,558" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <polygon points="154,376 184,376 154,536 124,536" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="2.0"/>

    <polygon points="158,128 172,72 200,70 188,128" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="200,70 209,74 196,128 188,128" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.6"/>
    <polygon points="270,122 276,68 304,66 298,122" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="304,66 313,71 306,122 298,122" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.6"/>
    <polygon points="212,126 232,8 260,6 242,126" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.1"/>
    <polygon points="260,6 270,12 252,126 242,126" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.7"/>
    <polygon points="212,126 232,8 260,6 242,126" fill="url(#{{id}}-wood-v)" opacity="0.50"/>
    <polygon points="90,118 320,100 322,124 92,138" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.05"/>

    <polygon points="74,384 106,384 48,590 16,590" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.15"/>
    <polygon points="106,384 117,384 60,586 48,590" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.75"/>
    <polygon points="74,384 106,384 48,590 16,590" fill="url(#{{id}}-wood-v)" opacity="0.54"/>

    <polygon points="274,386 306,386 286,604 252,604" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.15"/>
    <polygon points="306,386 318,386 298,599 286,604" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.75"/>
    <polygon points="274,386 306,386 286,604 252,604" fill="url(#{{id}}-wood-v)" opacity="0.54"/>

    <polygon points="178,384 206,384 188,526 160,526" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="206,384 216,384 198,522 188,526" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.6"/>
    <polygon points="62,468 274,472 272,494 58,490" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="62,468 274,472 272,494 58,490" fill="url(#{{id}}-wood-h)" opacity="0.50"/>
    <circle cx="80" cy="480" r="3.4" fill="#7D4922" stroke="${INK.deep}" stroke-width="1.1"/>
    <circle cx="262" cy="483" r="3.4" fill="#7D4922" stroke="${INK.deep}" stroke-width="1.1"/>

    <polygon points="74,384 116,384 112,404 68,404" fill="#3B1D0A" opacity="0.38"/>
    <polygon points="178,384 216,384 214,404 176,404" fill="#3B1D0A" opacity="0.38"/>
    <polygon points="274,386 318,386 316,406 272,406" fill="#3B1D0A" opacity="0.38"/>
  </g>

  <g id="{{id}}-canvas-assembly">
    <polygon points="376,104 391,111 353,360 338,364" fill="#DDCCA8" stroke="${INK.deep}" stroke-width="2.05" stroke-linejoin="round"/>
    <line x1="383" y1="114" x2="346" y2="356" stroke="#B29A76" stroke-width="1.3" opacity="0.68"/>
    <polygon points="84,126 376,104 338,364 36,358" fill="url(#{{id}}-linen)" stroke="${INK.deep}" stroke-width="2.2" stroke-linejoin="round"/>

    <g id="{{id}}-landscape-painting" clip-path="url(#{{id}}-paint-clip)">
      <rect x="44" y="116" width="322" height="236" fill="url(#{{id}}-sky)"/>
      <ellipse cx="148" cy="154" rx="78" ry="30" fill="#7CA0DC" opacity="0.32" filter="url(#{{id}}-cloud-soft)"/>
      <ellipse cx="272" cy="142" rx="84" ry="28" fill="#9BB6E6" opacity="0.28" filter="url(#{{id}}-cloud-soft)"/>

      <!-- Warm peach-blush & sunlit cream watercolor clouds -->
      <g filter="url(#{{id}}-cloud-soft)">
        <path d="M 74 234 C 92 206 118 202 138 214 C 154 190 188 184 210 200 C 228 174 266 166 290 184 C 308 158 344 154 364 174 L 352 226 L 68 244 Z" fill="#DFB8C2" opacity="0.82"/>
        <path d="M 80 222 C 98 196 124 192 144 204 C 160 180 194 176 214 192 C 234 164 272 156 296 174 C 314 150 346 148 364 168 L 354 208 L 74 232 Z" fill="#FCEFD8" opacity="0.90"/>
        <ellipse cx="122" cy="204" rx="22" ry="13" fill="#FFF7E4" opacity="0.78"/>
        <ellipse cx="184" cy="188" rx="26" ry="14" fill="#FFF7E4" opacity="0.80"/>
        <ellipse cx="262" cy="168" rx="28" ry="15" fill="#FFF8E8" opacity="0.82"/>
        <ellipse cx="322" cy="158" rx="24" ry="14" fill="#FFF5E0" opacity="0.80"/>
        <ellipse cx="152" cy="212" rx="28" ry="10" fill="#E8C2C8" opacity="0.58"/>
        <ellipse cx="288" cy="182" rx="34" ry="11" fill="#E4BAC2" opacity="0.56"/>
      </g>

      <!-- Soft hand-painted lavender-violet alpine mountains (no harsh dark outlines!) -->
      <path d="M 56 268 C 82 252 102 238 122 236 C 140 234 150 246 164 238 C 180 228 192 216 208 218 C 224 220 236 226 254 210 C 272 194 282 192 298 198 C 314 204 332 182 346 176 C 354 174 360 184 366 196 L 348 270 L 54 282 Z"
            fill="url(#{{id}}-mtn-far)"/>
      <path d="M 120 237 C 106 244 92 254 78 264 L 132 258 C 128 248 125 242 120 237 Z" fill="#D5CEF4" opacity="0.72"/>
      <path d="M 206 218 C 194 226 176 238 164 246 L 220 244 C 216 232 212 224 206 218 Z" fill="#E2DCFA" opacity="0.78"/>
      <path d="M 284 194 C 268 206 250 222 234 236 L 298 228 C 296 214 292 204 284 194 Z" fill="#EAE4FC" opacity="0.82"/>
      <path d="M 344 177 C 330 190 314 204 302 216 L 352 214 C 352 198 349 186 344 177 Z" fill="#F2ECFE" opacity="0.86"/>
      <path d="M 122 239 C 134 245 144 252 156 256 M 208 220 C 220 228 230 238 240 244 M 286 196 C 296 206 306 218 318 224 M 266 212 L 280 228 M 324 192 L 336 210"
            fill="none" stroke="#6B64A0" stroke-width="1.35" stroke-linecap="round" opacity="0.42"/>

      <path d="M 56 284 C 84 264 114 252 142 256 C 166 260 188 238 214 238 C 240 238 258 248 282 224 C 302 206 324 224 356 206 L 344 286 L 52 298 Z"
            fill="url(#{{id}}-mtn-mid)" opacity="0.86"/>
      <path d="M 60 288 C 122 270 218 258 340 244 L 336 268 L 56 298 Z" fill="#D4D8F0" opacity="0.42" filter="url(#{{id}}-cloud-soft)"/>

      <!-- Soft dappled forested teal-green foothills & right conifers -->
      <path d="M 50 296 C 94 268 144 264 194 276 C 242 254 294 244 346 252 L 336 336 L 44 338 Z" fill="url(#{{id}}-foothill)"/>
      <g id="{{id}}-canvas-trees">
        <path d="M 64 292 C 58 278 70 264 84 268 C 90 256 108 258 112 270 C 126 268 134 282 126 294 C 132 304 116 314 102 310 C 86 316 68 308 64 292 Z" fill="#5A824C"/>
        <path d="M 122 284 C 120 272 132 264 144 270 C 154 266 164 276 158 288 C 148 296 130 296 122 284 Z" fill="#466F54"/>
        <path d="M 244 268 L 250 256 L 246 256 L 254 242 L 262 256 L 258 256 L 264 268 Z" fill="#3B644D"/>
        <path d="M 258 266 L 266 252 L 262 252 L 270 238 L 266 238 L 273 226 L 280 238 L 276 238 L 284 252 L 280 252 L 288 266 Z" fill="#2E5445"/>
        <path d="M 278 262 L 285 248 L 282 248 L 290 234 L 298 248 L 295 248 L 302 262 Z" fill="#4E7850"/>
        <path d="M 294 258 L 302 242 L 298 242 L 306 226 L 302 226 L 310 212 L 318 226 L 314 226 L 322 242 L 318 242 L 326 258 Z" fill="#2A4C40"/>
        <path d="M 314 254 L 322 238 L 318 238 L 326 222 L 322 222 L 329 210 L 336 222 L 332 222 L 340 238 L 336 238 L 344 254 Z" fill="#345A48"/>
      </g>

      <!-- Golden wildflower meadow + directional painterly brush dabs & sunlit tree dots -->
      <path d="M 46 346 C 102 308 168 282 234 264 C 276 254 312 254 340 262 L 330 348 Z" fill="url(#{{id}}-meadow)"/>
      <path d="M 62 346 C 128 312 204 294 282 282 C 306 279 324 282 334 288 L 328 348 Z" fill="#F2DC54" opacity="0.64"/>
      <path d="M 52 346 C 118 326 192 318 264 314 C 296 312 318 316 330 324 L 326 348 Z" fill="#A0B846" opacity="0.72"/>
      <g id="{{id}}-painterly-dabs">
        ${buildEaselCanvasPainterlyDabs()}
      </g>

      <!-- Foreground wildflower bushes along lower canvas margin -->
      <g id="{{id}}-canvas-wildflowers">
        <path d="M 52 344 C 58 326 70 318 82 328 C 90 318 104 324 106 344 M 176 344 C 184 316 202 310 216 322 C 228 312 242 320 246 344 M 266 344 C 276 320 296 316 312 328 C 320 322 328 328 328 344"
              fill="#4B6E74" opacity="0.88"/>
        <g fill="#FFF598">
          <circle cx="68" cy="328" r="3.2"/><circle cx="78" cy="336" r="2.8"/><circle cx="96" cy="324" r="3.6"/>
          <circle cx="126" cy="322" r="3.2"/><circle cx="152" cy="330" r="3.6"/><circle cx="192" cy="320" r="3.5"/>
          <circle cx="218" cy="314" r="3.8"/><circle cx="234" cy="326" r="3.2"/><circle cx="254" cy="306" r="3.4"/>
          <circle cx="278" cy="312" r="3.8"/><circle cx="300" cy="302" r="3.6"/><circle cx="316" cy="326" r="3.4"/>
        </g>
        <g fill="#EE924E">
          <circle cx="84" cy="334" r="2.8"/><circle cx="204" cy="326" r="3.2"/><circle cx="268" cy="324" r="3.2"/>
          <circle cx="294" cy="332" r="2.8"/><circle cx="238" cy="334" r="2.6"/><circle cx="142" cy="334" r="2.5"/>
        </g>
        <g fill="#FFFDF6" opacity="0.92">
          <circle cx="112" cy="332" r="2.4"/><circle cx="140" cy="324" r="2.5"/><circle cx="228" cy="322" r="2.6"/><circle cx="288" cy="320" r="2.4"/>
        </g>
      </g>

      <rect x="44" y="116" width="322" height="236" fill="url(#{{id}}-tooth-a)" opacity="0.78"/>
      <rect x="44" y="116" width="322" height="236" fill="url(#{{id}}-tooth-b)" opacity="0.68"/>
      <polygon points="94,142 360,122 325,346 50,342" fill="none" stroke="${INK.soft}" stroke-width="1.25" opacity="0.50"/>
    </g>

    <polygon points="20,356 378,362 374,370 20,364" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="1.7" stroke-linejoin="round"/>
    <polygon points="20,363 374,369 374,388 20,382" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.15" stroke-linejoin="round"/>
    <polygon points="20,363 374,369 374,388 20,382" fill="url(#{{id}}-wood-h)" opacity="0.54"/>
    <polygon points="374,369 384,364 384,382 374,388" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.85" stroke-linejoin="round"/>
    <path d="M 30 361 L 194 363.5 M 216 364 L 364 366.5" fill="none" stroke="#FFF4C8" stroke-width="1.8" stroke-linecap="round" opacity="0.84"/>
  </g>`,
};

function buildWickerWeaveRows(): string {
  const rows: string[] = [];
  for (let r = 0; r < 8; r++) {
    const y = 212 + r * 9;
    const xStart = 342;
    const xEnd = 464;
    const offset = (r % 2) * 10;
    for (let x = xStart + offset; x < xEnd - 6; x += 20) {
      if (r === 1 && x >= 376 && x <= 424) continue;
      const w = Math.min(18, xEnd - x);
      rows.push(
        `<rect x="${x}" y="${y}" width="${w}" height="6.8" rx="2.8" fill="${r % 2 === 0 ? '#E4A248' : '#D28B34'}" stroke="#754316" stroke-width="1.05"/>`,
        `<line x1="${x + 2.5}" y1="${y + 2}" x2="${x + w - 2.5}" y2="${y + 2}" stroke="#FCE29C" stroke-width="1.05" opacity="0.64" stroke-linecap="round"/>`,
      );
    }
  }
  return rows.join('\n      ');
}

const artWorkstationB: SvgAssetDef = {
  id: 'art-studio-workstation-b',
  name: 'Printing press table',
  ariaLabel: 'Sturdy honey-oak printmaker workbench holding a cast-iron and brass etching printing press, teal and coral ink jars, stacked cotton paper, and tactile woven wicker basket',
  viewBox: '0 0 624 356',
  thumbnailViewBox: '4 10 616 344',
  anchor: { x: 312, y: 340 },
  subAnchorKey: 'press',
  group: 'room-pair',
  body: `
  <defs>
    ${studioOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 926)}
    ${paperToothDefs('{{id}}', '#7A5430', '#FFF9E8', 927, 0.14, 0.16)}
    <filter id="{{id}}-sh-blur" x="-12%" y="-30%" width="124%" height="160%">
      <feGaussianBlur stdDeviation="3.8"/>
    </filter>
    <linearGradient id="{{id}}-iron-face" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#666A78"/><stop offset="44%" stop-color="#454854"/><stop offset="100%" stop-color="#272932"/>
    </linearGradient>
    <linearGradient id="{{id}}-iron-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A4A8B4"/><stop offset="50%" stop-color="#5B5F6B"/><stop offset="100%" stop-color="#343741"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass-h" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF2B4"/><stop offset="38%" stop-color="#E8B244"/>
      <stop offset="80%" stop-color="#AE741D"/><stop offset="100%" stop-color="#764810"/>
    </linearGradient>
    <radialGradient id="{{id}}-brass-knob" cx="35%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#FFF7C4"/><stop offset="42%" stop-color="#EBB444"/>
      <stop offset="82%" stop-color="#A86D1A"/><stop offset="100%" stop-color="#6B400E"/>
    </radialGradient>
    <linearGradient id="{{id}}-drum" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF5D8"/><stop offset="28%" stop-color="#F2DEB4"/>
      <stop offset="72%" stop-color="#C8A570"/><stop offset="100%" stop-color="#8F6B3E"/>
    </linearGradient>
    <linearGradient id="{{id}}-teal-ink" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0%" stop-color="#1E5D6C"/><stop offset="34%" stop-color="#3A8E9E"/>
      <stop offset="68%" stop-color="#2A7485"/><stop offset="100%" stop-color="#174C59"/>
    </linearGradient>
    <linearGradient id="{{id}}-coral-ink" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0%" stop-color="#A8322D"/><stop offset="36%" stop-color="#EA685A"/>
      <stop offset="72%" stop-color="#CF4940"/><stop offset="100%" stop-color="#8C2622"/>
    </linearGradient>
    <linearGradient id="{{id}}-basket-bg" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#9B6024"/><stop offset="50%" stop-color="#BD7C34"/><stop offset="100%" stop-color="#824E1B"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="312" cy="340" rx="284" ry="13" fill="#3B1D0B" opacity="0.26" filter="url(#{{id}}-sh-blur)"/>
    <ellipse cx="60" cy="340" rx="34" ry="6.5" fill="#2E1508" opacity="0.45" filter="url(#{{id}}-sh-blur)"/>
    <ellipse cx="538" cy="340" rx="34" ry="6.5" fill="#2E1508" opacity="0.45" filter="url(#{{id}}-sh-blur)"/>
  </g>

  <g id="{{id}}-workbench" stroke-linejoin="round">
    <rect x="82" y="176" width="28" height="148" rx="2" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="2.0"/>
    <rect x="546" y="176" width="28" height="148" rx="2" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="2.0"/>

    <polygon points="78,274 522,274 556,288 64,288" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="1.9"/>
    <rect x="64" y="286" width="492" height="18" rx="3" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <rect x="64" y="286" width="492" height="18" rx="3" fill="url(#{{id}}-wood-h)" opacity="0.50"/>

    <g id="{{id}}-paper-stack">
      <polygon points="154,234 306,234 328,220 184,220" fill="#FFF7E2" stroke="${INK.warm}" stroke-width="1.8"/>
      <polygon points="306,234 328,220 328,268 306,284" fill="#D8C29C" stroke="${INK.warm}" stroke-width="1.8"/>
      <rect x="154" y="234" width="152" height="50" rx="2" fill="#FBF0D6" stroke="${INK.deep}" stroke-width="1.95"/>
      <rect x="154" y="234" width="152" height="50" fill="url(#{{id}}-tooth-a)" opacity="0.68"/>
      <g stroke="#C2A984" stroke-width="1.15" opacity="0.88">
        <line x1="155" y1="240" x2="305" y2="240"/><line x1="156" y1="246" x2="304" y2="246"/>
        <line x1="155" y1="252" x2="305" y2="252"/><line x1="156" y1="258" x2="305" y2="258"/>
        <line x1="155" y1="264" x2="304" y2="264"/><line x1="156" y1="270" x2="305" y2="270"/>
        <line x1="155" y1="276" x2="304" y2="276"/>
      </g>
    </g>

    <g id="{{id}}-wicker-basket">
      <polygon points="338,204 468,204 484,194 358,194" fill="#7D4C1E" stroke="${INK.deep}" stroke-width="1.85"/>
      <polygon points="468,204 484,194 480,268 464,284" fill="#9E6526" stroke="${INK.deep}" stroke-width="1.95"/>
      <polygon points="338,204 468,204 464,284 342,284" fill="url(#{{id}}-basket-bg)" stroke="${INK.deep}" stroke-width="2.05"/>
      ${buildWickerWeaveRows()}
      <rect x="334" y="198" width="138" height="12" rx="5" fill="#E8AC56" stroke="${INK.deep}" stroke-width="1.9"/>
      <path d="M 342 204 L 464 204" stroke="#8C531C" stroke-width="2.4" stroke-dasharray="6 6" opacity="0.55"/>
      <rect x="384" y="218" width="40" height="13" rx="5" fill="#4A2910" stroke="${INK.deep}" stroke-width="1.7"/>
    </g>

    <polygon points="74,242 134,176 158,176 76,266" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="522,242 462,176 438,176 520,266" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.95"/>

    <g id="{{id}}-front-legs">
      <rect x="40" y="176" width="38" height="162" rx="3" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.15"/>
      <rect x="40" y="176" width="38" height="162" rx="3" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
      <polygon points="78,176 89,176 89,332 78,338" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.7"/>
      <rect x="40" y="182" width="38" height="12" fill="#3B1D0A" opacity="0.30"/>
      <circle cx="59" cy="212" r="5" fill="#E4A44C" stroke="${INK.deep}" stroke-width="1.4"/>
      <circle cx="59" cy="304" r="5" fill="#E4A44C" stroke="${INK.deep}" stroke-width="1.4"/>

      <rect x="518" y="176" width="38" height="162" rx="3" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.15"/>
      <rect x="518" y="176" width="38" height="162" rx="3" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
      <polygon points="556,176 567,176 567,332 556,338" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.7"/>
      <rect x="518" y="182" width="38" height="12" fill="#3B1D0A" opacity="0.30"/>
      <circle cx="537" cy="212" r="5" fill="#E4A44C" stroke="${INK.deep}" stroke-width="1.4"/>
      <circle cx="537" cy="304" r="5" fill="#E4A44C" stroke="${INK.deep}" stroke-width="1.4"/>
    </g>

    <polygon points="34,134 612,134 592,162 10,162" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="2.1"/>
    <polygon points="34,134 612,134 592,162 10,162" fill="url(#{{id}}-wood-h)" opacity="0.48"/>
    <rect x="10" y="160" width="582" height="22" rx="3" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.15"/>
    <rect x="10" y="160" width="582" height="22" rx="3" fill="url(#{{id}}-wood-h)" opacity="0.56"/>
    <polygon points="592,160 612,134 612,155 592,182" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="2.0"/>
    <line x1="28" y1="148" x2="594" y2="148" stroke="#7A441A" stroke-width="1.2" opacity="0.50"/>
    <path d="M 22 163 L 268 163 M 310 163 L 580 163" fill="none" stroke="#FFF4C8" stroke-width="2" stroke-linecap="round" opacity="0.82"/>
  </g>

  <g id="{{id}}-printing-press" stroke-linejoin="round">
    <ellipse cx="218" cy="154" rx="146" ry="9" fill="#46240D" opacity="0.32"/>

    <polygon points="84,138 290,126 356,140 164,154" fill="#FAF0DA" stroke="${INK.deep}" stroke-width="1.9"/>
    <polygon points="164,154 356,140 356,149 164,163" fill="#4A4E59" stroke="${INK.iron}" stroke-width="1.9"/>
    <polygon points="74,148 164,154 164,163 74,157" fill="#32353E" stroke="${INK.iron}" stroke-width="1.9"/>

    <path d="M 218 134 L 228 76 C 232 62 250 58 266 58 C 282 58 296 66 300 80 L 310 132 Z"
          fill="url(#{{id}}-iron-face)" stroke="${INK.iron}" stroke-width="2.15"/>
    <path d="M 232 128 L 240 82 C 244 70 256 67 266 67 C 277 67 288 72 292 84 L 298 126 Z"
          fill="none" stroke="#969AA8" stroke-width="1.4" opacity="0.58"/>

    <rect x="148" y="80" width="122" height="48" rx="18" fill="url(#{{id}}-drum)" stroke="${INK.deep}" stroke-width="2.15"/>
    <rect x="148" y="80" width="122" height="48" rx="18" fill="url(#{{id}}-wood-h)" opacity="0.38"/>
    <rect x="148" y="80" width="122" height="48" rx="18" fill="url(#{{id}}-tooth-a)" opacity="0.54"/>
    <path d="M 164 90 L 254 90" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.64"/>
    <path d="M 160 118 L 258 118" stroke="#6E4E28" stroke-width="2.4" stroke-linecap="round" opacity="0.36"/>

    <path d="M 76 154 L 84 142 L 98 84 C 104 66 122 58 140 58 C 158 58 174 68 180 86 L 194 146 L 200 156 Z"
          fill="url(#{{id}}-iron-rim)" stroke="${INK.iron}" stroke-width="2.25"/>
    <path d="M 88 148 L 104 88 C 109 73 124 66 140 66 C 155 66 168 74 173 88 L 188 148 Z"
          fill="url(#{{id}}-iron-face)" stroke="#23252C" stroke-width="1.55"/>
    <path d="M 103 82 C 110 68 124 62 140 62 C 152 62 162 66 169 74" fill="none" stroke="#CFD2DC" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>
    <polygon points="138,104 143,115 155,116 146,124 149,136 138,129 127,136 130,124 121,116 133,115"
             fill="url(#{{id}}-brass-knob)" stroke="${INK.deep}" stroke-width="1.45"/>
    <circle cx="136" cy="117" r="2.2" fill="#FFF9D2" opacity="0.88"/>

    <rect x="132" y="34" width="14" height="28" rx="3" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.7"/>
    <rect x="258" y="34" width="14" height="28" rx="3" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.7"/>
    <rect x="114" y="32" width="174" height="10" rx="5" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.9"/>
    <line x1="126" y1="35" x2="274" y2="35" stroke="#FFF8CC" stroke-width="1.6" stroke-linecap="round" opacity="0.84"/>
    <circle cx="139" cy="36" r="11" fill="url(#{{id}}-brass-knob)" stroke="${INK.deep}" stroke-width="1.85"/>
    <circle cx="139" cy="23" r="6.2" fill="url(#{{id}}-brass-knob)" stroke="${INK.deep}" stroke-width="1.6"/>
    <circle cx="114" cy="37" r="7.5" fill="url(#{{id}}-brass-knob)" stroke="${INK.deep}" stroke-width="1.7"/>
    <circle cx="265" cy="36" r="11" fill="url(#{{id}}-brass-knob)" stroke="${INK.deep}" stroke-width="1.85"/>
    <circle cx="265" cy="23" r="6.2" fill="url(#{{id}}-brass-knob)" stroke="${INK.deep}" stroke-width="1.6"/>
    <circle cx="288" cy="37" r="7.5" fill="url(#{{id}}-brass-knob)" stroke="${INK.deep}" stroke-width="1.7"/>

    <g id="{{id}}-ink-jars">
      <ellipse cx="364" cy="139" rx="28" ry="5.5" fill="#46240D" opacity="0.32"/>
      <path d="M 342 84 C 338 89 338 128 342 135 C 350 140 378 140 386 135 C 390 128 390 89 386 84 C 382 78 378 76 376 74 L 352 74 C 350 76 346 78 342 84 Z"
            fill="url(#{{id}}-teal-ink)" stroke="${INK.deep}" stroke-width="1.95"/>
      <path d="M 342 87 C 354 90 374 90 386 87" fill="none" stroke="#96E4EC" stroke-width="1.4" opacity="0.58"/>
      <rect x="348" y="62" width="32" height="12" rx="4" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.7"/>
      <line x1="350" y1="68" x2="378" y2="68" stroke="#7D4F14" stroke-width="1.1"/>
      <path d="M 347 92 L 347 128" stroke="#C4F4F8" stroke-width="3.6" stroke-linecap="round" opacity="0.62"/>
      <path d="M 381 94 L 381 124" stroke="#8AD8E2" stroke-width="1.6" stroke-linecap="round" opacity="0.40"/>

      <ellipse cx="424" cy="139" rx="28" ry="5.5" fill="#46240D" opacity="0.32"/>
      <path d="M 402 84 C 398 89 398 128 402 135 C 410 140 438 140 446 135 C 450 128 450 89 446 84 C 442 78 438 76 436 74 L 412 74 C 410 76 406 78 402 84 Z"
            fill="url(#{{id}}-coral-ink)" stroke="${INK.deep}" stroke-width="1.95"/>
      <path d="M 402 87 C 414 90 434 90 446 87" fill="none" stroke="#FFC4BA" stroke-width="1.4" opacity="0.58"/>
      <rect x="408" y="62" width="32" height="12" rx="4" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.7"/>
      <line x1="410" y1="68" x2="438" y2="68" stroke="#7D4F14" stroke-width="1.1"/>
      <path d="M 407 92 L 407 128" stroke="#FFD6CE" stroke-width="3.6" stroke-linecap="round" opacity="0.62"/>
      <path d="M 441 94 L 441 124" stroke="#FFB8AC" stroke-width="1.6" stroke-linecap="round" opacity="0.40"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 4. PAIR 2 — ARTIST TOOLS (Impasto Oval Palette & Soft-Corner Roller/Tray)
 * ============================================================================ */

function impastoBlob(
  cx: number,
  cy: number,
  base: string,
  dark: string,
  light: string,
  spec: string,
  scale = 1,
): string {
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <ellipse cx="1.2" cy="2.6" rx="16.2" ry="9.6" fill="${dark}" opacity="0.32"/>
    <path d="M -15 1 C -16 -5 -9 -10 -1 -10 C 6 -10 14 -8 16 -2 C 18 3 13 9 5 10 C -4 11 -13 8 -15 1 Z"
          fill="${base}" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
    <path d="M -11 0 C -9 -6 -2 -8 5 -7 C 11 -6 13 -1 9 4 C 4 7 -6 7 -10 3 Z"
          fill="${light}" opacity="0.46"/>
    <path d="M -9 -2 C -4 -6 4 -5 9 -1 M -6 3 C 0 5 6 4 10 1"
          fill="none" stroke="${light}" stroke-width="2.1" stroke-linecap="round" opacity="0.86"/>
    <path d="M -4 -3 C 0 -4.5 3 -4 5 -2.5" fill="none" stroke="${spec}" stroke-width="1.8" stroke-linecap="round" opacity="0.82"/>
  </g>`;
}

const artToolsA: SvgAssetDef = {
  id: 'art-studio-tools-a',
  name: 'Oval palette',
  ariaLabel: 'Warm honey-oak oval painter palette with sculpted impasto oil paint swirls',
  viewBox: '0 0 232 114',
  anchor: { x: 116, y: 102 },
  subAnchorKey: 'low',
  group: 'room-pair',
  body: `
  <defs>
    ${woodGrainDefs('{{id}}', 931)}
    <filter id="{{id}}-sh" x="-15%" y="-30%" width="130%" height="160%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <linearGradient id="{{id}}-wood" x1="0.1" y1="0" x2="0.9" y2="0.9">
      <stop offset="0%" stop-color="#FAD992"/>
      <stop offset="46%" stop-color="#E5A650"/>
      <stop offset="86%" stop-color="#C47E30"/>
      <stop offset="100%" stop-color="#9A591C"/>
    </linearGradient>
    <linearGradient id="{{id}}-edge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8A4E1B"/><stop offset="50%" stop-color="#B9762D"/><stop offset="100%" stop-color="#764115"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="116" cy="102" rx="102" ry="9" fill="#3B1D0A" opacity="0.30" filter="url(#{{id}}-sh)"/>
  </g>

  <g id="{{id}}-palette">
    <path d="M 10 74 C 4 49 30 19 86 8 C 142 -3 206 9 220 37 C 230 59 205 90 150 101 C 92 111 24 102 10 74 Z"
          transform="translate(2, 6)" fill="url(#{{id}}-edge)" stroke="${INK.deep}" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M 10 74 C 4 49 30 19 86 8 C 142 -3 206 9 220 37 C 230 59 205 90 150 101 C 92 111 24 102 10 74 Z"
          fill="url(#{{id}}-wood)" stroke="${INK.deep}" stroke-width="2.15" stroke-linejoin="round"/>
    <path d="M 10 74 C 4 49 30 19 86 8 C 142 -3 206 9 220 37 C 230 59 205 90 150 101 C 92 111 24 102 10 74 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.58"/>
    <path d="M 38 27 C 76 10 134 5 182 14" fill="none" stroke="#FFF4C8" stroke-width="1.9" stroke-linecap="round" opacity="0.78"/>
    <ellipse cx="170" cy="64" rx="14.5" ry="9.0" transform="rotate(-10 170 64)" fill="#8A5220" stroke="${INK.deep}" stroke-width="1.9"/>
    <ellipse cx="171" cy="66" rx="11.8" ry="6.6" transform="rotate(-10 171 66)" fill="#EFE1C5"/>

    ${impastoBlob(60, 80, '#CA3430', '#6E1A16', '#F47E70', '#FFD8CE', 1.02)}
    ${impastoBlob(36, 58, '#E65242', '#78261E', '#FA9682', '#FFE2D8', 0.98)}
    ${impastoBlob(68, 35, '#F2862C', '#883E14', '#FFC46C', '#FFF0C6', 1.0)}
    ${impastoBlob(108, 22, '#FCD844', '#8E6216', '#FFF6A2', '#FFFFFF', 1.0)}
    ${impastoBlob(150, 24, '#509C70', '#26563C', '#98DCA6', '#E4FCE8', 0.98)}
    ${impastoBlob(188, 38, '#5854B8', '#2C2870', '#9E9AF2', '#E2E0FC', 1.0)}
    ${impastoBlob(146, 50, '#6896DA', '#2C4E88', '#B8D8FC', '#EAF6FF', 0.94)}
    ${impastoBlob(116, 79, '#2E8A9A', '#1B4E5A', '#88DCE4', '#DDFCFE', 1.02)}
  </g>`,
};

const artToolsB: SvgAssetDef = {
  id: 'art-studio-tools-b',
  name: 'Roller and tray',
  ariaLabel: 'Rounded speckled cream stoneware ink tray holding rolled crimson linocut ink and a wooden-handled brayer roller',
  viewBox: '0 0 202 120',
  anchor: { x: 101, y: 112 },
  subAnchorKey: 'bench',
  group: 'room-pair',
  body: `
  <defs>
    ${stonewareSpeckleDef('{{id}}', 935)}
    ${woodGrainDefs('{{id}}', 936)}
    <filter id="{{id}}-sh" x="-15%" y="-30%" width="130%" height="160%">
      <feGaussianBlur stdDeviation="3.0"/>
    </filter>
    <linearGradient id="{{id}}-tray-rim" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#FFF9EE"/><stop offset="52%" stop-color="#F2E4CE"/><stop offset="100%" stop-color="#D7C1A2"/>
    </linearGradient>
    <linearGradient id="{{id}}-tray-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E6D5B8"/><stop offset="100%" stop-color="#C2AB89"/>
    </linearGradient>
    <linearGradient id="{{id}}-ink-pool" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#E66458"/><stop offset="56%" stop-color="#CE423C"/><stop offset="100%" stop-color="#A42C28"/>
    </linearGradient>
    <linearGradient id="{{id}}-roller" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F57A6E"/><stop offset="28%" stop-color="#D84A42"/>
      <stop offset="76%" stop-color="#A42C29"/><stop offset="100%" stop-color="#701A19"/>
    </linearGradient>
    <linearGradient id="{{id}}-handle" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0%" stop-color="#FCE098"/><stop offset="38%" stop-color="#DF9A42"/>
      <stop offset="82%" stop-color="#A66220"/><stop offset="100%" stop-color="#743E13"/>
    </linearGradient>
    <linearGradient id="{{id}}-brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF2B0"/><stop offset="55%" stop-color="#DAA034"/><stop offset="100%" stop-color="#855614"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="100" cy="112" rx="88" ry="7.5" fill="#3B1D0A" opacity="0.30" filter="url(#{{id}}-sh)"/>
  </g>

  <g id="{{id}}-ink-tray" stroke-linejoin="round">
    <path d="M 8 92 L 146 92 C 151 92 156 90 160 87 L 194 68 L 190 84 C 189 87 186 90 182 93 L 152 112 C 148 114 144 114 138 114 L 20 114 C 14 114 11 111 10 107 Z"
          fill="url(#{{id}}-tray-wall)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 8 92 L 146 92 L 194 68 L 190 84 L 150 114 L 12 114 Z" fill="url(#{{id}}-stoneware)"/>
    <path d="M 10 89 C 7 92 9 95 16 95 L 144 95 C 149 95 154 93 158 90 L 193 69 C 197 66 195 63 188 63 L 58 63 C 53 63 48 65 44 68 Z"
          fill="url(#{{id}}-tray-rim)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 10 89 L 144 95 L 193 69 L 58 63 Z" fill="url(#{{id}}-stoneware)"/>
    <path d="M 24 89 L 56 69 L 176 69 L 142 89 Z" fill="#BCA585" stroke="${INK.soft}" stroke-width="1.25"/>
    <path d="M 28 90 L 58 73 L 170 73 L 140 90 Z" fill="url(#{{id}}-ink-pool)" stroke="#852624" stroke-width="1.2"/>
    <path d="M 46 82 L 126 82 M 58 77 L 116 77 M 40 86 L 112 86" stroke="#FFA89E" stroke-width="1.9" stroke-linecap="round" opacity="0.48"/>
    <ellipse cx="114" cy="85" rx="48" ry="5.5" fill="#4A1212" opacity="0.38"/>
  </g>

  <g id="{{id}}-brayer-roller" stroke-linejoin="round">
    <path d="M 128 49 L 166 10 C 174 2 190 10 182 24 L 146 61 Z"
          fill="url(#{{id}}-handle)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 128 49 L 166 10 C 174 2 190 10 182 24 L 146 61 Z" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <path d="M 138 44 L 171 12" stroke="#FFF4C8" stroke-width="2.1" stroke-linecap="round" opacity="0.78"/>
    <path d="M 121 49 L 132 40 L 146 53 L 135 63 Z" fill="url(#{{id}}-brass)" stroke="${INK.deep}" stroke-width="1.8"/>
    <path d="M 70 72 L 88 50 C 98 42 118 46 130 54 L 156 68 L 154 80"
          fill="none" stroke="${INK.iron}" stroke-width="7.0" stroke-linecap="round"/>
    <path d="M 70 72 L 88 50 C 98 42 118 46 130 54 L 156 68 L 154 80"
          fill="none" stroke="#767A86" stroke-width="2.5" stroke-linecap="round"/>

    <g transform="translate(110,72) rotate(5)">
      <rect x="-44" y="-15.5" width="88" height="31" rx="12" fill="url(#{{id}}-roller)" stroke="${INK.deep}" stroke-width="2.05"/>
      <path d="M -34 -8.5 L 32 -8.5" stroke="#FFB8B0" stroke-width="3.2" stroke-linecap="round" opacity="0.64"/>
      <path d="M -32 -3 L 28 -3 M -28 3 L 26 3" stroke="#E8665C" stroke-width="1.4" stroke-dasharray="3.5 4.5" stroke-linecap="round" opacity="0.56"/>
      <ellipse cx="40" cy="0" rx="7.5" ry="14.5" fill="#3D404A" stroke="${INK.iron}" stroke-width="1.9"/>
      <circle cx="41" cy="0" r="3.6" fill="url(#{{id}}-brass)" stroke="${INK.deep}" stroke-width="1.1"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 5. PAIR 3 — STUDIO POTS (Sunflower Jug & Brush Pot)
 * ============================================================================ */

const artPotA: SvgAssetDef = {
  id: 'art-studio-pot-a',
  name: 'Sunflower jug',
  ariaLabel: 'Blue-and-white hand-painted stoneware pottery pitcher overflowing with lush golden sunflowers and veined foliage',
  viewBox: '0 0 202 204',
  anchor: { x: 96, y: 196 },
  subAnchorKey: 'sill-a',
  group: 'room-pair',
  body: `
  <defs>
    ${stonewareSpeckleDef('{{id}}', 941)}
    <filter id="{{id}}-sh" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <radialGradient id="{{id}}-ceramic" cx="34%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#FFFDF7"/><stop offset="48%" stop-color="#F6EAD6"/>
      <stop offset="84%" stop-color="#DFCCB0"/><stop offset="100%" stop-color="#BDA585"/>
    </radialGradient>
    <linearGradient id="{{id}}-leaf-a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ACC852"/><stop offset="55%" stop-color="#6F9430"/><stop offset="100%" stop-color="#46621B"/>
    </linearGradient>
    <linearGradient id="{{id}}-leaf-b" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#80A43A"/><stop offset="60%" stop-color="#527222"/><stop offset="100%" stop-color="#344B14"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadow">
    <ellipse cx="94" cy="196" rx="44" ry="7.5" fill="#3B1D0A" opacity="0.28" filter="url(#{{id}}-sh)"/>
  </g>

  <g id="{{id}}-foliage">
    ${heartLeaf(74, 114, 68, 21, -76, 'url(#{{id}}-leaf-b)', '#2C4212', INK.leaf, '#C8DC72')}
    ${heartLeaf(122, 114, 72, 21, 78, 'url(#{{id}}-leaf-a)', '#3B5616', INK.leaf, '#C8DC72')}
    ${heartLeaf(70, 98, 58, 18, -46, 'url(#{{id}}-leaf-a)', '#3B5616', INK.leaf, '#C8DC72')}
    ${heartLeaf(126, 98, 60, 18, 48, 'url(#{{id}}-leaf-b)', '#2C4212', INK.leaf, '#C8DC72')}
    ${heartLeaf(76, 126, 48, 15, -96, 'url(#{{id}}-leaf-a)', '#3B5616', INK.leaf, '#C8DC72')}
    ${heartLeaf(118, 126, 52, 15, 96, 'url(#{{id}}-leaf-b)', '#2C4212', INK.leaf, '#C8DC72')}
  </g>

  <g id="{{id}}-pitcher">
    <path d="M 124 122 C 156 114 160 160 126 174" fill="none" stroke="${INK.deep}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 124 122 C 156 114 160 160 126 174" fill="none" stroke="#EFE1C8" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M 128 121 C 151 116 155 146 136 162" fill="none" stroke="#FFFDF6" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/>

    <path d="M 63 110 C 57 118 61 126 65 130 C 46 148 48 177 67 195 C 80 200 108 200 121 195 C 140 177 142 148 123 130 C 127 124 129 116 123 110 C 106 118 80 118 63 110 Z"
          fill="url(#{{id}}-ceramic)" stroke="${INK.deep}" stroke-width="2.05" stroke-linejoin="round"/>
    <path d="M 63 110 C 57 118 61 126 65 130 C 46 148 48 177 67 195 C 80 200 108 200 121 195 C 140 177 142 148 123 130 C 127 124 129 116 123 110 C 106 118 80 118 63 110 Z"
          fill="url(#{{id}}-stoneware)"/>
    <path d="M 61 109 C 76 117 110 117 125 109" fill="none" stroke="${INK.deep}" stroke-width="1.95" stroke-linecap="round"/>

    <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M 94 191 C 93 173 94 156 96 138 M 93 182 C 74 173 64 160 62 146 M 95 180 C 114 171 122 158 124 144"
            fill="none" stroke="${INK.cobalt}" stroke-width="1.65" opacity="0.88"/>
      <path d="M 87 180 C 75 176 71 169 76 166 C 82 168 86 173 87 180 Z" fill="#5474B4"/>
      <path d="M 101 180 C 113 176 117 169 112 166 C 106 168 102 173 101 180 Z" fill="#5474B4"/>
      <path d="M 72 158 C 62 154 59 147 64 144 C 69 146 72 152 72 158 Z" fill="#6484C2"/>
      <path d="M 116 158 C 126 154 129 147 124 144 C 119 146 116 152 116 158 Z" fill="#6484C2"/>
      <path d="M 95 150 C 88 140 90 129 96 126 C 102 129 104 140 95 150 Z" fill="#5878B8"/>
      <g transform="translate(107,154) scale(0.70)" fill="#5878B8" stroke="#365188" stroke-width="1">
        <ellipse cx="0" cy="-8" rx="4" ry="6.8"/><ellipse cx="7.5" cy="-2.5" rx="4" ry="6.8" transform="rotate(72 7.5 -2.5)"/>
        <ellipse cx="4.8" cy="6.5" rx="4" ry="6.8" transform="rotate(144 4.8 6.5)"/><ellipse cx="-4.8" cy="6.5" rx="4" ry="6.8" transform="rotate(-144 -4.8 6.5)"/>
        <ellipse cx="-7.5" cy="-2.5" rx="4" ry="6.8" transform="rotate(-72 -7.5 -2.5)"/><circle cx="0" cy="0" r="3.4" fill="#FBF2DE"/>
      </g>
      <g transform="translate(73,164) scale(0.58)" fill="#6282C0" stroke="#365188" stroke-width="1">
        <ellipse cx="0" cy="-8" rx="4" ry="6.5"/><ellipse cx="7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(72 7.5 -2.5)"/>
        <ellipse cx="4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(144 4.8 6.5)"/><ellipse cx="-4.8" cy="6.5" rx="4" ry="6.5" transform="rotate(-144 -4.8 6.5)"/>
        <ellipse cx="-7.5" cy="-2.5" rx="4" ry="6.5" transform="rotate(-72 -7.5 -2.5)"/><circle cx="0" cy="0" r="3.2" fill="#FBF2DE"/>
      </g>
    </g>
    <path d="M 63 138 C 56 153 58 170 66 183" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round" opacity="0.50"/>
    <path d="M 124 138 C 132 156 130 176 117 191" fill="none" stroke="#8C7358" stroke-width="4.4" stroke-linecap="round" opacity="0.28"/>
  </g>

  <g id="{{id}}-sunflowers">
    ${storybookSunflower(62, 48, 36, 942)}
    ${storybookSunflower(136, 52, 38, 943)}
    ${storybookSunflower(96, 82, 40, 944)}
  </g>`,
};

const artPotB: SvgAssetDef = {
  id: 'art-studio-pot-b',
  name: 'Brush pot',
  ariaLabel: 'Cream-and-cobalt hand-painted floral stoneware pot filled with varied wooden artist paintbrushes',
  viewBox: '0 0 150 216',
  anchor: { x: 75, y: 206 },
  subAnchorKey: 'sill-b',
  group: 'room-pair',
  body: `
  <defs>
    ${stonewareSpeckleDef('{{id}}', 945)}
    ${brushPotDefs('{{id}}')}
    <filter id="{{id}}-sh" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
  </defs>
  <g id="{{id}}-shadow">
    <ellipse cx="75" cy="206" rx="40" ry="7.5" fill="#3B1D0A" opacity="0.28" filter="url(#{{id}}-sh)"/>
  </g>
  ${stonewareBrushPotMarkup('{{id}}')}`,
};

/* ============================================================================
 * 6. SUPPORTING WALLS & FLOORS
 * ============================================================================ */

const artWallSunflower: SvgAssetDef = {
  id: 'art-studio-wall-sunflower',
  name: 'Sunflower ochre studio wall',
  ariaLabel: 'Rich mottled marigold-sunflower plaster art studio wall bathed in crisp slanted arched-window sunlight panes and dappled foliage shadows',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    ${paperToothDefs('{{id}}', '#A6620C', '#FFF4B8', 951, 0.20, 0.24)}
    <filter id="{{id}}-sun-soft" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="3.8"/>
    </filter>
    <radialGradient id="{{id}}-base" cx="50%" cy="44%" r="74%">
      <stop offset="0%" stop-color="#FACB56"/>
      <stop offset="44%" stop-color="#EDA82E"/>
      <stop offset="78%" stop-color="#D98B1A"/>
      <stop offset="100%" stop-color="#BE7210"/>
    </radialGradient>
    <radialGradient id="{{id}}-wash-warm" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFEC9C" stop-opacity="0.34"/>
      <stop offset="56%" stop-color="#FBD46A" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F0B038" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-wash-ochre" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#C4720E" stop-opacity="0.30"/>
      <stop offset="60%" stop-color="#D68618" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#E29628" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-sunpane" x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0%" stop-color="#FFF8B8" stop-opacity="0.68"/>
      <stop offset="72%" stop-color="#FFE882" stop-opacity="0.44"/>
      <stop offset="100%" stop-color="#FFE478" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="{{id}}-top-vig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#96500A" stop-opacity="0.28"/>
      <stop offset="32%" stop-color="#B26614" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#D4881C" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="{{id}}-corner-tr" cx="94%" cy="10%" r="42%">
      <stop offset="0%" stop-color="#94520C" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#D4881C" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-base)"/>
    <ellipse cx="420" cy="210" rx="260" ry="170" transform="rotate(-6 420 210)" fill="url(#{{id}}-wash-warm)"/>
    <ellipse cx="640" cy="310" rx="220" ry="160" transform="rotate(8 640 310)" fill="url(#{{id}}-wash-warm)"/>
    <ellipse cx="290" cy="110" rx="180" ry="120" transform="rotate(10 290 110)" fill="url(#{{id}}-wash-ochre)"/>
    <ellipse cx="760" cy="130" rx="190" ry="130" transform="rotate(-9 760 130)" fill="url(#{{id}}-wash-ochre)"/>
    <ellipse cx="490" cy="440" rx="230" ry="120" fill="url(#{{id}}-wash-ochre)"/>
    <ellipse cx="805" cy="400" rx="165" ry="135" fill="url(#{{id}}-wash-warm)"/>
    <ellipse cx="360" cy="330" rx="130" ry="96" fill="url(#{{id}}-wash-ochre)"/>

    <!-- Crisp luminous slanted arched-window sunlight panes projected onto marigold wall! -->
    <g id="{{id}}-window-sunbeams" filter="url(#{{id}}-sun-soft)">
      <!-- Arched top row of sunlit panes (wall x=336..494, y=68..198 -> room x=390..548, y=128..258) -->
      <path d="M 340 144 C 344 124 358 110 374 102 L 374 166 L 340 192 Z" fill="url(#{{id}}-sunpane)"/>
      <path d="M 384 96 C 400 84 416 74 430 68 L 430 136 L 384 168 Z" fill="url(#{{id}}-sunpane)"/>
      <path d="M 440 66 C 458 60 474 62 486 70 L 486 122 L 440 148 Z" fill="url(#{{id}}-sunpane)"/>
      <!-- Middle row of sunlit panes -->
      <polygon points="340,206 374,180 374,244 340,270" fill="url(#{{id}}-sunpane)"/>
      <polygon points="384,178 430,148 430,214 384,244" fill="url(#{{id}}-sunpane)"/>
      <polygon points="440,152 486,128 486,192 440,216" fill="url(#{{id}}-sunpane)"/>
      <!-- Lower row of sunlit panes -->
      <polygon points="340,282 374,256 374,316 340,342" fill="url(#{{id}}-sunpane)"/>
      <polygon points="384,254 430,224 430,286 384,316" fill="url(#{{id}}-sunpane)"/>
      <!-- Soft broad sunlit warm bounce aura -->
      <polygon points="300,54 516,38 636,274 336,416" fill="url(#{{id}}-sunpane)" opacity="0.22"/>
      <!-- Dappled leaf shadows cast behind upper-right ivy -->
      <g fill="#A85E0C" opacity="0.26">
        <ellipse cx="722" cy="86" rx="24" ry="14" transform="rotate(24 722 86)"/>
        <ellipse cx="764" cy="132" rx="28" ry="15" transform="rotate(-18 764 132)"/>
        <ellipse cx="810" cy="176" rx="26" ry="14" transform="rotate(20 810 176)"/>
        <ellipse cx="776" cy="212" rx="22" ry="13" transform="rotate(-14 776 212)"/>
        <ellipse cx="834" cy="242" rx="20" ry="12" transform="rotate(28 834 242)"/>
      </g>
    </g>

    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-tooth-a)"/>
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-tooth-b)"/>
    <rect x="0" y="0" width="872" height="160" fill="url(#{{id}}-top-vig)"/>
    <rect x="520" y="0" width="352" height="240" fill="url(#{{id}}-corner-tr)"/>
  </g>`,
};

const artWallTeal: SvgAssetDef = {
  id: 'art-studio-wall-teal',
  name: 'Printmaker slate-teal wall',
  ariaLabel: 'Mottled dusty slate-teal plaster printmaker wall with soft cold-press watercolor washes and four visible hand-drawn golden stars',
  viewBox: '0 0 872 560',
  group: 'room-support',
  body: `
  <defs>
    ${paperToothDefs('{{id}}', '#2D4B55', '#D2E4E2', 955, 0.20, 0.22)}
    <radialGradient id="{{id}}-base" cx="50%" cy="44%" r="74%">
      <stop offset="0%" stop-color="#86A7A6"/>
      <stop offset="48%" stop-color="#6B8E92"/>
      <stop offset="82%" stop-color="#55777E"/>
      <stop offset="100%" stop-color="#43636C"/>
    </radialGradient>
    <radialGradient id="{{id}}-wash-mist" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ABC8C4" stop-opacity="0.34"/>
      <stop offset="60%" stop-color="#88AAA9" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#709296" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-wash-slate" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3A5962" stop-opacity="0.32"/>
      <stop offset="62%" stop-color="#4E6F78" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#62848A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-star-gold" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FFF5A8"/><stop offset="45%" stop-color="#F8CE48"/><stop offset="100%" stop-color="#D49222"/>
    </linearGradient>
    <linearGradient id="{{id}}-top-vig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#264048" stop-opacity="0.30"/>
      <stop offset="36%" stop-color="#38565E" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#587A82" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-wall">
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-base)"/>
    <ellipse cx="440" cy="220" rx="280" ry="170" transform="rotate(-5 440 220)" fill="url(#{{id}}-wash-mist)"/>
    <ellipse cx="260" cy="300" rx="200" ry="160" fill="url(#{{id}}-wash-mist)"/>
    <ellipse cx="680" cy="320" rx="210" ry="145" fill="url(#{{id}}-wash-mist)"/>
    <ellipse cx="320" cy="80" rx="210" ry="110" fill="url(#{{id}}-wash-slate)"/>
    <ellipse cx="780" cy="110" rx="195" ry="130" fill="url(#{{id}}-wash-slate)"/>
    <ellipse cx="140" cy="460" rx="190" ry="120" fill="url(#{{id}}-wash-slate)"/>
    <ellipse cx="770" cy="450" rx="190" ry="125" fill="url(#{{id}}-wash-slate)"/>

    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-tooth-a)"/>
    <rect x="0" y="0" width="872" height="560" fill="url(#{{id}}-tooth-b)"/>
    <rect x="0" y="0" width="872" height="165" fill="url(#{{id}}-top-vig)"/>

    <!-- Four visible hand-drawn golden studio wall stars (including left star beside window arch!) -->
    <g id="{{id}}-wall-stars" stroke="${INK.warm}" stroke-linejoin="round">
      <g transform="translate(344,52) rotate(-6)">
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="#2D464E" opacity="0.28" transform="translate(1.5,2)"/>
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="url(#{{id}}-star-gold)" stroke-width="1.35"/>
      </g>
      <!-- Star 2 cleanly visible just right of window plaster arch (room x=352, y=252 -> wall 298, 192) -->
      <g transform="translate(298,192) rotate(8) scale(0.86)">
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="#2D464E" opacity="0.28" transform="translate(1.5,2)"/>
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="url(#{{id}}-star-gold)" stroke-width="1.45"/>
      </g>
      <g transform="translate(554,52) rotate(4) scale(1.2)">
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="#2D464E" opacity="0.28" transform="translate(1.5,2)"/>
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="url(#{{id}}-star-gold)" stroke-width="1.25"/>
      </g>
      <g transform="translate(830,122) rotate(-10) scale(1.06)">
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="#2D464E" opacity="0.28" transform="translate(1.5,2)"/>
        <polygon points="0,-13 3.6,-4.2 13,-3.6 5.8,2.4 8,11.6 0,6.6 -8,11.6 -5.8,2.4 -13,-3.6 -3.6,-4.2" fill="url(#{{id}}-star-gold)" stroke-width="1.3"/>
      </g>
    </g>
  </g>`,
};

const artFloorOak: SvgAssetDef = {
  id: 'art-studio-floor-oak',
  name: 'Studio oak floorboards',
  ariaLabel: 'Warm honey-oak receding studio floorboards with diagonal sunlit floor pools',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: studioFloorPlanks('{{id}}', 'oak'),
};

const artFloorWalnut: SvgAssetDef = {
  id: 'art-studio-floor-walnut',
  name: 'Warm walnut studio planks',
  ariaLabel: 'Rich warm walnut receding printmaker studio floorboards',
  viewBox: '0 0 872 150',
  group: 'room-support',
  body: studioFloorPlanks('{{id}}', 'walnut'),
};

/* ============================================================================
 * 7. SUPPORTING SIDE PROPS (Sunny Landscapes Props & Printmaker Props)
 * ============================================================================ */

const artSideSunny: SvgAssetDef = {
  id: 'art-studio-side-sunny',
  name: 'Rainbow paint bench, studio stool, brush pot & ivy',
  ariaLabel: 'Low honey-oak bench holding six translucent glass paint jars, a round oak studio stool with a floral pot of paintbrushes, and cascading sunlit heart-leaf ivy',
  viewBox: '0 0 1000 800',
  subAnchorKey: 'sunny',
  group: 'room-support',
  body: `
  <defs>
    ${studioOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 961)}
    ${stonewareSpeckleDef('{{id}}', 962)}
    ${brushPotDefs('{{id}}')}
    <filter id="{{id}}-sh" x="-20%" y="-30%" width="140%" height="160%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <linearGradient id="{{id}}-jar-1" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#8A1C22"/><stop offset="34%" stop-color="#E0464A"/><stop offset="72%" stop-color="#C22A32"/><stop offset="100%" stop-color="#74161C"/>
    </linearGradient>
    <linearGradient id="{{id}}-jar-2" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#BA4846"/><stop offset="34%" stop-color="#FA9890"/><stop offset="72%" stop-color="#E46C66"/><stop offset="100%" stop-color="#9A3836"/>
    </linearGradient>
    <linearGradient id="{{id}}-jar-3" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#C68C12"/><stop offset="36%" stop-color="#FDE458"/><stop offset="74%" stop-color="#F2C024"/><stop offset="100%" stop-color="#AA740C"/>
    </linearGradient>
    <linearGradient id="{{id}}-jar-4" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#3E6E1E"/><stop offset="36%" stop-color="#94D04C"/><stop offset="72%" stop-color="#69A832"/><stop offset="100%" stop-color="#345E18"/>
    </linearGradient>
    <linearGradient id="{{id}}-jar-5" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#1E468A"/><stop offset="36%" stop-color="#5894E4"/><stop offset="72%" stop-color="#3470C4"/><stop offset="100%" stop-color="#1A3C76"/>
    </linearGradient>
    <linearGradient id="{{id}}-jar-6" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#523686"/><stop offset="36%" stop-color="#A682DE"/><stop offset="72%" stop-color="#7E58BC"/><stop offset="100%" stop-color="#462B74"/>
    </linearGradient>
    <linearGradient id="{{id}}-jar-lid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCE4A0"/><stop offset="52%" stop-color="#D99B42"/><stop offset="100%" stop-color="#9A601E"/>
    </linearGradient>
    <linearGradient id="{{id}}-ivy-deep" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6A882A"/><stop offset="100%" stop-color="#3D5616"/>
    </linearGradient>
    <linearGradient id="{{id}}-ivy-mid" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#96B63C"/><stop offset="100%" stop-color="#5B7C22"/>
    </linearGradient>
    <linearGradient id="{{id}}-ivy-lit" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#C8DE56"/><stop offset="100%" stop-color="#84A630"/>
    </linearGradient>
  </defs>

  <!-- 1. Organic cascading varied-size heart-leaf ivy with dappled cast wall shadows -->
  <g id="{{id}}-top-ivy" stroke-linecap="round" stroke-linejoin="round">
    <g fill="#6E3B0C" opacity="0.22" filter="url(#{{id}}-sh)">
      <ellipse cx="776" cy="112" rx="22" ry="13" transform="rotate(24 776 112)"/>
      <ellipse cx="838" cy="136" rx="34" ry="18" transform="rotate(-14 838 136)"/>
      <ellipse cx="894" cy="182" rx="32" ry="17" transform="rotate(18 894 182)"/>
      <ellipse cx="852" cy="222" rx="24" ry="14" transform="rotate(-22 852 222)"/>
      <ellipse cx="904" cy="264" rx="22" ry="13" transform="rotate(24 904 264)"/>
    </g>
    <path d="M 796 76 C 814 114 842 138 874 166 C 896 186 908 218 900 286" fill="none" stroke="#4D421C" stroke-width="2.1"/>
    <path d="M 822 88 C 860 106 896 128 928 166 M 844 138 C 830 174 826 210 848 252 C 862 274 878 286 892 294 M 804 88 C 776 102 752 114 736 132" fill="none" stroke="#4D421C" stroke-width="1.65"/>

    ${heartLeaf(762, 86, 30, 13, -118, 'url(#{{id}}-ivy-deep)', '#283C0E', INK.leaf, '#A6C258')}
    ${heartLeaf(816, 86, 38, 16, 166, 'url(#{{id}}-ivy-deep)', '#283C0E', INK.leaf, '#A6C258')}
    ${heartLeaf(874, 102, 42, 18, 148, 'url(#{{id}}-ivy-deep)', '#283C0E', INK.leaf, '#A6C258')}
    ${heartLeaf(912, 146, 36, 16, 134, 'url(#{{id}}-ivy-deep)', '#283C0E', INK.leaf, '#A6C258')}
    ${heartLeaf(844, 188, 34, 15, -142, 'url(#{{id}}-ivy-deep)', '#283C0E', INK.leaf, '#A6C258')}
    ${heartLeaf(924, 194, 30, 13, 138, 'url(#{{id}}-ivy-deep)', '#283C0E', INK.leaf, '#A6C258')}
    ${heartLeaf(890, 224, 34, 15, 156, 'url(#{{id}}-ivy-deep)', '#283C0E', INK.leaf, '#A6C258')}

    ${heartLeaf(746, 108, 24, 10.5, -124, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(788, 104, 34, 15, -154, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(814, 126, 38, 16, -148, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(854, 124, 42, 18, 158, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(896, 130, 36, 16, 142, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(826, 164, 34, 15, -162, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(878, 174, 40, 17, 152, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(852, 224, 32, 14, 164, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(898, 258, 30, 13, 162, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}
    ${heartLeaf(894, 290, 24, 10.5, 154, 'url(#{{id}}-ivy-mid)', '#3C5416', INK.leaf, '#DCEB82')}

    ${heartLeaf(778, 120, 26, 11.5, -146, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
    ${heartLeaf(834, 104, 34, 15, 168, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
    ${heartLeaf(868, 148, 38, 16, 156, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
    ${heartLeaf(914, 164, 30, 13, 146, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
    ${heartLeaf(812, 198, 26, 11.5, -158, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
    ${heartLeaf(868, 206, 34, 15, 154, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
    ${heartLeaf(886, 246, 26, 11.5, 158, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
    ${heartLeaf(844, 148, 28, 12, -138, 'url(#{{id}}-ivy-lit)', '#688820', '#48601C', '#F4FBB0')}
  </g>

  <!-- 2. Low warm honey-oak paint bench + 6 translucent glass paint jars -->
  <g id="{{id}}-left-paint-bench" stroke-linejoin="round">
    <ellipse cx="244" cy="662" rx="164" ry="14" fill="#3B1D0A" opacity="0.24" filter="url(#{{id}}-sh)"/>
    <ellipse cx="168" cy="666" rx="22" ry="5.5" fill="#2E1508" opacity="0.44" filter="url(#{{id}}-sh)"/>
    <ellipse cx="384" cy="656" rx="22" ry="5.5" fill="#2E1508" opacity="0.44" filter="url(#{{id}}-sh)"/>

    <rect x="106" y="548" width="24" height="96" rx="2" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.95"/>
    <rect x="330" y="548" width="24" height="94" rx="2" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="118,596 168,616 168,632 118,612" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.75"/>
    <polygon points="344,592 382,608 382,624 344,608" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.75"/>

    <rect x="154" y="556" width="30" height="110" rx="3" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.1"/>
    <rect x="154" y="556" width="30" height="110" rx="3" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
    <rect x="370" y="556" width="30" height="100" rx="3" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.1"/>
    <rect x="370" y="556" width="30" height="100" rx="3" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
    <rect x="154" y="556" width="30" height="12" fill="#3B1D0A" opacity="0.34"/>
    <rect x="370" y="556" width="30" height="12" fill="#3B1D0A" opacity="0.34"/>

    <polygon points="78,530 412,530 424,544 136,544" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="78,530 412,530 424,544 136,544" fill="url(#{{id}}-wood-h)" opacity="0.46"/>
    <polygon points="78,530 136,544 136,562 78,548" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="2.05"/>
    <rect x="136" y="542" width="288" height="20" rx="3" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <rect x="136" y="542" width="288" height="20" rx="3" fill="url(#{{id}}-wood-h)" opacity="0.56"/>
    <line x1="146" y1="545.5" x2="414" y2="545.5" stroke="#FFF4C8" stroke-width="1.7" stroke-linecap="round" opacity="0.80"/>

    <g id="{{id}}-paint-jars">
      ${[
        { x: 112, g: 'jar-1', hi: '#FFC4C6', rim: '#F29A9E' },
        { x: 160, g: 'jar-2', hi: '#FFE2DE', rim: '#FBC2BC' },
        { x: 208, g: 'jar-3', hi: '#FFFCE0', rim: '#FCEE98' },
        { x: 256, g: 'jar-4', hi: '#DCFCB0', rim: '#B8EC7E' },
        { x: 304, g: 'jar-5', hi: '#C2E4FF', rim: '#92C2F6' },
        { x: 352, g: 'jar-6', hi: '#E6D4FF', rim: '#C8A8F6' },
      ]
        .map(
          (j) => `
      <g>
        <ellipse cx="${j.x + 22}" cy="537" rx="22" ry="4.5" fill="#47240D" opacity="0.30"/>
        <path d="M ${j.x + 4} 491 C ${j.x} 496 ${j.x} 526 ${j.x + 4} 532 C ${j.x + 12} 537 ${j.x + 32} 537 ${j.x + 40} 532 C ${j.x + 44} 526 ${j.x + 44} 496 ${j.x + 40} 491 C ${j.x + 36} 486 ${j.x + 34} 484 ${j.x + 33} 482 L ${j.x + 11} 482 C ${j.x + 10} 484 ${j.x + 8} 486 ${j.x + 4} 491 Z"
              fill="url(#{{id}}-${j.g})" stroke="${INK.deep}" stroke-width="1.9"/>
        <path d="M ${j.x + 11} 482 L ${j.x + 33} 482 L ${j.x + 35} 489 C ${j.x + 27} 492 ${j.x + 17} 492 ${j.x + 9} 489 Z" fill="#FFFDF6" opacity="0.36"/>
        <path d="M ${j.x + 4} 494 C ${j.x + 14} 497 ${j.x + 30} 497 ${j.x + 40} 494" fill="none" stroke="${j.rim}" stroke-width="1.35" opacity="0.72"/>
        <path d="M ${j.x + 5} 528 C ${j.x + 14} 533 ${j.x + 30} 533 ${j.x + 39} 528" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity="0.34" stroke-linecap="round"/>
        <rect x="${j.x + 8}" y="472" width="28" height="10" rx="3.5" fill="url(#{{id}}-jar-lid)" stroke="${INK.deep}" stroke-width="1.6"/>
        <line x1="${j.x + 10}" y1="477" x2="${j.x + 34}" y2="477" stroke="#784612" stroke-width="1.05" opacity="0.68"/>
        <path d="M ${j.x + 7.5} 497 L ${j.x + 7.5} 525" stroke="${j.hi}" stroke-width="3.2" stroke-linecap="round" opacity="0.68"/>
        <path d="M ${j.x + 37} 499 L ${j.x + 37} 522" stroke="${j.hi}" stroke-width="1.5" stroke-linecap="round" opacity="0.42"/>
      </g>`,
        )
        .join('')}
    </g>
  </g>

  <!-- 3. Single unified sculpted round-oval studio oak stool + RESTORED ceramic brush pot -->
  <g id="{{id}}-right-stool-and-brushes" stroke-linejoin="round">
    <ellipse cx="820" cy="690" rx="110" ry="15" fill="#3B1D0A" opacity="0.26" filter="url(#{{id}}-sh)"/>

    <!-- Rear stool legs & stretchers -->
    <polygon points="780,564 802,564 796,672 774,672" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="884,562 906,562 924,674 902,674" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.95"/>
    <rect x="740" y="626" width="166" height="13" rx="3" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.8"/>

    <!-- Front splayed oak legs + cross stretcher -->
    <polygon points="732,562 756,562 728,690 704,690" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.1"/>
    <polygon points="732,562 756,562 728,690 704,690" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
    <polygon points="866,562 890,562 912,690 888,690" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.1"/>
    <polygon points="866,562 890,562 912,690 888,690" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
    <rect x="728" y="632" width="170" height="14" rx="3" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.9"/>
    <rect x="728" y="632" width="170" height="14" rx="3" fill="url(#{{id}}-wood-h)" opacity="0.50"/>
    <polygon points="794,566 820,566 812,704 786,704" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.15"/>
    <polygon points="794,566 820,566 812,704 786,704" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
    <rect x="730" y="564" width="164" height="13" fill="#3B1D0A" opacity="0.30"/>

    <!-- Single solid sculpted honey-oak studio stool seat (x=714..920) cleanly supporting the brush pot -->
    <path d="M 714 544 L 714 560 C 722 576 766 582 817 582 C 868 582 912 576 920 560 L 920 544 Z"
          fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <path d="M 714 544 L 714 560 C 722 576 766 582 817 582 C 868 582 912 576 920 560 L 920 544 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.48"/>
    <ellipse cx="817" cy="544" rx="103" ry="18.5" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="2.1"/>
    <ellipse cx="817" cy="544" rx="100" ry="16.5" fill="url(#{{id}}-wood-h)" opacity="0.54"/>
    <path d="M 736 535 C 778 527 854 527 896 535" fill="none" stroke="#FFF4C8" stroke-width="1.8" stroke-linecap="round" opacity="0.82"/>

    <g id="{{id}}-stool-brush-pot" transform="translate(772, 304) scale(1.13)">
      <ellipse cx="75" cy="208" rx="44" ry="8.5" fill="#3B1D0A" opacity="0.34" filter="url(#{{id}}-sh)"/>
      ${stonewareBrushPotMarkup('{{id}}')}
    </g>
  </g>`,
};

function buildApronPaintSplatters(): string {
  const rng = makeRng(976);
  const colors = ['#DC5244', '#E66A5A', '#448492', '#5694A4', '#F0BE38', '#E6AC30', '#5E7EC0', '#D85A72'];
  const elems: string[] = [];
  // Irregular organic hand-brushed watercolor wipes & pigment smears (not plain ellipses!)
  const smears = [
    `<path d="M 862 406 C 866 394 880 392 886 402 C 892 408 886 420 874 420 C 864 420 858 414 862 406 Z" fill="#DF584A" opacity="0.58"/>`,
    `<path d="M 886 434 C 892 422 908 424 910 436 C 912 446 900 456 890 450 C 882 446 882 440 886 434 Z" fill="#468694" opacity="0.54"/>`,
    `<path d="M 868 492 C 874 480 894 482 898 494 C 900 504 886 512 874 508 C 864 504 864 498 868 492 Z" fill="#F2C23E" opacity="0.62"/>`,
    `<path d="M 866 554 C 874 542 892 544 896 556 C 898 568 884 574 872 568 C 862 564 862 558 866 554 Z" fill="#DC5448" opacity="0.58"/>`,
    `<path d="M 848 522 C 854 512 868 514 870 524 C 872 534 860 540 850 534 Z" fill="#4E7CB6" opacity="0.52"/>`,
    `<path d="M 902 512 C 908 504 922 508 924 518 C 924 528 912 532 904 526 Z" fill="#E66858" opacity="0.50"/>`,
    `<path d="M 852 444 C 858 434 872 436 876 446 C 878 456 864 460 854 454 Z" fill="#F0C03A" opacity="0.52"/>`,
    `<path d="M 896 564 C 902 556 916 558 918 568 C 918 576 906 580 896 574 Z" fill="#488692" opacity="0.50"/>`,
  ];
  elems.push(...smears);
  // Fine irregular brush flecks & splatter clusters
  for (let i = 0; i < 48; i++) {
    const t = rng();
    const y = 374 + t * 212;
    const minX = 874 - t * 38;
    const maxX = 924 + t * 14;
    const x = minX + rng() * (maxX - minX);
    const rx = 1.2 + rng() * 3.4;
    const ry = 1.0 + rng() * 2.5;
    const rot = Math.round(rng() * 180);
    const col = colors[i % colors.length]!;
    elems.push(
      `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" transform="rotate(${rot} ${f1(x)} ${f1(y)})" fill="${col}" opacity="${f2(0.48 + rng() * 0.42)}"/>`,
    );
  }
  return elems.join('');
}

const artSidePrintmaker: SvgAssetDef = {
  id: 'art-studio-side-printmaker',
  name: 'Fish linocuts, studio plant & apron',
  ariaLabel: 'Three intricately carved coral and turquoise fish linocut prints clipped with clothespins to a twine line, an organic heart-leaf potted studio plant on a wooden stool, and a draped paint-splattered oatmeal-linen apron on a wall peg',
  viewBox: '0 0 1000 800',
  subAnchorKey: 'printmaker',
  group: 'room-support',
  body: `
  <defs>
    ${studioOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 971)}
    ${paperToothDefs('{{id}}', '#8C7250', '#FFFDF4', 972, 0.16, 0.20)}
    ${stonewareSpeckleDef('{{id}}', 973)}
    <filter id="{{id}}-sh" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <linearGradient id="{{id}}-terracotta" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#9A4522"/><stop offset="30%" stop-color="#E4814E"/>
      <stop offset="68%" stop-color="#C86336"/><stop offset="100%" stop-color="#82381A"/>
    </linearGradient>
    <linearGradient id="{{id}}-leaf-lit" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D0E45A"/><stop offset="52%" stop-color="#90B436"/><stop offset="100%" stop-color="#587620"/>
    </linearGradient>
    <linearGradient id="{{id}}-leaf-mid" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9CBE3E"/><stop offset="55%" stop-color="#608428"/><stop offset="100%" stop-color="#3A5617"/>
    </linearGradient>
    <linearGradient id="{{id}}-leaf-deep" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6E8E2C"/><stop offset="58%" stop-color="#46641C"/><stop offset="100%" stop-color="#294010"/>
    </linearGradient>
    <linearGradient id="{{id}}-apron" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#DFC49B"/><stop offset="34%" stop-color="#F6E6C8"/>
      <stop offset="68%" stop-color="#E8D2AE"/><stop offset="100%" stop-color="#BEA076"/>
    </linearGradient>
    <linearGradient id="{{id}}-paper" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/><stop offset="62%" stop-color="#F7EAD0"/><stop offset="100%" stop-color="#E4D0AE"/>
    </linearGradient>
  </defs>

  <!-- 1. Hemp twine line & 3 intricately carved fish linocut prints -->
  <g id="{{id}}-linocut-gallery" stroke-linejoin="round" stroke-linecap="round">
    <path d="M 330 134 C 482 168 686 168 872 120" fill="none" stroke="#28424A" stroke-width="3.2" opacity="0.28"/>
    <circle cx="354" cy="136" r="5" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.5"/>
    <path d="M 354 136 L 328 128 M 354 136 L 348 158" fill="none" stroke="#7A522A" stroke-width="3.2"/>
    <path d="M 354 136 L 328 128 M 354 136 L 348 158" fill="none" stroke="#C89B64" stroke-width="1.5"/>
    <circle cx="868" cy="116" r="5" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.5"/>
    <path d="M 868 116 L 876 134" fill="none" stroke="#7A522A" stroke-width="3"/>
    <path d="M 354 136 C 488 164 688 164 868 116" fill="none" stroke="${INK.deep}" stroke-width="4.2"/>
    <path d="M 354 136 C 488 164 688 164 868 116" fill="none" stroke="#C89A60" stroke-width="2.1"/>
    <path d="M 354 136 C 488 164 688 164 868 116" fill="none" stroke="#FCE3AE" stroke-width="1.1" stroke-dasharray="5 5" opacity="0.72"/>

    <!-- PRINT 1 (Left): Rich vermilion-coral woodblock leaping fish & swirling ocean surf -->
    <g transform="translate(382,158) rotate(5.5)">
      <path d="M 6 6 L 152 8 L 148 164 L 4 162 Z" fill="#264048" opacity="0.28" filter="url(#{{id}}-sh)"/>
      <path d="M 2 2 L 26 0 L 52 2.5 L 78 0.5 L 104 3 L 128 0.8 L 146 2 L 148 34 L 146 68 L 148 106 L 146 134 L 147 156 L 116 158 L 84 156 L 50 158 L 20 155 L 0 157 L 2 120 L 0 82 L 2 44 Z"
            fill="url(#{{id}}-paper)" stroke="${INK.warm}" stroke-width="1.75"/>
      <path d="M 2 2 L 146 2 L 147 156 L 0 157 Z" fill="url(#{{id}}-tooth-a)" opacity="0.78"/>
      <path d="M 14 15 L 132 14 L 133 141 L 13 142 Z" fill="#DC5648"/>
      <!-- Carved concentric swirling ocean surf waves filling borders -->
      <g fill="none" stroke="#FAF0DA" stroke-width="2.6">
        <path d="M 19 36 C 27 22 44 19 58 25 M 19 48 C 30 34 48 28 66 30 M 21 62 C 28 50 38 44 50 42"/>
        <path d="M 19 135 C 34 114 60 106 84 120 C 104 132 124 124 126 104 C 127 86 112 78 98 86 C 88 92 90 106 104 106"/>
        <path d="M 38 136 C 54 120 74 120 92 134 M 56 136 C 68 128 80 128 90 136 M 64 102 C 76 92 88 94 94 104"/>
        <path d="M 110 74 C 120 66 126 52 124 38 M 118 82 C 126 74 129 62 128 50 M 96 136 C 110 136 126 126 128 112"/>
        <path d="M 20 82 C 26 76 32 72 38 72"/>
      </g>
      <!-- Hand-carved leaping cream fish -->
      <path d="M 30 100 C 36 62 72 34 118 32 C 114 52 94 75 70 87 C 58 94 46 98 34 112 Z" fill="#FAF0DA"/>
      <path d="M 30 100 C 18 98 18 116 26 128 C 32 120 38 118 44 124 C 44 112 38 106 34 100 Z" fill="#FAF0DA"/>
      <path d="M 52 58 C 56 42 74 34 88 38 C 78 44 68 50 58 58 Z" fill="#FAF0DA"/>
      <path d="M 76 80 C 86 84 94 82 98 76 C 90 74 84 74 76 80 Z" fill="#FAF0DA"/>
      <circle cx="99" cy="45" r="3.1" fill="#DC5648"/>
      <path d="M 88 42 C 84 51 86 61 92 66 M 82 48 C 79 56 81 64 86 68 M 74 52 Q 70 55 72 58 M 66 58 Q 62 61 64 64 M 58 64 Q 54 67 56 70 M 78 60 Q 74 63 76 66 M 70 66 Q 66 69 68 72 M 62 72 Q 58 75 60 78 M 52 74 Q 48 77 50 80 M 24 108 L 32 114 M 26 116 L 34 118"
            fill="none" stroke="#DC5648" stroke-width="1.6"/>
      <path d="M 14 15 L 132 14 L 133 141 L 13 142 Z" fill="url(#{{id}}-tooth-a)" opacity="0.48"/>
      <g transform="translate(65,-24) rotate(-3)">
        <rect x="0" y="0" width="15" height="44" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.7"/>
        <rect x="0" y="0" width="15" height="44" rx="2.5" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
        <rect x="0" y="18" width="15" height="5" fill="#9E7C54" stroke="${INK.deep}" stroke-width="1.05"/>
      </g>
    </g>

    <!-- PRINT 2 (Center): Intricate slate-teal diving fish & multi-leaf kelp branches -->
    <g transform="translate(540,164) rotate(-0.8)">
      <path d="M 6 6 L 160 6 L 158 172 L 6 172 Z" fill="#264048" opacity="0.28" filter="url(#{{id}}-sh)"/>
      <path d="M 2 1 L 32 3 L 64 0.5 L 98 2.5 L 130 0.5 L 156 2 L 158 40 L 156 82 L 158 124 L 157 166 L 122 168 L 84 165 L 44 168 L 1 167 L 3 122 L 0 76 L 3 34 Z"
            fill="url(#{{id}}-paper)" stroke="${INK.warm}" stroke-width="1.75"/>
      <path d="M 2 1 L 156 2 L 157 166 L 1 167 Z" fill="url(#{{id}}-tooth-a)" opacity="0.78"/>
      <path d="M 15 17 L 141 17 L 142 149 L 15 149 Z" fill="#44828E"/>
      <!-- Lush hand-carved botanical seaweed stems & paired leaves -->
      <g fill="#FAF0DA">
        <path d="M 24 144 C 24 116 32 90 44 72 C 38 98 34 120 30 144 Z"/>
        <path d="M 28 118 C 18 106 18 92 24 84 C 28 94 30 106 28 118 Z"/>
        <path d="M 38 114 C 46 100 58 92 68 88 C 58 102 48 112 38 114 Z"/>
        <path d="M 34 94 C 24 82 24 70 30 62 C 34 74 36 84 34 94 Z"/>
        <path d="M 48 144 C 54 120 68 102 86 92 C 74 112 64 128 56 144 Z"/>
        <path d="M 54 124 C 46 112 46 100 52 94 C 56 104 56 114 54 124 Z"/>
        <path d="M 68 144 C 76 126 94 114 110 108 C 96 124 84 134 76 144 Z"/>
        <path d="M 94 144 C 102 132 114 126 124 124 C 116 136 106 142 94 144 Z"/>
        <path d="M 102 22 C 116 26 128 38 134 54 C 122 44 112 34 102 22 Z"/>
        <path d="M 122 22 C 132 32 136 48 134 68 C 128 50 124 36 122 22 Z"/>
        <path d="M 22 64 C 26 54 34 46 42 44 C 36 56 30 62 22 64 Z"/>
      </g>
      <path d="M 36 38 C 72 34 110 58 124 98 C 100 96 70 82 52 64 C 42 54 36 46 36 38 Z" fill="#FAF0DA"/>
      <path d="M 122 96 C 134 104 138 124 134 138 C 122 128 116 118 108 120 C 110 108 114 102 122 96 Z" fill="#FAF0DA"/>
      <path d="M 74 42 C 92 36 108 46 114 60 C 102 52 88 46 74 42 Z" fill="#FAF0DA"/>
      <path d="M 66 76 C 72 86 82 90 88 86 C 82 80 74 76 66 76 Z" fill="#FAF0DA"/>
      <circle cx="50" cy="48" r="3.2" fill="#44828E"/>
      <path d="M 62 46 C 64 56 60 64 53 66 M 66 50 C 68 58 64 65 59 68 M 72 52 Q 76 55 74 58 M 80 57 Q 84 60 82 63 M 88 63 Q 92 66 90 69 M 96 70 Q 100 73 98 76 M 70 61 Q 74 64 72 67 M 78 66 Q 82 69 80 72 M 86 72 Q 90 75 88 78 M 94 78 Q 98 81 96 84 M 120 106 L 128 124 M 115 110 L 120 124"
            fill="none" stroke="#44828E" stroke-width="1.6"/>
      <path d="M 15 17 L 141 17 L 142 149 L 15 149 Z" fill="url(#{{id}}-tooth-a)" opacity="0.48"/>
      <g transform="translate(14,-24) rotate(2)">
        <rect x="0" y="0" width="15" height="44" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.7"/>
        <rect x="0" y="18" width="15" height="5" fill="#9E7C54" stroke="${INK.deep}" stroke-width="1.05"/>
      </g>
      <g transform="translate(122,-25) rotate(-2)">
        <rect x="0" y="0" width="15" height="44" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.7"/>
        <rect x="0" y="18" width="15" height="5" fill="#9E7C54" stroke="${INK.deep}" stroke-width="1.05"/>
      </g>
    </g>

    <!-- PRINT 3 (Right): Cream & coral block-print with curved botanical kelp & engraved coral fish -->
    <g transform="translate(712,154) rotate(-5)">
      <path d="M 6 6 L 146 6 L 146 164 L 6 164 Z" fill="#264048" opacity="0.28" filter="url(#{{id}}-sh)"/>
      <path d="M 2 2 L 34 0 L 72 2.5 L 110 0.5 L 142 2 L 144 46 L 141 96 L 143 158 L 106 160 L 66 157 L 28 159 L 0 158 L 2 108 L 0 54 Z"
            fill="url(#{{id}}-paper)" stroke="${INK.warm}" stroke-width="1.75"/>
      <path d="M 2 2 L 142 2 L 143 158 L 0 158 Z" fill="url(#{{id}}-tooth-a)" opacity="0.78"/>
      <rect x="15" y="15" width="112" height="128" fill="none" stroke="#DC5648" stroke-width="2.6"/>
      <path d="M 118 52 C 98 30 62 30 42 52 C 30 42 22 42 22 54 C 22 66 32 70 42 60 C 62 78 96 76 118 52 Z" fill="#DC5648"/>
      <path d="M 64 34 C 76 24 90 26 96 36 Z M 66 72 C 74 82 86 80 90 72 Z" fill="#DC5648"/>
      <circle cx="101" cy="48" r="3.0" fill="#FAF0DA"/>
      <path d="M 90 43 C 86 50 88 58 93 62 M 78 44 Q 74 47 76 50 M 70 48 Q 66 51 68 54 M 78 55 Q 74 58 76 61 M 62 52 Q 58 55 60 58 M 54 54 Q 50 57 52 60 M 32 52 L 26 48 M 32 56 L 26 60"
            fill="none" stroke="#FAF0DA" stroke-width="1.6"/>
      <!-- Graceful curving branching coral kelp leaves -->
      <g fill="#DC5648">
        <path d="M 30 138 C 20 120 18 100 24 84 C 32 98 36 118 36 138 Z"/>
        <path d="M 32 114 C 24 102 22 92 28 84 C 34 94 34 104 32 114 Z"/>
        <path d="M 46 138 C 36 112 40 86 54 74 C 58 92 54 116 52 138 Z"/>
        <path d="M 52 108 C 58 96 66 88 74 84 C 68 98 60 106 52 108 Z"/>
        <path d="M 64 138 C 64 108 72 84 86 74 C 84 94 76 116 70 138 Z"/>
        <path d="M 80 138 C 88 112 102 90 118 82 C 112 102 98 120 88 138 Z"/>
        <path d="M 98 138 C 108 122 118 110 124 98 C 120 114 112 126 104 138 Z"/>
        <path d="M 22 30 C 28 22 38 22 44 28 C 36 30 28 32 22 30 Z M 104 26 C 112 22 120 24 122 32 C 116 30 110 28 104 26 Z"/>
      </g>
      <g transform="translate(64,-24) rotate(2)">
        <rect x="0" y="0" width="15" height="44" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.7"/>
        <rect x="0" y="18" width="15" height="5" fill="#9E7C54" stroke="${INK.deep}" stroke-width="1.05"/>
      </g>
    </g>
  </g>

  <!-- 2. Lush asymmetrical notched-heart-leaf studio Pothos on wooden stool -->
  <g id="{{id}}-potted-studio-plant" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="146" cy="662" rx="68" ry="11" fill="#2E1508" opacity="0.28" filter="url(#{{id}}-sh)"/>

    <polygon points="138,608 156,608 154,668 136,668" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="98,604 118,604 104,660 86,660" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="176,604 196,604 206,660 188,660" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 84 594 L 84 608 C 92 618 120 622 146 622 C 172 622 200 618 208 608 L 208 594 Z"
          fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.05"/>
    <ellipse cx="146" cy="594" rx="62" ry="13" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="2.1"/>
    <ellipse cx="146" cy="594" rx="58" ry="11" fill="url(#{{id}}-wood-h)" opacity="0.50"/>

    <!-- Warm chunkier rolled-rim speckled terracotta pot -->
    <ellipse cx="146" cy="594" rx="46" ry="8" fill="#3B1D0A" opacity="0.32"/>
    <polygon points="94,530 198,530 184,592 108,592" fill="url(#{{id}}-terracotta)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="94,530 198,530 184,592 108,592" fill="url(#{{id}}-stoneware)" opacity="0.78"/>
    <path d="M 96 536 L 196 536" stroke="#6E2E14" stroke-width="3.4" opacity="0.34"/>
    <path d="M 108 592 C 128 599 164 599 184 592" fill="url(#{{id}}-terracotta)" stroke="${INK.deep}" stroke-width="1.9"/>
    <path d="M 88 514 C 88 508 104 506 146 506 C 188 506 204 508 204 514 L 201 533 C 184 539 108 539 91 533 Z"
          fill="url(#{{id}}-terracotta)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 88 514 L 204 514 L 201 533 L 91 533 Z" fill="url(#{{id}}-stoneware)" opacity="0.58"/>
    <ellipse cx="146" cy="513" rx="51" ry="8.5" fill="#54311B" stroke="${INK.deep}" stroke-width="1.7"/>
    <path d="M 98 519 C 126 525 166 525 194 519" fill="none" stroke="#FAC094" stroke-width="1.8" opacity="0.74"/>
    <path d="M 104 544 L 112 584" stroke="#F8B688" stroke-width="3.2" opacity="0.40"/>

    <!-- Airy, gracefully branching woody-green stems & varied-size heart-shaped Pothos leaves -->
    <path d="M 146 514 C 142 466 150 412 142 356 C 138 324 144 296 138 272" fill="none" stroke="#3E5C1C" stroke-width="3.6"/>
    <path d="M 144 504 C 118 486 92 468 72 444 M 148 492 C 174 470 192 452 204 428 M 143 442 C 110 420 84 400 66 374 M 147 424 C 174 398 194 374 202 346 M 143 366 C 116 346 96 326 82 302 M 146 348 C 166 322 180 302 188 282"
          fill="none" stroke="#4D6E24" stroke-width="2.2"/>

    <!-- Deep back leaves (varied organic sizes with open breathing room between stems!) -->
    ${heartLeaf(132, 488, 56, 22, -134, 'url(#{{id}}-leaf-deep)', '#23380C', INK.leaf, '#B8D068')}
    ${heartLeaf(158, 492, 50, 19, 136, 'url(#{{id}}-leaf-deep)', '#23380C', INK.leaf, '#B8D068')}
    ${heartLeaf(126, 424, 62, 24, -104, 'url(#{{id}}-leaf-deep)', '#23380C', INK.leaf, '#B8D068')}
    ${heartLeaf(156, 420, 56, 22, 114, 'url(#{{id}}-leaf-deep)', '#23380C', INK.leaf, '#B8D068')}
    ${heartLeaf(128, 358, 58, 22, -88, 'url(#{{id}}-leaf-deep)', '#23380C', INK.leaf, '#B8D068')}
    ${heartLeaf(154, 352, 52, 20, 88, 'url(#{{id}}-leaf-deep)', '#23380C', INK.leaf, '#B8D068')}
    ${heartLeaf(136, 308, 46, 18, -58, 'url(#{{id}}-leaf-deep)', '#23380C', INK.leaf, '#B8D068')}

    <!-- Mid emerald leaves fanning outward along petioles -->
    ${heartLeaf(114, 474, 52, 20, -150, 'url(#{{id}}-leaf-mid)', '#334E14', INK.leaf, '#DCEB82')}
    ${heartLeaf(168, 466, 52, 20, 140, 'url(#{{id}}-leaf-mid)', '#334E14', INK.leaf, '#DCEB82')}
    ${heartLeaf(120, 444, 58, 23, -120, 'url(#{{id}}-leaf-mid)', '#334E14', INK.leaf, '#DCEB82')}
    ${heartLeaf(164, 392, 54, 21, 116, 'url(#{{id}}-leaf-mid)', '#334E14', INK.leaf, '#DCEB82')}
    ${heartLeaf(118, 384, 58, 23, -98, 'url(#{{id}}-leaf-mid)', '#334E14', INK.leaf, '#DCEB82')}
    ${heartLeaf(158, 328, 52, 20, 68, 'url(#{{id}}-leaf-mid)', '#334E14', INK.leaf, '#DCEB82')}
    ${heartLeaf(148, 298, 42, 16, 18, 'url(#{{id}}-leaf-mid)', '#334E14', INK.leaf, '#DCEB82')}

    <!-- Sunlit golden-chartreuse foreground leaves (smaller tender crown & trailing tip leaves!) -->
    ${heartLeaf(138, 460, 48, 19, -140, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(154, 442, 48, 19, 148, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(134, 404, 52, 20, -114, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(150, 368, 48, 19, 128, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(132, 338, 48, 19, -76, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(156, 314, 42, 16, 46, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(138, 294, 38, 15, -24, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(84, 434, 38, 15, -138, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(192, 368, 36, 14, 124, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
    ${heartLeaf(96, 332, 36, 14, -84, 'url(#{{id}}-leaf-lit)', '#54701C', '#445C1A', '#F6FCAC')}
  </g>

  <!-- 3. Soft pleated oatmeal-linen apron with painterly organic splatters & smears -->
  <g id="{{id}}-hanging-apron" stroke-linejoin="round" stroke-linecap="round">
    <path d="M 880 342 L 930 338 L 952 598 C 920 612 868 610 834 592 Z" fill="#243E46" opacity="0.28" filter="url(#{{id}}-sh)"/>

    <path d="M 896 592 L 896 642 C 896 646 912 646 912 642 L 912 592 Z" fill="#E0C8A4" stroke="${INK.warm}" stroke-width="1.8"/>
    <circle cx="908" cy="244" r="14" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.05"/>
    <circle cx="904" cy="239" r="5" fill="#FFF2B8" opacity="0.65"/>

    <path d="M 898 242 C 890 278 882 316 876 340 M 916 242 C 920 278 922 316 924 340" fill="none" stroke="${INK.deep}" stroke-width="10"/>
    <path d="M 898 242 C 890 278 882 316 876 340 M 916 242 C 920 278 922 316 924 340" fill="none" stroke="#EEDBB8" stroke-width="5.6"/>
    <path d="M 926 396 L 948 432 L 934 452 Z" fill="#D4BA92" stroke="${INK.warm}" stroke-width="1.7"/>

    <!-- Warm oatmeal-linen apron with soft deep vertical fabric folds -->
    <path d="M 874 334 C 890 328 912 328 928 336 C 932 378 936 420 938 456 C 942 504 948 550 946 588 C 936 598 922 594 912 600 C 898 604 886 594 872 598 C 856 600 842 588 828 576 C 834 532 840 482 844 434 C 852 396 864 364 874 334 Z"
          fill="url(#{{id}}-apron)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 880 340 C 874 424 866 508 858 594 L 872 596 C 878 512 884 426 890 340 Z" fill="#BCA078" opacity="0.48"/>
    <path d="M 908 342 C 912 428 918 514 924 596 L 936 594 C 930 512 924 426 920 342 Z" fill="#B2936A" opacity="0.42"/>
    <path d="M 874 334 C 890 328 912 328 928 336 L 946 588 C 912 602 864 600 828 576 Z" fill="url(#{{id}}-tooth-a)" opacity="0.78"/>
    <path d="M 880 342 C 874 424 868 504 860 590 M 908 344 C 912 426 916 508 922 594 M 856 446 C 852 496 846 544 840 580 M 874 360 C 888 366 908 366 924 360"
          fill="none" stroke="#9C7F58" stroke-width="1.4" opacity="0.66"/>

    <!-- Stitched front patch pocket -->
    <path d="M 858 462 C 878 466 898 466 916 464 L 914 532 C 896 538 874 538 854 528 Z"
          fill="#EBD7B4" stroke="${INK.warm}" stroke-width="1.7"/>
    <path d="M 862 468 C 880 471 896 471 912 470" fill="none" stroke="#AE926C" stroke-width="1.15" stroke-dasharray="3 3"/>

    <!-- Layered painterly watercolor splatters & flecks -->
    <g id="{{id}}-apron-splatters">
      ${buildApronPaintSplatters()}
    </g>
  </g>`,
};

/* ============================================================================
 * 8. STUDIO RUGS (Chunky Warm Terracotta-Rose Braided Rug & Woven Gingham Rug)
 * ============================================================================ */

function buildBraidedRoseRug(p: string): string {
  const rimBumps: string[] = [];
  const nBumps = 46;
  for (let i = 0; i < nBumps; i++) {
    const ang = (i / nBumps) * Math.PI * 2;
    const cx = 320 + Math.cos(ang) * 308;
    const cy = 56 + Math.sin(ang) * 47;
    rimBumps.push(
      `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="12.5" ry="6.4" fill="#DC6E66" stroke="#943B3A" stroke-width="1.35"/>`,
    );
  }

  const rings = [
    { rx: 304, ry: 46, base: '#DC6B64', hi: '#F8B0A0', sh: '#963A3A', w: 10.0 },
    { rx: 280, ry: 41.5, base: '#F8DFC0', hi: '#FFF6E4', sh: '#B68E6C', w: 9.6 },
    { rx: 254, ry: 37, base: '#E47B70', hi: '#FABAA6', sh: '#A24642', w: 9.4 },
    { rx: 226, ry: 32.5, base: '#FAE2C4', hi: '#FFF7E8', sh: '#B8906E', w: 9.2 },
    { rx: 196, ry: 27.8, base: '#D86662', hi: '#F4A69A', sh: '#943838', w: 9.0 },
    { rx: 162, ry: 22.8, base: '#F29F90', hi: '#FDE2D2', sh: '#AE605A', w: 8.8 },
    { rx: 126, ry: 17.5, base: '#DC6B64', hi: '#F6ACA0', sh: '#963C3A', w: 8.6 },
    { rx: 86, ry: 11.8, base: '#E27770', hi: '#F9BAA8', sh: '#A04442', w: 8.2 },
  ];

  const ringSvg = rings
    .map(
      (r, idx) => `
    <ellipse cx="320" cy="56" rx="${r.rx}" ry="${r.ry}" fill="${idx === 0 ? '#E68A80' : 'none'}" stroke="${r.sh}" stroke-width="${f1(r.w + 2.4)}"/>
    <ellipse cx="320" cy="56" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.base}" stroke-width="${f1(r.w)}"/>
    <ellipse cx="320" cy="56" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.hi}" stroke-width="${f1(r.w * 0.50)}" stroke-dasharray="8.5 6" stroke-dashoffset="${idx * 5}" stroke-linecap="round" opacity="0.86"/>
    <ellipse cx="320" cy="56" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.sh}" stroke-width="${f1(r.w * 0.30)}" stroke-dasharray="4.5 10" stroke-dashoffset="${idx * 7 + 4}" stroke-linecap="round" opacity="0.60"/>`,
    )
    .join('\n    ');

  return `
  <defs>
    ${paperToothDefs(p, '#8A3C38', '#FFF6E4', 981, 0.22, 0.26)}
    <filter id="${p}-sh" x="-10%" y="-35%" width="120%" height="170%">
      <feGaussianBlur stdDeviation="4.0"/>
    </filter>
    <radialGradient id="${p}-sun" cx="68%" cy="44%" r="54%">
      <stop offset="0%" stop-color="#FFF5C4" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFF5C4" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="${p}-rug">
    <ellipse cx="320" cy="64" rx="316" ry="50" fill="#3B1D0A" opacity="0.30" filter="url(#${p}-sh)"/>
    <g id="${p}-outer-braid">${rimBumps.join('')}</g>
    <ellipse cx="320" cy="56" rx="68" ry="9.5" fill="#DC6D66" stroke="#943B3A" stroke-width="2"/>
    ${ringSvg}
    <ellipse cx="320" cy="56" rx="314" ry="52" fill="url(#${p}-tooth-a)"/>
    <ellipse cx="320" cy="56" rx="314" ry="52" fill="url(#${p}-tooth-b)"/>
    <ellipse cx="320" cy="56" rx="314" ry="52" fill="url(#${p}-sun)"/>
  </g>`;
}

function buildCheckedGinghamRug(p: string): string {
  const rng = makeRng(987);
  const cols = 17;
  const rows = 8;
  const topY = 10;
  const botY = 104;
  const topL = 88;
  const topR = 692;
  const botL = 14;
  const botR = 766;

  const rowTs: number[] = [];
  for (let r = 0; r <= rows; r++) {
    rowTs.push(Math.pow(r / rows, 1.18));
  }

  const reds = ['#D4544C', '#CC4E46', '#DC5C52'];
  const pinks = ['#EC9A8C', '#E69284', '#F0A294'];
  const creams = ['#FBF0D9', '#F6E8CE', '#FFF4DF'];

  const cells: string[] = [];
  const weftLines: string[] = [];
  for (let r = 0; r < rows; r++) {
    const t0 = rowTs[r]!;
    const t1 = rowTs[r + 1]!;
    const y0 = topY + (botY - topY) * t0;
    const y1 = topY + (botY - topY) * t1;
    const xl0 = topL + (botL - topL) * t0;
    const xr0 = topR + (botR - topR) * t0;
    const xl1 = topL + (botL - topL) * t1;
    const xr1 = topR + (botR - topR) * t1;

    const ym = (y0 + y1) * 0.5;
    const xlm = (xl0 + xl1) * 0.5;
    const xrm = (xr0 + xr1) * 0.5;
    weftLines.push(
      `<line x1="${f1(xlm)}" y1="${f1(ym)}" x2="${f1(xrm)}" y2="${f1(ym)}" stroke="#FFF6E2" stroke-width="1.0" stroke-dasharray="4 3" opacity="0.38"/>`,
    );

    for (let c = 0; c < cols; c++) {
      const u0 = c / cols;
      const u1 = (c + 1) / cols;
      const x00 = xl0 + (xr0 - xl0) * u0;
      const x10 = xl0 + (xr0 - xl0) * u1;
      const x11 = xl1 + (xr1 - xl1) * u1;
      const x01 = xl1 + (xr1 - xl1) * u0;

      const isRowRed = r % 2 === 1;
      const isColRed = c % 2 === 1;
      const pick = Math.floor(rng() * 3);
      const fill = isRowRed && isColRed ? reds[pick]! : isRowRed || isColRed ? pinks[pick]! : creams[pick]!;
      cells.push(
        `<polygon points="${f1(x00)},${f1(y0)} ${f1(x10)},${f1(y0)} ${f1(x11)},${f1(y1)} ${f1(x01)},${f1(y1)}" fill="${fill}"/>`,
      );
    }
  }

  return `
  <defs>
    ${paperToothDefs(p, '#7A3828', '#FFF9EC', 986, 0.22, 0.28)}
    <filter id="${p}-sh" x="-8%" y="-30%" width="116%" height="160%">
      <feGaussianBlur stdDeviation="3.6"/>
    </filter>
    <clipPath id="${p}-clip">
      <polygon points="${topL},${topY} ${topR},${topY} ${botR},${botY} ${botL},${botY}"/>
    </clipPath>
    <linearGradient id="${p}-depth" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A2414" stop-opacity="0.16"/>
      <stop offset="30%" stop-color="#FFF5D6" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#4A2414" stop-opacity="0.10"/>
    </linearGradient>
  </defs>
  <g id="${p}-rug">
    <polygon points="86,15 696,15 772,110 8,110" fill="#321608" opacity="0.28" filter="url(#${p}-sh)"/>
    <polygon points="88,12 692,12 768,107 12,107" fill="#C48872" stroke="${INK.warm}" stroke-width="2.0" stroke-linejoin="round"/>
    <g clip-path="url(#${p}-clip)">
      ${cells.join('\n      ')}
      ${weftLines.join('\n      ')}
      <rect x="0" y="0" width="780" height="120" fill="url(#${p}-tooth-a)"/>
      <rect x="0" y="0" width="780" height="120" fill="url(#${p}-tooth-b)"/>
      <rect x="0" y="0" width="780" height="120" fill="url(#${p}-depth)"/>
    </g>
    <polygon points="${topL},${topY} ${topR},${topY} ${botR},${botY} ${botL},${botY}" fill="none" stroke="${INK.warm}" stroke-width="2.1" stroke-linejoin="round"/>
    <polygon points="92,14 688,14 758,100 22,100" fill="none" stroke="#FFF4DC" stroke-width="1.4" stroke-dasharray="7 4" opacity="0.70"/>
  </g>`;
}

const artRugBraided: SvgAssetDef = {
  id: 'art-studio-rug-braided',
  name: 'Rose oval studio mat',
  ariaLabel: 'Chunky hand-braided terracotta-rose, coral, and cream oval studio rug',
  viewBox: '0 0 640 120',
  anchor: { x: 320, y: 64 },
  subAnchorKey: 'oval',
  group: 'room-support',
  body: buildBraidedRoseRug('{{id}}'),
};

const artRugChecked: SvgAssetDef = {
  id: 'art-studio-rug-checked',
  name: 'Printmaker checked rug',
  ariaLabel: 'Perspective woven coral-red, blush, and cream gingham checkerboard printmaker rug',
  viewBox: '0 0 780 120',
  anchor: { x: 390, y: 64 },
  subAnchorKey: 'checked',
  group: 'room-support',
  body: buildCheckedGinghamRug('{{id}}'),
};

/* ============================================================================
 * 9. ROOM ART DEFINITION & CALIBRATED SLOTS
 * ============================================================================ */

export const artStudioArt: RoomArtDefinition = {
  roomId: 'art-studio',
  name: 'Art Studio',
  storey: 3,
  column: 'Right',
  family: 'Creative',
  lookNames: ['Sunny Landscapes', 'The Printmaker'],
  shell: artStudioShell,
  shellOverlay: artStudioOverlay,
  supportingAssets: [
    artStudioOverlay,
    artWallSunflower,
    artWallTeal,
    artFloorOak,
    artFloorWalnut,
    artSideSunny,
    artSidePrintmaker,
    artRugBraided,
    artRugChecked,
  ],
  pairAssets: [
    artWorkstationA,
    artWorkstationB,
    artToolsA,
    artToolsB,
    artPotA,
    artPotB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wall colour',
      slotType: 'wallpaper',
      x: 54,
      y: 60,
      width: 892,
      height: 556,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 420, y: 120 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 54,
      y: 622,
      width: 892,
      height: 142,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 860, y: 710 },
    },
    {
      slotId: 'rug',
      label: 'Studio rug',
      slotType: 'rug',
      x: 118,
      y: 646,
      width: 648,
      height: 114,
      zIndex: 36,
      subAnchors: {
        oval: { x: 106, y: 644, width: 656, height: 118, zIndex: 36 },
        checked: { x: 104, y: 644, width: 794, height: 118, zIndex: 36 },
      },
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 354, y: 706 },
    },
    {
      slotId: 'side-props',
      label: 'Studio props & prints',
      slotType: 'wall-art',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 42,
      subAnchors: {
        printmaker: { x: 0, y: 0, width: 1000, height: 800, zIndex: 42 },
        sunny: { x: 0, y: 0, width: 1000, height: 800, zIndex: 54 },
      },
      editable: true,
      hotspot: { x: 640, y: 242 },
    },
    {
      slotId: 'pot',
      label: 'Window pot',
      slotType: 'plant',
      x: 214,
      y: 288,
      width: 144,
      height: 174,
      zIndex: 45,
      subAnchors: {
        'sill-a': { x: 224, y: 274, width: 202, height: 204, zIndex: 45 },
        'sill-b': { x: 198, y: 300, width: 114, height: 164, zIndex: 45 },
      },
      editable: true,
      acceptsSharedTypes: ['plant', 'tabletop'],
      hotspot: { x: 314, y: 374 },
    },
    {
      slotId: 'workstation',
      label: 'Easel or press',
      slotType: 'furniture',
      x: 388,
      y: 80,
      width: 440,
      height: 616,
      zIndex: 48,
      subAnchors: {
        easel: { x: 386, y: 79, width: 440, height: 616, zIndex: 48 },
        press: { x: 216, y: 314, width: 642, height: 352, zIndex: 48 },
      },
      editable: true,
      hotspot: { x: 560, y: 368 },
    },
    {
      slotId: 'tools',
      label: 'Art tools',
      slotType: 'tabletop',
      x: 432,
      y: 554,
      width: 232,
      height: 114,
      zIndex: 72,
      subAnchors: {
        low: { x: 432, y: 554, width: 232, height: 114, zIndex: 72 },
        bench: { x: 634, y: 355, width: 202, height: 120, zIndex: 72 },
      },
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 548, y: 612 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'art-studio-workstation-a',
      slotId: 'workstation',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
      stripOrder: 1,
    },
    {
      assetId: 'art-studio-workstation-b',
      slotId: 'workstation',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Under the Sea', 'Rainbow Dreams'],
      stripOrder: 2,
    },
    {
      assetId: 'art-studio-tools-a',
      slotId: 'tools',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
      stripOrder: 3,
    },
    {
      assetId: 'art-studio-tools-b',
      slotId: 'tools',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea', 'Rainbow Dreams'],
      stripOrder: 4,
    },
    {
      assetId: 'art-studio-pot-a',
      slotId: 'pot',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      stripOrder: 5,
    },
    {
      assetId: 'art-studio-pot-b',
      slotId: 'pot',
      slotType: 'plant',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
      stripOrder: 6,
    },
    {
      assetId: 'art-studio-wall-sunflower',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Strawberry Garden'],
    },
    {
      assetId: 'art-studio-wall-teal',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea', 'Rainbow Dreams'],
    },
    {
      assetId: 'art-studio-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'art-studio-floor-walnut',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Woodland Friends'],
    },
    {
      assetId: 'art-studio-side-sunny',
      slotId: 'side-props',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
    },
    {
      assetId: 'art-studio-side-printmaker',
      slotId: 'side-props',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Special',
      starter: false,
      collections: ['Under the Sea', 'Rainbow Dreams'],
    },
    {
      assetId: 'art-studio-rug-braided',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
    },
    {
      assetId: 'art-studio-rug-checked',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Candy Kingdom', 'Strawberry Garden'],
    },
  ],
  lookA: {
    wallpaper: 'art-studio-wall-sunflower',
    floor: 'art-studio-floor-oak',
    rug: 'art-studio-rug-braided',
    'side-props': 'art-studio-side-sunny',
    workstation: 'art-studio-workstation-a',
    pot: 'art-studio-pot-a',
    tools: 'art-studio-tools-a',
  },
  lookB: {
    wallpaper: 'art-studio-wall-teal',
    floor: 'art-studio-floor-walnut',
    rug: 'art-studio-rug-checked',
    'side-props': 'art-studio-side-printmaker',
    workstation: 'art-studio-workstation-b',
    pot: 'art-studio-pot-b',
    tools: 'art-studio-tools-b',
  },
  starterLayout: {
    wallpaper: 'art-studio-wall-sunflower',
    floor: 'art-studio-floor-oak',
    rug: 'art-studio-rug-braided',
    'side-props': 'art-studio-side-sunny',
    workstation: 'art-studio-workstation-a',
    pot: 'art-studio-pot-a',
    tools: 'art-studio-tools-a',
  },
};
