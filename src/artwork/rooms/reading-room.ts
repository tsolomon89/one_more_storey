import type { RoomArtDefinition, SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  linGrad,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  seededRng,
  storybookRoomFrameMarkup,
  velvetToothPattern,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

// Shared twin arched window glass geometry calibrated to 03-Reading-Room.png [284, 117, 805, 450]
const LEFT_GLASS_PATH = 'M308 438 L308 248 C308 178 352 140 414 140 C476 140 520 178 520 248 L520 438 Z';
const RIGHT_GLASS_PATH = 'M568 438 L568 248 C568 178 612 140 674 140 C736 140 780 178 780 248 L780 438 Z';

/**
 * Heart-shaped / 3-lobed cottage ivy leaf centered at stem base (0,0) pointing toward (+len, 0).
 */
function cottageIvyLeafMarkup(len = 28, width = 20, fill = '#84A838', stroke = '#43581B'): string {
  const hw = width / 2;
  return `
    <path d="M0 0 C${round2(len * 0.14)} ${round2(-hw * 0.95)} ${round2(len * 0.45)} ${round2(-hw * 1.15)} ${round2(len * 0.66)} ${round2(-hw * 0.56)} C${round2(len * 0.8)} ${round2(-hw * 0.34)} ${round2(len * 0.92)} ${round2(-hw * 0.14)} ${len} 0 C${round2(len * 0.92)} ${round2(hw * 0.14)} ${round2(len * 0.8)} ${round2(hw * 0.34)} ${round2(len * 0.66)} ${round2(hw * 0.56)} C${round2(len * 0.45)} ${round2(hw * 1.15)} ${round2(len * 0.14)} ${round2(hw * 0.95)} 0 0 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.05"/>
    <path d="M1 0 Q${round2(len * 0.52)} 0 ${round2(len * 0.88)} 0 M${round2(len * 0.34)} 0 L${round2(len * 0.52)} ${round2(-hw * 0.54)} M${round2(len * 0.36)} 0 L${round2(len * 0.54)} ${round2(hw * 0.54)} M${round2(len * 0.62)} 0 L${round2(len * 0.74)} ${round2(-hw * 0.32)}"
          fill="none" stroke="${stroke}" stroke-width="0.72" opacity="0.75"/>`;
}

function buildReadingRoomShellBody(): string {
  const buildWindowArch = (
    cx: number,
    outerLeft: number,
    outerRight: number,
    glassLeft: number,
    glassRight: number,
    sideTag: string,
  ) => {
    const revLeft = glassLeft - 11;
    const revRight = glassRight + 11;
    const m1 = round2(glassLeft + (glassRight - glassLeft) * 0.25);
    const m2 = cx;
    const m3 = round2(glassLeft + (glassRight - glassLeft) * 0.75);
    return `
    <g id="{{id}}-win-${sideTag}">
      <path d="M${outerLeft + 3} 444 L${outerLeft + 3} 246 C${outerLeft + 3} 164 ${cx - 72} 119 ${cx + 2} 119 C${cx + 76} 119 ${outerRight + 3} 164 ${outerRight + 3} 246 L${outerRight + 3} 444 Z"
            fill="#56280E" opacity="0.2"/>
      <!-- Carved honey-oak outer arch casing (ring cutout keeps exterior garden transparent!) -->
      <path fill-rule="evenodd"
            d="M${outerLeft} 440 L${outerLeft} 244 C${outerLeft} 162 ${cx - 74} 117 ${cx} 117 C${cx + 74} 117 ${outerRight} 162 ${outerRight} 244 L${outerRight} 440 Z
               M${revLeft} 438 L${revLeft} 246 C${revLeft} 170 ${cx - 68} 129 ${cx} 129 C${cx + 68} 129 ${revRight} 170 ${revRight} 246 L${revRight} 438 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path fill-rule="evenodd"
            d="M${outerLeft} 440 L${outerLeft} 244 C${outerLeft} 162 ${cx - 74} 117 ${cx} 117 C${cx + 74} 117 ${outerRight} 162 ${outerRight} 244 L${outerRight} 440 Z
               M${revLeft} 438 L${revLeft} 246 C${revLeft} 170 ${cx - 68} 129 ${cx} 129 C${cx + 68} 129 ${revRight} 170 ${revRight} 246 L${revRight} 438 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.5"/>
      <path d="M${outerLeft + 7} 436 L${outerLeft + 7} 246 C${outerLeft + 7} 168 ${cx - 69} 124 ${cx} 124 C${cx + 69} 124 ${outerRight - 7} 168 ${outerRight - 7} 246 L${outerRight - 7} 436"
            fill="none" stroke="#FFF2C4" stroke-width="1.4" opacity="0.78"/>
      <!-- Deep wooden recessed window reveal -->
      <path fill-rule="evenodd"
            d="M${revLeft} 438 L${revLeft} 246 C${revLeft} 170 ${cx - 68} 129 ${cx} 129 C${cx + 68} 129 ${revRight} 170 ${revRight} 246 L${revRight} 438 Z
               M${glassLeft} 438 L${glassLeft} 248 C${glassLeft} 178 ${cx - 62} 140 ${cx} 140 C${cx + 62} 140 ${glassRight} 178 ${glassRight} 248 L${glassRight} 438 Z"
            fill="url(#{{id}}-reveal)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
      <path fill-rule="evenodd"
            d="M${revLeft + 1} 438 L${revLeft + 1} 246 C${revLeft + 1} 171 ${cx - 68} 130 ${cx} 130 C${cx + 50} 130 ${revRight - 8} 160 ${revRight - 2} 218 L${glassRight - 5} 220 C${glassRight - 14} 170 ${cx + 46} 140 ${cx} 140 C${cx - 62} 140 ${glassLeft} 178 ${glassLeft} 248 L${glassLeft} 438 Z"
            fill="#56280E" opacity="0.34"/>
      <!-- Leaded glazing mullions & curved fan arch -->
      <g stroke="#5E3213" stroke-width="5.8" opacity="0.18">
        <line x1="${m1 + 2}" y1="158" x2="${m1 + 2}" y2="438"/>
        <line x1="${m2 + 2}" y1="140" x2="${m2 + 2}" y2="438"/>
        <line x1="${m3 + 2}" y1="158" x2="${m3 + 2}" y2="438"/>
        <line x1="${glassLeft}" y1="248" x2="${glassRight}" y2="248"/>
        <line x1="${glassLeft}" y1="312" x2="${glassRight}" y2="312"/>
        <line x1="${glassLeft}" y1="376" x2="${glassRight}" y2="376"/>
      </g>
      <g stroke="#C68334" stroke-width="4.8" fill="none">
        <path d="M${glassLeft + 22} 246 C${glassLeft + 22} 196 ${cx - 46} 168 ${cx} 168 C${cx + 46} 168 ${glassRight - 22} 196 ${glassRight - 22} 246" stroke-width="4.2"/>
        <line x1="${cx}" y1="140" x2="${cx}" y2="246"/>
        <line x1="${round2(cx - 44)}" y1="152" x2="${round2(cx - 26)}" y2="180" stroke-width="3.8"/>
        <line x1="${round2(cx + 44)}" y1="152" x2="${round2(cx + 26)}" y2="180" stroke-width="3.8"/>
        <line x1="${m1}" y1="176" x2="${m1}" y2="438" stroke-width="4.4"/>
        <line x1="${m2}" y1="140" x2="${m2}" y2="438" stroke-width="5.2"/>
        <line x1="${m3}" y1="176" x2="${m3}" y2="438" stroke-width="4.4"/>
        <line x1="${glassLeft}" y1="246" x2="${glassRight}" y2="246" stroke-width="5.2"/>
        <line x1="${glassLeft}" y1="310" x2="${glassRight}" y2="310" stroke-width="4.4"/>
        <line x1="${glassLeft}" y1="374" x2="${glassRight}" y2="374" stroke-width="4.4"/>
      </g>
      <g stroke="#FDE4A6" stroke-width="1.3" opacity="0.86" fill="none">
        <path d="M${glassLeft + 22} 244 C${glassLeft + 22} 194 ${cx - 46} 166 ${cx} 166 C${cx + 46} 166 ${glassRight - 22} 194 ${glassRight - 22} 244"/>
        <line x1="${m1 + 1.4}" y1="176" x2="${m1 + 1.4}" y2="438"/>
        <line x1="${m2 + 1.6}" y1="140" x2="${m2 + 1.6}" y2="438"/>
        <line x1="${m3 + 1.4}" y1="176" x2="${m3 + 1.4}" y2="438"/>
        <line x1="${glassLeft}" y1="244.4" x2="${glassRight}" y2="244.4"/>
        <line x1="${glassLeft}" y1="308.4" x2="${glassRight}" y2="308.4"/>
        <line x1="${glassLeft}" y1="372.4" x2="${glassRight}" y2="372.4"/>
      </g>
      <path d="M${glassLeft} 438 L${glassLeft} 248 C${glassLeft} 178 ${cx - 62} 140 ${cx} 140 C${cx + 62} 140 ${glassRight} 178 ${glassRight} 248 L${glassRight} 438 Z"
            fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
    </g>`;
  };

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 3109)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C6', '#693412', 3119, 0.16, 0.14)}
    ${linGrad('{{id}}-reveal', [[0, '#9B5A20'], [0.48, '#C8853A'], [1, '#783E14']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-sunray', [[0, '#FFFBE0', 0.22], [0.52, '#FFF1BA', 0.11], [1, '#FFF1BA', 0]], 0.72, 0, 0.18, 1)}
    ${linGrad('{{id}}-glass-sheen', [[0, '#FFFEE8', 0.22], [0.55, '#FFF8D0', 0.08], [1, '#FFF8D0', 0]], 0.8, 0, 0.2, 1)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-glass-glint" pointer-events="none">
      <path d="M398 142 L512 142 L416 438 L312 438 Z" fill="url(#{{id}}-glass-sheen)"/>
      <path d="M658 142 L772 142 L676 438 L572 438 Z" fill="url(#{{id}}-glass-sheen)"/>
    </g>

    <g id="{{id}}-twin-windows">
      ${buildWindowArch(414, 284, 544, 308, 520, 'left')}
      ${buildWindowArch(674, 544, 804, 568, 780, 'right')}
      <rect x="536" y="216" width="16" height="224" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <line x1="543" y1="220" x2="543" y2="436" stroke="#FCE3A4" stroke-width="1.3" opacity="0.65"/>
      <!-- Continuous projecting honey-oak window sill directly matching [284..805, bottom y=450] -->
      <rect x="284" y="446" width="520" height="8" rx="4" fill="#4E210A" opacity="0.22"/>
      <rect x="282" y="435" width="524" height="15" rx="4" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <rect x="282" y="435" width="524" height="15" rx="4" fill="url(#{{id}}-wg-h)" opacity="0.54"/>
      <rect x="282" y="435" width="524" height="15" rx="4" fill="url(#{{id}}-tooth)" opacity="0.5"/>
      <line x1="290" y1="439" x2="798" y2="439" stroke="#FFF4CA" stroke-width="1.6" opacity="0.82"/>
    </g>

    <g id="{{id}}-sunbeams" pointer-events="none">
      <polygon points="414,142 520,142 332,620 220,620" fill="url(#{{id}}-sunray)"/>
      <polygon points="674,142 780,142 612,620 500,620" fill="url(#{{id}}-sunray)"/>
    </g>
  </g>`;
}

function buildOrchardWallBody(): string {
  const r = seededRng(3203);
  // Warm backlit sunlit orchard canopy mass + crisp individual leaves (matching 03-Reading-Room.png's lush pear tree!)
  const canopyGlow: string[] = [];
  const massCols = ['#7BA332', '#99BC40', '#BBD254', '#658D2B', '#CEDE62'];
  for (let i = 0; i < 64; i += 1) {
    const inLeft = i < 42;
    const cx = round2(inLeft ? 310 + r() * 208 : 570 + r() * 208);
    const cy = round2(inLeft ? 144 + r() * 192 : 144 + r() * 124);
    if (!inLeft && cx > 670 && cy > 205) continue;
    const rx = round2(18 + r() * 24);
    const ry = round2(13 + r() * 18);
    canopyGlow.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${massCols[i % massCols.length]}" opacity="${round2(0.42 + r() * 0.3)}"/>`,
    );
  }
  const canopyLeaves: string[] = [];
  const shadowCols = ['#587C28', '#688F30', '#4D7023', '#739A36'];
  const sunlitCols = ['#94B83E', '#B4CE4E', '#CEE062', '#84A836', '#DCE672'];
  for (let i = 0; i < 120; i += 1) {
    const inLeft = i < 74;
    const lx = round2(inLeft ? 306 + r() * 214 : 566 + r() * 214);
    const ly = round2(inLeft ? 142 + r() * 215 : 142 + r() * 140);
    if (!inLeft && lx > 675 && ly > 205 && ly < 295) continue;
    const rot = round2((r() - 0.5) * 320);
    const sc = round2(0.84 + r() * 0.56);
    const col = i % 3 === 0 ? shadowCols[i % shadowCols.length]! : sunlitCols[i % sunlitCols.length]!;
    canopyLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(25, 13, col, '#4E681E')}</g>`,
    );
  }
  // Sunlit foreground garden bushes along lower windowpanes
  const gardenBushes: string[] = [];
  const bushCols = ['#84A838', '#9FBE46', '#6D922E', '#B9CE54', '#5C8126'];
  for (let i = 0; i < 42; i += 1) {
    const bx = round2(306 + r() * 476);
    const by = round2(354 + r() * 88);
    const rx = round2(12 + r() * 20);
    const ry = round2(8 + r() * 14);
    gardenBushes.push(
      `<ellipse cx="${bx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${bushCols[i % bushCols.length]}" opacity="${round2(0.58 + r() * 0.3)}"/>`,
    );
  }

  // Crisp glowing golden hanging orchard pears nestled inside calibrated left/right panes (308..520 & 568..780)
  const pearSpecs: ReadonlyArray<readonly [number, number, number, number]> = [
    [336, 246, 0.94, -8], [374, 198, 0.9, 6], [412, 254, 0.94, -5], [454, 222, 0.88, 10],
    [486, 266, 0.9, -6], [354, 306, 0.86, 5], [434, 320, 0.88, -8], [492, 298, 0.82, 7],
    [602, 218, 0.92, 8], [648, 260, 0.86, -6], [702, 204, 0.88, 5], [748, 240, 0.82, -9],
  ];
  const pearsMarkup = pearSpecs
    .map(
      ([px, py, sc, rot]) => `
      <g transform="translate(${px} ${py}) rotate(${rot}) scale(${sc})">
        <path d="M0 -13 C0 -18 2 -21 4 -23" fill="none" stroke="#5A3618" stroke-width="1.4"/>
        <path d="M0 -13 C4 -13 6 -5 9 1 C13 9 9 19 0 19 C-9 19 -13 9 -9 1 C-6 -5 -4 -13 0 -13 Z"
              fill="url(#{{id}}-pear-orb)" stroke="#8B5A1A" stroke-width="1.15"/>
        <path d="M-3.5 3 C-5.5 8 -3.5 13 -1 15" fill="none" stroke="#FFFBD0" stroke-width="1.35" opacity="0.72"/>
      </g>`,
    )
    .join('');

  return `
  <defs>
    ${linGrad('{{id}}-plaster', [[0, '#DFBC88'], [0.22, '#F2D9AA'], [0.64, '#F9E8C4'], [1, '#E7C794']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sun-wall', [[0, '#FFF8DE', 0.56], [0.55, '#FCECC0', 0.22], [1, '#E2BE84', 0]], 0.54, 0.42, 0.56)}
    ${linGrad('{{id}}-top-vignette', [[0, '#8C5322', 0.2], [0.5, '#B2763B', 0.05], [1, '#B2763B', 0]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-sky', [[0, '#BAE0F4'], [0.42, '#E4F3FA'], [0.76, '#FFF8D2'], [1, '#E8F2BA']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-far', [[0, '#9FB7CA'], [1, '#84A5AC']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-mid', [[0, '#8FB564'], [1, '#689143']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-near', [[0, '#84AC3E'], [1, '#587E2A']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-pear-orb', [[0, '#FFF8BC'], [0.42, '#F5D252'], [0.85, '#CF9624'], [1, '#A46F14']], 0.36, 0.3, 0.72)}
    ${paperToothPattern('{{id}}-plaster-tooth', '#FFF9E2', '#9C6834', 3217, 0.16, 0.13)}
    <clipPath id="{{id}}-twin-pane">
      <path d="${LEFT_GLASS_PATH} ${RIGHT_GLASS_PATH}"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-plaster-group">
      <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-plaster)"/>
      <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-sun-wall)"/>
      <polygon points="826,136 952,86 952,248 826,318" fill="#FFF9DE" opacity="0.34"/>
      <polygon points="826,332 952,268 952,420 826,476" fill="#FFF7D4" opacity="0.26"/>
      <polygon points="56,220 172,170 172,346 56,412" fill="#FFF8DA" opacity="0.2"/>
      <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-plaster-tooth)"/>
      <rect x="40" y="44" width="920" height="114" fill="url(#{{id}}-top-vignette)"/>
    </g>

    <g id="{{id}}-orchard-garden" clip-path="url(#{{id}}-twin-pane)">
      <rect x="186" y="134" width="628" height="314" fill="url(#{{id}}-sky)"/>
      <ellipse cx="320" cy="192" rx="76" ry="18" fill="#FFFFFF" opacity="0.54"/>
      <ellipse cx="676" cy="204" rx="86" ry="20" fill="#FFFCE8" opacity="0.54"/>
      <path d="M186 322 Q290 282 402 304 Q520 268 646 300 Q730 274 814 298 L814 448 L186 448 Z" fill="url(#{{id}}-hill-far)"/>
      <path d="M186 346 Q314 308 456 334 Q596 300 732 328 Q780 316 814 330 L814 448 L186 448 Z" fill="url(#{{id}}-hill-mid)"/>
      <path d="M186 378 Q340 348 500 370 Q666 344 814 372 L814 448 L186 448 Z" fill="url(#{{id}}-hill-near)"/>
      <!-- Subtle sunlit orchard branches -->
      <g fill="none" stroke="#6E4A26" stroke-width="4" opacity="0.55">
        <path d="M192 184 C258 170 326 182 404 222"/>
        <path d="M192 268 C252 252 318 264 388 294"/>
        <path d="M808 176 C738 170 664 188 594 224"/>
      </g>
      ${gardenBushes.join('\n      ')}
      ${canopyGlow.join('\n      ')}
      ${canopyLeaves.join('\n      ')}
      ${pearsMarkup}
    </g>
  </g>`;
}

function buildWildflowerWallBody(): string {
  const r = seededRng(3313);
  // Sunlit overhanging lemon-green orchard branches in upper arches
  const canopyGlow: string[] = [];
  const treeCols = ['#8CAF3E', '#B4CE4E', '#749932', '#CFE064', '#9CBE44'];
  for (let i = 0; i < 36; i += 1) {
    const gx = round2(306 + r() * 476);
    const gy = round2(140 + r() * 100);
    if (gx > 372 && gx < 476 && gy > 186) continue;
    if (gx > 626 && gx < 732 && gy > 186) continue;
    canopyGlow.push(
      `<ellipse cx="${gx}" cy="${gy}" rx="${round2(16 + r() * 20)}" ry="${round2(11 + r() * 14)}" fill="${treeCols[i % treeCols.length]}" opacity="${round2(0.36 + r() * 0.28)}"/>`,
    );
  }
  const canopyLeaves: string[] = [];
  for (let i = 0; i < 76; i += 1) {
    const lx = round2(306 + r() * 476);
    const ly = round2(140 + r() * 114);
    if (lx > 374 && lx < 472 && ly > 196) continue;
    if (lx > 630 && lx < 728 && ly > 196) continue;
    const rot = round2((r() - 0.5) * 300);
    const sc = round2(0.8 + r() * 0.48);
    canopyLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(24, 12, treeCols[i % treeCols.length]!, '#4E691E')}</g>`,
    );
  }

  // Abundant vivid sunlit wildflower meadow filling lower half of BOTH twin windows!
  const meadowClumps: string[] = [];
  const flowerCols = ['#F284A8', '#BE92EC', '#FCE272', '#FFFDF6', '#E56D96', '#A878DE', '#F9C84E'];
  for (let i = 0; i < 165; i += 1) {
    const fx = round2(308 + r() * 472);
    const fy = round2(304 + r() * 134);
    const col = flowerCols[i % flowerCols.length]!;
    const depth = round2(0.65 + ((fy - 304) / 136) * 0.72);
    if (i % 4 === 1) {
      meadowClumps.push(
        `<g transform="translate(${fx} ${fy}) scale(${depth})">
          <line x1="0" y1="22" x2="0" y2="-10" stroke="#4D6E22" stroke-width="1.4"/>
          <ellipse cx="0" cy="-9" rx="3.4" ry="6.5" fill="${col}"/>
          <ellipse cx="-3" cy="-2" rx="2.8" ry="4.4" fill="#9E70D4"/>
          <ellipse cx="3" cy="-1" rx="2.8" ry="4.4" fill="#CBA8F4"/>
          <ellipse cx="-2.4" cy="5" rx="2.5" ry="3.8" fill="#B284E4"/>
        </g>`,
      );
    } else if (i % 4 === 0) {
      // Multi-petal cosmos / daisy flower
      const rad = round2(4.2 * depth);
      meadowClumps.push(
        `<g transform="translate(${fx} ${fy})">
          <line x1="0" y1="${round2(rad + 18)}" x2="0" y2="0" stroke="#537426" stroke-width="1.3"/>
          <circle cx="${round2(-rad * 0.75)}" cy="0" r="${round2(rad * 0.68)}" fill="${col}"/>
          <circle cx="${round2(rad * 0.75)}" cy="0" r="${round2(rad * 0.68)}" fill="${col}"/>
          <circle cx="0" cy="${round2(-rad * 0.75)}" r="${round2(rad * 0.68)}" fill="${col}"/>
          <circle cx="0" cy="${round2(rad * 0.75)}" r="${round2(rad * 0.68)}" fill="${col}"/>
          <circle cx="0" cy="0" r="${round2(rad * 0.56)}" fill="#F6C638"/>
        </g>`,
      );
    } else {
      const rad = round2(4.0 * depth);
      meadowClumps.push(
        `<g transform="translate(${fx} ${fy})">
          <line x1="0" y1="${round2(rad + 14)}" x2="0" y2="0" stroke="#567628" stroke-width="1.15" opacity="0.82"/>
          <circle cx="0" cy="0" r="${rad}" fill="${col}" opacity="0.95"/>
          <circle cx="0" cy="0" r="${round2(rad * 0.44)}" fill="#F6C846"/>
        </g>`,
      );
    }
  }

  return `
  <defs>
    ${linGrad('{{id}}-rose-wall', [[0, '#C7A2B1'], [0.24, '#E0C4CE'], [0.64, '#EED9DF'], [1, '#D4B2BF']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-sun-wall', [[0, '#FFF4F6', 0.48], [0.54, '#F5DDE4', 0.18], [1, '#B3899B', 0]], 0.56, 0.42, 0.56)}
    ${linGrad('{{id}}-top-vignette', [[0, '#6B4258', 0.22], [0.52, '#8F6078', 0.06], [1, '#8F6078', 0]], 0, 0, 0, 1)}
    ${linGrad('{{id}}-sky', [[0, '#B5D9F2'], [0.46, '#DFF0FA'], [0.8, '#FFF6D0'], [1, '#E6EEBC']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-far', [[0, '#9DB4CA'], [1, '#849DB5']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-mid', [[0, '#8FB472'], [1, '#6C944E']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-meadow', [[0, '#96B954'], [0.55, '#789E3C'], [1, '#587E2B']], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-plaster-tooth', '#FFF4F7', '#7A4E64', 3323, 0.15, 0.12)}
    <clipPath id="{{id}}-twin-pane">
      <path d="${LEFT_GLASS_PATH} ${RIGHT_GLASS_PATH}"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-plaster-group">
      <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-rose-wall)"/>
      <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-sun-wall)"/>
      <polygon points="826,144 952,92 952,254 826,322" fill="#FFF3D6" opacity="0.34"/>
      <polygon points="826,338 952,274 952,424 826,480" fill="#FFECC8" opacity="0.26"/>
      <rect x="40" y="44" width="920" height="584" fill="url(#{{id}}-plaster-tooth)"/>
      <rect x="40" y="44" width="920" height="114" fill="url(#{{id}}-top-vignette)"/>
    </g>

    <g id="{{id}}-wildflower-meadow" clip-path="url(#{{id}}-twin-pane)">
      <rect x="186" y="134" width="628" height="314" fill="url(#{{id}}-sky)"/>
      <ellipse cx="340" cy="192" rx="78" ry="18" fill="#FFFFFF" opacity="0.56"/>
      <ellipse cx="660" cy="200" rx="86" ry="20" fill="#FFFDF0" opacity="0.56"/>
      <path d="M186 292 Q310 252 436 282 Q564 248 694 278 Q756 262 814 278 L814 448 L186 448 Z" fill="url(#{{id}}-hill-far)"/>
      <path d="M186 320 Q336 286 500 312 Q656 282 814 312 L814 448 L186 448 Z" fill="url(#{{id}}-hill-mid)"/>
      <path d="M186 344 Q360 322 520 340 Q680 320 814 342 L814 448 L186 448 Z" fill="url(#{{id}}-meadow)"/>
      ${canopyGlow.join('\n      ')}
      ${canopyLeaves.join('\n      ')}
      ${meadowClumps.join('\n      ')}
    </g>
  </g>`;
}

function buildOrchardVinesBody(): string {
  // Lush, full, dense cottage ivy garlands framing BOTH walls and draping richly across the arch crown (matching 03-Reading-Room.png!)
  const r = seededRng(3407);
  const shadowLeaves: string[] = [];
  const backLeaves: string[] = [];
  const frontLeaves: string[] = [];

  const clusters: ReadonlyArray<readonly [number, number, number, number]> = [
    // Lush left plaster-wall climbing ivy column (generous x=62..276 space freed by calibrated windows!)
    [60, 488, -42, 1.15], [90, 464, 24, 1.2], [66, 434, -36, 1.22], [104, 410, 34, 1.18],
    [72, 382, -28, 1.28], [116, 360, 26, 1.2], [82, 330, -42, 1.3], [130, 310, 38, 1.22],
    [90, 278, -24, 1.32], [146, 260, 28, 1.24], [102, 228, -38, 1.35], [164, 212, 42, 1.24],
    [114, 178, -26, 1.36], [182, 166, 24, 1.26], [138, 132, -18, 1.38], [204, 124, 30, 1.28],
    // Inner cascading tendrils trailing along left wall beside left window (x=176..256)
    [172, 276, 76, 1.1], [206, 306, 114, 1.06], [182, 342, 68, 1.04], [214, 376, 108, 1.0],
    [176, 410, 74, 0.96], [204, 438, 112, 0.9], [236, 214, 72, 1.08], [252, 254, 108, 1.02],
    [244, 294, 76, 0.96], [254, 334, 110, 0.92],
    // Full lush crown garland sweeping generously over BOTH twin window arches (x=240..860)
    [248, 96, -16, 1.34], [290, 106, 28, 1.28], [332, 86, -20, 1.32], [374, 100, 22, 1.26],
    [416, 82, -14, 1.3], [458, 96, 26, 1.24], [500, 86, -18, 1.28], [542, 106, 42, 1.24],
    [584, 88, -22, 1.26], [626, 98, 20, 1.24], [668, 82, -16, 1.3], [710, 98, 26, 1.26],
    [752, 84, -18, 1.32], [794, 98, 24, 1.28], [834, 104, -16, 1.34],
    // Lush right climbing & cascading foliage framing right window & wall (x=820..934)
    [856, 134, 36, 1.32], [896, 124, -22, 1.34], [870, 170, 44, 1.26], [912, 162, -28, 1.28],
    [882, 208, 34, 1.26], [924, 200, -34, 1.22], [892, 248, 42, 1.22], [932, 242, -26, 1.18],
    [896, 288, 30, 1.18], [934, 288, -32, 1.12], [900, 328, 42, 1.12], [932, 336, -24, 1.06],
    [836, 214, 114, 1.04], [846, 252, 74, 1.02], [834, 290, 108, 0.98], [846, 328, 78, 0.94],
  ];

  const deepCols = ['#43651C', '#4E7322', '#3B5A18', '#567B26'];
  const midCols = ['#749A30', '#84AA36', '#698F2B', '#92B63C'];
  const brightCols = ['#A9C648', '#BFD556', '#98BA40', '#CEE060'];

  clusters.forEach(([lx, ly, rot, sc], idx) => {
    const j1 = round2((r() - 0.5) * 18);
    const j2 = round2((r() - 0.5) * 26);
    shadowLeaves.push(
      `<g transform="translate(${round2(lx + 5)} ${round2(ly + 6)}) rotate(${round2(rot + j1)}) scale(${round2(sc * 1.08)})">${cottageIvyLeafMarkup(28, 22, '#4B2810', '#4B2810')}</g>`,
    );
    // Deep shadow leaf behind
    backLeaves.push(
      `<g transform="translate(${round2(lx - 7)} ${round2(ly - 4)}) rotate(${round2(rot - 34 + j2)}) scale(${round2(sc * 1.02)})">${cottageIvyLeafMarkup(28, 21, deepCols[idx % deepCols.length]!, '#324814')}</g>`,
    );
    // Mid-tone cluster leaf
    backLeaves.push(
      `<g transform="translate(${round2(lx + 6)} ${round2(ly + 4)}) rotate(${round2(rot + 28 + j1)}) scale(${round2(sc * 0.94)})">${cottageIvyLeafMarkup(26, 20, midCols[idx % midCols.length]!, '#3B5218')}</g>`,
    );
    // Sunlit foreground hero ivy leaf
    frontLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${round2(rot + j1)}) scale(${sc})">${cottageIvyLeafMarkup(27, 21, brightCols[idx % brightCols.length]!, '#435A1B')}</g>`,
    );
  });

  return `
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-vine-shadow" opacity="0.14">
      ${shadowLeaves.join('\n      ')}
    </g>
    <g id="{{id}}-vine-stems" fill="none" stroke="#5A421E" stroke-width="4.2">
      <path d="M64 468 C72 346 80 232 126 146 C168 84 264 80 388 86 C464 90 536 90 612 86 C736 80 834 88 880 156 C916 214 928 292 930 374"/>
      <path d="M90 360 C108 272 124 190 178 118" stroke-width="3" stroke="#644A22"/>
      <path d="M182 126 C188 214 186 332 204 438" stroke-width="2.4" stroke="#4D6820"/>
      <path d="M242 96 C240 164 248 256 254 334" stroke-width="2.2" stroke="#4D6820"/>
      <path d="M842 106 C838 176 844 256 846 328" stroke-width="2.2" stroke="#4D6820"/>
      <path d="M884 152 C894 222 898 282 900 328" stroke-width="2.4" stroke="#4D6820"/>
    </g>
    <g id="{{id}}-vine-leaves-back">
      ${backLeaves.join('\n      ')}
    </g>
    <g id="{{id}}-vine-leaves-front">
      ${frontLeaves.join('\n      ')}
    </g>
  </g>`;
}

function buildWisteriaVinesBody(): string {
  // Lush romantic wisteria boughs bursting out of upper-left with dense multi-petal lilac racemes & trailing right tendrils!
  const buildPlushRaceme = (wx: number, wy: number, sc: number, rot: number, len = 1) => {
    const rows: ReadonlyArray<readonly [number, number, number, string]> = [
      [-8, 6, 10.5, '#A175D2'], [8, 7, 10.2, '#B68CE4'], [0, 13, 11, '#AD80DC'],
      [-13, 18, 9.8, '#9166C4'], [12, 19, 9.6, '#C39CEE'], [-2, 26, 10.2, '#B286E2'],
      [-12, 32, 9.2, '#9A6ECB'], [11, 33, 9.2, '#CA9FF2'], [0, 41, 9.4, '#B98EE8'],
      [-10, 48, 8.6, '#A378D4'], [9, 49, 8.6, '#D1AEF6'], [-1, 57, 8.2, '#C298EE'],
      [-8, 64, 7.2, '#AC81DC'], [7, 65, 7.2, '#D9BCFA'], [0, 73, 6.8, '#CCA6F5'],
      [-5, 81, 5.8, '#DFC4FC'], [4, 83, 5.6, '#E6D0FE'], [0, 91, 4.8, '#EFE0FF'],
    ];
    const used = len < 0.8 ? rows.slice(0, 11) : len < 0.95 ? rows.slice(0, 15) : rows;
    return `
      <g transform="translate(${wx} ${wy}) rotate(${rot}) scale(${sc})">
        <path d="M0 0 Q2 48 0 92" fill="none" stroke="#536E24" stroke-width="1.8"/>
        ${used
          .map(
            ([px, py, rad, col]) => `
          <ellipse cx="${px}" cy="${py}" rx="${round2(rad * 1.02)}" ry="${round2(rad * 0.82)}" fill="${col}" stroke="#69468E" stroke-width="0.9"/>
          <ellipse cx="${round2(px - rad * 0.24)}" cy="${round2(py - rad * 0.22)}" rx="${round2(rad * 0.36)}" ry="${round2(rad * 0.26)}" fill="#FAF2FF" opacity="0.55"/>`,
          )
          .join('')}
      </g>`;
  };

  // Rich cascading left & top-left canopy across generous x=64..280 wall + graceful right panicles!
  const racemes: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [108, 242, 1.18, 7, 1],
    [164, 198, 1.15, 4, 0.96],
    [224, 174, 1.06, -3, 0.92],
    [118, 124, 1.26, 5, 1],
    [186, 94, 1.3, -3, 1],
    [254, 82, 1.22, -5, 1],
    [322, 82, 1.0, 4, 0.86],
    [386, 84, 0.82, -4, 0.74],
    [766, 82, 0.76, 6, 0.75],
    [826, 88, 0.92, -5, 0.88],
    [880, 112, 1.02, -7, 0.95],
    [920, 156, 0.94, -10, 0.9],
  ];

  const leafPts: ReadonlyArray<readonly [number, number, number, number]> = [
    [60, 444, -42, 1.15], [84, 404, 28, 1.12], [68, 362, -34, 1.18], [98, 330, 32, 1.16],
    [72, 290, -28, 1.22], [112, 260, 34, 1.16], [84, 218, -36, 1.24], [128, 194, 28, 1.18],
    [96, 154, -26, 1.28], [148, 134, 30, 1.2], [126, 98, -18, 1.3], [190, 86, 22, 1.22],
    [248, 78, -16, 1.2], [306, 86, 20, 1.16], [362, 82, -16, 1.18], [418, 92, 22, 1.15],
    [474, 86, -14, 1.16], [534, 92, 18, 1.15], [594, 84, -16, 1.18], [652, 92, 22, 1.16],
    [712, 84, -14, 1.2], [772, 94, 24, 1.2], [830, 106, 28, 1.22], [886, 126, -20, 1.18],
    [918, 174, 34, 1.14], [928, 226, -26, 1.08], [926, 274, 30, 1.0],
  ];

  const leavesBack = leafPts
    .map(
      ([lx, ly, rot, sc], i) => `
      <g transform="translate(${round2(lx - 6)} ${round2(ly - 4)}) rotate(${round2(rot - 26)}) scale(${sc})">${cottageIvyLeafMarkup(25, 17, i % 2 === 0 ? '#557824' : '#688F2C', '#384E16')}</g>`,
    )
    .join('');

  const leavesFront = leafPts
    .map(
      ([lx, ly, rot, sc], i) => `
      <g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${round2(sc * 0.94)})">${cottageIvyLeafMarkup(24, 16, i % 2 === 0 ? '#88AC38' : '#A6C448', '#445C1C')}</g>`,
    )
    .join('');

  return `
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-wisteria-stems" fill="none">
      <path d="M58 488 C68 420 74 352 88 276 C104 190 128 118 212 88 C324 72 686 74 810 90 C886 102 920 150 930 242"
            stroke="#6B4726" stroke-width="5.6"/>
      <path d="M70 484 C78 412 90 348 104 276 C120 196 150 130 224 96"
            stroke="#875E36" stroke-width="3.4"/>
      <path d="M80 374 C106 322 122 268 136 214" stroke="#5A4220" stroke-width="2.8"/>
    </g>
    <g id="{{id}}-wisteria-leaves-back">
      ${leavesBack}
    </g>
    <g id="{{id}}-wisteria-leaves-front">
      ${leavesFront}
    </g>
    <g id="{{id}}-wisteria-clusters">
      ${racemes.map(([wx, wy, sc, rot, l]) => buildPlushRaceme(wx, wy, sc, rot, l)).join('')}
    </g>
  </g>`;
}

function buildWovenStrawRugBody(): string {
  // Wide foreshortened sunlit hand-braided oval straw mat (628 x 132)
  const cx = 314;
  const cy = 65;
  const rx = 296;
  const ry = 49;
  const coils: string[] = [];
  const ringN = 10;
  for (let i = 0; i < ringN; i += 1) {
    const frac = 1 - (i + 0.35) / (ringN + 0.25);
    const rxi = round2(rx * frac);
    const ryi = round2(ry * frac);
    coils.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${rxi}" ry="${ryi}" fill="none" stroke="#9B6A24" stroke-width="1.65" opacity="0.68"/>`,
    );
    coils.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${round2(rxi - 4.2)}" ry="${round2(ryi - 0.85)}" fill="none" stroke="#FFF0B6" stroke-width="2.1" stroke-dasharray="6.5 4.2" opacity="0.76"/>`,
    );
    coils.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${round2(rxi - 8.2)}" ry="${round2(ryi - 1.55)}" fill="none" stroke="#B68034" stroke-width="1.4" stroke-dasharray="4.2 5.4" opacity="0.58"/>`,
    );
  }
  return `
  <defs>
    ${radGrad('{{id}}-straw', [[0, '#FBE29A'], [0.46, '#E8BE68'], [0.84, '#CC9840'], [1, '#A67226']], 0.48, 0.44, 0.6)}
    ${radGrad('{{id}}-sun1', [[0, '#FFFCE0', 0.56], [0.65, '#FFF2BE', 0.2], [1, '#FFF2BE', 0]], 0.5, 0.5, 0.5)}
    ${paperToothPattern('{{id}}-fibre', '#FFF6CC', '#7B4D18', 3511, 0.24, 0.18)}
    <clipPath id="{{id}}-oval-clip">
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      <ellipse cx="${cx}" cy="${cy + 5.5}" rx="${rx + 8}" ry="${ry + 6}" fill="#3D1A08" opacity="0.26"/>
    </g>
    <g id="{{id}}-rim-thickness">
      <ellipse cx="${cx}" cy="${cy + 2.8}" rx="${rx}" ry="${ry}" fill="#A47028" stroke="#6E4414" stroke-width="2"/>
    </g>
    <g id="{{id}}-braided-body">
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#{{id}}-straw)" stroke="#754916" stroke-width="2.1"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#{{id}}-fibre)"/>
      ${coils.join('\n      ')}
      <g clip-path="url(#{{id}}-oval-clip)" pointer-events="none">
        <polygon points="150,12 246,12 184,120 86,120" fill="url(#{{id}}-sun1)" opacity="0.65"/>
        <polygon points="318,12 424,12 362,120 256,120" fill="url(#{{id}}-sun1)" opacity="0.72"/>
      </g>
    </g>
  </g>`;
}

function buildDaisyRugBody(): string {
  // Plush foreshortened 12-petal PLUMP ROUNDED OVERLAPPING lilac daisy-flower rug (matching 03-Reading-Room.png!)
  // Built as a continuous scalloped floral silhouette (zero pointy starfish gaps!) with soft radial petal clefts & plush center!
  const cx = 314;
  const cy = 65;
  const petalCount = 12;
  const rxTip = 292;
  const ryTip = 51;
  const rxNotch = 212;
  const ryNotch = 35;

  // Build continuous scalloped daisy outer silhouette where each petal has plump wide rounded shoulders!
  const dParts: string[] = [];
  const cleftLines: string[] = [];
  const stitchArcs: string[] = [];

  for (let i = 0; i < petalCount; i += 1) {
    const aStart = ((i - 0.5) / petalCount) * Math.PI * 2;
    const aMid = (i / petalCount) * Math.PI * 2;
    const aEnd = ((i + 0.5) / petalCount) * Math.PI * 2;

    const sx = round2(cx + Math.cos(aStart) * rxNotch);
    const sy = round2(cy + Math.sin(aStart) * ryNotch);
    const ex = round2(cx + Math.cos(aEnd) * rxNotch);
    const ey = round2(cy + Math.sin(aEnd) * ryNotch);

    // Wide rounded cubic control points bulging gracefully outward around each petal tip
    const c1a = aStart + (aEnd - aStart) * 0.12;
    const c2a = aStart + (aEnd - aStart) * 0.88;
    const c1x = round2(cx + Math.cos(c1a) * (rxTip * 1.07));
    const c1y = round2(cy + Math.sin(c1a) * (ryTip * 1.14));
    const c2x = round2(cx + Math.cos(c2a) * (rxTip * 1.07));
    const c2y = round2(cy + Math.sin(c2a) * (ryTip * 1.14));

    if (i === 0) dParts.push(`M${sx} ${sy}`);
    dParts.push(`C${c1x} ${c1y} ${c2x} ${c2y} ${ex} ${ey}`);

    // Soft petal crease line leading inward from notch toward center button
    const inX = round2(cx + Math.cos(aStart) * 86);
    const inY = round2(cy + Math.sin(aStart) * 18);
    cleftLines.push(
      `<line x1="${sx}" y1="${sy}" x2="${inX}" y2="${inY}" stroke="#7B5B96" stroke-width="1.5" opacity="0.62"/>`,
    );

    // Delicate concentric braided rib stitch inside each plump petal
    const m1x = round2(cx + Math.cos(aMid) * 124);
    const m1y = round2(cy + Math.sin(aMid) * 23);
    const m2x = round2(cx + Math.cos(aMid) * 252);
    const m2y = round2(cy + Math.sin(aMid) * 44);
    stitchArcs.push(
      `<line x1="${m1x}" y1="${m1y}" x2="${m2x}" y2="${m2y}" stroke="#A486BE" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.54"/>`,
    );
  }
  const daisySilhouette = `${dParts.join(' ')} Z`;

  return `
  <defs>
    ${radGrad('{{id}}-petal', [[0, '#F1E2FA'], [0.54, '#D9BDEA'], [0.88, '#BC9AD2'], [1, '#A27DBE']], 0.48, 0.42, 0.62)}
    ${radGrad('{{id}}-center', [[0, '#FFF8BA'], [0.52, '#FCE074'], [0.9, '#E4B33C'], [1, '#C59024']], 0.46, 0.38, 0.68)}
    ${radGrad('{{id}}-sun', [[0, '#FFF6E8', 0.24], [1, '#FFF6E8', 0]], 0.62, 0.42, 0.48)}
    ${velvetToothPattern('{{id}}-nap', '#F7ECFF', '#7B5A96', 3557, 0.24, 0.2)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      <path d="${daisySilhouette}" transform="translate(0 5.5)" fill="#381A2C" opacity="0.22"/>
    </g>
    <g id="{{id}}-thickness">
      <path d="${daisySilhouette}" transform="translate(0 3)" fill="#9E7EB4" stroke="#6E4E86" stroke-width="2.1"/>
    </g>
    <g id="{{id}}-petals">
      <path d="${daisySilhouette}" fill="url(#{{id}}-petal)" stroke="#74538E" stroke-width="2"/>
      <path d="${daisySilhouette}" fill="url(#{{id}}-nap)" opacity="0.72"/>
      ${cleftLines.join('\n      ')}
      ${stitchArcs.join('\n      ')}
      <path d="${daisySilhouette}" fill="url(#{{id}}-sun)" pointer-events="none"/>
    </g>
    <g id="{{id}}-center-tuft">
      <ellipse cx="${cx}" cy="${cy + 2}" rx="74" ry="16.5" fill="#B68324" stroke="#7E5516" stroke-width="1.7"/>
      <ellipse cx="${cx}" cy="${cy}" rx="72" ry="15.5" fill="url(#{{id}}-center)" stroke="#8F631C" stroke-width="1.8"/>
      <ellipse cx="${cx}" cy="${cy}" rx="56" ry="11.5" fill="none" stroke="#C99228" stroke-width="1.35" stroke-dasharray="5 3.5" opacity="0.74"/>
      <ellipse cx="${cx}" cy="${cy}" rx="36" ry="7.2" fill="none" stroke="#FFF8CC" stroke-width="1.25" stroke-dasharray="4 3.5" opacity="0.8"/>
    </g>
  </g>`;
}

function buildSleepingCatBody(variant: 'ginger' | 'grey'): string {
  // Cozy curled three-quarter profile sleeping cat napping on sunlit bench seat (matching 03-Reading-Room.png!)
  const isGinger = variant === 'ginger';
  const furGrad = isGinger
    ? [[0, '#FBC278'], [0.38, '#E79644'], [0.76, '#C86D24'], [1, '#984B14']] as const
    : [[0, '#D4D6DE'], [0.38, '#A9ACB6'], [0.76, '#7E828E'], [1, '#585B66']] as const;
  const headGrad = isGinger
    ? [[0, '#FCE0A4'], [0.55, '#EAA050'], [1, '#BD6824']] as const
    : [[0, '#E2E4EC'], [0.55, '#B2B5BF'], [1, '#7D808C']] as const;
  const stripeCol = isGinger ? '#9E4B16' : '#4E515C';
  const outlineCol = isGinger ? '#6E3210' : '#3C3F4A';
  const innerEar = isGinger ? '#F6B8A2' : '#D9B2BE';
  const cheekCol = isGinger ? '#FFF1D2' : '#E8E9EE';
  const tailCol = isGinger ? '#DC8534' : '#9699A4';
  const noseCol = isGinger ? '#D97C74' : '#6A5B64';

  return `
  <defs>
    ${radGrad('{{id}}-fur', furGrad, 0.48, 0.24, 0.78)}
    ${radGrad('{{id}}-head', headGrad, 0.42, 0.3, 0.72)}
    ${velvetToothPattern('{{id}}-coat', isGinger ? '#FFE4B4' : '#EFF0F6', stripeCol, isGinger ? 3613 : 3631, 0.2, 0.18)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      <ellipse cx="122" cy="116" rx="96" ry="13" fill="#462210" opacity="0.28"/>
      <ellipse cx="118" cy="113" rx="84" ry="8.5" fill="#3B1A0A" opacity="0.22"/>
    </g>

    <!-- Curled sleeping torso with soft sunlit back ridge -->
    <g id="{{id}}-body">
      <path d="M34 104 C32 62 76 26 136 26 C186 26 216 62 208 100 C202 117 166 120 120 120 C74 120 38 117 34 104 Z"
            fill="url(#{{id}}-fur)" stroke="${outlineCol}" stroke-width="2.1"/>
      <path d="M34 104 C32 62 76 26 136 26 C186 26 216 62 208 100 C202 117 166 120 120 120 C74 120 38 117 34 104 Z"
            fill="url(#{{id}}-coat)" opacity="0.72"/>
      <path d="M74 41 C110 26 160 28 192 54" fill="none" stroke="${isGinger ? '#FFF4CA' : '#F4F5FA'}" stroke-width="2.8" opacity="0.62"/>
      <g fill="none" stroke="${stripeCol}" stroke-width="3.5" opacity="0.64">
        <path d="M112 31 C122 48 118 68 108 82"/>
        <path d="M132 29 C144 48 142 70 130 88"/>
        <path d="M154 33 C166 52 166 74 152 92"/>
        <path d="M174 44 C186 60 186 78 174 96"/>
        <path d="M190 60 C198 72 198 86 190 96"/>
      </g>
    </g>

    <!-- Fluffy striped tail curled neatly along the front -->
    <g id="{{id}}-tail">
      <path d="M204 92 C208 112 166 123 112 118 C98 117 96 106 110 103 C144 100 180 100 204 92 Z"
            fill="${tailCol}" stroke="${outlineCol}" stroke-width="2"/>
      <g fill="none" stroke="${stripeCol}" stroke-width="2.8" opacity="0.58">
        <path d="M132 104 C134 110 132 116 128 118"/>
        <path d="M154 103 C156 110 154 116 150 118"/>
        <path d="M176 101 C178 108 176 114 172 116"/>
      </g>
      <ellipse cx="107" cy="111" rx="9" ry="6.2" fill="${cheekCol}" stroke="${outlineCol}" stroke-width="1.5"/>
    </g>

    <!-- Gently tilted sleeping head resting sideways over tucked front paw -->
    <g id="{{id}}-head-group" transform="translate(76 86) rotate(-7)">
      <path d="M-28 -14 C-34 -34 -31 -46 -22 -46 C-12 -44 -5 -33 -2 -22 Z" fill="${tailCol}" stroke="${outlineCol}" stroke-width="2"/>
      <path d="M-23 -20 C-26 -32 -25 -39 -20 -39 C-15 -37 -12 -30 -10 -24 Z" fill="${innerEar}"/>
      <path d="M14 -24 C22 -40 32 -45 37 -41 C41 -36 39 -21 33 -10 Z" fill="${tailCol}" stroke="${outlineCol}" stroke-width="2"/>
      <path d="M20 -24 C25 -34 30 -38 33 -36 C35 -32 34 -24 30 -18 Z" fill="${innerEar}"/>
      <ellipse cx="0" cy="0" rx="38" ry="28" fill="url(#{{id}}-head)" stroke="${outlineCol}" stroke-width="2.1"/>
      <ellipse cx="0" cy="0" rx="38" ry="28" fill="url(#{{id}}-coat)" opacity="0.64"/>
      <path d="M-9 -22 L-5 -12 M0 -24 L0 -12 M9 -22 L5 -12" fill="none" stroke="${stripeCol}" stroke-width="2" opacity="0.62"/>
      <ellipse cx="-6" cy="12" rx="22" ry="12.5" fill="${cheekCol}" opacity="0.88"/>
      <ellipse cx="-24" cy="24" rx="14" ry="7.8" fill="${cheekCol}" stroke="${outlineCol}" stroke-width="1.7"/>
      <line x1="-29" y1="25" x2="-30" y2="30" stroke="${outlineCol}" stroke-width="1.1"/>
      <line x1="-22" y1="25" x2="-22" y2="31" stroke="${outlineCol}" stroke-width="1.1"/>
      <!-- Peaceful curved closed eyelids facing slightly left -->
      <path d="M-26 0 Q-19 7 -12 1" fill="none" stroke="${outlineCol}" stroke-width="2.1"/>
      <path d="M2 1 Q9 8 16 2" fill="none" stroke="${outlineCol}" stroke-width="2.1"/>
      <path d="M-10 9 L-4 9 L-7 13 Z" fill="${noseCol}" stroke="${outlineCol}" stroke-width="0.9"/>
      <path d="M-7 13 Q-10 17 -13 15 M-7 13 Q-4 17 -1 15" fill="none" stroke="${outlineCol}" stroke-width="1.2"/>
      <g stroke="${outlineCol}" stroke-width="0.95" opacity="0.58">
        <line x1="-26" y1="9" x2="-42" y2="6"/>
        <line x1="-26" y1="13" x2="-43" y2="15"/>
        <line x1="14" y1="10" x2="30" y2="7"/>
        <line x1="14" y1="14" x2="31" y2="16"/>
      </g>
    </g>
  </g>`;
}

function buildBenchBody(variant: 'sage' | 'plum'): string {
  // Built-in 3-panel cottage window chest (`0 0 844 276`, mounted at x=66, y=358 -> roomX=66..910, floor plinth y=632!)
  // Clean open window sill behind center cat (NO flat horizontal headboard bar!) + plush side cushions & pronounced sunlit front edge!
  const isSage = variant === 'sage';
  const woodGrad = isSage
    ? [[0, '#A0B387'], [0.22, '#879E6E'], [0.68, '#6B8255'], [1, '#50643E']] as const
    : [[0, '#AC708D'], [0.22, '#915573'], [0.68, '#733D58'], [1, '#532940']] as const;
  const panelInset = isSage ? '#748A5E' : '#7B4460';
  const panelHi = isSage ? '#B8C9A2' : '#CFA0B6';
  const panelShadow = isSage ? '#4A5D3A' : '#4E243A';
  const inkCol = isSage ? '#3E4F2F' : '#4A2237';
  const padGrad = isSage
    ? [[0, '#FFFDF4'], [0.34, '#F8ECD0'], [0.74, '#E5D1A8'], [1, '#CBB182']] as const
    : [[0, '#CB84A4'], [0.34, '#A96184'], [0.74, '#864464'], [1, '#632C48']] as const;
  const sideLGrad = isSage
    ? [[0, '#9EB57E'], [0.55, '#7A945D'], [1, '#556C3E']] as const
    : [[0, '#C67E9E'], [0.55, '#9E5678'], [1, '#723653']] as const;

  const padBotanicals = isSage
    ? [64, 146, 228, 312, 396, 480, 564, 648]
        .map(
          (px, i) => `
      <g transform="translate(${px} ${130 + (i % 2) * 8}) scale(0.78)" opacity="0.64">
        <path d="M-12 4 Q0 -2 12 3" fill="none" stroke="#6B8242" stroke-width="1.35"/>
        <ellipse cx="-6" cy="-1" rx="5.5" ry="2.6" transform="rotate(-24 -6 -1)" fill="#8FA85A"/>
        <ellipse cx="6" cy="-1" rx="5.5" ry="2.6" transform="rotate(24 6 -1)" fill="#7E984B"/>
        <circle cx="0" cy="-3" r="2.2" fill="#E8BE52"/>
      </g>`,
        )
        .join('')
    : '';

  // Plump corner cushions tucked naturally at bench ends (open clear window sill behind center cat!)
  const rightPillows = isSage
    ? `
    <!-- Plump golden-mustard throw pillow right-of-center -->
    <g id="{{id}}-mustard-pillow" transform="translate(526 78) rotate(10)">
      <path d="M-54 -48 C-18 -55 18 -55 54 -48 C62 -14 62 14 54 48 C18 55 -18 55 -54 48 C-62 14 -62 -14 -54 -48 Z"
            fill="url(#{{id}}-mustard)" stroke="#7E5218" stroke-width="1.9"/>
      <path d="M-54 -48 C-18 -55 18 -55 54 -48 C62 -14 62 14 54 48 C18 55 -18 55 -54 48 C-62 14 -62 -14 -54 -48 Z"
            fill="url(#{{id}}-nap)" opacity="0.72"/>
      <path d="M-42 -42 Q0 -48 42 -42" fill="none" stroke="#FFF4BE" stroke-width="2" opacity="0.65"/>
    </g>
    <!-- Right matching embroidered pear pillow leaning in right corner -->
    <g id="{{id}}-right-pear-pillow" transform="translate(626 84) rotate(11)">
      <path d="M-56 -48 C-18 -55 18 -55 56 -48 C64 -14 64 14 56 48 C18 55 -18 55 -56 48 C-64 14 -64 -14 -56 -48 Z"
            fill="url(#{{id}}-cream-linen)" stroke="#8B6334" stroke-width="1.9"/>
      <path d="M-46 -40 Q0 -46 46 -40 Q53 0 46 40 Q0 46 -46 40 Q-53 0 -46 -40 Z"
            fill="none" stroke="#B68548" stroke-width="1.15" stroke-dasharray="3 3" opacity="0.72"/>
      <path d="M-16 -22 Q4 -12 22 -2" fill="none" stroke="#4D6820" stroke-width="1.8"/>
      <g transform="translate(-8 -18) rotate(-145) scale(0.76)">${pointedLeafMarkup(22, 11, '#84A438', '#445A1C')}</g>
      <g transform="translate(8 -14) rotate(-32) scale(0.78)">${pointedLeafMarkup(22, 11, '#9EBC46', '#445A1C')}</g>
      <path d="M-12 -10 C-6 -10 -3 -1 0 7 C4 18 -2 30 -14 30 C-26 30 -32 18 -28 7 C-25 -1 -18 -10 -12 -10 Z"
            fill="url(#{{id}}-pear-fill)" stroke="#855618" stroke-width="1.5"/>
      <path d="M22 -2 C27 -2 30 6 33 13 C36 22 31 32 21 32 C11 32 6 22 9 13 C12 6 17 -2 22 -2 Z"
            fill="url(#{{id}}-pear-fill)" stroke="#855618" stroke-width="1.5"/>
    </g>`
    : `
    <!-- Right matching embroidered wildflower pillow leaning in right corner -->
    <g id="{{id}}-right-flower-pillow" transform="translate(622 84) rotate(10)">
      <path d="M-58 -48 C-18 -55 18 -55 58 -48 C66 -14 66 14 58 48 C18 55 -18 55 -58 48 C-66 14 -66 -14 -58 -48 Z"
            fill="url(#{{id}}-cream-linen)" stroke="#8B6334" stroke-width="1.9"/>
      <path d="M-48 -40 Q0 -46 48 -40 Q55 0 48 40 Q0 46 -48 40 Q-55 0 -48 -40 Z"
            fill="none" stroke="#B68548" stroke-width="1.15" stroke-dasharray="3 3" opacity="0.72"/>
      <g fill="none" stroke="#536E24" stroke-width="1.7">
        <path d="M-4 32 Q-20 8 -22 -14"/>
        <path d="M0 32 Q2 4 4 -22"/>
        <path d="M6 32 Q22 10 28 -12"/>
      </g>
      <g transform="translate(4 -22) scale(0.8)">
        <ellipse cx="-11" cy="3" rx="8" ry="4" transform="rotate(-16 -11 3)" fill="#EB82A0" stroke="#7A3248" stroke-width="1"/>
        <ellipse cx="11" cy="3" rx="8" ry="4" transform="rotate(16 11 3)" fill="#EB82A0" stroke="#7A3248" stroke-width="1"/>
        <ellipse cx="0" cy="-9" rx="5" ry="8" fill="#F4A0B8" stroke="#7A3248" stroke-width="1"/>
        <circle cx="0" cy="0" r="5.5" fill="#E6A436" stroke="#7A4C14" stroke-width="1"/>
      </g>
      <g transform="translate(-22 -12) scale(0.72)">
        <ellipse cx="-10" cy="3" rx="7.5" ry="3.8" transform="rotate(-18 -10 3)" fill="#EB82A0" stroke="#7A3248" stroke-width="1"/>
        <ellipse cx="10" cy="3" rx="7.5" ry="3.8" transform="rotate(18 10 3)" fill="#EB82A0" stroke="#7A3248" stroke-width="1"/>
        <ellipse cx="0" cy="-8" rx="4.5" ry="7.5" fill="#F4A0B8" stroke="#7A3248" stroke-width="1"/>
        <circle cx="0" cy="0" r="5" fill="#E6A436" stroke="#7A4C14" stroke-width="1"/>
      </g>
      <g transform="translate(28 -14) scale(0.75)" fill="#A77ED8" stroke="#5E4086" stroke-width="1">
        <ellipse cx="0" cy="-6" rx="5.5" ry="7.5"/>
        <ellipse cx="-5" cy="5" rx="5" ry="6.5"/>
        <ellipse cx="5" cy="7" rx="5" ry="6.5"/>
      </g>
    </g>`;

  return `
  <defs>
    ${linGrad('{{id}}-wood', woodGrad, 0, 0, 0, 1)}
    ${linGrad('{{id}}-pad', padGrad, 0, 0, 0, 1)}
    ${radGrad('{{id}}-side-l', sideLGrad, 0.36, 0.26, 0.78)}
    ${radGrad('{{id}}-mustard', [[0, '#FCE08A'], [0.48, '#E7B44A'], [1, '#B88022']], 0.38, 0.28, 0.78)}
    ${radGrad('{{id}}-cream-linen', [[0, '#FFFDF4'], [0.62, '#F7EBD0'], [1, '#DEC496']], 0.42, 0.28, 0.8)}
    ${radGrad('{{id}}-pear-fill', [[0, '#FFF3A4'], [0.48, '#EBC042'], [1, '#B5801C']], 0.38, 0.28, 0.72)}
    ${velvetToothPattern('{{id}}-nap', isSage ? '#E4EED2' : '#E8BBD0', panelShadow, isSage ? 3701 : 3719, 0.2, 0.2)}
    ${paperToothPattern('{{id}}-wood-tooth', panelHi, panelShadow, isSage ? 3733 : 3761, 0.16, 0.16)}
    ${linGrad('{{id}}-sun-pad', [[0, '#FFFCE0', 0.48], [0.55, '#FFF5C4', 0.18], [1, '#FFF5C4', 0]], 0.5, 0, 0.5, 1)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-floor-shadow">
      <rect x="6" y="264" width="746" height="10" rx="5" fill="#3A1808" opacity="0.34"/>
    </g>

    <!-- Plump corner throw pillows tucked cleanly at bench ends (leaving sunny window sill visible behind cat!) -->
    <g id="{{id}}-back-pillows">
      <g id="{{id}}-left-rear-pillow" transform="translate(174 76) rotate(-8)">
        <path d="M-64 -52 C-20 -59 20 -59 64 -52 C72 -16 72 16 64 52 C20 59 -20 59 -64 52 C-72 16 -72 -16 -64 -52 Z"
              fill="url(#{{id}}-side-l)" stroke="${inkCol}" stroke-width="2"/>
        <path d="M-64 -52 C-20 -59 20 -59 64 -52 C72 -16 72 16 64 52 C20 59 -20 59 -64 52 C-72 16 -72 -16 -64 -52 Z"
              fill="url(#{{id}}-nap)" opacity="0.78"/>
        <path d="M-52 -44 Q0 -50 52 -44" fill="none" stroke="${panelHi}" stroke-width="2" opacity="0.62"/>
      </g>
      ${rightPillows}
    </g>

    <!-- Deep plush upholstered window seat cushion (top y=106 -> room y=514, exact 03-Reading-Room match!) -->
    <g id="{{id}}-seat-pad">
      <path d="M12 138 C16 112 38 106 80 106 L678 106 C720 106 742 112 746 138 L748 156 C748 166 736 170 722 170 L36 170 C22 170 10 166 10 156 Z"
            fill="url(#{{id}}-pad)" stroke="${inkCol}" stroke-width="2.2"/>
      <path d="M12 138 C16 112 38 106 80 106 L678 106 C720 106 742 112 746 138 L748 156 C748 166 736 170 722 170 L36 170 C22 170 10 166 10 156 Z"
            fill="url(#{{id}}-nap)" opacity="0.76"/>
      ${padBotanicals}
      <path d="M22 142 Q379 138 736 142" fill="none" stroke="${isSage ? '#FFFDF6' : '#F6C8DE'}" stroke-width="2.8" opacity="0.78"/>
      <path d="M20 146 Q379 142 738 146" fill="none" stroke="${inkCol}" stroke-width="1.35" opacity="0.52"/>
      <polygon points="142,108 268,108 232,168 104,168" fill="url(#{{id}}-sun-pad)" opacity="0.56"/>
      <polygon points="436,108 574,108 534,168 396,168" fill="url(#{{id}}-sun-pad)" opacity="0.52"/>
      <rect x="12" y="166" width="734" height="8" rx="3" fill="${panelShadow}" opacity="0.48"/>
    </g>

    <!-- Three-panel carved painted timber window chest base (x=10..748 -> room 74..812, plinth y=274 -> room y=682!) -->
    <g id="{{id}}-cabinet">
      <rect x="10" y="164" width="738" height="14" rx="3" fill="url(#{{id}}-wood)" stroke="${inkCol}" stroke-width="2"/>
      <line x1="16" y1="168" x2="742" y2="168" stroke="${panelHi}" stroke-width="1.5" opacity="0.74"/>
      <rect x="14" y="178" width="730" height="84" fill="url(#{{id}}-wood)" stroke="${inkCol}" stroke-width="2.1"/>
      <rect x="14" y="178" width="730" height="84" fill="url(#{{id}}-wood-tooth)" opacity="0.65"/>
      ${[34, 268, 502]
        .map(
          (px) => `
      <g>
        <rect x="${px}" y="189" width="222" height="62" rx="3" fill="${panelInset}" stroke="${inkCol}" stroke-width="1.8"/>
        <rect x="${px + 6}" y="195" width="210" height="50" rx="2" fill="none" stroke="${panelHi}" stroke-width="1.35" opacity="0.6"/>
        <path d="M${px + 2} 191 L${px + 220} 191 L${px + 220} 197 L${px + 8} 197 L${px + 8} 249 L${px + 2} 249 Z" fill="${panelShadow}" opacity="0.32"/>
      </g>`,
        )
        .join('')}
      <rect x="10" y="258" width="738" height="16" rx="3" fill="url(#{{id}}-wood)" stroke="${inkCol}" stroke-width="2.1"/>
      <line x1="16" y1="262.5" x2="742" y2="262.5" stroke="${panelHi}" stroke-width="1.35" opacity="0.64"/>
      <line x1="16" y1="270.5" x2="742" y2="270.5" stroke="${panelShadow}" stroke-width="1.4" opacity="0.55"/>
    </g>
  </g>`;
}

function buildCushionShell(artDefs: string, artContent: string, seed: number): string {
  // Plump softly tilted piped cream linen square pillow (`0 0 240 240`, sits naturally nestled into bench corner!)
  const outer =
    'M30 34 C72 22 168 22 210 34 C222 72 222 168 210 206 C168 218 72 218 30 206 C18 168 18 72 30 34 Z';
  const seam =
    'M41 45 C76 35 164 35 199 45 C209 76 209 164 199 195 C164 205 76 205 41 195 C31 164 31 76 41 45 Z';
  return `
  <defs>
    ${radGrad('{{id}}-linen-face', [[0, '#FFFDF4'], [0.54, '#F8ECD0'], [0.88, '#E4CB9E'], [1, '#C5A26E']], 0.42, 0.28, 0.84)}
    ${linGrad('{{id}}-piping', [[0, '#F4DCAD'], [0.5, '#D2A56A'], [1, '#9E703A']], 0, 0, 1, 1)}
    ${paperToothPattern('{{id}}-weave', '#FFFBF0', '#9E7442', seed, 0.22, 0.16)}
    ${artDefs}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      <ellipse cx="122" cy="214" rx="84" ry="11" fill="#46200A" opacity="0.26"/>
    </g>
    <g transform="rotate(-7 120 120)">
      <g id="{{id}}-pillow-body">
        <path d="${outer}" fill="url(#{{id}}-piping)" stroke="#7E5222" stroke-width="2.3"/>
        <path d="${outer}" transform="translate(120 120) scale(0.955) translate(-120 -120)"
              fill="url(#{{id}}-linen-face)" stroke="#B68448" stroke-width="1.5"/>
        <path d="${outer}" transform="translate(120 120) scale(0.955) translate(-120 -120)"
              fill="url(#{{id}}-weave)"/>
        <path d="M46 42 Q120 32 194 42" fill="none" stroke="#FFFFF6" stroke-width="3" opacity="0.68"/>
        <path d="M48 202 Q120 212 192 202" fill="none" stroke="#9B6E3A" stroke-width="2.4" opacity="0.34"/>
        <path d="${seam}" fill="none" stroke="#B68448" stroke-width="1.35" stroke-dasharray="4.5 3.5" opacity="0.72"/>
      </g>
      <g id="{{id}}-embroidery">
        ${artContent}
      </g>
    </g>
  </g>`;
}

function buildPearCushionBody(): string {
  const artDefs = `
    ${radGrad('{{id}}-pear', [[0, '#FFF6AE'], [0.38, '#F2CA4E'], [0.78, '#CE9424'], [1, '#9B6812']], 0.36, 0.3, 0.72)}
    ${radGrad('{{id}}-blush', [[0, '#E87E46', 0.44], [1, '#E87E46', 0]], 0.5, 0.5, 0.5)}`;
  const artContent = `
    <path d="M68 78 C96 72 132 76 168 96 M112 76 L96 102 M146 86 L154 112"
          fill="none" stroke="#4D6820" stroke-width="3.2"/>
    <g transform="translate(104 75) rotate(-154) scale(1.24)">${pointedLeafMarkup(30, 16, '#82A436', '#42571A')}</g>
    <g transform="translate(116 74) rotate(-52) scale(1.12)">${pointedLeafMarkup(26, 14, '#9EBD46', '#42571A')}</g>
    <g transform="translate(148 84) rotate(-24) scale(1.16)">${pointedLeafMarkup(28, 15, '#779A30', '#42571A')}</g>
    <g transform="translate(154 90) rotate(26) scale(0.96)">${pointedLeafMarkup(24, 12, '#A9C54C', '#42571A')}</g>
    <g transform="translate(92 140) rotate(-6)">
      <path d="M0 -38 C7 -38 11 -22 18 -8 C26 10 19 36 0 36 C-19 36 -26 10 -18 -8 C-11 -22 -7 -38 0 -38 Z"
            fill="url(#{{id}}-pear)" stroke="#7D4F14" stroke-width="2.1"/>
      <ellipse cx="6" cy="12" rx="10" ry="14" fill="url(#{{id}}-blush)"/>
      <path d="M-8 -8 C-12 4 -10 18 -4 24" fill="none" stroke="#FFFAD0" stroke-width="2.4" opacity="0.65"/>
      <circle cx="-4" cy="10" r="1.1" fill="#8B5A18" opacity="0.6"/>
      <circle cx="5" cy="18" r="1.2" fill="#8B5A18" opacity="0.6"/>
      <circle cx="1" cy="24" r="1" fill="#8B5A18" opacity="0.55"/>
      <path d="M-2 36 Q0 40 3 36" fill="none" stroke="#6B4212" stroke-width="1.6"/>
    </g>
    <g transform="translate(152 148) rotate(8)">
      <path d="M0 -34 C6 -34 10 -19 16 -6 C23 10 17 33 0 33 C-17 33 -23 10 -16 -6 C-10 -19 -6 -34 0 -34 Z"
            fill="url(#{{id}}-pear)" stroke="#7D4F14" stroke-width="2.1"/>
      <ellipse cx="-6" cy="11" rx="9" ry="12" fill="url(#{{id}}-blush)"/>
      <path d="M-7 -6 C-11 4 -9 16 -4 22" fill="none" stroke="#FFFAD0" stroke-width="2.2" opacity="0.62"/>
      <circle cx="4" cy="12" r="1.1" fill="#8B5A18" opacity="0.6"/>
      <circle cx="-2" cy="20" r="1.1" fill="#8B5A18" opacity="0.55"/>
      <path d="M-2 33 Q0 37 2 33" fill="none" stroke="#6B4212" stroke-width="1.5"/>
    </g>`;
  return buildCushionShell(artDefs, artContent, 3803);
}

function buildWildflowerCushionBody(): string {
  const buildConeflower = (fx: number, fy: number, sc: number, rot: number) => `
    <g transform="translate(${fx} ${fy}) rotate(${rot}) scale(${sc})">
      ${[-150, -115, -80, -45, -10, 25, 60, 145, 180]
        .map(
          (ang) =>
            `<ellipse cx="0" cy="-16" rx="5.2" ry="12" transform="rotate(${ang})" fill="#EB82A0" stroke="#7E304A" stroke-width="1.2"/>`,
        )
        .join('')}
      <ellipse cx="0" cy="-13" rx="4.5" ry="9" transform="rotate(-65)" fill="#F7A8C0" stroke="#7E304A" stroke-width="1"/>
      <ellipse cx="0" cy="-13" rx="4.5" ry="9" transform="rotate(42)" fill="#F7A8C0" stroke="#7E304A" stroke-width="1"/>
      <ellipse cx="0" cy="0" rx="9.5" ry="8.5" fill="url(#{{id}}-center)" stroke="#7A4612" stroke-width="1.4"/>
      <circle cx="-3" cy="-2" r="1.1" fill="#FFF3B0"/>
      <circle cx="2" cy="-3" r="1.1" fill="#FFF3B0"/>
      <circle cx="0" cy="2" r="1.1" fill="#FFF3B0"/>
    </g>`;

  const artDefs = `
    ${radGrad('{{id}}-center', [[0, '#FCE07A'], [0.55, '#DF9428'], [1, '#9E5C14']], 0.4, 0.35, 0.7)}`;
  const artContent = `
    <g fill="none" stroke="#4D6822" stroke-width="2.4">
      <path d="M116 186 C96 154 84 128 80 104"/>
      <path d="M120 186 C120 144 122 110 124 78"/>
      <path d="M124 186 C144 152 158 122 164 88"/>
      <path d="M114 184 C88 168 68 152 60 138"/>
      <path d="M128 184 C150 168 168 154 176 138"/>
    </g>
    <g transform="translate(96 158) rotate(-142) scale(0.85)">${pointedLeafMarkup(24, 11, '#84A63A', '#445A1C')}</g>
    <g transform="translate(138 160) rotate(-32) scale(0.85)">${pointedLeafMarkup(24, 11, '#789A32', '#445A1C')}</g>
    <g transform="translate(116 144) rotate(-122) scale(0.75)">${pointedLeafMarkup(22, 10, '#96B844', '#445A1C')}</g>
    <g transform="translate(148 134) rotate(-54) scale(0.74)">${pointedLeafMarkup(22, 10, '#88AA3B', '#445A1C')}</g>
    ${buildConeflower(82, 102, 0.92, -10)}
    ${buildConeflower(124, 78, 1.0, 6)}
    <g transform="translate(164 88) rotate(10)">
      <ellipse cx="0" cy="-22" rx="5.5" ry="7.5" fill="#C49EF0" stroke="#5A3E84" stroke-width="1.15"/>
      <ellipse cx="-5.5" cy="-10" rx="5.5" ry="7" fill="#A67CD6" stroke="#5A3E84" stroke-width="1.15"/>
      <ellipse cx="5.5" cy="-8" rx="5.5" ry="7" fill="#BA92E8" stroke="#5A3E84" stroke-width="1.15"/>
      <ellipse cx="-6" cy="4" rx="5.2" ry="6.8" fill="#996CC8" stroke="#5A3E84" stroke-width="1.15"/>
      <ellipse cx="5.5" cy="6" rx="5.2" ry="6.8" fill="#B288E0" stroke="#5A3E84" stroke-width="1.15"/>
      <ellipse cx="0" cy="17" rx="5" ry="6.5" fill="#A479D4" stroke="#5A3E84" stroke-width="1.15"/>
    </g>
    ${[
      [60, 138, 1], [68, 126, 0.85], [174, 138, 1], [166, 126, 0.84], [148, 114, 0.8],
    ]
      .map(
        ([bx, by, sc]) => `
      <g transform="translate(${bx} ${by}) scale(${sc})">
        <circle cx="0" cy="-4.5" r="4" fill="#FCE276" stroke="#9B6C18" stroke-width="0.9"/>
        <circle cx="4.5" cy="0" r="4" fill="#FCE276" stroke="#9B6C18" stroke-width="0.9"/>
        <circle cx="0" cy="4.5" r="4" fill="#FCE276" stroke="#9B6C18" stroke-width="0.9"/>
        <circle cx="-4.5" cy="0" r="4" fill="#FCE276" stroke="#9B6C18" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="2.6" fill="#E09422"/>
      </g>`,
      )
      .join('')}`;
  return buildCushionShell(artDefs, artContent, 3821);
}

function buildBookBasketBody(): string {
  const weaveCourses: string[] = [];
  for (let row = 0; row < 4; row += 1) {
    const wy = 180 + row * 15;
    const inset = row * 4.2;
    weaveCourses.push(
      `<path d="M${round2(28 + inset)} ${wy} Q130 ${round2(wy + 10)} ${round2(232 - inset)} ${wy}" fill="none" stroke="#7A4416" stroke-width="2.1" opacity="0.72"/>`,
    );
    weaveCourses.push(
      `<path d="M${round2(30 + inset)} ${round2(wy + 5)} Q130 ${round2(wy + 15)} ${round2(230 - inset)} ${round2(wy + 5)}" fill="none" stroke="#FCE09E" stroke-width="1.6" stroke-dasharray="9 7" opacity="0.62"/>`,
    );
  }
  const ribs: string[] = [];
  for (let c = 0; c < 10; c += 1) {
    const t = (c + 0.5) / 10;
    const xTop = round2(30 + t * 200);
    const xBot = round2(48 + t * 164);
    ribs.push(`<line x1="${xTop}" y1="170" x2="${xBot}" y2="238" stroke="#7A4416" stroke-width="1.7" opacity="0.45"/>`);
  }

  return `
  <defs>
    ${linGrad('{{id}}-wicker', [[0, '#BA7630'], [0.28, '#E9B262'], [0.56, '#F7CE82'], [0.84, '#CE8A3E'], [1, '#94581E']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-rim', [[0, '#FBE1A0'], [0.45, '#E4A552'], [1, '#A66422']], 0, 0, 0, 1)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C8', '#6B3812', 3907, 0.2, 0.16)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-contact">
      <ellipse cx="130" cy="242" rx="88" ry="9" fill="#46200A" opacity="0.34"/>
    </g>
    <g id="{{id}}-handle-group">
      <path d="M28 164 C32 94 228 94 232 164" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="15"/>
      <path d="M28 164 C32 94 228 94 232 164" fill="none" stroke="#E4A650" stroke-width="10"/>
      <path d="M28 164 C32 94 228 94 232 164" fill="none" stroke="#FFF0BE" stroke-width="3" stroke-dasharray="8 8" opacity="0.72"/>
      <path d="M28 164 C32 94 228 94 232 164" fill="none" stroke="#8C4F1A" stroke-width="2.2" stroke-dasharray="5 9" stroke-dashoffset="4" opacity="0.65"/>
    </g>
    <ellipse cx="130" cy="166" rx="102" ry="15" fill="#633614" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    <g id="{{id}}-books-group">
      ${(
        [
          [46, 128, 28, 52, '#D6963A', '#9A6418', '#FFF2BC'],
          [75, 118, 32, 62, '#537E4B', '#31542C', '#FCE494'],
          [108, 122, 34, 58, '#7E5A9B', '#4F3468', '#FCE08A'],
          [143, 126, 30, 54, '#4E779C', '#2E4E6E', '#F8DF90'],
          [174, 120, 34, 60, '#C8483E', '#8A241E', '#FCE292'],
        ] as ReadonlyArray<readonly [number, number, number, number, string, string, string]>
      )
        .map(
          ([bx, by, bw, bh, mid, sh, foil], idx) => `
      <g>
        <rect x="${bx + 1.5}" y="${by - 3}" width="${bw - 3}" height="4" rx="1.2" fill="#F8E8C4" stroke="#5A3014" stroke-width="1"/>
        <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="3" fill="${mid}" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
        <rect x="${bx + 2}" y="${by + 2}" width="${round2(bw * 0.24)}" height="${bh - 4}" rx="1.2" fill="#FFFFFF" opacity="0.22"/>
        <rect x="${bx + bw - 6}" y="${by + 1.5}" width="4.5" height="${bh - 3}" rx="1.2" fill="${sh}" opacity="0.58"/>
        <line x1="${bx + 2}" y1="${by + 11}" x2="${bx + bw - 2}" y2="${by + 11}" stroke="${foil}" stroke-width="2.2"/>
        <line x1="${bx + 2}" y1="${by + 16}" x2="${bx + bw - 2}" y2="${by + 16}" stroke="${foil}" stroke-width="1.3" opacity="0.75"/>
        <line x1="${bx + 2}" y1="${by + bh - 12}" x2="${bx + bw - 2}" y2="${by + bh - 12}" stroke="${foil}" stroke-width="2"/>
        ${idx === 2 ? `<circle cx="${bx + bw / 2}" cy="${by + 30}" r="4.2" fill="${foil}"/>` : `<rect x="${bx + 5}" y="${by + 23}" width="${bw - 10}" height="10" rx="1.5" fill="#FFF3D2" opacity="0.62"/>`}
      </g>`,
        )
        .join('')}
    </g>
    <g id="{{id}}-basket-body">
      <path d="M24 168 L236 168 L218 228 C211 239 178 242 130 242 C82 242 49 239 42 228 Z"
            fill="url(#{{id}}-wicker)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.4"/>
      <path d="M24 168 L236 168 L218 228 C211 239 178 242 130 242 C82 242 49 239 42 228 Z"
            fill="url(#{{id}}-tooth)" opacity="0.62"/>
      ${ribs.join('\n      ')}
      ${weaveCourses.join('\n      ')}
      <path d="M18 164 C18 156 242 156 242 164 L240 176 C240 184 20 184 20 176 Z"
            fill="url(#{{id}}-rim)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <path d="M28 168 Q130 175 232 168" fill="none" stroke="#FFF4CA" stroke-width="1.8" stroke-dasharray="10 7" opacity="0.78"/>
      <path d="M32 175 Q130 182 228 175" fill="none" stroke="#7A4316" stroke-width="1.4" stroke-dasharray="8 8" opacity="0.62"/>
    </g>
  </g>`;
}

function buildDaisyPitcherBody(): string {
  const buildDaisy = (dx: number, dy: number, sc: number, rot: number) => {
    const petals: string[] = [];
    const n = 10;
    for (let k = 0; k < n; k += 1) {
      const ang = (k / n) * 360;
      petals.push(
        `<ellipse cx="0" cy="-13.5" rx="4.2" ry="9.8" transform="rotate(${ang})" fill="${k % 2 === 0 ? '#FFFDF6' : '#F8EFE0'}" stroke="#8E795A" stroke-width="0.95"/>`,
      );
    }
    return `
      <g transform="translate(${dx} ${dy}) rotate(${rot}) scale(${sc})">
        ${petals.join('')}
        <circle cx="0" cy="0" r="7.5" fill="url(#{{id}}-daisy-dot)" stroke="#9B6614" stroke-width="1.25"/>
        <circle cx="-2.2" cy="-2" r="1.4" fill="#FFF8CA" opacity="0.82"/>
      </g>`;
  };

  return `
  <defs>
    ${radGrad('{{id}}-ceramic', [[0, '#FFFDF6'], [0.46, '#F4EAD4'], [0.82, '#DAC9A6'], [1, '#B8A27C']], 0.36, 0.34, 0.72)}
    ${radGrad('{{id}}-daisy-dot', [[0, '#FFF5A6'], [0.55, '#F5C438'], [1, '#C48218']], 0.38, 0.34, 0.68)}
    ${paperToothPattern('{{id}}-glaze-tooth', '#FFFFF8', '#8C7452', 3943, 0.16, 0.12)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-contact">
      <ellipse cx="130" cy="242" rx="64" ry="8.5" fill="#46200A" opacity="0.32"/>
    </g>
    <g id="{{id}}-bouquet-leaves">
      <g transform="translate(86 124) rotate(-146) scale(1.25)">${pointedLeafMarkup(30, 14, '#6A8F30', '#3E5518')}</g>
      <g transform="translate(174 124) rotate(-32) scale(1.25)">${pointedLeafMarkup(30, 14, '#6A8F30', '#3E5518')}</g>
      <g transform="translate(102 106) rotate(-118) scale(1.18)">${pointedLeafMarkup(28, 13, '#82A63C', '#3E5518')}</g>
      <g transform="translate(158 106) rotate(-62) scale(1.18)">${pointedLeafMarkup(28, 13, '#82A63C', '#3E5518')}</g>
      <g transform="translate(130 96) rotate(-90) scale(1.15)">${pointedLeafMarkup(28, 13, '#95B744', '#3E5518')}</g>
      <g transform="translate(76 112) rotate(-164) scale(1.05)">${pointedLeafMarkup(26, 12, '#99BA48', '#3E5518')}</g>
      <g transform="translate(184 112) rotate(-16) scale(1.05)">${pointedLeafMarkup(26, 12, '#99BA48', '#3E5518')}</g>
      <g transform="translate(114 128) rotate(-132) scale(0.95)">${pointedLeafMarkup(24, 11, '#799D36', '#3E5518')}</g>
      <g transform="translate(146 128) rotate(-48) scale(0.95)">${pointedLeafMarkup(24, 11, '#799D36', '#3E5518')}</g>
    </g>
    <g id="{{id}}-daisies">
      ${buildDaisy(104, 58, 0.86, -12)}
      ${buildDaisy(156, 60, 0.88, 14)}
      ${buildDaisy(68, 92, 0.84, -22)}
      ${buildDaisy(192, 92, 0.84, 18)}
      ${buildDaisy(130, 48, 0.96, 4)}
      ${buildDaisy(88, 82, 0.96, -8)}
      ${buildDaisy(172, 82, 0.96, 10)}
      ${buildDaisy(130, 86, 1.04, -5)}
      ${buildDaisy(102, 110, 0.98, 12)}
      ${buildDaisy(158, 110, 0.98, -14)}
      ${buildDaisy(130, 116, 0.92, 6)}
    </g>
    <g id="{{id}}-pitcher-body">
      <path d="M174 150 C216 142 222 204 176 212" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="14"/>
      <path d="M174 150 C216 142 222 204 176 212" fill="none" stroke="#EFE4CC" stroke-width="9"/>
      <path d="M180 152 C206 150 212 184 186 204" fill="none" stroke="#FFFDF6" stroke-width="2.4" opacity="0.72"/>
      <path d="M84 134 C82 138 92 146 92 154 C74 172 68 196 76 218 C82 235 102 242 130 242 C158 242 178 235 184 218 C192 196 186 172 168 154 C168 146 174 138 172 134 Z"
            fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.3"/>
      <path d="M84 134 C82 138 92 146 92 154 C74 172 68 196 76 218 C82 235 102 242 130 242 C158 242 178 235 184 218 C192 196 186 172 168 154 C168 146 174 138 172 134 Z"
            fill="url(#{{id}}-glaze-tooth)"/>
      <ellipse cx="128" cy="134" rx="44" ry="8.5" fill="#DFD1B4" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <ellipse cx="128" cy="135" rx="34" ry="5" fill="#9A886A" opacity="0.58"/>
      <path d="M90 172 C82 188 82 208 92 222" fill="none" stroke="#FFFFFF" stroke-width="3.6" opacity="0.62"/>
      <g fill="#5B7BBA" stroke="#36508A" stroke-width="1.15">
        <path d="M126 230 C124 208 128 190 132 170 M126 210 C114 202 104 196 98 188 M128 206 C140 198 150 192 156 184"
              fill="none" stroke="#45629E" stroke-width="2"/>
        <path d="M116 206 C104 202 98 192 106 188 C113 192 117 200 116 206 Z"/>
        <path d="M138 202 C150 198 156 188 148 184 C141 188 137 196 138 202 Z"/>
        <path d="M122 186 C112 178 112 168 120 169 C125 174 125 182 122 186 Z"/>
        <path d="M136 184 C146 176 146 166 138 167 C133 172 133 180 136 184 Z"/>
        <circle cx="132" cy="166" r="4.8" fill="#6E8FD0"/>
        <circle cx="96" cy="186" r="3.4" fill="#6E8FD0"/>
        <circle cx="158" cy="182" r="3.4" fill="#6E8FD0"/>
      </g>
      <path d="M94 234 Q130 241 166 234" fill="none" stroke="#9B8460" stroke-width="1.5" opacity="0.54"/>
    </g>
  </g>`;
}

const readingRoomShell: SvgAssetDef = {
  id: 'reading-room-shell',
  name: 'Reading Room twin arched window shell',
  ariaLabel:
    'Sunlit cottage reading room architecture with recessed twin arched honey-oak leaded windows, fan transoms, and warm morning sunbeams',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: buildReadingRoomShellBody(),
};

const readingRoomOverlay: SvgAssetDef = {
  id: 'reading-room-frame',
  name: 'Reading Room carved oak frame',
  ariaLabel: 'Carved honey-oak Reading Room cutaway frame with botanical corner scrolls and central crest',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}'),
};

const readingWallOrchard: SvgAssetDef = {
  id: 'reading-room-wall-orchard',
  name: 'Orchard sunlit plaster wall',
  ariaLabel:
    'Warm cream sunlit cottage plaster wall with twin arched views of a layered golden pear orchard garden and misty hills',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: buildOrchardWallBody(),
};

const readingWallWildflower: SvgAssetDef = {
  id: 'reading-room-wall-wildflower',
  name: 'Wildflower rose-lilac plaster wall',
  ariaLabel:
    'Soft dusty rose-lilac sunlit plaster wall with twin arched views of a lush blooming wildflower meadow and misty hills',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: buildWildflowerWallBody(),
};

const readingVinesOrchard: SvgAssetDef = {
  id: 'reading-room-vines-orchard',
  name: 'Climbing orchard ivy',
  ariaLabel: 'Lush sunlit green climbing orchard ivy trailing organically around the twin arched cottage windows',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: buildOrchardVinesBody(),
};

const readingVinesWisteria: SvgAssetDef = {
  id: 'reading-room-vines-wisteria',
  name: 'Lilac wisteria vines',
  ariaLabel: 'Gnarled woody wisteria vines with cascading lilac blossom panicles framing the twin arched reading windows',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: buildWisteriaVinesBody(),
};

const readingRugWoven: SvgAssetDef = {
  id: 'reading-room-rug-woven',
  name: 'Sunlit woven straw rug',
  ariaLabel: 'Wide foreshortened honey-gold braided oval straw rug dappled with warm window sunlight',
  viewBox: '0 0 628 132',
  anchor: { x: 314, y: 65 },
  group: 'room-support',
  body: buildWovenStrawRugBody(),
};

const readingRugDaisy: SvgAssetDef = {
  id: 'reading-room-rug-daisy',
  name: 'Lilac daisy rug',
  ariaLabel: 'Wide foreshortened plush twelve-petal scalloped lilac daisy-flower rug with a sunny yellow quilted center',
  viewBox: '0 0 628 132',
  anchor: { x: 314, y: 65 },
  group: 'room-support',
  body: buildDaisyRugBody(),
};

const readingCatGinger: SvgAssetDef = {
  id: 'reading-room-cat-ginger',
  name: 'Sleeping ginger cat',
  ariaLabel: 'Cosy curled-up sleeping ginger marmalade tabby cat napping peacefully on the sunlit window seat',
  viewBox: '0 0 240 140',
  anchor: { x: 120, y: 116 },
  group: 'room-support',
  body: buildSleepingCatBody('ginger'),
};

const readingCatGrey: SvgAssetDef = {
  id: 'reading-room-cat-grey',
  name: 'Sleeping silver cat',
  ariaLabel: 'Cosy curled-up sleeping silver-grey tabby cat napping peacefully on the window seat',
  viewBox: '0 0 240 140',
  anchor: { x: 120, y: 116 },
  group: 'room-support',
  body: buildSleepingCatBody('grey'),
};

const readingBenchA: SvgAssetDef = {
  id: 'reading-room-bench-a',
  name: 'Sage window chest',
  ariaLabel:
    'Built-in three-panel sage-green cottage window chest topped with a deep sunlit cream botanical seat cushion, moss pillow, mustard pillow, and pear pillow',
  viewBox: '0 0 758 274',
  anchor: { x: 379, y: 274 },
  group: 'room-pair',
  body: buildBenchBody('sage'),
};

const readingBenchB: SvgAssetDef = {
  id: 'reading-room-bench-b',
  name: 'Plum window chest',
  ariaLabel:
    'Built-in three-panel heather-plum cottage window chest topped with a deep sunlit plum velvet seat cushion, plum pillow, and wildflower pillow',
  viewBox: '0 0 758 274',
  anchor: { x: 379, y: 274 },
  group: 'room-pair',
  body: buildBenchBody('plum'),
};

const readingCushionA: SvgAssetDef = {
  id: 'reading-room-cushion-a',
  name: 'Pear cushion',
  ariaLabel: 'Plump cream piped linen throw cushion embroidered with two golden orchard pears and veined sage leaves',
  viewBox: '0 0 240 240',
  anchor: { x: 120, y: 214 },
  group: 'room-pair',
  body: buildPearCushionBody(),
};

const readingCushionB: SvgAssetDef = {
  id: 'reading-room-cushion-b',
  name: 'Wildflower cushion',
  ariaLabel:
    'Plump cream piped linen throw cushion embroidered with pink echinacea coneflowers, violet lavender spikes, and golden buttercups',
  viewBox: '0 0 240 240',
  anchor: { x: 120, y: 214 },
  group: 'room-pair',
  body: buildWildflowerCushionBody(),
};

const readingTabletopA: SvgAssetDef = {
  id: 'reading-room-tabletop-a',
  name: 'Book basket',
  ariaLabel: 'Hand-woven honey-wicker arched handle basket brimming with five colourful gilt-spined storybooks',
  viewBox: '0 0 260 260',
  anchor: { x: 130, y: 242 },
  subAnchorKey: 'basket',
  group: 'room-pair',
  body: buildBookBasketBody(),
};

const readingTabletopB: SvgAssetDef = {
  id: 'reading-room-tabletop-b',
  name: 'Daisy pitcher',
  ariaLabel: 'Delft-blue and cream stoneware cottage pitcher overflowing with a sunlit bouquet of white daisies',
  viewBox: '0 0 260 260',
  anchor: { x: 130, y: 242 },
  subAnchorKey: 'pitcher',
  group: 'room-pair',
  body: buildDaisyPitcherBody(),
};

export const readingRoomArt: RoomArtDefinition = {
  roomId: 'reading-room',
  name: 'Reading Room',
  storey: 1,
  column: 'Right',
  family: 'Creative',
  lookNames: ['The Orchard Window', 'Wildflower Window'],
  shell: readingRoomShell,
  shellOverlay: readingRoomOverlay,
  supportingAssets: [
    readingRoomOverlay,
    readingWallOrchard,
    readingWallWildflower,
    readingVinesOrchard,
    readingVinesWisteria,
    readingRugWoven,
    readingRugDaisy,
    readingCatGinger,
    readingCatGrey,
  ],
  pairAssets: [
    readingBenchA,
    readingBenchB,
    readingCushionA,
    readingCushionB,
    readingTabletopA,
    readingTabletopB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Window view & wall',
      slotType: 'wallpaper',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 332, y: 244 },
    },
    {
      slotId: 'flooring',
      label: 'Flooring',
      slotType: 'floor',
      x: 0,
      y: 576,
      width: 1000,
      height: 260,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 118, y: 710 },
    },
    {
      slotId: 'curtain',
      label: 'Window vines',
      slotType: 'curtain',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 146, y: 180 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 110,
      y: 670,
      width: 660,
      height: 116,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 440, y: 726 },
    },
    {
      slotId: 'bench',
      label: 'Window bench',
      slotType: 'seat',
      x: 64,
      y: 408,
      width: 758,
      height: 274,
      zIndex: 50,
      editable: true,
      hotspot: { x: 444, y: 604 },
    },
    {
      slotId: 'cushion',
      label: 'Accent cushion',
      slotType: 'cushion',
      x: 90,
      y: 386,
      width: 196,
      height: 168,
      zIndex: 62,
      editable: true,
      acceptsSharedTypes: ['cushion'],
      hotspot: { x: 188, y: 470 },
    },
    {
      slotId: 'ambient',
      label: 'Sleeping cat',
      slotType: 'ambient',
      x: 378,
      y: 422,
      width: 234,
      height: 124,
      zIndex: 66,
      editable: true,
      hotspot: { x: 494, y: 486 },
    },
    {
      slotId: 'side-table',
      label: 'Side table',
      slotType: 'furniture',
      x: 734,
      y: 516,
      width: 204,
      height: 212,
      zIndex: 68,
      editable: false,
    },
    {
      slotId: 'tabletop',
      label: 'Side table piece',
      slotType: 'tabletop',
      x: 742,
      y: 406,
      width: 188,
      height: 168,
      zIndex: 74,
      subAnchors: {
        basket: { x: 742, y: 406, width: 188, height: 168, zIndex: 74 },
        pitcher: { x: 716, y: 326, width: 242, height: 242, zIndex: 74 },
      },
      editable: true,
      acceptsSharedTypes: ['tabletop', 'plant', 'side-light'],
      hotspot: { x: 836, y: 496 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'reading-room-bench-a',
      slotId: 'bench',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 1,
    },
    {
      assetId: 'reading-room-bench-b',
      slotId: 'bench',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
      stripOrder: 2,
    },
    {
      assetId: 'reading-room-cushion-a',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Strawberry Garden'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'reading-room-cushion-b',
      slotId: 'cushion',
      slotType: 'cushion',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'reading-room-tabletop-a',
      slotId: 'tabletop',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'reading-room-tabletop-b',
      slotId: 'tabletop',
      slotType: 'tabletop',
      category: 'plants',
      tier: 'Standard',
      starter: false,
      collections: ['English Country Cottage', 'Fairy Garden'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'reading-room-wall-orchard',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'reading-room-wall-wildflower',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
    },
    {
      assetId: 'reading-room-vines-orchard',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
    },
    {
      assetId: 'reading-room-vines-wisteria',
      slotId: 'curtain',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden'],
    },
    {
      assetId: 'reading-room-rug-woven',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'reading-room-rug-daisy',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Fairy Garden', 'Rainbow Dreams'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'reading-room-cat-ginger',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
    },
    {
      assetId: 'reading-room-cat-grey',
      slotId: 'ambient',
      slotType: 'ambient',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      collections: ['Fairy Garden', 'Woodland Friends'],
    },
  ],
  lookA: {
    wallpaper: 'reading-room-wall-orchard',
    flooring: 'detail-oak-floor',
    curtain: 'reading-room-vines-orchard',
    rug: 'reading-room-rug-woven',
    bench: 'reading-room-bench-a',
    cushion: 'reading-room-cushion-a',
    ambient: 'reading-room-cat-ginger',
    'side-table': 'detail-side-table',
    tabletop: 'reading-room-tabletop-a',
  },
  lookB: {
    wallpaper: 'reading-room-wall-wildflower',
    flooring: 'detail-oak-floor',
    curtain: 'reading-room-vines-wisteria',
    rug: 'reading-room-rug-daisy',
    bench: 'reading-room-bench-b',
    cushion: 'reading-room-cushion-b',
    ambient: 'reading-room-cat-grey',
    'side-table': 'detail-side-table',
    tabletop: 'reading-room-tabletop-b',
  },
  starterLayout: {
    wallpaper: 'reading-room-wall-orchard',
    flooring: 'detail-oak-floor',
    curtain: 'reading-room-vines-orchard',
    rug: 'reading-room-rug-woven',
    bench: 'reading-room-bench-a',
    cushion: 'reading-room-cushion-a',
    ambient: 'reading-room-cat-ginger',
    'side-table': 'detail-side-table',
    tabletop: 'reading-room-tabletop-a',
  },
};
