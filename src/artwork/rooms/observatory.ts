import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';

/**
 * Deterministic PRNG (Mulberry32) for reproducible coloured-pencil tooth,
 * velvety midnight sky stipple, woodgrain, verdigris patina, and starfields.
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
 * Warm sepia, twilight indigo, brass & verdigris storybook ink tokens sampled from 14-Observatory.png.
 */
const INK = {
  deep: '#432310',
  warm: '#5E3317',
  soft: '#7A4824',
  plum: '#261B3A',
  brass: '#62390C',
  silver: '#363E4A',
  teal: '#1B3F3E',
} as const;

/**
 * Dual-layer coprime cold-press watercolour paper & coloured-pencil tooth patterns.
 */
function paperToothDefs(
  p: string,
  darkStroke: string,
  lightStroke: string,
  seed: number,
  darkOp = 0.20,
  lightOp = 0.24,
): string {
  const rng = makeRng(seed);
  const darkMarks: string[] = [];
  const lightMarks: string[] = [];
  const dots: string[] = [];

  for (let i = 0; i < 52; i++) {
    const x = rng() * 57 + 2;
    const y = rng() * 57 + 2;
    const dx = (rng() - 0.5) * 7.2;
    const dy = (rng() - 0.5) * 4.2;
    darkMarks.push(`M${f1(x)} ${f1(y)}l${f1(dx)} ${f1(dy)}`);
  }
  for (let i = 0; i < 44; i++) {
    const x = rng() * 57 + 2;
    const y = rng() * 57 + 2;
    const dx = (rng() - 0.5) * 6.4;
    const dy = (rng() - 0.5) * 3.8;
    lightMarks.push(`M${f1(x)} ${f1(y)}l${f1(dx)} ${f1(dy)}`);
  }
  for (let i = 0; i < 40; i++) {
    const cx = rng() * 57 + 2;
    const cy = rng() * 57 + 2;
    const r = 0.48 + rng() * 0.62;
    const col = i % 2 === 0 ? darkStroke : lightStroke;
    const op = i % 2 === 0 ? darkOp : lightOp;
    dots.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f2(r)}" fill="${col}" opacity="${f2(op)}"/>`);
  }

  const longDark: string[] = [];
  const longLight: string[] = [];
  for (let i = 0; i < 34; i++) {
    const x = rng() * 100 + 4;
    const y = rng() * 96 + 4;
    const len = 8 + rng() * 13;
    const bow = (rng() - 0.5) * 3.8;
    const seg = `M${f1(x)} ${f1(y)}Q${f1(x + len * 0.5)} ${f1(y + bow)} ${f1(x + len)} ${f1(y + (rng() - 0.5) * 2.2)}`;
    if (i % 2 === 0) longDark.push(seg);
    else longLight.push(seg);
  }

  return `
    <pattern id="${p}-tooth-a" width="61" height="61" patternUnits="userSpaceOnUse">
      <path d="${darkMarks.join('')}" fill="none" stroke="${darkStroke}" stroke-width="0.92" stroke-linecap="round" opacity="${f2(darkOp)}"/>
      <path d="${lightMarks.join('')}" fill="none" stroke="${lightStroke}" stroke-width="0.82" stroke-linecap="round" opacity="${f2(lightOp)}"/>
      ${dots.join('')}
    </pattern>
    <pattern id="${p}-tooth-b" width="113" height="107" patternUnits="userSpaceOnUse">
      <path d="${longDark.join('')}" fill="none" stroke="${darkStroke}" stroke-width="1.12" stroke-linecap="round" opacity="${f2(darkOp * 0.78)}"/>
      <path d="${longLight.join('')}" fill="none" stroke="${lightStroke}" stroke-width="0.98" stroke-linecap="round" opacity="${f2(lightOp * 0.78)}"/>
    </pattern>`;
}

/**
 * Hand-drawn woodgrain pattern (horizontal and vertical tiles) for carved honey-oak and walnut.
 */
function woodGrainDefs(p: string, seed: number, darkCol = '#6C3A16', lightCol = '#FCE29C'): string {
  const rng = makeRng(seed);
  const hDark: string[] = [];
  const hLight: string[] = [];
  for (let y = 3; y < 74; y += 5) {
    const w1 = (rng() - 0.5) * 3.4;
    const w2 = (rng() - 0.5) * 3.4;
    const d = `M-4 ${f1(y)}C34 ${f1(y + w1)} 88 ${f1(y + w2)} 136 ${f1(y)}`;
    if (y % 10 === 3) hLight.push(d);
    else hDark.push(d);
  }
  const vDark: string[] = [];
  const vLight: string[] = [];
  for (let x = 3; x < 74; x += 5) {
    const w1 = (rng() - 0.5) * 3.4;
    const w2 = (rng() - 0.5) * 3.4;
    const d = `M${f1(x)} -4C${f1(x + w1)} 34 ${f1(x + w2)} 88 ${f1(x)} 136`;
    if (x % 10 === 3) vLight.push(d);
    else vDark.push(d);
  }
  return `
    <pattern id="${p}-wood-h" width="131" height="79" patternUnits="userSpaceOnUse">
      <path d="${hDark.join('')}" fill="none" stroke="${darkCol}" stroke-width="1.05" opacity="0.28"/>
      <path d="${hLight.join('')}" fill="none" stroke="${lightCol}" stroke-width="0.88" opacity="0.26"/>
    </pattern>
    <pattern id="${p}-wood-v" width="79" height="131" patternUnits="userSpaceOnUse">
      <path d="${vDark.join('')}" fill="none" stroke="${darkCol}" stroke-width="1.05" opacity="0.28"/>
      <path d="${vLight.join('')}" fill="none" stroke="${lightCol}" stroke-width="0.88" opacity="0.26"/>
    </pattern>`;
}

/**
 * Mottled verdigris patina pattern for the patinated telescope barrel.
 */
function verdigrisPatinaDefs(p: string, seed: number): string {
  const rng = makeRng(seed);
  const marks: string[] = [];
  for (let i = 0; i < 42; i++) {
    const cx = rng() * 76 + 3;
    const cy = rng() * 76 + 3;
    const rx = 1.6 + rng() * 4.5;
    const ry = 1.0 + rng() * 2.8;
    const rot = Math.round(rng() * 180);
    const col = i % 3 === 0 ? '#A4DED2' : i % 3 === 1 ? '#295756' : '#7BC4B6';
    const op = i % 3 === 0 ? 0.34 : i % 3 === 1 ? 0.30 : 0.28;
    marks.push(`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" transform="rotate(${rot} ${f1(cx)} ${f1(cy)})" fill="${col}" opacity="${f2(op)}"/>`);
  }
  return `
    <pattern id="${p}-patina" width="83" height="79" patternUnits="userSpaceOnUse">
      ${marks.join('')}
    </pattern>`;
}

/**
 * Crisp 4-point storybook sparkle star.
 */
function star4(cx: number, cy: number, r: number, fill = '#FFF5B8', stroke = '#C68A1E'): string {
  const k = r * 0.23;
  return `<path d="M ${f1(cx)} ${f1(cy - r)} Q ${f1(cx + k)} ${f1(cy - k)} ${f1(cx + r)} ${f1(cy)} Q ${f1(cx + k)} ${f1(cy + k)} ${f1(cx)} ${f1(cy + r)} Q ${f1(cx - k)} ${f1(cy + k)} ${f1(cx - r)} ${f1(cy)} Q ${f1(cx - k)} ${f1(cy - k)} ${f1(cx)} ${f1(cy - r)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${r >= 14 ? '0.95' : '0.65'}" stroke-linejoin="round"/>`;
}

/**
 * Crisp 5-point carved star polygon path (for bottom frame medallions & rugs).
 */
function star5Path(cx: number, cy: number, rOut: number, rIn: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? rOut : rIn;
    pts.push(`${f1(cx + Math.cos(a) * r)} ${f1(cy + Math.sin(a) * r)}`);
  }
  return `M ${pts[0]} L ${pts.slice(1).join(' L ')} Z`;
}

/**
 * Shared warm honey-oak & antique brass gradients for Observatory furniture and instruments.
 */
function observatoryWoodAndBrassDefs(p: string): string {
  return `
    <linearGradient id="${p}-oak-h" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F6C876"/>
      <stop offset="32%" stop-color="#D49244"/>
      <stop offset="76%" stop-color="#A66424"/>
      <stop offset="100%" stop-color="#764215"/>
    </linearGradient>
    <linearGradient id="${p}-oak-v" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#764215"/>
      <stop offset="32%" stop-color="#CA8638"/>
      <stop offset="68%" stop-color="#F2C06C"/>
      <stop offset="100%" stop-color="#8A4E1C"/>
    </linearGradient>
    <linearGradient id="${p}-oak-dark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9A5C26"/>
      <stop offset="56%" stop-color="#6E3D16"/>
      <stop offset="100%" stop-color="#48250D"/>
    </linearGradient>
    <linearGradient id="${p}-oak-top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBE09B"/>
      <stop offset="54%" stop-color="#DF9E4C"/>
      <stop offset="100%" stop-color="#AE6D2A"/>
    </linearGradient>
    <linearGradient id="${p}-brass-v" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8A5210"/>
      <stop offset="28%" stop-color="#E6AC38"/>
      <stop offset="52%" stop-color="#FFF4B8"/>
      <stop offset="78%" stop-color="#CE8C20"/>
      <stop offset="100%" stop-color="#72400C"/>
    </linearGradient>
    <linearGradient id="${p}-brass-h" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF6BE"/>
      <stop offset="36%" stop-color="#F0BC46"/>
      <stop offset="76%" stop-color="#B87616"/>
      <stop offset="100%" stop-color="#703E0A"/>
    </linearGradient>
    <radialGradient id="${p}-brass-orb" cx="35%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#FFFBE0"/>
      <stop offset="44%" stop-color="#F4C44E"/>
      <stop offset="86%" stop-color="#B47218"/>
      <stop offset="100%" stop-color="#6E3E0A"/>
    </radialGradient>`;
}

/**
 * Generate a richly varied perspective-slanted row of storybook leather-bound books
 * for the curved right Observatory bookcase (varied heights, slight organic tilts, gilt spine bands).
 */
function buildObservatoryBookcaseRow(
  yLeftBot: number,
  yRightBot: number,
  rowHeight: number,
  seed: number,
): string {
  const rng = makeRng(seed);
  const palettes: Array<[string, string, string]> = [
    ['#A83C34', '#72241F', '#F4D47A'], // oxblood leather + gold
    ['#3E6A52', '#264434', '#EED488'], // forest moss + gold
    ['#3F5C8C', '#263B5E', '#F0DA92'], // cobalt cloth + gold
    ['#C98C36', '#8E5B1B', '#FFF2C0'], // warm ochre + cream
    ['#7E4C78', '#522E4E', '#F2D68A'], // antique plum + gold
    ['#BA5A36', '#7E361E', '#F6DFA0'], // russet terracotta + gold
    ['#547888', '#344E5A', '#E8D8A4'], // slate teal + cream
    ['#8C643C', '#5A3D22', '#F0D07E'], // chestnut calfskin + gold
  ];
  const out: string[] = [];
  const xStart = 857;
  const xEnd = 944;
  let x = xStart;
  let idx = 0;

  // Deep interior shelf cavity shadow behind the spines
  const cavityTopL = yLeftBot - rowHeight - 6;
  const cavityTopR = yRightBot - rowHeight - 8;
  out.push(
    `<polygon points="${xStart},${f1(cavityTopL)} ${xEnd},${f1(cavityTopR)} ${xEnd},${f1(yRightBot)} ${xStart},${f1(yLeftBot)}" fill="#2C160A" opacity="0.62"/>`,
  );

  while (x < xEnd - 10) {
    const w = Math.min(11 + Math.round(rng() * 7), xEnd - x);
    const t0 = (x - xStart) / (xEnd - xStart);
    const t1 = (x + w - xStart) / (xEnd - xStart);
    const yb0 = yLeftBot + (yRightBot - yLeftBot) * t0;
    const yb1 = yLeftBot + (yRightBot - yLeftBot) * t1;
    const h = rowHeight * (0.74 + rng() * 0.24);
    const lean = idx === 5 && seed % 2 === 0 ? -4.5 : (rng() - 0.5) * 1.4;
    const yt0 = yb0 - h;
    const yt1 = yb1 - h;
    const [col, shade, gilt] = palettes[(idx + seed) % palettes.length]!;
    const bandY1 = yb0 - h * 0.78;
    const bandY2 = yb0 - h * 0.22;
    const xm = x + w * 0.5 + lean * 0.4;

    out.push(
      // Book spine body + subtle shaded edge + top page glimpse + twin gilt bands
      `<polygon points="${f1(x + lean)},${f1(yt0)} ${f1(x + w + lean)},${f1(yt1)} ${f1(x + w)},${f1(yb1)} ${f1(x)},${f1(yb0)}" fill="${col}" stroke="${INK.deep}" stroke-width="1.35"/>`,
      `<polygon points="${f1(x + w * 0.65 + lean)},${f1(yt0 + (yt1 - yt0) * 0.65)} ${f1(x + w + lean)},${f1(yt1)} ${f1(x + w)},${f1(yb1)} ${f1(x + w * 0.65)},${f1(yb0 + (yb1 - yb0) * 0.65)}" fill="${shade}" opacity="0.46"/>`,
      `<polygon points="${f1(x + lean)},${f1(yt0)} ${f1(x + w + lean)},${f1(yt1)} ${f1(x + w + lean - 2)},${f1(yt1 - 4)} ${f1(x + lean - 2)},${f1(yt0 - 4)}" fill="#EFE3C6" stroke="${INK.deep}" stroke-width="0.9"/>`,
      `<line x1="${f1(x + 1.5 + lean * 0.75)}" y1="${f1(bandY1)}" x2="${f1(x + w - 1.5 + lean * 0.75)}" y2="${f1(bandY1 + (yt1 - yt0) * 0.85)}" stroke="${gilt}" stroke-width="1.5" opacity="0.88"/>`,
      `<line x1="${f1(x + 1.5 + lean * 0.22)}" y1="${f1(bandY2)}" x2="${f1(x + w - 1.5 + lean * 0.22)}" y2="${f1(bandY2 + (yb1 - yb0) * 0.85)}" stroke="${gilt}" stroke-width="1.4" opacity="0.82"/>`,
      `<line x1="${f1(xm)}" y1="${f1(yt0 + 14)}" x2="${f1(xm)}" y2="${f1(yb0 - 16)}" stroke="#FFF7DA" stroke-width="0.7" opacity="0.28"/>`,
    );
    x += w + 0.5;
    idx++;
  }
  return out.join('');
}

/* ============================================================================
 * 1. OBSERVATORY SHELL (Curved dome ribs, cornice y=312, twilight drum wall,
 *    3 glowing arched windows, curved bookcase, walnut desk & carved side table)
 * ============================================================================ */

const observatoryShell: SvgAssetDef = {
  id: 'observatory-shell',
  name: 'Observatory dome shell',
  ariaLabel: 'Curved twilight observatory interior architecture with six golden dome ribs, moulded cornice, and three arched night-sky windows',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    ${woodGrainDefs('{{id}}', 1401, '#582E12', '#FCE098')}
    ${paperToothDefs('{{id}}', '#281F44', '#C4B6E2', 1402, 0.22, 0.16)}
    <radialGradient id="{{id}}-plum-wall" cx="50%" cy="48%" r="64%">
      <stop offset="0%" stop-color="#6D5F8E"/>
      <stop offset="56%" stop-color="#534672"/>
      <stop offset="100%" stop-color="#372C52"/>
    </radialGradient>
    <radialGradient id="{{id}}-right-glow" cx="79%" cy="62%" r="24%">
      <stop offset="0%" stop-color="#F6D07C" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#F6D07C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="{{id}}-left-glow" cx="24%" cy="68%" r="22%">
      <stop offset="0%" stop-color="#ECC684" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#ECC684" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="{{id}}-cornice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B09ECE"/>
      <stop offset="28%" stop-color="#8472A4"/>
      <stop offset="72%" stop-color="#564774"/>
      <stop offset="100%" stop-color="#32264A"/>
    </linearGradient>
    <linearGradient id="{{id}}-rib" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7E4612"/>
      <stop offset="30%" stop-color="#E6A942"/>
      <stop offset="58%" stop-color="#FFEBA0"/>
      <stop offset="86%" stop-color="#C88226"/>
      <stop offset="100%" stop-color="#6A380E"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-observatory-architecture" stroke-linejoin="round">
    <!-- 1. Open curved observatory dome ribs fanning into the vaulted apex (dome cornice lands cleanly at y=312!) -->
    <g id="{{id}}-dome-ribs" fill="none">
      <!-- 6 gracefully curving honey-oak & brass dome meridian ribs -->
      <path d="M 106 232 C 148 156 226 98 334 62" stroke="${INK.deep}" stroke-width="17.5"/>
      <path d="M 106 232 C 148 156 226 98 334 62" stroke="url(#{{id}}-rib)" stroke-width="11.8"/>
      <path d="M 108 230 C 150 156 228 100 334 64" stroke="#FFF6C8" stroke-width="2.0" opacity="0.68"/>

      <path d="M 218 268 C 248 176 312 108 402 62" stroke="${INK.deep}" stroke-width="17.5"/>
      <path d="M 218 268 C 248 176 312 108 402 62" stroke="url(#{{id}}-rib)" stroke-width="11.8"/>
      <path d="M 220 266 C 250 176 314 110 402 64" stroke="#FFF6C8" stroke-width="2.0" opacity="0.68"/>

      <path d="M 370 294 C 384 192 418 110 468 60" stroke="${INK.deep}" stroke-width="17.5"/>
      <path d="M 370 294 C 384 192 418 110 468 60" stroke="url(#{{id}}-rib)" stroke-width="11.8"/>
      <path d="M 372 292 C 386 192 420 112 468 62" stroke="#FFF6C8" stroke-width="2.0" opacity="0.68"/>

      <path d="M 630 294 C 616 192 582 110 532 60" stroke="${INK.deep}" stroke-width="17.5"/>
      <path d="M 630 294 C 616 192 582 110 532 60" stroke="url(#{{id}}-rib)" stroke-width="11.8"/>
      <path d="M 628 292 C 614 192 580 112 532 62" stroke="#FFF6C8" stroke-width="2.0" opacity="0.68"/>

      <path d="M 782 268 C 752 176 688 108 598 62" stroke="${INK.deep}" stroke-width="17.5"/>
      <path d="M 782 268 C 752 176 688 108 598 62" stroke="url(#{{id}}-rib)" stroke-width="11.8"/>
      <path d="M 780 266 C 750 176 686 110 598 64" stroke="#FFF6C8" stroke-width="2.0" opacity="0.68"/>

      <path d="M 894 232 C 852 156 774 98 666 62" stroke="${INK.deep}" stroke-width="17.5"/>
      <path d="M 894 232 C 852 156 774 98 666 62" stroke="url(#{{id}}-rib)" stroke-width="11.8"/>
      <path d="M 892 230 C 850 156 772 100 666 64" stroke="#FFF6C8" stroke-width="2.0" opacity="0.68"/>
    </g>

    <!-- 2. Curved twilight plum-wood gallery drum wall with THREE open arched night-sky windows -->
    <g id="{{id}}-drum-wall">
      <path fill-rule="evenodd"
            d="M 52 200 Q 500 382 948 200 L 948 654 L 52 654 Z
               M 290 506 L 290 388 C 290 352 306 338 323 338 C 340 338 356 352 356 388 L 356 506 Z
               M 632 514 L 632 396 C 632 360 648 346 664 346 C 680 346 696 360 696 396 L 696 514 Z
               M 758 498 L 758 384 C 758 348 774 334 790 334 C 806 334 822 348 822 384 L 822 498 Z"
            fill="url(#{{id}}-plum-wall)" stroke="${INK.plum}" stroke-width="2.0"/>
      <!-- Warm lantern & ambient candlelit wall sheen -->
      <path fill-rule="evenodd"
            d="M 52 200 Q 500 382 948 200 L 948 654 L 52 654 Z
               M 290 506 L 290 388 C 290 352 306 338 323 338 C 340 338 356 352 356 388 L 356 506 Z
               M 632 514 L 632 396 C 632 360 648 346 664 346 C 680 346 696 360 696 396 L 696 514 Z
               M 758 498 L 758 384 C 758 348 774 334 790 334 C 806 334 822 348 822 384 L 822 498 Z"
            fill="url(#{{id}}-right-glow)"/>
      <path fill-rule="evenodd"
            d="M 52 200 Q 500 382 948 200 L 948 654 L 52 654 Z
               M 290 506 L 290 388 C 290 352 306 338 323 338 C 340 338 356 352 356 388 L 356 506 Z
               M 632 514 L 632 396 C 632 360 648 346 664 346 C 680 346 696 360 696 396 L 696 514 Z
               M 758 498 L 758 384 C 758 348 774 334 790 334 C 806 334 822 348 822 384 L 822 498 Z"
            fill="url(#{{id}}-left-glow)"/>
      <!-- Vertical timber panelling & coprime coloured-pencil tooth -->
      <path fill-rule="evenodd"
            d="M 52 200 Q 500 382 948 200 L 948 654 L 52 654 Z
               M 290 506 L 290 388 C 290 352 306 338 323 338 C 340 338 356 352 356 388 L 356 506 Z
               M 632 514 L 632 396 C 632 360 648 346 664 346 C 680 346 696 360 696 396 L 696 514 Z
               M 758 498 L 758 384 C 758 348 774 334 790 334 C 806 334 822 348 822 384 L 822 498 Z"
            fill="url(#{{id}}-wood-v)" opacity="0.32"/>
      <path fill-rule="evenodd"
            d="M 52 200 Q 500 382 948 200 L 948 654 L 52 654 Z
               M 290 506 L 290 388 C 290 352 306 338 323 338 C 340 338 356 352 356 388 L 356 506 Z
               M 632 514 L 632 396 C 632 360 648 346 664 346 C 680 346 696 360 696 396 L 696 514 Z
               M 758 498 L 758 384 C 758 348 774 334 790 334 C 806 334 822 348 822 384 L 822 498 Z"
            fill="url(#{{id}}-tooth-a)"/>
      <path fill-rule="evenodd"
            d="M 52 200 Q 500 382 948 200 L 948 654 L 52 654 Z
               M 290 506 L 290 388 C 290 352 306 338 323 338 C 340 338 356 352 356 388 L 356 506 Z
               M 632 514 L 632 396 C 632 360 648 346 664 346 C 680 346 696 360 696 396 L 696 514 Z
               M 758 498 L 758 384 C 758 348 774 334 790 334 C 806 334 822 348 822 384 L 822 498 Z"
            fill="url(#{{id}}-tooth-b)" opacity="0.76"/>

      <!-- Curved vertical plum tongue-and-groove wainscoting seams -->
      <g stroke="#281C3E" stroke-width="1.35" opacity="0.52">
        <line x1="94" y1="242" x2="94" y2="640"/><line x1="142" y1="262" x2="142" y2="640"/>
        <line x1="194" y1="280" x2="194" y2="640"/><line x1="244" y1="294" x2="244" y2="640"/>
        <line x1="392" y1="316" x2="392" y2="640"/><line x1="446" y1="322" x2="446" y2="640"/>
        <line x1="500" y1="324" x2="500" y2="640"/><line x1="554" y1="322" x2="554" y2="640"/>
        <line x1="604" y1="318" x2="604" y2="640"/><line x1="726" y1="296" x2="726" y2="640"/>
      </g>
      <!-- Subtle raised plum gallery pilasters & recessed wainscoting dado panels -->
      <g fill="#5F517F" stroke="${INK.plum}" stroke-width="1.4" opacity="0.82">
        <rect x="242" y="294" width="22" height="346"/>
        <rect x="366" y="314" width="20" height="326"/>
        <rect x="712" y="298" width="20" height="342"/>
      </g>
      <g fill="none" stroke="#8C7CB0" stroke-width="1.2" opacity="0.34">
        <line x1="246" y1="298" x2="246" y2="636"/><line x1="370" y1="318" x2="370" y2="636"/><line x1="716" y1="302" x2="716" y2="636"/>
      </g>
      <!-- Recessed dado panels below chair-rail -->
      <g fill="#453860" stroke="#2D2246" stroke-width="1.3" opacity="0.58">
        <rect x="278" y="558" width="80" height="54" rx="2"/>
        <rect x="398" y="562" width="92" height="54" rx="2"/>
        <rect x="508" y="562" width="92" height="54" rx="2"/>
        <rect x="622" y="558" width="80" height="54" rx="2"/>
      </g>
      <!-- Curved chair-rail dado & deep floor skirting -->
      <path d="M 52 544 Q 500 558 948 544" fill="none" stroke="#9684B8" stroke-width="4.2" opacity="0.66"/>
      <path d="M 52 548 Q 500 562 948 548" fill="none" stroke="${INK.plum}" stroke-width="1.8" opacity="0.78"/>
      <path d="M 52 624 Q 500 638 948 624 L 948 654 L 52 654 Z" fill="#42345B" stroke="${INK.plum}" stroke-width="1.8"/>

      <!-- Moulded curved gallery cornice ring (top center y=282, bottom center y=312 matching 14-Observatory.png fixed-feature!) -->
      <path d="M 52 192 Q 500 372 948 192 L 948 224 Q 500 400 52 224 Z"
            fill="url(#{{id}}-cornice)" stroke="${INK.plum}" stroke-width="2.1"/>
      <path d="M 52 192 Q 500 372 948 192 L 948 224 Q 500 400 52 224 Z"
            fill="url(#{{id}}-tooth-a)" opacity="0.65"/>
      <path d="M 58 202 Q 500 381 942 202" fill="none" stroke="#D8CAF0" stroke-width="2.1" opacity="0.72"/>
      <path d="M 58 214 Q 500 391 942 214" fill="none" stroke="#302348" stroke-width="1.7" opacity="0.68"/>
      <!-- Soft shadow cast directly beneath cornice onto drum wall -->
      <path d="M 56 226 Q 500 402 944 226 L 944 238 Q 500 414 56 238 Z" fill="#1C1230" opacity="0.34"/>

      <!-- Three arched honey-oak mullioned moonlit windows -->
      <g id="{{id}}-drum-windows">
        ${[
          { x: 290, top: 338, bot: 506, w: 66 },
          { x: 632, top: 346, bot: 514, w: 64 },
          { x: 758, top: 334, bot: 498, w: 64 },
        ]
          .map((win) => {
            const cx = win.x + win.w * 0.5;
            const r = win.x + win.w;
            const sh = win.top + 48;
            const y1 = win.top + 54;
            const y2 = win.top + 100;
            const y3 = win.top + 140;
            return `
        <g>
          <!-- Subtle twilight mist glass wash inside window panes -->
          <path d="M ${win.x} ${win.bot} L ${win.x} ${sh} C ${win.x} ${win.top + 14} ${win.x + 15} ${win.top} ${cx} ${win.top} C ${r - 15} ${win.top} ${r} ${win.top + 14} ${r} ${sh} L ${r} ${win.bot} Z"
                fill="#A8B8F4" opacity="0.22"/>
          <!-- Delicate timber glazing bars -->
          <line x1="${cx}" y1="${win.top + 3}" x2="${cx}" y2="${win.bot}" stroke="#7B5028" stroke-width="3.6"/>
          <line x1="${cx}" y1="${win.top + 3}" x2="${cx}" y2="${win.bot}" stroke="#D49B50" stroke-width="1.8"/>
          <line x1="${win.x + 2}" y1="${y1}" x2="${r - 2}" y2="${y1}" stroke="#7B5028" stroke-width="3.2"/>
          <line x1="${win.x + 2}" y1="${y1}" x2="${r - 2}" y2="${y1}" stroke="#D49B50" stroke-width="1.6"/>
          <line x1="${win.x + 2}" y1="${y2}" x2="${r - 2}" y2="${y2}" stroke="#7B5028" stroke-width="3.2"/>
          <line x1="${win.x + 2}" y1="${y2}" x2="${r - 2}" y2="${y2}" stroke="#D49B50" stroke-width="1.6"/>
          <line x1="${win.x + 2}" y1="${y3}" x2="${r - 2}" y2="${y3}" stroke="#7B5028" stroke-width="3.0"/>
          <line x1="${win.x + 2}" y1="${y3}" x2="${r - 2}" y2="${y3}" stroke="#D49B50" stroke-width="1.5"/>
          <!-- Recessed carved oak arch frame & warm sill -->
          <path d="M ${win.x} ${win.bot} L ${win.x} ${sh} C ${win.x} ${win.top + 14} ${win.x + 15} ${win.top} ${cx} ${win.top} C ${r - 15} ${win.top} ${r} ${win.top + 14} ${r} ${sh} L ${r} ${win.bot} Z"
                fill="none" stroke="${INK.deep}" stroke-width="10.2"/>
          <path d="M ${win.x} ${win.bot} L ${win.x} ${sh} C ${win.x} ${win.top + 14} ${win.x + 15} ${win.top} ${cx} ${win.top} C ${r - 15} ${win.top} ${r} ${win.top + 14} ${r} ${sh} L ${r} ${win.bot} Z"
                fill="none" stroke="url(#{{id}}-oak-h)" stroke-width="6.6"/>
          <rect x="${win.x - 9}" y="${win.bot - 2}" width="${win.w + 18}" height="12" rx="3" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
          <line x1="${win.x - 5}" y1="${win.bot + 1}" x2="${r + 5}" y2="${win.bot + 1}" stroke="#FFF2C2" stroke-width="1.2" opacity="0.65"/>
        </g>`;
          })
          .join('')}
      </g>
    </g>
  </g>`,
};

/* ============================================================================
 * 1B. OBSERVATORY BUILT-IN FURNITURE (Curved right bookcase, astronomer's desk,
 *     and carved side table — layered ABOVE wall charts z=30 and rugs z=40)
 * ============================================================================ */

const observatoryFurniture: SvgAssetDef = {
  id: 'observatory-furniture',
  name: 'Observatory built-in furniture',
  ariaLabel: 'Curved right honey-oak bookcase, left astronomer walnut desk with leather star atlases, and right carved walnut side table',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    ${woodGrainDefs('{{id}}', 1401, '#582E12', '#FCE098')}
    ${paperToothDefs('{{id}}', '#281F44', '#C4B6E2', 1402, 0.22, 0.16)}
    <filter id="{{id}}-soft" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="4.0"/>
    </filter>
    <linearGradient id="{{id}}-desk-face" x1="0" y1="0" x2="0.25" y2="1">
      <stop offset="0%" stop-color="#D8984A"/>
      <stop offset="52%" stop-color="#A66628"/>
      <stop offset="100%" stop-color="#6E3D16"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-observatory-furniture" stroke-linejoin="round">
    <!-- 3. Perspective curved-wall right honey-oak bookcase with 4 rich storybook shelves (x=844..948) -->
    <g id="{{id}}-right-bookcase">
      <polygon points="846,274 948,214 948,720 846,668" fill="#4A2610" stroke="${INK.deep}" stroke-width="2.2"/>
      ${buildObservatoryBookcaseRow(378, 344, 86, 1411)}
      ${buildObservatoryBookcaseRow(476, 464, 84, 1412)}
      ${buildObservatoryBookcaseRow(574, 582, 84, 1413)}
      ${buildObservatoryBookcaseRow(664, 704, 82, 1414)}
      <!-- Honey-oak shelves, crown top, baseboard & textured front stile -->
      <polygon points="844,270 859,264 859,674 844,668" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.0"/>
      <polygon points="844,270 859,264 859,674 844,668" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
      <polygon points="848,376 948,340 948,354 848,388" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
      <polygon points="848,476 948,462 948,476 848,488" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
      <polygon points="848,574 948,580 948,594 848,586" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
      <polygon points="838,262 948,202 948,220 838,278" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
      <polygon points="844,664 948,704 948,722 844,678" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.0"/>
    </g>

    <!-- 4. Left astronomer's walnut desk (top y=572 supports Orrery; recessed right wing clears floor Globe!) -->
    <g id="{{id}}-astronomer-desk">
      <ellipse cx="188" cy="702" rx="136" ry="16" fill="#200E04" opacity="0.38" filter="url(#{{id}}-soft)"/>
      <!-- Recessed right rear oak leg & bevelled kneehole drawer supporting extended desktop -->
      <rect x="296" y="582" width="21" height="90" rx="2" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.9"/>
      <rect x="296" y="582" width="21" height="90" rx="2" fill="url(#{{id}}-wood-v)" opacity="0.48"/>
      <polygon points="206,582 324,578 324,620 206,626" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.9"/>
      <rect x="218" y="588" width="88" height="24" rx="2" fill="url(#{{id}}-desk-face)" stroke="${INK.deep}" stroke-width="1.5"/>
      <rect x="223" y="592" width="78" height="16" rx="1" fill="none" stroke="#623612" stroke-width="1.0" opacity="0.65"/>
      <circle cx="262" cy="600" r="4.2" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.2"/>

      <!-- Sturdy left oak drawer chest with rich grain & panelled drawers -->
      <polygon points="66,584 112,592 112,714 66,698" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="2.0"/>
      <polygon points="66,584 112,592 112,714 66,698" fill="url(#{{id}}-wood-v)" opacity="0.45"/>
      <polygon points="112,592 218,584 218,692 112,706" fill="url(#{{id}}-desk-face)" stroke="${INK.deep}" stroke-width="2.1"/>
      <polygon points="112,592 218,584 218,692 112,706" fill="url(#{{id}}-wood-h)" opacity="0.54"/>
      <polygon points="112,592 218,584 218,692 112,706" fill="url(#{{id}}-tooth-a)" opacity="0.45"/>
      <!-- Two bevelled recessed drawers with gleaming brass knobs -->
      <polygon points="124,603 206,597 206,639 124,645" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.75"/>
      <polygon points="130,608 200,603 200,634 130,639" fill="none" stroke="#7A461C" stroke-width="1.1" opacity="0.72"/>
      <circle cx="165" cy="621" r="5.5" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.35"/>
      <polygon points="124,650 206,644 206,683 124,689" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.75"/>
      <polygon points="130,655 200,650 200,678 130,683" fill="none" stroke="#7A461C" stroke-width="1.1" opacity="0.72"/>
      <circle cx="165" cy="666" r="5.5" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.35"/>
      <!-- Turned corner feet -->
      <rect x="108" y="694" width="16" height="19" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.7"/>
      <rect x="202" y="684" width="16" height="17" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.7"/>

      <!-- Moulded overhanging desktop flush at y=572 (x=60..336) -->
      <polygon points="60,568 296,562 336,572 108,582" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="2.0"/>
      <polygon points="60,568 296,562 336,572 108,582" fill="url(#{{id}}-wood-h)" opacity="0.52"/>
      <polygon points="60,568 108,582 108,596 60,582" fill="url(#{{id}}-oak-dark)" stroke="${INK.deep}" stroke-width="1.9"/>
      <polygon points="108,582 336,572 336,586 108,596" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.0"/>
      <polygon points="108,582 336,572 336,586 108,596" fill="url(#{{id}}-wood-h)" opacity="0.54"/>
      <line x1="116" y1="585" x2="328" y2="575" stroke="#FFF4C8" stroke-width="1.5" opacity="0.78"/>

      <!-- Three painterly leather-bound star atlases tucked cleanly on far-left corner (x=72..178) -->
      <g id="{{id}}-desk-books">
        <!-- Bottom slate-blue folio with antique cream page block & gilt bands -->
        <polygon points="74,554 176,549 182,566 80,572" fill="#3C5B86" stroke="${INK.deep}" stroke-width="1.6"/>
        <polygon points="124,554 175,551 179,563 128,566" fill="#D8C39C" stroke="${INK.deep}" stroke-width="1.0"/>
        <line x1="128" y1="558" x2="177" y2="555" stroke="#9C8462" stroke-width="0.7" opacity="0.65"/>
        <line x1="94" y1="555" x2="96" y2="570" stroke="#F6D474" stroke-width="1.8"/>
        <line x1="114" y1="554" x2="116" y2="569" stroke="#F6D474" stroke-width="1.8"/>
        <!-- Middle warm ochre folio -->
        <polygon points="82,540 168,537 173,551 87,555" fill="#BE802E" stroke="${INK.deep}" stroke-width="1.6"/>
        <polygon points="122,540 167,539 170,548 125,550" fill="#D5BF98" stroke="${INK.deep}" stroke-width="1.0"/>
        <line x1="126" y1="544" x2="168" y2="543" stroke="#9C8462" stroke-width="0.7" opacity="0.65"/>
        <line x1="100" y1="540" x2="102" y2="554" stroke="#FCE8A8" stroke-width="1.6"/>
        <!-- Top oxblood-red volume -->
        <polygon points="90,527 162,525 166,538 94,540" fill="#9E3830" stroke="${INK.deep}" stroke-width="1.6"/>
        <polygon points="124,527 161,526 164,535 127,537" fill="#DCC8A2" stroke="${INK.deep}" stroke-width="0.9"/>
        <line x1="106" y1="527" x2="108" y2="539" stroke="#F4D070" stroke-width="1.6"/>
      </g>
    </g>

    <!-- 5. Carved square walnut side table (top y=566 — shared midpoint grounding BOTH Gold Lantern & Moon Crystal <= 1.6 pp!) -->
    <g id="{{id}}-light-pedestal">
      <ellipse cx="792" cy="696" rx="68" ry="13" fill="#200E04" opacity="0.38" filter="url(#{{id}}-soft)"/>
      <!-- Rear shadowed legs -->
      <rect x="742" y="592" width="13" height="92" rx="2" fill="#4E2A10" stroke="${INK.deep}" stroke-width="1.6"/>
      <rect x="828" y="592" width="13" height="92" rx="2" fill="#4E2A10" stroke="${INK.deep}" stroke-width="1.6"/>
      <!-- Carved panelled cabinet apron & central drop-panel -->
      <polygon points="738,580 846,580 846,668 738,668" fill="url(#{{id}}-desk-face)" stroke="${INK.deep}" stroke-width="2.0"/>
      <polygon points="738,580 846,580 846,668 738,668" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
      <polygon points="738,580 846,580 846,668 738,668" fill="url(#{{id}}-tooth-a)" opacity="0.44"/>
      <rect x="756" y="592" width="72" height="62" rx="2" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.6"/>
      <rect x="762" y="598" width="60" height="50" rx="1.5" fill="none" stroke="#7A461C" stroke-width="1.15" opacity="0.72"/>
      <circle cx="792" cy="623" r="4.5" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.25"/>
      <!-- Sturdy front turned corner legs -->
      <rect x="735" y="582" width="16" height="114" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.85"/>
      <rect x="833" y="582" width="16" height="114" rx="2.5" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="1.85"/>
      <!-- Chamfered overhanging tabletop flush at y=566 (x=722..862) -->
      <polygon points="722,566 742,556 842,556 862,566 848,576 736,576" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="2.0"/>
      <polygon points="722,566 742,556 842,556 862,566 848,576 736,576" fill="url(#{{id}}-wood-h)" opacity="0.48"/>
      <polygon points="722,566 736,576 848,576 862,566 862,578 848,588 736,588 722,578" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.0"/>
      <line x1="740" y1="573" x2="844" y2="573" stroke="#FFF4C8" stroke-width="1.5" opacity="0.76"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 2. CARVED HONEY-OAK FRAME OVERLAY (Seamless rx=44 perimeter seal,
 *    gracefully arched crown, organic acanthus scrolls & bottom star medallions)
 * ============================================================================ */

const observatoryShellOverlay: SvgAssetDef = {
  id: 'observatory-shell-overlay',
  name: 'Observatory oak arch frame',
  ariaLabel: 'Carved honey-oak observatory frame with central botanical shell crest, corner acanthus scrolls, fluted pilasters, and bottom-corner brass star medallions',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${woodGrainDefs('{{id}}', 1405, '#784014', '#FFF2C0')}
    ${paperToothDefs('{{id}}', '#6E3A12', '#FFF4C8', 1406, 0.16, 0.18)}
    <filter id="{{id}}-shadow-blur" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <clipPath id="{{id}}-spandrel-l">
      <path d="M 44 716 A 44 44 0 0 0 88 760 L 96 760 L 96 764 L 44 764 Z"/>
    </clipPath>
    <clipPath id="{{id}}-spandrel-r">
      <path d="M 912 760 A 44 44 0 0 0 956 716 L 956 764 L 904 764 L 904 760 Z"/>
    </clipPath>
    <linearGradient id="{{id}}-spandrel-fill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7A4C28"/><stop offset="100%" stop-color="#563218"/>
    </linearGradient>
    <linearGradient id="{{id}}-crown" x1="0.14" y1="0" x2="0.86" y2="1">
      <stop offset="0%" stop-color="#EBA346"/><stop offset="28%" stop-color="#FACA6E"/>
      <stop offset="64%" stop-color="#DA8D34"/><stop offset="100%" stop-color="#AE641C"/>
    </linearGradient>
    <linearGradient id="{{id}}-pilaster-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#A6601A"/><stop offset="30%" stop-color="#E0963A"/>
      <stop offset="66%" stop-color="#FAC86E"/><stop offset="90%" stop-color="#CA7F28"/><stop offset="100%" stop-color="#844814"/>
    </linearGradient>
    <linearGradient id="{{id}}-pilaster-r" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#864A16"/><stop offset="24%" stop-color="#D88E34"/>
      <stop offset="62%" stop-color="#FCCC74"/><stop offset="86%" stop-color="#E0983C"/><stop offset="100%" stop-color="#A45E1A"/>
    </linearGradient>
    <linearGradient id="{{id}}-flute" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#824614" stop-opacity="0.56"/><stop offset="50%" stop-color="#C27E2E" stop-opacity="0.16"/><stop offset="100%" stop-color="#FCE094" stop-opacity="0.48"/>
    </linearGradient>
    <linearGradient id="{{id}}-collar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEE8A2"/><stop offset="38%" stop-color="#EBA546"/>
      <stop offset="76%" stop-color="#B87022"/><stop offset="100%" stop-color="#7E4414"/>
    </linearGradient>
    <linearGradient id="{{id}}-sill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDE294"/><stop offset="28%" stop-color="#E8A446"/>
      <stop offset="72%" stop-color="#CA822C"/><stop offset="100%" stop-color="#8E5018"/>
    </linearGradient>
    <linearGradient id="{{id}}-petal" x1="0.1" y1="0" x2="0.55" y2="1">
      <stop offset="0%" stop-color="#FEEAA6"/><stop offset="42%" stop-color="#EBA648"/>
      <stop offset="82%" stop-color="#C67D28"/><stop offset="100%" stop-color="#9E5B18"/>
    </linearGradient>
    <linearGradient id="{{id}}-hollow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#864A16" stop-opacity="0.58"/><stop offset="100%" stop-color="#D8943E" stop-opacity="0.12"/>
    </linearGradient>
    <radialGradient id="{{id}}-medallion-bg" cx="44%" cy="38%" r="62%">
      <stop offset="0%" stop-color="#BC7624"/><stop offset="68%" stop-color="#8C4E14"/><stop offset="100%" stop-color="#64340C"/>
    </radialGradient>
    <radialGradient id="{{id}}-star-gold" cx="38%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFF9BE"/><stop offset="48%" stop-color="#F8CE48"/>
      <stop offset="88%" stop-color="#CC8A1C"/><stop offset="100%" stop-color="#925A0E"/>
    </radialGradient>
    <linearGradient id="{{id}}-arch-sh" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#100820" stop-opacity="0.38"/><stop offset="100%" stop-color="#100820" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-shadows">
    <!-- Seamless rx=44 bottom corner floor spandrel seals -->
    <g clip-path="url(#{{id}}-spandrel-l)"><rect x="44" y="714" width="54" height="52" fill="url(#{{id}}-spandrel-fill)"/></g>
    <g clip-path="url(#{{id}}-spandrel-r)"><rect x="902" y="714" width="54" height="52" fill="url(#{{id}}-spandrel-fill)"/></g>
    <!-- Delicate vaulted cast shadow under slimmer carved oak arch (opens dome top cleanly to y=66!) -->
    <path d="M 54 176 C 64 122 110 86 190 70 C 276 54 380 52 448 60 C 472 64 488 70 500 76 C 512 70 528 64 552 60 C 620 52 724 54 810 70 C 890 86 936 122 946 176 L 936 182 C 926 132 882 96 806 80 C 722 64 620 62 552 70 C 530 73 514 78 500 84 C 486 78 470 73 448 70 C 380 62 278 64 194 80 C 118 96 74 132 64 182 Z"
          fill="url(#{{id}}-arch-sh)" filter="url(#{{id}}-shadow-blur)"/>
  </g>

  <g id="{{id}}-structure">
    <!-- Fluted side pilasters extending all the way into the bottom medallions (zero corner gaps!) -->
    <path d="M 19 176 L 56 176 L 56 764 L 19 764 Z" fill="url(#{{id}}-pilaster-l)"/>
    <path d="M 19 176 L 56 176 L 56 764 L 19 764 Z" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
    <path d="M 19 176 L 56 176 L 56 764 L 19 764 Z" fill="url(#{{id}}-tooth-a)" opacity="0.52"/>
    <path d="M 944 176 L 981 176 L 981 764 L 944 764 Z" fill="url(#{{id}}-pilaster-r)"/>
    <path d="M 944 176 L 981 176 L 981 764 L 944 764 Z" fill="url(#{{id}}-wood-v)" opacity="0.54"/>
    <path d="M 944 176 L 981 176 L 981 764 L 944 764 Z" fill="url(#{{id}}-tooth-a)" opacity="0.52"/>
    <!-- Twin carved pilaster flutes -->
    <rect x="27" y="192" width="8.5" height="532" rx="4" fill="url(#{{id}}-flute)"/>
    <rect x="40" y="192" width="8.5" height="532" rx="4" fill="url(#{{id}}-flute)"/>
    <rect x="951.5" y="192" width="8.5" height="532" rx="4" fill="url(#{{id}}-flute)"/>
    <rect x="964.5" y="192" width="8.5" height="532" rx="4" fill="url(#{{id}}-flute)"/>

    <!-- Gracefully slim arched honey-oak upper crown sealing 100% of top rx=44 clip & opening dome to y=62..68! -->
    <path d="M 16 178 L 16 84 C 16 54 34 42 58 42 C 74 42 86 45 102 44 C 186 32 292 25 426 26 C 454 18 478 12 500 12 C 522 12 546 18 574 26 C 708 25 814 32 898 44 C 914 45 926 42 942 42 C 966 42 984 54 984 84 L 984 178 L 944 178 C 936 122 892 86 812 70 C 724 54 620 52 552 60 C 528 64 512 70 500 76 C 488 70 472 64 448 60 C 380 52 276 54 188 70 C 108 86 64 122 56 178 Z"
          fill="url(#{{id}}-crown)"/>
    <path d="M 16 178 L 16 84 C 16 54 34 42 58 42 C 74 42 86 45 102 44 C 186 32 292 25 426 26 C 454 18 478 12 500 12 C 522 12 546 18 574 26 C 708 25 814 32 898 44 C 914 45 926 42 942 42 C 966 42 984 54 984 84 L 984 178 L 944 178 C 936 122 892 86 812 70 C 724 54 620 52 552 60 C 528 64 512 70 500 76 C 488 70 472 64 448 60 C 380 52 276 54 188 70 C 108 86 64 122 56 178 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.56"/>
    <path d="M 16 178 L 16 84 C 16 54 34 42 58 42 C 74 42 86 45 102 44 C 186 32 292 25 426 26 C 454 18 478 12 500 12 C 522 12 546 18 574 26 C 708 25 814 32 898 44 C 914 45 926 42 942 42 C 966 42 984 54 984 84 L 984 178 L 944 178 C 936 122 892 86 812 70 C 724 54 620 52 552 60 C 528 64 512 70 500 76 C 488 70 472 64 448 60 C 380 52 276 54 188 70 C 108 86 64 122 56 178 Z"
          fill="url(#{{id}}-tooth-a)" opacity="0.50"/>

    <!-- Carved lower sill rail -->
    <rect x="14" y="754" width="972" height="27" rx="6" fill="url(#{{id}}-sill)"/>
    <rect x="14" y="754" width="972" height="27" rx="6" fill="url(#{{id}}-wood-h)" opacity="0.56"/>
    <rect x="14" y="754" width="972" height="27" rx="6" fill="url(#{{id}}-tooth-a)" opacity="0.46"/>
  </g>

  <g id="{{id}}-trim">
    <!-- Stepped column capitals -->
    <rect x="11" y="168" width="53" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.9"/>
    <rect x="16" y="179" width="43" height="6.5" rx="3" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
    <rect x="936" y="168" width="53" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.9"/>
    <rect x="941" y="179" width="43" height="6.5" rx="3" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>

    <!-- Warm sepia contour lines & sunlit bevel catchlights -->
    <path d="M 16 168 L 16 84 C 16 54 34 42 58 42 C 74 42 86 45 102 44 C 186 32 292 25 426 26 C 454 18 478 12 500 12 C 522 12 546 18 574 26 C 708 25 814 32 898 44 C 914 45 926 42 942 42 C 966 42 984 54 984 84 L 984 168"
          fill="none" stroke="${INK.warm}" stroke-width="2.15" stroke-linejoin="round"/>
    <path d="M 56 168 C 64 122 108 86 188 70 C 276 54 380 52 448 60 C 472 64 488 70 500 76 C 512 70 528 64 552 60 C 620 52 724 54 812 70 C 892 86 936 122 944 168"
          fill="none" stroke="${INK.warm}" stroke-width="2.1" stroke-linejoin="round"/>
    <!-- Inner carved moulding groove following the arched beam -->
    <path d="M 96 58 C 186 44 294 38 428 40 M 572 40 C 706 38 814 44 904 58"
          fill="none" stroke="#8C4F1A" stroke-width="1.55" stroke-linecap="round" opacity="0.65"/>
    <path d="M 102 49 C 190 36 296 30 426 31 M 574 31 C 704 30 810 36 898 49"
          fill="none" stroke="#FFF4C8" stroke-width="1.55" stroke-linecap="round" opacity="0.72"/>

    <path d="M 19 186 L 19 732 M 56 186 L 56 754 M 944 186 L 944 754 M 981 186 L 981 732"
          fill="none" stroke="${INK.warm}" stroke-width="2.05"/>
    <rect x="14" y="754" width="972" height="27" rx="6" fill="none" stroke="${INK.warm}" stroke-width="2.1"/>
    <path d="M 76 758 L 336 758 M 378 758 L 692 758 M 730 758 L 924 758"
          fill="none" stroke="#FFF4C8" stroke-width="1.9" stroke-linecap="round" opacity="0.82"/>
  </g>

  <g id="{{id}}-carvings">
    <!-- Central botanical shell palmette crest -->
    <g id="{{id}}-crest">
      <path d="M 438 48 C 458 31 478 20 500 20 C 522 20 542 31 562 48 C 542 63 522 70 500 76 C 478 70 458 63 438 48 Z" fill="url(#{{id}}-hollow)"/>
      <path d="M 493 60 C 474 60 456 53 444 42 C 458 36 474 42 493 55 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 496 58 C 479 48 468 36 467 26 C 481 24 492 37 497 54 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 500 59 C 492 43 492 28 500 20 C 508 28 508 43 500 59 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.45" stroke-linejoin="round"/>
      <path d="M 504 58 C 521 48 532 36 533 26 C 519 24 508 37 503 54 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 507 60 C 526 60 544 53 556 42 C 542 36 526 42 507 55 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 500 28 L 500 54 M 475 34 L 494 53 M 525 34 L 506 53" fill="none" stroke="#FFF4C8" stroke-width="1.0" opacity="0.65"/>
      <circle cx="500" cy="59" r="4.6" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.3"/>
    </g>
    <!-- Sculpted corner acanthus leaf scrolls -->
    <g id="{{id}}-scroll-l">
      <path d="M 30 108 C 22 82 28 56 46 48 C 59 48 61 69 46 96 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 44 110 C 50 82 68 62 94 58 C 102 64 88 86 58 112 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 48 130 C 62 104 86 84 108 80 C 106 90 84 110 54 134 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 24 160 C 22 136 28 114 44 106 C 50 120 46 142 36 162 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
    </g>
    <g id="{{id}}-scroll-r">
      <path d="M 970 108 C 978 82 972 56 954 48 C 941 48 939 69 954 96 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 956 110 C 950 82 932 62 906 58 C 898 64 912 86 942 112 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 952 130 C 938 104 914 84 892 80 C 894 90 916 110 946 134 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M 976 160 C 978 136 972 114 956 106 C 950 120 954 142 964 162 Z" fill="url(#{{id}}-petal)" stroke="#743E16" stroke-width="1.35" stroke-linejoin="round"/>
    </g>

    <!-- Bottom-left & bottom-right carved circular brass star medallions -->
    <g id="{{id}}-bottom-stars">
      <circle cx="44" cy="754" r="30.5" fill="url(#{{id}}-collar)" stroke="${INK.deep}" stroke-width="2.1"/>
      <circle cx="44" cy="754" r="24" fill="url(#{{id}}-medallion-bg)" stroke="${INK.warm}" stroke-width="1.5"/>
      <path d="${star5Path(44, 754, 19.5, 8.2)}" fill="url(#{{id}}-star-gold)" stroke="${INK.deep}" stroke-width="1.45" stroke-linejoin="round"/>

      <circle cx="956" cy="754" r="30.5" fill="url(#{{id}}-collar)" stroke="${INK.deep}" stroke-width="2.1"/>
      <circle cx="956" cy="754" r="24" fill="url(#{{id}}-medallion-bg)" stroke="${INK.warm}" stroke-width="1.5"/>
      <path d="${star5Path(956, 754, 19.5, 8.2)}" fill="url(#{{id}}-star-gold)" stroke="${INK.deep}" stroke-width="1.45" stroke-linejoin="round"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 3. SUPPORTING SKIES, WALNUT FLOOR, CHARTS & RUGS
 * ============================================================================ */

function buildStarfieldDots(seed: number, count: number): string {
  const rng = makeRng(seed);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = 14 + rng() * 864;
    const y = 12 + rng() * 444;
    const r = 0.65 + rng() * 1.95;
    const col = i % 5 === 0 ? '#FFF7B4' : i % 5 === 1 ? '#E6F0FF' : i % 5 === 2 ? '#FFE694' : '#DCE4FF';
    out.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f2(r)}" fill="${col}" opacity="${f2(0.36 + rng() * 0.62)}"/>`);
  }
  return out.join('');
}

const observatorySkyStars: SvgAssetDef = {
  id: 'observatory-sky-stars',
  name: 'Starlit midnight dome',
  ariaLabel: 'Deep velvety cobalt-indigo night sky sparkling with painterly Milky Way nebula washes, dense golden dust starfields, and varied storybook stars',
  viewBox: '0 0 892 500',
  group: 'room-support',
  body: `
  <defs>
    ${paperToothDefs('{{id}}', '#0E1236', '#9BB0F0', 1421, 0.26, 0.18)}
    <filter id="{{id}}-nebula" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="16"/>
    </filter>
    <radialGradient id="{{id}}-night" cx="50%" cy="26%" r="76%">
      <stop offset="0%" stop-color="#3C4CA4"/>
      <stop offset="46%" stop-color="#26317A"/>
      <stop offset="84%" stop-color="#171E54"/>
      <stop offset="100%" stop-color="#0E1238"/>
    </radialGradient>
    <radialGradient id="{{id}}-star-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF5AE" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#FFE082" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFF5AE" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-star-sky">
    <rect x="0" y="0" width="892" height="500" fill="url(#{{id}}-night)"/>
    <!-- Painterly Milky Way nebula & glowing periwinkle-lavender twilight behind arched windows -->
    <g filter="url(#{{id}}-nebula)">
      <ellipse cx="446" cy="144" rx="380" ry="120" fill="#5B6EC8" opacity="0.34"/>
      <ellipse cx="268" cy="176" rx="190" ry="82" fill="#788AE4" opacity="0.26"/>
      <ellipse cx="648" cy="158" rx="195" ry="84" fill="#7D6CD6" opacity="0.24"/>
      <ellipse cx="448" cy="112" rx="220" ry="64" fill="#8C9CF0" opacity="0.18"/>
      <!-- Soft periwinkle-lavender moonlight glowing through the 3 arched windows (matching 14-Observatory.png!) -->
      <ellipse cx="269" cy="378" rx="68" ry="96" fill="#9EB0F6" opacity="0.72"/>
      <ellipse cx="610" cy="386" rx="68" ry="96" fill="#A6B4F8" opacity="0.72"/>
      <ellipse cx="736" cy="372" rx="68" ry="96" fill="#9EB0F6" opacity="0.70"/>
    </g>
    <rect x="0" y="0" width="892" height="500" fill="url(#{{id}}-tooth-a)"/>
    <rect x="0" y="0" width="892" height="500" fill="url(#{{id}}-tooth-b)"/>

    <!-- Rich dense twinkling pinprick starfield (230 dust stars across dome & windows!) -->
    <g id="{{id}}-pinpricks">${buildStarfieldDots(1422, 230)}</g>

    <!-- Varied golden 4-point storybook sparkle stars across ALL 7 dome panels -->
    <g id="{{id}}-hero-stars">
      <circle cx="154" cy="154" r="16" fill="url(#{{id}}-star-halo)"/>
      <circle cx="272" cy="166" r="26" fill="url(#{{id}}-star-halo)"/>
      <circle cx="388" cy="122" r="28" fill="url(#{{id}}-star-halo)"/>
      <circle cx="464" cy="184" r="26" fill="url(#{{id}}-star-halo)"/>
      <circle cx="518" cy="102" r="20" fill="url(#{{id}}-star-halo)"/>
      <circle cx="672" cy="144" r="22" fill="url(#{{id}}-star-halo)"/>
      <circle cx="776" cy="158" r="16" fill="url(#{{id}}-star-halo)"/>
      ${star4(92, 178, 9)}
      ${star4(154, 154, 12)}
      ${star4(212, 118, 9)}
      ${star4(272, 166, 20)}
      ${star4(236, 204, 8)}
      ${star4(328, 86, 11)}
      ${star4(388, 122, 22)}
      ${star4(356, 206, 9)}
      ${star4(464, 184, 21)}
      ${star4(426, 72, 8)}
      ${star4(518, 102, 13)}
      ${star4(578, 136, 14)}
      ${star4(620, 82, 9)}
      ${star4(672, 144, 16)}
      ${star4(724, 110, 9)}
      ${star4(776, 158, 12)}
      ${star4(816, 188, 8)}
      ${star4(268, 354, 8)}
      ${star4(280, 412, 6)}
      ${star4(610, 366, 8)}
      ${star4(598, 422, 6)}
      ${star4(736, 354, 8)}
    </g>
  </g>`,
};

const observatorySkyAurora: SvgAssetDef = {
  id: 'observatory-sky-aurora',
  name: 'Aurora northern lights dome',
  ariaLabel: 'Midnight arctic dome glowing with sweeping sinuous translucent emerald, chartreuse, aqua, and orchid-violet watercolor northern lights curtains and sparkling stars',
  viewBox: '0 0 892 500',
  group: 'room-support',
  body: `
  <defs>
    ${paperToothDefs('{{id}}', '#0E1438', '#C6F4FA', 1425, 0.24, 0.20)}
    <filter id="{{id}}-wash-lg" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="11"/>
    </filter>
    <filter id="{{id}}-wash-md" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="5.5"/>
    </filter>
    <filter id="{{id}}-wash-sm" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <radialGradient id="{{id}}-arctic-sky" cx="50%" cy="28%" r="76%">
      <stop offset="0%" stop-color="#2B3984"/>
      <stop offset="52%" stop-color="#19225C"/>
      <stop offset="100%" stop-color="#0D1238"/>
    </radialGradient>
    <linearGradient id="{{id}}-curtain-emerald" x1="0" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#5AF6B8" stop-opacity="0.12"/>
      <stop offset="30%" stop-color="#76FFBE" stop-opacity="0.88"/>
      <stop offset="72%" stop-color="#B8FFDC" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#8C66EE" stop-opacity="0.14"/>
    </linearGradient>
    <linearGradient id="{{id}}-curtain-orchid" x1="0" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#9660F6" stop-opacity="0.10"/>
      <stop offset="38%" stop-color="#DA80FA" stop-opacity="0.86"/>
      <stop offset="76%" stop-color="#FFAEE8" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#74FAD0" stop-opacity="0.10"/>
    </linearGradient>
    <linearGradient id="{{id}}-curtain-lime" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7EFFB0" stop-opacity="0.10"/>
      <stop offset="48%" stop-color="#A8FFC4" stop-opacity="0.96"/>
      <stop offset="86%" stop-color="#EEFFE0" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#D494FA" stop-opacity="0.12"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-aurora-sky">
    <rect x="0" y="0" width="892" height="500" fill="url(#{{id}}-arctic-sky)"/>

    <!-- Layer 1: Sculpted luminous emerald & orchid watercolor washes with rich dark-cobalt sky contrast above -->
    <g filter="url(#{{id}}-wash-lg)">
      <!-- Sinuous left-to-center-to-right sweeping aurora halo (leaving dark starry cobalt above!) -->
      <path d="M 96 226 C 148 164 214 146 278 178 C 324 200 356 154 398 92 C 436 38 486 24 510 58 C 524 80 484 126 446 168 C 424 192 442 224 494 218 C 562 210 622 146 694 148 C 750 150 788 184 812 224 L 748 242 C 698 198 634 196 568 232 C 506 264 420 266 378 228 C 350 202 326 232 256 236 C 194 240 144 224 96 226 Z"
            fill="url(#{{id}}-curtain-emerald)" opacity="0.86"/>
      <!-- Intertwined orchid-magenta secondary aurora veil -->
      <path d="M 134 218 C 192 178 264 164 334 198 C 388 224 438 196 502 170 C 578 140 658 164 736 214 L 688 242 C 618 206 544 198 476 232 C 414 262 346 254 278 228 C 224 208 176 220 134 218 Z"
            fill="url(#{{id}}-curtain-orchid)" opacity="0.88"/>
      <!-- Soft periwinkle & aurora-tinted moonlight glowing through arched windows -->
      <ellipse cx="269" cy="378" rx="68" ry="96" fill="#92C6F8" opacity="0.72"/>
      <ellipse cx="610" cy="386" rx="68" ry="96" fill="#B2A4FA" opacity="0.72"/>
      <ellipse cx="736" cy="372" rx="68" ry="96" fill="#92C6F8" opacity="0.68"/>
    </g>

    <!-- Layer 2: Crisp-yet-feathered sinuous S-curved emerald & magenta aurora curtains matching 14-Observatory.png Look B! -->
    <g filter="url(#{{id}}-wash-md)">
      <!-- Iconic center dramatic S-curve emerald ribbon -->
      <path d="M 488 26 C 452 54 414 88 386 134 C 362 174 370 222 414 242 C 460 262 528 232 568 196 C 516 214 452 218 424 196 C 402 178 416 144 452 114 C 488 84 516 54 488 26 Z"
            fill="url(#{{id}}-curtain-lime)" opacity="0.96"/>
      <!-- Left panel curling emerald ribbon -->
      <path d="M 118 220 C 164 166 222 152 288 182 C 322 198 346 184 358 164 C 338 208 288 226 234 208 C 190 194 156 210 118 220 Z"
            fill="url(#{{id}}-curtain-lime)" opacity="0.92"/>
      <!-- Right panel arching emerald ribbon -->
      <path d="M 564 166 C 626 128 702 132 768 182 C 788 198 802 214 812 228 C 768 194 712 168 648 176 C 612 180 584 188 564 166 Z"
            fill="url(#{{id}}-curtain-lime)" opacity="0.90"/>
      <!-- Radiant orchid-violet inner curtain weaving right beneath the emerald S-curve -->
      <path d="M 432 232 C 478 188 542 162 612 170 C 664 176 704 202 728 224 C 674 206 616 196 554 216 C 508 230 468 244 432 232 Z"
            fill="url(#{{id}}-curtain-orchid)" opacity="0.94"/>
      <path d="M 158 208 C 204 172 264 162 320 190 C 280 202 222 198 158 208 Z"
            fill="url(#{{id}}-curtain-orchid)" opacity="0.84"/>
    </g>

    <!-- Layer 3: Delicate vertical luminous aurora curtain shimmer rays -->
    <g filter="url(#{{id}}-wash-sm)" stroke-linecap="round">
      <path d="M 398 192 L 414 114 M 424 184 L 444 96 M 452 168 L 474 72 M 478 148 L 500 50 M 504 134 L 522 58"
            stroke="#EAFFF2" stroke-width="5.2" opacity="0.68"/>
      <path d="M 484 218 L 502 154 M 514 212 L 534 146 M 546 206 L 566 142 M 580 202 L 598 146 M 614 204 L 628 156"
            stroke="#FFE0FA" stroke-width="4.8" opacity="0.62"/>
      <path d="M 176 212 L 194 166 M 206 204 L 224 158 M 238 202 L 254 160 M 268 206 L 284 164"
            stroke="#D6FFE8" stroke-width="4.4" opacity="0.58"/>
      <path d="M 652 184 L 670 134 M 684 186 L 702 138 M 716 196 L 732 152 M 748 212 L 760 172"
            stroke="#D6FFE8" stroke-width="4.4" opacity="0.58"/>
    </g>

    <rect x="0" y="0" width="892" height="500" fill="url(#{{id}}-tooth-a)"/>
    <rect x="0" y="0" width="892" height="500" fill="url(#{{id}}-tooth-b)"/>

    <!-- Sparkling arctic starfield shining cleanly through the translucent aurora -->
    <g id="{{id}}-arctic-pinpricks">${buildStarfieldDots(1426, 150)}</g>
    <g id="{{id}}-arctic-stars">
      ${star4(116, 152, 9)}
      ${star4(182, 118, 10)}
      ${star4(324, 96, 12)}
      ${star4(420, 88, 13)}
      ${star4(580, 92, 10)}
      ${star4(668, 92, 12)}
      ${star4(754, 124, 11)}
      ${star4(808, 162, 8)}
      ${star4(268, 358, 7)}
      ${star4(610, 368, 7)}
    </g>
  </g>`,
};

function buildWalnutFloor(p: string): string {
  const rng = makeRng(1431);
  const tones = ['#925E3A', '#7C4D2D', '#9E6A42', '#704325', '#885633', '#96623D'];
  const ys = [0, 18, 38, 62, 90, 122, 146];
  const elems: string[] = [];

  for (let r = 0; r < ys.length - 1; r++) {
    const y0 = ys[r]!;
    const y1 = ys[r + 1]!;
    const joints: number[] = [0];
    let cx = 104 + ((r * 139) % 195);
    while (cx < 824) {
      joints.push(cx);
      cx += 204 + Math.round(rng() * 145);
    }
    joints.push(892);
    for (let j = 0; j < joints.length - 1; j++) {
      const x0 = joints[j]!;
      const x1 = joints[j + 1]!;
      const slant0 = ((x0 - 446) / 446) * (y1 - y0) * 0.36;
      const slant1 = ((x1 - 446) / 446) * (y1 - y0) * 0.36;
      const bx0 = j === 0 ? 0 : x0 + slant0;
      const bx1 = j === joints.length - 2 ? 892 : x1 + slant1;
      const fill = tones[(r * 3 + j + Math.floor(rng() * 2)) % tones.length]!;
      elems.push(`<polygon points="${f1(x0)},${y0} ${f1(x1)},${y0} ${f1(bx1)},${y1} ${f1(bx0)},${y1}" fill="${fill}"/>`);
      if (j > 0) elems.push(`<line x1="${f1(x0)}" y1="${y0}" x2="${f1(bx0)}" y2="${y1}" stroke="#3C1E0C" stroke-width="1.35" opacity="0.68"/>`);
    }
    elems.push(
      `<line x1="0" y1="${y1}" x2="892" y2="${y1}" stroke="#3C1E0C" stroke-width="${r >= 3 ? 1.55 : 1.25}" opacity="0.72"/>`,
      `<line x1="0" y1="${y0 + 1.4}" x2="892" y2="${y0 + 1.4}" stroke="#DCA878" stroke-width="0.9" opacity="0.28"/>`,
    );
  }

  return `
  <defs>
    ${woodGrainDefs(p, 1432, '#42200C', '#D8A474')}
    ${paperToothDefs(p, '#42200C', '#D8A474', 1433, 0.20, 0.16)}
    <linearGradient id="${p}-wall-ao" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#200E06" stop-opacity="0.52"/>
      <stop offset="44%" stop-color="#34180A" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#34180A" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${p}-warm-glow" cx="50%" cy="54%" r="54%">
      <stop offset="0%" stop-color="#F8D28E" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#F8D28E" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="${p}-walnut-floor">
    ${elems.join('')}
    <rect x="0" y="0" width="892" height="146" fill="url(#${p}-wood-h)" opacity="0.56"/>
    <rect x="0" y="0" width="892" height="146" fill="url(#${p}-tooth-a)" opacity="0.58"/>
    <rect x="0" y="0" width="892" height="54" fill="url(#${p}-wall-ao)"/>
    <rect x="0" y="0" width="892" height="146" fill="url(#${p}-warm-glow)"/>
  </g>`;
}

const observatoryFloorWalnut: SvgAssetDef = {
  id: 'observatory-floor-walnut',
  name: 'Observatory walnut boards',
  ariaLabel: 'Polished warm walnut observatory floorboards with hand-drawn timber grain and warm shadows',
  viewBox: '0 0 892 146',
  group: 'room-support',
  body: buildWalnutFloor('{{id}}'),
};

const observatoryChartsCelestial: SvgAssetDef = {
  id: 'observatory-charts-celestial',
  name: 'Golden celestial chart',
  ariaLabel: 'Perspective-angled hanging parchment scroll star-wheel constellation chart in gilt ink on midnight indigo',
  viewBox: '0 0 810 264',
  group: 'room-support',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    ${paperToothDefs('{{id}}', '#191D48', '#FCE6A4', 1441, 0.24, 0.24)}
    <filter id="{{id}}-sh" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <radialGradient id="{{id}}-map-bg" cx="46%" cy="44%" r="64%">
      <stop offset="0%" stop-color="#3E488A"/>
      <stop offset="64%" stop-color="#283068"/>
      <stop offset="100%" stop-color="#1B214E"/>
    </radialGradient>
  </defs>
  <!-- Perspective-slanted hanging scroll celestial map on curved left wall -->
  <g id="{{id}}-star-chart" transform="translate(8, 12)" stroke-linejoin="round">
    <polygon points="10,28 168,58 168,244 10,240" fill="#180F2A" opacity="0.38" filter="url(#{{id}}-sh)"/>
    <!-- Brass nail & hanging cord -->
    <circle cx="24" cy="7" r="4.5" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.3"/>
    <path d="M 24 10 L 18 24 M 24 10 L 148 48" fill="none" stroke="#C8A26A" stroke-width="1.6"/>
    <!-- Parchment gold border & deep indigo celestial chart -->
    <polygon points="8,24 162,54 162,238 8,234" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <polygon points="16,33 154,60 154,227 16,223" fill="url(#{{id}}-map-bg)" stroke="${INK.deep}" stroke-width="1.5"/>
    <polygon points="16,33 154,60 154,227 16,223" fill="url(#{{id}}-tooth-a)" opacity="0.72"/>
    <polygon points="16,33 154,60 154,227 16,223" fill="url(#{{id}}-tooth-b)" opacity="0.54"/>
    <!-- Turned top & bottom wooden scroll rods -->
    <polygon points="2,18 168,50 166,60 2,28" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.9"/>
    <polygon points="4,229 166,233 166,242 4,238" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.9"/>

    <!-- Vintage gold-ink celestial planisphere & delicate constellations -->
    <g transform="translate(85, 134) skewY(8.5)" fill="none" stroke="#F8D878" stroke-linecap="round">
      <ellipse cx="0" cy="0" rx="58" ry="70" stroke-width="1.6" opacity="0.92"/>
      <ellipse cx="0" cy="0" rx="50" ry="60" stroke-width="0.95" stroke-dasharray="3.5 2.5" opacity="0.82"/>
      <ellipse cx="0" cy="0" rx="34" ry="42" stroke-width="0.85" opacity="0.62"/>
      <ellipse cx="0" cy="0" rx="18" ry="22" stroke-width="0.8" opacity="0.56"/>
      <path d="M -54 -20 Q 0 18 54 20 M -54 24 Q 0 -14 54 -22" stroke-width="0.8" stroke-dasharray="2.5 2.5" opacity="0.56"/>
      <line x1="0" y1="-70" x2="0" y2="70" stroke-width="0.85" opacity="0.52"/>
      <line x1="-58" y1="0" x2="58" y2="0" stroke-width="0.85" opacity="0.52"/>
      <!-- Delicate constellation traces -->
      <polyline points="-38,-28 -18,-40 4,-22 24,-36 38,-18" stroke-width="1.2" stroke="#FFF4B6"/>
      <polyline points="-34,20 -10,10 14,28 32,12 40,26" stroke-width="1.2" stroke="#FFF4B6"/>
      <polyline points="-20,-6 2,4 20,-10" stroke-width="1.05" stroke="#FFF4B6"/>
      <g fill="#FFF7C4" stroke="none">
        <circle cx="-38" cy="-28" r="2.2"/><circle cx="-18" cy="-40" r="2.5"/><circle cx="4" cy="-22" r="2.2"/>
        <circle cx="24" cy="-36" r="2.5"/><circle cx="38" cy="-18" r="2.0"/>
        <circle cx="-34" cy="20" r="2.2"/><circle cx="-10" cy="10" r="2.5"/><circle cx="14" cy="28" r="2.2"/>
        <circle cx="32" cy="12" r="2.2"/><circle cx="40" cy="26" r="1.9"/>
        <circle cx="-26" cy="-4" r="1.4"/><circle cx="26" cy="4" r="1.4"/><circle cx="-6" cy="-50" r="1.5"/>
        <circle cx="8" cy="48" r="1.5"/><circle cx="-42" cy="-2" r="1.4"/><circle cx="42" cy="-6" r="1.4"/>
      </g>
      ${star4(-46, -54, 6.2)}${star4(46, -54, 6.2)}${star4(-46, 54, 6.2)}${star4(46, 54, 6.2)}
    </g>
  </g>`,
};

const observatoryChartsAurora: SvgAssetDef = {
  id: 'observatory-charts-aurora',
  name: 'Arctic aurora and moon charts',
  ariaLabel: 'Perspective-framed painted aurora borealis alpine print on the left wall and framed lunar phases mountain print on the right wall',
  viewBox: '0 0 810 264',
  group: 'room-support',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    ${paperToothDefs('{{id}}', '#202658', '#FFF6DC', 1445, 0.22, 0.24)}
    <filter id="{{id}}-sh" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <filter id="{{id}}-mini-blur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4.6"/>
    </filter>
    <filter id="{{id}}-mini-soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
    <linearGradient id="{{id}}-sky-l" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E2558"/><stop offset="64%" stop-color="#2E3B7C"/><stop offset="100%" stop-color="#4A5496"/>
    </linearGradient>
    <linearGradient id="{{id}}-sky-r" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#28316A"/><stop offset="68%" stop-color="#3E4884"/><stop offset="100%" stop-color="#6068A0"/>
    </linearGradient>
    <clipPath id="{{id}}-clip-left">
      <polygon points="18,34 152,66 152,202 18,198"/>
    </clipPath>
    <clipPath id="{{id}}-clip-right">
      <polygon points="674,66 784,48 784,224 674,224"/>
    </clipPath>
  </defs>
  <g id="{{id}}-arctic-charts" stroke-linejoin="round">
    <!-- Left perspective-angled framed Aurora Borealis over detailed snowy alpine peaks -->
    <g transform="translate(8, 12)">
      <polygon points="10,26 168,60 168,218 10,214" fill="#180F2A" opacity="0.38" filter="url(#{{id}}-sh)"/>
      <!-- Hanging nail & twin twine -->
      <circle cx="24" cy="7" r="4" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.2"/>
      <line x1="24" y1="10" x2="18" y2="24" stroke="#C8A26A" stroke-width="1.5"/>
      <!-- Carved golden oak picture frame -->
      <polygon points="8,24 162,58 162,212 8,208" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
      <polygon points="18,34 152,66 152,202 18,198" fill="url(#{{id}}-sky-l)" stroke="${INK.deep}" stroke-width="1.5"/>
      <g clip-path="url(#{{id}}-clip-left)">
        <!-- Sinuous painterly emerald & violet aurora ribbons inside miniature canvas -->
        <g filter="url(#{{id}}-mini-blur)">
          <path d="M 16 156 C 34 102 62 84 96 108 C 122 126 140 144 156 132 L 156 170 L 16 170 Z" fill="#68FAC6" opacity="0.88"/>
          <path d="M 42 128 C 72 92 112 104 154 152 L 154 174 L 46 170 Z" fill="#DE88FA" opacity="0.86"/>
        </g>
        <g filter="url(#{{id}}-mini-soft)">
          <path d="M 22 154 C 42 114 68 100 98 118 C 120 132 138 148 152 142 C 130 158 104 146 82 132 C 58 118 40 138 22 154 Z" fill="#BEFFE4" opacity="0.92"/>
        </g>
        <!-- Tiny canvas stars -->
        <g fill="#FFF6C4" opacity="0.9">
          <circle cx="38" cy="56" r="1.4"/><circle cx="72" cy="64" r="1.6"/><circle cx="114" cy="76" r="1.4"/>
          <circle cx="136" cy="88" r="1.3"/><circle cx="52" cy="76" r="1.2"/>
        </g>
        <!-- Faceted multi-ridge snow-capped alpine mountains -->
        <polygon points="14,200 44,162 66,178 96,154 128,174 156,164 156,204 14,204" fill="#F2F6FF" stroke="#6E80A8" stroke-width="1.2"/>
        <!-- Shaded cobalt-lavender shadow faces of the alpine peaks -->
        <polygon points="44,162 58,184 36,200 14,200" fill="#8C9EC8"/>
        <polygon points="96,154 114,182 94,202 76,202" fill="#8294C0"/>
        <polygon points="128,174 146,192 124,204 112,204" fill="#7C8EBA"/>
        <polygon points="14,194 46,176 74,192 108,176 156,198 156,204 14,204" fill="#B4C2E2" opacity="0.72"/>
        <rect x="14" y="30" width="144" height="176" fill="url(#{{id}}-tooth-a)" opacity="0.62"/>
      </g>
    </g>

    <!-- Right perspective-angled framed Lunar Phases mountain print (room x=724..858, y=296..500) -->
    <g transform="translate(0, 14)">
      <polygon points="666,60 798,40 798,238 666,238" fill="#180F2A" opacity="0.40" filter="url(#{{id}}-sh)"/>
      <polygon points="664,56 794,38 794,234 664,234" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
      <polygon points="674,66 784,48 784,224 674,224" fill="url(#{{id}}-sky-r)" stroke="${INK.deep}" stroke-width="1.5"/>
      <g clip-path="url(#{{id}}-clip-right)">
        <!-- Soft luminous lunar glow -->
        <circle cx="729" cy="144" r="28" fill="#FFF4C8" opacity="0.22"/>
        <circle cx="729" cy="96" r="24" fill="#FFF4C8" opacity="0.18"/>
        <!-- Solid luminous golden crescent moon (properly thick C-crescent!) above detailed cratered full moon -->
        <path d="M 736 82 A 15.5 15.5 0 1 0 736 110 A 14 14 0 0 1 736 82 Z" fill="#FFF2AE" stroke="#C49A48" stroke-width="1.1" stroke-linejoin="round"/>
        <circle cx="729" cy="144" r="16" fill="#FCF2DA" stroke="#BDA682" stroke-width="1.2"/>
        <circle cx="723" cy="139" r="4.5" fill="#D8C6A2" opacity="0.68"/>
        <circle cx="735" cy="148" r="3.8" fill="#D8C6A2" opacity="0.64"/>
        <circle cx="728" cy="153" r="2.8" fill="#D8C6A2" opacity="0.58"/>
        <!-- Detailed faceted snowy alpine mountain range at canvas base -->
        <polygon points="672,226 702,190 722,202 748,184 786,214 786,226" fill="#EEF2FC" stroke="#7686B0" stroke-width="1.2"/>
        <polygon points="702,190 718,210 698,226 672,226" fill="#8C9CC6"/>
        <polygon points="748,184 764,208 746,226 728,226" fill="#8292BE"/>
        ${star4(694, 94, 5.5)}${star4(764, 108, 5.5)}${star4(692, 152, 5)}${star4(764, 154, 5)}
        <g fill="#FFF6C4" opacity="0.86">
          <circle cx="708" cy="74" r="1.4"/><circle cx="754" cy="72" r="1.4"/>
          <circle cx="702" cy="126" r="1.3"/><circle cx="758" cy="130" r="1.3"/>
        </g>
        <rect x="672" y="44" width="116" height="184" fill="url(#{{id}}-tooth-a)" opacity="0.62"/>
      </g>
    </g>
  </g>`,
};

function buildStargazerRug(p: string): string {
  const rng = makeRng(1451);
  const stars: string[] = [];
  for (let i = 0; i < 28; i++) {
    const ang = (i / 28) * Math.PI * 2;
    const rad = 0.68 + (i % 3) * 0.08;
    const x = 310 + Math.cos(ang) * 246 * rad;
    const y = 58 + Math.sin(ang) * 39 * rad;
    stars.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5 + rng() * 1.4)}" fill="#FCE694" opacity="0.88"/>`);
  }
  return `
  <defs>
    ${paperToothDefs(p, '#1C1E4E', '#FCE8AA', 1452, 0.28, 0.28)}
    <filter id="${p}-sh" x="-8%" y="-30%" width="116%" height="160%">
      <feGaussianBlur stdDeviation="4.0"/>
    </filter>
    <radialGradient id="${p}-wool" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#5860AA"/>
      <stop offset="62%" stop-color="#3C4488"/>
      <stop offset="100%" stop-color="#252B62"/>
    </radialGradient>
  </defs>
  <g id="${p}-rug">
    <ellipse cx="310" cy="64" rx="302" ry="49" fill="#1C0C04" opacity="0.34" filter="url(#${p}-sh)"/>
    <ellipse cx="310" cy="58" rx="298" ry="47" fill="#E8BE6A" stroke="${INK.deep}" stroke-width="2.2"/>
    <ellipse cx="310" cy="58" rx="284" ry="42" fill="url(#${p}-wool)" stroke="${INK.deep}" stroke-width="1.6"/>
    <ellipse cx="310" cy="58" rx="258" ry="36" fill="none" stroke="#F8D87A" stroke-width="1.8" opacity="0.86"/>
    <ellipse cx="310" cy="58" rx="230" ry="30" fill="none" stroke="#F8D87A" stroke-width="1.4" stroke-dasharray="7 5" opacity="0.74"/>
    ${stars.join('')}
    <!-- Central foreshortened golden 8-point compass star matching 14-Observatory.png Look A -->
    <g transform="translate(310,58) scale(1.18,0.38)" fill="#FCE27C" stroke="#9A6818" stroke-width="1.5" stroke-linejoin="round">
      <polygon points="0,-74 12,-14 74,0 12,14 0,74 -12,14 -74,0 -12,-14"/>
      <polygon points="0,-44 16,-16 44,0 16,16 0,44 -16,16 -44,0 -16,-16" opacity="0.82"/>
    </g>
    <g transform="translate(152,58) scale(0.95,0.44)">${star4(0, 0, 17, '#FCE484', '#9A6818')}</g>
    <g transform="translate(468,58) scale(0.95,0.44)">${star4(0, 0, 17, '#FCE484', '#9A6818')}</g>
    <g transform="translate(226,40) scale(0.92,0.42)"><path d="${star5Path(0, 0, 14, 5.5)}" fill="#FCE484" stroke="#9A6818" stroke-width="1.2"/></g>
    <g transform="translate(394,40) scale(0.92,0.42)"><path d="${star5Path(0, 0, 14, 5.5)}" fill="#FCE484" stroke="#9A6818" stroke-width="1.2"/></g>
    <g transform="translate(222,74) scale(0.92,0.42)"><path d="${star5Path(0, 0, 13, 5.2)}" fill="#FCE484" stroke="#9A6818" stroke-width="1.2"/></g>
    <g transform="translate(398,74) scale(0.92,0.42)"><path d="${star5Path(0, 0, 13, 5.2)}" fill="#FCE484" stroke="#9A6818" stroke-width="1.2"/></g>
    <ellipse cx="310" cy="58" rx="296" ry="46" fill="url(#${p}-tooth-a)"/>
    <ellipse cx="310" cy="58" rx="296" ry="46" fill="url(#${p}-tooth-b)"/>
  </g>`;
}

function buildMoonRug(p: string): string {
  return `
  <defs>
    ${paperToothDefs(p, '#1C4858', '#FFF6DA', 1455, 0.28, 0.28)}
    <filter id="${p}-sh" x="-8%" y="-30%" width="116%" height="160%">
      <feGaussianBlur stdDeviation="4.0"/>
    </filter>
    <radialGradient id="${p}-teal-wool" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#62A6B8"/>
      <stop offset="64%" stop-color="#417E94"/>
      <stop offset="100%" stop-color="#28586C"/>
    </radialGradient>
  </defs>
  <g id="${p}-rug">
    <ellipse cx="310" cy="64" rx="302" ry="49" fill="#1C0C04" opacity="0.34" filter="url(#${p}-sh)"/>
    <ellipse cx="310" cy="58" rx="298" ry="47" fill="#E0D8BE" stroke="${INK.deep}" stroke-width="2.2"/>
    <ellipse cx="310" cy="58" rx="284" ry="42" fill="url(#${p}-teal-wool)" stroke="${INK.deep}" stroke-width="1.6"/>
    <!-- Delicate curving pale-cream botanical vine arabesques matching 14-Observatory.png Look B -->
    <ellipse cx="310" cy="58" rx="258" ry="35" fill="none" stroke="#EAEEC0" stroke-width="1.7" opacity="0.82"/>
    <g fill="none" stroke="#F0F2CC" stroke-width="1.9" stroke-linecap="round" opacity="0.86">
      <path d="M 94 54 C 120 36 168 28 220 26 M 94 62 C 120 80 168 88 220 90"/>
      <path d="M 526 54 C 500 36 452 28 400 26 M 526 62 C 500 80 452 88 400 90"/>
      <path d="M 134 42 C 142 35 152 34 158 38 M 168 34 C 176 28 186 28 192 32"/>
      <path d="M 486 42 C 478 35 468 34 462 38 M 452 34 C 444 28 434 28 428 32"/>
      <path d="M 134 74 C 142 81 152 82 158 78 M 486 74 C 478 81 468 82 462 78"/>
    </g>
    <!-- Central foreshortened golden crescent moon & surrounding stars -->
    <g transform="translate(310,58) scale(1.42,0.48)">
      <path d="M 20 -42 A 45 45 0 1 0 20 42 A 34 34 0 1 1 20 -42 Z" fill="#FCE27E" stroke="#9A6818" stroke-width="2.0" stroke-linejoin="round"/>
    </g>
    <g transform="translate(196,60) scale(1.0,0.46)"><path d="${star5Path(0, 0, 16, 6.2)}" fill="#FCE484" stroke="#9A6818" stroke-width="1.2"/></g>
    <g transform="translate(424,60) scale(1.0,0.46)"><path d="${star5Path(0, 0, 16, 6.2)}" fill="#FCE484" stroke="#9A6818" stroke-width="1.2"/></g>
    <g transform="translate(242,40) scale(0.9,0.44)">${star4(0, 0, 11, '#FFF8CE', '#9A6818')}</g>
    <g transform="translate(382,42) scale(0.9,0.44)">${star4(0, 0, 11, '#FFF8CE', '#9A6818')}</g>
    <g transform="translate(358,76) scale(0.85,0.42)"><path d="${star5Path(0, 0, 11, 4.4)}" fill="#FFF4BC" stroke="#9A6818" stroke-width="1.0"/></g>
    <ellipse cx="310" cy="58" rx="296" ry="46" fill="url(#${p}-tooth-a)"/>
    <ellipse cx="310" cy="58" rx="296" ry="46" fill="url(#${p}-tooth-b)"/>
  </g>`;
}

const observatoryRugStargazer: SvgAssetDef = {
  id: 'observatory-rug-stargazer',
  name: 'Indigo compass rug',
  ariaLabel: 'Oval textured twilight-indigo wool observatory rug woven with a golden 8-point compass star and constellations',
  viewBox: '0 0 620 118',
  group: 'room-support',
  body: buildStargazerRug('{{id}}'),
};

const observatoryRugMoon: SvgAssetDef = {
  id: 'observatory-rug-moon',
  name: 'Cyan moon rug',
  ariaLabel: 'Oval textured arctic slate-teal wool rug woven with a golden crescent moon, stars, and cream botanical vine border',
  viewBox: '0 0 620 118',
  group: 'room-support',
  body: buildMoonRug('{{id}}'),
};

/* ============================================================================
 * 4. PAIR 1 — TELESCOPES (Burnished Brass & Patinated Verdigris Telescopes)
 *    Calibrated to exact 14-Observatory.png Look A [381,212,736,666] & Look B [389,219,721,663]
 * ============================================================================ */

function buildTelescopeMarkup(variant: 'brass' | 'verdigris', p: string): string {
  const isBrass = variant === 'brass';
  const tubeStops = isBrass
    ? ['#FFF9C2', '#F8C94E', '#C8841A', '#7A480C']
    : ['#9ED6CC', '#5A9A90', '#346B6A', '#1E4344'];
  const collarStops = isBrass
    ? ['#FFFCC8', '#F4C244', '#BE7A16', '#70400A']
    : ['#F8E6A4', '#D6B056', '#987228', '#5E4212'];
  const mountStops = isBrass
    ? ['#FFFAC6', '#F2C046', '#BC7816', '#72420C']
    : ['#F6F8FC', '#CBD2DE', '#8B95A6', '#525B6A'];
  const legStops = isBrass
    ? ['#5C2C0E', '#B46A28', '#E8AE5A', '#9A541C', '#4E240B']
    : ['#5C6574', '#BCC6D2', '#F2F5FA', '#949EAE', '#4C5462'];

  const starEmblem = !isBrass
    ? `
    <!-- Slender radiant inlaid golden 8-point North Star starburst on patinated verdigris tube -->
    <g transform="translate(278,94) rotate(-31)" fill="#FCE686" stroke="#8C5A14" stroke-width="0.95" stroke-linejoin="round">
      <polygon points="0,-29 3.0,-4.4 27,0 3.0,4.4 0,29 -3.0,4.4 -27,0 -3.0,-4.4"/>
      <polygon points="0,-16 2.2,-2.2 16,0 2.2,2.2 0,16 -2.2,2.2 -16,0 -2.2,-2.2" transform="rotate(45)"/>
      <circle cx="0" cy="0" r="2.8" fill="#FFFDE8" stroke="none"/>
    </g>`
    : '';

  const patinaOverlay = !isBrass
    ? `<rect x="56" y="106" width="286" height="84" rx="6" fill="url(#${p}-patina)" opacity="0.88"/>`
    : '';

  return `
  <defs>
    ${woodGrainDefs(p, isBrass ? 1461 : 1462, isBrass ? '#5E2E10' : '#4E5866', isBrass ? '#FCE4A4' : '#FFFFFF')}
    ${paperToothDefs(p, isBrass ? '#6A3C0E' : '#1B4040', isBrass ? '#FFF8CC' : '#D8F6EE', isBrass ? 1463 : 1464, 0.24, 0.24)}
    ${!isBrass ? verdigrisPatinaDefs(p, 1468) : ''}
    <filter id="${p}-sh" x="-15%" y="-35%" width="130%" height="170%">
      <feGaussianBlur stdDeviation="3.8"/>
    </filter>
    <linearGradient id="${p}-tube" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${tubeStops[0]}"/>
      <stop offset="28%" stop-color="${tubeStops[1]}"/>
      <stop offset="72%" stop-color="${tubeStops[2]}"/>
      <stop offset="100%" stop-color="${tubeStops[3]}"/>
    </linearGradient>
    <linearGradient id="${p}-collar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${collarStops[0]}"/>
      <stop offset="32%" stop-color="${collarStops[1]}"/>
      <stop offset="76%" stop-color="${collarStops[2]}"/>
      <stop offset="100%" stop-color="${collarStops[3]}"/>
    </linearGradient>
    <linearGradient id="${p}-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${mountStops[0]}"/>
      <stop offset="34%" stop-color="${mountStops[1]}"/>
      <stop offset="76%" stop-color="${mountStops[2]}"/>
      <stop offset="100%" stop-color="${mountStops[3]}"/>
    </linearGradient>
    <linearGradient id="${p}-leg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${legStops[0]}"/>
      <stop offset="28%" stop-color="${legStops[1]}"/>
      <stop offset="54%" stop-color="${legStops[2]}"/>
      <stop offset="82%" stop-color="${legStops[3]}"/>
      <stop offset="100%" stop-color="${legStops[4]}"/>
    </linearGradient>
    <radialGradient id="${p}-lens" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#92D0FA"/>
      <stop offset="50%" stop-color="#385B92"/>
      <stop offset="100%" stop-color="#182646"/>
    </radialGradient>
  </defs>

  <g id="${p}-telescope" stroke-linejoin="round">
    <!-- Ground contact shadows directly under all 3 tripod feet -->
    <ellipse cx="164" cy="462" rx="134" ry="13" fill="#200E06" opacity="0.28" filter="url(#${p}-sh)"/>
    <ellipse cx="52" cy="466" rx="22" ry="6" fill="#180A04" opacity="0.46" filter="url(#${p}-sh)"/>
    <ellipse cx="164" cy="456" rx="20" ry="5.5" fill="#180A04" opacity="0.40" filter="url(#${p}-sh)"/>
    <ellipse cx="276" cy="466" rx="22" ry="6" fill="#180A04" opacity="0.46" filter="url(#${p}-sh)"/>

    <!-- 1. Three-legged tripod mount calibrated to exact board contact [421..659, y=663] -->
    <g id="${p}-tripod">
      <!-- Center rear leg -->
      <polygon points="154,244 174,244 170,448 158,448" fill="url(#${p}-leg)" stroke="${INK.deep}" stroke-width="2.1"/>
      <rect x="154" y="368" width="20" height="10" rx="3" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="1.6"/>
      <path d="M 156 438 L 172 438 L 169 454 C 167 458 161 458 159 454 Z" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="1.8"/>

      <!-- Left splayed front leg (warm walnut wood on brass scope; brushed silver on verdigris scope) -->
      <polygon points="138,242 162,248 64,458 46,452" fill="url(#${p}-leg)" stroke="${INK.deep}" stroke-width="2.2"/>
      <polygon points="138,242 162,248 64,458 46,452" fill="url(#${p}-wood-v)" opacity="${isBrass ? '0.62' : '0.24'}"/>
      <rect x="80" y="362" width="24" height="12" rx="3" transform="rotate(24 92 368)" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="1.7"/>
      <path d="M 48 440 L 68 447 L 60 464 C 56 468 48 466 46 460 Z" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="2.0"/>

      <!-- Right splayed front leg -->
      <polygon points="166,248 190,242 282,452 264,458" fill="url(#${p}-leg)" stroke="${INK.deep}" stroke-width="2.2"/>
      <polygon points="166,248 190,242 282,452 264,458" fill="url(#${p}-wood-v)" opacity="${isBrass ? '0.62' : '0.24'}"/>
      <rect x="224" y="362" width="24" height="12" rx="3" transform="rotate(-24 236 368)" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="1.7"/>
      <path d="M 260 447 L 280 440 L 282 460 C 280 466 272 468 268 464 Z" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="2.0"/>

      <!-- Three-way horizontal metal spreader brace & central hub -->
      <path d="M 94 374 L 164 364 L 234 374" fill="none" stroke="${INK.deep}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 94 374 L 164 364 L 234 374" fill="none" stroke="url(#${p}-metal)" stroke-width="6.6" stroke-linecap="round"/>
      <ellipse cx="164" cy="366" rx="13" ry="7" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="1.8"/>

      <!-- Turned tripod head collar, elevation shaft & graceful curved U-yoke cradle matching 14-Observatory.png! -->
      <rect x="124" y="226" width="80" height="20" rx="5" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="2.1"/>
      <rect x="140" y="198" width="48" height="30" rx="4" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="2.1"/>
      <path d="M 118 152 C 118 194 140 212 168 212 C 204 212 228 186 226 130"
            fill="none" stroke="${INK.deep}" stroke-width="15.5" stroke-linecap="round"/>
      <path d="M 118 152 C 118 194 140 212 168 212 C 204 212 228 186 226 130"
            fill="none" stroke="url(#${p}-metal)" stroke-width="10.0" stroke-linecap="round"/>
      <path d="M 122 156 C 122 192 142 208 168 208 C 200 208 222 184 222 134"
            fill="none" stroke="#FFFCE0" stroke-width="1.8" opacity="0.52" stroke-linecap="round"/>
    </g>

    <!-- 2. Aligned optical refracting tube tilted upward-right (-31 deg) reaching cleanly into the dome -->
    <g id="${p}-optical-tube" transform="translate(0, -10) rotate(-31 178 148)">
      <!-- Parallel finder scope on twin scrolled brackets -->
      <rect x="84" y="88" width="10" height="26" rx="2" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="1.7"/>
      <rect x="162" y="88" width="10" height="26" rx="2" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="1.7"/>
      <rect x="52" y="75" width="140" height="17" rx="4" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="1.95"/>
      <rect x="40" y="77" width="14" height="13" rx="2" fill="url(#${p}-tube)" stroke="${INK.deep}" stroke-width="1.7"/>
      <rect x="186" y="71" width="15" height="25" rx="3" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="1.9"/>

      <!-- Eyepiece & stepped focuser drawtube (cleanly unobstructed left tip!) -->
      <rect x="-14" y="132" width="24" height="28" rx="4" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="2.0"/>
      <rect x="10" y="122" width="46" height="48" rx="4" fill="url(#${p}-tube)" stroke="${INK.deep}" stroke-width="2.1"/>
      <rect x="10" y="122" width="46" height="48" rx="4" fill="url(#${p}-tooth-a)" opacity="0.58"/>
      <!-- Knurled brass focusing knob underneath focuser -->
      <circle cx="34" cy="176" r="7.5" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="1.6"/>

      <!-- Stepped middle & wide front optical barrels -->
      <rect x="56" y="114" width="114" height="64" rx="5" fill="url(#${p}-tube)" stroke="${INK.deep}" stroke-width="2.25"/>
      <rect x="170" y="106" width="174" height="80" rx="6" fill="url(#${p}-tube)" stroke="${INK.deep}" stroke-width="2.35"/>
      ${patinaOverlay}
      <rect x="56" y="114" width="114" height="64" rx="5" fill="url(#${p}-tooth-a)" opacity="0.64"/>
      <rect x="170" y="106" width="174" height="80" rx="6" fill="url(#${p}-tooth-a)" opacity="0.68"/>

      <!-- Sculpted brass barrel collar rings & objective dew shield -->
      <rect x="50" y="110" width="15" height="72" rx="3.5" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="2.0"/>
      <rect x="160" y="101" width="18" height="90" rx="4" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="2.1"/>
      <rect x="334" y="100" width="22" height="92" rx="4" fill="url(#${p}-collar)" stroke="${INK.deep}" stroke-width="2.25"/>

      <!-- Aligned objective lens & crisp sky reflection glint -->
      <ellipse cx="356" cy="146" rx="11.5" ry="42" fill="url(#${p}-lens)" stroke="${INK.deep}" stroke-width="2.1"/>
      <ellipse cx="354" cy="134" rx="4.2" ry="18" fill="#C4ECFF" opacity="0.62"/>

      <!-- Specular burnished metallic highlight along upper optical barrel -->
      <line x1="72" y1="126" x2="328" y2="120" stroke="#FFFFFF" stroke-width="4.6" opacity="0.48" stroke-linecap="round"/>
      <line x1="76" y1="134" x2="324" y2="129" stroke="#FFFCE0" stroke-width="1.8" opacity="0.36" stroke-linecap="round"/>

      <!-- Elevation cradle pivot boss -->
      <circle cx="164" cy="190" r="13.5" fill="url(#${p}-metal)" stroke="${INK.deep}" stroke-width="2.0"/>
      <circle cx="164" cy="190" r="5.2" fill="${isBrass ? '#FFF8CC' : '#FFFFFF'}" stroke="${INK.deep}" stroke-width="1.2"/>
    </g>
    ${starEmblem}
  </g>`;
}

const observatoryScopeA: SvgAssetDef = {
  id: 'observatory-scope-a',
  name: 'Brass telescope',
  ariaLabel: 'Gleaming burnished-brass refracting telescope with aligned finder scope, curved alt-azimuth cradle, and walnut-wood tripod',
  viewBox: '0 0 374 476',
  thumbnailViewBox: '-2 0 376 476',
  anchor: { x: 164, y: 466 },
  subAnchorKey: 'brass',
  group: 'room-pair',
  body: buildTelescopeMarkup('brass', '{{id}}'),
};

const observatoryScopeB: SvgAssetDef = {
  id: 'observatory-scope-b',
  name: 'Verdigris telescope',
  ariaLabel: 'Patinated verdigris-teal refracting telescope inlaid with a golden North Star emblem on a brushed-silver tripod',
  viewBox: '0 0 374 476',
  thumbnailViewBox: '-2 0 376 476',
  anchor: { x: 164, y: 466 },
  subAnchorKey: 'verdigris',
  group: 'room-pair',
  body: buildTelescopeMarkup('verdigris', '{{id}}'),
};

/* ============================================================================
 * 5. PAIR 2 — ASTRONOMER INSTRUMENTS (Floor-Standing Celestial Globe & Brass Orrery)
 * ============================================================================ */

const observatoryDeskA: SvgAssetDef = {
  id: 'observatory-desk-a',
  name: 'Celestial globe',
  ariaLabel: 'Midnight-blue antique celestial star globe traced with golden constellations in a turned brass meridian ring and floor pedestal',
  viewBox: '0 0 176 232',
  thumbnailViewBox: '4 4 168 224',
  anchor: { x: 88, y: 222 },
  subAnchorKey: 'floor-globe',
  group: 'room-pair',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    ${paperToothDefs('{{id}}', '#191E50', '#FCE6A4', 1471, 0.24, 0.24)}
    <filter id="{{id}}-sh" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="3.2"/>
    </filter>
    <radialGradient id="{{id}}-globe-sky" cx="38%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#6E7BCA"/>
      <stop offset="48%" stop-color="#3C468E"/>
      <stop offset="100%" stop-color="#1E2458"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-celestial-globe" stroke-linejoin="round">
    <ellipse cx="88" cy="222" rx="48" ry="8" fill="#200E06" opacity="0.36" filter="url(#{{id}}-sh)"/>

    <!-- Turned gleaming brass floor pedestal stand -->
    <ellipse cx="88" cy="216" rx="44" ry="11" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <path d="M 56 212 C 66 196 78 190 80 178 L 96 178 C 98 190 110 196 120 212 C 104 220 72 220 56 212 Z"
          fill="url(#{{id}}-brass-v)" stroke="${INK.deep}" stroke-width="2.1"/>
    <ellipse cx="88" cy="182" rx="14" ry="5.5" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.7"/>
    <rect x="81" y="156" width="14" height="24" fill="url(#{{id}}-brass-v)" stroke="${INK.deep}" stroke-width="1.9"/>

    <!-- Deep midnight celestial sphere with delicate golden star chart filigree -->
    <circle cx="88" cy="88" r="64" fill="url(#{{id}}-globe-sky)" stroke="${INK.deep}" stroke-width="2.2"/>
    <circle cx="88" cy="88" r="63" fill="url(#{{id}}-tooth-a)" opacity="0.68"/>
    <g fill="none" stroke="#F8DA7E" stroke-width="1.15" opacity="0.82">
      <ellipse cx="88" cy="88" rx="34" ry="62"/>
      <ellipse cx="88" cy="88" rx="62" ry="20"/>
      <path d="M 32 66 Q 88 92 144 110" stroke-width="1.45" stroke-dasharray="4.5 2.5"/>
      <polyline points="52,60 72,50 94,66 114,54 128,66"/>
      <polyline points="56,114 80,102 104,118 122,102"/>
    </g>
    ${star4(76, 68, 8.2)}${star4(108, 108, 7.2)}
    <g fill="#FFF7C4">
      <circle cx="52" cy="60" r="2.1"/><circle cx="72" cy="50" r="2.3"/><circle cx="94" cy="66" r="2.1"/>
      <circle cx="114" cy="54" r="2.3"/><circle cx="128" cy="66" r="1.8"/><circle cx="56" cy="114" r="2.1"/>
      <circle cx="122" cy="102" r="2.1"/><circle cx="64" cy="132" r="1.5"/><circle cx="112" cy="38" r="1.5"/>
    </g>
    <ellipse cx="66" cy="58" rx="18" ry="11" transform="rotate(-30 66 58)" fill="#FFFFFF" opacity="0.28"/>

    <!-- Sculpted brass meridian ring & engraved horizontal horizon collar -->
    <circle cx="88" cy="88" r="72" fill="none" stroke="${INK.deep}" stroke-width="10"/>
    <circle cx="88" cy="88" r="72" fill="none" stroke="url(#{{id}}-brass-h)" stroke-width="5.8"/>
    <rect x="10" y="82" width="156" height="12" rx="5.5" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="2.0"/>
    <line x1="24" y1="86" x2="152" y2="86" stroke="#FFF6C4" stroke-width="1.2" opacity="0.72"/>
    <circle cx="14" cy="88" r="4.8" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.4"/>
    <circle cx="162" cy="88" r="4.8" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.4"/>
    <circle cx="88" cy="12" r="6.2" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.7"/>
  </g>`,
};

const observatoryDeskB: SvgAssetDef = {
  id: 'observatory-desk-b',
  name: 'Brass orrery',
  ariaLabel: 'Intricate miniature brass clockwork solar system orrery with radiant incandescent golden sun, elliptical brass rings, and colourful orbiting planets',
  viewBox: '0 0 256 142',
  thumbnailViewBox: '4 4 248 134',
  anchor: { x: 120, y: 132 },
  subAnchorKey: 'table-orrery',
  group: 'room-pair',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    <filter id="{{id}}-sh" x="-15%" y="-35%" width="130%" height="170%">
      <feGaussianBlur stdDeviation="3.0"/>
    </filter>
    <radialGradient id="{{id}}-sun-orb" cx="42%" cy="36%" r="64%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="38%" stop-color="#FFF288"/>
      <stop offset="76%" stop-color="#F6B830"/>
      <stop offset="100%" stop-color="#CC7A12"/>
    </radialGradient>
    <radialGradient id="{{id}}-sun-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFAC4" stop-opacity="0.86"/>
      <stop offset="44%" stop-color="#FFE074" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFE074" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-brass-orrery" stroke-linejoin="round">
    <ellipse cx="120" cy="133" rx="60" ry="8" fill="#241004" opacity="0.36" filter="url(#{{id}}-sh)"/>

    <!-- Stepped star-embossed brass clockwork pedestal base -->
    <ellipse cx="120" cy="128" rx="52" ry="10" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="2.0"/>
    <path d="M 74 126 L 166 126 L 156 110 L 84 110 Z" fill="url(#{{id}}-brass-v)" stroke="${INK.deep}" stroke-width="2.0"/>
    <path d="M 92 110 C 98 96 142 96 148 110 Z" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.8"/>
    <g fill="#FFF8C4" stroke="${INK.deep}" stroke-width="0.6">
      <circle cx="94" cy="120" r="2.4"/><circle cx="111" cy="123" r="2.4"/><circle cx="129" cy="123" r="2.4"/><circle cx="146" cy="120" r="2.4"/>
    </g>

    <!-- Central turned brass shaft & wide sweeping concentric orbital tracks -->
    <rect x="113" y="54" width="14" height="50" fill="url(#{{id}}-brass-v)" stroke="${INK.deep}" stroke-width="1.9"/>
    <ellipse cx="124" cy="84" rx="102" ry="18" fill="none" stroke="${INK.deep}" stroke-width="5.4"/>
    <ellipse cx="124" cy="84" rx="102" ry="18" fill="none" stroke="url(#{{id}}-brass-h)" stroke-width="2.9"/>
    <ellipse cx="122" cy="74" rx="68" ry="12" fill="none" stroke="${INK.deep}" stroke-width="4.6"/>
    <ellipse cx="122" cy="74" rx="68" ry="12" fill="none" stroke="url(#{{id}}-brass-h)" stroke-width="2.4"/>

    <!-- Vertical planet support arms -->
    <g stroke="${INK.deep}" stroke-width="3.6" stroke-linecap="round">
      <line x1="24" y1="84" x2="24" y2="54"/><line x1="58" y1="74" x2="58" y2="46"/>
      <line x1="84" y1="78" x2="84" y2="54"/><line x1="158" y1="72" x2="158" y2="44"/>
      <line x1="184" y1="86" x2="184" y2="58"/><line x1="224" y1="84" x2="224" y2="56"/>
    </g>
    <g stroke="#FCE084" stroke-width="1.7" stroke-linecap="round">
      <line x1="24" y1="84" x2="24" y2="54"/><line x1="58" y1="74" x2="58" y2="46"/>
      <line x1="84" y1="78" x2="84" y2="54"/><line x1="158" y1="72" x2="158" y2="44"/>
      <line x1="184" y1="86" x2="184" y2="58"/><line x1="224" y1="84" x2="224" y2="56"/>
    </g>

    <!-- Radiant incandescent golden Sun orb with sparkling star flare -->
    <circle cx="120" cy="40" r="42" fill="url(#{{id}}-sun-aura)"/>
    <circle cx="120" cy="40" r="22" fill="url(#{{id}}-sun-orb)" stroke="${INK.deep}" stroke-width="1.9"/>
    ${star4(120, 40, 14, '#FFFFFF', '#F6C23A')}
    <circle cx="113" cy="33" r="5.5" fill="#FFFFFF" opacity="0.82"/>

    <!-- Hand-shaded miniature orbiting planets -->
    <g>
      <!-- Earth (blue ocean + emerald continents + highlight) -->
      <circle cx="24" cy="54" r="12" fill="#5A86C4" stroke="${INK.deep}" stroke-width="1.8"/>
      <path d="M 18 50 Q 25 46 30 54 Q 24 60 18 55 Z" fill="#86B662" opacity="0.84"/>
      <circle cx="20" cy="49" r="3" fill="#FFFFFF" opacity="0.45"/>
      <!-- Terracotta Mars -->
      <circle cx="58" cy="46" r="8.5" fill="#E47A3C" stroke="${INK.deep}" stroke-width="1.7"/>
      <circle cx="55" cy="43" r="2.4" fill="#FFD2A4" opacity="0.58"/>
      <!-- Pearl Venus -->
      <circle cx="84" cy="54" r="6.5" fill="#F4ECD2" stroke="${INK.deep}" stroke-width="1.5"/>
      <!-- Banded Ochre Jupiter -->
      <circle cx="158" cy="44" r="8.5" fill="#E6B652" stroke="${INK.deep}" stroke-width="1.6"/>
      <line x1="151" y1="43" x2="165" y2="43" stroke="#B8762C" stroke-width="1.4" opacity="0.72"/>
      <line x1="152" y1="47" x2="164" y2="47" stroke="#FFF2C4" stroke-width="1.1" opacity="0.72"/>
      <!-- Indigo Neptune -->
      <circle cx="184" cy="58" r="8.5" fill="#5672B6" stroke="${INK.deep}" stroke-width="1.7"/>
      <circle cx="181" cy="55" r="2.2" fill="#B8D4FF" opacity="0.54"/>
    </g>
    <!-- Ringed golden Saturn on far right -->
    <g transform="translate(224,56) rotate(-14)">
      <ellipse cx="0" cy="0" rx="24" ry="7" fill="none" stroke="${INK.deep}" stroke-width="4.6"/>
      <ellipse cx="0" cy="0" rx="24" ry="7" fill="none" stroke="#FCE084" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="11" fill="#E8AE44" stroke="${INK.deep}" stroke-width="1.8"/>
      <circle cx="-3" cy="-3" r="3" fill="#FFF2B8" opacity="0.55"/>
      <path d="M -23 2 A 24 7 0 0 0 23 2" fill="none" stroke="#FCE084" stroke-width="2.4"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 6. PAIR 3 — OBSERVATORY LIGHTS (Glowing Brass Lantern & Amethyst Moon Crystal)
 * ============================================================================ */

const observatoryLightA: SvgAssetDef = {
  id: 'observatory-light-a',
  name: 'Gold lantern',
  ariaLabel: 'Spherical antique brass observatory lantern glowing warmly through curved honey-amber glass panels',
  viewBox: '0 0 120 168',
  thumbnailViewBox: '4 4 112 160',
  anchor: { x: 60, y: 158 },
  subAnchorKey: 'lantern',
  group: 'room-pair',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    <filter id="{{id}}-sh" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <radialGradient id="{{id}}-glow" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="32%" stop-color="#FFF4A4"/>
      <stop offset="72%" stop-color="#F2B838"/>
      <stop offset="100%" stop-color="#B67616"/>
    </radialGradient>
    <radialGradient id="{{id}}-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF5A8" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#FFE076" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FFE076" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-gold-lantern" stroke-linejoin="round">
    <ellipse cx="60" cy="159" rx="34" ry="7" fill="#241004" opacity="0.36" filter="url(#{{id}}-sh)"/>
    <circle cx="60" cy="92" r="58" fill="url(#{{id}}-aura)"/>
    <!-- Top hanging ring -->
    <circle cx="60" cy="24" r="12" fill="none" stroke="${INK.deep}" stroke-width="5.8"/>
    <circle cx="60" cy="24" r="12" fill="none" stroke="#FCE07E" stroke-width="3.0"/>
    <!-- Flared turned brass base foot -->
    <path d="M 42 132 L 78 132 C 82 142 90 148 92 155 C 78 162 42 162 28 155 C 30 148 38 142 42 132 Z"
          fill="url(#{{id}}-brass-v)" stroke="${INK.deep}" stroke-width="2.0"/>
    <ellipse cx="60" cy="155" rx="32" ry="6.5" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.8"/>
    <!-- Spherical glowing warm-amber glass globe with cozy 3x3 curved brass cage lattice -->
    <circle cx="60" cy="92" r="43" fill="url(#{{id}}-glow)" stroke="${INK.deep}" stroke-width="2.2"/>
    <ellipse cx="60" cy="90" rx="22" ry="26" fill="#FFFFFF" opacity="0.44"/>
    <ellipse cx="60" cy="92" rx="24" ry="43" fill="none" stroke="#B67818" stroke-width="3.4"/>
    <ellipse cx="60" cy="92" rx="24" ry="43" fill="none" stroke="${INK.deep}" stroke-width="1.15"/>
    <line x1="60" y1="49" x2="60" y2="135" stroke="#B67818" stroke-width="2.4" opacity="0.76"/>
    <path d="M 22 76 Q 60 83 98 76" fill="none" stroke="#B67818" stroke-width="2.4" opacity="0.72"/>
    <path d="M 18 94 Q 60 102 102 94" fill="none" stroke="#B67818" stroke-width="3.6"/>
    <path d="M 18 94 Q 60 102 102 94" fill="none" stroke="${INK.deep}" stroke-width="1.15"/>
    <path d="M 24 112 Q 60 119 96 112" fill="none" stroke="#B67818" stroke-width="2.4" opacity="0.72"/>
    <!-- Domed brass crown cap & finial -->
    <path d="M 32 56 C 42 40 78 40 88 56 Z" fill="url(#{{id}}-brass-v)" stroke="${INK.deep}" stroke-width="2.0"/>
    <ellipse cx="60" cy="56" rx="29" ry="5.5" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.6"/>
    <circle cx="60" cy="40" r="6" fill="url(#{{id}}-brass-orb)" stroke="${INK.deep}" stroke-width="1.6"/>
  </g>`,
};

const observatoryLightB: SvgAssetDef = {
  id: 'observatory-light-b',
  name: 'Moon crystal',
  ariaLabel: 'Luminous cratered full-moon orb cradled in a two-tier lotus crown of faceted lavender amethyst crystals atop a brass ring pedestal',
  viewBox: '0 0 144 108',
  thumbnailViewBox: '4 4 136 100',
  anchor: { x: 72, y: 98 },
  subAnchorKey: 'crystal',
  group: 'room-pair',
  body: `
  <defs>
    ${observatoryWoodAndBrassDefs('{{id}}')}
    ${paperToothDefs('{{id}}', '#8C7A68', '#FFFFFF', 1478, 0.18, 0.24)}
    <filter id="{{id}}-sh" x="-15%" y="-35%" width="130%" height="170%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
    <radialGradient id="{{id}}-moon-orb" cx="38%" cy="32%" r="66%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="48%" stop-color="#FFF7E2"/>
      <stop offset="84%" stop-color="#E6D6BC"/>
      <stop offset="100%" stop-color="#C6B298"/>
    </radialGradient>
    <linearGradient id="{{id}}-crys-back" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E4CCFC"/>
      <stop offset="52%" stop-color="#AE82DC"/>
      <stop offset="100%" stop-color="#6E4A9E"/>
    </linearGradient>
    <linearGradient id="{{id}}-crys-front" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="44%" stop-color="#D6B4F6"/>
      <stop offset="100%" stop-color="#926AC4"/>
    </linearGradient>
    <radialGradient id="{{id}}-moon-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFCE8" stop-opacity="0.68"/>
      <stop offset="52%" stop-color="#DAC0FF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#DAC0FF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="{{id}}-moon-crystal" stroke-linejoin="round">
    <ellipse cx="72" cy="99" rx="46" ry="7" fill="#241004" opacity="0.36" filter="url(#{{id}}-sh)"/>
    <circle cx="72" cy="48" r="54" fill="url(#{{id}}-moon-aura)"/>

    <!-- Star-embossed brass pedestal -->
    <ellipse cx="72" cy="94" rx="42" ry="8.5" fill="url(#{{id}}-brass-h)" stroke="${INK.deep}" stroke-width="1.9"/>
    <path d="M 34 82 L 110 82 L 114 94 C 96 101 48 101 30 94 Z" fill="url(#{{id}}-brass-v)" stroke="${INK.deep}" stroke-width="1.9"/>
    <g fill="#FFF8C8" stroke="${INK.deep}" stroke-width="0.6">
      <circle cx="50" cy="90" r="2.2"/><circle cx="72" cy="93" r="2.4"/><circle cx="94" cy="90" r="2.2"/>
    </g>

    <!-- Back tier of tall translucent amethyst crystal points behind the moon -->
    <g stroke="${INK.plum}" stroke-width="1.6" opacity="0.92">
      <polygon points="32,78 14,44 28,46 44,78" fill="url(#{{id}}-crys-back)"/>
      <polygon points="112,78 130,44 116,46 100,78" fill="url(#{{id}}-crys-back)"/>
      <polygon points="42,76 34,36 48,48 54,76" fill="url(#{{id}}-crys-back)"/>
      <polygon points="102,76 110,36 96,48 90,76" fill="url(#{{id}}-crys-back)"/>
    </g>

    <!-- Luminous pearlescent lunar orb with soft painted craters -->
    <circle cx="72" cy="44" r="35" fill="url(#{{id}}-moon-orb)" stroke="#8E7A66" stroke-width="1.8"/>
    <g fill="#D6C4A8" opacity="0.52">
      <circle cx="57" cy="34" r="9.5"/><circle cx="87" cy="37" r="7.5"/>
      <circle cx="74" cy="54" r="9.5"/><circle cx="62" cy="54" r="5"/>
      <circle cx="82" cy="23" r="5.5"/><circle cx="50" cy="46" r="4"/>
    </g>
    <circle cx="72" cy="44" r="34" fill="url(#{{id}}-tooth-a)" opacity="0.58"/>
    <ellipse cx="60" cy="28" rx="11" ry="6" transform="rotate(-26 60 28)" fill="#FFFFFF" opacity="0.62"/>

    <!-- Front lotus crown of multifaceted translucent lavender amethyst crystal shards -->
    <g id="{{id}}-amethyst-shards" stroke="${INK.plum}" stroke-width="1.65">
      <polygon points="34,85 8,54 24,52 46,84" fill="url(#{{id}}-crys-front)"/>
      <polygon points="110,85 136,54 120,52 98,84" fill="url(#{{id}}-crys-front)"/>
      <polygon points="44,87 28,48 44,54 58,86" fill="url(#{{id}}-crys-front)"/>
      <polygon points="100,87 116,48 100,54 86,86" fill="url(#{{id}}-crys-front)"/>
      <polygon points="54,88 52,56 66,64 68,88" fill="url(#{{id}}-crys-front)"/>
      <polygon points="90,88 92,56 78,64 76,88" fill="url(#{{id}}-crys-front)"/>
      <polygon points="60,88 72,54 84,88" fill="#F2E2FF"/>
      <!-- Crisp inner refractive crystal ridges & white facet catchlights -->
      <path d="M 18 55 L 38 83 M 36 53 L 50 85 M 56 60 L 62 86 M 72 56 L 72 86 M 88 60 L 82 86 M 108 53 L 94 85 M 126 55 L 106 83"
            fill="none" stroke="#FFFFFF" stroke-width="1.25" opacity="0.78"/>
    </g>
    ${star4(30, 18, 6)}${star4(114, 16, 6)}
  </g>`,
};

/* ============================================================================
 * 7. OBSERVATORY ROOM DEFINITION & CALIBRATED SLOTS (<= 1.6 pp EVERY EDGE!)
 * ============================================================================ */

export const observatoryArt: RoomArtDefinition = {
  roomId: 'observatory',
  name: 'Observatory',
  storey: 5,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['The Stargazer', 'Aurora Workshop'],
  shell: observatoryShell,
  shellOverlay: observatoryShellOverlay,
  supportingAssets: [
    observatoryFurniture,
    observatorySkyStars,
    observatorySkyAurora,
    observatoryFloorWalnut,
    observatoryChartsCelestial,
    observatoryChartsAurora,
    observatoryRugStargazer,
    observatoryRugMoon,
  ],
  pairAssets: [
    observatoryScopeA,
    observatoryScopeB,
    observatoryDeskA,
    observatoryDeskB,
    observatoryLightA,
    observatoryLightB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Dome night sky',
      slotType: 'wallpaper',
      x: 54,
      y: 48,
      width: 892,
      height: 500,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 500, y: 148 },
    },
    {
      slotId: 'floor',
      label: 'Observatory floor',
      slotType: 'floor',
      x: 54,
      y: 626,
      width: 892,
      height: 146,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 140, y: 718 },
    },
    {
      slotId: 'wall-art',
      label: 'Sky charts',
      slotType: 'wall-art',
      x: 64,
      y: 256,
      width: 810,
      height: 264,
      zIndex: 30,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 160, y: 360 },
    },
    {
      slotId: 'rug',
      label: 'Observatory rug',
      slotType: 'rug',
      x: 210,
      y: 636,
      width: 620,
      height: 118,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 500, y: 716 },
    },
    {
      slotId: 'observatory-furniture',
      label: 'Observatory furniture',
      slotType: 'furniture',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 45,
      editable: false,
    },
    {
      slotId: 'scope',
      label: 'Telescope',
      slotType: 'feature',
      x: 376,
      y: 204,
      width: 374,
      height: 468,
      zIndex: 54,
      subAnchors: {
        brass: { x: 376, y: 204, width: 374, height: 468, zIndex: 54 },
        verdigris: { x: 382, y: 206, width: 356, height: 464, zIndex: 54 },
      },
      editable: true,
      hotspot: { x: 540, y: 392 },
    },
    {
      slotId: 'desk',
      label: 'Desk instrument',
      slotType: 'tabletop',
      x: 218,
      y: 436,
      width: 176,
      height: 232,
      zIndex: 66,
      subAnchors: {
        'floor-globe': { x: 218, y: 436, width: 176, height: 232, zIndex: 66 },
        'table-orrery': { x: 126, y: 446, width: 256, height: 142, zIndex: 66 },
      },
      editable: true,
      acceptsSharedTypes: ['tabletop', 'accessory'],
      hotspot: { x: 264, y: 500 },
    },
    {
      slotId: 'light',
      label: 'Observatory light',
      slotType: 'side-light',
      x: 726,
      y: 404,
      width: 120,
      height: 168,
      zIndex: 68,
      subAnchors: {
        lantern: { x: 726, y: 404, width: 120, height: 168, zIndex: 68 },
        crystal: { x: 726, y: 472, width: 144, height: 108, zIndex: 68 },
      },
      editable: true,
      acceptsSharedTypes: ['side-light', 'lamp'],
      hotspot: { x: 786, y: 492 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'observatory-scope-a',
      slotId: 'scope',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 1,
    },
    {
      assetId: 'observatory-scope-b',
      slotId: 'scope',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Fairy Garden'],
      stripOrder: 2,
    },
    {
      assetId: 'observatory-desk-a',
      slotId: 'desk',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'observatory-desk-b',
      slotId: 'desk',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'observatory-light-a',
      slotId: 'light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'observatory-light-b',
      slotId: 'light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'observatory-sky-stars',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'observatory-sky-aurora',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'special-room-features',
      tier: 'Luxury',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
    },
    {
      assetId: 'observatory-floor-walnut',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'observatory-charts-celestial',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'observatory-charts-aurora',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
    },
    {
      assetId: 'observatory-rug-stargazer',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'observatory-rug-moon',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Under the Sea'],
      crossRoomCompatible: true,
    },
  ],
  lookA: {
    wallpaper: 'observatory-sky-stars',
    floor: 'observatory-floor-walnut',
    'wall-art': 'observatory-charts-celestial',
    rug: 'observatory-rug-stargazer',
    'observatory-furniture': 'observatory-furniture',
    scope: 'observatory-scope-a',
    desk: 'observatory-desk-a',
    light: 'observatory-light-a',
  },
  lookB: {
    wallpaper: 'observatory-sky-aurora',
    floor: 'observatory-floor-walnut',
    'wall-art': 'observatory-charts-aurora',
    rug: 'observatory-rug-moon',
    'observatory-furniture': 'observatory-furniture',
    scope: 'observatory-scope-b',
    desk: 'observatory-desk-b',
    light: 'observatory-light-b',
  },
  starterLayout: {
    wallpaper: 'observatory-sky-stars',
    floor: 'observatory-floor-walnut',
    'wall-art': 'observatory-charts-celestial',
    rug: 'observatory-rug-stargazer',
    'observatory-furniture': 'observatory-furniture',
    scope: 'observatory-scope-a',
    desk: 'observatory-desk-a',
    light: 'observatory-light-a',
  },
};
