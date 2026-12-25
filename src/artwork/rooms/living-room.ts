import type { RoomArtDefinition, SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  foreshortenedBraidedRugMarkup,
  handDrawnStrawberryMarkup,
  linGrad,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  seededRng,
  storybookRoomFrameMarkup,
  turnedBunFootDef,
  velvetToothPattern,
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

function buildLivingRoomShellBody(): string {
  const r = seededRng(1427);
  const bushColors = ['#C8D765', '#A4C04A', '#88AB3D', '#6D9333', '#96B56A', '#DCE27E'];
  const foliageDabs: string[] = [];
  for (let i = 0; i < 44; i += 1) {
    const bx = round2(96 + r() * 192);
    const by = round2(302 + r() * 128);
    const rx = round2(10 + r() * 18);
    const ry = round2(8 + r() * 14);
    const col = bushColors[i % bushColors.length]!;
    foliageDabs.push(
      `<ellipse cx="${bx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${col}" opacity="${round2(0.45 + r() * 0.34)}"/>`,
    );
  }

  // Lush irregular backlit vine leaves draped around window arch behind glazing & mullions
  const vineLeafSpecs: ReadonlyArray<readonly [number, number, number, number, string]> = [
    // Deep shadow backing leaves
    [98, 366, -15, 1.32, '#5F8426'], [114, 344, 34, 1.24, '#6E942C'], [96, 320, -42, 1.3, '#638827'],
    [118, 298, 22, 1.25, '#597D24'], [100, 272, -26, 1.38, '#6B912B'], [124, 250, 44, 1.2, '#5E8226'],
    [102, 226, -34, 1.36, '#6A902B'], [130, 206, 18, 1.22, '#5A7E24'], [110, 182, -22, 1.35, '#6B912B'],
    [140, 166, 38, 1.18, '#5E8226'], [122, 142, -32, 1.28, '#6D932C'], [156, 128, 20, 1.16, '#5D8126'],
    [182, 108, 48, 1.15, '#688E2A'], [216, 114, 122, 1.12, '#628727'], [246, 134, 152, 1.18, '#6B912B'],
    [266, 166, 168, 1.22, '#5E8226'], [274, 202, 146, 1.15, '#688E2A'],
    // Sunlit foreground chartreuse & olive vine leaves
    [102, 398, 24, 1.22, '#99B940'], [118, 382, -30, 1.18, '#C8DA5A'], [100, 352, -20, 1.28, '#B8CE4C'],
    [122, 332, 26, 1.16, '#8AAE37'], [102, 308, -48, 1.32, '#D7E26A'], [128, 288, 14, 1.18, '#95B53E'],
    [104, 264, -14, 1.34, '#C5D858'], [134, 246, 40, 1.14, '#A4C144'], [106, 236, -54, 1.28, '#DCE472'],
    [140, 222, 18, 1.18, '#87AB36'], [110, 202, -26, 1.35, '#BFD452'], [148, 192, 46, 1.15, '#99B940'],
    [118, 174, -38, 1.28, '#D5E168'], [154, 162, 14, 1.2, '#A5C245'], [128, 146, -12, 1.28, '#CEE062'],
    [164, 136, 52, 1.14, '#8CB038'], [146, 122, -40, 1.22, '#DFE676'], [176, 114, 26, 1.16, '#A9C546'],
    [168, 104, -10, 1.12, '#CBE060'], [196, 104, 64, 1.08, '#B6CE4D'], [222, 112, 108, 1.12, '#D4DF68'],
    [202, 124, 136, 1.04, '#92B33C'], [242, 122, 144, 1.16, '#DBE470'], [262, 144, 172, 1.24, '#BDD350'],
    [248, 158, 116, 1.06, '#8EB139'], [272, 176, 156, 1.2, '#D3DF66'], [258, 196, 198, 1.1, '#A4C144'],
    [276, 214, 148, 1.14, '#C3D756'], [266, 240, 188, 1.04, '#89AC37'], [278, 264, 162, 1.0, '#CBD95C'],
    [104, 420, -18, 1.12, '#B3CA4A'], [126, 410, 32, 1.08, '#85A836'],
  ];

  const vineLeaves = vineLeafSpecs
    .map(
      ([lx, ly, rot, sc, fill]) =>
        `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(24, 12.5, fill, '#5A7526')}</g>`,
    )
    .join('\n      ');

  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 1307)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C6', '#693412', 1319, 0.16, 0.14)}
    ${linGrad('{{id}}-sky', [[0, '#B5DCF3'], [0.38, '#DFEFF8'], [0.72, '#FFF7D6'], [1, '#E8F0C4']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-far', [[0, '#A6BDD7'], [1, '#8FAAC1']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-mid', [[0, '#96B87A'], [1, '#6C9452']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-hill-near', [[0, '#8BAE48'], [1, '#587E2E']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-reveal', [[0, '#9F5F26'], [0.45, '#C4813A'], [1, '#7B4217']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-sunbeam', [[0, '#FFFCE0', 0.34], [0.6, '#FFF7CC', 0.14], [1, '#FFF7CC', 0]], 0.7, 0, 0.2, 1)}
    ${radGrad('{{id}}-daylight-air', [[0, '#FFF9D6', 0.12], [0.55, '#FFE8A6', 0.04], [1, '#FFE8A6', 0]], 0.28, 0.34, 0.62)}
    <clipPath id="{{id}}-win-glass">
      <path d="M98 434 L98 206 C98 134 138 98 192 98 C246 98 286 134 286 206 L286 434 Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Recessed arched honey-oak cottage window -->
    <g id="{{id}}-window">
      <path d="M74 446 L74 202 C74 114 124 72 194 72 C264 72 316 114 316 202 L316 446 Z"
            fill="#4A200B" opacity="0.22"/>
      <path d="M72 440 L72 200 C72 112 122 70 192 70 C262 70 312 112 312 200 L312 440 Z"
            fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <path d="M72 440 L72 200 C72 112 122 70 192 70 C262 70 312 112 312 200 L312 440 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.52"/>
      <path d="M72 440 L72 200 C72 112 122 70 192 70 C262 70 312 112 312 200 L312 440 Z"
            fill="url(#{{id}}-tooth)" opacity="0.58"/>
      <path d="M80 434 L80 202 C80 120 128 79 192 79 C256 79 304 120 304 202 L304 434"
            fill="none" stroke="#FFF0BD" stroke-width="1.5" opacity="0.72"/>
      <path d="M86 436 L86 204 C86 125 131 86 192 86 C253 86 298 125 298 204 L298 436 Z"
            fill="url(#{{id}}-reveal)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <path d="M88 434 L88 204 C88 126 132 88 192 88 C242 88 278 114 290 162 C272 118 238 96 192 96 C138 96 98 134 98 206 L98 434 Z"
            fill="#5C2D0F" opacity="0.46"/>

      <g id="{{id}}-window-garden" clip-path="url(#{{id}}-win-glass)">
        <rect x="94" y="94" width="196" height="344" fill="url(#{{id}}-sky)"/>
        <ellipse cx="144" cy="154" rx="44" ry="12" fill="#FFFFFF" opacity="0.52"/>
        <ellipse cx="238" cy="186" rx="52" ry="14" fill="#FFFBE8" opacity="0.5"/>
        <path d="M94 292 Q132 252 178 274 Q226 242 292 272 L292 438 L94 438 Z" fill="url(#{{id}}-hill-far)"/>
        <path d="M94 316 Q146 280 202 302 Q248 276 292 296 L292 438 L94 438 Z" fill="#A9C49A"/>
        <path d="M94 342 Q154 314 218 336 Q258 318 292 332 L292 438 L94 438 Z" fill="url(#{{id}}-hill-mid)"/>
        <path d="M94 374 Q166 350 236 370 Q268 360 292 374 L292 438 L94 438 Z" fill="url(#{{id}}-hill-near)"/>
        ${foliageDabs.join('\n        ')}
        <path d="M104 422 C110 356 106 286 122 224 C136 168 160 122 198 106 C236 108 264 146 274 220 C276 246 272 268 268 286"
              fill="none" stroke="#536E22" stroke-width="1.9" opacity="0.82"/>
        <path d="M114 334 C124 282 138 232 152 184 C160 156 174 134 190 120"
              fill="none" stroke="#628028" stroke-width="1.4" opacity="0.72"/>
        <path d="M242 126 C256 154 264 186 266 226"
              fill="none" stroke="#628028" stroke-width="1.3" opacity="0.72"/>
        ${vineLeaves}
        <polygon points="184,96 284,96 158,434 98,434" fill="url(#{{id}}-sunbeam)"/>
        <polygon points="122,96 152,96 98,244 98,176" fill="#FFFCE2" opacity="0.22"/>
      </g>

      <g id="{{id}}-window-mullions">
        <g stroke="#5C3213" stroke-width="6.4" opacity="0.22">
          <line x1="146" y1="112" x2="146" y2="434"/>
          <line x1="194" y1="98" x2="194" y2="434"/>
          <line x1="242" y1="112" x2="242" y2="434"/>
          <line x1="98" y1="168" x2="286" y2="168"/>
          <line x1="98" y1="234" x2="286" y2="234"/>
          <line x1="98" y1="300" x2="286" y2="300"/>
          <line x1="98" y1="366" x2="286" y2="366"/>
        </g>
        <g stroke="#B8762E" stroke-width="5.2">
          <line x1="144" y1="112" x2="144" y2="434"/>
          <line x1="192" y1="98" x2="192" y2="434" stroke-width="6"/>
          <line x1="240" y1="112" x2="240" y2="434"/>
          <line x1="98" y1="166" x2="286" y2="166"/>
          <line x1="98" y1="232" x2="286" y2="232"/>
          <line x1="98" y1="298" x2="286" y2="298"/>
          <line x1="98" y1="364" x2="286" y2="364"/>
        </g>
        <g stroke="#FCE09E" stroke-width="1.3" opacity="0.82">
          <line x1="145.5" y1="112" x2="145.5" y2="434"/>
          <line x1="193.5" y1="98" x2="193.5" y2="434"/>
          <line x1="241.5" y1="112" x2="241.5" y2="434"/>
          <line x1="98" y1="164.5" x2="286" y2="164.5"/>
          <line x1="98" y1="230.5" x2="286" y2="230.5"/>
          <line x1="98" y1="296.5" x2="286" y2="296.5"/>
          <line x1="98" y1="362.5" x2="286" y2="362.5"/>
        </g>
        <path d="M98 434 L98 206 C98 134 138 98 192 98 C246 98 286 134 286 206 L286 434 Z"
              fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      </g>

      <g id="{{id}}-window-sill">
        <rect x="68" y="450" width="248" height="10" rx="4" fill="#4A1F0A" opacity="0.22"/>
        <rect x="64" y="434" width="256" height="19" rx="4.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
        <rect x="64" y="434" width="256" height="19" rx="4.5" fill="url(#{{id}}-wg-h)" opacity="0.55"/>
        <line x1="72" y1="438.5" x2="312" y2="438.5" stroke="#FFF2C4" stroke-width="1.6" opacity="0.8"/>
      </g>
    </g>

    <!-- Subtle warm window daylight wash -->
    <rect x="64" y="60" width="872" height="684" fill="url(#{{id}}-daylight-air)" pointer-events="none"/>
  </g>`;
}

function buildLivingRoomReadingLampBody(): string {
  return `
  <defs>
    ${linGrad('{{id}}-shade-dome', [[0, '#FFF2B2'], [0.26, '#FCD772'], [0.68, '#EBAB40'], [1, '#CC8222']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-shade-inner', [[0, '#FFFFF0'], [0.38, '#FFF5BE'], [0.78, '#F6C456'], [1, '#D38B28']], 0.5, 0.55, 0.6)}
    ${radGrad('{{id}}-lamp-pool', [[0, '#FFFBE0', 0.6], [0.38, '#FFE58A', 0.22], [0.74, '#FFD668', 0.05], [1, '#FFD668', 0]], 0.5, 0.42, 0.54)}
    ${radGrad('{{id}}-bulb-glow', [[0, '#FFFFFF', 0.95], [0.45, '#FFF8CC', 0.72], [1, '#FFE074', 0]], 0.5, 0.5, 0.5)}
    ${radGrad('{{id}}-brass-knob', [[0, '#FFF8C8'], [0.42, '#F2C052'], [0.82, '#B6771E'], [1, '#6D410E']], 0.35, 0.3, 0.68)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Curved antique brass arched reading floor lamp (layered above wall art & curtains, behind reading chair) -->
    <g id="{{id}}-reading-lamp">
      <ellipse cx="366" cy="296" rx="126" ry="106" fill="url(#{{id}}-lamp-pool)"/>
      <path d="M286 544 L286 272 C286 176 366 176 366 226"
            fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="13"/>
      <path d="M286 544 L286 272 C286 176 366 176 366 226"
            fill="none" stroke="#CC8E2E" stroke-width="8.6"/>
      <path d="M284 540 L284 272 C284 180 362 180 363 224"
            fill="none" stroke="#FCE08E" stroke-width="3" opacity="0.86"/>
      <circle cx="286" cy="272" r="10.5" fill="url(#{{id}}-brass-knob)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <ellipse cx="283" cy="268.5" rx="3.4" ry="2.2" fill="#FFFCE2" opacity="0.84"/>
      <ellipse cx="366" cy="228" rx="14" ry="6" fill="url(#{{id}}-brass-knob)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <ellipse cx="366" cy="236" rx="18" ry="6.5" fill="url(#{{id}}-brass-knob)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <path d="M346 238 C324 248 308 278 303 310 C330 322 402 322 429 310 C424 278 408 248 386 238 C375 235 357 235 346 238 Z"
            fill="url(#{{id}}-shade-dome)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <ellipse cx="366" cy="286" rx="42" ry="24" fill="#FFF7C4" opacity="0.48"/>
      <g fill="none" stroke="#B6711C" stroke-width="1.3" opacity="0.62">
        <path d="M349 240 C334 256 323 282 319 310"/>
        <path d="M357 239 C347 258 341 284 339 313"/>
        <path d="M366 238 L366 314"/>
        <path d="M375 239 C385 258 391 284 393 313"/>
        <path d="M383 240 C398 256 409 282 413 310"/>
      </g>
      <g fill="none" stroke="#FFF8D2" stroke-width="1.25" opacity="0.6">
        <path d="M352 241 C339 257 329 282 326 309"/>
        <path d="M361 240 C353 258 348 284 346 311"/>
        <path d="M371 240 C379 258 384 284 386 311"/>
        <path d="M380 241 C393 257 403 282 406 309"/>
      </g>
      <ellipse cx="366" cy="312" rx="61" ry="12.5" fill="url(#{{id}}-shade-inner)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <ellipse cx="366" cy="314" rx="28" ry="9.5" fill="url(#{{id}}-bulb-glow)"/>
      <ellipse cx="366" cy="313" rx="11.5" ry="8" fill="#FFFFF4" stroke="#E4AF44" stroke-width="1.1"/>
    </g>
  </g>`;
}

function buildLivingRoomSideTableBody(): string {
  return `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${woodGrainPatterns('{{id}}', 'oak', 1307)}
    ${paperToothPattern('{{id}}-tooth', '#FFF2C6', '#693412', 1319, 0.16, 0.14)}
    ${linGrad('{{id}}-table-top', [[0, '#FCE3A2'], [0.42, '#E5AF5B'], [0.84, '#C48134'], [1, '#9E5E20']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-table-rim', [[0, '#CF8B3C'], [0.35, '#A76222'], [0.8, '#814616'], [1, '#5D2F0E']], 0, 0, 0, 1)}
    ${radGrad('{{id}}-contact', [[0, '#3C1808', 0.44], [0.62, '#4A200B', 0.18], [1, '#4A200B', 0]], 0.5, 0.5, 0.5)}
    <clipPath id="{{id}}-table-clip">
      <ellipse cx="549" cy="505" rx="78" ry="15.5"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Articulated 3-leg splayed turned honey-oak cottage side table (layered above rugs, below chair & tabletop lamp) -->
    <g id="{{id}}-side-table">
      <ellipse cx="549" cy="645" rx="72" ry="14.5" fill="url(#{{id}}-contact)" opacity="0.64"/>
      <ellipse cx="497" cy="649" rx="17" ry="5" fill="#3B1807" opacity="0.46"/>
      <ellipse cx="543" cy="634" rx="15" ry="4.6" fill="#3B1807" opacity="0.38"/>
      <ellipse cx="601" cy="649" rx="17" ry="5" fill="#3B1807" opacity="0.46"/>

      <path d="M538 518 L536 632 C536 636 549 636 549 632 L550 518 Z"
            fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.7"/>
      <path d="M538 518 L536 632 C536 636 549 636 549 632 L550 518 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.38"/>

      <path d="M488 514 Q549 528 610 514 L606 526 Q549 538 492 526 Z"
            fill="#764117" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.65"/>

      <path d="M498 518 L490 646 C490 651 504 651 505 646 L513 518 Z"
            fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <path d="M498 518 L490 646 C490 651 504 651 505 646 L513 518 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.54"/>
      <line x1="502" y1="528" x2="495" y2="642" stroke="#FCE09E" stroke-width="1.25" opacity="0.58"/>

      <path d="M585 518 L593 646 C594 651 607 651 608 646 L600 518 Z"
            fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <path d="M585 518 L593 646 C594 651 607 651 608 646 L600 518 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.54"/>
      <line x1="592" y1="528" x2="599" y2="642" stroke="#FCE09E" stroke-width="1.25" opacity="0.58"/>

      <path d="M497 522 L513 522 L512 534 L496 534 Z" fill="#461D08" opacity="0.36"/>
      <path d="M585 522 L601 522 L602 534 L586 534 Z" fill="#461D08" opacity="0.36"/>

      <path d="M471 505 L471 514 C471 524 506 531 549 531 C592 531 627 524 627 514 L627 505 Z"
            fill="url(#{{id}}-table-rim)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="M475 514 C495 524 522 527 549 527 C576 527 603 524 623 514"
            fill="none" stroke="#F0BA68" stroke-width="1.2" opacity="0.52"/>
      <ellipse cx="549" cy="505" rx="78" ry="15.5" fill="url(#{{id}}-table-top)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <g clip-path="url(#{{id}}-table-clip)">
        <rect x="468" y="488" width="162" height="36" fill="url(#{{id}}-wg-h)" opacity="0.56"/>
        <rect x="468" y="488" width="162" height="36" fill="url(#{{id}}-tooth)" opacity="0.48"/>
        <ellipse cx="549" cy="502" rx="62" ry="9.5" fill="#FFF5C8" opacity="0.28"/>
      </g>
      <path d="M482 499 C506 490 592 490 616 499" fill="none" stroke="#FFF0BE" stroke-width="1.35" opacity="0.68"/>
    </g>
  </g>`;
}

function buildRufflePillowPath(): string {
  const pts: string[] = [];
  const topN = 7;
  const sideN = 6;
  const w = 136;
  const h = 112;
  const x0 = -68;
  const y0 = -56;
  pts.push(`M${x0} ${y0}`);
  for (let i = 0; i < topN; i += 1) {
    const nx = x0 + ((i + 1) * w) / topN;
    const mx = x0 + ((i + 0.5) * w) / topN;
    pts.push(`Q${round2(mx)} ${round2(y0 - 9.5)} ${round2(nx)} ${y0}`);
  }
  for (let i = 0; i < sideN; i += 1) {
    const ny = y0 + ((i + 1) * h) / sideN;
    const my = y0 + ((i + 0.5) * h) / sideN;
    pts.push(`Q${round2(x0 + w + 9.5)} ${round2(my)} ${round2(x0 + w)} ${round2(ny)}`);
  }
  for (let i = 0; i < topN; i += 1) {
    const nx = x0 + w - ((i + 1) * w) / topN;
    const mx = x0 + w - ((i + 0.5) * w) / topN;
    pts.push(`Q${round2(mx)} ${round2(y0 + h + 9.5)} ${round2(nx)} ${round2(y0 + h)}`);
  }
  for (let i = 0; i < sideN; i += 1) {
    const ny = y0 + h - ((i + 1) * h) / sideN;
    const my = y0 + h - ((i + 0.5) * h) / sideN;
    pts.push(`Q${round2(x0 - 9.5)} ${round2(my)} ${x0} ${round2(ny)}`);
  }
  return `${pts.join(' ')} Z`;
}

function buildSeatABody(): string {
  const velvetPanel = (d: string, fillSuffix: string, highlightPath = '', napOp = 0.9) => `
      <path d="${d}" fill="url(#{{id}}-${fillSuffix})" stroke="#7A221C" stroke-width="1.6"/>
      <path d="${d}" fill="url(#{{id}}-nap)" opacity="${napOp}"/>
      ${highlightPath ? `<path d="${highlightPath}" fill="none" stroke="url(#{{id}}-piping)" stroke-width="1.6" opacity="0.46"/>` : ''}`;

  return `
  <defs>
    ${radGrad('{{id}}-velvet-hi', [[0, '#EC725B'], [0.32, '#D74C3D'], [0.68, '#BA322C'], [0.9, '#912020'], [1, '#6C1618']], 0.54, 0.16, 0.86)}
    ${radGrad('{{id}}-velvet-mid', [[0, '#E36450'], [0.36, '#CB4136'], [0.74, '#A12624'], [1, '#711719']], 0.44, 0.2, 0.84)}
    ${radGrad('{{id}}-velvet-side', [[0, '#CE463A'], [0.48, '#A92926'], [0.84, '#7E1A1B'], [1, '#5C1215']], 0.36, 0.26, 0.82)}
    ${radGrad('{{id}}-arm-top', [[0, '#ED745D'], [0.32, '#D64B3C'], [0.68, '#B8322C'], [0.92, '#8D1F1F'], [1, '#681517']], 0.5, 0.18, 0.86)}
    ${radGrad('{{id}}-arm-front', [[0, '#DF5B4A'], [0.42, '#C53A31'], [0.8, '#962222'], [1, '#691518']], 0.54, 0.32, 0.78)}
    ${linGrad('{{id}}-seat-deck', [[0, '#AF2A27'], [0.24, '#DE5444'], [0.48, '#E86E59'], [0.64, '#CD4237'], [0.86, '#A62825'], [1, '#7B1A1C']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-apron', [[0, '#922020'], [0.32, '#BE3831'], [0.76, '#A22725'], [1, '#711719']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-piping', [[0, '#F0A88A'], [0.45, '#DC6650'], [1, '#8A221D']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-wood-foot', [[0, '#7B3C14'], [0.24, '#C97B2A'], [0.46, '#F7D57E'], [0.72, '#CD802E'], [1, '#683010']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-pillow-face', [[0, '#FFFDF0'], [0.56, '#F9EDCC'], [0.88, '#E8C894'], [1, '#C99B5E']], 0.62, 0.24, 0.86)}
    ${radGrad('{{id}}-berry-grad', [[0, '#F57F4B'], [0.36, '#DF4028'], [0.78, '#B32317'], [1, '#821711']], 0.38, 0.26, 0.74)}
    ${radGrad('{{id}}-ground-shadow', [[0, '#3C1608', 0.44], [0.65, '#4A1E0C', 0.18], [1, '#4A1E0C', 0]], 0.5, 0.5, 0.5)}
    ${velvetToothPattern('{{id}}-nap', '#F2A082', '#4E0B0F', 2411, 0.25, 0.24)}
    ${paperToothPattern('{{id}}-linen', '#FFFBF0', '#B07D42', 2437, 0.24, 0.18)}
    <filter id="{{id}}-soft" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="3.5"/>
    </filter>
    ${turnedBunFootDef('{{id}}-foot', '{{id}}-wood-foot')}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      <ellipse cx="204" cy="364" rx="166" ry="22" fill="url(#{{id}}-ground-shadow)"/>
      <ellipse cx="76" cy="349" rx="22" ry="6.5" fill="#3B1408" opacity="0.48"/>
      <ellipse cx="122" cy="368" rx="25" ry="7.5" fill="#3B1408" opacity="0.54"/>
      <ellipse cx="326" cy="356" rx="24" ry="7" fill="#3B1408" opacity="0.5"/>
    </g>

    <g id="{{id}}-feet">
      <use href="#{{id}}-foot" transform="translate(76 349) scale(0.92 0.88)"/>
      <use href="#{{id}}-foot" transform="translate(122 368) scale(1.06 1.02)"/>
      <use href="#{{id}}-foot" transform="translate(326 356) scale(1.02 0.98)"/>
    </g>

    <!-- Unified 5-lobe scalloped matte velvet backrest dome -->
    <g id="{{id}}-backrest">
      <path d="M52 222 C24 176 26 112 58 88 C68 50 108 32 140 42 C158 14 218 14 234 42 C268 38 296 64 298 88 C332 98 352 136 340 202 L286 244 L84 242 Z"
            fill="url(#{{id}}-velvet-mid)" stroke="${STORYBOOK_INK.crimson}" stroke-width="1.8"/>
      ${velvetPanel('M260 222 C266 154 278 96 300 88 C334 86 352 138 334 206 L284 242 Z', 'velvet-mid', 'M294 94 C320 92 342 120 340 160', 0.88)}
      ${velvetPanel('M210 214 C206 128 218 46 258 46 C296 46 312 104 282 218 Z', 'velvet-hi', 'M228 60 C252 44 286 54 296 96', 0.9)}
      ${velvetPanel('M138 206 C124 114 136 20 184 17 C232 14 244 98 226 212 Z', 'velvet-hi', 'M146 48 C162 20 208 18 226 52', 0.9)}
      ${velvetPanel('M100 218 C56 144 64 56 108 42 C152 28 176 100 174 214 Z', 'velvet-mid', 'M80 78 C86 46 120 36 144 62', 0.9)}
      ${velvetPanel('M84 234 C34 210 18 140 48 100 C78 62 120 108 130 214 Z', 'velvet-side', 'M38 136 C42 94 74 78 102 108', 0.92)}
      <g fill="none" stroke="#560D11" stroke-width="3.0" opacity="0.58">
        <path d="M104 104 C116 140 122 176 126 212"/>
        <path d="M148 56 C156 108 162 160 164 210"/>
        <path d="M226 56 C222 110 218 162 214 212"/>
        <path d="M294 94 C284 136 274 176 266 216"/>
      </g>
    </g>

    <g id="{{id}}-base">
      ${velvetPanel('M40 232 L116 238 L126 340 C98 340 68 332 54 316 C42 296 36 264 40 232 Z', 'velvet-side', '', 0.86)}
      ${velvetPanel('M118 286 L348 278 L344 328 C332 338 302 340 282 330 C258 344 216 344 192 334 C166 346 132 346 116 336 Z', 'apron', 'M134 336 Q162 342 192 330 Q228 340 282 326 Q312 335 338 324', 0.84)}
      <path d="M126 286 Q236 296 342 278 L340 296 Q236 310 124 302 Z" fill="#460B10" opacity="0.62"/>
    </g>

    <g id="{{id}}-far-arm">
      ${velvetPanel('M276 234 C284 188 326 164 366 178 C402 192 406 236 376 254 C368 286 358 318 342 330 L316 330 C324 294 320 258 304 242 Z', 'arm-top', 'M298 192 C332 164 388 176 388 222', 0.82)}
      ${velvetPanel('M324 326 C332 294 330 256 320 232 C318 202 350 186 374 200 C392 212 382 244 360 248 L354 294 C350 318 338 330 324 326 Z', 'arm-front', 'M324 236 C322 204 356 188 376 206', 0.8)}
      <path d="M342 318 C350 288 348 258 342 242 C332 212 368 208 368 232 C368 242 354 244 350 234"
            fill="none" stroke="${STORYBOOK_INK.crimson}" stroke-width="2.1"/>
    </g>

    <g id="{{id}}-seat-cushion">
      ${velvetPanel('M124 242 C156 218 258 214 316 226 C338 230 348 246 346 270 C344 288 328 294 304 296 L154 304 C132 305 120 296 120 278 Z', 'seat-deck', 'M132 254 Q236 262 338 244', 0.82)}
      <path d="M128 258 Q236 266 340 248" fill="none" stroke="${STORYBOOK_INK.crimson}" stroke-width="1.6" opacity="0.62"/>
      <path d="M134 294 Q238 298 336 286" fill="none" stroke="#F6A282" stroke-width="1.5" opacity="0.46"/>
    </g>

    <g id="{{id}}-pillow" transform="translate(182 172) rotate(-11)">
      <path d="M-66 -48 L70 -44 L76 64 L-62 68 Z" fill="#460B10" opacity="0.54" filter="url(#{{id}}-soft)"/>
      <path d="${buildRufflePillowPath()}" fill="url(#{{id}}-pillow-face)" stroke="#B67638" stroke-width="1.8"/>
      <path d="M-62 -50 Q0 -55 62 -50 Q68 0 62 50 Q0 55 -62 50 Q-68 0 -62 -50 Z"
            fill="url(#{{id}}-pillow-face)" stroke="#D4954D" stroke-width="1.7"/>
      <path d="M-62 -50 Q0 -55 62 -50 Q68 0 62 50 Q0 55 -62 50 Q-68 0 -62 -50 Z"
            fill="url(#{{id}}-linen)"/>
      <path d="M-54 -43 Q0 -48 54 -43 Q59 0 54 43 Q0 48 -54 43 Q-59 0 -54 -43 Z"
            fill="none" stroke="#C5823D" stroke-width="1.15" stroke-dasharray="2.5 3.5" opacity="0.72"/>
      <path d="M-18 8 C-14 -12 0 -18 24 -12 M-4 -14 L-6 -24 M12 -14 L20 -6"
            fill="none" stroke="#4D6821" stroke-width="2.1"/>
      <g transform="translate(-8 -14) rotate(-158) scale(1.08)">${pointedLeafMarkup(26, 13, '#7E9F34', '#42561B')}</g>
      <g transform="translate(-2 -17) rotate(-84) scale(0.86)">${pointedLeafMarkup(22, 11, '#98B844', '#42561B')}</g>
      <g transform="translate(8 -14) rotate(-42) scale(0.95)">${pointedLeafMarkup(23, 12, '#86A839', '#42561B')}</g>
      <g transform="translate(22 -12) rotate(-18) scale(0.74)">${pointedLeafMarkup(20, 10, '#A0BE4B', '#42561B')}</g>
      <g transform="translate(-17 16) rotate(4) scale(1.62)">
        ${handDrawnStrawberryMarkup({ bodyFill: 'url(#{{id}}-berry-grad)', stroke: '#7A1F14', strokeWidth: 0.9, detailed: true })}
      </g>
      <g transform="translate(24 10) rotate(-16) scale(1.36)">
        ${handDrawnStrawberryMarkup({ bodyFill: 'url(#{{id}}-berry-grad)', stroke: '#7A1F14', strokeWidth: 0.9, detailed: true })}
      </g>
    </g>

    <g id="{{id}}-near-arm">
      ${velvetPanel('M16 218 C12 178 62 154 108 178 C144 196 154 236 124 256 C90 272 22 258 16 218 Z', 'arm-top', 'M26 196 C50 166 104 170 132 206', 0.92)}
      ${velvetPanel('M74 260 C54 244 60 204 88 194 C122 182 146 212 148 252 L144 334 C142 344 128 346 112 344 C104 314 100 284 94 264 C86 264 78 263 74 260 Z', 'arm-front', 'M68 242 C60 210 98 184 126 208', 0.9)}
      <path d="M90 250 C72 246 74 222 86 210 C102 196 128 206 130 242 L128 326"
            fill="none" stroke="${STORYBOOK_INK.crimson}" stroke-width="2.2"/>
      <path d="M84 218 C96 204 116 208 121 232" fill="none" stroke="#EA846C" stroke-width="1.4" opacity="0.46"/>
    </g>
  </g>`;
}

function buildSeatBBody(): string {
  const bluePanel = (d: string, fillSuffix: string, hiPath = '', napOp = 0.88) => `
      <path d="${d}" fill="url(#{{id}}-${fillSuffix})" stroke="${STORYBOOK_INK.blue}" stroke-width="1.8"/>
      <path d="${d}" fill="url(#{{id}}-nap)" opacity="${napOp}"/>
      ${hiPath ? `<path d="${hiPath}" fill="none" stroke="#CFD3F2" stroke-width="1.5" opacity="0.42"/>` : ''}`;

  const plumpStarPath =
    'M-2 -68 C9 -69 17 -38 25 -29 C35 -23 68 -24 72 -13 C75 -2 50 16 46 27 C43 38 56 64 46 72 C36 80 12 58 1 58 C-10 58 -36 80 -46 72 C-56 64 -43 38 -46 27 C-50 16 -75 -2 -72 -13 C-68 -24 -35 -23 -25 -29 C-17 -38 -13 -67 -2 -68 Z';

  return `
  <defs>
    ${radGrad('{{id}}-back', [[0, '#9B9FD0'], [0.36, '#7E83B9'], [0.74, '#5E6398'], [1, '#3E4273']], 0.54, 0.24, 0.86)}
    ${radGrad('{{id}}-wing-l', [[0, '#999ECE'], [0.38, '#7A80B6'], [0.76, '#5A5F94'], [1, '#3C4070']], 0.48, 0.18, 0.86)}
    ${radGrad('{{id}}-wing-r', [[0, '#A3A7D6'], [0.36, '#8287BD'], [0.76, '#5D639A'], [1, '#3E4375']], 0.6, 0.2, 0.84)}
    ${radGrad('{{id}}-side', [[0, '#757BB1'], [0.52, '#575D91'], [1, '#3A3E6B']], 0.36, 0.26, 0.82)}
    ${radGrad('{{id}}-arm', [[0, '#A4A9D6'], [0.32, '#858BC0'], [0.7, '#646AA0'], [1, '#44487A']], 0.5, 0.2, 0.84)}
    ${linGrad('{{id}}-seat', [[0, '#686EA5'], [0.24, '#9298CA'], [0.48, '#A1A6D4'], [0.64, '#797FB6'], [0.86, '#5D6398'], [1, '#44487A']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-trim', [[0, '#CFCBE8'], [0.45, '#ABA9D2'], [1, '#7D7CAC']], 0, 0, 0, 1)}
    ${linGrad('{{id}}-wood-foot', [[0, '#7B3C14'], [0.24, '#C97B2A'], [0.46, '#F7D57E'], [0.72, '#CD802E'], [1, '#683010']], 0, 0, 1, 0)}
    ${radGrad('{{id}}-star-fill', [[0, '#FFF6AE'], [0.36, '#FCD45C'], [0.72, '#F0AE30'], [0.94, '#D4851C'], [1, '#B36912']], 0.42, 0.34, 0.72)}
    ${radGrad('{{id}}-ground-shadow', [[0, '#2C2344', 0.42], [0.65, '#3A2E52', 0.18], [1, '#3A2E52', 0]], 0.5, 0.5, 0.5)}
    ${velvetToothPattern('{{id}}-nap', '#C6CAF0', '#2E325F', 2521, 0.24, 0.24)}
    ${velvetToothPattern('{{id}}-star-nap', '#FFF7CE', '#BD7616', 2539, 0.24, 0.2)}
    <filter id="{{id}}-soft" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="3.5"/>
    </filter>
    ${turnedBunFootDef('{{id}}-foot', '{{id}}-wood-foot')}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g id="{{id}}-shadow">
      <ellipse cx="204" cy="365" rx="164" ry="22" fill="url(#{{id}}-ground-shadow)"/>
      <ellipse cx="74" cy="350" rx="22" ry="6.5" fill="#2A203E" opacity="0.48"/>
      <ellipse cx="122" cy="370" rx="25" ry="7.5" fill="#2A203E" opacity="0.54"/>
      <ellipse cx="326" cy="357" rx="24" ry="7" fill="#2A203E" opacity="0.5"/>
    </g>

    <g id="{{id}}-feet">
      <use href="#{{id}}-foot" transform="translate(74 350) scale(0.92 0.88)"/>
      <use href="#{{id}}-foot" transform="translate(122 370) scale(1.06 1.02)"/>
      <use href="#{{id}}-foot" transform="translate(326 357) scale(1.02 0.98)"/>
    </g>

    <g id="{{id}}-wingback">
      ${bluePanel('M242 52 C264 26 312 24 328 54 C344 84 326 154 316 218 L244 234 Z', 'wing-r', 'M264 36 C296 28 326 46 322 92', 0.86)}
      <path d="M262 38 C294 28 324 44 324 84 C324 126 306 174 302 212"
            fill="none" stroke="url(#{{id}}-trim)" stroke-width="4.4" opacity="0.72"/>
      <path d="M262 38 C294 28 324 44 324 84 C324 126 306 174 302 212"
            fill="none" stroke="${STORYBOOK_INK.blue}" stroke-width="1.25" opacity="0.65"/>

      ${bluePanel('M98 228 L94 64 C118 24 172 18 204 22 C236 26 262 42 268 62 L266 232 Z', 'back', 'M114 44 C146 22 214 22 254 46', 0.86)}
      <path d="M108 66 C118 118 118 176 112 228" fill="none" stroke="#363B6C" stroke-width="3.2" opacity="0.48"/>
      <path d="M262 64 C252 118 250 176 254 228" fill="none" stroke="#363B6C" stroke-width="3.2" opacity="0.48"/>

      ${bluePanel('M44 202 C36 144 16 96 18 62 C20 30 62 22 92 44 C112 60 120 112 114 218 Z', 'wing-l', 'M26 54 C36 30 74 28 96 52', 0.88)}
      <path d="M26 52 C40 30 78 30 96 56 C112 80 112 138 106 196"
            fill="none" stroke="url(#{{id}}-trim)" stroke-width="5.2" opacity="0.82"/>
      <path d="M26 52 C40 30 78 30 96 56 C112 80 112 138 106 196"
            fill="none" stroke="${STORYBOOK_INK.blue}" stroke-width="1.35" opacity="0.72"/>
    </g>

    <g id="{{id}}-base">
      ${bluePanel('M42 232 L116 238 L124 342 C96 342 66 334 54 316 C44 294 40 264 42 232 Z', 'side', '', 0.88)}
      ${bluePanel('M120 292 L344 284 L340 330 C338 338 326 340 310 340 L142 345 C128 345 120 340 120 332 Z', 'side', 'M134 338 L328 331', 0.86)}
      <path d="M126 294 L338 286 L336 304 L126 310 Z" fill="#2A2E57" opacity="0.6"/>
    </g>

    <g id="{{id}}-far-arm">
      ${bluePanel('M276 230 C286 190 326 172 362 186 C392 198 394 238 366 254 C358 286 352 318 338 334 L314 334 C322 298 318 260 304 242 Z', 'arm', 'M298 194 C330 172 378 184 378 224', 0.84)}
      <path d="M322 236 C322 204 352 190 370 206 C382 218 374 244 356 248 L350 316"
            fill="none" stroke="url(#{{id}}-trim)" stroke-width="4.4" opacity="0.8"/>
      <path d="M322 236 C322 204 352 190 370 206 C382 218 374 244 356 248 L350 316"
            fill="none" stroke="${STORYBOOK_INK.blue}" stroke-width="1.35" opacity="0.72"/>
    </g>

    <g id="{{id}}-seat-cushion">
      ${bluePanel('M126 246 C158 224 256 220 314 232 C336 236 344 252 342 276 C340 294 326 300 304 302 L154 308 C134 309 124 300 124 282 Z', 'seat', 'M134 260 Q236 266 336 250', 0.84)}
      <path d="M130 264 Q236 270 336 254" fill="none" stroke="${STORYBOOK_INK.blue}" stroke-width="1.6" opacity="0.65"/>
      <path d="M136 298 Q236 302 332 292" fill="none" stroke="#C5CAE8" stroke-width="1.4" opacity="0.52"/>
    </g>

    <g id="{{id}}-star-cushion" transform="translate(194 188) rotate(-5)">
      <path d="${plumpStarPath}" transform="translate(-8 9) scale(0.98)" fill="#242750" opacity="0.52" filter="url(#{{id}}-soft)"/>
      <path d="${plumpStarPath}" fill="url(#{{id}}-star-fill)" stroke="#9B6214" stroke-width="2"/>
      <path d="${plumpStarPath}" fill="url(#{{id}}-star-nap)" opacity="0.84"/>
      <path d="M-2 -62 C5 -60 11 -36 18 -27 M-64 -11 C-48 -17 -32 -18 -20 -24 M40 64 C26 68 10 52 1 52 C-10 52 -28 68 -40 64"
            fill="none" stroke="#FFF9D0" stroke-width="2.1" opacity="0.65"/>
      <path d="M40 24 C36 34 45 56 40 64 M-42 64 C-49 56 -39 34 -42 24"
            fill="none" stroke="#BD7716" stroke-width="1.8" opacity="0.45"/>
      <ellipse cx="0" cy="4" rx="5.5" ry="4" fill="#D58F20" opacity="0.22"/>
    </g>

    <g id="{{id}}-near-arm">
      ${bluePanel('M20 220 C16 182 64 162 110 184 C144 202 152 240 124 258 C92 272 26 260 20 220 Z', 'arm', 'M28 198 C52 168 106 174 132 212', 0.86)}
      ${bluePanel('M74 260 C56 244 62 206 90 196 C122 184 146 214 148 254 L144 338 C142 346 128 348 112 346 C104 316 100 284 94 264 Z', 'wing-l', '', 0.84)}
      <path d="M68 242 C60 208 98 184 126 212 C139 226 140 264 136 336"
            fill="none" stroke="url(#{{id}}-trim)" stroke-width="5.2" opacity="0.82"/>
      <path d="M68 242 C60 208 98 184 126 212 C139 226 140 264 136 336"
            fill="none" stroke="${STORYBOOK_INK.blue}" stroke-width="1.4" opacity="0.74"/>
      <path d="M90 250 C74 246 76 222 88 212 C102 200 124 208 126 242 L124 328"
            fill="none" stroke="${STORYBOOK_INK.blue}" stroke-width="2.1"/>
    </g>
  </g>`;
}

function buildSideLightABody(): string {
  // Centered squarely on side table (cx=95 -> room x=547, cap 474..620, y=356..505)
  return `
  <defs>
    ${radGrad('{{id}}-aura', [[0, '#FFF9C6', 0.62], [0.45, '#FFE07A', 0.24], [0.82, '#FFD262', 0.05], [1, '#FFD262', 0]], 0.5, 0.52, 0.52)}
    ${radGrad('{{id}}-cap', [[0, '#F57A54'], [0.34, '#DA4831'], [0.74, '#B52B20'], [1, '#841B15']], 0.42, 0.26, 0.72)}
    ${radGrad('{{id}}-gills', [[0, '#FFFFEE'], [0.42, '#FFF3B6'], [0.82, '#F4CB6C'], [1, '#D39138']], 0.5, 0.44, 0.62)}
    ${linGrad('{{id}}-stem', [[0, '#DFBA88'], [0.24, '#F9E7C2'], [0.54, '#FFF8DF'], [0.82, '#F0D2A2'], [1, '#CC9C64']], 0, 0, 1, 0)}
    ${linGrad('{{id}}-stem-top-glow', [[0, '#FFF9C6', 0.68], [0.5, '#FFF0B2', 0.22], [1, '#FFF0B2', 0]], 0, 0, 0, 1)}
    ${radGrad('{{id}}-spot', [[0, '#FFF8DF'], [0.58, '#F8E3B4'], [1, '#DAB072']], 0.42, 0.35, 0.72)}
    ${radGrad('{{id}}-berry-grad', [[0, '#FF8F54'], [0.35, '#E44329'], [0.82, '#B32116'], [1, '#821610']], 0.36, 0.28, 0.72)}
    ${paperToothPattern('{{id}}-cap-tooth', '#FFB68E', '#6C1510', 2609, 0.22, 0.18)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round" transform="translate(-1 0)">
    <g id="{{id}}-glow">
      <ellipse cx="96" cy="108" rx="90" ry="74" fill="url(#{{id}}-aura)"/>
    </g>

    <g id="{{id}}-contact">
      <ellipse cx="96" cy="171" rx="46" ry="7.5" fill="#461E0A" opacity="0.44"/>
    </g>

    <g id="{{id}}-stem-group">
      <path d="M74 88 C72 112 52 134 53 156 C54 168 72 172 96 172 C120 172 138 168 139 156 C140 134 120 112 118 88 Z"
            fill="url(#{{id}}-stem)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.9"/>
      <path d="M74 88 C72 114 60 132 58 148 L134 148 C132 132 120 114 118 88 Z"
            fill="url(#{{id}}-stem-top-glow)"/>
      <g fill="none" stroke="#C9965C" stroke-width="1.15" opacity="0.54">
        <path d="M80 92 C78 118 65 140 67 164"/>
        <path d="M89 92 C88 120 82 144 83 169"/>
        <path d="M98 92 C99 120 102 144 101 169"/>
        <path d="M108 92 C110 118 118 142 117 166"/>
        <path d="M114 92 C118 116 128 138 127 161"/>
      </g>
      <g id="{{id}}-stem-ornament">
        <path d="M70 156 C76 144 84 138 98 136 M84 142 L86 149" fill="none" stroke="#4D6821" stroke-width="1.5"/>
        <g transform="translate(88 137) rotate(-30) scale(0.74)">${pointedLeafMarkup(22, 12, '#8CAE3A', '#42561B')}</g>
        <g transform="translate(80 142) rotate(-108) scale(0.6)">${pointedLeafMarkup(20, 11, '#799A32', '#42561B')}</g>
        <g transform="translate(72 150) rotate(160) scale(0.55)">${pointedLeafMarkup(19, 10, '#93B33F', '#42561B')}</g>
        <g transform="translate(88 153) rotate(-4) scale(0.76)">
          ${handDrawnStrawberryMarkup({ bodyFill: 'url(#{{id}}-berry-grad)', stroke: '#7A1F14', strokeWidth: 1.0, detailed: false })}
        </g>
        <g transform="translate(113 147) rotate(-16) scale(0.84)">
          ${handDrawnStrawberryMarkup({ bodyFill: 'url(#{{id}}-berry-grad)', stroke: '#7A1F14', strokeWidth: 1.0, detailed: false })}
        </g>
      </g>
      <path d="M62 162 Q96 170 130 162" fill="none" stroke="#B6804A" stroke-width="1.4" opacity="0.52"/>
    </g>

    <g id="{{id}}-gills-group">
      <path d="M31 82 C38 95 58 96 71 91 C79 98 92 98 98 95 C108 98 119 96 125 90 C138 96 155 94 161 82 C142 74 52 74 31 82 Z"
            fill="url(#{{id}}-gills)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.75"/>
      <g fill="none" stroke="#D2943C" stroke-width="1.15" opacity="0.6">
        <path d="M40 83 Q54 90 68 89"/>
        <path d="M52 86 Q64 93 74 91"/>
        <path d="M84 88 Q90 94 96 95"/>
        <path d="M108 88 Q104 94 98 95"/>
        <path d="M140 86 Q130 93 122 90"/>
        <path d="M152 83 Q138 90 126 88"/>
      </g>
      <ellipse cx="96" cy="87" rx="23" ry="7.5" fill="#FFFFF4" opacity="0.72"/>
    </g>

    <g id="{{id}}-cap-group">
      <path d="M23 79 C25 44 58 22 96 22 C134 22 167 44 169 79 C164 87 151 85 141 77 C127 83 114 81 104 74 C94 81 82 81 72 74 C60 82 46 83 36 77 C28 84 24 83 23 79 Z"
            fill="url(#{{id}}-cap)" stroke="${STORYBOOK_INK.crimson}" stroke-width="1.95"/>
      <path d="M23 79 C25 44 58 22 96 22 C134 22 167 44 169 79 C164 87 151 85 141 77 C127 83 114 81 104 74 C94 81 82 81 72 74 C60 82 46 83 36 77 C28 84 24 83 23 79 Z"
            fill="url(#{{id}}-cap-tooth)"/>
      <path d="M56 32 C84 22 126 26 150 48" fill="none" stroke="#FFB890" stroke-width="2" opacity="0.52"/>
      <ellipse cx="90" cy="34" rx="13.2" ry="7.6" transform="rotate(-5 90 34)" fill="url(#{{id}}-spot)" stroke="#B04628" stroke-width="1.05"/>
      <ellipse cx="132" cy="36" rx="10.2" ry="5.4" transform="rotate(28 132 36)" fill="url(#{{id}}-spot)" stroke="#B04628" stroke-width="1"/>
      <ellipse cx="52" cy="39" rx="8.8" ry="4.4" transform="rotate(-32 52 39)" fill="url(#{{id}}-spot)" stroke="#B04628" stroke-width="1"/>
      <ellipse cx="62" cy="57" rx="11.2" ry="8.5" transform="rotate(-18 62 57)" fill="url(#{{id}}-spot)" stroke="#B04628" stroke-width="1.05"/>
      <ellipse cx="116" cy="53" rx="12.2" ry="10" transform="rotate(14 116 53)" fill="url(#{{id}}-spot)" stroke="#B04628" stroke-width="1.05"/>
      <ellipse cx="151" cy="64" rx="6.8" ry="9" transform="rotate(-16 151 64)" fill="url(#{{id}}-spot)" stroke="#B04628" stroke-width="1"/>
      <ellipse cx="35" cy="66" rx="5.6" ry="8" transform="rotate(18 35 66)" fill="url(#{{id}}-spot)" stroke="#B04628" stroke-width="1"/>
    </g>
  </g>`;
}

function buildSideLightBBody(): string {
  // Pedestal centered squarely on side table (cx=92 -> room x=544, crescent spans room x=475..598, y=350..505)
  const crescentOuter =
    'M103 16 C56 16 19 56 19 98 C19 130 48 146 84 146 C116 146 138 124 142 96 C114 110 84 98 80 68 C77 46 87 28 103 16 Z';
  const crescentInner =
    'M94 24 C56 27 27 60 27 97 C27 124 52 139 84 139 C110 139 129 123 135 103 C109 113 77 100 73 69 C70 49 79 34 94 24 Z';

  return `
  <defs>
    ${radGrad('{{id}}-halo', [[0, '#FFF8C4', 0.48], [0.44, '#FCD96E', 0.16], [0.82, '#F7C64E', 0.03], [1, '#F7C64E', 0]], 0.48, 0.46, 0.5)}
    ${radGrad('{{id}}-moon-core', [[0, '#FFFFF6'], [0.44, '#FFF8CC'], [0.78, '#FCE082'], [1, '#E6AC3C']], 0.58, 0.48, 0.64)}
    ${linGrad('{{id}}-bezel', [[0, '#FFE99A'], [0.45, '#E4A536'], [1, '#B37018']], 0, 0, 1, 1)}
    ${linGrad('{{id}}-pedestal', [[0, '#B5741E'], [0.24, '#ECC05B'], [0.52, '#FCE28D'], [0.8, '#D7952E'], [1, '#8F5614']], 0, 0, 1, 0)}
    ${paperToothPattern('{{id}}-glow-tooth', '#FFFFE8', '#C48420', 2711, 0.2, 0.12)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round" transform="translate(6 0)">
    <g id="{{id}}-halo-group">
      <circle cx="84" cy="88" r="80" fill="url(#{{id}}-halo)"/>
    </g>

    <g id="{{id}}-contact">
      <ellipse cx="86" cy="171" rx="44" ry="7" fill="#441E0A" opacity="0.44"/>
    </g>

    <g id="{{id}}-pedestal-group">
      <path d="M52 165 C50 148 62 144 86 144 C110 144 122 148 120 165 C120 171 104 172 86 172 C68 172 52 171 52 165 Z"
            fill="url(#{{id}}-pedestal)" stroke="${STORYBOOK_INK.gold}" stroke-width="1.9"/>
      <rect x="60" y="139" width="52" height="9" rx="4.5" fill="url(#{{id}}-pedestal)" stroke="${STORYBOOK_INK.gold}" stroke-width="1.7"/>
      <line x1="66" y1="142.5" x2="106" y2="142.5" stroke="#FFF6C8" stroke-width="1.3" opacity="0.78"/>
      <g fill="#EBC45C" stroke="${STORYBOOK_INK.gold}" stroke-width="1.15">
        <path d="M64 162 Q72 158 80 158" fill="none" stroke-width="1.2"/>
        <path d="M68 160 C64 153 58 154 60 160 C63 163 67 162 68 160 Z"/>
        <path d="M76 158 C76 152 82 151 82 157 C80 160 77 160 76 158 Z"/>
        <path d="M108 162 Q100 158 92 158" fill="none" stroke-width="1.2"/>
        <path d="M104 160 C108 153 114 154 112 160 C109 163 105 162 104 160 Z"/>
        <path d="M96 158 C96 152 90 151 90 157 C92 160 95 160 96 158 Z"/>
      </g>
      <path d="M56 166 Q86 171 116 166" fill="none" stroke="#854E10" stroke-width="1.4" opacity="0.55"/>
    </g>

    <g id="{{id}}-crescent">
      <path d="${crescentOuter}" fill="url(#{{id}}-bezel)" stroke="${STORYBOOK_INK.gold}" stroke-width="2"/>
      <path d="${crescentInner}" fill="url(#{{id}}-moon-core)" stroke="#D99828" stroke-width="1.1"/>
      <path d="${crescentInner}" fill="url(#{{id}}-glow-tooth)"/>
      <path d="M93 28 C75 44 71 68 77 88 C86 108 109 116 131 106"
            fill="none" stroke="#FFFFF2" stroke-width="2.2" opacity="0.72"/>
      <g id="{{id}}-vine">
        <path d="M101 130 C68 126 44 104 43 74 C43 54 53 38 64 30"
              fill="none" stroke="#AE6D16" stroke-width="1.5"/>
        <g fill="#F4C756" stroke="#9C6012" stroke-width="1.0">
          <path d="M54 46 C56 34 64 27 68 33 C66 41 59 46 54 46 Z"/>
          <path d="M43 64 C34 57 32 46 39 45 C44 50 45 59 43 64 Z"/>
          <path d="M45 76 C54 67 62 66 59 76 C54 81 48 80 45 76 Z"/>
          <path d="M48 94 C37 89 33 79 40 77 C46 81 49 89 48 94 Z"/>
          <path d="M58 106 C66 94 73 92 72 103 C67 109 61 109 58 106 Z"/>
          <path d="M69 118 C57 117 51 109 57 106 C63 108 69 113 69 118 Z"/>
          <path d="M88 126 C91 117 100 115 101 123 C97 128 91 128 88 126 Z"/>
        </g>
      </g>
    </g>
  </g>`;
}

const livingRoomShell: SvgAssetDef = {
  id: 'living-room-shell',
  name: 'Living Room architectural shell',
  ariaLabel:
    'Sunlit cottage living room interior architecture with recessed arched leaded window and climbing backlit vines',
  viewBox: '0 0 1000 800',
  group: 'room-shell',
  body: buildLivingRoomShellBody(),
};

const livingRoomReadingLamp: SvgAssetDef = {
  id: 'living-room-reading-lamp',
  name: 'Living Room reading floor lamp',
  ariaLabel:
    'Curved antique brass arched reading floor lamp with warm pleated dome shade layered in front of wall art and curtains',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: buildLivingRoomReadingLampBody(),
};

const livingRoomSideTable: SvgAssetDef = {
  id: 'living-room-side-table',
  name: 'Living Room oak side table',
  ariaLabel:
    'Three-legged splayed turned honey-oak cottage side table standing cleanly above floor rugs',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: buildLivingRoomSideTableBody(),
};

const livingRoomOverlay: SvgAssetDef = {
  id: 'living-room-frame',
  name: 'Living Room carved oak frame',
  ariaLabel: 'Carved honey-oak Living Room cutaway border with acanthus corner scrolls and botanical crest',
  viewBox: '0 0 1000 800',
  group: 'room-support',
  body: storybookRoomFrameMarkup('{{id}}'),
};

// Pair 1A: Strawberry wing chair (420x400, mounted at x=76, y=304)
const livingRoomSeatA: SvgAssetDef = {
  id: 'living-room-seat-a',
  name: 'Strawberry wing chair',
  ariaLabel:
    'Three-quarter turned crimson scalloped velvet wingback armchair with five fluted lobes, rolled arms, tilted frilled embroidered strawberry cushion, and turned honey-oak bun feet',
  viewBox: '0 0 420 400',
  anchor: { x: 205, y: 368 },
  group: 'room-pair',
  body: buildSeatABody(),
};

// Pair 1B: Blueberry star chair (420x400, mounted at x=76, y=304)
const livingRoomSeatB: SvgAssetDef = {
  id: 'living-room-seat-b',
  name: 'Blueberry star chair',
  ariaLabel:
    'Three-quarter turned blueberry-periwinkle velvet wingback armchair with raised piped wings, rolled arms, turned oak bun feet, and a plump golden star cushion',
  viewBox: '0 0 420 400',
  anchor: { x: 205, y: 370 },
  group: 'room-pair',
  body: buildSeatBBody(),
};

// Pair 2A: Toadstool lamp (196x196, mounted at x=452, y=334, base contact y=171 -> room y=505)
const livingRoomSideLightA: SvgAssetDef = {
  id: 'living-room-side-light-a',
  name: 'Toadstool lamp',
  ariaLabel:
    'Opaque spotted crimson toadstool table lamp with glowing scalloped cream gills and a fluted cream ceramic stem painted with strawberries',
  viewBox: '0 0 196 196',
  anchor: { x: 95, y: 171 },
  group: 'room-pair',
  body: buildSideLightABody(),
};

// Pair 2B: Crescent lamp (196x196, mounted at x=452, y=334, base contact y=171 -> room y=505)
const livingRoomSideLightB: SvgAssetDef = {
  id: 'living-room-side-light-b',
  name: 'Crescent lamp',
  ariaLabel:
    'Luminous golden crescent moon table lamp facing right with transparent open negative space, relief gold leaf vine, and carved brass pedestal',
  viewBox: '0 0 196 196',
  anchor: { x: 92, y: 171 },
  group: 'room-pair',
  body: buildSideLightBBody(),
};

// Pair 3A: Meadow rug (628x132 foreshortened braided oval rug, mounted at x=204, y=631)
const livingRoomRugA: SvgAssetDef = {
  id: 'living-room-rug-a',
  name: 'Meadow rug',
  ariaLabel:
    'Wide foreshortened braided sage-green oval rug with cream-pistachio scalloped crochet edging and concentric yarn rings',
  viewBox: '0 0 628 132',
  anchor: { x: 314, y: 64 },
  group: 'room-pair',
  body: foreshortenedBraidedRugMarkup('{{id}}', 'meadow'),
};

// Pair 3B: Stardust rug (628x132 foreshortened braided oval rug, mounted at x=204, y=631)
const livingRoomRugB: SvgAssetDef = {
  id: 'living-room-rug-b',
  name: 'Stardust rug',
  ariaLabel:
    'Wide foreshortened periwinkle-lavender scalloped oval rug woven with perspective golden stars and stitched golden rim dots',
  viewBox: '0 0 628 132',
  anchor: { x: 314, y: 64 },
  group: 'room-pair',
  body: foreshortenedBraidedRugMarkup('{{id}}', 'stardust'),
};

export const livingRoomArt: RoomArtDefinition = {
  roomId: 'living-room',
  name: 'Living Room',
  storey: 1,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['Strawberry Sunday', 'Moonbeam Velvet'],
  shell: livingRoomShell,
  shellOverlay: livingRoomOverlay,
  supportingAssets: [livingRoomOverlay, livingRoomReadingLamp, livingRoomSideTable],
  pairAssets: [
    livingRoomSeatA,
    livingRoomSeatB,
    livingRoomSideLightA,
    livingRoomSideLightB,
    livingRoomRugA,
    livingRoomRugB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wallpaper',
      slotType: 'wallpaper',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 345, y: 145 },
    },
    {
      slotId: 'flooring',
      label: 'Flooring',
      slotType: 'floor',
      x: 0,
      y: 570,
      width: 1000,
      height: 260,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 168, y: 696 },
    },
    {
      slotId: 'wall-art',
      label: 'Picture',
      slotType: 'wall-art',
      x: 400,
      y: 118,
      width: 202,
      height: 174,
      zIndex: 30,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 501, y: 205 },
    },
    {
      slotId: 'curtain',
      label: 'Window curtains',
      slotType: 'curtain',
      x: 72,
      y: 74,
      width: 238,
      height: 382,
      zIndex: 32,
      editable: true,
      acceptsSharedTypes: ['curtain'],
      hotspot: { x: 192, y: 170 },
    },
    {
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 204,
      y: 631,
      width: 628,
      height: 132,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 518, y: 695 },
    },
    {
      slotId: 'reading-lamp',
      label: 'Reading floor lamp',
      slotType: 'lamp',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 46,
      editable: false,
    },
    {
      slotId: 'side-table',
      label: 'Side table',
      slotType: 'furniture',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 50,
      editable: false,
    },
    {
      slotId: 'seat',
      label: 'Reading chair',
      slotType: 'seat',
      x: 76,
      y: 304,
      width: 420,
      height: 400,
      zIndex: 55,
      editable: true,
      acceptsSharedTypes: ['seat'],
      hotspot: { x: 280, y: 500 },
    },
    {
      slotId: 'bookshelf',
      label: 'My bookshelf',
      slotType: 'bookshelf',
      x: 641,
      y: 80,
      width: 310,
      height: 594,
      zIndex: 60,
      editable: false,
      protected: true,
      hotspot: { x: 797, y: 378 },
    },
    {
      slotId: 'side-light',
      label: 'Table lamp',
      slotType: 'side-light',
      x: 452,
      y: 334,
      width: 196,
      height: 196,
      zIndex: 70,
      editable: true,
      acceptsSharedTypes: ['side-light', 'tabletop', 'plant'],
      hotspot: { x: 548, y: 430 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'living-room-seat-a',
      slotId: 'seat',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 1,
    },
    {
      assetId: 'living-room-seat-b',
      slotId: 'seat',
      slotType: 'seat',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Enchanted Castle'],
      crossRoomCompatible: true,
      stripOrder: 2,
    },
    {
      assetId: 'living-room-side-light-a',
      slotId: 'side-light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: true,
      collections: ['Strawberry Garden', 'Fairy Garden', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 3,
    },
    {
      assetId: 'living-room-side-light-b',
      slotId: 'side-light',
      slotType: 'side-light',
      category: 'lamps',
      tier: 'Standard',
      starter: false,
      collections: ['Moon and Stars', 'Fairy Garden'],
      crossRoomCompatible: true,
      stripOrder: 4,
    },
    {
      assetId: 'living-room-rug-a',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage', 'Woodland Friends'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'living-room-rug-b',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Moon and Stars', 'Rainbow Dreams'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
  ],
  lookA: {
    wallpaper: 'detail-wall-strawberries',
    flooring: 'detail-oak-floor',
    'wall-art': 'detail-frame-botanical',
    'reading-lamp': 'living-room-reading-lamp',
    'side-table': 'living-room-side-table',
    seat: 'living-room-seat-a',
    'side-light': 'living-room-side-light-a',
    rug: 'living-room-rug-a',
  },
  lookB: {
    wallpaper: 'detail-wall-stars',
    flooring: 'detail-oak-floor',
    'wall-art': 'detail-frame-moon',
    'reading-lamp': 'living-room-reading-lamp',
    'side-table': 'living-room-side-table',
    seat: 'living-room-seat-b',
    'side-light': 'living-room-side-light-b',
    rug: 'living-room-rug-b',
  },
  starterLayout: {
    wallpaper: 'detail-wall-strawberries',
    flooring: 'detail-oak-floor',
    'wall-art': 'detail-frame-botanical',
    'reading-lamp': 'living-room-reading-lamp',
    'side-table': 'living-room-side-table',
    seat: 'living-room-seat-a',
    'side-light': 'living-room-side-light-a',
  },
};
