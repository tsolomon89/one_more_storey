import {
  STORYBOOK_INK,
  contactShadowEllipse,
  handDrawnStarPath,
  linGrad,
  paperToothPattern,
  radGrad,
  round2,
  seededRng,
  sparkleGlintPath,
  storybookRoomFrameMarkup,
  woodGrainPatterns,
  woodGradients,
} from '../storybook';
import type { RoomArtDefinition, SvgAssetDef } from '../types';

const CLOUD_INK_COOL = '#6E5F8F';
const CLOUD_INK_WARM = '#A0604B';
const GOLD_INK = '#8C5214';

/**
 * Coprime soft-wool / coloured-pencil shading tooth for puffy clouds, plush quilts, and pom-poms.
 */
function cloudPlushPattern(
  id: string,
  lightColor: string,
  darkColor: string,
  seed: number,
  lightOp = 0.24,
  darkOp = 0.19,
): string {
  const r = seededRng(seed);
  const w = 47;
  const h = 41;
  const lightMarks: string[] = [];
  const darkMarks: string[] = [];
  for (let i = 0; i < 128; i += 1) {
    const x = round2(r() * w);
    const y = round2(r() * h);
    const ang = r() * Math.PI * 2;
    const len = 1.0 + r() * 2.0;
    const dx = round2(Math.cos(ang) * len);
    const dy = round2(Math.sin(ang) * len);
    const seg = `M${x} ${y}l${dx} ${dy}`;
    if (i % 2 === 0) lightMarks.push(seg);
    else darkMarks.push(seg);
  }
  const wisps: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    const x = round2(3 + r() * (w - 6));
    const y = round2(3 + r() * (h - 6));
    const rx = round2(2.2 + r() * 3.1);
    const ry = round2(1.3 + r() * 2.0);
    wisps.push(`M${round2(x - rx)} ${y} Q${x} ${round2(y - ry)} ${round2(x + rx)} ${y}`);
  }
  return `
  <pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
    <path d="${lightMarks.join('')}" fill="none" stroke="${lightColor}" stroke-width="0.85" opacity="${lightOp}" stroke-linecap="round"/>
    <path d="${darkMarks.join('')}" fill="none" stroke="${darkColor}" stroke-width="0.78" opacity="${darkOp}" stroke-linecap="round"/>
    <path d="${wisps.join(' ')}" fill="none" stroke="${lightColor}" stroke-width="0.75" opacity="${round2(lightOp * 0.72)}" stroke-linecap="round"/>
  </pattern>`;
}

/**
 * Generates a fuzzy scalloped woollen pom-pom silhouette path centered at (cx, cy).
 */
function fuzzyPomPomPath(cx: number, cy: number, rx: number, ry: number, lobes = 12, seed = 1): string {
  const pts: string[] = [];
  for (let i = 0; i < lobes; i += 1) {
    const a0 = (i / lobes) * Math.PI * 2;
    const aMid = ((i + 0.5) / lobes) * Math.PI * 2;
    const a1 = ((i + 1) / lobes) * Math.PI * 2;
    const wobble = 1 + Math.sin(i * 3.7 + seed) * 0.06;
    const x0 = cx + Math.cos(a0) * rx * 0.91;
    const y0 = cy + Math.sin(a0) * ry * 0.91;
    const xC = cx + Math.cos(aMid) * rx * 1.13 * wobble;
    const yC = cy + Math.sin(aMid) * ry * 1.13 * wobble;
    const x1 = cx + Math.cos(a1) * rx * 0.91;
    const y1 = cy + Math.sin(a1) * ry * 0.91;
    if (i === 0) pts.push(`M${round2(x0)} ${round2(y0)}`);
    pts.push(`Q${round2(xC)} ${round2(yC)} ${round2(x1)} ${round2(y1)}`);
  }
  return `${pts.join(' ')} Z`;
}

/**
 * Renders a crisp storybook 5-point golden star.
 */
function storybookStar(
  cx: number,
  cy: number,
  rOuter: number,
  rotDeg = 0,
  fill = '#FCE482',
  stroke = '#B97B22',
  strokeWidth = 1.0,
): string {
  const d = handDrawnStarPath(cx, cy, rOuter, rOuter * 0.46, rotDeg);
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
}

/* ============================================================================
 * 1. Architectural Shell & Carved Honey-Oak Cutaway Frame
 * ============================================================================ */

const cloudBedroomShell: SvgAssetDef = {
  id: 'cloud-bedroom-shell',
  name: 'Cloud bedroom architecture',
  ariaLabel:
    'Dreamy arched bedroom architecture with a right-hand carved honey-oak arched sky window and brass ceiling mobile hook',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 503)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C8', '#6B3412', 509, 0.14, 0.12)}
    ${linGrad('{{id}}-glass-sheen', [[0, '#FFFFFF', 0.24], [0.42, '#FFF8DF', 0.08], [1, '#FFFFFF', 0]], 0, 0, 1, 1)}
    ${linGrad('{{id}}-recess-sh', [[0, '#4A240E', 0.34], [0.55, '#5D2E12', 0.12], [1, '#5D2E12', 0]], 0, 0, 1, 0)}
    ${linGrad('{{id}}-brass', [[0, '#FFF6C8'], [0.4, '#F2C55A'], [0.85, '#B8781F'], [1, '#7D4B10']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-wall-depth', [[0, '#2B1F42', 0.18], [0.14, '#2B1F42', 0], [0.88, '#2B1F42', 0], [1, '#2B1F42', 0.12]], 0, 0, 0, 1)}
    <clipPath id="{{id}}-win-pane">
      <path d="M 740 492 L 740 314 C 740 258 768 236 806 236 C 844 236 874 258 874 314 L 874 492 Z"/>
    </clipPath>
  </defs>

  <g id="{{id}}-room-depth" pointer-events="none">
    <rect x="44" y="48" width="912" height="568" fill="url(#{{id}}-wall-depth)"/>
  </g>

  <!-- Central ceiling brass mobile rosette tucked cleanly beneath carved oak arch crest -->
  <g id="{{id}}-ceiling-mount" stroke="${STORYBOOK_INK.wood}" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="500" cy="74" rx="18" ry="6.5" fill="url(#{{id}}-brass)" stroke-width="1.8"/>
    <circle cx="500" cy="80" r="5" fill="#FCE07A" stroke-width="1.6"/>
  </g>

  <!-- Right-hand sunlit/starlit arched leaded honey-oak window (transparent glass lets active sky show through) -->
  <g id="{{id}}-arched-window" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle wall shadow cast beside & below window casing -->
    <path d="M 714 504 L 714 312 C 714 244 752 216 806 216 C 860 216 898 244 898 312 L 898 504 Z"
          fill="#3B232E" opacity="0.18" transform="translate(-4 6)"/>

    <!-- Recessed interior oak jamb reveal -->
    <path d="M 730 496 L 730 314 C 730 250 762 226 806 226 C 850 226 884 250 884 314 L 884 496 L 872 496 L 872 314 C 872 258 844 236 806 236 C 768 236 740 258 740 314 L 740 496 Z"
          fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>

    <!-- Transparent glass highlights & inner bevel shadow (preserves sky clouds & stars behind glass) -->
    <g clip-path="url(#{{id}}-win-pane)">
      <rect x="738" y="234" width="138" height="260" fill="url(#{{id}}-glass-sheen)"/>
      <path d="M 740 236 L 758 236 L 758 492 L 740 492 Z" fill="url(#{{id}}-recess-sh)"/>
      <path d="M 750 278 L 866 364" stroke="#FFFFFF" stroke-width="10" opacity="0.12"/>
      <path d="M 748 316 L 832 378" stroke="#FFFFFF" stroke-width="4.5" opacity="0.1"/>
      <path d="M 762 420 L 856 486" stroke="#FFF9E0" stroke-width="6.5" opacity="0.09"/>
    </g>

    <!-- Warm oak leaded muntin crossbars (2 columns x 3 rows matching 05-Cloud-Bedroom.png) -->
    <g id="{{id}}-muntins" stroke="${STORYBOOK_INK.wood}" stroke-width="1.55">
      <rect x="802" y="236" width="8.5" height="256" fill="url(#{{id}}-wood-v)"/>
      <rect x="802" y="236" width="8.5" height="256" fill="url(#{{id}}-wg-v)" opacity="0.52" stroke="none"/>
      <line x1="804.5" y1="240" x2="804.5" y2="490" stroke="#FCEAB8" stroke-width="1.1" opacity="0.68"/>

      <rect x="738" y="330" width="138" height="8.5" fill="url(#{{id}}-wood-h)"/>
      <rect x="738" y="330" width="138" height="8.5" fill="url(#{{id}}-wg-h)" opacity="0.52" stroke="none"/>
      <line x1="742" y1="332.5" x2="872" y2="332.5" stroke="#FCEAB8" stroke-width="1.1" opacity="0.72"/>

      <rect x="738" y="410" width="138" height="8.5" fill="url(#{{id}}-wood-h)"/>
      <rect x="738" y="410" width="138" height="8.5" fill="url(#{{id}}-wg-h)" opacity="0.52" stroke="none"/>
      <line x1="742" y1="412.5" x2="872" y2="412.5" stroke="#FCEAB8" stroke-width="1.1" opacity="0.72"/>
    </g>

    <!-- Outer carved arched oak window casing -->
    <path d="M 718 498 L 718 312 C 718 242 756 216 806 216 C 856 216 894 242 894 312 L 894 498 L 874 498 L 874 314 C 874 256 844 236 806 236 C 768 236 740 256 740 314 L 740 498 Z"
          fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
    <path d="M 718 498 L 718 312 C 718 242 756 216 806 216 C 856 216 894 242 894 312 L 894 498 L 874 498 L 874 314 C 874 256 844 236 806 236 C 768 236 740 256 740 314 L 740 498 Z"
          fill="url(#{{id}}-wg-v)" opacity="0.52" stroke="none"/>
    <path d="M 718 498 L 718 312 C 718 242 756 216 806 216 C 856 216 894 242 894 312 L 894 498 L 874 498 L 874 314 C 874 256 844 236 806 236 C 768 236 740 256 740 314 L 740 498 Z"
          fill="url(#{{id}}-tooth)" opacity="0.58" stroke="none"/>
    <!-- Inner carved casing bead & sunlit rim -->
    <path d="M 728 492 L 728 314 C 728 250 762 225 806 225 C 850 225 884 250 884 314 L 884 492"
          fill="none" stroke="#FCE7B4" stroke-width="1.35" opacity="0.68"/>
    <path d="M 734 492 L 734 314 C 734 254 765 231 806 231 C 847 231 878 254 878 314 L 878 492"
          fill="none" stroke="${STORYBOOK_INK.woodSoft}" stroke-width="1.15" opacity="0.62"/>

    <!-- Moulded honey-oak window sill -->
    <rect x="708" y="492" width="194" height="14" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
    <rect x="708" y="492" width="194" height="14" rx="4" fill="url(#{{id}}-wg-h)" opacity="0.55" stroke="none"/>
    <line x1="714" y1="496.5" x2="896" y2="496.5" stroke="#FFF2C8" stroke-width="1.5" opacity="0.78"/>
    <rect x="716" y="505" width="178" height="8" rx="2.5" fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
  </g>`,
};

const cloudBedroomOverlay: SvgAssetDef = {
  id: 'cloud-bedroom-frame-overlay',
  name: 'Cloud bedroom carved oak frame',
  ariaLabel:
    'Carved honey-oak cutaway frame around the cloud bedroom with botanical scrolls and seamless floor corners',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}', { floorCornerTone: '#8C6B63' }),
};

/* ============================================================================
 * 2. Pair 1: Cloud Beds (shared footprint & pillow perch; zero baked pillow!)
 *    Individually shaded multi-puff clouds + deep flowing scalloped blanket folds.
 * ============================================================================ */

const cloudBedroomBedA: SvgAssetDef = {
  id: 'cloud-bedroom-bed-a',
  name: 'Lilac cloud bed',
  ariaLabel:
    'Plush cotton-soft white-and-lavender cloud bed with a quilted lilac duvet and starry periwinkle throw blanket',
  viewBox: '0 0 760 400',
  anchor: { x: 380, y: 378 },
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-puff-hi', [[0, '#FFFDF9'], [0.42, '#F7F3FC'], [0.76, '#D6CEEA'], [1, '#A99ECC']], 0.42, 0.22, 0.74)}
    ${radGrad('{{id}}-puff-mid', [[0, '#FFFDFB'], [0.4, '#EFEAF8'], [0.74, '#C8BFE2'], [1, '#968AC0']], 0.44, 0.24, 0.76)}
    ${radGrad('{{id}}-puff-deep', [[0, '#F8F5FD'], [0.46, '#DCD4EE'], [0.8, '#B4A9D4'], [1, '#887CB2']], 0.45, 0.26, 0.76)}
    ${radGrad('{{id}}-perch-sh', [[0, '#7D70A8', 0.56], [0.58, '#9D92C6', 0.22], [1, '#9D92C6', 0]], 0.5, 0.65, 0.56)}
    ${linGrad('{{id}}-lilac-quilt', [[0, '#DFCFF6'], [0.34, '#BD9FE4'], [0.74, '#9577C4'], [1, '#7155A2']], 0.08, 0, 0.92, 0.86)}
    ${linGrad('{{id}}-blue-throw', [[0, '#BACAF4'], [0.4, '#8FA5E0'], [0.82, '#6A82C4'], [1, '#4C62A4']], 0.08, 0, 0.92, 0.86)}
    ${radGrad('{{id}}-floor-sh', [[0, '#3C2D5A', 0.36], [0.65, '#4A3A6B', 0.16], [1, '#4A3A6B', 0]], 0.5, 0.5, 0.5)}
    ${cloudPlushPattern('{{id}}-wool', '#FFFBF5', '#887DB2', 521, 0.3, 0.24)}
    ${paperToothPattern('{{id}}-linen', '#F2E8FF', '#5C4884', 523, 0.2, 0.18)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Grounded soft lavender-umber contact shadow beneath front cloud puffs -->
    <g id="{{id}}-shadow">
      <ellipse cx="222" cy="380" rx="174" ry="11" fill="url(#{{id}}-floor-sh)" opacity="0.34"/>
      <ellipse cx="516" cy="362" rx="232" ry="11" fill="url(#{{id}}-floor-sh)" opacity="0.34"/>
    </g>

    <!-- Back sculpted billowing cloud headboard with individual shaded cotton-wool lobes -->
    <g id="{{id}}-back-clouds">
      <path d="M 56 246 C 24 210 28 148 70 130 C 74 80 118 48 166 54 C 196 10 286 4 334 42 C 382 38 432 68 448 112 C 494 108 538 134 552 174 C 588 170 622 196 626 232 L 606 276 L 70 276 Z"
            fill="url(#{{id}}-puff-hi)" stroke="${CLOUD_INK_COOL}" stroke-width="2.1"/>
      <ellipse cx="258" cy="78" rx="82" ry="56" fill="url(#{{id}}-puff-hi)" opacity="0.88"/>
      <ellipse cx="386" cy="114" rx="68" ry="50" fill="url(#{{id}}-puff-hi)" opacity="0.84"/>
      <ellipse cx="140" cy="118" rx="62" ry="48" fill="url(#{{id}}-puff-mid)" opacity="0.72"/>
      <ellipse cx="496" cy="166" rx="58" ry="42" fill="url(#{{id}}-puff-mid)" opacity="0.78"/>
      <path d="M 56 246 C 24 210 28 148 70 130 C 74 80 118 48 166 54 C 196 10 286 4 334 42 C 382 38 432 68 448 112 C 494 108 538 134 552 174 C 588 170 622 196 626 232 L 606 276 L 70 276 Z"
            fill="url(#{{id}}-wool)" opacity="0.94" stroke="none"/>
      <path d="M 186 38 C 224 12 288 12 326 44" fill="none" stroke="#FFFDF6" stroke-width="4.6" opacity="0.86"/>
      <path d="M 344 50 C 384 46 424 70 440 106" fill="none" stroke="#FFFDF6" stroke-width="3.4" opacity="0.76"/>
      <path d="M 452 118 C 490 116 528 136 544 168" fill="none" stroke="#FFFDF6" stroke-width="2.8" opacity="0.7"/>
      <path d="M 86 130 C 114 108 158 112 184 138" fill="none" stroke="#9B90BE" stroke-width="2.1" opacity="0.72"/>
      <path d="M 330 58 C 352 78 362 112 360 142" fill="none" stroke="#A69BC8" stroke-width="2.0" opacity="0.68"/>
      <!-- Soft left-rear cloud bolster hugging pillow perch -->
      <path d="M 46 264 C 20 226 32 168 78 156 C 118 146 162 168 172 210 L 152 274 Z"
            fill="url(#{{id}}-puff-mid)" stroke="${CLOUD_INK_COOL}" stroke-width="2.0"/>
      <path d="M 46 264 C 20 226 32 168 78 156 C 118 146 162 168 172 210 L 152 274 Z"
            fill="url(#{{id}}-wool)" opacity="0.9" stroke="none"/>
      <path d="M 62 176 C 90 158 132 162 154 190" fill="none" stroke="#FFFDF6" stroke-width="3.4" opacity="0.78"/>
      <ellipse cx="292" cy="202" rx="116" ry="44" fill="url(#{{id}}-perch-sh)"/>
    </g>

    <!-- Plush lilac quilted duvet & starry cornflower throw blanket -->
    <g id="{{id}}-bedding">
      <path d="M 146 242 C 218 180 412 162 566 188 C 628 200 672 228 686 272 L 632 326 L 172 326 L 128 282 Z"
            fill="url(#{{id}}-lilac-quilt)" stroke="${CLOUD_INK_COOL}" stroke-width="2.1"/>
      <path d="M 146 242 C 218 180 412 162 566 188 C 628 200 672 228 686 272 L 632 326 L 172 326 L 128 282 Z"
            fill="url(#{{id}}-linen)" opacity="0.76" stroke="none"/>
      <path d="M 188 218 C 274 182 386 174 478 186" fill="none" stroke="#F0E6FF" stroke-width="3.8" opacity="0.72"/>
      <path d="M 184 244 C 262 206 360 196 452 206" fill="none" stroke="#E8DCFC" stroke-width="1.8" stroke-dasharray="6 4" opacity="0.74"/>
      <path d="M 214 270 C 288 232 374 222 454 232" fill="none" stroke="#7658A6" stroke-width="1.8" opacity="0.58"/>
      <path d="M 248 296 C 310 260 380 248 442 258" fill="none" stroke="#7658A6" stroke-width="1.6" opacity="0.52"/>
      ${storybookStar(258, 228, 5.6, -10)}
      ${storybookStar(342, 212, 5.0, 12)}
      ${storybookStar(306, 260, 5.2, -6)}
      <g fill="#FFF2B4" opacity="0.86">
        <circle cx="228" cy="238" r="2.1"/><circle cx="298" cy="218" r="1.9"/><circle cx="372" cy="210" r="2.0"/>
        <circle cx="272" cy="268" r="1.8"/><circle cx="340" cy="244" r="2.0"/>
      </g>

      <!-- Cornflower-blue starry folded throw blanket draped across right half of bed -->
      <path d="M 346 312 C 366 234 466 180 588 186 C 640 190 678 218 690 264 L 634 322 L 342 322 Z"
            fill="url(#{{id}}-blue-throw)" stroke="#4C5B92" stroke-width="2.1"/>
      <path d="M 346 312 C 366 234 466 180 588 186 C 640 190 678 218 690 264 L 634 322 L 342 322 Z"
            fill="url(#{{id}}-linen)" opacity="0.72" stroke="none"/>
      <path d="M 348 310 C 370 238 464 186 582 190" fill="none" stroke="#485B98" stroke-width="8" opacity="0.28"/>
      <path d="M 352 304 C 374 234 464 186 582 190" fill="none" stroke="#E0EAFF" stroke-width="5.6" opacity="0.9"/>
      <path d="M 358 308 C 380 240 468 194 584 198" fill="none" stroke="#5066A6" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.7"/>
      ${storybookStar(446, 250, 8.2, -10)}
      ${storybookStar(512, 222, 6.8, 12)}
      ${storybookStar(578, 210, 7.2, -6)}
      ${storybookStar(486, 280, 6.2, 16)}
      ${storybookStar(412, 294, 6.4, -14)}
      ${storybookStar(626, 236, 6.0, 8)}
      <g fill="#FFF7CA" opacity="0.92">
        <circle cx="474" cy="236" r="2.1"/><circle cx="544" cy="238" r="2.0"/>
        <circle cx="438" cy="280" r="1.9"/><circle cx="584" cy="238" r="1.9"/>
      </g>
    </g>

    <!-- Lush multi-billow foreground cloud bolsters: left/center reaches y=384 (room y=706), right lifts smoothly over rug -->
    <g id="{{id}}-front-clouds">
      <path d="M 74 374 C 22 356 14 296 42 262 C 36 222 72 190 116 198 C 146 184 188 200 202 232 C 238 228 270 256 274 292 C 304 280 342 286 360 306 C 388 280 436 274 470 290 C 494 230 564 206 628 224 C 686 214 752 250 748 304 C 746 344 708 366 650 368 C 594 370 534 362 478 356 C 418 370 348 380 286 376 C 228 394 128 394 74 374 Z"
            fill="url(#{{id}}-puff-deep)" stroke="${CLOUD_INK_COOL}" stroke-width="2.2"/>
      <ellipse cx="116" cy="264" rx="70" ry="52" fill="url(#{{id}}-puff-hi)"/>
      <ellipse cx="176" cy="322" rx="84" ry="56" fill="url(#{{id}}-puff-mid)"/>
      <ellipse cx="318" cy="336" rx="64" ry="42" fill="url(#{{id}}-puff-mid)"/>
      <ellipse cx="424" cy="322" rx="68" ry="40" fill="url(#{{id}}-puff-mid)"/>
      <ellipse cx="578" cy="288" rx="88" ry="58" fill="url(#{{id}}-puff-hi)"/>
      <ellipse cx="678" cy="300" rx="62" ry="50" fill="url(#{{id}}-puff-mid)"/>
      <path d="M 74 374 C 22 356 14 296 42 262 C 36 222 72 190 116 198 C 146 184 188 200 202 232 C 238 228 270 256 274 292 C 304 280 342 286 360 306 C 388 280 436 274 470 290 C 494 230 564 206 628 224 C 686 214 752 250 748 304 C 746 344 708 366 650 368 C 594 370 534 362 478 356 C 418 370 348 380 286 376 C 228 394 128 394 74 374 Z"
            fill="url(#{{id}}-wool)" stroke="${CLOUD_INK_COOL}" stroke-width="2.2"/>

      <path d="M 106 364 C 72 342 74 294 108 268 C 138 246 190 248 218 282 C 240 280 262 302 260 334"
            fill="none" stroke="#8C7FB5" stroke-width="2.1" opacity="0.68"/>
      <path d="M 280 356 C 274 324 304 298 340 308 C 362 312 378 332 374 356"
            fill="none" stroke="#8C7FB5" stroke-width="1.9" opacity="0.64"/>
      <path d="M 472 340 C 478 292 520 256 576 256 C 614 256 648 282 652 316"
            fill="none" stroke="#8C7FB5" stroke-width="2.0" opacity="0.64"/>

      <path d="M 74 218 C 104 198 156 198 184 224" fill="none" stroke="#FFFDF8" stroke-width="4.2" opacity="0.88"/>
      <path d="M 122 264 C 154 240 208 242 238 268" fill="none" stroke="#FFFDF8" stroke-width="3.6" opacity="0.82"/>
      <path d="M 302 300 C 326 288 354 294 368 308" fill="none" stroke="#FFFDF8" stroke-width="2.8" opacity="0.76"/>
      <path d="M 512 254 C 546 224 614 218 662 238" fill="none" stroke="#FFFDF8" stroke-width="4.4" opacity="0.88"/>
      <path d="M 668 238 C 704 236 732 260 734 290" fill="none" stroke="#FFFDF8" stroke-width="3.2" opacity="0.76"/>

      <path d="M 90 358 C 154 380 226 378 284 362 C 344 368 412 362 476 344 C 538 358 616 356 688 338"
            fill="none" stroke="#7E72AA" stroke-width="3.0" opacity="0.58"/>
    </g>
  </g>`,
};

const cloudBedroomBedB: SvgAssetDef = {
  id: 'cloud-bedroom-bed-b',
  name: 'Peach shell cloud bed',
  ariaLabel:
    'Warm blush-peach cloud bed with a golden fluted scalloped seashell headboard and flowing scalloped apricot throw',
  viewBox: '0 0 760 400',
  anchor: { x: 380, y: 378 },
  group: 'room-pair',
  body: `
  <defs>
    ${linGrad('{{id}}-shell-gold', [[0, '#FFF6CC'], [0.3, '#FCD684'], [0.72, '#E9A452'], [1, '#C5762C']], 0.2, 0, 0.5, 1)}
    ${radGrad('{{id}}-shell-lobe', [[0, '#FFF8D6', 0.62], [0.55, '#FAD27A', 0.2], [1, '#C47228', 0]], 0.5, 0.25, 0.62)}
    ${radGrad('{{id}}-peach-hi', [[0, '#FFF6EC'], [0.42, '#FDDAC2'], [0.76, '#EEAC8E'], [1, '#D37E64']], 0.44, 0.22, 0.74)}
    ${radGrad('{{id}}-peach-mid', [[0, '#FFF2E6'], [0.4, '#FBD0B4'], [0.76, '#E89D7E'], [1, '#C9735A']], 0.44, 0.24, 0.76)}
    ${radGrad('{{id}}-peach-deep', [[0, '#FCE4D0'], [0.46, '#F2B294'], [0.8, '#DC8A6E'], [1, '#BC6950']], 0.46, 0.26, 0.76)}
    ${linGrad('{{id}}-apricot-drape', [[0, '#FFE6CE'], [0.36, '#F9BE96'], [0.76, '#E6916C'], [1, '#C86E4E']], 0.14, 0, 0.86, 0.9)}
    ${linGrad('{{id}}-apricot-fold', [[0, '#C96F50', 0.42], [0.5, '#DC8566', 0.14], [1, '#FFE4CA', 0]], 0, 0, 1, 0.6)}
    ${radGrad('{{id}}-floor-sh', [[0, '#5E321C', 0.34], [0.65, '#6E3C24', 0.15], [1, '#6E3C24', 0]], 0.5, 0.5, 0.5)}
    ${cloudPlushPattern('{{id}}-wool', '#FFF7EC', '#C26C52', 541, 0.3, 0.24)}
    ${paperToothPattern('{{id}}-shell-tooth', '#FFF7D6', '#A45A1C', 547, 0.2, 0.18)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Grounded warm sienna contact shadow: left puff sits cleanly at y=372 (room y=690) while right arches above pom-pom rug -->
    <g id="{{id}}-shadow">
      <ellipse cx="186" cy="372" rx="140" ry="11" fill="url(#{{id}}-floor-sh)" opacity="0.32"/>
      <ellipse cx="486" cy="346" rx="220" ry="11" fill="url(#{{id}}-floor-sh)" opacity="0.32"/>
    </g>

    <!-- Sculpted 7-lobe golden seashell headboard + flanking peach clouds (crown top at local y=24 -> room y=340!) -->
    <g id="{{id}}-shell-headboard">
      <path d="M 148 232 C 114 196 116 138 158 118 C 162 72 204 48 244 62 C 264 14 332 10 358 58 C 400 42 446 66 454 110 C 496 122 504 180 472 228 Z"
            fill="url(#{{id}}-shell-gold)" stroke="${GOLD_INK}" stroke-width="2.2"/>
      <ellipse cx="308" cy="88" rx="58" ry="56" fill="url(#{{id}}-shell-lobe)"/>
      <ellipse cx="222" cy="116" rx="46" ry="46" fill="url(#{{id}}-shell-lobe)"/>
      <ellipse cx="394" cy="116" rx="46" ry="46" fill="url(#{{id}}-shell-lobe)"/>
      <path d="M 148 232 C 114 196 116 138 158 118 C 162 72 204 48 244 62 C 264 14 332 10 358 58 C 400 42 446 66 454 110 C 496 122 504 180 472 228 Z"
            fill="url(#{{id}}-shell-tooth)" opacity="0.78" stroke="none"/>
      <path d="M 162 124 C 168 80 206 58 244 72 C 268 26 328 22 354 68 C 394 52 436 74 444 116"
            fill="none" stroke="#FFFAD8" stroke-width="3.8" opacity="0.82"/>
      <path d="M 308 218 L 160 126 M 308 218 L 200 76 M 308 218 L 248 60 M 308 218 L 306 28 M 308 218 L 362 58 M 308 218 L 412 74 M 308 218 L 458 116"
            stroke="#B46820" stroke-width="2.3" opacity="0.78"/>
      <path d="M 308 218 L 180 100 M 308 218 L 226 68 M 308 218 L 278 40 M 308 218 L 336 38 M 308 218 L 388 64 M 308 218 L 436 96"
            stroke="#FFF8D2" stroke-width="2.6" opacity="0.74"/>

      <!-- Flanking soft peach clouds beside shell headboard -->
      <path d="M 48 266 C 20 222 38 162 94 156 C 130 152 168 176 178 216 L 160 270 Z"
            fill="url(#{{id}}-peach-hi)" stroke="${CLOUD_INK_WARM}" stroke-width="2.0"/>
      <path d="M 48 266 C 20 222 38 162 94 156 C 130 152 168 176 178 216 L 160 270 Z"
            fill="url(#{{id}}-wool)" opacity="0.9" stroke="none"/>
      <path d="M 66 178 C 96 162 136 166 160 192" fill="none" stroke="#FFF6EC" stroke-width="3.4" opacity="0.78"/>

      <path d="M 430 208 C 448 164 508 152 554 180 C 584 182 612 208 616 244 L 432 254 Z"
            fill="url(#{{id}}-peach-hi)" stroke="${CLOUD_INK_WARM}" stroke-width="2.0"/>
      <path d="M 430 208 C 448 164 508 152 554 180 C 584 182 612 208 616 244 L 432 254 Z"
            fill="url(#{{id}}-wool)" opacity="0.9" stroke="none"/>
      <path d="M 462 180 C 494 164 538 168 568 194" fill="none" stroke="#FFF6EC" stroke-width="3.2" opacity="0.78"/>
    </g>

    <!-- Warm peach foreground cloud base: left bolster rests cleanly at y=372 (room y=690!), right stays above pom-pom rug (y=346) -->
    <g id="{{id}}-front-clouds">
      <path d="M 76 364 C 26 348 16 292 44 258 C 36 220 74 190 118 198 C 150 186 192 204 206 234 C 242 232 274 256 278 290 C 308 278 346 282 364 300 C 392 274 440 264 474 280 C 498 224 562 200 622 218 C 670 210 716 246 714 294 C 714 330 680 348 626 350 C 574 352 518 346 468 340 C 412 348 344 354 286 362 C 228 378 130 380 76 364 Z"
            fill="url(#{{id}}-peach-deep)" stroke="${CLOUD_INK_WARM}" stroke-width="2.2"/>
      <ellipse cx="114" cy="264" rx="70" ry="52" fill="url(#{{id}}-peach-hi)"/>
      <ellipse cx="160" cy="320" rx="78" ry="50" fill="url(#{{id}}-peach-mid)"/>
      <ellipse cx="566" cy="280" rx="84" ry="56" fill="url(#{{id}}-peach-hi)"/>
      <ellipse cx="650" cy="292" rx="58" ry="48" fill="url(#{{id}}-peach-mid)"/>
      <path d="M 76 364 C 26 348 16 292 44 258 C 36 220 74 190 118 198 C 150 186 192 204 206 234 C 242 232 274 256 278 290 C 308 278 346 282 364 300 C 392 274 440 264 474 280 C 498 224 562 200 622 218 C 670 210 716 246 714 294 C 714 330 680 348 626 350 C 574 352 518 346 468 340 C 412 348 344 354 286 362 C 228 378 130 380 76 364 Z"
            fill="url(#{{id}}-wool)" stroke="${CLOUD_INK_WARM}" stroke-width="2.2"/>
    </g>

    <!-- Organic cascading scalloped apricot blanket folds draping smoothly over front-left cloud valley -->
    <g id="{{id}}-bedding">
      <path d="M 170 338 Q 200 368 236 356 Q 272 366 306 346 Q 340 350 376 328 Q 410 322 440 294 L 432 278 L 166 304 Z"
            fill="#A8563E" opacity="0.28"/>
      <path d="M 192 228 C 254 190 452 180 596 204 C 636 212 662 232 668 258 C 636 234 592 226 538 236 C 478 248 434 278 400 310 C 384 302 364 308 352 324 C 334 314 312 322 298 340 C 280 330 256 338 240 352 C 218 344 196 348 180 336 C 160 318 168 260 192 228 Z"
            fill="url(#{{id}}-apricot-drape)" stroke="${CLOUD_INK_WARM}" stroke-width="2.05"/>
      <path d="M 212 332 C 234 260 326 208 512 208 C 428 220 302 264 250 342 Z" fill="url(#{{id}}-apricot-fold)"/>
      <path d="M 272 336 C 306 270 388 226 544 222 C 460 240 368 278 318 332 Z" fill="url(#{{id}}-apricot-fold)"/>
      <path d="M 336 324 C 372 272 438 240 564 232 C 488 252 422 282 382 312 Z" fill="url(#{{id}}-apricot-fold)"/>
      <path d="M 192 228 C 254 190 452 180 596 204 C 636 212 662 232 668 258 C 636 234 592 226 538 236 C 478 248 434 278 400 310 C 384 302 364 308 352 324 C 334 314 312 322 298 340 C 280 330 256 338 240 352 C 218 344 196 348 180 336 C 160 318 168 260 192 228 Z"
            fill="url(#{{id}}-wool)" opacity="0.82" stroke="none"/>
      <path d="M 196 306 C 232 240 344 200 534 206" fill="none" stroke="#FFF6EA" stroke-width="3.4" opacity="0.8"/>
      <path d="M 240 328 C 284 260 378 224 534 224" fill="none" stroke="#FFF2E0" stroke-width="2.4" opacity="0.7"/>
      <path d="M 294 330 C 338 274 416 242 542 240" fill="none" stroke="#FFF2E0" stroke-width="2.0" opacity="0.62"/>
      <!-- Foreground left cloud puff overlapping blanket's left tuck cleanly -->
      <path d="M 64 352 C 32 330 30 282 60 258 C 88 234 140 234 170 260 C 188 278 192 308 180 334 C 160 364 100 370 64 352 Z"
            fill="url(#{{id}}-peach-hi)" stroke="${CLOUD_INK_WARM}" stroke-width="2.0"/>
      <path d="M 64 352 C 32 330 30 282 60 258 C 88 234 140 234 170 260 C 188 278 192 308 180 334 C 160 364 100 370 64 352 Z"
            fill="url(#{{id}}-wool)" opacity="0.92" stroke="none"/>
      <path d="M 78 262 C 106 242 148 244 170 268" fill="none" stroke="#FFF8EE" stroke-width="3.6" opacity="0.82"/>

      <path d="M 480 326 C 484 282 522 250 574 250 C 608 250 636 274 640 304" fill="none" stroke="#C47157" stroke-width="2.0" opacity="0.64"/>
      <path d="M 500 248 C 534 218 598 212 642 232" fill="none" stroke="#FFF8EE" stroke-width="4.2" opacity="0.86"/>
      <path d="M 92 350 C 154 370 226 368 282 350 C 340 344 408 338 468 328 C 526 342 598 342 662 324"
            fill="none" stroke="#B8644B" stroke-width="2.8" opacity="0.56"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 3. Pair 2: Hanging Mobiles (glow strictly separated into `ambient` slot!)
 *    Zero detached suspension lines: flanking stars suspend via delicate golden
 *    beaded festoon chains arched cleanly from the central brass ceiling finial!
 * ============================================================================ */

const cloudBedroomMobileA: SvgAssetDef = {
  id: 'cloud-bedroom-mobile-a',
  name: 'Moon mobile',
  ariaLabel:
    'Ornate sculpted golden crescent moon mobile embossed with stars and flanked by two hanging golden star charms on beaded brass chains',
  viewBox: '0 0 336 274',
  anchor: { x: 168, y: 8 },
  subAnchorKey: 'moon',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-moon-gold', [[0, '#FFFEE8'], [0.36, '#FDE788'], [0.76, '#EBB23C'], [1, '#C4811C']], 0.36, 0.34, 0.72)}
    ${radGrad('{{id}}-star-gold', [[0, '#FFFEE6'], [0.46, '#FCE072'], [0.86, '#E2A22E'], [1, '#B87416']], 0.44, 0.36, 0.68)}
    ${linGrad('{{id}}-brass', [[0, '#FFF5C4'], [0.5, '#EAB644'], [1, '#A46818']], 0, 0, 1, 0)}
    ${paperToothPattern('{{id}}-gold-tooth', '#FFFCE4', '#9C6214', 563, 0.2, 0.16)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Complete unified suspension: central beaded brass stem + graceful swooping golden star-chains -->
    <g id="{{id}}-cords">
      <!-- Graceful slender golden mobile wire swooping from central ceiling finial out to flanking star drops (zero detached lines!) -->
      <path d="M 42 104 Q 102 48 168 18 Q 234 48 294 104" fill="none" stroke="${GOLD_INK}" stroke-width="3.0" opacity="0.65"/>
      <path d="M 42 104 Q 102 48 168 18 Q 234 48 294 104" fill="none" stroke="#F8DA74" stroke-width="1.5"/>
      <circle cx="104" cy="56" r="2.3" fill="#FDE488" stroke="${GOLD_INK}" stroke-width="0.9"/>
      <circle cx="232" cy="56" r="2.3" fill="#FDE488" stroke="${GOLD_INK}" stroke-width="0.9"/>

      <!-- Central turned beaded brass hanger from ceiling (y=4) to crescent finial (y=76) -->
      <line x1="168" y1="4" x2="168" y2="74" stroke="${GOLD_INK}" stroke-width="4.2"/>
      <line x1="168" y1="4" x2="168" y2="74" stroke="#F8D872" stroke-width="2.0"/>
      <circle cx="168" cy="18" r="5.0" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.5"/>
      <circle cx="168" cy="37" r="3.6" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.3"/>
      <circle cx="168" cy="55" r="4.6" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.4"/>
      <path d="M 157 76 C 159 64 177 64 179 76 Z" fill="url(#{{id}}-brass)" stroke="${GOLD_INK}" stroke-width="1.8"/>

      <!-- Vertical beaded drops to left & right stars -->
      <line x1="42" y1="104" x2="42" y2="178" stroke="${GOLD_INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="42" y1="104" x2="42" y2="178" stroke="#F6D56A" stroke-width="1.4"/>
      <circle cx="42" cy="104" r="3.4" fill="#FBE082" stroke="${GOLD_INK}" stroke-width="1.2"/>
      <circle cx="42" cy="138" r="2.2" fill="#FBE082" stroke="${GOLD_INK}" stroke-width="1.0"/>

      <line x1="294" y1="104" x2="294" y2="202" stroke="${GOLD_INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="294" y1="104" x2="294" y2="202" stroke="#F6D56A" stroke-width="1.4"/>
      <circle cx="294" cy="104" r="3.4" fill="#FBE082" stroke="${GOLD_INK}" stroke-width="1.2"/>
      <circle cx="294" cy="148" r="2.2" fill="#FBE082" stroke="${GOLD_INK}" stroke-width="1.0"/>
    </g>

    <!-- Ornate plump golden crescent moon -->
    <g id="{{id}}-crescent-moon">
      <path d="M 182 74 C 122 74 82 122 92 178 C 102 234 158 262 214 242 C 232 236 244 222 252 206 C 208 220 162 194 154 154 C 148 118 168 88 198 78 C 193 75 188 74 182 74 Z"
            fill="url(#{{id}}-moon-gold)" stroke="${GOLD_INK}" stroke-width="2.4"/>
      <path d="M 182 74 C 122 74 82 122 92 178 C 102 234 158 262 214 242 C 232 236 244 222 252 206 C 208 220 162 194 154 154 C 148 118 168 88 198 78 C 193 75 188 74 182 74 Z"
            fill="url(#{{id}}-gold-tooth)" opacity="0.65" stroke="none"/>
      <path d="M 168 86 C 122 96 100 138 108 180 C 118 220 160 242 206 232"
            fill="none" stroke="#FFFEE8" stroke-width="3.4" opacity="0.78"/>
      <path d="M 150 96 C 138 124 142 162 162 188 C 180 212 208 220 236 212"
            fill="none" stroke="#C8841E" stroke-width="1.8" opacity="0.62"/>
      <!-- Embossed golden celestial filigree stars & scrollwork across crescent body -->
      ${storybookStar(132, 146, 11.5, -12, '#FFFCE2', '#C98A20', 1.1)}
      ${storybookStar(124, 186, 8.5, 14, '#FFFCE2', '#C98A20', 1.0)}
      ${storybookStar(166, 220, 11.0, 4, '#FFFCE2', '#C98A20', 1.1)}
      ${storybookStar(150, 108, 7.0, 18, '#FFFCE2', '#C98A20', 0.95)}
      ${storybookStar(202, 228, 7.2, -8, '#FFFCE2', '#C98A20', 0.95)}
      <path d="M 106 164 Q 114 154 122 166 M 138 206 Q 148 198 156 210 M 180 232 Q 190 222 198 232"
            fill="none" stroke="#FFF9D6" stroke-width="1.5" opacity="0.82"/>
      <g fill="#FFFCE6" opacity="0.9">
        <circle cx="114" cy="134" r="2.4"/><circle cx="106" cy="176" r="2.2"/>
        <circle cx="144" cy="210" r="2.5"/><circle cx="186" cy="234" r="2.2"/>
      </g>
    </g>

    <!-- Plump glowing left & right hanging star charms -->
    <g id="{{id}}-flanking-stars">
      <path d="${handDrawnStarPath(42, 198, 29, 13.8, 0)}"
            fill="url(#{{id}}-star-gold)" stroke="${GOLD_INK}" stroke-width="2.1"/>
      <path d="${handDrawnStarPath(42, 198, 19, 9.2, 0)}" fill="#FFFCE2" opacity="0.48" stroke="none"/>
      <circle cx="38" cy="194" r="4.8" fill="#FFFFFF" opacity="0.65"/>

      <path d="${handDrawnStarPath(294, 222, 28, 13.4, 0)}"
            fill="url(#{{id}}-star-gold)" stroke="${GOLD_INK}" stroke-width="2.1"/>
      <path d="${handDrawnStarPath(294, 222, 18, 8.8, 0)}" fill="#FFFCE2" opacity="0.48" stroke="none"/>
      <circle cx="290" cy="218" r="4.6" fill="#FFFFFF" opacity="0.65"/>
    </g>
  </g>`,
};

const cloudBedroomMobileB: SvgAssetDef = {
  id: 'cloud-bedroom-mobile-b',
  name: 'Sun mobile',
  ariaLabel:
    'Golden arched balance mobile suspending a radiant 12-ray carved golden sun and two puffy cream-apricot clouds',
  viewBox: '0 0 356 286',
  anchor: { x: 178, y: 8 },
  subAnchorKey: 'sun',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-sun-face', [[0, '#FFFEE8'], [0.42, '#FCE270'], [0.82, '#E9A32C'], [1, '#C47718']], 0.44, 0.38, 0.68)}
    ${linGrad('{{id}}-ray-flame', [[0, '#FFE888'], [0.5, '#F2AE30'], [1, '#C97B18']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-ray-short', [[0, '#FBD772'], [0.55, '#E49724'], [1, '#BC6C14']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-bar-gold', [[0, '#FFF4BA'], [0.48, '#E7AE3B'], [1, '#9E6614']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-mini-cloud', [[0, '#FFFDF7'], [0.56, '#FAEAD6'], [0.88, '#E5C6A6'], [1, '#CFA682']], 0.44, 0.28, 0.72)}
    ${cloudPlushPattern('{{id}}-cloud-tooth', '#FFFDF8', '#BA8B64', 571, 0.28, 0.2)}
    ${paperToothPattern('{{id}}-sun-tooth', '#FFFEE8', '#A66614', 577, 0.22, 0.16)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-arch-frame">
      <line x1="178" y1="4" x2="178" y2="56" stroke="${GOLD_INK}" stroke-width="4.4"/>
      <line x1="178" y1="4" x2="178" y2="56" stroke="#F8DA72" stroke-width="2.1"/>
      <circle cx="178" cy="18" r="4.6" fill="url(#{{id}}-bar-gold)" stroke="${GOLD_INK}" stroke-width="1.5"/>
      <circle cx="178" cy="40" r="3.8" fill="url(#{{id}}-bar-gold)" stroke="${GOLD_INK}" stroke-width="1.4"/>

      <!-- Curved brass balance bow matching 05-Cloud-Bedroom.png right panel -->
      <path d="M 48 102 C 94 50 262 50 308 102" fill="none" stroke="${GOLD_INK}" stroke-width="11.5"/>
      <path d="M 48 102 C 94 50 262 50 308 102" fill="none" stroke="url(#{{id}}-bar-gold)" stroke-width="7"/>
      <path d="M 56 96 C 100 50 256 50 300 96" fill="none" stroke="#FFF8D4" stroke-width="1.8" opacity="0.72"/>
      <circle cx="48" cy="104" r="6.2" fill="url(#{{id}}-bar-gold)" stroke="${GOLD_INK}" stroke-width="1.7"/>
      <circle cx="308" cy="104" r="6.2" fill="url(#{{id}}-bar-gold)" stroke="${GOLD_INK}" stroke-width="1.7"/>
      <circle cx="178" cy="61" r="7.2" fill="url(#{{id}}-bar-gold)" stroke="${GOLD_INK}" stroke-width="1.8"/>

      <line x1="178" y1="68" x2="178" y2="104" stroke="${GOLD_INK}" stroke-width="2.4"/>
      <line x1="48" y1="110" x2="48" y2="202" stroke="${GOLD_INK}" stroke-width="2.5" opacity="0.75"/>
      <line x1="48" y1="110" x2="48" y2="202" stroke="#F6D56C" stroke-width="1.3"/>
      <line x1="308" y1="110" x2="308" y2="232" stroke="${GOLD_INK}" stroke-width="2.5" opacity="0.75"/>
      <line x1="308" y1="110" x2="308" y2="232" stroke="#F6D56C" stroke-width="1.3"/>
    </g>

    <!-- Radiant carved golden sun with 12 plump alternating S-flame & leaf-pointed rays -->
    <g id="{{id}}-radiant-sun">
      ${Array.from({ length: 12 }, (_, idx) => {
        const ang = idx * 30;
        const isFlame = idx % 2 === 0;
        const d = isFlame
          ? 'M -10 -34 C -14 -48 -5 -62 2 -78 C 7 -62 13 -50 9 -34 Z'
          : 'M -8.5 -34 C -10 -46 -4 -56 0 -66 C 4 -56 10 -46 8.5 -34 Z';
        const grad = isFlame ? 'url(#{{id}}-ray-flame)' : 'url(#{{id}}-ray-short)';
        return `<g transform="translate(178 168) rotate(${ang})">
          <path d="${d}" fill="${grad}" stroke="${GOLD_INK}" stroke-width="1.85"/>
          <path d="${isFlame ? 'M -2 -39 C -3 -51 0 -61 1 -68' : 'M 0 -39 L 0 -58'}" fill="none" stroke="#FFF8D4" stroke-width="1.4" opacity="0.65"/>
        </g>`;
      }).join('\n      ')}
      <circle cx="178" cy="168" r="38" fill="url(#{{id}}-sun-face)" stroke="${GOLD_INK}" stroke-width="2.3"/>
      <circle cx="178" cy="168" r="38" fill="url(#{{id}}-sun-tooth)" opacity="0.72" stroke="none"/>
      <circle cx="178" cy="168" r="30" fill="none" stroke="#FFFAD6" stroke-width="2.2" opacity="0.8"/>
      <circle cx="178" cy="168" r="24" fill="none" stroke="#E5A22E" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.58"/>
      <circle cx="168" cy="157" r="11" fill="#FFFFFF" opacity="0.52"/>
    </g>

    <!-- Dangling sculpted cream-apricot cloud charms -->
    <g id="{{id}}-dangling-clouds">
      <path d="M 14 238 C 2 230 4 212 20 208 C 26 190 56 186 68 202 C 86 202 94 222 82 236 C 72 248 26 248 14 238 Z"
            fill="url(#{{id}}-mini-cloud)" stroke="${CLOUD_INK_WARM}" stroke-width="2.0"/>
      <path d="M 14 238 C 2 230 4 212 20 208 C 26 190 56 186 68 202 C 86 202 94 222 82 236 C 72 248 26 248 14 238 Z"
            fill="url(#{{id}}-cloud-tooth)" opacity="0.88" stroke="none"/>
      <path d="M 30 204 C 40 194 56 196 64 206" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8"/>

      <path d="M 272 268 C 260 260 262 242 278 238 C 284 220 314 216 326 232 C 344 232 352 252 340 266 C 330 278 284 278 272 268 Z"
            fill="url(#{{id}}-mini-cloud)" stroke="${CLOUD_INK_WARM}" stroke-width="2.0"/>
      <path d="M 272 268 C 260 260 262 242 278 238 C 284 220 314 216 326 232 C 344 232 352 252 340 266 C 330 278 284 278 272 268 Z"
            fill="url(#{{id}}-cloud-tooth)" opacity="0.88" stroke="none"/>
      <path d="M 288 234 C 298 224 314 226 322 236" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 4. Pair 3: Cushions (plump woollen colored-pencil texture & sunlit top rims)
 * ============================================================================ */

const cloudBedroomCushionA: SvgAssetDef = {
  id: 'cloud-bedroom-cushion-a',
  name: 'Star pillow',
  ariaLabel:
    'Plump golden-butter plush 5-point star pillow with stitched velvet welt piping and warm top-lit shading',
  viewBox: '0 0 220 172',
  anchor: { x: 110, y: 158 },
  subAnchorKey: 'star',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-star-plush', [[0, '#FFF9CC'], [0.42, '#FBD772'], [0.8, '#E3A43A'], [1, '#BC7A1C']], 0.46, 0.34, 0.68)}
    ${cloudPlushPattern('{{id}}-velvet', '#FFFCE0', '#B3731C', 587, 0.3, 0.24)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(110, 158, 72, 9, 0.24, '#4B2A48')}
    </g>
    <g id="{{id}}-star-cushion">
      <path d="M 110 10 C 123 10 139 44 150 52 C 165 56 206 58 212 69 C 218 80 182 102 175 113 C 175 126 190 155 178 162 C 166 169 126 148 110 146 C 94 148 54 169 42 162 C 30 155 45 126 45 113 C 38 102 2 80 8 69 C 14 58 55 56 70 52 C 81 44 97 10 110 10 Z"
            fill="url(#{{id}}-star-plush)" stroke="${GOLD_INK}" stroke-width="2.4"/>
      <path d="M 110 10 C 123 10 139 44 150 52 C 165 56 206 58 212 69 C 218 80 182 102 175 113 C 175 126 190 155 178 162 C 166 169 126 148 110 146 C 94 148 54 169 42 162 C 30 155 45 126 45 113 C 38 102 2 80 8 69 C 14 58 55 56 70 52 C 81 44 97 10 110 10 Z"
            fill="url(#{{id}}-velvet)" opacity="0.9" stroke="none"/>
      <path d="M 86 44 C 95 26 102 16 110 16 C 118 16 125 26 134 44"
            fill="none" stroke="#FFFCE8" stroke-width="3.8" opacity="0.78"/>
      <path d="M 20 69 C 36 63 58 61 72 58 M 148 58 C 162 61 184 63 200 69"
            fill="none" stroke="#FFF8D4" stroke-width="2.5" opacity="0.65"/>
      <path d="M 110 20 C 120 20 133 48 143 56 C 156 59 193 61 198 70 C 203 78 172 98 166 108 C 166 119 178 145 168 151 C 158 157 125 139 110 137 C 95 139 62 157 52 151 C 42 145 54 119 54 108 C 48 98 17 78 22 70 C 27 61 64 59 77 56 C 87 48 100 20 110 20 Z"
            fill="none" stroke="#C07E20" stroke-width="1.55" stroke-dasharray="5 3.5" opacity="0.76"/>
      <path d="M 110 134 L 110 106 M 68 110 L 92 98 M 152 110 L 128 98"
            fill="none" stroke="#C58222" stroke-width="1.7" opacity="0.34"/>
      <ellipse cx="106" cy="84" rx="26" ry="18" fill="#FFFCE2" opacity="0.38"/>
    </g>
  </g>`,
};

const cloudBedroomCushionB: SvgAssetDef = {
  id: 'cloud-bedroom-cushion-b',
  name: 'Rainbow pillow',
  ariaLabel:
    'Quilted pastel rainbow cushion in coral, butter-gold, sage-mint, and lavender nestled between two fluffy cream cloud tufts',
  viewBox: '0 28 240 134',
  anchor: { x: 120, y: 150 },
  subAnchorKey: 'rainbow',
  group: 'room-pair',
  body: `
  <defs>
    ${radGrad('{{id}}-tuft', [[0, '#FFFDF8'], [0.56, '#F7EAD8'], [0.88, '#DFC4A6'], [1, '#C5A282']], 0.42, 0.28, 0.72)}
    ${linGrad('{{id}}-arc-rose', [[0, '#F6B2A8'], [0.55, '#E7948A'], [1, '#CB726B']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-arc-gold', [[0, '#FCE09B'], [0.55, '#F4C472'], [1, '#D89E4A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-arc-mint', [[0, '#CFE2CC'], [0.55, '#ACC8AA'], [1, '#87A78A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-arc-lav', [[0, '#C2BAE2'], [0.55, '#A199C9'], [1, '#7D74A8']], 0, 0, 0, 1)}
    ${cloudPlushPattern('{{id}}-plush', '#FFFBF2', '#A87C64', 593, 0.28, 0.2)}
  </defs>

  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      ${contactShadowEllipse(120, 152, 98, 12, 0.22, '#5A342C')}
    </g>
    <g id="{{id}}-rainbow-arcs">
      <path d="M 28 134 A 92 92 0 0 1 212 134 L 190 134 A 70 70 0 0 0 50 134 Z"
            fill="url(#{{id}}-arc-rose)" stroke="${CLOUD_INK_WARM}" stroke-width="2.1"/>
      <path d="M 50 134 A 70 70 0 0 1 190 134 L 169 134 A 49 49 0 0 0 71 134 Z"
            fill="url(#{{id}}-arc-gold)" stroke="${CLOUD_INK_WARM}" stroke-width="1.9"/>
      <path d="M 71 134 A 49 49 0 0 1 169 134 L 149 134 A 29 29 0 0 0 91 134 Z"
            fill="url(#{{id}}-arc-mint)" stroke="#6C7C6B" stroke-width="1.9"/>
      <path d="M 91 134 A 29 29 0 0 1 149 134 Z"
            fill="url(#{{id}}-arc-lav)" stroke="${CLOUD_INK_COOL}" stroke-width="1.9"/>
      <path d="M 28 134 A 92 92 0 0 1 212 134 Z" fill="url(#{{id}}-plush)" opacity="0.86" stroke="none"/>
      <path d="M 62 72 A 84 84 0 0 1 178 72" fill="none" stroke="#FFF9EE" stroke-width="3.2" opacity="0.7"/>
      <path d="M 39 128 A 81 81 0 0 1 201 128" fill="none" stroke="#FFF3EA" stroke-width="1.45" stroke-dasharray="5 3.5" opacity="0.78"/>
      <path d="M 60 128 A 60 60 0 0 1 180 128" fill="none" stroke="#FFF9DF" stroke-width="1.45" stroke-dasharray="5 3.5" opacity="0.78"/>
      <path d="M 81 128 A 39 39 0 0 1 159 128" fill="none" stroke="#EFF9EE" stroke-width="1.35" stroke-dasharray="4 3" opacity="0.76"/>
    </g>
    <g id="{{id}}-cloud-tufts">
      <path d="M 20 148 C 8 140 10 120 26 116 C 32 98 58 94 70 108 C 88 108 98 128 86 144 C 74 156 34 156 20 148 Z"
            fill="url(#{{id}}-tuft)" stroke="${CLOUD_INK_WARM}" stroke-width="2.1"/>
      <path d="M 20 148 C 8 140 10 120 26 116 C 32 98 58 94 70 108 C 88 108 98 128 86 144 C 74 156 34 156 20 148 Z"
            fill="url(#{{id}}-plush)" opacity="0.86" stroke="none"/>
      <path d="M 36 110 C 46 102 60 104 68 112" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8"/>

      <path d="M 154 144 C 142 128 152 108 170 108 C 182 94 208 98 214 116 C 230 120 232 140 220 148 C 206 156 166 156 154 144 Z"
            fill="url(#{{id}}-tuft)" stroke="${CLOUD_INK_WARM}" stroke-width="2.1"/>
      <path d="M 154 144 C 142 128 152 108 170 108 C 182 94 208 98 214 116 C 230 120 232 140 220 148 C 206 156 166 156 154 144 Z"
            fill="url(#{{id}}-plush)" opacity="0.86" stroke="none"/>
      <path d="M 176 112 C 186 104 200 104 208 112" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 5. Sky Wallpapers (Multi-Layer Watercolor Cloud Banks + Vivid Window Views!)
 * ============================================================================ */

const cloudWallMoonMilk: SvgAssetDef = {
  id: 'cloud-bedroom-wall-moon-milk',
  name: 'Moon milk twilight sky',
  ariaLabel:
    'Velvety periwinkle-indigo starry twilight sky painted with billowing lilac dusk clouds and golden stardust',
  viewBox: '0 0 912 592',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-sky', [[0, '#4B4E8A'], [0.34, '#6366A8'], [0.68, '#8180BE'], [1, '#A4A0D4']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sky-center', [[0, '#8E8ECF', 0.42], [0.6, '#7575B6', 0.14], [1, '#585A98', 0]], 0.5, 0.34, 0.52)}
    ${linGrad('{{id}}-win-sky', [[0, '#4D5CA0'], [0.52, '#7382C8'], [1, '#B4B8E4']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-cloud-far', [[0, '#B9B3DF', 0.8], [0.6, '#9690C5', 0.9], [1, '#7B75AE', 0.95]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-cloud-near', [[0, '#DED8F4', 0.86], [0.52, '#AFA8D8', 0.92], [1, '#8982B9', 0.96]], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#EDE8FF', '#3F3D74', 601, 0.18, 0.17)}
  </defs>
  <g id="{{id}}-sky-bg">
    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-sky)"/>
    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-sky-center)"/>

    <!-- Soft upper drifting watercolor twilight cloud wisps across wall -->
    <path d="M 140 218 C 176 180 244 182 278 212 C 318 178 394 182 426 220 C 468 190 534 196 564 230 L 564 314 L 120 314 Z"
          fill="#9692C8" opacity="0.36"/>
    <!-- Mid-layer sculpted twilight cumulus clouds -->
    <path d="M 0 368 C 52 316 144 312 204 348 C 254 282 356 276 418 326 C 482 268 576 266 632 308 C 668 258 738 254 784 294 C 824 268 876 274 912 304 L 912 592 L 0 592 Z"
          fill="url(#{{id}}-cloud-far)"/>
    <!-- Foreground dreamy lavender-cream rim-lit cloud bank beside bed -->
    <path d="M 488 372 C 522 322 598 318 638 354 C 664 318 712 318 738 354 L 738 592 L 468 592 Z"
          fill="url(#{{id}}-cloud-near)"/>

    <!-- Rich night-sky depth & layered cumulus clouds strictly clipped inside the arched window pane (local x=694..832, y=186..446) -->
    <g id="{{id}}-window-vista">
      <defs>
        <clipPath id="{{id}}-win-vista-clip">
          <path d="M 694 446 L 694 266 C 694 210 724 186 762 186 C 800 186 832 210 832 266 L 832 446 Z"/>
        </clipPath>
      </defs>
      <g clip-path="url(#{{id}}-win-vista-clip)">
        <rect x="692" y="184" width="144" height="266" fill="url(#{{id}}-win-sky)"/>
        <!-- Upper pale lavender dusk cloud drifting across mid window panes -->
        <path d="M 692 356 C 712 328 746 326 766 346 C 788 316 822 314 838 338 L 838 450 L 692 450 Z"
              fill="#C7C0E8" opacity="0.88"/>
        <!-- Lower moonlit rose-lilac cumulus bank along window sill -->
        <path d="M 692 408 C 714 384 748 386 768 404 C 792 378 822 380 838 400 L 838 450 L 692 450 Z"
              fill="#E8DFF8" opacity="0.92"/>
        <path d="M 702 396 C 722 382 748 386 764 398 M 784 388 C 804 378 822 382 834 394"
              fill="none" stroke="#FFFBF6" stroke-width="2.4" opacity="0.82" stroke-linecap="round"/>
      </g>
    </g>

    <!-- Cold-press watercolor paper tooth across entire twilight sky -->
    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-tooth)" opacity="0.92"/>

    <!-- Scattered golden 4-point sparkles & twilight stardust (including crisp window stars) -->
    <g fill="#FFF5BA" stroke="#D19834" stroke-width="0.6">
      ${[
        [244, 246, 6.5], [278, 294, 5.0], [344, 186, 5.5], [386, 132, 4.8],
        [496, 128, 5.0], [546, 182, 5.6], [622, 198, 5.2], [654, 258, 5.5],
        [528, 286, 6.2], [480, 314, 5.0], [728, 242, 7.6], [792, 266, 5.4],
        [734, 312, 5.0], [798, 306, 5.6],
      ]
        .map(([cx, cy, r]) => `<path d="${sparkleGlintPath(cx!, cy!, r!)}"/>`)
        .join('')}
    </g>
    <g fill="#FFF9D4" opacity="0.88">
      <circle cx="222" cy="198" r="2.1"/><circle cx="308" cy="236" r="1.9"/><circle cx="372" cy="252" r="2.2"/>
      <circle cx="436" cy="272" r="1.8"/><circle cx="576" cy="242" r="2.0"/><circle cx="614" cy="272" r="1.7"/>
      <circle cx="714" cy="276" r="1.9"/><circle cx="776" cy="228" r="1.8"/><circle cx="818" cy="242" r="2.0"/>
      <circle cx="332" cy="144" r="1.7"/><circle cx="592" cy="146" r="1.9"/><circle cx="412" cy="168" r="1.6"/>
    </g>
  </g>`,
};

const cloudWallSunrise: SvgAssetDef = {
  id: 'cloud-bedroom-wall-sunrise',
  name: 'Peach sunrise sky',
  ariaLabel:
    'Velvety rose-mauve and golden apricot sunrise sky filled with warm glowing dawn cumulus clouds',
  viewBox: '0 0 912 592',
  group: 'room-support',
  body: `
  <defs>
    ${linGrad('{{id}}-dawn', [[0, '#AC6E94'], [0.34, '#C885A4'], [0.68, '#E6A8A6'], [1, '#F8CCAE']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-win-dawn', [[0, '#B998C8'], [0.34, '#E8A8B8'], [0.68, '#FCD0A8'], [1, '#FFF3C6']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-cloud-far', [[0, '#E8AEAE', 0.8], [0.62, '#D896A4', 0.88], [1, '#C48296', 0.94]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-cloud-near', [[0, '#FFE4BE', 0.86], [0.52, '#F5BCA6', 0.9], [1, '#DD9898', 0.95]], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2DF', '#7C4866', 607, 0.19, 0.17)}
  </defs>
  <g id="{{id}}-dawn-bg">
    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-dawn)"/>

    <!-- Drifting high rosy morning cloud puffs across wallpaper -->
    <path d="M 148 214 C 192 170 268 174 308 210 C 354 174 432 178 470 218 C 516 182 592 190 624 228 L 624 318 L 128 318 Z"
          fill="#E5A5AE" opacity="0.48"/>
    <path d="M 0 364 C 60 306 158 304 222 344 C 276 280 378 274 440 326 C 504 270 598 270 652 314 C 692 266 756 264 802 302 C 838 278 880 284 912 312 L 912 592 L 0 592 Z"
          fill="url(#{{id}}-cloud-far)"/>
    <!-- Golden sunlit morning clouds beside bed -->
    <path d="M 488 372 C 524 324 598 320 638 356 C 664 318 712 318 738 354 L 738 592 L 468 592 Z"
          fill="url(#{{id}}-cloud-near)"/>
    <path d="M 526 350 C 562 324 612 328 638 352" fill="none" stroke="#FFF6DA" stroke-width="2.8" opacity="0.72" stroke-linecap="round"/>

    <!-- Vivid dawn sunrise sky & 3 layered backlit apricot-gold clouds strictly clipped inside right arched window pane -->
    <g id="{{id}}-window-vista">
      <defs>
        <clipPath id="{{id}}-win-vista-clip">
          <path d="M 694 446 L 694 266 C 694 210 724 186 762 186 C 800 186 832 210 832 266 L 832 446 Z"/>
        </clipPath>
      </defs>
      <g clip-path="url(#{{id}}-win-vista-clip)">
        <rect x="692" y="184" width="144" height="266" fill="url(#{{id}}-win-dawn)"/>
        <!-- High rose-gold wispy dawn clouds -->
        <path d="M 692 312 C 714 288 746 290 766 308 C 788 286 820 288 838 308 L 838 450 L 692 450 Z"
              fill="#F9C5B2" opacity="0.86"/>
        <!-- Mid bright sunlit peach cumulus puffs -->
        <path d="M 692 366 C 714 338 750 338 772 360 C 794 334 822 338 838 356 L 838 450 L 692 450 Z"
              fill="#FFE0BA" opacity="0.92"/>
        <!-- Lower warm rosy-lilac horizon cloud ridge -->
        <path d="M 692 416 C 714 396 746 398 768 412 C 794 388 822 390 838 406 L 838 450 L 692 450 Z"
              fill="#E8A6B0" opacity="0.92"/>
        <!-- Glowing butter-gold cloud rims -->
        <path d="M 702 354 C 724 340 750 344 768 356 M 788 346 C 806 336 824 340 834 352"
              fill="none" stroke="#FFFBE2" stroke-width="2.6" opacity="0.86" stroke-linecap="round"/>
      </g>
    </g>

    <!-- Warm cold-press watercolor paper tooth -->
    <rect x="0" y="0" width="912" height="592" fill="url(#{{id}}-tooth)" opacity="0.94"/>

    <!-- Subtle warm dawn dust sparkles -->
    <g fill="#FFF7CC" opacity="0.84">
      <path d="${sparkleGlintPath(252, 168, 5.2)}"/>
      <path d="${sparkleGlintPath(362, 134, 4.6)}"/>
      <path d="${sparkleGlintPath(624, 152, 5.0)}"/>
      <path d="${sparkleGlintPath(742, 242, 5.4)}"/>
      <circle cx="312" cy="198" r="2.0"/><circle cx="536" cy="204" r="1.9"/>
      <circle cx="672" cy="236" r="2.0"/><circle cx="798" cy="272" r="2.1"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 6. Receding Floorboards & Baseboards (Twilight Lavender & Warm Dawn Oak)
 * ============================================================================ */

function cloudFloorMarkup(p: string, mode: 'moon' | 'sunrise'): string {
  const isMoon = mode === 'moon';
  const r = seededRng(isMoon ? 613 : 619);
  const baseFill = isMoon ? '#625686' : '#8A562C';
  const baseHi = isMoon ? '#9587BA' : '#D9A05C';
  const baseStroke = isMoon ? '#4B406B' : STORYBOOK_INK.wood;
  const seamColor = isMoon ? '#554A78' : '#7B4620';
  const courseY = [24, 42, 62, 84, 108, 134, 158];
  const tints = isMoon
    ? ['#8679AC', '#9183B7', '#7F72A5', '#998BBE', '#8A7CB0', '#7B6EA0']
    : ['#C98D4E', '#D59A5A', '#BF8244', '#DCA262', '#C68848', '#B87B3E'];

  const planks: string[] = [];
  for (let row = 0; row < courseY.length - 1; row += 1) {
    const y0 = courseY[row]!;
    const y1 = courseY[row + 1]!;
    const h = y1 - y0;
    let x = -((row * 137) % 190);
    let col = 0;
    while (x < 912) {
      const pw = Math.round(165 + r() * 115);
      const fill = tints[(row * 3 + col) % tints.length]!;
      planks.push(
        `<rect x="${x}" y="${y0}" width="${pw}" height="${h}" fill="${fill}" stroke="${seamColor}" stroke-width="1.15" opacity="0.92"/>`,
      );
      planks.push(
        `<line x1="${x + 2}" y1="${y0 + 1.8}" x2="${x + pw - 2}" y2="${y0 + 1.8}" stroke="${baseHi}" stroke-width="1.0" opacity="0.32"/>`,
      );
      x += pw;
      col += 1;
    }
  }

  return `
  <defs>
    ${woodGrainPatterns(p, isMoon ? 'pale' : 'oak', isMoon ? 631 : 641)}
    ${paperToothPattern(`${p}-tooth`, isMoon ? '#EAE4FA' : '#FFF2CC', isMoon ? '#483D68' : '#5D2E0E', isMoon ? 643 : 647, 0.16, 0.15)}
    ${linGrad(`${p}-wall-ao`, [[0, isMoon ? '#2D2246' : '#45200B', 0.44], [0.4, isMoon ? '#3D315C' : '#5C2C10', 0.14], [1, isMoon ? '#3D315C' : '#5C2C10', 0]], 0, 0, 0, 1)}
    ${radGrad(`${p}-center-light`, [[0, isMoon ? '#C6BBE6' : '#FFE4A8', isMoon ? 0.24 : 0.3], [0.7, isMoon ? '#B1A4D8' : '#F4C57A', 0.08], [1, '#FFFFFF', 0]], 0.56, 0.56, 0.55)}
  </defs>
  <g id="${p}-floor">
    ${planks.join('\n    ')}
    <rect x="0" y="24" width="912" height="134" fill="url(#${p}-wg-h)" opacity="${isMoon ? 0.28 : 0.56}"/>
    <rect x="0" y="24" width="912" height="134" fill="url(#${p}-center-light)"/>
    <rect x="0" y="24" width="912" height="134" fill="url(#${p}-tooth)" opacity="0.65"/>
    <rect x="0" y="24" width="912" height="32" fill="url(#${p}-wall-ao)"/>
    <rect x="0" y="2" width="912" height="22" fill="${baseFill}" stroke="${baseStroke}" stroke-width="1.9"/>
    <line x1="0" y1="6.5" x2="912" y2="6.5" stroke="${baseHi}" stroke-width="1.6" opacity="0.72"/>
    <line x1="0" y1="18" x2="912" y2="18" stroke="${baseStroke}" stroke-width="1.2" opacity="0.58"/>
  </g>`;
}

const cloudFloorMoonMilk: SvgAssetDef = {
  id: 'cloud-bedroom-floor-moon-milk',
  name: 'Twilight lavender floorboards',
  ariaLabel: 'Receding painted periwinkle-lavender wooden floorboards with subtle grain and baseboard',
  viewBox: '0 0 912 158',
  group: 'room-support',
  body: cloudFloorMarkup('{{id}}', 'moon'),
};

const cloudFloorSunrise: SvgAssetDef = {
  id: 'cloud-bedroom-floor-sunrise',
  name: 'Warm dawn oak floorboards',
  ariaLabel: 'Sunlit receding honey-oak wooden floorboards with coloured-pencil grain and baseboard',
  viewBox: '0 0 912 158',
  group: 'room-support',
  body: cloudFloorMarkup('{{id}}', 'sunrise'),
};

/* ============================================================================
 * 7. Lush Multi-Layered Sweeping Pleated Canopy Curtains (Exact Shared Opening!)
 *    Rebuilt with true radiating fabric fold bands (zero wire arcs!)
 * ============================================================================ */

function canopyMarkup(p: string, mode: 'moon' | 'sunrise'): string {
  const isMoon = mode === 'moon';
  const cDeep = isMoon ? '#695AA2' : '#BE614A';
  const cMid = isMoon ? '#9E8FD4' : '#EA9678';
  const cLight = isMoon ? '#D5CBF9' : '#FCCAA8';
  const cSheen = isMoon ? '#F6F1FF' : '#FFF3E2';
  const cTrim = isMoon ? '#F6DF8E' : '#F8D47C';
  const cStroke = isMoon ? '#5E5090' : '#A4533E';

  // Helper to build one side (left), then mirror cleanly for right around x=500 so opening is 100% symmetric!
  const leftSide = `
    <!-- Floor hem shadow -->
    <ellipse cx="80" cy="754" rx="44" ry="7" fill="${isMoon ? '#2D214A' : '#582B1A'}" opacity="0.26"/>

    <!-- 1. Back translucent vertical side curtain cascading flush to floor sill (y=754, covering corner cleanly!) -->
    <path d="M 44 62 L 222 62 C 176 232 138 386 112 752 C 94 758 68 758 44 754 Z"
          fill="url(#${p}-drape)" stroke="${cStroke}" stroke-width="1.6"/>
    <!-- Shaded vertical pleated fabric bands (alternating shadow troughs & sunlit ridges) -->
    <path d="M 50 340 L 66 340 C 64 478 60 616 58 754 L 44 753 Z" fill="url(#${p}-trough)"/>
    <path d="M 74 342 L 90 342 C 88 480 84 618 82 755 L 68 754 Z" fill="url(#${p}-trough)"/>
    <path d="M 98 344 L 112 344 C 108 480 106 618 104 754 L 94 754 Z" fill="url(#${p}-ridge)"/>
    <path d="M 64 344 C 62 478 58 614 56 750 M 86 344 C 84 478 80 614 78 752"
          fill="none" stroke="${cSheen}" stroke-width="2.2" opacity="0.62"/>

    <!-- 2. Deepest inner translucent valance reaching smoothly to central arch peak (498, 68) -->
    <path d="M 46 56 L 498 66 C 452 146 376 206 254 246 C 188 268 134 294 94 342 L 46 336 Z"
          fill="url(#${p}-swag-deep)" stroke="${cStroke}" stroke-width="1.6"/>
    <!-- Radiating shaded pleat ribbons sweeping diagonally from upper ceiling down-and-left -->
    <path d="M 412 64 C 358 148 282 216 172 268 L 138 286 C 242 224 316 154 368 62 Z" fill="url(#${p}-trough)"/>
    <path d="M 332 62 C 276 164 202 240 104 318 L 76 328 C 174 244 244 166 292 60 Z" fill="url(#${p}-trough)"/>
    <path d="M 244 60 C 194 168 136 248 56 324 L 46 300 C 118 228 168 156 206 58 Z" fill="url(#${p}-trough)"/>

    <!-- 3. Flowing sunlit foreground gossamer swag layers (soft rounded cloth ripples) -->
    <path d="M 46 56 L 392 62 C 334 176 252 258 138 324 C 102 344 74 358 46 356 Z"
          fill="url(#${p}-swag-mid)" stroke="${cStroke}" stroke-width="1.75"/>
    <path d="M 358 62 C 304 166 232 246 122 316 L 106 322 C 216 248 282 168 332 62 Z" fill="url(#${p}-ridge)"/>
    <path d="M 272 60 C 222 172 158 254 68 334 L 54 330 C 144 250 202 170 246 59 Z" fill="url(#${p}-ridge)"/>

    <!-- 4. Uppermost plush sunlit cloth drape framing corner -->
    <path d="M 46 56 L 268 58 C 214 182 154 274 74 352 C 60 364 52 368 46 366 Z"
          fill="url(#${p}-swag-hi)" stroke="${cStroke}" stroke-width="1.7"/>
    <path d="M 218 58 C 172 174 122 258 54 338" fill="none" stroke="${cSheen}" stroke-width="3.6" opacity="0.68"/>
    <path d="M 156 58 C 122 156 88 228 50 294" fill="none" stroke="${cStroke}" stroke-width="1.5" opacity="0.46"/>

    <!-- Soft cloth tie-back gather band -->
    <path d="M 46 346 C 72 344 96 348 112 360 C 96 372 72 374 46 368 Z"
          fill="${cMid}" stroke="${cStroke}" stroke-width="1.6"/>
    <path d="M 52 354 C 72 352 92 356 106 362" fill="none" stroke="${cTrim}" stroke-width="1.8" opacity="0.82"/>

    <!-- Delicate embroidered golden trim tracing the draped foreground canopy hem (never crossing open sky behind mobile!) -->
    <path d="M 390 64 C 332 176 250 258 138 324 C 118 336 108 348 108 360 C 100 486 98 620 106 750"
          fill="none" stroke="${cTrim}" stroke-width="2.15" opacity="0.86"/>

    <!-- Subtle coloured-pencil gauze texture -->
    <path d="M 44 56 L 498 66 C 452 146 376 206 254 246 C 188 268 134 294 108 358 L 112 752 L 44 754 Z"
          fill="url(#${p}-gauze)" opacity="0.72" stroke="none"/>
  `;

  const starsOverlay = isMoon
    ? `
    <g id="${p}-canopy-stars" fill="#FFF7C8" opacity="0.86">
      ${[
        [136, 134, 4.2], [218, 162, 4.6], [284, 114, 4.0], [344, 128, 3.6],
        [114, 246, 4.0], [84, 386, 3.8], [76, 512, 4.0], [88, 636, 3.8],
        [864, 134, 4.2], [782, 162, 4.6], [716, 114, 4.0], [656, 128, 3.6],
        [886, 246, 4.0], [916, 386, 3.8], [924, 512, 4.0], [912, 636, 3.8],
      ]
        .map(([cx, cy, r]) => `<path d="${sparkleGlintPath(cx!, cy!, r!)}"/>`)
        .join('')}
      <circle cx="176" cy="112" r="1.9"/><circle cx="256" cy="184" r="1.8"/><circle cx="152" cy="212" r="1.8"/>
      <circle cx="824" cy="112" r="1.9"/><circle cx="744" cy="184" r="1.8"/><circle cx="848" cy="212" r="1.8"/>
    </g>`
    : '';

  return `
  <defs>
    ${linGrad(`${p}-drape`, [[0, cDeep, 0.92], [0.46, cMid, 0.84], [0.82, cLight, 0.68], [1, cSheen, 0.42]], 0, 0, 1, 0.22)}
    ${linGrad(`${p}-swag-deep`, [[0, cDeep, 0.86], [0.5, cMid, 0.72], [1, cLight, 0.5]], 0, 0, 0.9, 0.7)}
    ${linGrad(`${p}-swag-mid`, [[0, cDeep, 0.88], [0.46, cLight, 0.74], [1, cSheen, 0.56]], 0, 0, 0.8, 0.8)}
    ${linGrad(`${p}-swag-hi`, [[0, cMid, 0.9], [0.52, cLight, 0.8], [1, cSheen, 0.64]], 0, 0, 0.7, 0.85)}
    ${linGrad(`${p}-trough`, [[0, cStroke, 0.34], [0.55, cDeep, 0.16], [1, cDeep, 0]], 0, 0, 1, 0.4)}
    ${linGrad(`${p}-ridge`, [[0, cSheen, 0.52], [0.6, cLight, 0.18], [1, cSheen, 0]], 0, 0, 1, 0.4)}
    ${paperToothPattern(`${p}-gauze`, cSheen, cStroke, isMoon ? 653 : 659, 0.17, 0.13)}
  </defs>

  <g id="${p}-canopy" stroke-linecap="round" stroke-linejoin="round">
    <g id="${p}-canopy-left">${leftSide}</g>
    <g id="${p}-canopy-right" transform="translate(1000 0) scale(-1 1)">${leftSide}</g>
    ${starsOverlay}
  </g>`;
}

const cloudCanopyMoonMilk: SvgAssetDef = {
  id: 'cloud-bedroom-canopy-moon-milk',
  name: 'Lilac starlight canopy',
  ariaLabel:
    'Lush layered gossamer lilac-periwinkle canopy curtains with sweeping pleats dusted with golden star glints',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: canopyMarkup('{{id}}', 'moon'),
};

const cloudCanopySunrise: SvgAssetDef = {
  id: 'cloud-bedroom-canopy-sunrise',
  name: 'Apricot dawn canopy',
  ariaLabel:
    'Lush layered gossamer apricot-peach and rose-gold canopy curtains with sweeping pleats and golden trim',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: canopyMarkup('{{id}}', 'sunrise'),
};

/* ============================================================================
 * 8. Separated Ambient Glows (z=64: BEHIND mobile z=68 so outlines stay razor-sharp,
 *    ABOVE bed z=50 & cushion z=62 so warm light gently kisses the pillow & headboard!)
 * ============================================================================ */

const cloudGlowMoon: SvgAssetDef = {
  id: 'cloud-bedroom-glow-moon',
  name: 'Moonbeam shimmer glow',
  ariaLabel:
    'Soft luminous golden-moonlight halo behind the hanging mobile casting gentle warm light down onto the bed pillow',
  viewBox: '0 0 560 460',
  anchor: { x: 280, y: 170 },
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-aura', [[0, '#FFFAC8', 0.56], [0.34, '#FFE688', 0.28], [0.68, '#FFD870', 0.08], [1, '#FFD870', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-pillow-kiss', [[0, '#FFF9CE', 0.36], [0.52, '#FFE48C', 0.14], [1, '#FFE48C', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g id="{{id}}-moon-glow" pointer-events="none">
    <ellipse cx="280" cy="154" rx="224" ry="138" fill="url(#{{id}}-aura)"/>
    <!-- Warm moonlight bounce kissing the top of the pillow & cloud headboard -->
    <ellipse cx="164" cy="368" rx="146" ry="78" fill="url(#{{id}}-pillow-kiss)"/>
    <g fill="#FFFBE0" stroke="#D89E2E" stroke-width="0.65">
      <path d="${sparkleGlintPath(112, 134, 7.2)}"/>
      <path d="${sparkleGlintPath(446, 146, 7.6)}"/>
      <path d="${sparkleGlintPath(188, 266, 5.8)}"/>
      <path d="${sparkleGlintPath(364, 272, 6.2)}"/>
    </g>
    <g fill="#FFFCE6" opacity="0.82">
      <circle cx="152" cy="196" r="2.6"/><circle cx="408" cy="204" r="2.5"/>
      <circle cx="280" cy="288" r="2.6"/><circle cx="228" cy="112" r="2.1"/>
      <circle cx="336" cy="116" r="2.1"/>
    </g>
  </g>`,
};

const cloudGlowSun: SvgAssetDef = {
  id: 'cloud-bedroom-glow-sun',
  name: 'Sunrise golden aura',
  ariaLabel:
    'Warm golden-apricot sunrise radiance behind the sun mobile casting soft morning light onto the pillow and headboard',
  viewBox: '0 0 560 460',
  anchor: { x: 280, y: 170 },
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-aura', [[0, '#FFF8C4', 0.58], [0.34, '#FFD07A', 0.3], [0.7, '#FFB074', 0.08], [1, '#FFB074', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-pillow-kiss', [[0, '#FFF6C4', 0.38], [0.52, '#FFD384', 0.15], [1, '#FFD384', 0]], 0.5, 0.5, 0.5)}
  </defs>
  <g id="{{id}}-sun-glow" pointer-events="none">
    <ellipse cx="280" cy="160" rx="230" ry="144" fill="url(#{{id}}-aura)"/>
    <!-- Warm sunrise bounce lighting the seashell headboard & pillow crest -->
    <ellipse cx="164" cy="368" rx="156" ry="82" fill="url(#{{id}}-pillow-kiss)"/>
    <g fill="#FFF8D2" stroke="#DE9034" stroke-width="0.65">
      <path d="${sparkleGlintPath(126, 128, 6.5)}"/>
      <path d="${sparkleGlintPath(436, 136, 6.5)}"/>
      <path d="${sparkleGlintPath(280, 276, 6.0)}"/>
    </g>
    <g fill="#FFF9DC" opacity="0.82">
      <circle cx="176" cy="236" r="2.5"/><circle cx="384" cy="240" r="2.5"/>
      <circle cx="222" cy="108" r="2.1"/><circle cx="342" cy="112" r="2.1"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 9. Foreground Floor Rugs (Fluffy Fuzzy Yarn Pom-Poms & Soft Braided Lilac Mat!)
 * ============================================================================ */

const cloudRugMoon: SvgAssetDef = {
  id: 'cloud-bedroom-rug-moon',
  name: 'Misty lilac cloud mat',
  ariaLabel:
    'Plush braided pastel lilac oval floor mat with soft scalloped crochet border and tiny woven star glints',
  viewBox: '0 0 604 118',
  anchor: { x: 302, y: 60 },
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-mat', [[0, '#CFC0EA'], [0.56, '#A897CE'], [0.88, '#8776B2'], [1, '#6E5E98']], 0.5, 0.45, 0.56)}
    ${cloudPlushPattern('{{id}}-weave', '#EFE8FF', '#5C4D84', 673, 0.28, 0.22)}
  </defs>
  <g id="{{id}}-rug" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="302" cy="64" rx="282" ry="44" fill="#322650" opacity="0.22"/>
    <!-- Soft scalloped braided lilac outer crochet border -->
    ${Array.from({ length: 30 }, (_, i) => {
      const a = (i / 30) * Math.PI * 2;
      const sx = 302 + Math.cos(a) * 260;
      const sy = 59 + Math.sin(a) * 39;
      return `<ellipse cx="${round2(sx)}" cy="${round2(sy)}" rx="18" ry="8.5" fill="#BEB0E2" stroke="${CLOUD_INK_COOL}" stroke-width="1.45"/>`;
    }).join('\n    ')}
    <ellipse cx="302" cy="59" rx="254" ry="37" fill="url(#{{id}}-mat)" stroke="${CLOUD_INK_COOL}" stroke-width="1.8"/>
    <ellipse cx="302" cy="59" rx="254" ry="37" fill="url(#{{id}}-weave)" opacity="0.88"/>
    ${[
      [230, 32, '#E2D8F8'],
      [198, 27, '#7564A0'],
      [166, 22, '#E2D8F8'],
      [130, 17, '#7564A0'],
      [92, 12, '#E2D8F8'],
    ]
      .map(
        ([rx, ry, col]) =>
          `<ellipse cx="302" cy="59" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-width="1.65" stroke-dasharray="10 5" opacity="0.68"/>`,
      )
      .join('\n    ')}
    <g fill="#FFF6CC" opacity="0.72">
      <path d="${sparkleGlintPath(184, 62, 5.5, 0.45)}"/>
      <path d="${sparkleGlintPath(302, 58, 7.0, 0.45)}"/>
      <path d="${sparkleGlintPath(422, 62, 5.5, 0.45)}"/>
      <circle cx="242" cy="70" r="2.0"/><circle cx="364" cy="70" r="2.0"/>
    </g>
  </g>`,
};

function storybookPomPomRing(p: string): string {
  const palettes: ReadonlyArray<readonly [string, string, string]> = [
    ['#F7C49A', '#DF8E62', '#FFF4E2'], // peach
    ['#EE9189', '#C8635E', '#FFE6E2'], // coral
    ['#FAF1DC', '#D8C09B', '#FFFFFF'], // cream
    ['#F7D586', '#D5A042', '#FFF8DA'], // butter gold
    ['#EC9F98', '#C46E6A', '#FFEAE6'], // dusty rose
    ['#F3AE80', '#CE7B4C', '#FFECD6'], // apricot
  ];
  const count = 30;
  const rx = 250;
  const ry = 38.5;
  const cx0 = 302;
  const cy0 = 58;

  const balls: Array<{ x: number; y: number; r: number; pal: readonly [string, string, string]; idx: number }> = [];
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    const x = cx0 + Math.cos(a) * rx;
    const y = cy0 + Math.sin(a) * ry;
    const depthScale = 0.86 + ((Math.sin(a) + 1) / 2) * 0.25;
    balls.push({ x, y, r: 16.8 * depthScale, pal: palettes[i % palettes.length]!, idx: i });
  }
  balls.sort((a, b) => a.y - b.y);

  const renderBall = (b: (typeof balls)[number]) => {
    const [mid, shade, hi] = b.pal;
    const x = round2(b.x);
    const y = round2(b.y);
    const r = round2(b.r);
    const rr = round2(r * 0.85);
    const fuzzD = fuzzyPomPomPath(x, y, r, rr, 11, b.idx * 1.9);
    return `
    <g>
      <ellipse cx="${x}" cy="${round2(y + rr * 0.72)}" rx="${round2(r * 0.96)}" ry="${round2(rr * 0.56)}" fill="#5E301C" opacity="0.24"/>
      <path d="${fuzzD}" fill="${mid}" stroke="${shade}" stroke-width="1.3"/>
      <path d="${fuzzD}" fill="url(#${p}-pom-fuzz)" opacity="0.92" stroke="none"/>
      <path d="M ${round2(x - r * 0.72)} ${round2(y + rr * 0.16)} A ${round2(r * 0.78)} ${round2(rr * 0.74)} 0 0 0 ${round2(x + r * 0.72)} ${round2(y + rr * 0.16)}"
            fill="none" stroke="${shade}" stroke-width="3.2" opacity="0.62"/>
      <ellipse cx="${round2(x - r * 0.22)}" cy="${round2(y - rr * 0.28)}" rx="${round2(r * 0.38)}" ry="${round2(rr * 0.3)}" fill="${hi}" opacity="0.66"/>
    </g>`;
  };

  const back = balls.filter((b) => b.y <= cy0).map(renderBall).join('');
  const front = balls.filter((b) => b.y > cy0).map(renderBall).join('');
  return `${back}
    <!-- Plush shaggy cream-vanilla woollen fleece oval centre -->
    <ellipse cx="${cx0}" cy="${cy0}" rx="236" ry="33" fill="url(#${p}-fluff)" stroke="#C8A986" stroke-width="1.6"/>
    <ellipse cx="${cx0}" cy="${cy0}" rx="236" ry="33" fill="url(#${p}-pom-fuzz)" opacity="0.96"/>
    <ellipse cx="${cx0}" cy="${cy0}" rx="224" ry="29" fill="none" stroke="#B9916B" stroke-width="2.2" opacity="0.28"/>
    <ellipse cx="${cx0}" cy="${cy0}" rx="194" ry="24" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-dasharray="7 5" opacity="0.68"/>
    ${front}`;
}

const cloudRugPompom: SvgAssetDef = {
  id: 'cloud-bedroom-rug-pompom',
  name: 'Sunrise pom-pom mat',
  ariaLabel:
    'Fluffy cream fleece oval rug encircled by 30 fuzzy pastel peach, coral, butter-yellow, and rose yarn pom-poms',
  viewBox: '0 0 604 118',
  anchor: { x: 302, y: 60 },
  group: 'room-support',
  body: `
  <defs>
    ${radGrad('{{id}}-fluff', [[0, '#FFFDF7'], [0.62, '#FAF0DE'], [0.9, '#EAD4B6'], [1, '#D4B692']], 0.5, 0.44, 0.56)}
    ${cloudPlushPattern('{{id}}-pom-fuzz', '#FFFDF8', '#BA8664', 683, 0.38, 0.28)}
  </defs>
  <g id="{{id}}-rug" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="302" cy="65" rx="276" ry="44" fill="#5A2F18" opacity="0.22"/>
    ${storybookPomPomRing('{{id}}')}
  </g>`,
};

/* ============================================================================
 * 10. Room Art Definition (Preserves every runtime ID, slot ID, look & metadata)
 * ============================================================================ */

export const cloudBedroomArt: RoomArtDefinition = {
  roomId: 'cloud-bedroom',
  name: 'Cloud Bedroom',
  storey: 2,
  column: 'Centre',
  family: 'Magical',
  lookNames: ['Moon Milk', 'Peach Sunrise'],
  shell: cloudBedroomShell,
  shellOverlay: cloudBedroomOverlay,
  supportingAssets: [
    cloudBedroomOverlay,
    cloudWallMoonMilk,
    cloudWallSunrise,
    cloudFloorMoonMilk,
    cloudFloorSunrise,
    cloudCanopyMoonMilk,
    cloudCanopySunrise,
    cloudGlowMoon,
    cloudGlowSun,
    cloudRugMoon,
    cloudRugPompom,
  ],
  pairAssets: [
    cloudBedroomBedA,
    cloudBedroomBedB,
    cloudBedroomMobileA,
    cloudBedroomMobileB,
    cloudBedroomCushionA,
    cloudBedroomCushionB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Sky backdrop',
      slotType: 'wallpaper',
      x: 44,
      y: 48,
      width: 912,
      height: 592,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 264, y: 170 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 44,
      y: 602,
      width: 912,
      height: 158,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 844, y: 700 },
    },
    {
      slotId: 'curtain',
      label: 'Canopy drapes',
      slotType: 'curtain',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      hotspot: { x: 164, y: 204 },
    },
    {
      slotId: 'rug',
      label: 'Floor mat',
      slotType: 'rug',
      x: 304,
      y: 638,
      width: 594,
      height: 116,
      zIndex: 42,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 616, y: 696 },
    },
    {
      slotId: 'bed',
      label: 'Cloud bed',
      slotType: 'bed',
      x: 92,
      y: 316,
      width: 760,
      height: 400,
      zIndex: 50,
      editable: true,
      hotspot: { x: 456, y: 540 },
    },
    {
      slotId: 'cushion',
      label: 'Cloud pillow',
      slotType: 'cushion',
      x: 274,
      y: 416,
      width: 224,
      height: 140,
      zIndex: 62,
      editable: true,
      acceptsSharedTypes: ['cushion'],
      subAnchors: {
        star: { x: 267, y: 396, width: 182, height: 138 },
        rainbow: { x: 270, y: 428, width: 245, height: 128 },
      },
      hotspot: { x: 382, y: 482 },
    },
    {
      slotId: 'ambient',
      label: 'Mobile glow',
      slotType: 'ambient',
      x: 220,
      y: 74,
      width: 560,
      height: 460,
      zIndex: 64,
      editable: true,
      hotspot: { x: 618, y: 176 },
    },
    {
      slotId: 'mobile',
      label: 'Ceiling mobile',
      slotType: 'lamp',
      x: 332,
      y: 74,
      width: 336,
      height: 274,
      zIndex: 68,
      editable: true,
      acceptsSharedTypes: ['lamp'],
      subAnchors: {
        moon: { x: 334, y: 74, width: 332, height: 272 },
        sun: { x: 318, y: 74, width: 356, height: 286 },
      },
      hotspot: { x: 500, y: 208 },
    },
  ],
  catalogueItems: [
    // Pair items (strip order 1..6)
    {
      assetId: 'cloud-bedroom-bed-a',
      slotId: 'bed',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Special',
      starter: true,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      stripOrder: 1,
    },
    {
      assetId: 'cloud-bedroom-bed-b',
      slotId: 'bed',
      slotType: 'bed',
      category: 'furniture',
      tier: 'Luxury',
      starter: false,
      collections: ['Rainbow Dreams', 'Under the Sea'],
      stripOrder: 2,
    },
    {
      assetId: 'cloud-bedroom-mobile-a',
      slotId: 'mobile',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      stripOrder: 3,
    },
    {
      assetId: 'cloud-bedroom-mobile-b',
      slotId: 'mobile',
      slotType: 'lamp',
      category: 'lamps',
      tier: 'Special',
      starter: false,
      collections: ['Rainbow Dreams', 'Fairy Garden'],
      stripOrder: 4,
    },
    {
      assetId: 'cloud-bedroom-cushion-a',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      stripOrder: 5,
    },
    {
      assetId: 'cloud-bedroom-cushion-b',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
      stripOrder: 6,
    },
    // Supporting room finishes & accents
    {
      assetId: 'cloud-bedroom-wall-moon-milk',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-wall-sunrise',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams'],
    },
    {
      assetId: 'cloud-bedroom-floor-moon-milk',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-floor-sunrise',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
    },
    {
      assetId: 'cloud-bedroom-canopy-moon-milk',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars', 'Fairy Garden'],
    },
    {
      assetId: 'cloud-bedroom-canopy-sunrise',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Special',
      starter: false,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
    },
    {
      assetId: 'cloud-bedroom-rug-moon',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-rug-pompom',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
    },
    {
      assetId: 'cloud-bedroom-glow-moon',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['Moon and Stars'],
    },
    {
      assetId: 'cloud-bedroom-glow-sun',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'special-room-features',
      tier: 'Standard',
      starter: false,
      collections: ['Rainbow Dreams'],
    },
  ],
  lookA: {
    wallpaper: 'cloud-bedroom-wall-moon-milk',
    floor: 'cloud-bedroom-floor-moon-milk',
    curtain: 'cloud-bedroom-canopy-moon-milk',
    rug: 'cloud-bedroom-rug-moon',
    bed: 'cloud-bedroom-bed-a',
    cushion: 'cloud-bedroom-cushion-a',
    mobile: 'cloud-bedroom-mobile-a',
    ambient: 'cloud-bedroom-glow-moon',
  },
  lookB: {
    wallpaper: 'cloud-bedroom-wall-sunrise',
    floor: 'cloud-bedroom-floor-sunrise',
    curtain: 'cloud-bedroom-canopy-sunrise',
    rug: 'cloud-bedroom-rug-pompom',
    bed: 'cloud-bedroom-bed-b',
    cushion: 'cloud-bedroom-cushion-b',
    mobile: 'cloud-bedroom-mobile-b',
    ambient: 'cloud-bedroom-glow-sun',
  },
  starterLayout: {
    wallpaper: 'cloud-bedroom-wall-moon-milk',
    floor: 'cloud-bedroom-floor-moon-milk',
    curtain: 'cloud-bedroom-canopy-moon-milk',
    rug: 'cloud-bedroom-rug-moon',
    bed: 'cloud-bedroom-bed-a',
    cushion: 'cloud-bedroom-cushion-a',
    mobile: 'cloud-bedroom-mobile-a',
    ambient: 'cloud-bedroom-glow-moon',
  },
};
