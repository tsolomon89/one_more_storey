import type { RoomArtDefinition, SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  contactShadowEllipse,
  linGrad,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  seededRng,
  storybookRoomFrameMarkup,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

/* ============================================================================
 * Helpers for Dream Bedroom colored-pencil textures, books, braids & knits
 * ========================================================================== */

/**
 * Generates hand-varied painterly cloth & leather storybook spines for the
 * treehouse bookcase and sailboat hull alcove.
 */
function dreamBookRow(
  xStart: number,
  xEnd: number,
  baselineY: number,
  maxH: number,
  seed: number,
  warmBounceSide: 'right' | 'center' | 'none' = 'right',
): string {
  const palettes: ReadonlyArray<readonly [string, string, string, string]> = [
    ['#CE4E3A', '#EE7B62', '#87241A', '#FCE28E'], // coral crimson
    ['#486FA0', '#7398C8', '#28426A', '#F9DE84'], // sailor cobalt
    ['#DF9D38', '#F7C660', '#966016', '#FFF3BE'], // golden ochre
    ['#548980', '#7BB0A7', '#315751', '#F7E092'], // muted seafoam
    ['#8C548A', '#B57BB3', '#562D58', '#F8D984'], // berry plum
    ['#D66E34', '#F0975A', '#8F4018', '#FCE49A'], // burnt tangerine
    ['#6B8E44', '#92B466', '#3F5B22', '#F8E394'], // woodland sage
    ['#BD4550', '#E06E78', '#78212C', '#FBE08C'], // rose claret
    ['#545E96', '#7A86C2', '#2F3662', '#F9DF88'], // slate indigo
    ['#AE6E3E', '#D29262', '#6D3E1E', '#FCE6A0'], // warm chestnut
  ];
  const r = seededRng(seed);
  const out: string[] = [];
  let cx = xStart + 1.5;
  let idx = 0;

  while (cx < xEnd - 10) {
    const rem = xEnd - cx - 1.5;
    let bw = 12 + Math.floor(r() * 8);
    if (rem < bw + 9.5) bw = Math.min(rem, 19);
    if (bw < 9.5) break;

    const bh = round2(maxH - 2.5 - r() * Math.min(13, maxH * 0.22));
    const by = round2(baselineY - bh);
    const [mid, hi, sh, foil] = palettes[(seed + idx * 3 + Math.floor(r() * 3)) % palettes.length]!;
    const tilt =
      idx > 0 && cx + bw < xEnd - 14 && r() < 0.18
        ? round2((r() < 0.5 ? -1 : 1) * (1.2 + r() * 2.0))
        : 0;
    const midX = round2(cx + bw / 2);
    const openG = tilt !== 0 ? `<g transform="rotate(${tilt} ${midX} ${baselineY})">` : '<g>';
    const bandTop = round2(by + Math.max(7, bh * 0.14));
    const bandBot = round2(baselineY - Math.max(8, bh * 0.16));
    const hasLabel = idx % 4 === 1 && bh > 44;
    const hasDot = idx % 3 === 0;
    const bounceEdge =
      warmBounceSide === 'right'
        ? `<line x1="${round2(cx + bw - 1.4)}" y1="${round2(by + 3)}" x2="${round2(cx + bw - 1.4)}" y2="${round2(baselineY - 3)}" stroke="#FFE890" stroke-width="1.4" opacity="0.52"/>`
        : warmBounceSide === 'center'
          ? `<line x1="${round2(cx + 1.5)}" y1="${round2(by + 3)}" x2="${round2(cx + 1.5)}" y2="${round2(baselineY - 3)}" stroke="#FFE69E" stroke-width="1.3" opacity="0.4"/>`
          : '';

    out.push(
      `${openG}` +
        `<rect x="${round2(cx + 1)}" y="${round2(by - 2.2)}" width="${round2(bw - 2)}" height="3" rx="0.9" fill="#F6E6C6" stroke="#5A3014" stroke-width="0.65"/>` +
        `<path d="M${round2(cx + 1)} ${round2(by + 2)} Q${midX} ${round2(by - 0.8)} ${round2(cx + bw - 1)} ${round2(by + 2)} L${round2(cx + bw - 0.4)} ${round2(baselineY - 0.8)} Q${midX} ${round2(baselineY + 0.6)} ${round2(cx + 0.4)} ${round2(baselineY - 0.8)} Z" fill="${mid}" stroke="#4A2510" stroke-width="1.25" stroke-linejoin="round"/>` +
        `<rect x="${round2(cx + 1.2)}" y="${round2(by + 1.8)}" width="${round2(Math.max(2.2, bw * 0.25))}" height="${round2(bh - 3)}" rx="0.9" fill="${hi}" opacity="0.48"/>` +
        `<rect x="${round2(cx + bw - Math.max(2.6, bw * 0.25))}" y="${round2(by + 1.5)}" width="${round2(Math.max(2.4, bw * 0.24))}" height="${round2(bh - 2.6)}" rx="0.9" fill="${sh}" opacity="0.54"/>` +
        `<line x1="${round2(cx + 1.4)}" y1="${bandTop}" x2="${round2(cx + bw - 1.4)}" y2="${bandTop}" stroke="${foil}" stroke-width="1.4" opacity="0.88"/>` +
        `<line x1="${round2(cx + 1.4)}" y1="${bandBot}" x2="${round2(cx + bw - 1.4)}" y2="${bandBot}" stroke="${foil}" stroke-width="1.4" opacity="0.88"/>` +
        (hasLabel
          ? `<rect x="${round2(cx + 2.4)}" y="${round2(by + bh * 0.34)}" width="${round2(bw - 4.8)}" height="9.5" rx="1.1" fill="#FFF3D2" opacity="0.68" stroke="#5C3014" stroke-width="0.55"/>`
          : hasDot
            ? `<ellipse cx="${midX}" cy="${round2(by + bh * 0.48)}" rx="${round2(Math.min(2.4, bw * 0.2))}" ry="3" fill="${foil}" opacity="0.86"/>`
            : '') +
        bounceEdge +
        `<rect x="${round2(cx)}" y="${by}" width="${round2(bw)}" height="${round2(Math.min(10, bh * 0.17))}" fill="#261006" opacity="0.22"/>` +
        `</g>`,
    );

    cx += bw + (tilt !== 0 ? 1.8 : 0.75);
    idx += 1;
  }

  return out.join('\n    ');
}

/**
 * Generates perspective-foreshortened storybook wooden floorboards with skirting board,
 * per-plank color variation, staggered joints, woodgrain, paper tooth, and warm sunlight pool.
 */
function buildDreamFloorBody(p: string, tone: 'oak' | 'pale'): string {
  const isPale = tone === 'pale';
  const r = seededRng(isPale ? 6217 : 6101);
  const plankColors = isPale
    ? ['#E4AE6C', '#D89E5C', '#ECBA7A', '#CF9452', '#E2AA66', '#CA8F4E', '#E6B06E', '#D99E5C', '#DFA562']
    : ['#D68E4E', '#C98042', '#DF9958', '#BE7538', '#D48B4B', '#B86F34', '#DC9452', '#C67C3F', '#CF8647'];
  const seamColor = isPale ? '#74441E' : '#5A2E12';
  const hiStroke = isPale ? '#FFF1CA' : '#FFE0A8';
  const skirtTop = isPale ? '#EDC282' : '#DF9E5B';
  const skirtMid = isPale ? '#CC8D4C' : '#BC773B';
  const skirtBot = isPale ? '#9A602B' : '#8C4E22';

  const ys = [22, 34, 48, 63, 80, 99, 120, 143, 166, 184];
  const planks: string[] = [];
  const seams: string[] = [];

  for (let i = 0; i < ys.length - 1; i += 1) {
    const y0 = ys[i]!;
    const y1 = ys[i + 1]!;
    const h = y1 - y0;
    const baseCol = plankColors[i % plankColors.length]!;
    planks.push(`<rect x="0" y="${y0}" width="912" height="${h + 0.5}" fill="${baseCol}"/>`);

    seams.push(
      `<line x1="0" y1="${round2(y0 + 1.2)}" x2="912" y2="${round2(y0 + 1.2)}" stroke="${hiStroke}" stroke-width="1.1" opacity="${isPale ? 0.44 : 0.36}"/>`,
    );
    seams.push(
      `<line x1="0" y1="${y1}" x2="912" y2="${y1}" stroke="${seamColor}" stroke-width="${round2(1.2 + i * 0.08)}" opacity="0.68"/>`,
    );

    let jx = Math.round(70 + ((i * 173 + 60) % 210));
    while (jx < 860) {
      const slope = round2(((jx - 456) / 456) * (h * 0.38));
      const xBot = round2(jx + slope);
      const toneShift = r() < 0.5 ? '#FFF0CC' : '#582B0E';
      const shiftOp = round2(0.05 + r() * 0.06);
      const nextW = 180 + Math.round(r() * 140);
      planks.push(
        `<polygon points="${jx},${y0} ${Math.min(912, jx + nextW)},${y0} ${Math.min(912, xBot + nextW)},${y1} ${xBot},${y1}" fill="${toneShift}" opacity="${shiftOp}"/>`,
      );
      seams.push(
        `<line x1="${jx}" y1="${y0}" x2="${xBot}" y2="${y1}" stroke="${seamColor}" stroke-width="1.25" opacity="0.6"/>`,
      );
      seams.push(
        `<line x1="${round2(jx + 1.4)}" y1="${y0}" x2="${round2(xBot + 1.4)}" y2="${y1}" stroke="${hiStroke}" stroke-width="0.9" opacity="0.3"/>`,
      );
      jx += 210 + Math.round(r() * 130);
    }
  }

  return `
  <defs>
    ${woodGrainPatterns(p, 'oak', isPale ? 6229 : 6113)}
    ${paperToothPattern(`${p}-tooth`, '#FFF4D4', '#5A2C10', isPale ? 6247 : 6131, 0.18, 0.18)}
    ${linGrad(`${p}-skirt`, [[0, skirtTop], [0.24, skirtMid], [0.85, skirtBot], [1, '#582B0F']], 0, 0, 0, 1)}
    ${linGrad(`${p}-wall-ao`, [[0, '#3F1B08', 0.44], [0.45, '#4A210B', 0.16], [1, '#4A210B', 0]], 0, 0, 0, 1)}
    ${radGrad(`${p}-sun`, [[0, '#FFF5C8', isPale ? 0.36 : 0.32], [0.55, '#FFE69E', isPale ? 0.14 : 0.12], [1, '#FFE69E', 0]], 0.56, 0.6, 0.52)}
    ${linGrad(`${p}-edge-l`, [[0, '#441C08', 0.36], [1, '#441C08', 0]], 0, 0, 1, 0)}
    ${linGrad(`${p}-edge-r`, [[0, '#441C08', 0], [1, '#441C08', 0.36]], 0, 0, 1, 0)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="${p}-planks">
      ${planks.join('\n      ')}
      <rect x="0" y="22" width="912" height="162" fill="url(#${p}-wg-h)" opacity="${isPale ? 0.58 : 0.68}"/>
      <rect x="0" y="22" width="912" height="162" fill="url(#${p}-tooth)" opacity="0.7"/>
      ${seams.join('\n      ')}
      <rect x="0" y="22" width="912" height="162" fill="url(#${p}-sun)"/>
      <rect x="0" y="22" width="912" height="34" fill="url(#${p}-wall-ao)"/>
      <rect x="0" y="22" width="80" height="162" fill="url(#${p}-edge-l)"/>
      <rect x="832" y="22" width="80" height="162" fill="url(#${p}-edge-r)"/>
    </g>
    <g id="${p}-skirting">
      <rect x="0" y="0" width="912" height="22" fill="url(#${p}-skirt)"/>
      <rect x="0" y="0" width="912" height="22" fill="url(#${p}-wg-h)" opacity="0.48"/>
      <line x1="0" y1="1.5" x2="912" y2="1.5" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <line x1="0" y1="5.2" x2="912" y2="5.2" stroke="${hiStroke}" stroke-width="1.4" opacity="0.72"/>
      <line x1="0" y1="9.5" x2="912" y2="9.5" stroke="${STORYBOOK_INK.wood}" stroke-width="1.1" opacity="0.52"/>
      <line x1="0" y1="21.5" x2="912" y2="21.5" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9" opacity="0.82"/>
    </g>
  </g>`;
}

/**
 * Generates the chunky hand-braided concentric salmon-coral oval rug (`0 0 664 156`)
 * with 7 thick sculpted braided rope coils, plump individual plait links, bumpy scalloped
 * outer braided edge, and warm colored-pencil wool tooth matching 06-Dream-Bedroom.png.
 */
function buildCoralBraidRugBody(p: string): string {
  const cx = 332;
  const cy = 76;

  // 7 chunky, generous concentric coils matching 06-Dream-Bedroom.png's thick braided rope rings!
  const rings: ReadonlyArray<readonly [number, number, number, string, string, string]> = [
    [314, 65, 44, '#E87B66', '#FFC2AA', '#963727'],
    [274, 56, 38, '#F08C76', '#FFCCB6', '#A03F2E'],
    [234, 47.5, 32, '#E57863', '#FFBEA6', '#943525'],
    [194, 39, 26, '#F2917B', '#FFD1BC', '#A34231'],
    [154, 30.5, 22, '#E77B66', '#FFC1A8', '#963727'],
    [114, 22, 16, '#F2947E', '#FFD3BE', '#A54433'],
    [72, 13.5, 11, '#E87E69', '#FFC4AC', '#983929'],
  ];

  const samples = 720;
  const rx0 = 316;
  const ry0 = 66;
  const cumS: number[] = [0];
  for (let k = 1; k <= samples; k += 1) {
    const a0 = ((k - 1) / samples) * Math.PI * 2;
    const a1 = (k / samples) * Math.PI * 2;
    const dx = rx0 * (Math.cos(a1) - Math.cos(a0));
    const dy = ry0 * 2.8 * (Math.sin(a1) - Math.sin(a0));
    cumS.push(cumS[k - 1]! + Math.hypot(dx, dy));
  }
  const totalS = cumS[samples]!;

  function arcAngle(i: number, count: number): number {
    const target = (((i % count) + count) % count / count) * totalS;
    let lo = 0;
    let hi = samples;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cumS[mid]! < target) lo = mid + 1;
      else hi = mid;
    }
    return (lo / samples) * Math.PI * 2;
  }

  // Plump outer braided border bumps
  const outerN = 46;
  const outerShadows: string[] = [];
  const outerBumps: string[] = [];
  const outerHi: string[] = [];

  for (let i = 0; i < outerN; i += 1) {
    const a = arcAngle(i, outerN);
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const px = round2(cx + ca * rx0);
    const py = round2(cy + sa * ry0);
    const tx = -rx0 * sa;
    const ty = ry0 * ca;
    const angDeg = round2((Math.atan2(ty, tx) * 180) / Math.PI);
    const prx = round2(13.8 - Math.abs(ca) * 2.6);
    const pry = round2(7.6 - Math.abs(ca) * 1.1);
    outerShadows.push(
      `<ellipse cx="${px}" cy="${round2(py + 5)}" rx="${round2(prx + 1.5)}" ry="${round2(pry + 1)}" transform="rotate(${angDeg} ${px} ${round2(py + 5)})" fill="#3B170A" opacity="0.24"/>`,
    );
    outerBumps.push(
      `<ellipse cx="${px}" cy="${py}" rx="${prx}" ry="${pry}" transform="rotate(${angDeg} ${px} ${py})" fill="${i % 2 === 0 ? '#E47662' : '#EF8B75'}" stroke="#8C3122" stroke-width="1.65"/>`,
    );
    outerHi.push(
      `<ellipse cx="${px}" cy="${round2(py - 1.5)}" rx="${round2(prx * 0.62)}" ry="${round2(pry * 0.44)}" transform="rotate(${angDeg} ${px} ${round2(py - 1.5)})" fill="#FFD1BC" opacity="0.65"/>`,
    );
  }

  // Chunky braided plait links inside every coil
  const ringMarkup: string[] = [];
  for (let ri = 0; ri < rings.length; ri += 1) {
    const [rx, ry, count, fill, hi, crev] = rings[ri]!;
    ringMarkup.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${crev}" stroke-width="2.1"/>`,
    );

    const midRx = Math.max(30, rx - 18);
    const midRy = Math.max(5.5, ry - 4.1);
    const links: string[] = [];
    const linkHi: string[] = [];
    for (let j = 0; j < count; j += 1) {
      const a = arcAngle(j + (ri % 2) * 0.5, count);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const bx = round2(cx + ca * midRx);
      const by = round2(cy + sa * midRy);
      const tx = -midRx * sa;
      const ty = midRy * ca;
      const angDeg = round2((Math.atan2(ty, tx) * 180) / Math.PI + (j % 2 === 0 ? 18 : -18));
      const lrx = round2((ri >= 5 ? 9.5 : 13.5) - Math.abs(ca) * 2.4);
      const lry = round2((ri >= 5 ? 3.2 : 4.4) - Math.abs(ca) * 0.6);
      links.push(
        `<ellipse cx="${bx}" cy="${by}" rx="${lrx}" ry="${lry}" transform="rotate(${angDeg} ${bx} ${by})" fill="${j % 2 === 0 ? fill : '#F49882'}" stroke="${crev}" stroke-width="1.25" opacity="0.88"/>`,
      );
      linkHi.push(
        `<ellipse cx="${bx}" cy="${round2(by - 1)}" rx="${round2(lrx * 0.55)}" ry="${round2(lry * 0.42)}" transform="rotate(${angDeg} ${bx} ${round2(by - 1)})" fill="${hi}" opacity="0.58"/>`,
      );
    }
    ringMarkup.push(links.join(''));
    ringMarkup.push(linkHi.join(''));
  }

  return `
  <defs>
    ${radGrad(`${p}-volume`, [[0, '#FFE4D0', 0.24], [0.58, '#F6A68E', 0.05], [0.88, '#9A3826', 0.16], [1, '#6E2216', 0.3]], 0.5, 0.36, 0.58)}
    ${radGrad(`${p}-sun`, [[0, '#FFF6D8', 0.22], [1, '#FFF6D8', 0]], 0.44, 0.42, 0.46)}
    ${paperToothPattern(`${p}-wool`, '#FFE6D4', '#7C281A', 6301, 0.28, 0.22)}
    <clipPath id="${p}-oval-clip">
      <ellipse cx="${cx}" cy="${cy}" rx="316" ry="66"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="${p}-shadow">
      <ellipse cx="${cx}" cy="${cy + 7.5}" rx="326" ry="68" fill="#3A1608" opacity="0.28"/>
      ${outerShadows.join('\n      ')}
    </g>
    <g id="${p}-outer-braid">
      ${outerBumps.join('\n      ')}
      ${outerHi.join('\n      ')}
    </g>
    <g id="${p}-coils">
      ${ringMarkup.join('\n      ')}
      <!-- Center tightly braided eye -->
      <ellipse cx="${cx}" cy="${cy}" rx="36" ry="6.2" fill="#F2947E" stroke="#963727" stroke-width="1.6"/>
      <ellipse cx="${cx - 10}" cy="${cy}" rx="12" ry="3.2" fill="#F7AB96" stroke="#963727" stroke-width="1.1"/>
      <ellipse cx="${cx + 10}" cy="${cy}" rx="12" ry="3.2" fill="#F7AB96" stroke="#963727" stroke-width="1.1"/>
      <g clip-path="url(#${p}-oval-clip)">
        <rect x="8" y="4" width="648" height="146" fill="url(#${p}-wool)"/>
        <rect x="8" y="4" width="648" height="146" fill="url(#${p}-volume)"/>
        <rect x="8" y="4" width="648" height="146" fill="url(#${p}-sun)"/>
      </g>
    </g>
  </g>`;
}

/**
 * Generates the chunky, deeply sculpted sage cable-knit / rope-woven floor pouf ottoman
 * centered at (cx, cy). Wraps 16 continuous vertical knitted cables ALL THE WAY over the
 * rounded dome crown into the center gather button so zero smooth bald band ever appears!
 */
function buildKnitPoufMarkup(p: string, cx = 576, cy = 594): string {
  const rx = 110;
  const ry = 56;
  const cols = 16;
  const cables: string[] = [];

  // Helper returning point on the 3D squashed-sphere dome for meridian parameter u in [-1, 1]
  // and latitude parameter t in [0 (crown button), 1 (bottom floor tuck)]
  function domePt(u: number, t: number): [number, number] {
    const phi = u * (Math.PI * 0.5); // -PI/2 .. +PI/2
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);
    // Radial expansion from center gather (t=0) out over dome shoulder (t~0.42) to belly (t~0.68) to base tuck (t=1)
    const rFactor = t < 0.32
      ? 0.14 + (t / 0.32) * 0.68
      : t < 0.72
        ? 0.82 + Math.sin(((t - 0.32) / 0.4) * Math.PI * 0.5) * 0.18
        : 1.0 - ((t - 0.72) / 0.28) * 0.24;
    const x = cx + sinP * rx * rFactor;
    // Perspective vertical dome curve: starts at crown button (cy - 38), arches UP to top rim (cy - 56 at sides / cy - 42 front),
    // then sweeps down over front belly to bottom edge (cy + 56 * cosP^0.35)
    const crownY = cy - 38;
    const shoulderArch = -Math.sin(t * Math.PI) * (18 * (1 - cosP * 0.48));
    const frontDrop = Math.pow(t, 1.38) * (ry * 1.66 * (0.45 + 0.55 * cosP));
    const y = crownY + shoulderArch + frontDrop;
    return [round2(x), round2(y)];
  }

  for (let i = 0; i < cols; i += 1) {
    const u = (i / (cols - 1)) * 2 - 1;
    const absU = Math.abs(u);
    const pts: string[] = [];
    for (let k = 0; k <= 8; k += 1) {
      const [px, py] = domePt(u, k / 8);
      pts.push(`${k === 0 ? 'M' : 'L'}${px} ${py}`);
    }
    // Deep shadow valley between vertical cable ribs wrapping right over top rim
    cables.push(
      `<path d="${pts.join(' ')}" fill="none" stroke="#2D433D" stroke-width="${round2(2.4 - absU * 0.4)}" opacity="${round2(0.84 - absU * 0.12)}"/>`,
    );

    if (i < cols - 1) {
      const uMid = ((i + 0.5) / (cols - 1)) * 2 - 1;
      const absMid = Math.abs(uMid);
      const isLit = absMid < 0.62;
      const hiCol = isLit ? '#E2F0E8' : '#BDD2C7';
      const midCol = isLit ? '#B2C9BE' : '#809D91';
      const darkCol = '#344C46';

      // Continuous braided chevron rib highlight running down center of each cable
      const ribPts: string[] = [];
      for (let k = 0; k <= 8; k += 1) {
        const [px, py] = domePt(uMid, k / 8);
        ribPts.push(`${k === 0 ? 'M' : 'L'}${px} ${py}`);
      }
      cables.push(
        `<path d="${ribPts.join(' ')}" fill="none" stroke="${midCol}" stroke-width="${round2(7.5 - absMid * 2.8)}" opacity="0.58"/>`,
      );

      // 8 tightly stacked V-shaped chunky knit cable chevrons from crown (t=0.06) ALL THE WAY to base (t=0.94)!
      for (let s = 0; s < 8; s += 1) {
        const t = 0.08 + (s / 7) * 0.84;
        const [sx, sy] = domePt(uMid, t);
        const [lx, ly] = domePt(uMid - 0.052, Math.max(0.02, t - 0.045));
        const [rxp, ryp] = domePt(uMid + 0.052, Math.max(0.02, t - 0.045));
        const [bx, by] = domePt(uMid, Math.min(0.99, t + 0.045));
        // Dark knitted V-seam underneath
        cables.push(
          `<path d="M${lx} ${ly} Q${sx} ${by} ${rxp} ${ryp}" fill="none" stroke="${darkCol}" stroke-width="${round2(1.55 - absMid * 0.25)}" opacity="${round2(0.76 - t * 0.12)}"/>`,
        );
        // Sunlit raised yarn loop on top of chevron
        cables.push(
          `<path d="M${lx} ${round2(ly - 1.5)} Q${sx} ${round2(sy + 2.2)} ${rxp} ${round2(ryp - 1.5)}" fill="none" stroke="${hiCol}" stroke-width="${round2(2.1 - t * 0.65)}" opacity="${round2(0.82 - t * 0.36)}"/>`,
        );
      }
    }
  }

  // Back hemisphere top-edge knit ribs fanning upward from center button to back rim (eliminates ANY bald top patch!)
  for (let b = 0; b < 11; b += 1) {
    const bu = (b / 10) * 2 - 1;
    const bx0 = round2(cx + bu * 14);
    const by0 = round2(cy - 40);
    const bx1 = round2(cx + bu * 92);
    const by1 = round2(cy - 56 + Math.abs(bu) * 14);
    const mx = round2((bx0 + bx1) / 2);
    const my = round2((by0 + by1) / 2 - 3);
    cables.push(
      `<path d="M${bx0} ${by0} Q${mx} ${my} ${bx1} ${by1}" fill="none" stroke="#37514A" stroke-width="1.9" opacity="0.72"/>`,
    );
    if (b < 10) {
      const bm = ((b + 0.5) / 10) * 2 - 1;
      const hx0 = round2(cx + bm * 16);
      const hy0 = round2(cy - 41);
      const hx1 = round2(cx + bm * 86);
      const hy1 = round2(cy - 55 + Math.abs(bm) * 13);
      cables.push(
        `<path d="M${hx0} ${hy0} L${hx1} ${hy1}" fill="none" stroke="#DFECE4" stroke-width="2.4" stroke-dasharray="4 3" opacity="0.72"/>`,
      );
    }
  }

  return `
  <g id="${p}-knit-pouf">
    <ellipse cx="${cx}" cy="${cy + 52}" rx="112" ry="19" fill="#3B180A" opacity="0.36"/>
    <ellipse cx="${cx}" cy="${cy + 55}" rx="96" ry="12" fill="#2A1006" opacity="0.3"/>
    <path d="M${cx - 110} ${cy + 2} C${cx - 111} ${cy - 40} ${cx - 68} ${cy - 58} ${cx} ${cy - 58} C${cx + 68} ${cy - 58} ${cx + 111} ${cy - 40} ${cx + 110} ${cy + 2} C${cx + 109} ${cy + 40} ${cx + 70} ${cy + 58} ${cx} ${cy + 58} C${cx - 70} ${cy + 58} ${cx - 109} ${cy + 40} ${cx - 110} ${cy + 2} Z"
          fill="url(#${p}-pouf-grad)" stroke="#314842" stroke-width="2.2"/>
    <g clip-path="url(#${p}-pouf-clip)">
      ${cables.join('\n      ')}
      <!-- Warm sunlit top sheen & cozy under-belly shadow -->
      <ellipse cx="${cx - 4}" cy="${cy - 36}" rx="78" ry="22" fill="#F0F8F3" opacity="0.24"/>
      <path d="M${cx - 116} ${cy + 14} Q${cx} ${cy + 48} ${cx + 116} ${cy + 14} L${cx + 116} ${cy + 66} L${cx - 116} ${cy + 66} Z" fill="#253833" opacity="0.38"/>
      <rect x="${cx - 114}" y="${cy - 60}" width="228" height="122" fill="url(#${p}-wool-tooth)"/>
    </g>
    <!-- Soft gathered center tuft -->
    <ellipse cx="${cx}" cy="${cy - 38}" rx="12" ry="4.8" fill="#4D6B63" stroke="#2D433D" stroke-width="1.4"/>
    <ellipse cx="${cx}" cy="${cy - 39}" rx="6.5" ry="2.2" fill="#CEE2D8" opacity="0.8"/>
    <path d="M${cx - 110} ${cy + 2} C${cx - 111} ${cy - 40} ${cx - 68} ${cy - 58} ${cx} ${cy - 58} C${cx + 68} ${cy - 58} ${cx + 111} ${cy - 40} ${cx + 110} ${cy + 2} C${cx + 109} ${cy + 40} ${cx + 70} ${cy + 58} ${cx} ${cy + 58} C${cx - 70} ${cy + 58} ${cx - 109} ${cy + 40} ${cx - 110} ${cy + 2} Z"
          fill="none" stroke="#2D423D" stroke-width="2.2"/>
  </g>`;
}

/* ============================================================================
 * 1. ROOM SHELL: Sunlit Arched Cottage Window & Ambient Interior Depth (z=20)
 * ========================================================================== */

function buildDreamShellBody(): string {
  const r = seededRng(6011);
  // Lush sunlit golden-lime & olive canopy clouds filling the garden view outside
  const canopyColors = ['#E5EB8A', '#D2DF6E', '#B6CC52', '#95B542', '#EFEF98', '#A7C34E'];
  const canopyDabs: string[] = [];
  for (let i = 0; i < 48; i += 1) {
    const bx = round2(96 + r() * 154);
    const by = round2(174 + r() * 270);
    const rx = round2(11 + r() * 20);
    const ry = round2(9 + r() * 16);
    const col = canopyColors[i % canopyColors.length]!;
    canopyDabs.push(
      `<ellipse cx="${bx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${col}" opacity="${round2(0.32 + r() * 0.34)}"/>`,
    );
  }

  // Abundant backlit garden vine leaves across all 8 panes (2 columns x 4 rows)
  const leafSpecs: ReadonlyArray<readonly [number, number, number, number, string]> = [
    // Deep olive backing leaves
    [100, 412, -20, 1.24, '#6A8E2E'], [120, 396, 30, 1.18, '#739732'], [104, 366, -32, 1.26, '#64882B'],
    [126, 344, 24, 1.18, '#719532'], [102, 314, -26, 1.28, '#698D2E'], [130, 286, 34, 1.16, '#62852A'],
    [104, 252, -30, 1.24, '#6B902F'], [132, 224, 22, 1.16, '#668A2D'], [114, 192, -16, 1.22, '#709431'],
    [146, 168, 32, 1.12, '#65882C'], [184, 166, 122, 1.12, '#6A8E2E'], [216, 190, 152, 1.18, '#64872B'],
    [234, 234, 166, 1.2, '#6C902F'], [238, 282, 150, 1.18, '#63862B'], [232, 336, 168, 1.22, '#6B8F2F'],
    [226, 392, 152, 1.18, '#66892C'], [172, 368, -14, 1.14, '#709431'], [188, 410, 148, 1.16, '#688B2D'],
    // Radiant sunlit chartreuse, lime & butter-green foreground leaves
    [104, 426, -12, 1.2, '#C8DA5C'], [128, 412, 32, 1.15, '#DDE874'], [102, 382, -38, 1.24, '#CEE062'],
    [136, 364, 18, 1.16, '#B4CC4E'], [106, 334, -22, 1.26, '#E2EA7A'], [134, 306, 36, 1.14, '#BFD454'],
    [106, 274, -40, 1.24, '#D6E368'], [142, 250, 16, 1.14, '#ACC64A'], [112, 222, -18, 1.22, '#DFEA76'],
    [146, 196, 42, 1.12, '#BBD252'], [132, 170, -14, 1.18, '#E4EC7E'], [166, 160, 52, 1.08, '#C8DA5C'],
    [196, 166, 126, 1.12, '#D7E46A'], [220, 188, 158, 1.14, '#BBD252'], [236, 222, 146, 1.18, '#E0EA78'],
    [224, 258, 182, 1.12, '#B2CB4E'], [240, 294, 152, 1.16, '#D3E166'], [224, 332, 174, 1.14, '#B9D050'],
    [238, 370, 148, 1.18, '#DDE874'], [216, 412, 176, 1.12, '#B4CC4E'], [160, 418, -28, 1.12, '#D8E56C'],
    [188, 384, 134, 1.1, '#C5D858'], [162, 330, 40, 1.04, '#D5E268'], [204, 314, 142, 1.08, '#C8DA5C'],
  ];

  const leavesMarkup = leafSpecs
    .map(
      ([lx, ly, rot, sc, fill]) =>
        `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(22, 11.8, fill, '#5A7524')}</g>`,
    )
    .join('\n      ');

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 6029)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C8', '#6B3412', 6043, 0.16, 0.14)}
    ${linGrad('{{id}}-plaster', [[0, '#FCECD4'], [0.45, '#F2D8B8'], [0.85, '#E0BE98'], [1, '#CCA57E']], 0, 0, 1, 0.35)}
    ${linGrad('{{id}}-sky', [[0, '#C2E4F5'], [0.34, '#E8F4F2'], [0.68, '#FFF8D6'], [1, '#ECF0BE']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-far', [[0, '#B8C8DC'], [1, '#A2B8C8']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-mid', [[0, '#B2CC86'], [1, '#88AA5E']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-near', [[0, '#A8C458'], [1, '#75963A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-reveal', [[0, '#B4702C'], [0.5, '#D89448'], [1, '#8E501C']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-depth-top', [[0, '#4A220E', 0.22], [0.2, '#4A220E', 0], [0.88, '#4A220E', 0], [1, '#4A220E', 0.16]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-win-glow', [[0, '#FFFBE0', 0.26], [0.55, '#FFEBA8', 0.1], [1, '#FFEBA8', 0]], 0.2, 0.38, 0.38)}
    <clipPath id="{{id}}-win-glass">
      <path d="M104 446 L104 234 C104 176 136 154 172 154 C208 154 240 176 240 234 L240 446 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-ambient-depth" pointer-events="none">
      <rect x="44" y="48" width="912" height="552" fill="url(#{{id}}-depth-top)"/>
      <rect x="44" y="48" width="912" height="552" fill="url(#{{id}}-win-glow)"/>
    </g>

    <!-- Recessed sunlit arched cottage window -->
    <g id="{{id}}-arched-window">
      <path d="M74 474 L74 236 C74 156 118 122 174 122 C230 122 276 156 276 236 L276 474 Z"
            fill="#4A210D" opacity="0.18"/>
      <path d="M72 468 L72 232 C72 154 116 120 172 120 C228 120 272 154 272 232 L272 468 Z"
            fill="url(#{{id}}-plaster)" stroke="#9C6E4C" stroke-width="1.6"/>
      <path d="M72 468 L72 232 C72 154 116 120 172 120 C228 120 272 154 272 232 L272 468 Z"
            fill="url(#{{id}}-tooth)" opacity="0.68"/>
      <path d="M81 456 L81 234 C81 164 122 130 172 130 C222 130 263 164 263 234 L263 456"
            fill="none" stroke="#FFF8E6" stroke-width="1.5" opacity="0.72"/>

      <path d="M92 454 L92 234 C92 168 128 142 172 142 C216 142 252 168 252 234 L252 454 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="M92 454 L92 234 C92 168 128 142 172 142 C216 142 252 168 252 234 L252 454 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.5"/>
      <path d="M100 448 L100 234 C100 174 134 150 172 150 C210 150 244 174 244 234 L244 448 Z"
            fill="url(#{{id}}-reveal)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>

      <!-- Sunlit lush spring garden vista -->
      <g id="{{id}}-garden-vista" clip-path="url(#{{id}}-win-glass)">
        <rect x="100" y="150" width="144" height="300" fill="url(#{{id}}-sky)"/>
        <ellipse cx="144" cy="196" rx="34" ry="10" fill="#FFFFFF" opacity="0.56"/>
        <ellipse cx="210" cy="222" rx="38" ry="11" fill="#FFFBE8" opacity="0.56"/>
        <path d="M100 318 Q134 286 174 304 Q212 282 246 302 L246 450 L100 450 Z" fill="url(#{{id}}-hill-far)"/>
        <path d="M100 344 Q142 316 186 336 Q220 318 246 334 L246 450 L100 450 Z" fill="url(#{{id}}-hill-mid)"/>
        <path d="M100 378 Q154 354 206 374 Q230 364 246 376 L246 450 L100 450 Z" fill="url(#{{id}}-hill-near)"/>
        ${canopyDabs.join('\n        ')}
        <path d="M108 432 C112 372 110 304 122 246 C132 198 152 164 178 156 C206 162 228 196 234 260 C236 310 232 364 226 420"
              fill="none" stroke="#667E28" stroke-width="1.8" opacity="0.72"/>
        ${leavesMarkup}
        <!-- Warm sunlit morning glow haze inside glass -->
        <rect x="100" y="150" width="144" height="300" fill="#FFF8D2" opacity="0.16"/>
        <polygon points="104,196 240,156 240,218 104,264" fill="#FFFDE8" opacity="0.22"/>
        <path d="M102 244 C102 180 134 154 172 154 C210 154 242 180 242 244 L242 256 C236 196 206 168 172 168 C138 168 108 196 102 256 Z"
              fill="#5A2B0E" opacity="0.22"/>
      </g>

      <!-- Warm golden honey-oak 2x4 muntin grid -->
      <g id="{{id}}-muntins" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5">
        <rect x="168.5" y="152" width="7" height="296" fill="url(#{{id}}-wood-v)"/>
        <rect x="103" y="226" width="138" height="7" fill="url(#{{id}}-wood-h)"/>
        <rect x="103" y="298" width="138" height="7" fill="url(#{{id}}-wood-h)"/>
        <rect x="103" y="370" width="138" height="7" fill="url(#{{id}}-wood-h)"/>
        <line x1="170.5" y1="156" x2="170.5" y2="444" stroke="#FFF2C2" stroke-width="1" opacity="0.72"/>
        <line x1="106" y1="228" x2="238" y2="228" stroke="#FFF2C2" stroke-width="1" opacity="0.72"/>
        <line x1="106" y1="300" x2="238" y2="300" stroke="#FFF2C2" stroke-width="1" opacity="0.72"/>
        <line x1="106" y1="372" x2="238" y2="372" stroke="#FFF2C2" stroke-width="1" opacity="0.72"/>
      </g>

      <path d="M102 448 L102 234 C102 174 135 152 172 152 C209 152 242 174 242 234 L242 448 Z"
            fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

      <!-- Moulded warm plaster/oak sill -->
      <path d="M72 474 L268 474 L262 486 L78 486 Z" fill="#46200B" opacity="0.2"/>
      <rect x="68" y="448" width="198" height="16" rx="4.5" fill="url(#{{id}}-plaster)" stroke="#8C5D3C" stroke-width="1.8"/>
      <rect x="68" y="448" width="198" height="16" rx="4.5" fill="url(#{{id}}-tooth)" opacity="0.55"/>
      <line x1="75" y1="452.5" x2="259" y2="452.5" stroke="#FFFDF6" stroke-width="1.6" opacity="0.86"/>
      <rect x="76" y="464" width="182" height="10" rx="2.5" fill="#D4AC86" stroke="#8C5D3C" stroke-width="1.5"/>
    </g>
  </g>`;
}

const dreamBedroomShell: SvgAssetDef = {
  id: 'dream-bedroom-shell',
  name: 'Dream bedroom architecture',
  ariaLabel: 'Bright creative loft bedroom with an arched sunlit garden window on the left',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: buildDreamShellBody(),
};

/* ============================================================================
 * 2. FOREGROUND CARVED OAK FRAME OVERLAY (z=100)
 * ========================================================================== */

const dreamBedroomOverlay: SvgAssetDef = {
  id: 'dream-bedroom-frame-overlay',
  name: 'Dream bedroom carved oak frame',
  ariaLabel: 'Carved honey-oak cutaway frame around the dream bedroom',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}', { floorCornerTone: '#C48147' }),
};

/* ============================================================================
 * 3. PAIR 1: LOFT BEDS WITH INTEGRATED SLIDES (slot x=68, y=62, w=850, h=616)
 *    Local (lx, ly) maps 1:1 to room (lx + 68, ly + 62)!
 * ========================================================================== */

function buildTreehouseLoftBody(): string {
  const shingleRows: string[] = [];
  const r = seededRng(6401);
  const rowCount = 9;
  for (let i = 1; i <= rowCount; i += 1) {
    const t = i / rowCount;
    const lx = round2(400 + t * 180);
    const ly = round2(16 + t * 166);
    const rx = round2(400 + t * 308);
    const ry = round2(16 + t * 172);
    shingleRows.push(
      `<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#6B2018" stroke-width="1.55" opacity="0.76"/>`,
    );
    shingleRows.push(
      `<line x1="${round2(lx + 1)}" y1="${round2(ly - 1.5)}" x2="${round2(rx - 1)}" y2="${round2(ry - 1.5)}" stroke="#EE927C" stroke-width="1.1" opacity="0.4"/>`,
    );
    const prevT = (i - 1) / rowCount;
    const plx = 400 + prevT * 180;
    const ply = 16 + prevT * 166;
    const prx = 400 + prevT * 308;
    const pry = 16 + prevT * 172;
    const tabs = 4 + Math.floor(i * 0.95);
    for (let j = 1; j < tabs; j += 1) {
      const f = (j + (i % 2) * 0.35 + (r() - 0.5) * 0.12) / tabs;
      if (f <= 0.04 || f >= 0.96) continue;
      const x1 = round2(plx + f * (prx - plx));
      const y1 = round2(ply + f * (pry - ply));
      const x2 = round2(lx + f * (rx - lx));
      const y2 = round2(ly + f * (ry - ly));
      shingleRows.push(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6B2018" stroke-width="1.1" opacity="0.58"/>`,
      );
    }
  }

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 6419)}
    ${paperToothPattern('{{id}}-tooth', '#FFF4D4', '#5A2A10', 6427, 0.18, 0.16)}
    ${paperToothPattern('{{id}}-slide-tooth', '#E4F2EC', '#3D5C54', 6439, 0.24, 0.2)}
    ${linGrad('{{id}}-mint-v', [[0, '#6E8E81'], [0.24, '#9EBBAE'], [0.56, '#B8D1C4'], [0.85, '#86A598'], [1, '#5A786D']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-mint-side', [[0, '#88A699'], [0.45, '#708F83'], [1, '#506D62']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-roof', [[0, '#D86A54'], [0.38, '#C44F3E'], [0.76, '#A3382C'], [1, '#7D261D']], 0.2, 0, 0.8, 1)}
    ${linGrad('{{id}}-gable', [[0, '#FCF2DC'], [0.45, '#F4DFBE'], [0.86, '#E2C296'], [1, '#CFA97A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-alcove-back', [[0, '#A6581A'], [0.22, '#E69634'], [0.54, '#FFCC58'], [0.88, '#E89D36'], [1, '#BC6C22']], 0.48, 0, 0.52, 1)}
    ${linGrad('{{id}}-alcove-left', [[0, '#783B12'], [0.48, '#B86C26'], [1, '#96521A']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-alcove-lamp', [[0, '#FFFFF0', 0.96], [0.2, '#FFF392', 0.84], [0.52, '#FCC44A', 0.48], [0.85, '#F4A232', 0.16], [1, '#F4A232', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-win-pane', [[0, '#FFFFFF'], [0.44, '#FFF29C'], [0.86, '#F7C24A'], [1, '#D98E22']], 0.5, 0.5, 0.65)}
    ${linGrad('{{id}}-quilt', [[0, '#FDD8CE'], [0.34, '#F2A79A'], [0.76, '#DF8378'], [1, '#BC6057']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-pillow-rose', [[0, '#F6A89D'], [0.55, '#DF766D'], [1, '#B44E49']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-cubby-glow', [[0, '#9A541C'], [0.32, '#DC9038'], [0.68, '#F6B852'], [1, '#C27628']], 0.5, 0, 0.5, 1)}
    ${linGrad('{{id}}-slide-chute', [[0, '#85A398'], [0.3, '#A2BEB3'], [0.7, '#BED4C9'], [0.92, '#D5E5DC'], [1, '#93B0A5']], 0.2, 0, 0.7, 1)}
    ${linGrad('{{id}}-slide-rail', [[0, '#C2D7CC'], [0.35, '#9AB6AA'], [0.78, '#729085'], [1, '#526E65']], 0, 0, 1, 0.4)}
    <clipPath id="{{id}}-alcove-clip">
      <path d="M256 350 L256 244 C298 158 502 158 548 244 L548 350 Z"/>
    </clipPath>
    <clipPath id="{{id}}-roof-clip">
      <path d="M400 16 L544 68 L708 188 L580 182 Z"/>
    </clipPath>
    <clipPath id="{{id}}-slide-clip">
      <path d="M582 288 C626 318 656 380 684 454 C706 510 738 552 778 574 L854 574 C812 548 776 502 746 444 C716 386 686 330 648 292 Z"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Grounded contact shadows (house base, ladder feet, wide slide landing) -->
    <g id="{{id}}-ground-shadows">
      ${contactShadowEllipse(444, 560, 236, 16, 0.36)}
      ${contactShadowEllipse(72, 582, 62, 10, 0.34)}
      ${contactShadowEllipse(128, 584, 38, 8, 0.3)}
      <path d="M712 595 L864 593 C872 598 868 608 850 609 L724 609 C708 608 704 600 712 595 Z" fill="#321406" opacity="0.4"/>
    </g>

    <!-- Back-right house body & roof shingles -->
    <g id="{{id}}-roof-and-walls">
      <polygon points="578,186 694,194 694,550 578,556" fill="url(#{{id}}-mint-side)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <polygon points="578,186 694,194 694,550 578,556" fill="url(#{{id}}-wg-v)" opacity="0.48"/>
      <rect x="594" y="206" width="66" height="106" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <rect x="594" y="206" width="66" height="106" rx="3" fill="url(#{{id}}-wg-v)" opacity="0.48"/>
      <!-- Glowing 4-pane side window with warm halo -->
      <circle cx="627" cy="248" r="34" fill="url(#{{id}}-alcove-lamp)" opacity="0.34"/>
      <rect x="606" y="224" width="42" height="48" rx="2.5" fill="url(#{{id}}-win-pane)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <line x1="627" y1="224" x2="627" y2="272" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <line x1="606" y1="248" x2="648" y2="248" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="674" y="194" width="22" height="356" fill="url(#{{id}}-mint-v)" stroke="#3D564E" stroke-width="1.9"/>

      <!-- Terracotta-coral pitched shingled roof -->
      <path d="M400 16 L544 68 L708 188 L580 182 Z" fill="url(#{{id}}-roof)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <g clip-path="url(#{{id}}-roof-clip)">
        ${shingleRows.join('\n        ')}
        <rect x="400" y="16" width="310" height="176" fill="url(#{{id}}-tooth)" opacity="0.76"/>
      </g>
      <path d="M580 176 L708 186 L708 198 L580 190 Z" fill="url(#{{id}}-mint-v)" stroke="#3B544C" stroke-width="2"/>

      <!-- Sage-mint chimney -->
      <g id="{{id}}-chimney">
        <path d="M572 52 L606 52 L606 130 L572 114 Z" fill="url(#{{id}}-mint-v)" stroke="#3B544C" stroke-width="2"/>
        <path d="M572 52 L606 52 L606 130 L572 114 Z" fill="url(#{{id}}-wg-v)" opacity="0.52"/>
        <rect x="596" y="52" width="10" height="78" fill="#46625A" opacity="0.34"/>
        <rect x="566" y="38" width="46" height="15" rx="3.5" fill="url(#{{id}}-mint-v)" stroke="#3B544C" stroke-width="2"/>
        <line x1="572" y1="42.5" x2="606" y2="42.5" stroke="#DCEBE4" stroke-width="1.3" opacity="0.72"/>
      </g>

      <!-- Main front wooden house shell -->
      <polygon points="228,176 400,26 576,176 576,558 228,558" fill="url(#{{id}}-gable)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <g id="{{id}}-gable-planks" stroke="#C59F72" stroke-width="1.2" opacity="0.75">
        <line x1="286" y1="130" x2="286" y2="230"/>
        <line x1="316" y1="104" x2="316" y2="200"/>
        <line x1="346" y1="78" x2="346" y2="184"/>
        <line x1="374" y1="54" x2="374" y2="176"/>
        <line x1="428" y1="54" x2="428" y2="176"/>
        <line x1="456" y1="78" x2="456" y2="184"/>
        <line x1="486" y1="104" x2="486" y2="200"/>
        <line x1="516" y1="130" x2="516" y2="230"/>
      </g>
      <polygon points="228,176 400,26 576,176 576,248 228,248" fill="url(#{{id}}-tooth)" opacity="0.65"/>
      <path d="M242 184 L400 44 L558 184 L548 196 L400 66 L252 196 Z" fill="#6B3A18" opacity="0.22"/>

      <!-- Glowing square attic window -->
      <g id="{{id}}-attic-window">
        <rect x="362" y="90" width="70" height="64" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
        <rect x="369" y="97" width="56" height="50" rx="2" fill="url(#{{id}}-win-pane)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
        <rect x="394" y="97" width="6" height="50" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.2"/>
        <rect x="369" y="119" width="56" height="6" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.2"/>
        <rect x="372" y="100" width="20" height="17" fill="#FFFFF4" opacity="0.48"/>
        <rect x="402" y="100" width="20" height="17" fill="#FFFFF4" opacity="0.42"/>
      </g>
    </g>

    <!-- DEEP WARMLY LIT SLEEPING ALCOVE -->
    <g id="{{id}}-sleeping-alcove">
      <g clip-path="url(#{{id}}-alcove-clip)">
        <!-- Rich honey-amber glowing vertical plank back wall -->
        <rect x="256" y="168" width="294" height="184" fill="url(#{{id}}-alcove-back)"/>
        <rect x="256" y="168" width="294" height="184" fill="url(#{{id}}-wg-v)" opacity="0.54"/>
        <!-- Recessed left interior side wall (3D alcove depth) -->
        <polygon points="256,174 304,196 304,350 256,350" fill="url(#{{id}}-alcove-left)"/>
        <line x1="304" y1="184" x2="304" y2="350" stroke="#5E2C0C" stroke-width="2.2" opacity="0.82"/>
        <!-- Vertical rear structural beam & warm cedar board seams -->
        <rect x="378" y="172" width="12" height="174" fill="#A65E22" stroke="#5A2B0C" stroke-width="1.35"/>
        <g stroke="#824416" stroke-width="1.3" opacity="0.6">
          <line x1="336" y1="182" x2="336" y2="310"/>
          <line x1="416" y1="172" x2="416" y2="310"/>
          <line x1="448" y1="174" x2="448" y2="310"/>
          <line x1="482" y1="182" x2="482" y2="310"/>
          <line x1="516" y1="196" x2="516" y2="310"/>
        </g>

        <!-- Small glowing 4-pane cottage window on left-back wall -->
        <g id="{{id}}-alcove-inner-window">
          <circle cx="336" cy="240" r="56" fill="url(#{{id}}-alcove-lamp)" opacity="0.62"/>
          <rect x="314" y="218" width="44" height="44" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="#5A2B0C" stroke-width="1.6"/>
          <rect x="319" y="223" width="34" height="34" rx="1.5" fill="url(#{{id}}-win-pane)" stroke="#6B3712" stroke-width="1.2"/>
          <line x1="336" y1="223" x2="336" y2="257" stroke="#6B3712" stroke-width="1.8"/>
          <line x1="319" y1="240" x2="353" y2="240" stroke="#6B3712" stroke-width="1.8"/>
        </g>

        <!-- Fully visible soft glowing round golden fairy-bulb light inside upper right arch! -->
        <circle cx="486" cy="228" r="126" fill="url(#{{id}}-alcove-lamp)"/>
        <circle cx="486" cy="228" r="24" fill="#FFF7B4" opacity="0.62"/>
        <circle cx="486" cy="228" r="13.5" fill="#FFFFF2"/>
        <circle cx="486" cy="228" r="8" fill="#FFFFFF" opacity="0.95"/>
        <rect x="481" y="211" width="10" height="5" rx="2" fill="#B67828" stroke="#6B3D12" stroke-width="1"/>

        <!-- Cozy layered bedding & floral patterned cushions bathed in warm light -->
        <!-- Left blush-coral pillow with soft folds -->
        <path d="M310 320 C310 282 344 266 396 268 C426 270 442 288 440 320 Z" fill="url(#{{id}}-quilt)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
        <path d="M322 288 C354 274 398 274 426 286 M332 302 Q378 292 422 304" fill="none" stroke="#FFE9DC" stroke-width="1.7" opacity="0.68"/>
        <path d="M342 310 Q382 298 424 312" fill="none" stroke="#C4665C" stroke-width="1.3" opacity="0.5"/>

        <!-- Center-right berry-rose quilted cushion -->
        <path d="M428 320 C432 286 456 264 498 266 C516 266 524 282 522 320 Z" fill="url(#{{id}}-pillow-rose)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
        <g fill="#FAD2C8" opacity="0.65">
          <circle cx="456" cy="284" r="2.2"/><circle cx="476" cy="280" r="2.2"/><circle cx="496" cy="286" r="2.2"/>
          <circle cx="466" cy="298" r="2.2"/><circle cx="486" cy="300" r="2.2"/>
          <path d="M446 292 Q462 286 474 294 M480 292 Q494 286 506 294" fill="none" stroke="#FCE2D8" stroke-width="1" opacity="0.55"/>
        </g>

        <!-- Right leaning cream botanical-floral square cushion -->
        <path d="M484 320 C486 284 494 260 508 258 L548 256 L548 320 Z" fill="#FDF2DE" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
        <g opacity="0.78">
          <circle cx="510" cy="278" r="4.2" fill="#D97060"/><circle cx="534" cy="272" r="3.8" fill="#E3866E"/>
          <circle cx="520" cy="300" r="4.2" fill="#D97060"/><circle cx="538" cy="294" r="3.2" fill="#E6A052"/>
          <path d="M506 286 Q518 274 526 284 M522 296 Q532 286 542 298" fill="none" stroke="#7E984E" stroke-width="1.6"/>
        </g>

        <!-- Plump coral-blush quilted duvet with warm golden light bounce & soft quilt folds -->
        <path d="M304 324 C346 304 462 302 548 318 L548 352 L304 352 Z" fill="url(#{{id}}-quilt)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <path d="M318 326 C372 312 476 312 540 324" fill="none" stroke="#FFF4C8" stroke-width="3.2" opacity="0.72"/>
        <path d="M324 338 Q364 328 408 338 Q458 328 504 338 Q526 334 544 338" fill="none" stroke="#B65A52" stroke-width="1.35" opacity="0.56"/>
        <path d="M340 346 Q390 338 446 346 Q496 340 538 346" fill="none" stroke="#FFE5D4" stroke-width="1.2" opacity="0.52"/>

        <!-- Low left wooden bunk entry rail -->
        <rect x="256" y="280" width="48" height="72" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <rect x="256" y="280" width="48" height="12" rx="3" fill="#FAD78A" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
        <rect x="266" y="298" width="28" height="44" rx="2" fill="#B56E2A" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>

        <!-- Deep shadow cast by arch header into the recessed alcove -->
        <path d="M254 252 C296 168 504 168 550 252 L550 268 C504 186 296 186 254 268 Z" fill="#3B1806" opacity="0.32"/>
        <rect x="256" y="168" width="294" height="184" fill="url(#{{id}}-tooth)" opacity="0.5"/>
      </g>
      <path d="M256 350 L256 244 C298 158 502 158 548 244 L548 350" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="3.2"/>
      <path d="M258 246 C300 164 500 164 546 246" fill="none" stroke="#F8D488" stroke-width="1.5" opacity="0.65"/>
    </g>

    <!-- Front mint-sage corner posts & gable roof bargeboard -->
    <g id="{{id}}-mint-timber-frame">
      <rect x="228" y="160" width="28" height="398" fill="url(#{{id}}-mint-v)" stroke="#3B544C" stroke-width="2.1"/>
      <rect x="228" y="160" width="28" height="398" fill="url(#{{id}}-wg-v)" opacity="0.54"/>
      <line x1="235" y1="168" x2="235" y2="552" stroke="#D2E4DC" stroke-width="1.3" opacity="0.56"/>

      <rect x="548" y="160" width="28" height="398" fill="url(#{{id}}-mint-v)" stroke="#3B544C" stroke-width="2.1"/>
      <rect x="548" y="160" width="28" height="398" fill="url(#{{id}}-wg-v)" opacity="0.54"/>
      <line x1="555" y1="168" x2="555" y2="552" stroke="#D2E4DC" stroke-width="1.3" opacity="0.56"/>

      <path d="M200 184 L400 14 L592 184 L578 198 L400 40 L214 198 Z"
            fill="url(#{{id}}-mint-v)" stroke="#3A534B" stroke-width="2.2"/>
      <path d="M206 184 L400 20 L586 184" fill="none" stroke="#DCEBE4" stroke-width="1.6" opacity="0.72"/>
    </g>

    <!-- Lower built-in honey-oak bookcase & glowing Star-Light cubby -->
    <g id="{{id}}-lower-bookcase">
      <rect x="256" y="350" width="322" height="30" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="256" y="350" width="322" height="30" rx="3" fill="url(#{{id}}-wg-h)" opacity="0.6"/>
      <line x1="262" y1="355" x2="572" y2="355" stroke="#FFF2C2" stroke-width="1.7" opacity="0.82"/>
      <polygon points="578,350 604,358 604,386 578,380" fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

      <!-- Recessed bookcase & cubby cavity -->
      <rect x="256" y="380" width="322" height="166" fill="#78421A" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <!-- Warm sunlit honey-gold interior for right Star-Light cubby -->
      <rect x="440" y="380" width="138" height="88" fill="url(#{{id}}-cubby-glow)"/>
      <rect x="440" y="380" width="138" height="88" fill="url(#{{id}}-wg-v)" opacity="0.42"/>
      <circle cx="510" cy="432" r="76" fill="url(#{{id}}-alcove-lamp)" opacity="0.6"/>
      <rect x="440" y="481" width="138" height="65" fill="#7D461B"/>
      <rect x="256" y="380" width="322" height="15" fill="#2A1105" opacity="0.32"/>

      <!-- Vertical oak divider -->
      <rect x="428" y="380" width="13" height="166" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <!-- Left mid-shelf & Right Star-Light cubby shelf aligned at local y=462 (room y=524!) -->
      <rect x="256" y="465" width="172" height="13" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <line x1="260" y1="468" x2="424" y2="468" stroke="#FCE8B2" stroke-width="1.2" opacity="0.72"/>
      <rect x="441" y="462" width="137" height="14" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <line x1="444" y1="465.5" x2="574" y2="465.5" stroke="#FFF2C4" stroke-width="1.5" opacity="0.86"/>

      <rect x="256" y="544" width="322" height="14" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="260" y1="548" x2="574" y2="548" stroke="#FCE8B2" stroke-width="1.2" opacity="0.7"/>

      ${dreamBookRow(258, 426, 465, 73, 6451, 'right')}
      ${dreamBookRow(258, 426, 544, 62, 6469, 'right')}
      <rect x="258" y="478" width="168" height="10" fill="#261005" opacity="0.28"/>
      <rect x="576" y="380" width="28" height="178" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="576" y="380" width="28" height="178" fill="url(#{{id}}-wg-v)" opacity="0.45"/>
    </g>

    <!-- Chunky, warm golden honey-oak 3D perspective ladder grounded on floor -->
    <g id="{{id}}-ladder">
      <!-- Inner/right chunky parallel honey-oak stringer (grounded at local x=116..142, y=584) -->
      <path d="M226 344 L240 350 L144 584 L116 584 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M226 344 L240 350 L144 584 L116 584 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.45"/>
      <polygon points="236,348 244,356 148,584 140,584" fill="#B26C24" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <line x1="229" y1="354" x2="126" y2="580" stroke="#FFF4C6" stroke-width="2" opacity="0.78"/>

      <!-- 4 chunky flat perspective wooden steps -->
      <g id="{{id}}-ladder-steps">
        <polygon points="168,384 228,384 220,396 158,396" fill="#FCE098" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
        <rect x="158" y="396" width="62" height="12.5" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

        <polygon points="134,430 206,430 198,442 124,442" fill="#FCE098" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
        <rect x="124" y="442" width="74" height="12.5" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

        <polygon points="98,478 182,478 174,490 88,490" fill="#FCE098" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
        <rect x="88" y="490" width="86" height="12.5" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

        <polygon points="62,526 158,526 150,539 52,539" fill="#FCE098" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
        <rect x="52" y="539" width="98" height="13" rx="2.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      </g>

      <!-- Front/outer chunky golden honey-oak stringer curving smoothly at top into treehouse entry -->
      <path d="M226 286 C214 294 202 308 188 328 L16 580 L38 582 L226 310 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M226 286 C214 294 202 308 188 328 L16 580 L38 582 L226 310 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.46"/>
      <path d="M222 294 L26 578" fill="none" stroke="#FFF4C8" stroke-width="2.2" opacity="0.78"/>
      <!-- Shaded inner return thickness of front stringer -->
      <polygon points="226,306 234,314 48,582 38,582" fill="#B56E26" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
    </g>

    <!-- Lush wide curved Sage-Teal Wooden Slide firmly grounded on the floor -->
    <!-- Sweeps down to local x=720..860 (room 788..928 -> -1.4 pp of ref 941.6!) while staying <= local 776 (room 844) above y=528! -->
    <g id="{{id}}-slide">
      <!-- Far-right sculpted sage guardrail -->
      <path d="M654 276 C688 298 714 346 742 412 C762 468 784 522 836 558 L860 574 L860 598 L826 598 C786 572 752 516 724 454 C696 392 668 340 640 308 Z"
            fill="url(#{{id}}-slide-rail)" stroke="#38524B" stroke-width="2.2"/>
      <path d="M654 281 C688 304 714 350 740 414 C760 470 782 524 844 566"
            fill="none" stroke="#E0EFE9" stroke-width="2.6" opacity="0.78"/>

      <!-- Wide curved sage-teal slide chute with painted patina tooth -->
      <path d="M582 288 C626 318 656 380 684 454 C706 510 738 552 778 574 L854 574 C812 548 776 502 746 444 C716 386 686 330 648 292 Z"
            fill="url(#{{id}}-slide-chute)" stroke="#38524B" stroke-width="2"/>
      <g clip-path="url(#{{id}}-slide-clip)">
        <rect x="580" y="286" width="278" height="292" fill="url(#{{id}}-slide-tooth)"/>
        <path d="M590 296 C630 326 660 386 688 458 C710 512 742 550 780 572"
              fill="none" stroke="#4D6C65" stroke-width="11" opacity="0.28"/>
        <path d="M618 298 C656 330 690 390 722 460 C746 510 782 546 824 568"
              fill="none" stroke="#ECF6F2" stroke-width="6.5" opacity="0.56"/>
      </g>

      <!-- Solid grounded horizontal floor landing step -->
      <polygon points="728,572 860,572 860,598 728,598" fill="#8EADA5" stroke="#38524B" stroke-width="2.1"/>
      <line x1="732" y1="576" x2="856" y2="576" stroke="#E2F1EB" stroke-width="1.8" opacity="0.78"/>

      <!-- Front/left sculpted curved sage guardrail grounded flat on floorboards -->
      <path d="M578 274 C618 300 648 358 676 434 C698 488 722 538 746 568 L746 600 L718 600 C694 564 668 504 644 442 C620 382 598 336 576 312 Z"
            fill="url(#{{id}}-slide-rail)" stroke="#38524B" stroke-width="2.2"/>
      <path d="M578 274 C618 300 648 358 676 434 C698 488 722 538 746 568 L746 600 L718 600 C694 564 668 504 644 442 C620 382 598 336 576 312 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.44"/>
      <path d="M582 280 C620 308 648 364 674 436 C694 486 716 534 736 566"
            fill="none" stroke="#E6F3EE" stroke-width="2.4" opacity="0.78"/>
      <line x1="718" y1="598" x2="860" y2="598" stroke="#2D423C" stroke-width="2.2"/>
    </g>
  </g>`;
}

const dreamBedroomLoftA: SvgAssetDef = {
  id: 'dream-bedroom-loft-a',
  name: 'Treehouse with slide',
  ariaLabel: 'Mint-and-coral storybook treehouse loft bed with wooden ladder, bookcase cubby, warmly lit sleeping alcove, and grounded teal slide',
  viewBox: '0 0 884 616',
  thumbnailViewBox: '8 8 860 604',
  anchor: { x: 442, y: 598 },
  group: 'room-pair',
  body: buildTreehouseLoftBody(),
};

function buildSailboatLoftBody(): string {
  // Local (lx, ly) = room (rx - 68, ry - 62)
  // Sailboat slide starts at local x=528..606 (room 596..674) -> leaves 20px+ clearance for Star Light (room 538..616)!
  // Arched hull bookcase: local x=294..558 (room 362..626), apex local y=390 (room 452), shelf local y=468 (room 530)!

  const wheelSpokes: string[] = [];
  for (let i = 0; i < 8; i += 1) {
    const a = (i * 45 * Math.PI) / 180;
    const xOut = round2(Math.cos(a) * 65);
    const yOut = round2(Math.sin(a) * 65);
    const xTip = round2(Math.cos(a) * 68);
    const yTip = round2(Math.sin(a) * 68);
    wheelSpokes.push(
      `<line x1="0" y1="0" x2="${xOut}" y2="${yOut}" stroke="${STORYBOOK_INK.wood}" stroke-width="9.5" stroke-linecap="round"/>` +
        `<line x1="0" y1="0" x2="${xOut}" y2="${yOut}" stroke="#EBA94C" stroke-width="5.6" stroke-linecap="round"/>` +
        `<circle cx="${xTip}" cy="${yTip}" r="6.2" fill="#F8CA70" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>`,
    );
  }

  const sternBalusters = [154, 170, 186, 202]
    .map(
      (bx) =>
        `<rect x="${bx}" y="294" width="8.5" height="54" rx="2" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>`,
    )
    .join('');
  const rearBalusters = [456, 476, 496, 516, 650, 672, 694]
    .map(
      (bx) =>
        `<rect x="${bx}" y="262" width="8.5" height="62" rx="2" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>`,
    )
    .join('');
  const bowBalusters = [648, 668, 688, 708]
    .map(
      (bx) =>
        `<rect x="${bx}" y="294" width="8.5" height="54" rx="2" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>`,
    )
    .join('');

  const stayTicks: string[] = [];
  for (let i = 1; i < 24; i += 1) {
    const t = i / 24;
    const rx = round2(516 + (360 - 516) * t);
    const ry = round2(72 + (298 - 72) * t);
    stayTicks.push(`<line x1="${round2(rx - 3)}" y1="${round2(ry - 2)}" x2="${round2(rx + 3)}" y2="${round2(ry + 2)}" stroke="#8C5920" stroke-width="1.2"/>`);
  }

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 6517)}
    ${paperToothPattern('{{id}}-tooth', '#FFF4D8', '#223050', 6529, 0.18, 0.18)}
    ${linGrad('{{id}}-hull', [[0, '#5573A4'], [0.34, '#3F5B8C'], [0.72, '#2D4470'], [1, '#1F3054']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-sail-main', [[0, '#FFFDF5'], [0.48, '#F8EAD0'], [0.85, '#E4CBA3'], [1, '#CFAF82']], 0.1, 0, 0.9, 0.8)}
    ${linGrad('{{id}}-sail-jib', [[0, '#FBF1DC'], [0.6, '#EBD4AF'], [1, '#D2B386']], 0.2, 0, 0.8, 1)}
    ${linGrad('{{id}}-pennant', [[0, '#E35949'], [0.55, '#C93C32'], [1, '#982620']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-blue-chute', [[0, '#627EB0'], [0.36, '#84A0CE'], [0.76, '#5D79AB'], [1, '#3F5888']], 0.15, 0, 0.8, 1)}
    ${linGrad('{{id}}-duvet', [[0, '#FFFDF7'], [0.55, '#F6ECD8'], [1, '#DFCCA9']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-denim-pillow', [[0, '#6F8AB8'], [0.5, '#4C6898'], [1, '#314772']], 0, 0, 0.4, 1)}
    ${radGrad('{{id}}-porthole-glass', [[0, '#FFFFFF'], [0.44, '#FFF2B2'], [0.85, '#F2C65A'], [1, '#C98F28']], 0.44, 0.42, 0.6)}
    ${radGrad('{{id}}-brass', [[0, '#FFF6BE'], [0.45, '#EFC056'], [0.85, '#B87C22'], [1, '#7A4B12']], 0.36, 0.32, 0.65)}
    ${linGrad('{{id}}-alcove-wood', [[0, '#5A2A0C'], [0.22, '#925220'], [0.65, '#C27A38'], [1, '#985824']], 0, 0, 0, 1)}
    <clipPath id="{{id}}-hull-clip">
      <path d="M148 362 L734 358 C730 434 714 504 678 540 L224 540 C176 502 152 436 148 362 Z"/>
    </clipPath>
    <clipPath id="{{id}}-duvet-clip">
      <path d="M248 352 C250 310 292 298 436 298 C548 298 606 308 626 352 Z"/>
    </clipPath>
    <clipPath id="{{id}}-cabin-clip">
      <path d="M296 538 L296 472 C308 416 364 404 415 404 C470 404 524 418 534 472 L534 538 Z"/>
    </clipPath>
    <clipPath id="{{id}}-slide-clip">
      <path d="M562 356 C596 382 622 436 646 496 C660 536 676 558 700 566 L748 564 C720 550 702 514 684 464 C662 406 636 370 608 354 Z"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Grounded contact shadows (hull keel + grounded boat slide foot) -->
    <g id="{{id}}-ground-shadows">
      ${contactShadowEllipse(456, 554, 246, 15, 0.36)}
      <path d="M636 590 L754 586 C764 592 758 604 740 606 L646 606 C630 604 628 596 636 590 Z" fill="#261006" opacity="0.42"/>
    </g>

    <!-- Carved Ship's Steering Wheel -->
    <g id="{{id}}-steering-wheel" transform="translate(288 226)">
      <circle cx="4" cy="5" r="52" fill="#2A354E" opacity="0.26"/>
      ${wheelSpokes.join('\n      ')}
      <circle cx="0" cy="0" r="41" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="15"/>
      <circle cx="0" cy="0" r="41" fill="none" stroke="#E4A44A" stroke-width="10.5"/>
      <circle cx="0" cy="0" r="43.5" fill="none" stroke="#FCE8AC" stroke-width="1.8" opacity="0.76"/>
      <circle cx="0" cy="0" r="36.5" fill="none" stroke="#8C4E18" stroke-width="1.5" opacity="0.62"/>
      <circle cx="0" cy="0" r="13.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <circle cx="-3" cy="-3" r="3.6" fill="#FFFBE0" opacity="0.86"/>
    </g>

    <!-- Mast, crimson pennant, billowing canvas sails & braided rigging -->
    <g id="{{id}}-mast-and-sails">
      <path d="M516 74 C500 156 472 214 448 250 C474 246 498 246 516 248 Z"
            fill="url(#{{id}}-sail-jib)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="M506 112 Q492 182 474 246" fill="none" stroke="#C8A575" stroke-width="1.2" opacity="0.65"/>

      <path d="M532 64 C598 110 662 168 720 226 C660 212 592 214 532 224 Z"
            fill="url(#{{id}}-sail-main)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <g stroke="#CFAF82" stroke-width="1.25" opacity="0.68" fill="none">
        <path d="M566 94 Q578 158 584 218"/>
        <path d="M604 128 Q622 174 632 218"/>
        <path d="M644 162 Q664 192 676 220"/>
      </g>
      <path d="M542 82 C594 122 648 172 698 218" fill="none" stroke="#FFFDF6" stroke-width="2.5" opacity="0.66"/>
      <path d="M532 224 C592 214 660 212 720 226 L716 232 C658 220 592 222 532 232 Z" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>

      <line x1="516" y1="72" x2="360" y2="298" stroke="${STORYBOOK_INK.wood}" stroke-width="7" stroke-linecap="round"/>
      <line x1="516" y1="72" x2="360" y2="298" stroke="#E5BC78" stroke-width="4.2" stroke-linecap="round"/>
      ${stayTicks.join('')}

      <path d="M530 14 C570 16 610 32 646 44 C606 54 568 56 530 58 Z"
            fill="url(#{{id}}-pennant)" stroke="#6B1E18" stroke-width="2"/>
      <path d="M538 24 C570 28 602 36 630 44" fill="none" stroke="#F89B8B" stroke-width="1.8" opacity="0.58"/>

      <rect x="514" y="10" width="18" height="266" rx="4" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="514" y="10" width="18" height="266" rx="4" fill="url(#{{id}}-wg-v)" opacity="0.54"/>
      <line x1="521" y1="16" x2="521" y2="270" stroke="#FFF0BD" stroke-width="1.5" opacity="0.72"/>
      <rect x="508" y="62" width="30" height="10" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <circle cx="523" cy="10" r="8.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    </g>

    <!-- Upper deck railing, plump striped nautical mattress & anchor cushions -->
    <g id="{{id}}-deck-bedding">
      ${rearBalusters}
      <path d="M430 258 L718 244" stroke="${STORYBOOK_INK.wood}" stroke-width="12" stroke-linecap="round"/>
      <path d="M430 258 L718 244" stroke="url(#{{id}}-wood-h)" stroke-width="7.5" stroke-linecap="round"/>

      <path d="M542 308 C544 258 562 230 628 230 C682 230 702 246 696 308 Z"
            fill="url(#{{id}}-denim-pillow)" stroke="#26385C" stroke-width="2"/>
      <path d="M558 244 C596 236 656 236 686 246" fill="none" stroke="#9BB4DC" stroke-width="2.2" opacity="0.6"/>

      <!-- Plump curved nautical striped duvet/mattress -->
      <path d="M248 352 C250 310 292 298 436 298 C548 298 606 308 626 352 Z"
            fill="url(#{{id}}-duvet)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <g clip-path="url(#{{id}}-duvet-clip)">
        <!-- Curved perspective stripes hugging the plump rounded mattress roll! -->
        <path d="M276 296 C266 312 262 332 264 354 L280 354 C278 332 282 312 292 296 Z" fill="#4B6CA4"/>
        <path d="M312 296 C304 312 302 332 304 354 L323 354 C321 332 323 312 331 296 Z" fill="#4B6CA4"/>
        <path d="M352 296 C348 312 346 332 348 354 L369 354 C367 332 369 312 373 296 Z" fill="#4B6CA4"/>
        <path d="M394 296 C392 312 392 332 394 354 L415 354 C413 332 413 312 415 296 Z" fill="#4B6CA4"/>
        <path d="M438 296 C440 312 440 332 442 354 L463 354 C461 332 461 312 459 296 Z" fill="#4B6CA4"/>
        <path d="M484 296 C488 312 490 332 492 354 L512 354 C510 332 508 312 504 296 Z" fill="#4B6CA4"/>
        <path d="M530 296 C536 312 540 332 542 354 L560 354 C558 332 554 312 548 296 Z" fill="#4B6CA4"/>
        <path d="M574 298 C582 314 586 332 588 354 L605 354 C603 332 598 314 590 298 Z" fill="#4B6CA4"/>
        <path d="M260 310 C340 298 522 298 612 312" fill="none" stroke="#FFFDF6" stroke-width="7" opacity="0.46"/>
        <rect x="246" y="336" width="384" height="20" fill="#2A3B5E" opacity="0.22"/>
        <rect x="246" y="296" width="384" height="58" fill="url(#{{id}}-tooth)" opacity="0.56"/>
      </g>
      <path d="M248 352 C250 310 292 298 436 298 C548 298 606 308 626 352 Z"
            fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>

      <!-- Plump cream anchor cushion -->
      <g id="{{id}}-anchor-pillow">
        <path d="M530 322 C528 282 534 256 544 254 C570 256 598 256 624 252 C632 254 632 284 624 322 C594 328 560 328 530 322 Z"
              fill="#FFF9EC" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <path d="M536 314 C564 320 594 320 620 314" fill="none" stroke="#D8C2A0" stroke-width="2.6" opacity="0.72"/>
        <g transform="translate(578 288)" stroke="#2B4068" stroke-width="3.6" fill="none" stroke-linecap="round">
          <circle cx="0" cy="-16" r="4.2" stroke-width="2.6"/>
          <line x1="0" y1="-11" x2="0" y2="14"/>
          <line x1="-10" y1="-4" x2="10" y2="-4"/>
          <path d="M-15 6 C-11 16 11 16 15 6"/>
          <path d="M-16 10 L-15 4 L-10 7 M16 10 L15 4 L10 7" stroke-width="2.4"/>
        </g>
      </g>

      <g id="{{id}}-front-balustrade">
        ${sternBalusters}
        ${bowBalusters}
        <path d="M144 290 C166 286 196 286 218 292" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="13" stroke-linecap="round"/>
        <path d="M144 290 C166 286 196 286 218 292" fill="none" stroke="url(#{{id}}-wood-h)" stroke-width="8.5" stroke-linecap="round"/>
        <path d="M624 294 C654 292 694 290 726 284" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="13" stroke-linecap="round"/>
        <path d="M624 294 C654 292 694 290 726 284" fill="none" stroke="url(#{{id}}-wood-h)" stroke-width="8.5" stroke-linecap="round"/>
        <path d="M712 240 L734 240 L732 356 L710 356 Z" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <circle cx="723" cy="236" r="10.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
        <rect x="206" y="274" width="20" height="82" rx="4" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <circle cx="216" cy="268" r="11" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
        <circle cx="213" cy="264" r="3.2" fill="#FFF3C6" opacity="0.78"/>
        <rect x="416" y="268" width="21" height="88" rx="4" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <circle cx="426.5" cy="262" r="11.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
        <circle cx="423" cy="258" r="3.4" fill="#FFF3C6" opacity="0.78"/>
        <rect x="614" y="294" width="20" height="62" rx="4" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <circle cx="624" cy="290" r="10" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      </g>
    </g>

    <!-- Rounder, storybook-proportioned planked deep-navy sailboat hull -->
    <g id="{{id}}-boat-hull">
      <path d="M148 362 L734 358 C730 434 714 504 678 540 L224 540 C176 502 152 436 148 362 Z"
            fill="url(#{{id}}-hull)" stroke="#1D2B48" stroke-width="2.4"/>
      <g clip-path="url(#{{id}}-hull-clip)">
        <rect x="144" y="356" width="596" height="190" fill="url(#{{id}}-wg-h)" opacity="0.38"/>
        <rect x="144" y="356" width="596" height="190" fill="url(#{{id}}-tooth)" opacity="0.66"/>
        <g fill="none">
          <path d="M150 398 Q442 414 732 394" stroke="#182642" stroke-width="2.1" opacity="0.8"/>
          <path d="M150 400.8 Q442 416.8 732 396.8" stroke="#89A5D2" stroke-width="1.2" opacity="0.46"/>
          <path d="M158 436 Q442 452 722 432" stroke="#182642" stroke-width="2.1" opacity="0.8"/>
          <path d="M158 438.8 Q442 454.8 722 434.8" stroke="#89A5D2" stroke-width="1.2" opacity="0.44"/>
          <path d="M174 474 Q442 490 708 470" stroke="#182642" stroke-width="2.1" opacity="0.8"/>
          <path d="M174 476.8 Q442 492.8 708 472.8" stroke="#89A5D2" stroke-width="1.2" opacity="0.38"/>
          <path d="M196 510 Q442 524 692 508" stroke="#182642" stroke-width="2.1" opacity="0.8"/>
        </g>
        <path d="M146 360 Q442 378 736 358 L736 378 Q442 396 146 380 Z" fill="#121D34" opacity="0.42"/>
      </g>

      <path d="M140 348 C272 362 562 362 740 342 L740 366 C562 384 272 384 140 370 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M146 353 C276 366 560 366 734 347" fill="none" stroke="#FFF2C4" stroke-width="1.8" opacity="0.78"/>

      <path d="M214 536 L690 536 L696 554 L220 554 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <line x1="222" y1="541" x2="688" y2="541" stroke="#FCE8B2" stroke-width="1.4" opacity="0.75"/>

      <!-- Beveled brass porthole -->
      <g id="{{id}}-porthole" transform="translate(238 434)">
        <circle cx="3" cy="4" r="41" fill="#131E36" opacity="0.42"/>
        <circle cx="0" cy="0" r="39" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="28" fill="#8C5818" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="24" fill="url(#{{id}}-porthole-glass)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
        <path d="M-14 -10 A17 17 0 0 1 8 -14" fill="none" stroke="#FFFFFF" stroke-width="3.2" opacity="0.82"/>
        <circle cx="-8" cy="-7" r="4.5" fill="#FFFFFF" opacity="0.68"/>
        <g fill="#5B3610">
          <circle cx="0" cy="-33.5" r="2.3"/><circle cx="0" cy="33.5" r="2.3"/>
          <circle cx="-33.5" cy="0" r="2.3"/><circle cx="33.5" cy="0" r="2.3"/>
          <circle cx="-23.7" cy="-23.7" r="2.3"/><circle cx="23.7" cy="23.7" r="2.3"/>
          <circle cx="23.7" cy="-23.7" r="2.3"/><circle cx="-23.7" cy="23.7" r="2.3"/>
        </g>
      </g>

      <!-- Coiled braided hemp mooring rope -->
      <g id="{{id}}-mooring-rope">
        <path d="M672 344 C652 378 656 426 684 428 C710 430 718 382 700 342"
              fill="none" stroke="#18243D" stroke-width="14" opacity="0.34" transform="translate(4 5)"/>
        <path d="M682 342 C666 372 672 410 696 412 C720 414 724 368 706 338"
              fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="12"/>
        <path d="M682 342 C666 372 672 410 696 412 C720 414 724 368 706 338"
              fill="none" stroke="#D8AF72" stroke-width="7.5"/>
        <path d="M668 344 C652 378 656 426 682 428 C706 430 712 382 694 340"
              fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="12.5"/>
        <path d="M668 344 C652 378 656 426 682 428 C706 430 712 382 694 340"
              fill="none" stroke="#EDD096" stroke-width="8"/>
        <path d="M668 344 C652 378 656 426 682 428 C706 430 712 382 694 340"
              fill="none" stroke="#9D6A2E" stroke-width="2" stroke-dasharray="3 5"/>
      </g>
    </g>

    <!-- Arched Hull Bookcase Alcove calibrated to exact Look B fixed-feature [364, 466, 602, 600] (local [296, 404, 534, 538]) -->
    <g id="{{id}}-hull-bookcase">
      <g clip-path="url(#{{id}}-cabin-clip)">
        <rect x="294" y="402" width="244" height="140" fill="url(#{{id}}-alcove-wood)"/>
        <rect x="294" y="402" width="244" height="140" fill="url(#{{id}}-wg-v)" opacity="0.4"/>
        <!-- Upper right shelf plank (local y=462 -> room y=524) -->
        <rect x="404" y="462" width="132" height="12" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
        <line x1="406" y1="465" x2="532" y2="465" stroke="#FCE8B2" stroke-width="1.3" opacity="0.78"/>
        <!-- Left tall books sitting on alcove floor -->
        ${dreamBookRow(308, 434, 538, 72, 6547, 'center')}
        <!-- Upper shelf shorter books tucked cleanly left (local x=408..466) -->
        ${dreamBookRow(408, 466, 462, 42, 6563, 'center')}
        <!-- Sculpted pearl-cream fluted scallop shell -->
        <g id="{{id}}-scallop-shell" transform="translate(486 536)">
          <ellipse cx="0" cy="0" rx="34" ry="5.5" fill="#3B1A08" opacity="0.4"/>
          <path d="M-24 -2 C-34 -18 -26 -38 -11 -44 C-4 -48 4 -48 11 -44 C26 -38 34 -18 24 -2 L14 2 L-14 2 Z"
                fill="#FDF3DF" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
          <path d="M-21 -8 C-13 -16 13 -16 21 -8 L14 2 L-14 2 Z" fill="#E8C9A2" opacity="0.5"/>
          <g stroke="#B88B5A" stroke-width="1.45" fill="none">
            <path d="M0 0 L-22 -24"/><path d="M0 0 L-15 -35"/><path d="M0 0 L-8 -44"/>
            <path d="M0 0 L0 -46"/><path d="M0 0 L8 -44"/><path d="M0 0 L15 -35"/><path d="M0 0 L22 -24"/>
          </g>
          <path d="M-21 -24 Q-15 -37 0 -41 Q15 -37 21 -24" fill="none" stroke="#FFFFFF" stroke-width="2.1" opacity="0.68"/>
        </g>
        <path d="M292 476 C306 416 364 404 415 404 C470 404 524 418 538 476 L538 492 C522 440 470 422 415 422 C364 422 310 436 292 492 Z" fill="#2A1104" opacity="0.32"/>
      </g>
      <path d="M296 538 L296 472 C308 416 364 404 415 404 C470 404 524 418 534 472 L534 538"
            fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="12.5"/>
      <path d="M296 538 L296 472 C308 416 364 404 415 404 C470 404 524 418 534 472 L534 538"
            fill="none" stroke="url(#{{id}}-wood-h)" stroke-width="8"/>
      <path d="M299 472 C311 421 366 409 415 409 C468 409 521 422 531 472" fill="none" stroke="#FFF0BE" stroke-width="1.4" opacity="0.72"/>
    </g>

    <!-- Graceful S-Curved Honey-Oak & Denim-Blue Slide firmly grounded on floor & wave rug -->
    <!-- Starts at local x=552..624 (room 620..692) -> clear of Star Light (room 538..628) in ALL swaps! -->
    <g id="{{id}}-slide">
      <path d="M612 352 C640 368 664 414 686 472 C702 514 718 544 750 560 L752 572 L752 594 L734 594 C708 574 690 536 672 486 C650 432 628 388 602 368 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M612 356 C640 372 664 418 686 476 C702 516 718 546 748 562"
            fill="none" stroke="#FFF2C6" stroke-width="2" opacity="0.75"/>

      <path d="M562 356 C596 382 622 436 646 496 C660 536 676 558 700 566 L748 564 C720 550 702 514 684 464 C662 406 636 370 608 354 Z"
            fill="url(#{{id}}-blue-chute)" stroke="#24375C" stroke-width="2"/>
      <g clip-path="url(#{{id}}-slide-clip)">
        <rect x="558" y="352" width="194" height="220" fill="url(#{{id}}-tooth)" opacity="0.68"/>
        <path d="M584 366 C614 394 640 446 664 502 C680 538 696 556 724 564"
              fill="none" stroke="#BDD3EC" stroke-width="5.5" opacity="0.5"/>
      </g>

      <polygon points="670,564 752,562 752,594 670,596" fill="#466090" stroke="#223456" stroke-width="2.1"/>
      <line x1="674" y1="568" x2="748" y2="566" stroke="#A6C0E2" stroke-width="1.8" opacity="0.72"/>

      <path d="M552 352 C584 374 608 426 630 486 C648 528 662 554 686 566 L686 600 L658 600 C632 572 610 524 592 472 C574 424 560 388 544 370 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M552 352 C584 374 608 426 630 486 C648 528 662 554 686 566 L686 600 L658 600 C632 572 610 524 592 472 C574 424 560 388 544 370 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.5"/>
      <path d="M556 358 C586 380 610 432 630 490 C648 530 662 556 682 568"
            fill="none" stroke="#FFF2C6" stroke-width="2.4" opacity="0.8"/>
    </g>
  </g>`;
}

const dreamBedroomLoftB: SvgAssetDef = {
  id: 'dream-bedroom-loft-b',
  name: 'Sailboat with slide',
  ariaLabel: 'Deep navy-blue and honey-oak sailboat loft bed with billowing cream sail, carved ship wheel, brass porthole, hull bookshelves, and grounded blue slide',
  viewBox: '0 0 884 616',
  thumbnailViewBox: '132 0 634 608',
  anchor: { x: 442, y: 598 },
  group: 'room-pair',
  body: buildSailboatLoftBody(),
};

/* ============================================================================
 * 4. PAIR 2: NIGHTLIGHTS (Star Light & Lighthouse Light)
 * ========================================================================== */

const dreamBedroomLampA: SvgAssetDef = {
  id: 'dream-bedroom-lamp-a',
  name: 'Star light',
  ariaLabel: 'Warm glowing golden star nightlight on a carved botanical wooden pedestal base',
  viewBox: '0 0 200 220',
  anchor: { x: 100, y: 212 },
  subAnchorKey: 'cubby',
  group: 'room-pair',
  body: `
  <defs>
    ${paperToothPattern('{{id}}-tooth', '#FFFBE0', '#B57218', 6607, 0.22, 0.14)}
    ${radGrad('{{id}}-halo-grad', [[0, '#FFFFEA', 0.84], [0.38, '#FFE478', 0.38], [0.74, '#FFD658', 0.1], [1, '#FFD658', 0]], 0.5, 0.45, 0.5)}
    ${radGrad('{{id}}-star', [[0, '#FFFFFF'], [0.24, '#FFFCE2'], [0.56, '#FFE376'], [0.85, '#F5B838'], [1, '#D6891E']], 0.5, 0.48, 0.56)}
    ${linGrad('{{id}}-pedestal', [[0, '#8F531B'], [0.22, '#D99944'], [0.46, '#F8CC74'], [0.76, '#C47F2E'], [1, '#784214']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-star-clip">
      <path d="M100 14 C111 14 124 52 133 60 C145 64 182 67 187 77 C191 88 160 113 154 127 C154 140 165 168 156 175 C146 182 115 160 100 158 C85 160 54 182 44 175 C35 168 46 140 46 127 C40 113 9 88 13 77 C18 67 55 64 67 60 C76 52 89 14 100 14 Z"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-halo">
      <circle cx="100" cy="96" r="96" fill="url(#{{id}}-halo-grad)"/>
    </g>

    <!-- Carved honey-oak pedestal base with botanical vine scroll -->
    <g id="{{id}}-base">
      <ellipse cx="100" cy="212" rx="54" ry="8" fill="#3B1A08" opacity="0.3"/>
      <ellipse cx="100" cy="206" rx="52" ry="10.5" fill="url(#{{id}}-pedestal)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M52 204 C56 178 70 166 100 166 C130 166 144 178 148 204 C132 211 68 211 52 204 Z"
            fill="url(#{{id}}-pedestal)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <ellipse cx="100" cy="168" rx="28" ry="6.5" fill="#F2BE64" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <g fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.65" opacity="0.82">
        <path d="M62 192 Q74 184 86 192 Q92 195 96 190"/>
        <path d="M138 192 Q126 184 114 192 Q108 195 104 190"/>
        <ellipse cx="72" cy="187" rx="4.5" ry="2.2" transform="rotate(-24 72 187)" fill="#C68430"/>
        <ellipse cx="84" cy="193" rx="4.5" ry="2.2" transform="rotate(20 84 193)" fill="#C68430"/>
        <ellipse cx="128" cy="187" rx="4.5" ry="2.2" transform="rotate(24 128 187)" fill="#C68430"/>
        <ellipse cx="116" cy="193" rx="4.5" ry="2.2" transform="rotate(-20 116 193)" fill="#C68430"/>
        <circle cx="100" cy="190" r="3" fill="#E8AE4E"/>
      </g>
      <path d="M60 202 Q100 208 140 202" fill="none" stroke="#FFF2C2" stroke-width="1.4" opacity="0.62"/>
      <rect x="88" y="152" width="24" height="18" rx="4" fill="url(#{{id}}-pedestal)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    </g>

    <!-- Plump glowing 5-pointed star bulb -->
    <g id="{{id}}-star-bulb">
      <path d="M100 14 C111 14 124 52 133 60 C145 64 182 67 187 77 C191 88 160 113 154 127 C154 140 165 168 156 175 C146 182 115 160 100 158 C85 160 54 182 44 175 C35 168 46 140 46 127 C40 113 9 88 13 77 C18 67 55 64 67 60 C76 52 89 14 100 14 Z"
            fill="url(#{{id}}-star)" stroke="#B56E16" stroke-width="2.4"/>
      <g clip-path="url(#{{id}}-star-clip)">
        <rect x="8" y="10" width="184" height="170" fill="url(#{{id}}-tooth)"/>
        <circle cx="100" cy="98" r="48" fill="#FFFFF2" opacity="0.68"/>
        <circle cx="100" cy="96" r="24" fill="#FFFFFF" opacity="0.86"/>
      </g>
      <path d="M100 21 C108 21 119 55 127 63 C139 67 173 70 178 79"
            fill="none" stroke="#FFFFEE" stroke-width="2.4" opacity="0.7"/>
    </g>
  </g>`,
};

const dreamBedroomLampB: SvgAssetDef = {
  id: 'dream-bedroom-lamp-b',
  name: 'Lighthouse light',
  ariaLabel: 'Red and cream striped nautical lighthouse lamp with a glowing golden lantern cupola',
  viewBox: '0 0 180 240',
  anchor: { x: 90, y: 232 },
  subAnchorKey: 'stand',
  group: 'room-pair',
  body: `
  <defs>
    ${paperToothPattern('{{id}}-tooth', '#FFF6DC', '#6B2418', 6637, 0.2, 0.18)}
    ${radGrad('{{id}}-beacon-glow', [[0, '#FFFFEE', 0.9], [0.36, '#FFE67C', 0.44], [0.72, '#FFD45A', 0.12], [1, '#FFD45A', 0]], 0.5, 0.5, 0.5)}
    ${linGrad('{{id}}-cream', [[0, '#CBB796'], [0.28, '#FFF9EA'], [0.64, '#F5E7CB'], [1, '#B89E78']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-red', [[0, '#8A2720'], [0.28, '#E05B4C'], [0.64, '#C84035'], [1, '#781E18']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-wood', [[0, '#8A501A'], [0.32, '#EBB45F'], [0.68, '#CC8836'], [1, '#724014']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-pane', [[0, '#FFFFFF'], [0.38, '#FFF9C4'], [0.84, '#F8C64E'], [1, '#D88D22']], 0.5, 0.48, 0.6)}
    <clipPath id="{{id}}-tower-clip">
      <polygon points="60,92 120,92 136,220 44,220"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-halo">
      <circle cx="90" cy="64" r="82" fill="url(#{{id}}-beacon-glow)"/>
    </g>

    <g id="{{id}}-plinth">
      <ellipse cx="90" cy="232" rx="54" ry="8" fill="#3B1A08" opacity="0.34"/>
      <ellipse cx="90" cy="226" rx="52" ry="10" fill="url(#{{id}}-wood)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <ellipse cx="90" cy="218" rx="48" ry="8.5" fill="url(#{{id}}-wood)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="M52 224 Q90 230 128 224" fill="none" stroke="#FFF2C2" stroke-width="1.4" opacity="0.7"/>
    </g>

    <g id="{{id}}-tower">
      <polygon points="60,92 120,92 136,220 44,220" fill="url(#{{id}}-cream)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <g clip-path="url(#{{id}}-tower-clip)">
        <rect x="40" y="92" width="100" height="22" fill="url(#{{id}}-red)"/>
        <line x1="40" y1="114" x2="140" y2="114" stroke="#751F19" stroke-width="1.4"/>
        <rect x="40" y="146" width="100" height="26" fill="url(#{{id}}-red)"/>
        <line x1="40" y1="146" x2="140" y2="146" stroke="#751F19" stroke-width="1.4"/>
        <line x1="40" y1="172" x2="140" y2="172" stroke="#751F19" stroke-width="1.4"/>
        <rect x="40" y="206" width="100" height="16" fill="url(#{{id}}-red)"/>
        <line x1="40" y1="206" x2="140" y2="206" stroke="#751F19" stroke-width="1.4"/>
        <rect x="40" y="92" width="100" height="130" fill="url(#{{id}}-tooth)"/>
        <rect x="40" y="92" width="100" height="10" fill="#3B150B" opacity="0.34"/>
      </g>
      <polygon points="60,92 120,92 136,220 44,220" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>

      <path d="M80 144 L80 128 C80 120 100 120 100 128 L100 144 Z" fill="url(#{{id}}-pane)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <line x1="90" y1="122" x2="90" y2="144" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>
      <line x1="80" y1="134" x2="100" y2="134" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>

      <path d="M77 216 L77 184 C77 173 103 173 103 184 L103 216 Z" fill="url(#{{id}}-pane)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="90" y1="176" x2="90" y2="216" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
      <line x1="77" y1="196" x2="103" y2="196" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>

      <rect x="46" y="82" width="88" height="12" rx="4.5" fill="url(#{{id}}-wood)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <line x1="52" y1="86" x2="128" y2="86" stroke="#FFF2C4" stroke-width="1.5" opacity="0.8"/>

      <rect x="58" y="48" width="64" height="34" fill="url(#{{id}}-pane)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="68" y="53" width="44" height="24" fill="#FFFFFF" opacity="0.72"/>
      <line x1="74" y1="48" x2="74" y2="82" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="90" y1="48" x2="90" y2="82" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <line x1="106" y1="48" x2="106" y2="82" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>

      <path d="M48 48 C56 26 124 26 132 48 Z" fill="url(#{{id}}-red)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M58 42 C68 31 112 31 122 42" fill="none" stroke="#F8A092" stroke-width="1.8" opacity="0.58"/>
      <rect x="46" y="45" width="88" height="7" rx="3.5" fill="url(#{{id}}-wood)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <circle cx="90" cy="21" r="7.5" fill="url(#{{id}}-wood)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <circle cx="88" cy="19" r="2.2" fill="#FFF8CC" opacity="0.85"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 5. PAIR 3: WIDE FORESHORTENED RUGS (slot x=124, y=590, width=746, height=154)
 * ========================================================================== */

const dreamBedroomRugA: SvgAssetDef = {
  id: 'dream-bedroom-rug-a',
  name: 'Coral braid',
  ariaLabel: 'Warm coral-melon oval chunky hand-braided cotton floor rug',
  viewBox: '0 0 664 134',
  thumbnailViewBox: '4 2 656 130',
  anchor: { x: 332, y: 67 },
  group: 'room-pair',
  body: `<g transform="translate(0 4) scale(1 0.83)">${buildCoralBraidRugBody('{{id}}')}</g>`,
};

const dreamBedroomRugB: SvgAssetDef = {
  id: 'dream-bedroom-rug-b',
  name: 'Wave rug',
  ariaLabel: 'Sculpted undulating ocean-wave wool rug in layered maritime indigo, sky blue, and curling creamy seafoam crests',
  viewBox: '0 0 754 134',
  thumbnailViewBox: '4 2 746 130',
  anchor: { x: 377, y: 67 },
  group: 'room-pair',
  body: `
  <defs>
    ${paperToothPattern('{{id}}-wool', '#F2F7FF', '#1C3058', 6709, 0.28, 0.26)}
    ${linGrad('{{id}}-deep-sea', [[0, '#5B7EB4'], [0.46, '#43649A'], [0.86, '#304C7C'], [1, '#233A64']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-mid-sea', [[0, '#C6DCF2'], [0.45, '#96B8DE'], [0.85, '#6C94C6'], [1, '#4E74A8']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-foam', [[0, '#FFFDF7'], [0.55, '#F5EAD4'], [1, '#DDCBAd']], 0, 0, 0, 1)}
    <clipPath id="{{id}}-wave-clip">
      <path d="M16 106 C14 70 72 18 148 8 C202 2 224 38 242 48 C286 18 358 4 416 24 C450 36 468 46 512 34 C572 18 656 26 708 62 C734 80 738 108 714 124 C676 148 594 146 534 138 C484 132 452 146 392 148 C328 150 286 134 228 136 C164 138 18 144 16 106 Z"/>
    </clipPath>
  </defs>

  <g transform="translate(0 2) scale(1.015 0.87)" stroke-linecap="round" stroke-linejoin="round">
    <!-- Scalloped grounded floor contact shadow -->
    <path d="M20 112 C18 76 76 24 152 14 C206 8 228 44 246 54 C290 24 362 10 420 30 C454 42 472 52 516 40 C576 24 660 32 712 68 C738 86 742 114 718 130 C680 152 598 150 538 144 C488 138 456 150 396 152 C332 154 290 140 232 142 C168 144 22 150 20 112 Z"
          fill="#261208" opacity="0.3"/>

    <!-- Sculpted undulating 3-crest ocean-wave wool rug with 3 scalloped bottom bays -->
    <path d="M16 106 C14 70 72 18 148 8 C202 2 224 38 242 48 C286 18 358 4 416 24 C450 36 468 46 512 34 C572 18 656 26 708 62 C734 80 738 108 714 124 C676 148 594 146 534 138 C484 132 452 146 392 148 C328 150 286 134 228 136 C164 138 18 144 16 106 Z"
          fill="url(#{{id}}-deep-sea)" stroke="#22365A" stroke-width="2.4"/>

    <g clip-path="url(#{{id}}-wave-clip)">
      <!-- Sweeping sky-blue undulating wave ribbons curling around all 3 wave crests -->
      <path d="M22 106 C42 62 100 22 162 20 C200 18 220 50 198 70 C180 86 148 70 162 50 C174 34 206 58 238 72 C284 36 356 20 416 38 C450 48 462 78 432 88 C406 96 380 72 400 54 C420 38 468 64 510 58 C570 46 650 46 700 78 C726 94 720 120 688 128 C638 138 574 104 510 112 C446 120 398 138 332 126 C272 116 220 90 156 108 C104 122 46 126 22 106 Z"
            fill="url(#{{id}}-mid-sea)" stroke="#314F82" stroke-width="1.7"/>

      <!-- Left curling creamy seafoam wave crest with bold spiral hook -->
      <path d="M36 92 C60 44 116 12 172 16 C204 18 220 46 202 66 C188 82 158 78 156 60 C154 46 168 42 178 52 C166 36 134 36 104 54 C74 72 54 90 36 92 Z"
            fill="url(#{{id}}-foam)" stroke="#5272A2" stroke-width="1.7"/>

      <!-- Central hero curling creamy seafoam crest with double wave curl -->
      <path d="M214 82 C258 32 338 12 400 26 C434 34 450 60 430 80 C412 96 378 90 376 70 C374 54 392 50 404 62 C392 44 352 38 312 56 C270 74 244 88 214 82 Z"
            fill="url(#{{id}}-foam)" stroke="#5272A2" stroke-width="1.7"/>

      <!-- Right sweeping creamy seafoam crest with double wave curl around starboard end -->
      <path d="M466 86 C514 44 606 30 682 54 C716 66 728 92 710 110 C694 124 662 118 666 100 C670 86 688 86 694 96 C686 80 658 72 624 72 C578 72 532 90 492 96 C480 98 472 92 466 86 Z"
            fill="url(#{{id}}-foam)" stroke="#5272A2" stroke-width="1.7"/>

      <!-- Hand-hooked tufted wool wave-flow contour swirls (deep & light pile lines) -->
      <g fill="none" stroke-linecap="round">
        <path d="M38 114 Q110 128 190 112 Q278 136 378 124 Q478 140 586 122 Q656 132 706 112" stroke="#1C3158" stroke-width="2.6" opacity="0.68"/>
        <path d="M62 126 Q150 136 246 124 Q346 144 446 132 Q554 142 668 126" stroke="#7FA4D4" stroke-width="1.8" opacity="0.58"/>
        <path d="M88 102 Q160 118 238 98 Q326 124 424 106 Q526 124 634 106" stroke="#243E6E" stroke-width="2.1" opacity="0.58"/>
        <path d="M70 62 Q116 32 166 30 M272 50 Q336 26 394 36 M530 60 Q608 42 678 66" stroke="#FFFFFF" stroke-width="2.4" opacity="0.74"/>
        <path d="M88 88 Q144 64 196 80 M310 88 Q376 110 446 92 M546 96 Q618 82 686 102" stroke="#D8E8F8" stroke-width="1.7" opacity="0.58"/>
      </g>

      <rect x="10" y="4" width="730" height="148" fill="url(#{{id}}-wool)"/>
      <path d="M16 116 C64 138 164 136 228 134 C286 132 328 146 392 144 C452 142 484 130 534 136 C594 144 676 144 714 120 L724 136 L14 140 Z"
            fill="#192B4C" opacity="0.3"/>
    </g>

    <path d="M16 106 C14 70 72 18 148 8 C202 2 224 38 242 48 C286 18 358 4 416 24 C450 36 468 46 512 34 C572 18 656 26 708 62 C734 80 738 108 714 124 C676 148 594 146 534 138 C484 132 452 146 392 148 C328 150 286 134 228 136 C164 138 18 144 16 106 Z"
          fill="none" stroke="#22365A" stroke-width="2.3"/>
  </g>`,
};

/* ============================================================================
 * 6. SUPPORTING ASSETS (Walls, Floors, Bunting, Side Furniture)
 * ========================================================================== */

function buildCoralWallBody(): string {
  const r = seededRng(6803);
  const mottles: string[] = [];
  for (let i = 0; i < 46; i += 1) {
    const x = round2(r() * 912);
    const y = round2(r() * 540);
    const rx = round2(28 + r() * 54);
    const ry = round2(20 + r() * 44);
    const col = i % 2 === 0 ? '#FFE4CC' : '#BC5D44';
    mottles.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}" opacity="${round2(0.06 + r() * 0.06)}"/>`);
  }

  return `
  <defs>
    ${paperToothPattern('{{id}}-tooth', '#FFF2DC', '#96422C', 6823, 0.22, 0.18)}
    ${linGrad('{{id}}-bg', [[0, '#D9856C'], [0.3, '#EE9F84'], [0.68, '#F6B69C'], [1, '#E08E74']], 0, 0, 1, 0.28)}
    ${radGrad('{{id}}-sun-right', [[0, '#FFF5D4', 0.48], [0.52, '#FFE2B6', 0.18], [1, '#FFE2B6', 0]], 0.86, 0.24, 0.58)}
    ${linGrad('{{id}}-beam', [[0, '#FFFBE4', 0.44], [0.6, '#FFEDC0', 0.15], [1, '#FFEDC0', 0]], 0.86, 0, 0.15, 1)}
    ${linGrad('{{id}}-top-shadow', [[0, '#722C1A', 0.28], [0.22, '#722C1A', 0]], 0, 0, 0, 1)}
    <pattern id="{{id}}-damask" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M32 10 C38 18 38 26 32 32 C26 26 26 18 32 10 Z M16 32 C22 28 28 28 32 32 C28 36 22 36 16 32 Z M48 32 C42 28 36 28 32 32 C36 36 42 36 48 32 Z M32 54 C38 46 38 38 32 32 C26 38 26 46 32 54 Z"
            fill="none" stroke="#B55A44" stroke-width="0.95" opacity="0.16"/>
      <circle cx="32" cy="32" r="2.2" fill="#FCE2D2" opacity="0.2"/>
      <circle cx="0" cy="0" r="2.2" fill="#FCE2D2" opacity="0.18"/>
      <circle cx="64" cy="0" r="2.2" fill="#FCE2D2" opacity="0.18"/>
      <circle cx="0" cy="64" r="2.2" fill="#FCE2D2" opacity="0.18"/>
      <circle cx="64" cy="64" r="2.2" fill="#FCE2D2" opacity="0.18"/>
    </pattern>
  </defs>
  <g id="{{id}}-coral-wall">
    <rect x="0" y="0" width="912" height="560" fill="url(#{{id}}-bg)"/>
    ${mottles.join('\n    ')}
    <rect x="0" y="0" width="912" height="560" fill="url(#{{id}}-damask)"/>
    <rect x="0" y="0" width="912" height="560" fill="url(#{{id}}-tooth)"/>
    <rect x="0" y="0" width="912" height="560" fill="url(#{{id}}-sun-right)"/>
    <polygon points="734,0 854,0 676,196 612,148" fill="url(#{{id}}-beam)"/>
    <polygon points="866,0 912,0 912,88 730,258 682,216" fill="url(#{{id}}-beam)"/>
    <rect x="0" y="0" width="912" height="120" fill="url(#{{id}}-top-shadow)"/>
  </g>`;
}

const dreamWallCoral: SvgAssetDef = {
  id: 'dream-bedroom-wall-coral',
  name: 'Blush apricot plaster wall',
  ariaLabel: 'Warm sunlit blush-coral plaster wallpaper with delicate vintage damask texture and morning sunbeams',
  viewBox: '0 0 912 560',
  group: 'room-support',
  body: buildCoralWallBody(),
};

function buildNauticalWallBody(): string {
  const r = seededRng(6841);
  const plankW = 57;
  const boards: string[] = [];
  const tones = ['#6B7FA6', '#7286AD', '#667AA0', '#768BB2', '#687CA3', '#7084AB'];
  for (let i = 0; i < 16; i += 1) {
    const x = i * plankW;
    const col = tones[(i + Math.floor(r() * 2)) % tones.length]!;
    boards.push(`<rect x="${x}" y="0" width="${plankW + 0.5}" height="560" fill="${col}"/>`);
    boards.push(`<line x1="${x}" y1="0" x2="${x}" y2="560" stroke="#3F5174" stroke-width="1.8" opacity="0.72"/>`);
    boards.push(`<line x1="${x + 2.2}" y1="0" x2="${x + 2.2}" y2="560" stroke="#A6B9DA" stroke-width="1.15" opacity="0.34"/>`);
  }

  return `
  <defs>
    ${woodGrainPatterns('{{id}}', 'pale', 6857)}
    ${paperToothPattern('{{id}}-tooth', '#DCE6F8', '#2C3A58', 6869, 0.2, 0.2)}
    ${linGrad('{{id}}-vignette', [[0, '#364668', 0.34], [0.22, '#364668', 0], [0.78, '#364668', 0], [1, '#364668', 0.28]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-top-ao', [[0, '#2C3A58', 0.32], [0.24, '#2C3A58', 0]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-beam', [[0, '#FFF6DA', 0.34], [0.55, '#F6E4C6', 0.14], [1, '#F6E4C6', 0]], 0.9, 0, 0.15, 1)}
    ${linGrad('{{id}}-beam-soft', [[0, '#FFF8E2', 0.2], [0.6, '#F6E4C6', 0.08], [1, '#F6E4C6', 0]], 0.9, 0, 0.15, 1)}
  </defs>
  <g id="{{id}}-nautical-wall">
    ${boards.join('\n    ')}
    <rect x="0" y="0" width="912" height="560" fill="url(#{{id}}-wg-v)" opacity="0.28"/>
    <rect x="0" y="0" width="912" height="560" fill="url(#{{id}}-tooth)"/>
    <rect x="0" y="0" width="912" height="560" fill="url(#{{id}}-vignette)"/>
    <rect x="0" y="0" width="912" height="140" fill="url(#{{id}}-top-ao)"/>
    <!-- Soft feathered warm morning sunbeams streaming down-left across timber wall -->
    <polygon points="718,0 838,0 618,266 544,206" fill="url(#{{id}}-beam-soft)"/>
    <polygon points="738,0 818,0 608,248 564,212" fill="url(#{{id}}-beam)"/>
    <polygon points="834,0 912,0 912,110 684,344 620,280" fill="url(#{{id}}-beam-soft)"/>
    <polygon points="852,0 912,0 912,88 678,322 638,284" fill="url(#{{id}}-beam)"/>
  </g>`;
}

const dreamWallNautical: SvgAssetDef = {
  id: 'dream-bedroom-wall-nautical',
  name: 'Nautical panelled wall',
  ariaLabel: 'Painted slate-blue vertical cottage timber wall panelling with warm diagonal sunbeams',
  viewBox: '0 0 912 560',
  group: 'room-support',
  body: buildNauticalWallBody(),
};

const dreamFloorOak: SvgAssetDef = {
  id: 'dream-bedroom-floor-oak',
  name: 'Honey oak loft floorboards',
  ariaLabel: 'Warm amber honey-oak bedroom floorboards with moulded skirting',
  viewBox: '0 0 912 184',
  group: 'room-support',
  body: buildDreamFloorBody('{{id}}', 'oak'),
};

const dreamFloorPale: SvgAssetDef = {
  id: 'dream-bedroom-floor-pale',
  name: 'Driftwood pine floorboards',
  ariaLabel: 'Sunlit warm honey-pine wooden floorboards with moulded skirting',
  viewBox: '0 0 912 184',
  group: 'room-support',
  body: buildDreamFloorBody('{{id}}', 'pale'),
};

const dreamBuntingPennants: SvgAssetDef = {
  id: 'dream-bedroom-bunting-pennants',
  name: 'Treehouse fabric pennants',
  ariaLabel: 'Cheerful sunflower-yellow, coral, dusty-blue, and scarlet triangle fabric bunting draped across the upper right wall',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${paperToothPattern('{{id}}-tooth', '#FFF6DA', '#6A2E1E', 6907, 0.2, 0.16)}
    ${linGrad('{{id}}-yel', [[0, '#FCE07C'], [0.65, '#F2BE46'], [1, '#D69A28']], 0, 0, 0.4, 1)}
    ${linGrad('{{id}}-cor', [[0, '#F07864'], [0.65, '#DC5244'], [1, '#AE342B']], 0, 0, 0.4, 1)}
    ${linGrad('{{id}}-blu', [[0, '#88AEC8'], [0.65, '#648CAD'], [1, '#446888']], 0, 0, 0.4, 1)}
    ${linGrad('{{id}}-red', [[0, '#E86254'], [0.65, '#CE433A'], [1, '#9E2A24']], 0, 0, 0.4, 1)}
  </defs>
  <g id="{{id}}-pennants" stroke-linecap="round" stroke-linejoin="round">
    <g transform="translate(3 6)" opacity="0.22" fill="#5A2216">
      <path d="M674 134 Q796 178 926 136" fill="none" stroke="#5A2216" stroke-width="3"/>
      <path d="M722 152 L772 162 L734 214 Z"/>
      <path d="M774 162 L826 164 L796 226 Z"/>
      <path d="M828 164 L878 156 L860 218 Z"/>
      <path d="M880 155 L922 140 L916 198 Z"/>
    </g>

    <path d="M674 134 Q796 178 926 136" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.6"/>

    <path d="M722 152 Q746 159 772 162 Q754 190 734 214 Q728 184 722 152 Z"
          fill="url(#{{id}}-yel)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    <path d="M729 159 L764 166" fill="none" stroke="#FFF4BE" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.72"/>

    <path d="M774 162 Q800 166 826 164 Q812 196 796 226 Q784 196 774 162 Z"
          fill="url(#{{id}}-cor)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    <path d="M782 168 L818 169" fill="none" stroke="#FFD6CC" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.62"/>

    <path d="M828 164 Q854 162 878 156 Q870 188 860 218 Q842 192 828 164 Z"
          fill="url(#{{id}}-blu)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    <path d="M835 168 L871 161" fill="none" stroke="#DCECF8" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.64"/>

    <path d="M880 155 Q902 149 922 140 Q920 170 916 198 Q896 178 880 155 Z"
          fill="url(#{{id}}-red)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    <path d="M886 158 L915 147" fill="none" stroke="#FFD2CA" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.6"/>
  </g>`,
};

const dreamBuntingSignal: SvgAssetDef = {
  id: 'dream-bedroom-bunting-signal',
  name: 'Signal flag bunting',
  ariaLabel: 'Nautical maritime signal flag bunting strung from a carved wooden peg to the sailboat masthead',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-navy', [[0, '#446298'], [0.65, '#334C7C'], [1, '#24375C']], 0, 0, 0.3, 1)}
    ${linGrad('{{id}}-cream', [[0, '#FFFDF2'], [0.65, '#F4E6C8'], [1, '#DECAA6']], 0, 0, 0.3, 1)}
    ${linGrad('{{id}}-red', [[0, '#E05246'], [0.65, '#C43B32'], [1, '#982620']], 0, 0, 0.3, 1)}
    ${linGrad('{{id}}-gold', [[0, '#F8D45C'], [0.65, '#E8B638'], [1, '#C49022']], 0, 0, 0.3, 1)}
  </defs>
  <g id="{{id}}-signal-flags" stroke-linecap="round" stroke-linejoin="round">
    <g transform="translate(4 6)" opacity="0.24">
      <path d="M242 114 Q388 212 574 68" fill="none" stroke="#22304C" stroke-width="3.6"/>
      <rect x="290" y="148" width="48" height="48" rx="2" transform="rotate(18 290 148)" fill="#22304C"/>
      <rect x="342" y="162" width="48" height="48" rx="2" transform="rotate(5 342 162)" fill="#22304C"/>
      <rect x="402" y="160" width="50" height="48" rx="2" transform="rotate(-10 402 160)" fill="#22304C"/>
      <rect x="462" y="142" width="48" height="48" rx="2" transform="rotate(-22 462 142)" fill="#22304C"/>
      <rect x="514" y="114" width="46" height="46" rx="2" transform="rotate(-32 514 114)" fill="#22304C"/>
    </g>

    <circle cx="242" cy="114" r="6" fill="#C98A3E" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
    <path d="M242 114 Q388 212 574 68" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="4.8"/>
    <path d="M242 114 Q388 212 574 68" fill="none" stroke="#E5BE7C" stroke-width="2.4"/>

    <g transform="translate(292 148) rotate(18)">
      <path d="M0 0 Q24 2 48 0 Q46 24 47 48 Q24 46 1 48 Q2 24 0 0 Z" fill="url(#{{id}}-navy)" stroke="#243454" stroke-width="2"/>
      <line x1="3" y1="3" x2="44" y2="45" stroke="#FCF4E2" stroke-width="8.5"/>
      <line x1="44" y1="3" x2="3" y2="45" stroke="#FCF4E2" stroke-width="8.5"/>
      <path d="M0 0 Q24 2 48 0 Q46 24 47 48 Q24 46 1 48 Q2 24 0 0 Z" fill="none" stroke="#243454" stroke-width="2"/>
    </g>

    <g transform="translate(344 162) rotate(5)">
      <path d="M0 0 Q24 2 48 0 Q47 24 48 48 Q24 46 0 48 Q1 24 0 0 Z" fill="url(#{{id}}-cream)" stroke="#4A3626" stroke-width="2"/>
      <rect x="13" y="13" width="22" height="22" rx="1" fill="url(#{{id}}-red)" stroke="#75201A" stroke-width="1.4"/>
    </g>

    <g transform="translate(402 162) rotate(-10)">
      <path d="M0 0 Q25 2 50 0 Q49 24 50 48 Q25 46 0 48 Q1 24 0 0 Z" fill="url(#{{id}}-navy)" stroke="#243454" stroke-width="2"/>
      <rect x="1.5" y="10" width="47" height="11" fill="url(#{{id}}-gold)"/>
      <rect x="1.5" y="34" width="47" height="12.5" fill="url(#{{id}}-gold)"/>
      <path d="M0 0 Q25 2 50 0 Q49 24 50 48 Q25 46 0 48 Q1 24 0 0 Z" fill="none" stroke="#243454" stroke-width="2"/>
    </g>

    <g transform="translate(462 144) rotate(-22)">
      <path d="M0 0 Q24 2 48 0 Q47 24 48 48 Q24 46 0 48 Q1 24 0 0 Z" fill="url(#{{id}}-cream)" stroke="#4A3626" stroke-width="2"/>
      <polygon points="1,1 47,1 47,20 26,20 26,47 1,47" fill="url(#{{id}}-red)"/>
      <path d="M0 0 Q24 2 48 0 Q47 24 48 48 Q24 46 0 48 Q1 24 0 0 Z" fill="none" stroke="#4A3626" stroke-width="2"/>
    </g>

    <g transform="translate(514 114) rotate(-32)">
      <path d="M0 0 Q23 2 46 0 Q45 23 46 46 Q23 44 0 46 Q1 23 0 0 Z" fill="url(#{{id}}-navy)" stroke="#243454" stroke-width="2"/>
      <circle cx="23" cy="23" r="8.2" fill="#FCF4E2" stroke="#243454" stroke-width="1"/>
    </g>
  </g>`,
};

function buildSideTreehouseBody(): string {
  // Right oak cabinet (x=844..942, y=436..594 -> clears wide Treehouse slide completely!)
  // Lush bouquet of 14 sunlit white daisies in Delft ceramic pitcher (centered x=888, y=246..424)
  // Chunky cable-knit sage pouf centered at (576, 594)
  const daisyCoords: ReadonlyArray<readonly [number, number, number]> = [
    [846, 304, 0.9], [866, 282, 0.96], [890, 272, 1.02], [914, 286, 0.94],
    [930, 308, 0.88], [856, 326, 0.92], [878, 304, 0.96], [902, 308, 0.94],
    [920, 328, 0.88], [840, 326, 0.82], [870, 336, 0.88], [894, 334, 0.9],
    [912, 344, 0.82], [884, 320, 0.94],
  ];

  const daisies = daisyCoords
    .map(([dx, dy, sc]) => {
      const petals: string[] = [];
      for (let i = 0; i < 8; i += 1) {
        const a = (i * 45 * Math.PI) / 180;
        const px = round2(Math.cos(a) * 8.4);
        const py = round2(Math.sin(a) * 8.4);
        petals.push(
          `<ellipse cx="${px}" cy="${py}" rx="5.4" ry="3.2" transform="rotate(${i * 45} ${px} ${py})" fill="#FFFDF6" stroke="#8C7456" stroke-width="0.85"/>`,
        );
      }
      return `<g transform="translate(${dx} ${dy}) scale(${sc})">
        ${petals.join('')}
        <circle cx="0" cy="0" r="4.5" fill="#F2BE3C" stroke="#9A6616" stroke-width="1"/>
        <circle cx="-1" cy="-1" r="1.4" fill="#FFF8CC"/>
      </g>`;
    })
    .join('\n      ');

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 6947)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C8', '#6B3412', 6959, 0.16, 0.14)}
    ${paperToothPattern('{{id}}-wool-tooth', '#E8F4EE', '#2F4640', 6971, 0.26, 0.22)}
    ${radGrad('{{id}}-pouf-grad', [[0, '#C6DAD0'], [0.42, '#8CA99D'], [0.8, '#628076'], [1, '#445E57']], 0.48, 0.28, 0.68)}
    ${linGrad('{{id}}-pitcher', [[0, '#DECBB2'], [0.34, '#FFFDF8'], [0.72, '#F5EBDC'], [1, '#C8B498']], 0, 0, 1, 0)}
    <clipPath id="{{id}}-pouf-clip">
      <path d="M466 596 C465 554 508 536 576 536 C644 536 687 554 686 596 C685 634 646 652 576 652 C506 652 467 634 466 596 Z"/>
    </clipPath>
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Right honey-oak side cabinet & lush Delft daisy pitcher -->
    <g id="{{id}}-right-cabinet">
      ${contactShadowEllipse(893, 595, 55, 9, 0.32)}
      <rect x="844" y="436" width="98" height="158" rx="3" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="844" y="436" width="98" height="158" rx="3" fill="url(#{{id}}-wg-v)" opacity="0.56"/>
      <rect x="855" y="450" width="76" height="128" rx="2.5" fill="#B57232" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <g stroke="${STORYBOOK_INK.wood}" stroke-width="1.2" opacity="0.58">
        <line x1="880" y1="450" x2="880" y2="578"/>
        <line x1="906" y1="450" x2="906" y2="578"/>
      </g>
      <rect x="844" y="436" width="98" height="11" fill="#462008" opacity="0.3"/>
      <!-- Overhanging tabletop aligned at y=424 (matches Look B nightstand!) -->
      <rect x="832" y="422" width="116" height="15" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="832" y="422" width="116" height="15" rx="4" fill="url(#{{id}}-wg-h)" opacity="0.54"/>
      <line x1="838" y1="426.5" x2="942" y2="426.5" stroke="#FFF2C4" stroke-width="1.5" opacity="0.8"/>

      <g id="{{id}}-daisy-pitcher">
        <!-- Lush olive & sage bouquet foliage behind daisies -->
        <g transform="translate(844 342) rotate(-145) scale(1.32)">${pointedLeafMarkup(28, 12.5, '#7A9A42', '#445920')}</g>
        <g transform="translate(862 332) rotate(-118) scale(1.36)">${pointedLeafMarkup(30, 12.5, '#90AE4E', '#445920')}</g>
        <g transform="translate(888 326) rotate(-90) scale(1.34)">${pointedLeafMarkup(30, 12.5, '#7D9D44', '#445920')}</g>
        <g transform="translate(910 334) rotate(-60) scale(1.34)">${pointedLeafMarkup(28, 12.5, '#95B456', '#445920')}</g>
        <g transform="translate(926 344) rotate(-28) scale(1.26)">${pointedLeafMarkup(26, 12, '#76963E', '#445920')}</g>
        <g transform="translate(852 350) rotate(-168) scale(1.18)">${pointedLeafMarkup(26, 11.5, '#688636', '#445920')}</g>
        <g transform="translate(920 352) rotate(-10) scale(1.18)">${pointedLeafMarkup(26, 11.5, '#6E8E3A', '#445920')}</g>
        ${daisies}
        <ellipse cx="888" cy="422" rx="30" ry="5" fill="#46200A" opacity="0.3"/>
        <path d="M908 364 C934 362 936 398 912 405" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="7.8"/>
        <path d="M908 364 C934 362 936 398 912 405" fill="none" stroke="#F8F0E2" stroke-width="4.4"/>
        <path d="M866 354 L910 354 C910 364 922 378 920 396 C918 412 908 421 898 422 L878 422 C868 421 858 412 856 396 C854 378 866 364 866 354 Z"
              fill="url(#{{id}}-pitcher)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <ellipse cx="888" cy="354" rx="22" ry="4.5" fill="#E8DCC6" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
        <g fill="#566FA6" stroke="#3F5688" stroke-width="0.7" opacity="0.9">
          <path d="M888 414 Q888 394 888 376" fill="none" stroke="#4A649A" stroke-width="1.6"/>
          <ellipse cx="879" cy="398" rx="6.5" ry="3.2" transform="rotate(-34 879 398)"/>
          <ellipse cx="897" cy="398" rx="6.5" ry="3.2" transform="rotate(34 897 398)"/>
          <ellipse cx="880" cy="385" rx="5.4" ry="2.8" transform="rotate(-28 880 385)"/>
          <ellipse cx="896" cy="385" rx="5.4" ry="2.8" transform="rotate(28 896 385)"/>
          <circle cx="888" cy="374" r="3.6"/>
        </g>
        <path d="M868 372 C863 385 864 400 871 410" fill="none" stroke="#FFFFFF" stroke-width="2.8" opacity="0.68"/>
      </g>
    </g>

    <!-- Bold chunky cable-knit sage ottoman pouf -->
    ${buildKnitPoufMarkup('{{id}}', 576, 594)}
  </g>`;
}

const dreamSideTreehouse: SvgAssetDef = {
  id: 'dream-bedroom-side-treehouse',
  name: 'Treehouse side cabinet & knit pouf',
  ariaLabel: 'Honey-oak bedside cabinet with a Delft pitcher of white daisies and a chunky sage cable-knit floor pouf',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: buildSideTreehouseBody(),
};

const dreamSideSail: SvgAssetDef = {
  id: 'dream-bedroom-side-sail',
  name: 'Sailor nightstand & treasure chest',
  ariaLabel: 'Two-drawer honey-oak bedside nightstand on the right and a perspective wooden treasure chest with stacked adventure books under the window',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 6983)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C8', '#5A2A10', 6997, 0.16, 0.15)}
    ${linGrad('{{id}}-chest-front', [[0, '#C47C42'], [0.45, '#A66230'], [1, '#78401B']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-chest-side', [[0, '#965628'], [0.55, '#78411C'], [1, '#582C11']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-chest-lid', [[0, '#DCA062'], [0.5, '#BA763C'], [1, '#8E5024']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-brass', [[0, '#FFF5BC'], [0.48, '#EDBC52'], [0.88, '#B2761C'], [1, '#72460F']], 0.35, 0.32, 0.65)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Right two-drawer honey-oak nightstand (top y=424, x=822..946, legs down to y=598) -->
    <g id="{{id}}-right-nightstand">
      ${contactShadowEllipse(884, 598, 64, 9, 0.36)}
      <rect x="846" y="564" width="10" height="28" rx="2" fill="#723E18" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
      <rect x="910" y="564" width="10" height="28" rx="2" fill="#683714" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
      <polygon points="838,562 850,562 848,598 840,598" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <polygon points="918,562 930,562 928,598 920,598" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <rect x="832" y="436" width="104" height="132" rx="3.5" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="832" y="436" width="104" height="132" rx="3.5" fill="url(#{{id}}-wg-v)" opacity="0.54"/>
      <rect x="832" y="436" width="104" height="9" fill="#462008" opacity="0.3"/>
      <rect x="822" y="422" width="124" height="15" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <rect x="822" y="422" width="124" height="15" rx="4" fill="url(#{{id}}-wg-h)" opacity="0.54"/>
      <line x1="828" y1="426.5" x2="940" y2="426.5" stroke="#FFF2C4" stroke-width="1.5" opacity="0.8"/>

      <rect x="842" y="447" width="84" height="50" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <rect x="847" y="452" width="74" height="40" rx="2" fill="none" stroke="#8C4E1B" stroke-width="1.15" opacity="0.68"/>
      <circle cx="884" cy="472" r="7.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <circle cx="882" cy="470" r="2.2" fill="#FFFBE0" opacity="0.82"/>

      <rect x="842" y="507" width="84" height="50" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <rect x="847" y="512" width="74" height="40" rx="2" fill="none" stroke="#8C4E1B" stroke-width="1.15" opacity="0.68"/>
      <circle cx="884" cy="532" r="7.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <circle cx="882" cy="530" r="2.2" fill="#FFFBE0" opacity="0.82"/>
    </g>

    <!-- 3/4 Perspective Wooden Treasure Chest & Adventure Books -->
    <g id="{{id}}-treasure-chest">
      <polygon points="64,616 106,638 248,628 240,606 96,600" fill="#321506" opacity="0.36"/>
      <polygon points="72,532 106,546 106,630 72,612" fill="url(#{{id}}-chest-side)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <line x1="72" y1="564" x2="106" y2="578" stroke="#4A220B" stroke-width="1.3" opacity="0.6"/>
      <line x1="72" y1="590" x2="106" y2="604" stroke="#4A220B" stroke-width="1.3" opacity="0.6"/>

      <polygon points="106,546 238,540 238,622 106,630" fill="url(#{{id}}-chest-front)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <polygon points="106,546 238,540 238,622 106,630" fill="url(#{{id}}-wg-h)" opacity="0.54"/>
      <line x1="106" y1="576" x2="238" y2="570" stroke="#5A2B0E" stroke-width="1.35" opacity="0.65"/>
      <line x1="106" y1="602" x2="238" y2="596" stroke="#5A2B0E" stroke-width="1.35" opacity="0.65"/>

      <polygon points="68,524 198,518 240,532 106,538" fill="url(#{{id}}-chest-lid)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
      <polygon points="68,524 106,538 106,552 68,538" fill="#8C5024" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <polygon points="106,538 240,532 240,546 106,552" fill="#B57038" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>

      <g fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6">
        <polygon points="104,538 128,537 128,558 104,559"/>
        <polygon points="216,533 240,532 240,552 216,553"/>
        <polygon points="104,610 128,609 128,630 104,631"/>
        <polygon points="216,603 240,602 240,622 216,623"/>
        <polygon points="68,524 84,530 84,544 68,538"/>
        <polygon points="68,596 84,602 84,618 68,612"/>
        <polygon points="164,520 182,519 184,562 166,563"/>
        <rect x="163" y="548" width="22" height="22" rx="3.5"/>
      </g>
      <circle cx="174" cy="557" r="3" fill="${STORYBOOK_INK.woodDeep}"/>
      <polygon points="172.5,558 175.5,558 176.5,565 171.5,565" fill="${STORYBOOK_INK.woodDeep}"/>
      <g fill="#6E4114">
        <circle cx="116" cy="548" r="1.8"/><circle cx="228" cy="542" r="1.8"/>
        <circle cx="116" cy="620" r="1.8"/><circle cx="228" cy="613" r="1.8"/>
      </g>

      <g id="{{id}}-chest-books">
        <polygon points="96,512 194,507 199,522 101,528" fill="#B57B4C" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
        <polygon points="96,512 104,504 198,500 194,507" fill="#D49E6E" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
        <polygon points="104,515 191,511 193,519 106,523" fill="#F8EBD0"/>
        <polygon points="106,494 192,491 196,506 110,509" fill="#C94B3E" stroke="#6B1E18" stroke-width="1.8"/>
        <polygon points="106,494 116,486 198,484 192,491" fill="#E36E5E" stroke="#6B1E18" stroke-width="1.6"/>
        <line x1="114" y1="501" x2="188" y2="498" stroke="#FCE08A" stroke-width="1.6"/>
      </g>
    </g>
  </g>`,
};

/* ============================================================================
 * 7. ROOM DEFINITION, CALIBRATED SLOTS & CATALOGUE METADATA
 * ========================================================================== */

export const dreamBedroomArt: RoomArtDefinition = {
  roomId: 'dream-bedroom',
  name: 'Dream Bedroom',
  storey: 2,
  column: 'Right',
  family: 'Creative',
  lookNames: ['Treehouse Hideaway', 'The Sail Loft'],
  shell: dreamBedroomShell,
  shellOverlay: dreamBedroomOverlay,
  supportingAssets: [
    dreamBedroomOverlay,
    dreamWallCoral,
    dreamWallNautical,
    dreamFloorOak,
    dreamFloorPale,
    dreamBuntingPennants,
    dreamBuntingSignal,
    dreamSideTreehouse,
    dreamSideSail,
  ],
  pairAssets: [
    dreamBedroomLoftA,
    dreamBedroomLoftB,
    dreamBedroomLampA,
    dreamBedroomLampB,
    dreamBedroomRugA,
    dreamBedroomRugB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wallpaper',
      slotType: 'wallpaper',
      x: 44,
      y: 48,
      width: 912,
      height: 552,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 820, y: 154 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 44,
      y: 576,
      width: 912,
      height: 184,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 876, y: 702 },
    },
    {
      slotId: 'bunting',
      label: 'Wall bunting',
      slotType: 'wall-art',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 790, y: 188 },
    },
    {
      slotId: 'rug',
      label: 'Floor mat',
      slotType: 'rug',
      x: 126,
      y: 610,
      width: 754,
      height: 134,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 356, y: 692 },
    },
    {
      slotId: 'loft',
      label: 'Loft bed',
      slotType: 'bed',
      x: 68,
      y: 62,
      width: 884,
      height: 616,
      zIndex: 50,
      editable: true,
      hotspot: { x: 468, y: 312 },
    },
    {
      slotId: 'side-accent',
      label: 'Side furniture',
      slotType: 'furniture',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 56,
      editable: true,
      hotspot: { x: 884, y: 520 },
    },
    {
      slotId: 'lamp',
      label: 'Nightlight',
      slotType: 'lamp',
      x: 538,
      y: 440,
      width: 96,
      height: 86,
      zIndex: 70,
      subAnchors: {
        cubby: { x: 538, y: 440, width: 96, height: 86, zIndex: 70 },
        stand: { x: 814, y: 228, width: 140, height: 202, zIndex: 70 },
      },
      editable: true,
      acceptsSharedTypes: ['lamp', 'side-light'],
      hotspot: { x: 586, y: 484 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'dream-bedroom-loft-a',
      slotId: 'loft',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Special',
      starter: true,
      collections: ['Woodland Friends', 'Fairy Garden'],
      stripOrder: 1,
    },
    {
      assetId: 'dream-bedroom-loft-b',
      slotId: 'loft',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Luxury',
      starter: false,
      collections: ['Under the Sea', 'Dinosaur Adventure'],
      stripOrder: 2,
    },
    {
      assetId: 'dream-bedroom-lamp-a',
      slotId: 'lamp',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      stripOrder: 3,
    },
    {
      assetId: 'dream-bedroom-lamp-b',
      slotId: 'lamp',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
      stripOrder: 4,
    },
    {
      assetId: 'dream-bedroom-rug-a',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
      stripOrder: 5,
    },
    {
      assetId: 'dream-bedroom-rug-b',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
      stripOrder: 6,
    },
    // Supporting finishes & props
    {
      assetId: 'dream-bedroom-wall-coral',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
    },
    {
      assetId: 'dream-bedroom-wall-nautical',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
    },
    {
      assetId: 'dream-bedroom-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Woodland Friends'],
    },
    {
      assetId: 'dream-bedroom-floor-pale',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Under the Sea'],
    },
    {
      assetId: 'dream-bedroom-bunting-pennants',
      slotId: 'bunting',
      slotType: 'wall-art',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Rainbow Dreams', 'Woodland Friends'],
    },
    {
      assetId: 'dream-bedroom-bunting-signal',
      slotId: 'bunting',
      slotType: 'wall-art',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      collections: ['Under the Sea'],
    },
    {
      assetId: 'dream-bedroom-side-treehouse',
      slotId: 'side-accent',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['Woodland Friends', 'English Country Cottage'],
    },
    {
      assetId: 'dream-bedroom-side-sail',
      slotId: 'side-accent',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Under the Sea'],
    },
  ],
  lookA: {
    wallpaper: 'dream-bedroom-wall-coral',
    floor: 'dream-bedroom-floor-oak',
    bunting: 'dream-bedroom-bunting-pennants',
    rug: 'dream-bedroom-rug-a',
    'side-accent': 'dream-bedroom-side-treehouse',
    loft: 'dream-bedroom-loft-a',
    lamp: 'dream-bedroom-lamp-a',
  },
  lookB: {
    wallpaper: 'dream-bedroom-wall-nautical',
    floor: 'dream-bedroom-floor-pale',
    bunting: 'dream-bedroom-bunting-signal',
    rug: 'dream-bedroom-rug-b',
    'side-accent': 'dream-bedroom-side-sail',
    loft: 'dream-bedroom-loft-b',
    lamp: 'dream-bedroom-lamp-b',
  },
  starterLayout: {
    wallpaper: 'dream-bedroom-wall-coral',
    floor: 'dream-bedroom-floor-oak',
    bunting: 'dream-bedroom-bunting-pennants',
    rug: 'dream-bedroom-rug-a',
    'side-accent': 'dream-bedroom-side-treehouse',
    loft: 'dream-bedroom-loft-a',
    lamp: 'dream-bedroom-lamp-a',
  },
};
