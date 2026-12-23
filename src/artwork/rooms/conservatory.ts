import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
import {
  STORYBOOK_INK,
  linGrad,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  seededRng,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

/**
 * Hand-drawn 5-petal white citrus / cottage blossom with golden stamen center.
 */
function citrusBlossomMarkup(cx: number, cy: number, scale = 1, rot = 0): string {
  const petals: string[] = [];
  for (let i = 0; i < 5; i += 1) {
    const ang = i * 72;
    petals.push(
      `<ellipse cx="0" cy="-7.6" rx="4.2" ry="6.2" transform="rotate(${ang})" fill="${i % 2 === 0 ? '#FFFDF6' : '#F6EEDD'}" stroke="#8A7656" stroke-width="0.9"/>`,
    );
  }
  return `
    <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})">
      ${petals.join('')}
      <circle cx="0" cy="0" r="3.8" fill="#F5C032" stroke="#9C6812" stroke-width="0.9"/>
      <circle cx="-1" cy="-1" r="1.2" fill="#FFF7C8" opacity="0.88"/>
    </g>`;
}

/**
 * Connected cluster of 5-7 painted leaves on a delicate twig for exterior garden foliage.
 */
function gardenLeafCluster(
  cx: number,
  cy: number,
  scale: number,
  rot: number,
  cols: readonly string[],
  strokeCol: string,
  op = 0.72,
): string {
  const offsets: ReadonlyArray<readonly [number, number, number, number]> = [
    [-16, -6, -42, 0.92],
    [0, -14, -8, 1.0],
    [16, -5, 36, 0.92],
    [-12, 10, -76, 0.84],
    [12, 10, 68, 0.84],
    [0, 2, 12, 0.9],
  ];
  return `
    <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})" opacity="${round2(op)}">
      <path d="M-20 4 Q0 -4 20 4 M0 -16 L0 12" fill="none" stroke="${strokeCol}" stroke-width="1.6" opacity="0.55" stroke-linecap="round"/>
      ${offsets
        .map(
          ([ox, oy, lr, sc], idx) =>
            `<g transform="translate(${ox} ${oy}) rotate(${lr}) scale(${sc})">${pointedLeafMarkup(24, 12.5, cols[idx % cols.length]!, strokeCol)}</g>`,
        )
        .join('')}
    </g>`;
}

/**
 * Interlocking woven wicker pattern — staggered horizontal reed courses with individual
 * over-under shadow & sunlit ridge shading.
 */
function wovenWickerPattern(id: string, scale = 1): string {
  const w = round2(18 * scale);
  const h = round2(12 * scale);
  const hw = round2(w / 2);
  const hh = round2(h / 2);
  return `
    <pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
      <rect width="${w}" height="${h}" fill="#C78C40"/>
      <rect x="0.6" y="0.6" width="${round2(hw - 1.2)}" height="${round2(hh - 1.2)}" rx="${round2(1.4 * scale)}" fill="#ECC174" stroke="#7A491A" stroke-width="${round2(0.85 * scale)}"/>
      <line x1="${round2(1.6 * scale)}" y1="${round2(1.9 * scale)}" x2="${round2(hw - 1.6 * scale)}" y2="${round2(1.9 * scale)}" stroke="#FFF0C4" stroke-width="${round2(0.8 * scale)}" opacity="0.72"/>
      <rect x="${round2(hw + 0.6)}" y="0.6" width="${round2(hw - 1.2)}" height="${round2(hh - 1.2)}" rx="${round2(1.4 * scale)}" fill="#D79E4E" stroke="#7A491A" stroke-width="${round2(0.85 * scale)}"/>
      <rect x="${round2(-hw / 2 + 0.6)}" y="${round2(hh + 0.6)}" width="${round2(hw - 1.2)}" height="${round2(hh - 1.2)}" rx="${round2(1.4 * scale)}" fill="#D79E4E" stroke="#7A491A" stroke-width="${round2(0.85 * scale)}"/>
      <rect x="${round2(hw / 2 + 0.6)}" y="${round2(hh + 0.6)}" width="${round2(hw - 1.2)}" height="${round2(hh - 1.2)}" rx="${round2(1.4 * scale)}" fill="#F0C77B" stroke="#7A491A" stroke-width="${round2(0.85 * scale)}"/>
      <line x1="${round2(hw / 2 + 1.6 * scale)}" y1="${round2(hh + 1.9 * scale)}" x2="${round2(hw * 1.5 - 1.6 * scale)}" y2="${round2(hh + 1.9 * scale)}" stroke="#FFF2C8" stroke-width="${round2(0.8 * scale)}" opacity="0.72"/>
      <rect x="${round2(hw * 1.5 + 0.6)}" y="${round2(hh + 0.6)}" width="${round2(hw - 1.2)}" height="${round2(hh - 1.2)}" rx="${round2(1.4 * scale)}" fill="#D79E4E" stroke="#7A491A" stroke-width="${round2(0.85 * scale)}"/>
      <line x1="${hw}" y1="0" x2="${hw}" y2="${h}" stroke="#5F3512" stroke-width="${round2(0.75 * scale)}" opacity="0.45"/>
      <line x1="0" y1="0" x2="0" y2="${h}" stroke="#5F3512" stroke-width="${round2(0.75 * scale)}" opacity="0.45"/>
    </pattern>`;
}

/**
 * Interlocking open Victorian cane webbing pattern (over-under crossed golden rattan strands).
 */
function openCaneWeavePattern(id: string): string {
  return `
    <pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="#9E6C2E" opacity="0.58"/>
      <path d="M-2 14 L14 -2 M2 18 L18 2" stroke="#6B3E16" stroke-width="3.2"/>
      <path d="M-2 14 L14 -2 M2 18 L18 2" stroke="#E8BA6B" stroke-width="2"/>
      <path d="M-2 13.4 L14 -2.6 M2 17.4 L18 1.4" stroke="#FFF1C2" stroke-width="0.65" opacity="0.7"/>
      <path d="M-2 2 L14 18 M2 -2 L18 14" stroke="#6B3E16" stroke-width="3.2"/>
      <path d="M-2 2 L14 18 M2 -2 L18 14" stroke="#DFAC5B" stroke-width="2"/>
      <line x1="0" y1="8" x2="16" y2="8" stroke="#6B3E16" stroke-width="2.4"/>
      <line x1="0" y1="8" x2="16" y2="8" stroke="#F0C77B" stroke-width="1.35"/>
      <line x1="8" y1="0" x2="8" y2="16" stroke="#6B3E16" stroke-width="2.4"/>
      <line x1="8" y1="0" x2="8" y2="16" stroke="#E5B668" stroke-width="1.35"/>
      <circle cx="8" cy="8" r="1.4" fill="#FFF0BE" opacity="0.75"/>
    </pattern>`;
}

/**
 * Interlocking forged brass suspension chain along a straight segment.
 */
function brassChainMarkup(x1: number, y1: number, x2: number, y2: number, links = 11): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const ang = round2((Math.atan2(dy, dx) * 180) / Math.PI);
  const parts: string[] = [];
  for (let i = 0; i < links; i += 1) {
    const t = (i + 0.5) / links;
    const cx = round2(x1 + dx * t);
    const cy = round2(y1 + dy * t);
    const rx = i % 2 === 0 ? 5.6 : 4.2;
    const ry = i % 2 === 0 ? 3.2 : 1.9;
    parts.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${ang} ${cx} ${cy})" fill="none" stroke="#5A3410" stroke-width="3.6"/>
       <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${ang} ${cx} ${cy})" fill="none" stroke="${i % 2 === 0 ? '#F3CE72' : '#CFA03D'}" stroke-width="1.9"/>`,
    );
  }
  return parts.join('');
}

/**
 * Broad, lush, overlapping feathery Boston fern plume (16-20 tightly packed opposing pinnae pairs
 * along a gracefully arching rachis so fronds read as full painterly plumes, never spindly twigs!).
 */
function featheryFernFrond(
  sx: number,
  sy: number,
  cx: number,
  cy: number,
  ex: number,
  ey: number,
  fillA: string,
  fillB: string,
  strokeCol: string,
  maxPinna = 26,
  pairs = 17,
): string {
  const leaflets: string[] = [];
  for (let i = 1; i <= pairs; i += 1) {
    const t = i / (pairs + 0.7);
    const inv = 1 - t;
    const x = inv * inv * sx + 2 * inv * t * cx + t * t * ex;
    const y = inv * inv * sy + 2 * inv * t * cy + t * t * ey;
    const dx = 2 * inv * (cx - sx) + 2 * t * (ex - cx);
    const dy = 2 * inv * (cy - sy) + 2 * t * (ey - cy);
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len;
    const ty = dy / len;
    const nx = -ty;
    const ny = tx;
    // Full lush plume envelope: broad through lower-middle 60%, tapering smoothly to delicate tip
    const envelope = Math.sin(Math.pow(t, 0.68) * Math.PI * 0.96);
    const pLen = Math.max(5.5, maxPinna * (0.42 + 0.78 * envelope) * (1 - t * 0.34));
    const pWid = Math.max(2.6, pLen * 0.34);

    for (const side of [-1, 1] as const) {
      const px = nx * side * 0.88 + tx * 0.44;
      const py = ny * side * 0.88 + ty * 0.44;
      const tipX = round2(x + px * pLen);
      const tipY = round2(y + py * pLen);
      const c1x = round2(x + px * pLen * 0.46 - py * pWid * side);
      const c1y = round2(y + py * pLen * 0.46 + px * pWid * side);
      const c2x = round2(x + px * pLen * 0.56 + py * pWid * side);
      const c2y = round2(y + py * pLen * 0.56 - px * pWid * side);
      const col = (i + (side > 0 ? 1 : 0)) % 2 === 0 ? fillA : fillB;
      leaflets.push(
        `<path d="M${round2(x)} ${round2(y)} Q${c1x} ${c1y} ${tipX} ${tipY} Q${c2x} ${c2y} ${round2(x)} ${round2(y)} Z" fill="${col}" stroke="${strokeCol}" stroke-width="0.9" stroke-linejoin="round"/>`,
      );
    }
  }
  return `
    <g>
      ${leaflets.join('')}
      <path d="M${round2(sx)} ${round2(sy)} Q${round2(cx)} ${round2(cy)} ${round2(ex)} ${round2(ey)}" fill="none" stroke="${strokeCol}" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M${round2(sx)} ${round2(sy)} Q${round2(cx)} ${round2(cy)} ${round2(ex)} ${round2(ey)}" fill="none" stroke="#E0F088" stroke-width="0.85" stroke-linecap="round" opacity="0.62"/>
    </g>`;
}

/**
 * Builds the Victorian glasshouse glazing wall (912x608, mapped to room x=44..956, y=32..640)
 * with lush painted botanical foliage BEYOND the glass, crisp Victorian Gothic lancet arches,
 * sunburst radial gable fanlight (fixed-feature locked to room [54, 54, 944, 254]),
 * and panelled dado wainscoting.
 */
function buildGlasshouseWallBody(tone: 'jade' | 'emerald'): string {
  const isJade = tone === 'jade';
  const r = seededRng(isJade ? 5101 : 5147);

  const ribLight = isJade ? '#A9CBB0' : '#538E6B';
  const ribMid = isJade ? '#6C987A' : '#2C6345';
  const ribDeep = isJade ? '#436950' : '#183C29';
  const ribInk = isJade ? '#2C4735' : '#112A1C';

  const clusterCols = isJade
    ? ['#9CC254', '#BBD76A', '#7FA840', '#D4E77E', '#8EB64A']
    : ['#82B042', '#A6CB58', '#679432', '#C2DE6C', '#74A23A'];
  const gardenStroke = isJade ? '#57782A' : '#3E5E1E';

  // Rich painterly exterior garden tree boughs & dense sunlit shrub clusters BEYOND the glass!
  const canopyClusters: ReadonlyArray<readonly [number, number, number, number, number]> = [
    // Upper-left & upper-right overhanging tree branches beyond roof glass
    [68, 92, 1.35, -18, 0.78], [134, 72, 1.25, 14, 0.74], [202, 62, 1.15, -12, 0.66],
    [104, 134, 1.2, 22, 0.7], [176, 114, 1.1, -24, 0.62], [254, 96, 1.0, 18, 0.56],
    [664, 94, 1.05, -16, 0.58], [732, 74, 1.2, 20, 0.68], [802, 82, 1.3, -14, 0.76],
    [862, 112, 1.35, 24, 0.78], [776, 128, 1.15, -22, 0.66], [838, 152, 1.22, 16, 0.72],
    // Dense backlit sunlit shrubs & climbing vines visible right behind ALL 4 back bays & side glass!
    [42, 246, 1.25, -24, 0.78], [86, 286, 1.3, 18, 0.8], [46, 356, 1.35, -16, 0.84], [92, 398, 1.3, 24, 0.84],
    [158, 316, 1.22, -20, 0.74], [224, 344, 1.28, 14, 0.78], [186, 408, 1.32, -12, 0.84], [262, 412, 1.28, 22, 0.82],
    [332, 326, 1.18, -18, 0.72], [398, 356, 1.24, 16, 0.76], [358, 416, 1.3, -10, 0.82], [434, 410, 1.26, 20, 0.82],
    [504, 348, 1.2, -16, 0.74], [568, 322, 1.22, 22, 0.74], [534, 412, 1.28, -14, 0.82], [608, 408, 1.3, 18, 0.82],
    [664, 312, 1.24, -22, 0.76], [732, 342, 1.28, 14, 0.78], [696, 410, 1.32, -12, 0.84], [764, 396, 1.3, 24, 0.84],
    [824, 274, 1.32, -18, 0.8], [872, 242, 1.28, 20, 0.78], [834, 354, 1.36, -14, 0.84], [876, 398, 1.34, 22, 0.84],
  ];
  const clustersSvg = canopyClusters
    .map(([cx, cy, sc, rot, op]) => gardenLeafCluster(cx, cy, sc, rot, clusterCols, gardenStroke, op))
    .join('');

  // Soft golden-sunlit dappled light clouds & warm garden meadow bloom clusters behind lower panes
  const dappleGlows: string[] = [];
  for (let i = 0; i < 36; i += 1) {
    const gx = round2(24 + r() * 864);
    const gy = round2(170 + r() * 290);
    dappleGlows.push(
      `<ellipse cx="${gx}" cy="${gy}" rx="${round2(14 + r() * 28)}" ry="${round2(10 + r() * 20)}" fill="${i % 2 === 0 ? '#F2F6A8' : '#FFFBE0'}" opacity="${round2(0.18 + r() * 0.2)}"/>`,
    );
  }

  return `
    <defs>
      ${paperToothPattern('{{id}}-tooth', '#FFFDF2', '#35503A', isJade ? 5113 : 5153, 0.12, 0.08)}
      ${linGrad('{{id}}-sky', [[0, isJade ? '#B8DDF0' : '#AFD4E6'], [0.36, isJade ? '#E8F3D4' : '#DCEBC0'], [0.74, isJade ? '#F4F4C0' : '#D5E59E'], [1, isJade ? '#B6D06A' : '#8EB84E']], 0, 0, 0.25, 1)}
      ${radGrad('{{id}}-sun-haze', [[0, '#FFFDF0', 0.68], [0.46, '#FFF7C8', 0.3], [1, '#FFF7C8', 0]], 0.74, 0.18, 0.56)}
      ${linGrad('{{id}}-glass-veil', [[0, '#F0FAF4', 0.24], [0.48, '#FFFDF4', 0.14], [1, '#D8ECE0', 0.22]], 0, 0, 1, 1)}
      ${linGrad('{{id}}-sunbeam-1', [[0, '#FFFDF0', 0], [0.38, '#FFFDF0', 0.2], [0.54, '#FFFFFF', 0.28], [0.7, '#FFFDF0', 0.14], [1, '#FFFDF0', 0]], 0, 0, 1, 0.65)}
      ${linGrad('{{id}}-sunbeam-2', [[0, '#FFFDF0', 0], [0.48, '#FFFDF0', 0.18], [1, '#FFFDF0', 0]], 0, 0, 1, 0.65)}
      ${linGrad('{{id}}-dado-fill', [[0, ribMid], [0.55, ribDeep], [1, ribInk]], 0, 0, 0, 1)}
      ${linGrad('{{id}}-rib-v', [[0, ribDeep], [0.34, ribLight], [0.68, ribMid], [1, ribDeep]], 0, 0, 1, 0)}
      ${linGrad('{{id}}-rib-h', [[0, ribLight], [0.48, ribMid], [1, ribDeep]], 0, 0, 0, 1)}
    </defs>

    <!-- 1. LUSH SUNLIT GARDEN BEYOND THE GLASS -->
    <g id="{{id}}-outside-garden">
      <rect x="0" y="0" width="912" height="590" fill="url(#{{id}}-sky)"/>
      <rect x="0" y="0" width="912" height="590" fill="url(#{{id}}-sun-haze)"/>
      <!-- Soft distant garden treeline silhouettes -->
      <path d="M0 320 Q92 276 196 302 Q312 258 440 296 Q576 254 704 294 Q812 266 912 308 L912 520 L0 520 Z" fill="${isJade ? '#B4D16E' : '#96BF54'}" opacity="0.64"/>
      <path d="M0 380 Q148 338 308 368 Q484 328 656 364 Q796 336 912 370 L912 520 L0 520 Z" fill="${isJade ? '#8CB44E' : '#6F9C3C'}" opacity="0.78"/>
      <path d="M0 432 Q192 400 388 424 Q584 396 760 422 Q846 408 912 426 L912 520 L0 520 Z" fill="${isJade ? '#6C9438' : '#4E7B28'}" opacity="0.86"/>
      <!-- Soft overhanging bough limbs behind upper roof corners -->
      <path d="M12 132 Q96 106 184 74 M898 134 Q816 104 724 72" fill="none" stroke="#5A742C" stroke-width="4" opacity="0.46" stroke-linecap="round"/>
      ${clustersSvg}
      ${dappleGlows.join('')}
      <!-- Translucent glass glazing veil separating outside garden from crisp interior foreground! -->
      <rect x="0" y="0" width="912" height="495" fill="url(#{{id}}-glass-veil)"/>
      <!-- Feathered golden sunbeams pouring through pitched conservatory roof -->
      <polygon points="520,0 820,0 440,510 190,510" fill="url(#{{id}}-sunbeam-1)"/>
      <polygon points="750,0 912,0 912,240 660,510 530,510" fill="url(#{{id}}-sunbeam-2)"/>
    </g>

    <!-- 2. LOW VICTORIAN PANELLED WAINSCOT DADO (flush with floor line y=574 -> room y=606!) -->
    <g id="{{id}}-wainscot-dado">
      <path d="M0 502 L126 474 L786 474 L912 502 L912 608 L0 608 Z"
            fill="url(#{{id}}-dado-fill)" stroke="${ribInk}" stroke-width="2.2" stroke-linejoin="round"/>
      <g fill="${ribDeep}" stroke="${ribInk}" stroke-width="1.5">
        <polygon points="10,520 58,506 58,588 10,604"/>
        <polygon points="68,504 116,492 116,574 68,586"/>
        <rect x="142" y="490" width="136" height="80" rx="2.5"/>
        <rect x="304" y="490" width="136" height="80" rx="2.5"/>
        <rect x="472" y="490" width="136" height="80" rx="2.5"/>
        <rect x="634" y="490" width="136" height="80" rx="2.5"/>
        <polygon points="796,492 844,504 844,586 796,574"/>
        <polygon points="854,506 902,520 902,604 854,588"/>
      </g>
      <g fill="none" stroke="${ribLight}" stroke-width="1.15" opacity="0.48">
        <rect x="145" y="493" width="130" height="74" rx="1.5"/>
        <rect x="307" y="493" width="130" height="74" rx="1.5"/>
        <rect x="475" y="493" width="130" height="74" rx="1.5"/>
        <rect x="637" y="493" width="130" height="74" rx="1.5"/>
      </g>
      <path d="M0 502 L126 474 L786 474 L912 502" fill="none" stroke="${ribInk}" stroke-width="10" stroke-linejoin="round"/>
      <path d="M0 502 L126 474 L786 474 L912 502" fill="none" stroke="${ribMid}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M2 499 L126 471 L786 471 L910 499" fill="none" stroke="${ribLight}" stroke-width="1.8" opacity="0.82"/>
    </g>

    <!-- 3. VICTORIAN IRONWORK WALL MULLIONS, GOTHIC LANCET ARCHES & SUNBURST GABLE ROOF -->
    <g id="{{id}}-ironwork-structure">
      <g stroke="${ribInk}" stroke-width="4.4">
        <line x1="0" y1="364" x2="126" y2="342"/>
        <line x1="126" y1="342" x2="786" y2="342"/>
        <line x1="786" y1="342" x2="912" y2="364"/>
      </g>
      <g stroke="${ribMid}" stroke-width="2.2">
        <line x1="0" y1="364" x2="126" y2="342"/>
        <line x1="126" y1="342" x2="786" y2="342"/>
        <line x1="786" y1="342" x2="912" y2="364"/>
      </g>

      <g fill="none" stroke="${ribInk}" stroke-width="9" stroke-linecap="round">
        <path d="M132 300 C132 238 172 224 209 224 C246 224 286 238 286 300"/>
        <path d="M298 300 C298 238 338 224 374 224 C410 224 450 238 450 300"/>
        <path d="M462 300 C462 238 502 224 538 224 C574 224 614 238 614 300"/>
        <path d="M626 300 C626 238 666 224 703 224 C740 224 780 238 780 300"/>
        <path d="M6 266 C12 204 34 186 60 222 C76 196 108 206 122 280"/>
        <path d="M906 266 C900 204 878 186 852 222 C836 196 804 206 790 280"/>
      </g>
      <g fill="none" stroke="${ribMid}" stroke-width="5" stroke-linecap="round">
        <path d="M132 300 C132 238 172 224 209 224 C246 224 286 238 286 300"/>
        <path d="M298 300 C298 238 338 224 374 224 C410 224 450 238 450 300"/>
        <path d="M462 300 C462 238 502 224 538 224 C574 224 614 238 614 300"/>
        <path d="M626 300 C626 238 666 224 703 224 C740 224 780 238 780 300"/>
        <path d="M6 266 C12 204 34 186 60 222 C76 196 108 206 122 280"/>
        <path d="M906 266 C900 204 878 186 852 222 C836 196 804 206 790 280"/>
      </g>
      <g fill="none" stroke="${ribLight}" stroke-width="1.35" opacity="0.72">
        <path d="M134 298 C134 240 172 226 209 226 C246 226 284 240 284 298"/>
        <path d="M300 298 C300 240 338 226 374 226 C410 226 448 240 448 298"/>
        <path d="M464 298 C464 240 502 226 538 226 C574 226 612 240 612 298"/>
        <path d="M628 298 C628 240 666 226 703 226 C740 226 778 240 778 298"/>
      </g>

      <g stroke="${ribInk}" stroke-width="1.9">
        <rect x="54" y="192" width="11" height="404" fill="url(#{{id}}-rib-v)"/>
        <rect x="118" y="218" width="16" height="364" fill="url(#{{id}}-rib-v)"/>
        <rect x="285" y="218" width="13" height="364" fill="url(#{{id}}-rib-v)"/>
        <rect x="449" y="218" width="14" height="364" fill="url(#{{id}}-rib-v)"/>
        <rect x="614" y="218" width="13" height="364" fill="url(#{{id}}-rib-v)"/>
        <rect x="778" y="218" width="16" height="364" fill="url(#{{id}}-rib-v)"/>
        <rect x="847" y="192" width="11" height="404" fill="url(#{{id}}-rib-v)"/>
      </g>

      <g stroke="${ribInk}" stroke-width="9" stroke-linecap="round">
        <line x1="0" y1="168" x2="232" y2="52"/>
        <line x1="912" y1="168" x2="680" y2="52"/>
        <line x1="60" y1="194" x2="328" y2="42"/>
        <line x1="852" y1="194" x2="584" y2="42"/>
      </g>
      <g stroke="${ribMid}" stroke-width="5.2" stroke-linecap="round">
        <line x1="0" y1="168" x2="232" y2="52"/>
        <line x1="912" y1="168" x2="680" y2="52"/>
        <line x1="60" y1="194" x2="328" y2="42"/>
        <line x1="852" y1="194" x2="584" y2="42"/>
      </g>
      <g stroke="${ribLight}" stroke-width="1.4" opacity="0.72">
        <line x1="2" y1="166" x2="232" y2="50"/>
        <line x1="910" y1="166" x2="680" y2="50"/>
      </g>

      <!-- Radial Victorian sunburst fanlight in the pitched gable (fixed-feature y=22..222 -> room y=54..254!) -->
      <g id="{{id}}-sunburst-fanlight">
        <g stroke="${ribInk}" stroke-width="6.8" stroke-linecap="round">
          <line x1="456" y1="222" x2="210" y2="178"/>
          <line x1="456" y1="222" x2="254" y2="136"/>
          <line x1="456" y1="222" x2="314" y2="96"/>
          <line x1="456" y1="222" x2="384" y2="62"/>
          <line x1="456" y1="222" x2="456" y2="26"/>
          <line x1="456" y1="222" x2="528" y2="62"/>
          <line x1="456" y1="222" x2="598" y2="96"/>
          <line x1="456" y1="222" x2="658" y2="136"/>
          <line x1="456" y1="222" x2="702" y2="178"/>
        </g>
        <g stroke="${ribMid}" stroke-width="3.6" stroke-linecap="round">
          <line x1="456" y1="222" x2="210" y2="178"/>
          <line x1="456" y1="222" x2="254" y2="136"/>
          <line x1="456" y1="222" x2="314" y2="96"/>
          <line x1="456" y1="222" x2="384" y2="62"/>
          <line x1="456" y1="222" x2="456" y2="26"/>
          <line x1="456" y1="222" x2="528" y2="62"/>
          <line x1="456" y1="222" x2="598" y2="96"/>
          <line x1="456" y1="222" x2="658" y2="136"/>
          <line x1="456" y1="222" x2="702" y2="178"/>
        </g>
        <path d="M360 222 A96 96 0 0 1 552 222" fill="none" stroke="${ribInk}" stroke-width="9"/>
        <path d="M360 222 A96 96 0 0 1 552 222" fill="none" stroke="${ribMid}" stroke-width="5.2"/>
        <path d="M362 222 A94 94 0 0 1 550 222" fill="none" stroke="${ribLight}" stroke-width="1.3" opacity="0.72"/>

        <path d="M276 222 A180 144 0 0 1 636 222" fill="none" stroke="${ribInk}" stroke-width="10"/>
        <path d="M276 222 A180 144 0 0 1 636 222" fill="none" stroke="${ribMid}" stroke-width="6"/>
        <path d="M278 222 A178 142 0 0 1 634 222" fill="none" stroke="${ribLight}" stroke-width="1.4" opacity="0.74"/>

        <!-- Main horizontal eave beam (y=222 -> room y=254!) -->
        <path d="M0 168 L124 222 L788 222 L912 168" fill="none" stroke="${ribInk}" stroke-width="15" stroke-linejoin="round"/>
        <path d="M0 168 L124 222 L788 222 L912 168" fill="none" stroke="url(#{{id}}-rib-h)" stroke-width="10.5" stroke-linejoin="round"/>
        <path d="M4 164 L124 218 L788 218 L908 164" fill="none" stroke="${ribLight}" stroke-width="2" opacity="0.85"/>

        <!-- Main pitched gable ridge rafters rising to apex (456, 22 -> room 500, 54!) -->
        <path d="M118 222 L456 22 L794 222" fill="none" stroke="${ribInk}" stroke-width="16" stroke-linejoin="round"/>
        <path d="M118 222 L456 22 L794 222" fill="none" stroke="url(#{{id}}-rib-h)" stroke-width="11" stroke-linejoin="round"/>
        <path d="M122 218 L456 19 L790 218" fill="none" stroke="${ribLight}" stroke-width="2.1" opacity="0.86"/>
        <path d="M430 222 A26 26 0 0 1 482 222 Z" fill="${ribMid}" stroke="${ribInk}" stroke-width="2"/>
      </g>
    </g>

    <rect x="0" y="0" width="912" height="608" fill="url(#{{id}}-tooth)" opacity="0.5"/>
  `;
}

function buildConservatoryShellBody(): string {
  return `
    <defs>
      ${linGrad('{{id}}-glass-gleam', [[0, '#FFFDF0', 0.16], [0.42, '#FFFDF0', 0.03], [1, '#264230', 0.06]], 1, 0, 0.1, 0.9)}
      ${linGrad('{{id}}-floor-ao', [[0, '#223828', 0.24], [1, '#223828', 0]], 0, 0, 0, 1)}
    </defs>
    <g id="{{id}}-shell-sheen">
      <rect x="44" y="40" width="912" height="568" fill="url(#{{id}}-glass-gleam)"/>
      <rect x="44" y="600" width="912" height="12" fill="url(#{{id}}-floor-ao)"/>
    </g>
  `;
}

function buildConservatoryOverlayBody(): string {
  return `
    <defs>
      ${woodGradients('{{id}}')}
      ${woodGrainPatterns('{{id}}')}
      ${linGrad('{{id}}-finial-gold', [[0, '#FFF6CC'], [0.42, '#EAB952'], [0.82, '#B67B24'], [1, '#754610']], 0, 0, 1, 1)}
    </defs>
    <g id="{{id}}-gabled-oak-frame">
      <!-- Left fluted honey-oak pilaster -->
      <rect x="20" y="88" width="34" height="664" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <rect x="20" y="88" width="34" height="664" fill="url(#{{id}}-wg-v)" opacity="0.52"/>
      <line x1="30" y1="176" x2="30" y2="722" stroke="#FFE9B2" stroke-width="1.6" opacity="0.62"/>
      <line x1="42" y1="176" x2="42" y2="722" stroke="#7A4218" stroke-width="1.35" opacity="0.55"/>
      <rect x="14" y="154" width="46" height="17" rx="5.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <line x1="19" y1="158.5" x2="55" y2="158.5" stroke="#FFF2C6" stroke-width="1.6" opacity="0.72"/>
      <path d="M14 724 L60 724 L67 748 L14 748 Z" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1" stroke-linejoin="round"/>
      <rect x="12" y="718" width="50" height="10" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

      <!-- Right fluted honey-oak pilaster -->
      <rect x="946" y="88" width="34" height="664" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <rect x="946" y="88" width="34" height="664" fill="url(#{{id}}-wg-v)" opacity="0.52"/>
      <line x1="958" y1="176" x2="958" y2="722" stroke="#FFE9B2" stroke-width="1.6" opacity="0.62"/>
      <line x1="970" y1="176" x2="970" y2="722" stroke="#7A4218" stroke-width="1.35" opacity="0.55"/>
      <rect x="940" y="154" width="46" height="17" rx="5.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <line x1="945" y1="158.5" x2="981" y2="158.5" stroke="#FFF2C6" stroke-width="1.6" opacity="0.72"/>
      <path d="M940 724 L986 724 L986 748 L933 748 Z" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1" stroke-linejoin="round"/>
      <rect x="938" y="718" width="50" height="10" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

      <!-- Sweeping gabled Victorian honey-oak crown arch (outer top <= y=44 everywhere, zero sky bleed!) -->
      <path d="M16 154 C14 76 24 38 58 38 C86 38 112 44 156 44 C278 44 392 40 500 20 C608 40 722 44 844 44 C888 44 914 38 942 38 C976 38 986 76 984 154 L946 154 C938 104 902 80 824 78 C710 76 604 70 500 46 C396 70 290 76 176 78 C98 80 62 104 54 154 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M16 154 C14 76 24 38 58 38 C86 38 112 44 156 44 C278 44 392 40 500 20 C608 40 722 44 844 44 C888 44 914 38 942 38 C976 38 986 76 984 154 L946 154 C938 104 902 80 824 78 C710 76 604 70 500 46 C396 70 290 76 176 78 C98 80 62 104 54 154 Z"
            fill="url(#{{id}}-wg-h)" opacity="0.44"/>
      <path d="M56 122 C84 72 166 64 300 60 C396 56 454 50 500 32 C546 50 604 56 700 60 C834 64 916 72 944 122"
            fill="none" stroke="#FFF1C2" stroke-width="2.2" opacity="0.78" stroke-linecap="round"/>
      <!-- Carved corner acanthus leaf volutes with shaded flutes & highlights -->
      <g fill="none" stroke-linecap="round">
        <path d="M28 144 C24 90 34 54 62 52 C80 52 96 64 82 80 C66 76 50 96 42 142" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
        <path d="M36 122 C48 80 72 64 114 58" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
        <path d="M34 136 C34 94 46 66 74 62" stroke="#FFEAB6" stroke-width="1.4" opacity="0.7"/>
        <path d="M972 144 C976 90 966 54 938 52 C920 52 904 64 918 80 C934 76 950 96 958 142" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
        <path d="M964 122 C952 80 928 64 886 58" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
        <path d="M966 136 C966 94 954 66 926 62" stroke="#FFEAB6" stroke-width="1.4" opacity="0.7"/>
      </g>
      <!-- Central carved turned teardrop finial crowning the gable apex -->
      <path d="M486 30 C486 20 494 14 500 10 C506 14 514 20 514 30 C514 36 508 40 500 40 C492 40 486 36 486 30 Z"
            fill="url(#{{id}}-finial-gold)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <circle cx="497" cy="22" r="3" fill="#FFFDF0" opacity="0.78"/>
      <path d="M482 37 Q500 44 518 37" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2" stroke-linecap="round"/>

      <!-- Warm honey-oak bottom sill -->
      <rect x="13" y="748" width="974" height="31" rx="7" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.6"/>
      <rect x="13" y="748" width="974" height="31" rx="7" fill="url(#{{id}}-wg-h)" opacity="0.44"/>
      <line x1="24" y1="755" x2="976" y2="755" stroke="#FFF0C4" stroke-width="2.1" opacity="0.76" stroke-linecap="round"/>
      <line x1="24" y1="771" x2="976" y2="771" stroke="#6E3B14" stroke-width="1.7" opacity="0.52" stroke-linecap="round"/>
    </g>
  `;
}

function buildCheckedFloorBody(): string {
  const r = seededRng(5209);
  // Start flush at y=0 so zero pale strip ever shows between wainscot dado and first tile row!
  const rowsY = [0, 26, 54, 86, 122, 164];
  const tiles: string[] = [];
  const jadePalette = ['#87A39A', '#7E9B92', '#90ABA2', '#829F96'];
  const creamPalette = ['#F5ECD8', '#EFE5CE', '#F8F1E0', '#ECE1C8'];

  for (let row = 0; row < rowsY.length - 1; row += 1) {
    const y0 = rowsY[row]!;
    const y1 = rowsY[row + 1]!;
    const expand0 = row * 50;
    const expand1 = (row + 1) * 50;
    const xL0 = 114 - expand0;
    const xR0 = 798 + expand0;
    const xL1 = 114 - expand1;
    const xR1 = 798 + expand1;
    for (let col = 0; col < 10; col += 1) {
      const t0 = col / 10;
      const t1 = (col + 1) / 10;
      const p1x = round2(xL0 + (xR0 - xL0) * t0);
      const p2x = round2(xL0 + (xR0 - xL0) * t1);
      const p3x = round2(xL1 + (xR1 - xL1) * t1);
      const p4x = round2(xL1 + (xR1 - xL1) * t0);
      const isJade = (row + col) % 2 === 0;
      const pal = isJade ? jadePalette : creamPalette;
      const fill = pal[Math.floor(r() * pal.length)]!;
      tiles.push(
        `<polygon points="${p1x},${y0} ${p2x},${y0} ${p3x},${y1} ${p4x},${y1}" fill="${fill}" stroke="#6E7E74" stroke-width="1.25"/>`,
      );
      tiles.push(
        `<line x1="${round2(p1x + 2)}" y1="${round2(y0 + 1.4)}" x2="${round2(p2x - 2)}" y2="${round2(y0 + 1.4)}" stroke="#FFFDF6" stroke-width="0.85" opacity="${isJade ? 0.25 : 0.5}"/>`,
      );
    }
  }
  return `
    <defs>
      ${paperToothPattern('{{id}}-tooth', '#FFFDF4', '#4A5C52', 5213, 0.14, 0.1)}
      ${linGrad('{{id}}-back-ao', [[0, '#2B3F33', 0.34], [0.35, '#2B3F33', 0.08], [1, '#2B3F33', 0]], 0, 0, 0, 1)}
      ${radGrad('{{id}}-sun-pool', [[0, '#FFF8D4', 0.42], [0.55, '#FFF5C4', 0.16], [1, '#FFF5C4', 0]], 0.72, 0.56, 0.42)}
      ${linGrad('{{id}}-side-ao', [[0, '#2B3F33', 0.26], [0.1, '#2B3F33', 0], [0.9, '#2B3F33', 0], [1, '#2B3F33', 0.26]], 0, 0, 1, 0)}
    </defs>
    <rect x="0" y="0" width="912" height="164" fill="#EFE4CC"/>
    <g id="{{id}}-checked-tiles">${tiles.join('')}</g>
    <rect x="0" y="0" width="912" height="72" fill="url(#{{id}}-back-ao)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-sun-pool)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-side-ao)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-tooth)" opacity="0.45"/>
  `;
}

function buildMosaicFloorBody(): string {
  const r = seededRng(5231);
  const rowsY = [0, 26, 54, 86, 122, 164];
  const tiles: string[] = [];
  const emPalette = ['#507C5F', '#477054', '#5A8668', '#4E785B'];
  const creamPalette = ['#F5EDD8', '#EFE5CC', '#F8F2E2', '#EAE0C6'];

  for (let row = 0; row < rowsY.length - 1; row += 1) {
    const y0 = rowsY[row]!;
    const y1 = rowsY[row + 1]!;
    const expand0 = row * 50;
    const expand1 = (row + 1) * 50;
    const xL0 = 104 - expand0;
    const xR0 = 808 + expand0;
    const xL1 = 104 - expand1;
    const xR1 = 808 + expand1;
    for (let col = 0; col < 14; col += 1) {
      const t0 = col / 14;
      const t1 = (col + 1) / 14;
      const p1x = round2(xL0 + (xR0 - xL0) * t0);
      const p2x = round2(xL0 + (xR0 - xL0) * t1);
      const p3x = round2(xL1 + (xR1 - xL1) * t1);
      const p4x = round2(xL1 + (xR1 - xL1) * t0);
      const isEm = (row + col) % 2 === 0;
      const pal = isEm ? emPalette : creamPalette;
      const fill = pal[Math.floor(r() * pal.length)]!;
      tiles.push(
        `<polygon points="${p1x},${y0} ${p2x},${y0} ${p3x},${y1} ${p4x},${y1}" fill="${fill}" stroke="#355540" stroke-width="1.15"/>`,
      );
    }
  }

  const rosetteLeaves: string[] = [];
  for (let i = 0; i < 8; i += 1) {
    const ang = i * 45;
    rosetteLeaves.push(
      `<g transform="rotate(${ang})">
         <path d="M0 -18 C-14 -38 -15 -78 0 -106 C15 -78 14 -38 0 -18 Z" fill="${i % 2 === 0 ? '#527E5B' : '#65916B'}" stroke="#264530" stroke-width="2.4"/>
         <line x1="0" y1="-22" x2="0" y2="-96" stroke="#D8E6B8" stroke-width="1.4" opacity="0.55"/>
       </g>`,
    );
  }

  return `
    <defs>
      ${paperToothPattern('{{id}}-tooth', '#FFFDF4', '#264432', 5237, 0.14, 0.1)}
      ${linGrad('{{id}}-back-ao', [[0, '#1B3325', 0.38], [0.35, '#1B3325', 0.1], [1, '#1B3325', 0]], 0, 0, 0, 1)}
      ${radGrad('{{id}}-sun-pool', [[0, '#FFF8D4', 0.36], [0.58, '#FFF5C4', 0.14], [1, '#FFF5C4', 0]], 0.72, 0.56, 0.42)}
      ${linGrad('{{id}}-side-ao', [[0, '#1B3325', 0.28], [0.1, '#1B3325', 0], [0.9, '#1B3325', 0], [1, '#1B3325', 0.28]], 0, 0, 1, 0)}
    </defs>
    <rect x="0" y="0" width="912" height="164" fill="#EFE4CB"/>
    <g id="{{id}}-mosaic-grid">${tiles.join('')}</g>

    <polygon points="108,16 804,16 882,146 30,146" fill="none" stroke="#294D38" stroke-width="8"/>
    <polygon points="118,22 794,22 866,140 46,140" fill="none" stroke="#F6EED8" stroke-width="3.2"/>
    <polygon points="124,26 788,26 856,136 56,136" fill="none" stroke="#537E61" stroke-width="1.8"/>

    <ellipse cx="456" cy="84" rx="212" ry="50" fill="#F5EDD7" stroke="#294D38" stroke-width="5"/>
    <ellipse cx="456" cy="84" rx="194" ry="44" fill="none" stroke="#6B9474" stroke-width="2.6"/>
    <ellipse cx="456" cy="84" rx="176" ry="38" fill="#FAF4E4" stroke="#365D45" stroke-width="1.5"/>
    <g transform="translate(456 84) scale(1.42 0.32)">
      ${rosetteLeaves.join('')}
      <circle cx="0" cy="0" r="20" fill="#E6CA82" stroke="#294D38" stroke-width="2.8"/>
      <circle cx="0" cy="0" r="10" fill="#FFF2BE" opacity="0.72"/>
    </g>

    <rect x="0" y="0" width="912" height="72" fill="url(#{{id}}-back-ao)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-sun-pool)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-side-ao)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-tooth)" opacity="0.45"/>
  `;
}

function buildAccentSunbeamsBody(): string {
  const r = seededRng(5261);
  const motes: string[] = [];
  for (let i = 0; i < 24; i += 1) {
    const mx = round2(280 + r() * 580);
    const my = round2(30 + r() * 440);
    motes.push(
      `<circle cx="${mx}" cy="${my}" r="${round2(1.4 + r() * 2.4)}" fill="#FFFDF0" opacity="${round2(0.28 + r() * 0.42)}"/>`,
    );
  }
  return `
    <defs>
      ${linGrad('{{id}}-ray-a', [[0, '#FFFDF0', 0], [0.42, '#FFFDF0', 0.16], [0.56, '#FFFFFF', 0.22], [0.74, '#FFFDF0', 0.1], [1, '#FFFDF0', 0]], 0, 0, 1, 0.55)}
      ${linGrad('{{id}}-ray-b', [[0, '#FFFDF0', 0], [0.5, '#FFFDF0', 0.14], [1, '#FFFDF0', 0]], 0, 0, 1, 0.55)}
    </defs>
    <g id="{{id}}-morning-rays">
      <polygon points="560,0 850,0 440,630 170,630" fill="url(#{{id}}-ray-a)"/>
      <polygon points="750,0 912,0 912,260 640,630 510,630" fill="url(#{{id}}-ray-b)"/>
      ${motes.join('')}
    </g>
  `;
}

function buildAccentFernhouseBody(): string {
  // Grounded lush broad-leaf tropical conservatory plants fanning upward on curved stalks behind the loveseat!
  const leftPlantBlades: ReadonlyArray<readonly [number, number, number, number, string]> = [
    [340, 412, 294, 326, '#5D8C32'],
    [354, 412, 336, 296, '#7EAD3E'],
    [364, 412, 384, 286, '#9AC84E'],
    [372, 414, 424, 316, '#76A43A'],
    [346, 414, 318, 360, '#4E7A28'],
  ];
  const rightPlantBlades: ReadonlyArray<readonly [number, number, number, number, string]> = [
    [712, 428, 650, 296, '#5D8C32'],
    [726, 426, 694, 266, '#7EAD3E'],
    [740, 426, 746, 276, '#9EC950'],
    [752, 430, 796, 304, '#7AA83E'],
    [762, 436, 838, 336, '#629034'],
    [746, 456, 816, 382, '#88B646'],
    [764, 466, 868, 398, '#9AC650'],
    [774, 476, 856, 444, '#6A9838'],
  ];
  const tropicalBlade = (sx: number, sy: number, ex: number, ey: number, col: string) => {
    const mx = round2((sx + ex) / 2);
    const my = round2((sy + ey) / 2);
    const ang = round2((Math.atan2(ey - sy, ex - sx) * 180) / Math.PI + 90);
    const len = round2(Math.hypot(ex - sx, ey - sy));
    return `
      <path d="M${sx} ${sy} Q${round2(sx + (ex - sx) * 0.35)} ${round2(sy - 30)} ${ex} ${ey}" fill="none" stroke="#3B5D1E" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(${round2(mx + (ex - sx) * 0.16)} ${round2(my + (ey - sy) * 0.16)}) rotate(${ang})">
        <path d="M0 ${round2(len * 0.38)} C-22 ${round2(len * 0.1)} -24 ${round2(-len * 0.25)} 0 ${round2(-len * 0.45)} C24 ${round2(-len * 0.25)} 22 ${round2(len * 0.1)} 0 ${round2(len * 0.38)} Z"
              fill="${col}" stroke="#2B4814" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M0 ${round2(len * 0.34)} L0 ${round2(-len * 0.38)}" stroke="#D6EB84" stroke-width="1.4" opacity="0.58"/>
      </g>`;
  };
  const tropicalFoliage = [...leftPlantBlades, ...rightPlantBlades]
    .map(([sx, sy, ex, ey, col]) => tropicalBlade(sx, sy, ex, ey, col))
    .join('');

  // Balancing upper-right hanging maidenhair/creeping-fig basket (cx=754, aligned directly to 13-Conservatory Look B!)
  const r = seededRng(5297);
  const rightVineLeaves: string[] = [];
  const vCols = ['#74A236', '#94C246', '#B8DC5C', '#5E8A2A', '#CBE66E', '#84B23E'];
  // Lush abundant tightly-packed mound overflowing the right basket top & rim (zero floating gaps!)
  for (let i = 0; i < 40; i += 1) {
    const a = (i / 40) * Math.PI * 2;
    const rad = 6 + r() * 38;
    const lx = round2(754 + Math.cos(a) * rad * 1.32);
    const ly = round2(158 + Math.sin(a) * rad * 0.46 - r() * 6);
    const rot = round2((r() - 0.5) * 140);
    const sc = round2(0.64 + r() * 0.28);
    rightVineLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(22, 15, vCols[i % vCols.length]!, '#355016')}</g>`,
    );
  }
  // 8 trailing leafy cascades dripping down around the basket
  const trailPaths: ReadonlyArray<readonly [number, number, number]> = [
    [702, 168, 76], [718, 178, 96], [736, 192, 74], [754, 198, 66],
    [772, 194, 82], [788, 180, 108], [804, 172, 88], [818, 166, 72],
  ];
  const trails: string[] = [];
  trailPaths.forEach(([sx, sy, len], idx) => {
    const sway = (idx % 2 === 0 ? -1 : 1) * 9;
    trails.push(`<path d="M${sx} ${sy} Q${sx + sway} ${round2(sy + len * 0.5)} ${round2(sx - sway * 0.5)} ${round2(sy + len)}" fill="none" stroke="#4D7222" stroke-width="1.6" stroke-linecap="round"/>`);
    for (let k = 1; k <= 6; k += 1) {
      const t = k / 6.3;
      const px = round2(sx + sway * Math.sin(t * Math.PI) * 0.55 + (r() - 0.5) * 7);
      const py = round2(sy + len * t);
      const rot = round2((k % 2 === 0 ? 38 : -38) + (r() - 0.5) * 24);
      rightVineLeaves.push(
        `<g transform="translate(${px} ${py}) rotate(${rot}) scale(${round2(0.56 - t * 0.16)})">${pointedLeafMarkup(20, 14, vCols[(idx + k) % vCols.length]!, '#355016')}</g>`,
      );
    }
  });

  return `
    <defs>
      ${wovenWickerPattern('{{id}}-rbasket', 0.72)}
      ${linGrad('{{id}}-blue-can', [[0, '#466D92'], [0.3, '#88B4D4'], [0.68, '#628EB2'], [1, '#365878']], 0, 0, 1, 0.1)}
      ${linGrad('{{id}}-can-handle', [[0, '#8EB8D6'], [0.5, '#5C85A8'], [1, '#3A5B7A']], 0, 0, 1, 0)}
    </defs>

    <g id="{{id}}-fernhouse-extras">
      <!-- Grounded lush broad-leaf tropical plants fanning behind the Cane loveseat -->
      ${tropicalFoliage}

      <!-- Balancing upper-right hanging trailing-vine basket suspended from right roof rafter -->
      <g id="{{id}}-right-hanging-basket">
        <circle cx="754" cy="14" r="7" fill="none" stroke="#5A3410" stroke-width="4"/>
        <circle cx="754" cy="14" r="7" fill="none" stroke="#F4CF74" stroke-width="2"/>
        ${brassChainMarkup(750, 20, 706, 162, 10)}
        ${brassChainMarkup(758, 20, 802, 162, 10)}
        <path d="M698 164 L810 164 C803 206 783 224 754 224 C725 224 705 206 698 164 Z"
              fill="url(#{{id}}-rbasket)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M702 178 Q754 190 806 178 M710 196 Q754 208 798 196" fill="none" stroke="#5E3512" stroke-width="1.5" opacity="0.62"/>
        <ellipse cx="754" cy="158" rx="54" ry="20" fill="#3B621A"/>
        ${trails.join('')}
        ${rightVineLeaves.join('')}
      </g>

      <!-- Vintage powder-blue painted metal watering can on bottom-right tiles -->
      <g id="{{id}}-watering-can" transform="translate(734 474)">
        <ellipse cx="96" cy="132" rx="48" ry="8.5" fill="#1C2E24" opacity="0.34"/>
        <path d="M84 44 C82 14 146 14 146 68 C146 100 132 118 118 118" fill="none" stroke="#2D465E" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M84 44 C82 14 146 14 146 68 C146 100 132 118 118 118" fill="none" stroke="url(#{{id}}-can-handle)" stroke-width="5.6" stroke-linecap="round"/>
        <path d="M64 114 L18 52 L11 59 L56 125 Z" fill="url(#{{id}}-blue-can)" stroke="#2D465E" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="11" cy="51" rx="12.5" ry="7.2" transform="rotate(-40 11 51)" fill="#E4B854" stroke="#5E3A10" stroke-width="1.85"/>
        <ellipse cx="10" cy="50" rx="8.5" ry="4.5" transform="rotate(-40 10 50)" fill="#FFF2B8" opacity="0.72"/>
        <path d="M58 54 L122 54 L128 124 C112 134 68 134 52 124 Z" fill="url(#{{id}}-blue-can)" stroke="#2D465E" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="90" cy="54" rx="32" ry="7.5" fill="#466A8C" stroke="#2D465E" stroke-width="1.8"/>
        <path d="M58 54 Q90 62 122 54 L122 62 Q90 70 58 62 Z" fill="#8BB6D6" stroke="#2D465E" stroke-width="1.4"/>
        <path d="M68 68 L65 118" stroke="#E4F4FF" stroke-width="4" stroke-linecap="round" opacity="0.52"/>
        <g transform="translate(90 95)" opacity="0.88">
          <path d="M0 16 L0 -8 M0 8 L-10 -2 M0 8 L10 -2" fill="none" stroke="#F8F4E6" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="0" cy="-10" r="3.4" fill="#FFFDF6"/>
          <circle cx="-11" cy="-3" r="3" fill="#FFFDF6"/>
          <circle cx="11" cy="-3" r="3" fill="#FFFDF6"/>
          <circle cx="0" cy="2" r="3" fill="#FFFDF6"/>
        </g>
      </g>
    </g>
  `;
}

// ============================================================================
// 6 Canonical Pair Cutouts (matching 13-Conservatory.png & exact subAnchors!)
// ============================================================================

function buildWickerChairBody(): string {
  return `
    <defs>
      ${wovenWickerPattern('{{id}}-weave', 0.92)}
      ${linGrad('{{id}}-braid', [[0, '#F6D38C'], [0.46, '#D69D4C'], [1, '#8E5A20']], 0, 0, 1, 1)}
      ${linGrad('{{id}}-cushion', [[0, '#FFFDF7'], [0.58, '#F4E7CE'], [1, '#D7C19A']], 0, 0, 0.15, 1)}
      ${linGrad('{{id}}-throw', [[0, '#FFFDF8'], [0.4, '#F6EAD2'], [0.76, '#E2CEAA'], [1, '#C5AA80']], 0, 0, 1, 0.35)}
      ${linGrad('{{id}}-back-shade', [[0, '#5E3410', 0.3], [0.25, '#5E3410', 0.04], [0.76, '#5E3410', 0.06], [1, '#5E3410', 0.32]], 0, 0, 1, 0)}
      ${linGrad('{{id}}-apron-shade', [[0, '#4E2A0C', 0.28], [0.35, '#4E2A0C', 0], [1, '#4E2A0C', 0.2]], 0, 0, 0, 1)}
      <clipPath id="{{id}}-back-clip">
        <path d="M98 206 C92 106 122 36 190 36 C258 36 286 106 278 206 Z"/>
      </clipPath>
    </defs>

    <!-- Crisp tile contact shadows beneath all 4 curved woven wicker legs (baseline y=316) -->
    <ellipse cx="48" cy="316" rx="22" ry="6" fill="#2A1D12" opacity="0.38"/>
    <ellipse cx="144" cy="296" rx="18" ry="5" fill="#2A1D12" opacity="0.32"/>
    <ellipse cx="212" cy="318" rx="24" ry="6.5" fill="#2A1D12" opacity="0.4"/>
    <ellipse cx="272" cy="304" rx="20" ry="5.5" fill="#2A1D12" opacity="0.35"/>

    <!-- Back inner legs for authentic 3/4 depth -->
    <path d="M136 254 L152 254 L148 296 L136 296 Z" fill="#9A6528" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    <path d="M258 248 L276 248 L280 304 L264 304 Z" fill="#A6702E" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>

    <!-- Sweeping 3/4 arched honey-wicker backrest with interlocking reed weave -->
    <g id="{{id}}-backrest">
      <path d="M88 212 C80 100 116 24 190 24 C264 24 296 100 288 212 Z"
            fill="url(#{{id}}-braid)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.6" stroke-linejoin="round"/>
      <g clip-path="url(#{{id}}-back-clip)">
        <rect x="86" y="34" width="204" height="176" fill="url(#{{id}}-weave)"/>
        <rect x="86" y="34" width="204" height="176" fill="url(#{{id}}-back-shade)"/>
      </g>
      <path d="M98 206 C92 106 122 36 190 36 C258 36 286 106 278 206"
            fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M93 206 C86 102 119 30 190 30 C261 30 291 102 283 206"
            fill="none" stroke="#FCE0A0" stroke-width="3.2" stroke-dasharray="6,4.5" opacity="0.72"/>
    </g>

    <!-- Plump embroidered orange-blossom square pillow nestled into backrest -->
    <g id="{{id}}-blossom-pillow" transform="translate(118 102) rotate(-4)">
      <path d="M8 8 C44 1 86 1 122 8 C130 38 128 74 120 102 C84 109 44 109 8 102 C0 74 0 38 8 8 Z"
            fill="url(#{{id}}-cushion)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M12 14 C46 8 82 8 116 14" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.65"/>
      <path d="M26 80 C52 62 78 44 104 28" fill="none" stroke="#537828" stroke-width="2.5" stroke-linecap="round"/>
      <g transform="translate(46 52) rotate(-36) scale(0.88)">${pointedLeafMarkup(26, 12, '#78A43A', '#3B5218')}</g>
      <g transform="translate(82 64) rotate(26) scale(0.88)">${pointedLeafMarkup(26, 12, '#6A9632', '#3B5218')}</g>
      <g transform="translate(92 32) rotate(-18) scale(0.76)">${pointedLeafMarkup(22, 11, '#8CB646', '#3B5218')}</g>
      <circle cx="86" cy="46" r="10" fill="#F09224" stroke="#7E420A" stroke-width="1.25"/>
      <circle cx="83" cy="43" r="2.8" fill="#FFE698" opacity="0.78"/>
      <circle cx="48" cy="70" r="8.6" fill="#EC8A1E" stroke="#7E420A" stroke-width="1.25"/>
      <circle cx="45.5" cy="67.5" r="2.4" fill="#FFE698" opacity="0.78"/>
      ${citrusBlossomMarkup(68, 50, 0.96, 14)}
      ${citrusBlossomMarkup(44, 34, 0.74, -18)}
    </g>

    <!-- Left rolled wicker armrest & woven side panel (3/4 angle) -->
    <path d="M88 166 C56 164 42 184 48 224 L42 314 L62 314 L70 264 L96 244 L96 184 Z"
          fill="url(#{{id}}-weave)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M88 166 C58 164 44 182 48 214" fill="none" stroke="#FCE2A6" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>

    <!-- Plush boxed cream linen seat cushion -->
    <path d="M62 214 C64 198 92 192 162 192 C232 192 256 198 258 214 L256 244 C252 254 228 258 156 258 C88 258 64 252 62 242 Z"
          fill="url(#{{id}}-cushion)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M68 224 C108 232 208 232 250 224" fill="none" stroke="#C8B28E" stroke-width="1.7"/>
    <path d="M74 202 C112 196 206 196 244 202" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.68"/>

    <!-- Interlocking woven wicker front skirt apron & curved front legs -->
    <path d="M58 248 L224 248 L222 294 C182 272 102 272 60 294 Z"
          fill="url(#{{id}}-weave)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M58 248 L224 248 L222 294 C182 272 102 272 60 294 Z" fill="url(#{{id}}-apron-shade)"/>
    <path d="M58 292 C100 270 184 270 224 292" fill="none" stroke="url(#{{id}}-braid)" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M58 292 C100 270 184 270 224 292" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2" stroke-linecap="round"/>

    <!-- Right rolled woven armrest & curved front-right leg (y=318) -->
    <path d="M236 172 C266 170 282 192 276 236 L224 318 L202 318 L210 264 L222 222 Z"
          fill="url(#{{id}}-weave)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>

    <!-- Sculpturally draped soft cream cable-knit throw blanket cascading organically over right arm -->
    <g id="{{id}}-fringed-throw">
      <!-- Cast shadow onto chair side -->
      <path d="M188 214 C222 184 268 176 286 200 C300 232 298 264 292 282 L176 292 Z" fill="#3A1D0A" opacity="0.22"/>
      <!-- Soft cascading knit blanket curving naturally down right arm & leaving lower front-right leg clearly visible! -->
      <path d="M192 204 C216 178 258 172 280 192 C296 218 302 250 294 272 C282 278 268 270 256 280 C236 286 212 280 186 290 C180 262 182 232 192 204 Z"
            fill="url(#{{id}}-throw)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Deep sculptural drapery fold valleys & sunlit ridges -->
      <path d="M220 188 C216 222 212 254 206 283 M246 184 C250 220 252 250 246 281 M272 192 C280 222 282 248 278 274"
            fill="none" stroke="#BBA27A" stroke-width="2.1" opacity="0.76"/>
      <path d="M204 196 C200 228 196 258 194 284 M234 186 C236 220 236 252 232 280 M260 188 C266 218 268 248 264 274"
            fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.64"/>
      <path d="M186 266 C218 268 260 266 295 256" fill="none" stroke="#CEB68E" stroke-width="3.2" opacity="0.72"/>
      <!-- Organic hand-twisted cream fringe tassels swaying along wavy hem -->
      <g stroke="#E4CFA8" stroke-width="2.5" stroke-linecap="round">
        <line x1="190" y1="289" x2="186" y2="306"/><line x1="199" y1="286" x2="196" y2="305"/>
        <line x1="209" y1="284" x2="207" y2="304"/><line x1="219" y1="283" x2="218" y2="302"/>
        <line x1="230" y1="283" x2="230" y2="302"/><line x1="241" y1="282" x2="243" y2="300"/>
        <line x1="252" y1="280" x2="255" y2="298"/><line x1="264" y1="276" x2="268" y2="293"/>
        <line x1="276" y1="275" x2="281" y2="291"/><line x1="287" y1="273" x2="292" y2="289"/>
      </g>
    </g>
  `;
}

function buildCaneLoveseatBody(): string {
  return `
    <defs>
      ${openCaneWeavePattern('{{id}}-cane-web')}
      ${linGrad('{{id}}-rattan', [[0, '#F7D48C'], [0.46, '#D69E4E'], [1, '#8D5A1F']], 0, 0, 0.3, 1)}
      ${linGrad('{{id}}-cushion', [[0, '#FFFDF7'], [0.58, '#F4E7CE'], [1, '#D7C19A']], 0, 0, 0.15, 1)}
      ${linGrad('{{id}}-back-shade', [[0, '#4E2A0C', 0.24], [0.22, '#4E2A0C', 0], [0.78, '#4E2A0C', 0], [1, '#4E2A0C', 0.24]], 0, 0, 1, 0)}
      <clipPath id="{{id}}-loveseat-web-clip">
        <path d="M52 178 C46 84 86 42 220 42 C354 42 394 84 388 178 Z"/>
      </clipPath>
    </defs>

    <!-- Grounding tile contact shadows under all splayed rattan feet (baseline y=284) -->
    <ellipse cx="44" cy="283" rx="22" ry="6" fill="#1C2E24" opacity="0.38"/>
    <ellipse cx="220" cy="276" rx="20" ry="5.5" fill="#1C2E24" opacity="0.34"/>
    <ellipse cx="396" cy="283" rx="22" ry="6" fill="#1C2E24" opacity="0.38"/>
    <ellipse cx="98" cy="264" rx="16" ry="4.5" fill="#1C2E24" opacity="0.28"/>
    <ellipse cx="342" cy="264" rx="16" ry="4.5" fill="#1C2E24" opacity="0.28"/>

    <!-- Shadowed rear legs for authentic depth -->
    <path d="M92 222 L106 222 L104 264 L92 264 Z" fill="#8C5920" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    <path d="M334 222 L348 222 L348 264 L336 264 Z" fill="#8C5920" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>

    <!-- Sweeping bentwood honey-cane backrest with genuine interlocking open-cane webbing -->
    <g id="{{id}}-backrest">
      <path d="M38 186 C32 76 78 28 220 28 C362 28 408 76 402 186 Z"
            fill="url(#{{id}}-rattan)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.6" stroke-linejoin="round"/>
      <g clip-path="url(#{{id}}-loveseat-web-clip)">
        <rect x="44" y="40" width="352" height="142" fill="url(#{{id}}-cane-web)"/>
        <rect x="44" y="40" width="352" height="142" fill="url(#{{id}}-back-shade)"/>
      </g>
      <path d="M52 178 C46 84 86 42 220 42 C354 42 394 84 388 178" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M44 182 C38 80 82 34 220 34 C358 34 402 80 396 182" fill="none" stroke="#FFE9B2" stroke-width="2.4" opacity="0.68"/>
    </g>

    <!-- Plump left embroidered feathery-fern pillow -->
    <g id="{{id}}-fern-pillow" transform="translate(64 78) rotate(-8)">
      <path d="M8 6 C44 -2 88 -2 120 6 C128 38 126 76 118 106 C86 113 44 113 8 106 C0 76 0 38 8 6 Z"
            fill="url(#{{id}}-cushion)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M12 12 C46 5 84 5 114 12" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.68"/>
      ${featheryFernFrond(34, 96, 56, 56, 94, 18, '#669634', '#86B646', '#3A5E1C', 20, 12)}
    </g>

    <!-- Plump right embroidered botanical-leaf pillow -->
    <g id="{{id}}-leaf-pillow" transform="translate(248 78) rotate(8)">
      <path d="M8 6 C44 -2 88 -2 120 6 C128 38 126 76 118 106 C86 113 44 113 8 106 C0 76 0 38 8 6 Z"
            fill="url(#{{id}}-cushion)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M12 12 C46 5 84 5 114 12" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.68"/>
      <path d="M62 96 C64 68 66 42 68 18" fill="none" stroke="#497024" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="translate(42 68) rotate(-38) scale(1.04)">${pointedLeafMarkup(30, 14.5, '#78A43E', '#355016')}</g>
      <g transform="translate(82 66) rotate(36) scale(1.04)">${pointedLeafMarkup(30, 14.5, '#6B9836', '#355016')}</g>
      <g transform="translate(46 44) rotate(-32) scale(0.94)">${pointedLeafMarkup(28, 13.5, '#8EB84C', '#355016')}</g>
      <g transform="translate(80 42) rotate(32) scale(0.94)">${pointedLeafMarkup(28, 13.5, '#7AA640', '#355016')}</g>
      <g transform="translate(65 22) rotate(0) scale(0.9)">${pointedLeafMarkup(26, 13, '#98C252', '#355016')}</g>
    </g>

    <!-- Plush boxed cream bench seat cushion -->
    <path d="M44 190 C46 174 70 170 220 170 C370 170 394 174 396 190 L396 214 C394 222 370 226 220 226 C70 226 46 222 44 214 Z"
          fill="url(#{{id}}-cushion)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M54 202 L386 202" stroke="#C9B490" stroke-width="1.7"/>
    <path d="M56 178 L384 178" stroke="#FFFFFF" stroke-width="2" opacity="0.68"/>

    <!-- Curved rolled bentwood rattan arms, lashed double seat rail & arched legs -->
    <g id="{{id}}-rattan-frame">
      <path d="M46 144 C14 140 10 166 28 202 L42 228 L58 228 L52 172 Z"
            fill="url(#{{id}}-rattan)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M394 144 C426 140 430 166 412 202 L398 228 L382 228 L388 172 Z"
            fill="url(#{{id}}-rattan)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="36" y="218" width="368" height="16" rx="7" fill="url(#{{id}}-rattan)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <line x1="44" y1="223" x2="396" y2="223" stroke="#FFF0C2" stroke-width="1.6" opacity="0.65"/>
      <path d="M50 264 C96 226 176 226 220 256 C264 226 344 226 390 264"
            fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M50 264 C96 226 176 226 220 256 C264 226 344 226 390 264"
            fill="none" stroke="url(#{{id}}-rattan)" stroke-width="6.8" stroke-linecap="round"/>
      <path d="M46 232 L62 232 L50 283 L36 283 Z" fill="url(#{{id}}-rattan)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M212 232 L228 232 L226 276 L214 276 Z" fill="url(#{{id}}-rattan)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M378 232 L394 232 L404 283 L390 283 Z" fill="url(#{{id}}-rattan)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="44" y="232" width="20" height="5" rx="2" fill="#A66D2A" stroke="${STORYBOOK_INK.wood}" stroke-width="1"/>
      <rect x="210" y="232" width="20" height="5" rx="2" fill="#A66D2A" stroke="${STORYBOOK_INK.wood}" stroke-width="1"/>
      <rect x="376" y="232" width="20" height="5" rx="2" fill="#A66D2A" stroke="${STORYBOOK_INK.wood}" stroke-width="1"/>
    </g>
  `;
}

function buildOrangeTreeBody(): string {
  const r = seededRng(5321);
  // Build organic irregular botanical canopy EXCLUSIVELY from overlapping pointed citrus leaves (NO solid oval ball!)
  const deepCols = ['#365F1E', '#416F24', '#2F551A', '#4A7A28'];
  const midCols = ['#5C8E2E', '#6B9E36', '#7AAD3E', '#538228'];
  const hiCols = ['#8CC044', '#A2D052', '#B4DC5E', '#7EB23E'];

  const canopyLeaves: string[] = [];

  // Layer 1: Deep forest-emerald inner foliage volume (organic scalloped clusters radiating from center)
  for (let i = 0; i < 34; i += 1) {
    const a = (i / 34) * Math.PI * 2 + (r() - 0.5) * 0.25;
    const rad = 22 + r() * 76;
    const lx = round2(190 + Math.cos(a) * rad * 1.28);
    const ly = round2(158 + Math.sin(a) * rad * 0.96);
    const rot = round2((a * 180) / Math.PI + (r() - 0.5) * 32);
    const sc = round2(1.18 + r() * 0.36);
    canopyLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(34, 17, deepCols[i % deepCols.length]!, '#213B10')}</g>`,
    );
  }

  // Layer 2: Rich mid-canopy emerald citrus leaves fanning densely outward around an irregular botanical silhouette
  for (let i = 0; i < 36; i += 1) {
    const a = (i / 36) * Math.PI * 2;
    const wobble = 0.88 + (i % 3 === 0 ? 0.18 : i % 3 === 1 ? -0.06 : 0.08);
    const rx = 114 * wobble;
    const ry = 88 * wobble;
    const lx = round2(190 + Math.cos(a) * rx);
    const ly = round2(156 + Math.sin(a) * ry);
    const rot = round2((a * 180) / Math.PI + (r() - 0.5) * 24);
    const sc = round2(1.06 + r() * 0.24);
    canopyLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(34, 16, midCols[i % midCols.length]!, '#294814')}</g>`,
    );
  }

  // Layer 3: Sunlit chartreuse-lime foreground & upper-crown citrus leaves catching morning light!
  const hiSpecs: ReadonlyArray<readonly [number, number, number, number]> = [
    [136, 76, -54, 1.18], [176, 56, -84, 1.2], [218, 62, -108, 1.18], [262, 86, -132, 1.16],
    [94, 108, -36, 1.16], [62, 152, -16, 1.16], [76, 202, 18, 1.14], [116, 238, 42, 1.12],
    [318, 146, -164, 1.16], [306, 198, 162, 1.14], [268, 236, 134, 1.12],
    [146, 126, -24, 1.12], [202, 114, 14, 1.14], [248, 136, 32, 1.1],
    [122, 174, -18, 1.1], [190, 168, 8, 1.12], [254, 184, 24, 1.1],
    [164, 212, -14, 1.08], [220, 214, 18, 1.08],
  ];
  hiSpecs.forEach(([lx, ly, rot, sc], i) => {
    canopyLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(32, 15, hiCols[i % hiCols.length]!, '#315416')}</g>`,
    );
  });

  // 10 plump sunlit ripe oranges nestled organically among the leaves
  const oranges: ReadonlyArray<readonly [number, number, number]> = [
    [186, 94, 19], [122, 132, 19.5], [246, 124, 18.5],
    [92, 184, 18.5], [170, 158, 20.5], [228, 178, 19.5],
    [284, 172, 19], [136, 214, 18.5], [250, 222, 18.5], [190, 236, 17.5],
  ];

  // 8 crisp white 5-petal orange blossoms
  const blossoms: ReadonlyArray<readonly [number, number, number, number]> = [
    [152, 108, 1.14, -12], [220, 88, 1.06, 18], [200, 136, 1.18, 6], [116, 168, 1.08, -22],
    [264, 150, 1.1, 24], [160, 198, 1.14, 10], [218, 212, 1.02, -14], [288, 204, 0.96, 28],
  ];

  return `
    <defs>
      ${paperToothPattern('{{id}}-clay-tooth', '#F6B888', '#6B2A12', 5309, 0.2, 0.18)}
      ${linGrad('{{id}}-terra', [[0, '#9E4C28'], [0.32, '#E68B56'], [0.68, '#C8693A'], [1, '#7D361A']], 0, 0, 1, 0.08)}
      ${linGrad('{{id}}-terra-rim', [[0, '#AC552E'], [0.32, '#F09862'], [0.7, '#CD6E3E'], [1, '#843A1C']], 0, 0, 1, 0.05)}
      ${radGrad('{{id}}-orange', [[0, '#FFE47A'], [0.34, '#FA9D24'], [0.76, '#DF6D12'], [1, '#A6420A']], 0.34, 0.3, 0.68)}
      ${linGrad('{{id}}-trunk', [[0, '#5A361C'], [0.44, '#926238'], [0.76, '#764B28'], [1, '#442612']], 0, 0, 1, 0)}
    </defs>

    <!-- Crisp tile contact shadow right at terracotta foot baseline (y=432 -> room y=679!) -->
    <ellipse cx="192" cy="432" rx="76" ry="11" fill="#2A1D12" opacity="0.38"/>

    <!-- Weathered Tuscan terracotta pot with rolled rim & mineral clay tooth -->
    <g id="{{id}}-terracotta-pot">
      <path d="M114 300 L270 300 L248 424 C228 434 156 434 136 424 Z"
            fill="url(#{{id}}-terra)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M114 300 L270 300 L248 424 C228 434 156 434 136 424 Z" fill="url(#{{id}}-clay-tooth)" opacity="0.72"/>
      <path d="M117 316 Q192 328 267 316 L265 328 Q192 340 119 328 Z" fill="#4A1E0C" opacity="0.28"/>
      <ellipse cx="192" cy="296" rx="79" ry="12.5" fill="#52321C" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="M104 292 L280 292 L274 316 C244 326 140 326 110 316 Z"
            fill="url(#{{id}}-terra-rim)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M114 298 C148 306 236 306 270 298" fill="none" stroke="#FBC296" stroke-width="2.2" opacity="0.7"/>
      <path d="M138 332 L152 418" stroke="#F8BA8C" stroke-width="3.4" stroke-linecap="round" opacity="0.28"/>
    </g>

    <!-- Gnarled woody branching citrus trunk & inner boughs -->
    <path d="M174 298 C180 264 178 232 156 198 L170 190 C184 212 188 226 192 230 C198 218 206 204 222 188 L236 198 C210 232 206 266 210 298 Z"
          fill="url(#{{id}}-trunk)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M184 292 C186 266 184 242 174 218" fill="none" stroke="#B68250" stroke-width="2" opacity="0.55" stroke-linecap="round"/>

    <!-- Organic 3-layer citrus leaf canopy (zero geometric oval ball!) -->
    <g id="{{id}}-canopy-leaves">
      ${canopyLeaves.join('')}
    </g>

    <!-- 10 radiant ripe oranges with dimpled citrus glow -->
    <g id="{{id}}-oranges">
      ${oranges
        .map(
          ([cx, cy, rad]) => `
        <circle cx="${cx + 2}" cy="${cy + 3}" r="${rad}" fill="#264010" opacity="0.26"/>
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="url(#{{id}}-orange)" stroke="#74340C" stroke-width="2"/>
        <ellipse cx="${round2(cx - rad * 0.3)}" cy="${round2(cy - rad * 0.34)}" rx="${round2(rad * 0.32)}" ry="${round2(rad * 0.22)}" transform="rotate(-26 ${round2(cx - rad * 0.3)} ${round2(cy - rad * 0.34)})" fill="#FFF7C8" opacity="0.78"/>
        <circle cx="${round2(cx + rad * 0.25)}" cy="${round2(cy + rad * 0.18)}" r="1.3" fill="#9E4208" opacity="0.45"/>
        <circle cx="${round2(cx + rad * 0.4)}" cy="${round2(cy - rad * 0.08)}" r="1.2" fill="#9E4208" opacity="0.4"/>
        <circle cx="${cx}" cy="${round2(cy - rad + 2.5)}" r="2.2" fill="#4B7222"/>`,
        )
        .join('')}
    </g>

    <!-- 8 crisp white 5-petal orange blossoms -->
    <g id="{{id}}-blossoms">
      ${blossoms.map(([cx, cy, sc, rot]) => citrusBlossomMarkup(cx, cy, sc, rot)).join('')}
    </g>
  `;
}

function buildPottedFernBody(): string {
  return `
    <defs>
      ${paperToothPattern('{{id}}-urn-tooth', '#F8C696', '#6A3214', 5347, 0.18, 0.16)}
      ${linGrad('{{id}}-urn', [[0, '#96502C'], [0.34, '#E8A468'], [0.7, '#C47742'], [1, '#7A3C1E']], 0, 0, 1, 0.12)}
      ${linGrad('{{id}}-urn-relief', [[0, '#C87C48'], [0.46, '#F4C08A'], [1, '#9E562E']], 0, 0, 1, 0)}
    </defs>

    <!-- Crisp tile contact shadow right at carved urn pedestal base (y=338 -> room y=694!) -->
    <ellipse cx="180" cy="339" rx="58" ry="10" fill="#1C2E24" opacity="0.38"/>

    <!-- LAYER 1: Deep lush back plumes (broad, dense, overlapping forest-emerald Boston fern!) -->
    <g id="{{id}}-fern-back">
      ${featheryFernFrond(180, 212, 96, 86, 18, 120, '#3C6A20', '#4A7B28', '#223E10', 28, 18)}
      ${featheryFernFrond(180, 212, 120, 56, 70, 28, '#447424', '#54862E', '#223E10', 28, 18)}
      ${featheryFernFrond(180, 212, 162, 46, 152, 10, '#427022', '#52842C', '#223E10', 27, 17)}
      ${featheryFernFrond(180, 212, 206, 48, 232, 14, '#447424', '#568830', '#223E10', 27, 17)}
      ${featheryFernFrond(180, 212, 246, 66, 304, 46, '#3E6E22', '#50802A', '#223E10', 28, 18)}
      ${featheryFernFrond(180, 212, 270, 100, 346, 126, '#3C6A20', '#4A7B28', '#223E10', 28, 18)}
      ${featheryFernFrond(180, 214, 72, 142, 8, 204, '#36601C', '#467426', '#20380E', 26, 16)}
      ${featheryFernFrond(180, 214, 288, 142, 352, 206, '#36601C', '#467426', '#20380E', 26, 16)}
    </g>

    <!-- LAYER 2: Vibrant sweeping mid-emerald plumes filling the entire arched dome -->
    <g id="{{id}}-fern-mid">
      ${featheryFernFrond(180, 214, 102, 106, 20, 164, '#5E922C', '#72A638', '#2C4C14', 28, 18)}
      ${featheryFernFrond(180, 214, 132, 74, 84, 52, '#6A9E34', '#80B440', '#2C4C14', 27, 17)}
      ${featheryFernFrond(180, 214, 184, 68, 196, 30, '#669A32', '#7CB03E', '#2C4C14', 26, 17)}
      ${featheryFernFrond(180, 214, 236, 78, 294, 66, '#6A9E34', '#80B440', '#2C4C14', 27, 17)}
      ${featheryFernFrond(180, 214, 266, 114, 344, 172, '#5E922C', '#72A638', '#2C4C14', 28, 18)}
      ${featheryFernFrond(180, 216, 90, 178, 16, 258, '#548628', '#689A32', '#284412', 25, 16)}
      ${featheryFernFrond(180, 216, 272, 178, 344, 260, '#548628', '#689A32', '#284412', 25, 16)}
    </g>

    <!-- Classical sculpted terracotta pedestal urn with carved acanthus leaf relief -->
    <g id="{{id}}-acanthus-urn">
      <ellipse cx="180" cy="332" rx="52" ry="11" fill="url(#{{id}}-urn)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <ellipse cx="180" cy="326" rx="44" ry="8.5" fill="url(#{{id}}-urn)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <path d="M144 324 C152 308 158 298 160 288 L200 288 C202 298 208 308 216 324 C198 330 162 330 144 324 Z"
            fill="url(#{{id}}-urn)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <ellipse cx="180" cy="290" rx="26" ry="5.5" fill="#DC985E" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
      <path d="M114 218 L246 218 C240 264 222 290 180 294 C138 290 120 264 114 218 Z"
            fill="url(#{{id}}-urn)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M114 218 L246 218 C240 264 222 290 180 294 C138 290 120 264 114 218 Z" fill="url(#{{id}}-urn-tooth)" opacity="0.65"/>
      <g fill="url(#{{id}}-urn-relief)" stroke="#6C3618" stroke-width="1.45" stroke-linejoin="round">
        <path d="M180 284 C166 268 162 248 180 230 C198 248 194 268 180 284 Z"/>
        <path d="M180 236 L180 278" stroke="#6C3618" stroke-width="1.1"/>
        <path d="M148 278 C132 262 128 242 142 228 C158 242 158 264 148 278 Z"/>
        <path d="M212 278 C202 264 202 242 218 228 C232 242 228 262 212 278 Z"/>
      </g>
      <path d="M106 206 L254 206 L248 224 C218 232 142 232 112 224 Z"
            fill="url(#{{id}}-urn)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M114 212 Q180 218 246 212" fill="none" stroke="#FCD2A4" stroke-width="2" opacity="0.68"/>
    </g>

    <!-- LAYER 3: Glowing sunlit golden-chartreuse foreground plumes arching & spilling over the carved urn! -->
    <g id="{{id}}-fern-front">
      ${featheryFernFrond(180, 214, 110, 142, 32, 206, '#96C842', '#B8E05C', '#385C16', 27, 17)}
      ${featheryFernFrond(180, 214, 142, 122, 98, 96, '#A6D44C', '#C6EA66', '#385C16', 25, 16)}
      ${featheryFernFrond(180, 214, 186, 114, 202, 78, '#AEDC54', '#CEF06E', '#385C16', 24, 16)}
      ${featheryFernFrond(180, 214, 226, 126, 274, 108, '#9ED048', '#C0E662', '#385C16', 25, 16)}
      ${featheryFernFrond(180, 214, 254, 148, 328, 214, '#96C842', '#B8E05C', '#385C16', 27, 17)}
      <!-- Graceful sunlit spilling plumes drooping cleanly across left & right urn shoulders -->
      ${featheryFernFrond(174, 216, 118, 208, 60, 294, '#9ED04A', '#C2E864', '#385C16', 23, 15)}
      ${featheryFernFrond(186, 216, 242, 208, 300, 294, '#9ED04A', '#C2E864', '#385C16', 23, 15)}
      ${featheryFernFrond(180, 216, 178, 238, 166, 272, '#B0DC56', '#D2F270', '#385C16', 17, 10)}
    </g>
  `;
}

function buildPlantStandBody(): string {
  // Lush fuller cascading ivy on top tier
  const topIvyLeaves: ReadonlyArray<readonly [number, number, number, number, string]> = [
    [78, 94, -42, 0.92, '#729E34'], [98, 80, -18, 0.98, '#98C448'], [120, 76, 6, 1.0, '#A8D254'],
    [142, 84, 28, 0.94, '#88B440'], [156, 98, 48, 0.88, '#6E9A32'],
    [66, 108, -58, 0.88, '#8AB642'], [92, 98, -10, 0.94, '#B0D85C'], [124, 98, 18, 0.92, '#96C248'],
    [148, 106, 36, 0.86, '#7CA83A'],
    [56, 126, -68, 0.8, '#82AE3E'], [48, 146, -52, 0.76, '#9CC64C'], [64, 140, -34, 0.74, '#7AA63A'],
    [54, 168, -42, 0.72, '#A4CE54'], [66, 188, -20, 0.68, '#88B440'], [58, 208, -32, 0.62, '#9AC44A'],
  ];

  // Fuller broad glossy tropical rosette on bottom tier
  const botLeaves: ReadonlyArray<readonly [number, number, number, number, string]> = [
    [62, 326, -58, 1.14, '#5C8A28'], [82, 312, -28, 1.2, '#7CAA3A'], [114, 304, 2, 1.22, '#98C44A'],
    [146, 314, 32, 1.18, '#7CA83A'], [168, 328, 60, 1.12, '#5A8626'],
    [74, 336, -36, 1.04, '#8EB844'], [108, 328, -8, 1.08, '#ACD458'], [142, 336, 28, 1.04, '#84B040'],
    [94, 318, -18, 1.0, '#A4CE52'], [134, 318, 20, 1.0, '#96C04A'],
  ];

  return `
    <defs>
      ${linGrad('{{id}}-iron', [[0, '#DDD0B6'], [0.46, '#FFFDF5'], [1, '#BFB094']], 0, 0, 1, 0)}
      ${linGrad('{{id}}-pot', [[0, '#9E4C28'], [0.38, '#E48A54'], [1, '#82381A']], 0, 0, 1, 0)}
      ${radGrad('{{id}}-delft', [[0, '#FFFDF8'], [0.6, '#F2E6D0'], [1, '#CEB99A']], 0.38, 0.3, 0.72)}
    </defs>

    <!-- Crisp tile contact shadows beneath curled wrought-iron feet (y=424 -> room y=718!) -->
    <ellipse cx="42" cy="424" rx="22" ry="5.5" fill="#2A1D12" opacity="0.34"/>
    <ellipse cx="188" cy="424" rx="22" ry="5.5" fill="#2A1D12" opacity="0.34"/>
    <ellipse cx="115" cy="420" rx="74" ry="8" fill="#2A1D12" opacity="0.16"/>

    <!-- Ornate cream-enamel Victorian wrought-iron scrollwork stand -->
    <g id="{{id}}-ironwork" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M36 420 L36 104 C36 58 68 42 115 42 C162 42 194 58 194 104 L194 420" stroke="${STORYBOOK_INK.wood}" stroke-width="10"/>
      <path d="M36 420 L36 104 C36 58 68 42 115 42 C162 42 194 58 194 104 L194 420" stroke="#FAF2E0" stroke-width="5.6"/>
      <path d="M88 44 C78 16 106 10 115 30 C124 10 152 16 142 44" stroke="${STORYBOOK_INK.wood}" stroke-width="8.5"/>
      <path d="M88 44 C78 16 106 10 115 30 C124 10 152 16 142 44" stroke="#FAF2E0" stroke-width="4.6"/>
      <path d="M56 76 C68 58 88 58 92 72 M174 76 C162 58 142 58 138 72" stroke="${STORYBOOK_INK.wood}" stroke-width="6"/>
      <path d="M56 76 C68 58 88 58 92 72 M174 76 C162 58 142 58 138 72" stroke="#FAF2E0" stroke-width="3"/>
      <path d="M36 420 C20 422 14 406 26 400 M194 420 C210 422 216 406 204 400" stroke="${STORYBOOK_INK.wood}" stroke-width="8"/>
      <path d="M36 420 C20 422 14 406 26 400 M194 420 C210 422 216 406 204 400" stroke="#FAF2E0" stroke-width="4.2"/>
      <path d="M38 172 C58 188 76 172 64 160 M192 172 C172 188 154 172 166 160" stroke="${STORYBOOK_INK.wood}" stroke-width="6"/>
      <path d="M38 172 C58 188 76 172 64 160 M192 172 C172 188 154 172 166 160" stroke="#FAF2E0" stroke-width="3"/>
      <path d="M38 286 C58 302 76 286 64 274 M192 286 C172 302 154 286 166 274" stroke="${STORYBOOK_INK.wood}" stroke-width="6"/>
      <path d="M38 286 C58 302 76 286 64 274 M192 286 C172 302 154 286 166 274" stroke="#FAF2E0" stroke-width="3"/>
      <path d="M38 400 C60 412 80 398 72 388 M192 400 C170 412 150 398 158 388" stroke="${STORYBOOK_INK.wood}" stroke-width="6"/>
      <path d="M38 400 C60 412 80 398 72 388 M192 400 C170 412 150 398 158 388" stroke="#FAF2E0" stroke-width="3"/>
    </g>

    <rect x="26" y="150" width="178" height="12" rx="5" fill="url(#{{id}}-iron)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    <rect x="22" y="264" width="186" height="12" rx="5" fill="url(#{{id}}-iron)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    <rect x="18" y="380" width="194" height="12" rx="5" fill="url(#{{id}}-iron)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>

    <!-- Top Tier: Lush cascading pothos/ivy in terracotta pot -->
    <g id="{{id}}-tier-top">
      <path d="M84 104 L146 104 L138 150 L92 150 Z" fill="url(#{{id}}-pot)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="80" y="98" width="70" height="9" rx="3" fill="url(#{{id}}-pot)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <path d="M84 108 C60 128 48 164 60 212" fill="none" stroke="#4D7222" stroke-width="2" stroke-linecap="round"/>
      ${topIvyLeaves.map(([x, y, rot, sc, col]) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(26, 14, col, '#355016')}</g>`).join('')}
    </g>

    <!-- Middle Tier: Abundant white daisies overflowing a hand-painted Delft bowl -->
    <g id="{{id}}-tier-mid">
      <g transform="translate(72 216) rotate(-36) scale(0.92)">${pointedLeafMarkup(26, 12, '#729C36', '#355016')}</g>
      <g transform="translate(158 216) rotate(36) scale(0.92)">${pointedLeafMarkup(26, 12, '#729C36', '#355016')}</g>
      <g transform="translate(96 200) rotate(-18) scale(0.86)">${pointedLeafMarkup(24, 12, '#8EB846', '#355016')}</g>
      <g transform="translate(134 200) rotate(18) scale(0.86)">${pointedLeafMarkup(24, 12, '#8EB846', '#355016')}</g>
      ${citrusBlossomMarkup(82, 210, 1.0, -14)}
      ${citrusBlossomMarkup(104, 196, 1.08, 8)}
      ${citrusBlossomMarkup(126, 196, 1.08, -8)}
      ${citrusBlossomMarkup(148, 210, 1.0, 22)}
      ${citrusBlossomMarkup(94, 218, 0.96, 16)}
      ${citrusBlossomMarkup(115, 212, 1.06, 4)}
      ${citrusBlossomMarkup(136, 218, 0.96, -18)}
      ${citrusBlossomMarkup(115, 224, 0.92, 12)}
      <path d="M82 224 L148 224 C150 246 138 262 115 264 C92 262 80 246 82 224 Z"
            fill="url(#{{id}}-delft)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="M83 227 Q115 234 147 227" fill="none" stroke="#4468A4" stroke-width="2.4"/>
      <!-- Delft botanical petals on bowl -->
      <path d="M115 236 C111 242 111 250 115 256 C119 250 119 242 115 236 Z" fill="#4E72B0"/>
      <path d="M100 240 C98 248 103 254 111 254 C109 246 105 242 100 240 Z" fill="#5B80C0"/>
      <path d="M130 240 C132 248 127 254 119 254 C121 246 125 242 130 240 Z" fill="#5B80C0"/>
      <circle cx="91" cy="244" r="3" fill="#4E72B0" opacity="0.82"/>
      <circle cx="139" cy="244" r="3" fill="#4E72B0" opacity="0.82"/>
    </g>

    <!-- Bottom Tier: Broad-leaved glossy conservatory plant in terracotta pot -->
    <g id="{{id}}-tier-bot">
      ${botLeaves.map(([x, y, rot, sc, col]) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(32, 15, col, '#314D16')}</g>`).join('')}
      <path d="M78 334 L152 334 L142 380 L88 380 Z" fill="url(#{{id}}-pot)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="74" y="328" width="82" height="10" rx="3" fill="url(#{{id}}-pot)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <line x1="80" y1="332" x2="150" y2="332" stroke="#F8BA8E" stroke-width="1.6" opacity="0.62"/>
    </g>
  `;
}

function buildHangingBasketBody(): string {
  const r = seededRng(5381);
  const vCols = ['#629028', '#7FAD3A', '#9EC94E', '#4F7A20', '#BBE062', '#89B842'];

  // Tightly-packed abundant dome of lush pothos & creeping-fig leaves overflowing rim (zero floating leaves!)
  const leafMarkup: string[] = [];
  for (let i = 0; i < 48; i += 1) {
    const a = (i / 48) * Math.PI * 2 + (r() - 0.5) * 0.16;
    const rad = 6 + r() * 48;
    const lx = round2(120 + Math.cos(a) * rad * 1.32);
    const ly = round2(154 + Math.sin(a) * rad * 0.44 - r() * 7);
    const rot = round2((a * 180) / Math.PI + (r() - 0.5) * 34);
    const sc = round2(0.86 + r() * 0.28);
    leafMarkup.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(28, 17, vCols[i % vCols.length]!, '#2E4A14')}</g>`,
    );
  }

  // 8 rich cascading vine trails draping abundantly below & around the woven wicker basket
  const trailSpecs: ReadonlyArray<readonly [number, number, number]> = [
    [38, 174, 92], [58, 184, 108], [80, 198, 86], [106, 206, 72],
    [134, 206, 74], [158, 198, 88], [180, 184, 106], [200, 174, 90],
  ];
  const stems: string[] = [];
  trailSpecs.forEach(([sx, sy, len], idx) => {
    const sway = (idx % 2 === 0 ? -1 : 1) * 11;
    stems.push(
      `<path d="M${sx} ${sy} Q${sx + sway} ${round2(sy + len * 0.5)} ${round2(sx - sway * 0.45)} ${round2(sy + len)}" fill="none" stroke="#456A1E" stroke-width="2.1" stroke-linecap="round"/>`,
    );
    for (let k = 1; k <= 6; k += 1) {
      const t = k / 6.2;
      const px = round2(sx + sway * Math.sin(t * Math.PI) * 0.55 + (r() - 0.5) * 8);
      const py = round2(sy + len * t);
      const rot = round2((k % 2 === 0 ? 38 : -38) + (r() - 0.5) * 24);
      leafMarkup.push(
        `<g transform="translate(${px} ${py}) rotate(${rot}) scale(${round2(0.8 - t * 0.24)})">${pointedLeafMarkup(24, 16, vCols[(idx + k) % vCols.length]!, '#2E4A14')}</g>`,
      );
    }
  });

  return `
    <defs>
      ${wovenWickerPattern('{{id}}-hbasket', 0.85)}
      ${linGrad('{{id}}-basket-shade', [[0, '#4E2A0C', 0.32], [0.35, '#4E2A0C', 0], [0.7, '#4E2A0C', 0.14], [1, '#4E2A0C', 0.42]], 0, 0, 1, 0.35)}
    </defs>

    <g id="{{id}}-hanging-basket">
      <!-- Brass ceiling anchor ring (y=14) & interlocking forged brass hanging chains -->
      <circle cx="120" cy="14" r="9.5" fill="none" stroke="#5A3410" stroke-width="5.2"/>
      <circle cx="120" cy="14" r="9.5" fill="none" stroke="#F4CF74" stroke-width="2.5"/>
      ${brassChainMarkup(115, 22, 64, 156, 12)}
      ${brassChainMarkup(125, 22, 176, 156, 12)}

      <!-- Hemispherical woven wicker hanging basket with authentic interlocking weave -->
      <path d="M52 158 L188 158 C180 206 156 226 120 226 C84 226 60 206 52 158 Z"
            fill="url(#{{id}}-hbasket)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M52 158 L188 158 C180 206 156 226 120 226 C84 226 60 206 52 158 Z"
            fill="url(#{{id}}-basket-shade)"/>
      <path d="M56 174 Q120 186 184 174 M64 192 Q120 204 176 192 M76 208 Q120 218 164 208"
            fill="none" stroke="#5B3412" stroke-width="1.6" opacity="0.65"/>

      <!-- Shaded foliage crown base, trailing vine stems & overflowing sunlit foliage -->
      <ellipse cx="120" cy="154" rx="68" ry="23" fill="#3A621A"/>
      ${stems.join('')}
      ${leafMarkup.join('')}
    </g>
  `;
}

// ============================================================================
// Conservatory Asset Definitions (14 exact contract IDs)
// ============================================================================

const conservatoryShell: SvgAssetDef = {
  id: 'conservatory-shell',
  name: 'Conservatory glasshouse shell',
  ariaLabel: 'Victorian gabled conservatory glazing reflections and floor junction shadow',
  viewBox: ROOM_VIEWBOX,
  anchor: { x: 500, y: 400 },
  group: 'room-shell',
  body: buildConservatoryShellBody(),
};

const conservatoryShellOverlay: SvgAssetDef = {
  id: 'conservatory-shell-overlay',
  name: 'Conservatory gabled oak frame',
  ariaLabel: 'Carved honey-oak gabled conservatory arch frame topped with a turned brass-oak finial',
  viewBox: ROOM_VIEWBOX,
  anchor: { x: 500, y: 400 },
  group: 'room-support',
  body: buildConservatoryOverlayBody(),
};

const conservatoryGlazingJade: SvgAssetDef = {
  id: 'conservatory-glazing-jade',
  name: 'Pale jade glasshouse',
  ariaLabel: 'Sunlit Victorian conservatory glazing with pale sage-jade ironwork ribs, sunburst fanlight, and lush garden foliage outside',
  viewBox: '0 0 912 608',
  anchor: { x: 456, y: 304 },
  group: 'room-support',
  body: buildGlasshouseWallBody('jade'),
};

const conservatoryGlazingEmerald: SvgAssetDef = {
  id: 'conservatory-glazing-emerald',
  name: 'Dark emerald glasshouse',
  ariaLabel: 'Lush Victorian fern-house conservatory glazing with dark emerald green ironwork ribs, sunburst fanlight, and sunlit garden foliage outside',
  viewBox: '0 0 912 608',
  anchor: { x: 456, y: 304 },
  group: 'room-support',
  body: buildGlasshouseWallBody('emerald'),
};

const conservatoryFloorChecked: SvgAssetDef = {
  id: 'conservatory-floor-checked',
  name: 'Checked conservatory tiles',
  ariaLabel: 'Perspective checkerboard floor of warm cream travertine and dusty jade-slate tiles with morning sunlight',
  viewBox: '0 0 912 164',
  anchor: { x: 456, y: 82 },
  group: 'room-support',
  body: buildCheckedFloorBody(),
};

const conservatoryFloorMosaic: SvgAssetDef = {
  id: 'conservatory-floor-mosaic',
  name: 'Botanical mosaic floor',
  ariaLabel: 'Victorian emerald and cream mosaic tile floor with a central eight-leaf botanical medallion',
  viewBox: '0 0 912 164',
  anchor: { x: 456, y: 82 },
  group: 'room-support',
  body: buildMosaicFloorBody(),
};

const conservatoryAccentSunbeams: SvgAssetDef = {
  id: 'conservatory-accent-sunbeams',
  name: 'Morning glasshouse light',
  ariaLabel: 'Gentle warm morning sunbeams and sunlit dust motes shining across the glasshouse conservatory',
  viewBox: '0 0 912 630',
  anchor: { x: 456, y: 315 },
  group: 'room-support',
  body: buildAccentSunbeamsBody(),
};

const conservatoryAccentFernhouse: SvgAssetDef = {
  id: 'conservatory-accent-fernhouse',
  name: 'Fern house foliage and watering can',
  ariaLabel: 'Lush background conservatory foliage, right hanging vine basket, and vintage pale-blue metal watering can',
  viewBox: '0 0 912 630',
  anchor: { x: 456, y: 315 },
  group: 'room-support',
  body: buildAccentFernhouseBody(),
};

const conservatorySeatA: SvgAssetDef = {
  id: 'conservatory-seat-a',
  name: 'Wicker chair',
  ariaLabel: 'Honey-woven Victorian wicker armchair with interlocking reed weave, orange-blossom pillow, and fringed knit throw',
  viewBox: '0 0 320 330',
  anchor: { x: 160, y: 316 },
  subAnchorKey: 'chair',
  group: 'room-pair',
  body: buildWickerChairBody(),
};

const conservatorySeatB: SvgAssetDef = {
  id: 'conservatory-seat-b',
  name: 'Cane loveseat',
  ariaLabel: 'Honey-rattan Victorian cane loveseat with interlocking open-cane back webbing and two embroidered botanical pillows',
  viewBox: '0 0 440 296',
  anchor: { x: 220, y: 284 },
  subAnchorKey: 'loveseat',
  group: 'room-pair',
  body: buildCaneLoveseatBody(),
};

const conservatoryPlanterA: SvgAssetDef = {
  id: 'conservatory-planter-a',
  name: 'Orange tree',
  ariaLabel: 'Potted dwarf citrus orange tree in a weathered terracotta pot bursting with bright oranges and white blossoms',
  viewBox: '0 0 380 446',
  anchor: { x: 192, y: 432 },
  subAnchorKey: 'tree',
  group: 'room-pair',
  body: buildOrangeTreeBody(),
};

const conservatoryPlanterB: SvgAssetDef = {
  id: 'conservatory-planter-b',
  name: 'Potted fern',
  ariaLabel: 'Abundant arching feathery Boston fern spilling from a sculpted terracotta urn with carved acanthus leaf relief',
  viewBox: '0 0 360 352',
  anchor: { x: 180, y: 338 },
  subAnchorKey: 'fern',
  group: 'room-pair',
  body: buildPottedFernBody(),
};

const conservatoryGardenDisplayA: SvgAssetDef = {
  id: 'conservatory-garden-display-a',
  name: 'Plant stand',
  ariaLabel: 'Three-tier cream wrought-iron scrollwork Victorian plant stand holding trailing ivy, Delft daisies, and potted foliage',
  viewBox: '0 0 230 440',
  anchor: { x: 115, y: 424 },
  subAnchorKey: 'ground',
  group: 'room-pair',
  body: buildPlantStandBody(),
};

const conservatoryGardenDisplayB: SvgAssetDef = {
  id: 'conservatory-garden-display-b',
  name: 'Hanging basket',
  ariaLabel: 'Woven wicker hanging plant basket suspended by forged brass chains and overflowing with cascading sunlit vines',
  viewBox: '0 0 240 302',
  anchor: { x: 120, y: 14 },
  subAnchorKey: 'ceiling',
  group: 'room-pair',
  body: buildHangingBasketBody(),
};

export const conservatoryArt: RoomArtDefinition = {
  roomId: 'conservatory',
  name: 'Conservatory',
  storey: 5,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['Orange Blossom', 'Fern House'],
  shell: conservatoryShell,
  shellOverlay: conservatoryShellOverlay,
  supportingAssets: [
    conservatoryGlazingJade,
    conservatoryGlazingEmerald,
    conservatoryFloorChecked,
    conservatoryFloorMosaic,
    conservatoryAccentSunbeams,
    conservatoryAccentFernhouse,
  ],
  pairAssets: [
    conservatorySeatA,
    conservatorySeatB,
    conservatoryPlanterA,
    conservatoryPlanterB,
    conservatoryGardenDisplayA,
    conservatoryGardenDisplayB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Glasshouse frame',
      slotType: 'wallpaper',
      x: 44,
      y: 32,
      width: 912,
      height: 608,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 500, y: 176 },
    },
    {
      slotId: 'floor',
      label: 'Conservatory tiles',
      slotType: 'floor',
      x: 44,
      y: 598,
      width: 912,
      height: 164,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 486, y: 716 },
    },
    {
      slotId: 'accent',
      label: 'Conservatory greenery',
      slotType: 'ambient',
      x: 44,
      y: 88,
      width: 912,
      height: 630,
      zIndex: 42,
      editable: true,
      hotspot: { x: 846, y: 238 },
    },
    {
      slotId: 'planter',
      label: 'Featured tree or fern',
      slotType: 'plant',
      x: 266,
      y: 244,
      width: 376,
      height: 444,
      zIndex: 52,
      subAnchors: {
        tree: { x: 266, y: 244, width: 376, height: 444, zIndex: 52 },
        fern: { x: 44, y: 364, width: 348, height: 340, zIndex: 52 },
      },
      editable: true,
      acceptsSharedTypes: ['plant'],
      hotspot: { x: 386, y: 458 },
    },
    {
      slotId: 'seat',
      label: 'Conservatory seating',
      slotType: 'seat',
      x: 540,
      y: 404,
      width: 336,
      height: 318,
      zIndex: 56,
      subAnchors: {
        chair: { x: 582, y: 404, width: 304, height: 318, zIndex: 56 },
        loveseat: { x: 362, y: 416, width: 422, height: 284, zIndex: 56 },
      },
      editable: true,
      acceptsSharedTypes: ['seat'],
      hotspot: { x: 702, y: 544 },
    },
    {
      slotId: 'garden-display',
      label: 'Plant display',
      slotType: 'plant',
      x: 78,
      y: 286,
      width: 220,
      height: 438,
      zIndex: 62,
      subAnchors: {
        ground: { x: 78, y: 286, width: 220, height: 438, zIndex: 62 },
        ceiling: { x: 136, y: 88, width: 236, height: 298, zIndex: 66 },
      },
      editable: true,
      hotspot: { x: 172, y: 426 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'conservatory-seat-a',
      slotId: 'seat',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      crossRoomCompatible: true,
      stripOrder: 1,
    },
    {
      assetId: 'conservatory-seat-b',
      slotId: 'seat',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
      crossRoomCompatible: true,
      stripOrder: 2,
    },
    {
      assetId: 'conservatory-planter-a',
      slotId: 'planter',
      slotType: 'plant',
      category: 'plants',
      tier: 'Standard',
      starter: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'conservatory-planter-b',
      slotId: 'planter',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'conservatory-garden-display-a',
      slotId: 'garden-display',
      slotType: 'plant',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      stripOrder: 5,
    },
    {
      assetId: 'conservatory-garden-display-b',
      slotId: 'garden-display',
      slotType: 'plant',
      category: 'plants',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
      stripOrder: 6,
    },
    {
      assetId: 'conservatory-glazing-jade',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
    },
    {
      assetId: 'conservatory-glazing-emerald',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
    {
      assetId: 'conservatory-floor-checked',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'conservatory-floor-mosaic',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Luxury',
      starter: false,
      collections: ['Fairy Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'conservatory-accent-sunbeams',
      slotId: 'accent',
      slotType: 'ambient',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'conservatory-accent-fernhouse',
      slotId: 'accent',
      slotType: 'ambient',
      category: 'plants',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
  ],
  lookA: {
    wallpaper: 'conservatory-glazing-jade',
    floor: 'conservatory-floor-checked',
    accent: 'conservatory-accent-sunbeams',
    planter: 'conservatory-planter-a',
    seat: 'conservatory-seat-a',
    'garden-display': 'conservatory-garden-display-a',
  },
  lookB: {
    wallpaper: 'conservatory-glazing-emerald',
    floor: 'conservatory-floor-mosaic',
    accent: 'conservatory-accent-fernhouse',
    planter: 'conservatory-planter-b',
    seat: 'conservatory-seat-b',
    'garden-display': 'conservatory-garden-display-b',
  },
  starterLayout: {
    wallpaper: 'conservatory-glazing-jade',
    floor: 'conservatory-floor-checked',
    accent: 'conservatory-accent-sunbeams',
    planter: 'conservatory-planter-a',
    seat: 'conservatory-seat-a',
    'garden-display': 'conservatory-garden-display-a',
  },
};
