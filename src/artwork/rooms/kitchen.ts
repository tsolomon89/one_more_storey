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
  woodGradients,
  woodGrainPatterns,
} from '../storybook';

/**
 * Hand-drawn twin crimson cherry botanical sprig for Cherry Pie ceramics.
 */
function cherrySprigMarkup(cx: number, cy: number, scale = 1, rot = 0): string {
  return `
    <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})">
      <path d="M-8.5 5 C-7 -9 -1.5 -16 3.5 -22 C6.5 -12 10.5 -5 10 6" fill="none" stroke="#4D6E24" stroke-width="1.9" stroke-linecap="round"/>
      <g transform="translate(3 -18) rotate(-28) scale(0.84)">${pointedLeafMarkup(23, 12, '#7EA63B', '#3B5218')}</g>
      <g transform="translate(2 -16) rotate(-145) scale(0.68)">${pointedLeafMarkup(21, 11, '#98BC48', '#3B5218')}</g>
      <circle cx="-8.5" cy="7.2" r="7.5" fill="#C42728" stroke="#681416" stroke-width="1.35"/>
      <circle cx="-6.8" cy="9" r="5.5" fill="#92171B" opacity="0.45"/>
      <circle cx="9.8" cy="8.2" r="7.5" fill="#B52224" stroke="#681416" stroke-width="1.35"/>
      <circle cx="11.4" cy="9.8" r="5.5" fill="#821417" opacity="0.45"/>
      <ellipse cx="-11.2" cy="4.4" rx="2.6" ry="1.9" transform="rotate(-26 -11.2 4.4)" fill="#FFC1B6" opacity="0.88"/>
      <circle cx="-11.8" cy="3.8" r="0.9" fill="#FFF7F4"/>
      <ellipse cx="7.2" cy="5.4" rx="2.6" ry="1.9" transform="rotate(-26 7.2 5.4)" fill="#FFC1B6" opacity="0.88"/>
      <circle cx="6.6" cy="4.8" r="0.9" fill="#FFF7F4"/>
    </g>`;
}

/**
 * Hand-drawn Delft cobalt-blue botanical leafy spray for Lemon Drizzle stoneware.
 */
function delftBotanicalSprig(cx: number, cy: number, scale = 1, rot = 0): string {
  return `
    <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})">
      <path d="M0 16 C-1 6 -1 -6 0 -18" fill="none" stroke="#39578E" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M0 10 C-8 6 -14 0 -17 -7" fill="none" stroke="#39578E" stroke-width="1.45" stroke-linecap="round"/>
      <path d="M0 9 C8 5 14 -1 17 -8" fill="none" stroke="#39578E" stroke-width="1.45" stroke-linecap="round"/>
      <path d="M0 -18 C-4.2 -12 -3.8 -5 0 -1 C3.8 -5 4.2 -12 0 -18 Z" fill="#4E72B0" stroke="#2D4674" stroke-width="0.9"/>
      <path d="M-17 -7 C-15 -14 -9 -14 -5 -7 C-10 -4 -14 -4 -17 -7 Z" fill="#5A7EC0" stroke="#2D4674" stroke-width="0.85"/>
      <path d="M17 -8 C15 -15 9 -15 5 -8 C10 -5 14 -5 17 -8 Z" fill="#5A7EC0" stroke="#2D4674" stroke-width="0.85"/>
      <path d="M-12 6 C-15 0 -12 -4 -6 0 C-7 5 -10 7 -12 6 Z" fill="#466AA8" stroke="#2D4674" stroke-width="0.85"/>
      <path d="M12 5 C15 -1 12 -5 6 -1 C7 4 10 6 12 5 Z" fill="#466AA8" stroke="#2D4674" stroke-width="0.85"/>
      <circle cx="-11" cy="-14" r="2.2" fill="#4E72B0"/>
      <circle cx="11" cy="-14.5" r="2.2" fill="#4E72B0"/>
      <circle cx="0" cy="-21.5" r="2" fill="#6387C8"/>
    </g>`;
}

/**
 * Hand-drawn white cottage daisy bloom for back-counter stoneware pitchers & windowsill pot.
 */
function cottageDaisyMarkup(cx: number, cy: number, scale = 1, rot = 0): string {
  const petals: string[] = [];
  const count = 9;
  for (let k = 0; k < count; k += 1) {
    const ang = round2(k * (360 / count));
    const ry = k % 2 === 0 ? 8.2 : 7.4;
    petals.push(
      `<ellipse cx="0" cy="-10.2" rx="3.1" ry="${ry}" transform="rotate(${ang})" fill="${k % 2 === 0 ? '#FFFDF6' : '#F4EBD8'}" stroke="#8E7858" stroke-width="0.8"/>`,
    );
  }
  return `
    <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)}) scale(${round2(scale)})">
      ${petals.join('')}
      <circle cx="0" cy="0" r="5.2" fill="#F2BE32" stroke="#9B6614" stroke-width="1.05"/>
      <circle cx="-1.3" cy="-1.3" r="1.5" fill="#FFF7C0" opacity="0.88"/>
      <circle cx="1.6" cy="1.5" r="1.1" fill="#C28416" opacity="0.55"/>
    </g>`;
}

/**
 * Refined micro-hammered copper sheen pattern — low-contrast facets so radial lighting dominates.
 */
function hammeredCopperPattern(id: string, seed = 4109): string {
  const r = seededRng(seed);
  const w = 27;
  const h = 23;
  const dabs: string[] = [];
  for (let i = 0; i < 20; i += 1) {
    const x = round2(r() * w);
    const y = round2(r() * h);
    const rx = round2(1.4 + r() * 1.8);
    const ry = round2(1.1 + r() * 1.5);
    const hi = i % 2 === 0;
    dabs.push(
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${hi ? '#FFE8BE' : '#6A2A0C'}" opacity="${hi ? 0.08 : 0.07}"/>`,
    );
  }
  return `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${dabs.join('')}</pattern>`;
}

/**
 * Soft feathered radial shadow for hanging pans & wall props.
 */
function softShadowGrad(id: string, color = '#3A1C0E', peak = 0.3): string {
  return radGrad(
    id,
    [
      [0, color, peak],
      [0.55, color, round2(peak * 0.62)],
      [0.82, color, round2(peak * 0.22)],
      [1, color, 0],
    ],
    0.5,
    0.5,
    0.5,
  );
}

function buildKitchenShellBody(): string {
  const r = seededRng(4127);

  // Lush sunlit climbing ivy stems & sunlit foliage behind arched cottage window
  const vineLeaves: string[] = [];
  const leafCols = ['#8AB03A', '#AAC94A', '#6D942E', '#C7DB5E', '#97B942', '#7BA034'];
  const ivySpecs: ReadonlyArray<readonly [number, number, number, number]> = [
    [98, 254, -32, 1.05], [108, 228, 24, 1.12], [116, 200, -28, 1.08], [126, 176, 34, 1.1],
    [144, 158, -18, 1.05], [166, 146, 22, 1.0], [190, 144, -12, 0.96], [216, 154, 134, 0.94],
    [240, 174, 150, 0.98], [256, 200, 166, 0.96],
    [122, 244, 42, 0.95], [134, 214, -40, 0.92], [148, 186, 36, 0.94], [102, 288, -24, 1.04],
    [118, 276, 30, 0.98], [134, 262, -18, 0.9], [104, 322, 16, 1.0], [124, 310, -30, 0.94],
    [258, 248, 146, 0.9], [266, 292, 162, 0.88], [244, 220, 136, 0.84],
  ];
  ivySpecs.forEach(([lx, ly, rot, sc], i) => {
    vineLeaves.push(
      `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(26, 13.5, leafCols[i % leafCols.length]!, '#47611A')}</g>`,
    );
  });

  // Sunlit lower garden hedge foliage & tiny meadow blossoms visible through lower panes
  const gardenBushes: string[] = [];
  for (let i = 0; i < 32; i += 1) {
    const bx = round2(88 + r() * 200);
    const by = round2(326 + r() * 88);
    gardenBushes.push(
      `<ellipse cx="${bx}" cy="${by}" rx="${round2(10 + r() * 16)}" ry="${round2(8 + r() * 11)}" fill="${leafCols[i % leafCols.length]}" opacity="${round2(0.55 + r() * 0.35)}"/>`,
    );
  }
  const gardenBlossoms: ReadonlyArray<readonly [number, number, number]> = [
    [136, 376, 0.45], [156, 366, 0.4], [176, 384, 0.46], [202, 370, 0.44],
    [224, 380, 0.48], [246, 362, 0.4], [264, 382, 0.42], [190, 394, 0.38],
  ];
  const windowBlossoms = gardenBlossoms
    .map(([bx, by, sc]) => cottageDaisyMarkup(bx, by, sc, Math.round(bx % 40)))
    .join('');

  // 4 Hammered copper pans calibrated to 07-Kitchen.png landmarks (cleanly above selectable hob art!)
  const pans: ReadonlyArray<readonly [number, number, number, number]> = [
    [572, 278, 36, 100],
    [642, 242, 33, 64],
    [734, 274, 48, 86],
    [838, 262, 44, 78],
  ];
  const pansMarkup = pans
    .map(
      ([cx, cy, rad, stemLen]) => `
      <g>
        <!-- Soft feathered cast shadow onto plaster/tile wall behind handle & pan -->
        <rect x="${cx + 1}" y="152" width="11" height="${stemLen + 4}" rx="5" fill="#3A1C0E" opacity="0.16"/>
        <ellipse cx="${cx + 9}" cy="${cy + 11}" rx="${rad + 10}" ry="${rad + 10}" fill="url(#{{id}}-pan-shadow)"/>
        <!-- Forged hanging strap handle & tapered riveted mount -->
        <path d="M${cx - 4.2} 145 L${cx + 4.2} 145 L${cx + 5.2} ${145 + stemLen - 16} L${cx + 9.5} ${145 + stemLen + 2} L${cx - 9.5} ${145 + stemLen + 2} L${cx - 5.2} ${145 + stemLen - 16} Z"
              fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M${cx - 1.8} 149 L${cx - 1.8} ${145 + stemLen - 14}" stroke="#FFF2C2" stroke-width="1.4" opacity="0.65"/>
        <!-- Brass S-hook loop over bar -->
        <path d="M${cx - 5.5} 149 C${cx - 6} 138 ${cx + 6} 138 ${cx + 5.5} 149" fill="none" stroke="#9B6718" stroke-width="2.4"/>
        <circle cx="${cx}" cy="151" r="4.6" fill="#FCE292" stroke="${STORYBOOK_INK.wood}" stroke-width="1.35"/>
        <circle cx="${cx - 1.2}" cy="149.8" r="1.4" fill="#FFFDF0" opacity="0.8"/>
        <!-- Burnished hammered copper pan body -->
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="url(#{{id}}-copper)" stroke="#5E280D" stroke-width="2.1"/>
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="url(#{{id}}-hammered)"/>
        <!-- Deep outer rolled rim & bright inner catch-light ring -->
        <circle cx="${cx}" cy="${cy}" r="${round2(rad * 0.85)}" fill="none" stroke="#753412" stroke-width="2.1" opacity="0.72"/>
        <circle cx="${cx}" cy="${cy}" r="${round2(rad * 0.8)}" fill="none" stroke="#FFE9BF" stroke-width="1.3" opacity="0.58"/>
        <!-- Soft interior burnished specular dome -->
        <ellipse cx="${round2(cx - rad * 0.24)}" cy="${round2(cy - rad * 0.24)}" rx="${round2(rad * 0.34)}" ry="${round2(rad * 0.22)}"
                 transform="rotate(-32 ${round2(cx - rad * 0.24)} ${round2(cy - rad * 0.24)})"
                 fill="#FFF4D0" opacity="0.32"/>
        <!-- Warm specular crescent rim highlight -->
        <path d="M${round2(cx - rad * 0.62)} ${round2(cy - rad * 0.38)} A${round2(rad * 0.72)} ${round2(rad * 0.72)} 0 0 1 ${round2(cx + rad * 0.42)} ${round2(cy - rad * 0.56)}"
              fill="none" stroke="#FFF6D8" stroke-width="2.8" stroke-linecap="round" opacity="0.68"/>
        <!-- Warm underside reflected room bounce -->
        <path d="M${round2(cx - rad * 0.35)} ${round2(cy + rad * 0.66)} A${round2(rad * 0.74)} ${round2(rad * 0.74)} 0 0 0 ${round2(cx + rad * 0.58)} ${round2(cy + rad * 0.32)}"
              fill="none" stroke="#E08E4A" stroke-width="1.8" stroke-linecap="round" opacity="0.44"/>
        <!-- Twin brass handle rivets -->
        <circle cx="${cx - 4.2}" cy="${round2(cy - rad + 5.5)}" r="2" fill="#FBE192" stroke="#5E280D" stroke-width="0.9"/>
        <circle cx="${cx + 4.2}" cy="${round2(cy - rad + 5.5)}" r="2" fill="#FBE192" stroke="#5E280D" stroke-width="0.9"/>
      </g>`,
    )
    .join('');

  return `
    <defs>
      ${woodGradients('{{id}}')}
      ${woodGrainPatterns('{{id}}')}
      ${hammeredCopperPattern('{{id}}-hammered', 4111)}
      ${softShadowGrad('{{id}}-pan-shadow', '#3A1C0E', 0.32)}
      ${linGrad('{{id}}-sky', [[0, '#D4ECFB'], [0.44, '#EDF8FE'], [0.78, '#FFF9E2'], [1, '#EBF3C8']], 0, 0, 0, 1)}
      ${radGrad('{{id}}-sun-bloom', [[0, '#FFFDF0', 0.75], [0.45, '#FFF5C4', 0.35], [1, '#FFF5C4', 0]], 0.76, 0.22, 0.58)}
      ${linGrad('{{id}}-reveal-shade', [[0, '#F5E7CE'], [0.58, '#E4D0B0'], [1, '#CBB18B']], 0, 0, 1, 0)}
      ${linGrad('{{id}}-brass-h', [[0, '#FFF2B8'], [0.3, '#E8BE5E'], [0.72, '#B6812C'], [1, '#784E14']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-brass-v', [[0, '#8A5818'], [0.28, '#F6D67A'], [0.52, '#FFF1B8'], [0.78, '#BE852E'], [1, '#724612']], 0, 0, 1, 0)}
      ${radGrad('{{id}}-copper', [[0, '#FFE4A8'], [0.24, '#EB9F52'], [0.58, '#C46828'], [0.86, '#8B3D15'], [1, '#5E240A']], 0.33, 0.28, 0.7)}
      ${linGrad('{{id}}-shelf-shadow', [[0, '#361A0C', 0.32], [0.55, '#361A0C', 0.12], [1, '#361A0C', 0]], 0, 0, 0, 1)}
      <clipPath id="{{id}}-win-glass-clip">
        <path d="M98 412 L98 228 A86 92 0 0 1 270 228 L270 412 Z"/>
      </clipPath>
    </defs>

    <!-- Recessed cottage arched window bay (left wall, matching 07-Kitchen.png exact bounds) -->
    <g id="{{id}}-window-group">
      <path d="M76 426 L76 224 A114 118 0 0 1 304 224 L304 426 Z" fill="#2F180D" opacity="0.16"/>
      <path d="M74 422 L74 222 A112 116 0 0 1 298 222 L298 422 Z" fill="url(#{{id}}-reveal-shade)" stroke="#9A7E5E" stroke-width="1.6"/>
      <path d="M84 416 L84 224 A102 106 0 0 1 196 119 L196 132 A90 94 0 0 0 96 226 L96 416 Z" fill="#FFF9EA" opacity="0.65"/>
      <path d="M270 414 L270 228 A86 92 0 0 0 198 138 L206 122 A104 108 0 0 1 290 224 L290 414 Z" fill="#8B6F52" opacity="0.26"/>
      <path d="M90 416 L90 226 A94 100 0 0 1 278 226 L278 416 Z" fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <path d="M90 416 L90 226 A94 100 0 0 1 278 226 L278 416 Z" fill="url(#{{id}}-wg-v)" opacity="0.45"/>

      <!-- Exterior sunlit cottage garden behind glazing -->
      <g clip-path="url(#{{id}}-win-glass-clip)">
        <rect x="94" y="132" width="182" height="284" fill="url(#{{id}}-sky)"/>
        <rect x="94" y="132" width="182" height="284" fill="url(#{{id}}-sun-bloom)"/>
        <path d="M92 324 Q142 296 194 314 Q238 294 276 316 L276 416 L92 416 Z" fill="#BCD472"/>
        <path d="M92 348 Q138 326 188 342 Q236 320 276 340 L276 416 L92 416 Z" fill="#92B84A"/>
        <path d="M92 376 Q152 360 214 374 Q248 364 276 376 L276 416 L92 416 Z" fill="#739C34"/>
        <path d="M102 332 C104 264 110 198 146 156 C174 136 218 144 252 186" fill="none" stroke="#537222" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M104 288 C122 262 134 234 144 198" fill="none" stroke="#5E8028" stroke-width="1.8" stroke-linecap="round"/>
        ${gardenBushes.join('')}
        ${vineLeaves.join('')}
        ${windowBlossoms}
        <polygon points="104,148 164,136 258,412 198,412" fill="#FFFDF2" opacity="0.22"/>
        <polygon points="184,138 228,144 272,298 238,298" fill="#FFFDF2" opacity="0.16"/>
      </g>

      <!-- Slender oak cottage window mullions & fan glazing bars -->
      <path d="M98 412 L98 228 A86 92 0 0 1 270 228 L270 412 Z" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
      <line x1="154" y1="142" x2="154" y2="412" stroke="#AD783B" stroke-width="4.4"/>
      <line x1="154" y1="142" x2="154" y2="412" stroke="${STORYBOOK_INK.wood}" stroke-width="1.15"/>
      <line x1="214" y1="142" x2="214" y2="412" stroke="#AD783B" stroke-width="4.4"/>
      <line x1="214" y1="142" x2="214" y2="412" stroke="${STORYBOOK_INK.wood}" stroke-width="1.15"/>
      <line x1="98" y1="226" x2="270" y2="226" stroke="#AD783B" stroke-width="4.4"/>
      <line x1="98" y1="226" x2="270" y2="226" stroke="${STORYBOOK_INK.wood}" stroke-width="1.15"/>
      <line x1="98" y1="290" x2="270" y2="290" stroke="#AD783B" stroke-width="4.4"/>
      <line x1="98" y1="290" x2="270" y2="290" stroke="${STORYBOOK_INK.wood}" stroke-width="1.15"/>
      <line x1="98" y1="352" x2="270" y2="352" stroke="#AD783B" stroke-width="4.4"/>
      <line x1="98" y1="352" x2="270" y2="352" stroke="${STORYBOOK_INK.wood}" stroke-width="1.15"/>
      <path d="M110 198 Q184 166 258 198" fill="none" stroke="#AD783B" stroke-width="3.6"/>
      <path d="M110 198 Q184 166 258 198" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1"/>
      <line x1="184" y1="136" x2="184" y2="182" stroke="#AD783B" stroke-width="3.4"/>
      <!-- Warm sunlit cream-stone interior windowsill ledge (y=411..425) -->
      <rect x="74" y="411" width="224" height="14" rx="5" fill="#EDE0C8" stroke="${STORYBOOK_INK.wood}" stroke-width="1.75"/>
      <line x1="80" y1="415" x2="292" y2="415" stroke="#FFFDF6" stroke-width="2" opacity="0.72"/>
      <rect x="78" y="425" width="216" height="5" rx="2" fill="#3A1C0E" opacity="0.16"/>
    </g>

    <!-- Two floating rustic oak spice shelves (raised cleanly above daisy bouquet!) -->
    <g id="{{id}}-spice-shelves">
      <rect x="326" y="202" width="168" height="22" rx="4" fill="url(#{{id}}-shelf-shadow)"/>
      <path d="M338 202 L360 202 C356 216 348 226 338 232 Z" fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M480 202 L458 202 C462 216 470 226 480 232 Z" fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="322" y="188" width="174" height="15" rx="4.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <rect x="322" y="188" width="174" height="15" rx="4.5" fill="url(#{{id}}-wg-h)" opacity="0.4"/>
      <line x1="328" y1="192" x2="490" y2="192" stroke="#FFF0C6" stroke-width="1.8" opacity="0.68"/>

      <rect x="326" y="288" width="168" height="22" rx="4" fill="url(#{{id}}-shelf-shadow)"/>
      <path d="M338 288 L360 288 C356 302 348 312 338 318 Z" fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M480 288 L458 288 C462 302 470 312 480 318 Z" fill="url(#{{id}}-wood-dark)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="322" y="274" width="174" height="15" rx="4.5" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <rect x="322" y="274" width="174" height="15" rx="4.5" fill="url(#{{id}}-wg-h)" opacity="0.4"/>
      <line x1="328" y1="278" x2="490" y2="278" stroke="#FFF0C6" stroke-width="1.8" opacity="0.68"/>
    </g>

    <!-- Antique brass pan rail & 4 hammered copper pans (cleanly behind selectable hob art) -->
    <g id="{{id}}-pan-rail-group">
      <rect x="540" y="151" width="356" height="10" rx="5" fill="#3A1C0E" opacity="0.22"/>
      <circle cx="536" cy="146" r="10.5" fill="url(#{{id}}-brass-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <circle cx="894" cy="146" r="10.5" fill="url(#{{id}}-brass-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
      <rect x="536" y="140.5" width="358" height="11" rx="5.5" fill="url(#{{id}}-brass-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
      <line x1="544" y1="143.8" x2="886" y2="143.8" stroke="#FFF7D4" stroke-width="2" opacity="0.78"/>
      <circle cx="534" cy="143.5" r="3" fill="#FFF7D4" opacity="0.72"/>
      <circle cx="892" cy="143.5" r="3" fill="#FFF7D4" opacity="0.72"/>
      ${pansMarkup}
    </g>
  `;
}

function buildKitchenFrameOverlayBody(): string {
  return `
    ${storybookRoomFrameMarkup('{{id}}')}
    <!-- Kitchen carved center keystone corbel seamlessly integrated beneath arch shell -->
    <g id="{{id}}-center-corbel">
      <path d="M471 78 L535 78 C533 104 527 120 519 125 L487 125 C479 120 473 104 471 78 Z" fill="#2A1408" opacity="0.26"/>
      <path d="M471 72 L529 72 C527 96 521 114 514 119 L486 119 C479 114 473 96 471 72 Z"
            fill="url(#{{id}}-wood-v)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M471 72 L529 72 C527 96 521 114 514 119 L486 119 C479 114 473 96 471 72 Z"
            fill="url(#{{id}}-wg-v)" opacity="0.45"/>
      <rect x="473" y="68" width="54" height="8" rx="2" fill="url(#{{id}}-wood-h)"/>
      <path d="M483 78 C484 94 486 106 490 113" fill="none" stroke="#854E1B" stroke-width="1.6" opacity="0.65"/>
      <path d="M486 78 C487 94 489 106 492 113" fill="none" stroke="#FFE9B2" stroke-width="1.2" opacity="0.62"/>
      <path d="M500 78 L500 114" fill="none" stroke="#854E1B" stroke-width="1.6" opacity="0.65"/>
      <path d="M502.5 78 L502.5 114" fill="none" stroke="#FFE9B2" stroke-width="1.2" opacity="0.58"/>
      <path d="M517 78 C516 94 514 106 510 113" fill="none" stroke="#854E1B" stroke-width="1.6" opacity="0.65"/>
      <path d="M478 109 Q500 116 522 109" fill="none" stroke="#6E3D14" stroke-width="1.6" opacity="0.5"/>
    </g>
  `;
}

function buildKitchenWallBlueBody(): string {
  const r = seededRng(4173);
  const mottles: string[] = [];
  for (let i = 0; i < 42; i += 1) {
    const mx = round2(20 + r() * 872);
    const my = round2(18 + r() * 440);
    const rx = round2(36 + r() * 76);
    const ry = round2(22 + r() * 46);
    const light = i % 2 === 0;
    mottles.push(
      `<ellipse cx="${mx}" cy="${my}" rx="${rx}" ry="${ry}" fill="${light ? '#9BB2CD' : '#536D8E'}" opacity="${round2(0.055 + r() * 0.055)}"/>`,
    );
  }
  return `
    <defs>
      ${paperToothPattern('{{id}}-tooth', '#DCE8F5', '#3A4F6B', 4177, 0.16, 0.13)}
      ${linGrad('{{id}}-blue-base', [[0, '#627E9F'], [0.4, '#728EAD'], [0.78, '#7E99B6'], [1, '#5E7898']], 0, 0, 0.9, 1)}
      ${linGrad('{{id}}-sun-band-1', [[0, '#FFF8DF', 0], [0.36, '#FFF8DF', 0.16], [0.52, '#FFFDF0', 0.24], [0.68, '#FFF8DF', 0.14], [1, '#FFF8DF', 0]], 0, 0, 1, 0.62)}
      ${linGrad('{{id}}-sun-band-2', [[0, '#FFF8DF', 0], [0.45, '#FFF8DF', 0.14], [1, '#FFF8DF', 0]], 0, 0, 1, 0.62)}
      ${linGrad('{{id}}-top-arch-shade', [[0, '#2B3B52', 0.36], [0.24, '#2B3B52', 0.12], [1, '#2B3B52', 0]], 0, 0, 0, 1)}
      ${linGrad('{{id}}-side-vignette', [[0, '#2B3B52', 0.2], [0.1, '#2B3B52', 0], [0.9, '#2B3B52', 0], [1, '#2B3B52', 0.22]], 0, 0, 1, 0)}
    </defs>
    <rect x="0" y="0" width="912" height="572" fill="url(#{{id}}-blue-base)"/>
    ${mottles.join('')}
    <polygon points="560,0 796,0 486,440 280,440" fill="url(#{{id}}-sun-band-1)"/>
    <polygon points="782,0 912,0 912,248 640,440 538,440" fill="url(#{{id}}-sun-band-2)"/>
    <rect x="0" y="0" width="912" height="170" fill="url(#{{id}}-top-arch-shade)"/>
    <rect x="0" y="0" width="912" height="572" fill="url(#{{id}}-side-vignette)"/>
    <rect x="0" y="0" width="912" height="572" fill="url(#{{id}}-tooth)" opacity="0.65"/>
  `;
}

function buildKitchenWallPinkTileBody(): string {
  const r = seededRng(4191);
  const tile = 25;
  const cols = Math.ceil(912 / tile);
  const rows = Math.ceil(442 / tile);
  const palette = ['#CE8986', '#C67F7C', '#D49490', '#BE7775', '#CA8582', '#D89A96'];
  const tiles: string[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const tx = col * tile;
      const ty = row * tile;
      const fill = palette[Math.floor(r() * palette.length)]!;
      tiles.push(`<rect x="${tx + 1.1}" y="${ty + 1.1}" width="${tile - 2.2}" height="${tile - 2.2}" rx="1.6" fill="${fill}"/>`);
      tiles.push(
        `<path d="M${tx + 2.2} ${ty + tile - 3} L${tx + 2.2} ${ty + 2.2} L${tx + tile - 3} ${ty + 2.2}" fill="none" stroke="#F6D5D0" stroke-width="0.85" opacity="0.46"/>`,
      );
      tiles.push(
        `<path d="M${tx + tile - 2} ${ty + 3} L${tx + tile - 2} ${ty + tile - 2} L${tx + 3} ${ty + tile - 2}" fill="none" stroke="#8C4A49" stroke-width="0.85" opacity="0.28"/>`,
      );
    }
  }
  return `
    <defs>
      ${paperToothPattern('{{id}}-tooth', '#FCE4DF', '#6E3235', 4199, 0.14, 0.12)}
      ${linGrad('{{id}}-sun-band-1', [[0, '#FFF8E8', 0], [0.4, '#FFF8E8', 0.18], [0.54, '#FFFDF4', 0.26], [0.7, '#FFF8E8', 0.14], [1, '#FFF8E8', 0]], 0, 0, 1, 0.62)}
      ${linGrad('{{id}}-sun-band-2', [[0, '#FFF8E8', 0], [0.48, '#FFF8E8', 0.16], [1, '#FFF8E8', 0]], 0, 0, 1, 0.62)}
      ${linGrad('{{id}}-top-shade', [[0, '#5E2B2E', 0.36], [0.24, '#5E2B2E', 0.12], [1, '#5E2B2E', 0]], 0, 0, 0, 1)}
      ${linGrad('{{id}}-side-vignette', [[0, '#5E2B2E', 0.22], [0.1, '#5E2B2E', 0], [0.9, '#5E2B2E', 0], [1, '#5E2B2E', 0.22]], 0, 0, 1, 0)}
    </defs>
    <rect x="0" y="0" width="912" height="572" fill="#E6C2BC"/>
    <g id="{{id}}-tile-grid">${tiles.join('')}</g>
    <polygon points="560,0 796,0 486,440 280,440" fill="url(#{{id}}-sun-band-1)"/>
    <polygon points="782,0 912,0 912,248 640,440 538,440" fill="url(#{{id}}-sun-band-2)"/>
    <rect x="0" y="0" width="912" height="170" fill="url(#{{id}}-top-shade)"/>
    <rect x="0" y="0" width="912" height="572" fill="url(#{{id}}-side-vignette)"/>
    <rect x="0" y="0" width="912" height="572" fill="url(#{{id}}-tooth)" opacity="0.45"/>
  `;
}

function buildKitchenFloorBody(tone: 'oak' | 'pale'): string {
  const r = seededRng(tone === 'oak' ? 4211 : 4229);
  const cols =
    tone === 'oak'
      ? ['#B57E48', '#C58D54', '#AA743F', '#CE965C', '#BC844D']
      : ['#D2AA76', '#DEB886', '#C89D68', '#E5C392', '#D8B07C'];
  const seam = tone === 'oak' ? '#6D431D' : '#8A6234';
  const rowsY = [0, 18, 38, 60, 84, 110, 136, 164];
  const planks: string[] = [];
  for (let row = 0; row < rowsY.length - 1; row += 1) {
    const y0 = rowsY[row]!;
    const y1 = rowsY[row + 1]!;
    const h = y1 - y0;
    const joints = [0, 158 + ((row * 97) % 130), 442 + ((row * 131) % 140), 716 + ((row * 73) % 120), 912];
    for (let j = 0; j < joints.length - 1; j += 1) {
      const x0 = joints[j]!;
      const x1 = joints[j + 1]!;
      const fill = cols[(row * 3 + j) % cols.length]!;
      planks.push(`<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${h}" fill="${fill}" stroke="${seam}" stroke-width="1.05"/>`);
      const midY = round2(y0 + h * 0.45);
      planks.push(
        `<path d="M${x0 + 6} ${midY} Q${round2((x0 + x1) / 2)} ${round2(midY + (r() - 0.5) * 3.4)} ${x1 - 6} ${midY}" fill="none" stroke="${seam}" stroke-width="0.95" opacity="0.28"/>`,
      );
      planks.push(
        `<line x1="${x0 + 2}" y1="${y0 + 1.5}" x2="${x1 - 2}" y2="${y0 + 1.5}" stroke="#FFF3D2" stroke-width="0.9" opacity="0.32"/>`,
      );
      if ((row + j) % 3 === 1) {
        const kx = round2(x0 + 26 + r() * Math.max(12, x1 - x0 - 52));
        const ky = round2(y0 + h * 0.56);
        planks.push(`<ellipse cx="${kx}" cy="${ky}" rx="4.5" ry="1.8" fill="${seam}" opacity="0.22"/>`);
      }
    }
  }
  return `
    <defs>
      ${woodGrainPatterns('{{id}}', tone === 'oak' ? 'oak' : 'pale', tone === 'oak' ? 4217 : 4231)}
      ${linGrad('{{id}}-back-ao', [[0, '#3C1F0E', 0.52], [0.28, '#3C1F0E', 0.26], [0.62, '#3C1F0E', 0.08], [1, '#3C1F0E', 0]], 0, 0, 0, 1)}
      ${radGrad('{{id}}-sun-pool-1', [[0, '#FFF7CC', 0.62], [0.46, '#FDE7A6', 0.3], [1, '#FDE7A6', 0]], 0.78, 0.72, 0.32)}
      ${radGrad('{{id}}-sun-pool-2', [[0, '#FFF9DA', 0.48], [0.54, '#FDE7A6', 0.18], [1, '#FDE7A6', 0]], 0.89, 0.56, 0.2)}
      ${linGrad('{{id}}-side-shadow', [[0, '#3C1F0E', 0.32], [0.12, '#3C1F0E', 0], [0.88, '#3C1F0E', 0], [1, '#3C1F0E', 0.24]], 0, 0, 1, 0)}
    </defs>
    <g id="{{id}}-planks">${planks.join('')}</g>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-wg-h)" opacity="0.28"/>
    <!-- Ambient shadow directly beneath back cabinetry & range plinth (floor line y=666 -> local y=70) -->
    <rect x="0" y="64" width="912" height="62" fill="url(#{{id}}-back-ao)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-sun-pool-1)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-sun-pool-2)"/>
    <rect x="0" y="0" width="912" height="164" fill="url(#{{id}}-side-shadow)"/>
  `;
}

function buildKitchenCabinetsBody(variant: 'sage' | 'cream'): string {
  const isSage = variant === 'sage';
  const doorMain = isSage ? '#82A084' : '#F4E8D2';
  const doorPanel = isSage ? '#749276' : '#EADAC0';
  const doorHi = isSage ? '#A4BEA4' : '#FFFBF0';
  const doorSh = isSage ? '#4C6450' : '#BDA586';
  const trimStroke = isSage ? '#3C5040' : '#7E6448';

  // Exuberant meadow daisy bouquet (back-counter pitcher cx=444, base y=446, cleanly below lower shelf y=274!)
  const daisyStems: ReadonlyArray<readonly [number, number, number, number]> = [
    [442, 378, 386, 330], [442, 378, 402, 312], [444, 376, 422, 302], [444, 376, 444, 298],
    [446, 376, 466, 304], [448, 378, 484, 316], [448, 378, 496, 336], [440, 378, 396, 352],
    [450, 378, 486, 354], [444, 378, 432, 332], [446, 378, 460, 334],
  ];
  const stemLines = daisyStems
    .map(
      ([x1, y1, x2, y2]) =>
        `<path d="M${x1} ${y1} Q${round2((x1 + x2) / 2)} ${round2(y1 - 22)} ${x2} ${y2}" fill="none" stroke="#537829" stroke-width="2.1" stroke-linecap="round"/>`,
    )
    .join('');

  const bouquetLeaves: ReadonlyArray<readonly [number, number, number, number]> = [
    [398, 364, -42, 0.9], [414, 354, -24, 0.84], [472, 358, 34, 0.88], [488, 368, 52, 0.84],
    [428, 328, -56, 0.7], [462, 326, 46, 0.7], [402, 336, -62, 0.66], [484, 338, 58, 0.66],
  ];
  const bouquetFoliage = bouquetLeaves
    .map(
      ([lx, ly, rot, sc], i) =>
        `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(23, 10.5, i % 2 === 0 ? '#789E36' : '#5F8429', '#395216')}</g>`,
    )
    .join('');

  const daisyHeads: ReadonlyArray<readonly [number, number, number, number]> = [
    [386, 334, 0.76, -14], [404, 314, 0.82, 10], [424, 302, 0.84, -6], [446, 298, 0.9, 14],
    [468, 306, 0.84, 22], [486, 318, 0.78, -10], [496, 338, 0.74, 18], [396, 354, 0.76, 12],
    [416, 332, 0.9, -18], [438, 320, 0.94, 6], [460, 328, 0.9, 20], [480, 344, 0.82, -8],
    [408, 360, 0.8, 24], [430, 350, 0.92, -10], [454, 352, 0.9, 16], [472, 360, 0.76, -22],
    [444, 364, 0.82, 4], [422, 364, 0.72, 14], [466, 366, 0.7, -12],
  ];
  const daisies = daisyHeads.map(([dx, dy, sc, rot]) => cottageDaisyMarkup(dx, dy, sc, rot)).join('');

  // Lush bushy right-countertop potted basil/mint herb (resting on right marble counter y=442!)
  const rightHerbLeaves: ReadonlyArray<readonly [number, number, number, number, string]> = [
    [876, 386, -68, 1.04, '#6B912D'], [890, 376, -38, 1.08, '#84AB3A'], [904, 370, -8, 1.12, '#9CC046'],
    [918, 376, 22, 1.08, '#84AB3A'], [932, 386, 54, 1.02, '#6B912D'],
    [864, 376, -78, 0.96, '#7EA436'], [880, 362, -46, 1.02, '#A9C94E'], [900, 352, 6, 1.06, '#BBD65A'],
    [922, 360, 36, 1.0, '#A2C24A'], [938, 374, 70, 0.94, '#7EA436'],
    [872, 350, -34, 0.9, '#B4D056'], [892, 344, -10, 0.94, '#C8E066'], [914, 346, 24, 0.92, '#C3DC62'],
    [928, 352, 48, 0.88, '#9AC046'], [892, 386, -16, 0.96, '#5E8226'], [914, 386, 18, 0.94, '#698F2C'],
  ];
  const rightHerbFoliage = rightHerbLeaves
    .map(
      ([lx, ly, rot, sc, col]) =>
        `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(27, 14, col, '#3A5218')}</g>`,
    )
    .join('');

  // Shelf jars & canisters (resting solidly on raised shelves y=188 & y=274!)
  const shelfDecor = isSage
    ? `
      <ellipse cx="362" cy="188" rx="18" ry="3.5" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(362 162)">
        <g transform="translate(-10 -8) rotate(-42) scale(0.74)">${pointedLeafMarkup(22, 11, '#7AA035', '#3B5218')}</g>
        <g transform="translate(-4 -14) rotate(-14) scale(0.82)">${pointedLeafMarkup(23, 11.5, '#A0C246', '#3B5218')}</g>
        <g transform="translate(5 -14) rotate(18) scale(0.8)">${pointedLeafMarkup(23, 11.5, '#8EB43E', '#3B5218')}</g>
        <g transform="translate(11 -7) rotate(46) scale(0.72)">${pointedLeafMarkup(21, 10.5, '#729830', '#3B5218')}</g>
        <path d="M-12 0 L12 0 L9.5 25 L-9.5 25 Z" fill="url(#{{id}}-terra)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
        <rect x="-14" y="-3" width="28" height="6.5" rx="2.5" fill="#D58250" stroke="${STORYBOOK_INK.wood}" stroke-width="1.45"/>
      </g>
      <ellipse cx="436" cy="188" rx="34" ry="4.5" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(436 161)">
        <path d="M-30 4 C-34 -12 -20 -20 0 -20 C20 -20 34 -12 30 4 C28 18 22 25 18 27 L-18 27 C-22 25 -28 18 -30 4 Z"
              fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.75"/>
        <ellipse cx="0" cy="-14" rx="27" ry="6.5" fill="#EFE2CA" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>
        <path d="M-24 -14 C-20 -25 20 -25 24 -14 Z" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
        <circle cx="0" cy="-24" r="5" fill="#E8D8BC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>
        <path d="M-30 2 C-38 0 -38 11 -29 11 M30 2 C38 0 38 11 29 11" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M-24 2 Q0 7 24 2" fill="none" stroke="#BFA786" stroke-width="1.2" opacity="0.7"/>
      </g>
      <ellipse cx="362" cy="274" rx="21" ry="4" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(362 256)">
        <path d="M-19 -6 L19 -6 C21 8 18 16 14 18 L-14 18 C-18 16 -21 8 -19 -6 Z" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
        <path d="M-19 -6 C-15 -14 15 -14 19 -6 Z" fill="#F6ECD8" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>
        <circle cx="0" cy="-13" r="3.6" fill="#E6D5B8" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
      </g>
      <ellipse cx="410" cy="274" rx="19" ry="4" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(410 248)">
        <rect x="-17" y="-14" width="34" height="40" rx="4.5" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
        <rect x="-19" y="-18" width="38" height="7" rx="3" fill="#E8D7BC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.45"/>
        <line x1="-15" y1="-2" x2="15" y2="-2" stroke="#9AADC6" stroke-width="1.4" opacity="0.7"/>
        <line x1="-15" y1="16" x2="15" y2="16" stroke="#9AADC6" stroke-width="1.4" opacity="0.7"/>
      </g>
      <ellipse cx="456" cy="274" rx="19" ry="4" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(456 250)">
        <rect x="-17" y="-12" width="34" height="36" rx="4.5" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.6"/>
        <rect x="-19" y="-16" width="38" height="6.5" rx="3" fill="#E8D7BC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.45"/>
        <line x1="-15" y1="0" x2="15" y2="0" stroke="#BFA582" stroke-width="1.3" opacity="0.7"/>
      </g>`
    : `
      <ellipse cx="360" cy="188" rx="17" ry="3.5" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(360 162)">
        <g transform="translate(-9 -8) rotate(-38) scale(0.72)">${pointedLeafMarkup(22, 11, '#7CA236', '#3B5218')}</g>
        <g transform="translate(0 -14) rotate(4) scale(0.8)">${pointedLeafMarkup(23, 11.5, '#A2C448', '#3B5218')}</g>
        <g transform="translate(10 -7) rotate(42) scale(0.72)">${pointedLeafMarkup(21, 10.5, '#729830', '#3B5218')}</g>
        <path d="M-12 0 L12 0 L9.5 25 L-9.5 25 Z" fill="url(#{{id}}-terra)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
        <rect x="-14" y="-3" width="28" height="6" rx="2.5" fill="#D58250" stroke="${STORYBOOK_INK.wood}" stroke-width="1.4"/>
      </g>
      <ellipse cx="436" cy="188" rx="30" ry="4.5" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(436 161)">
        <rect x="-27" y="-18" width="54" height="45" rx="7" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.75"/>
        <rect x="-30" y="-23" width="60" height="8" rx="4" fill="#F2E4CC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
        <circle cx="0" cy="-27" r="5" fill="#C42728" stroke="#6B1416" stroke-width="1.35"/>
        <circle cx="-1.5" cy="-28.5" r="1.4" fill="#FFC4BA"/>
        ${cherrySprigMarkup(0, 7, 0.72)}
      </g>
      <ellipse cx="370" cy="274" rx="23" ry="4" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(370 254)">
        <rect x="-22" y="-14" width="44" height="34" rx="6" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.65"/>
        <rect x="-25" y="-18" width="50" height="7" rx="3.5" fill="#F2E4CC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.45"/>
        <circle cx="0" cy="-21.5" r="3.8" fill="#C42728" stroke="#6B1416" stroke-width="1.2"/>
        ${cherrySprigMarkup(0, 5, 0.58)}
      </g>
      <ellipse cx="440" cy="274" rx="26" ry="4" fill="#3A1C0E" opacity="0.22"/>
      <g transform="translate(440 248)">
        <rect x="-25" y="-16" width="50" height="42" rx="6" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.65"/>
        <rect x="-28" y="-21" width="56" height="7.5" rx="3.5" fill="#F2E4CC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.45"/>
        <circle cx="0" cy="-25" r="4.2" fill="#C42728" stroke="#6B1416" stroke-width="1.25"/>
        ${cherrySprigMarkup(0, 8, 0.68)}
      </g>`;

  // Look A lush windowsill herb & daisy pots vs Look B gathered red-gingham curtains
  const leftPlantLeaves: ReadonlyArray<readonly [number, number, number, number, string]> = [
    [98, 348, -68, 1.05, '#6E952E'], [110, 336, -42, 1.12, '#86AD3A'], [126, 328, -14, 1.14, '#A4C64A'],
    [142, 334, 18, 1.1, '#8EB43E'], [156, 346, 48, 1.02, '#749B32'],
    [94, 330, -56, 0.96, '#90B540'], [114, 314, -28, 1.04, '#B5D356'], [134, 312, 10, 1.02, '#C2DC62'],
    [152, 324, 42, 0.94, '#9AC046'], [166, 340, 68, 0.88, '#7EA436'],
    [104, 354, -22, 0.94, '#5E8226'], [128, 352, 6, 0.96, '#769D32'], [148, 354, 34, 0.92, '#648A2A'],
    [122, 298, -12, 0.9, '#C7DF68'], [140, 300, 24, 0.86, '#B0CE52'],
  ];
  const windowAccessory = isSage
    ? `
      <ellipse cx="128" cy="416" rx="34" ry="5" fill="#3A1C0E" opacity="0.22"/>
      <g id="{{id}}-win-terra-pot">
        ${leftPlantLeaves.map(([lx, ly, rot, sc, col]) => `<g transform="translate(${lx} ${ly}) rotate(${rot}) scale(${sc})">${pointedLeafMarkup(27, 13.5, col, '#3A5218')}</g>`).join('')}
        <path d="M98 362 L158 362 L149 416 L107 416 Z" fill="url(#{{id}}-terra)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
        <rect x="93" y="354" width="70" height="12" rx="4" fill="url(#{{id}}-terra-rim)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
        <line x1="98" y1="358" x2="158" y2="358" stroke="#F8BD94" stroke-width="1.8" opacity="0.58"/>
      </g>
      <ellipse cx="226" cy="416" rx="22" ry="4" fill="#3A1C0E" opacity="0.2"/>
      <g id="{{id}}-win-daisy-pot">
        <g transform="translate(212 378) rotate(-32) scale(0.7)">${pointedLeafMarkup(22, 10.5, '#7CA436', '#3A5218')}</g>
        <g transform="translate(240 378) rotate(32) scale(0.7)">${pointedLeafMarkup(22, 10.5, '#7CA436', '#3A5218')}</g>
        <g transform="translate(226 372) rotate(4) scale(0.74)">${pointedLeafMarkup(22, 10.5, '#96BA44', '#3A5218')}</g>
        ${cottageDaisyMarkup(209, 372, 0.62, -16)}
        ${cottageDaisyMarkup(226, 362, 0.7, 10)}
        ${cottageDaisyMarkup(243, 370, 0.64, 22)}
        ${cottageDaisyMarkup(218, 378, 0.66, 8)}
        ${cottageDaisyMarkup(234, 378, 0.64, -14)}
        <path d="M208 382 L244 382 L239 416 L213 416 Z" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.65"/>
        <rect x="205" y="378" width="42" height="7" rx="3" fill="#F2E4CC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.45"/>
      </g>`
    : `
      <g id="{{id}}-gingham-curtains">
        <!-- Soft arched header drape cleanly framing the recessed cottage arch -->
        <path d="M70 112 Q122 98 168 106 C158 188 134 264 116 318 C128 360 134 398 136 430 C118 433 96 432 70 430 Z"
              fill="url(#{{id}}-gingham-curt)" stroke="#722325" stroke-width="1.85" stroke-linejoin="round"/>
        <path d="M84 108 C84 212 86 316 84 430 L94 430 C96 316 96 212 98 106 Z" fill="#5E1618" opacity="0.18"/>
        <path d="M110 104 C108 206 104 304 106 430 L116 430 C114 304 118 206 124 104 Z" fill="#5E1618" opacity="0.16"/>
        <path d="M138 104 C134 196 118 280 112 318 L118 318 C134 264 156 188 166 106 Z" fill="#5E1618" opacity="0.22"/>
        <path d="M99 107 C99 210 100 314 100 428" fill="none" stroke="#FFF9F4" stroke-width="2.4" opacity="0.32"/>
        <path d="M126 106 C122 204 112 296 110 316" fill="none" stroke="#FFF9F4" stroke-width="2" opacity="0.28"/>
        <path d="M68 308 Q96 324 122 310 L120 323 Q96 336 68 321 Z" fill="#B82A2E" stroke="#6E181A" stroke-width="1.5"/>
        <path d="M72 312 Q96 325 118 314" fill="none" stroke="#F08A86" stroke-width="1.4" opacity="0.65"/>

        <path d="M202 106 Q248 98 300 112 L300 430 C274 432 252 433 234 430 C236 398 242 360 254 318 C236 264 212 188 202 106 Z"
              fill="url(#{{id}}-gingham-curt)" stroke="#722325" stroke-width="1.85" stroke-linejoin="round"/>
        <path d="M276 106 C276 212 274 316 276 430 L286 430 C284 316 284 212 286 108 Z" fill="#5E1618" opacity="0.18"/>
        <path d="M248 104 C252 206 258 304 256 430 L266 430 C268 304 262 206 258 104 Z" fill="#5E1618" opacity="0.16"/>
        <path d="M204 106 C214 188 236 264 252 318 L258 318 C244 278 228 196 220 104 Z" fill="#5E1618" opacity="0.22"/>
        <path d="M268 107 C268 210 267 314 268 428" fill="none" stroke="#FFF9F4" stroke-width="2.4" opacity="0.32"/>
        <path d="M236 106 C240 204 252 296 254 316" fill="none" stroke="#FFF9F4" stroke-width="2" opacity="0.28"/>
        <path d="M248 310 Q274 324 302 308 L302 321 Q274 336 250 323 Z" fill="#B82A2E" stroke="#6E181A" stroke-width="1.5"/>
        <path d="M252 314 Q274 325 298 312" fill="none" stroke="#F08A86" stroke-width="1.4" opacity="0.65"/>
      </g>`;

  return `
    <defs>
      ${linGrad('{{id}}-marble', [[0, '#FAF3E4'], [0.56, '#EDE2CD'], [1, '#D4C2A6']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-cab-face', [[0, doorHi], [0.14, doorMain], [0.86, doorPanel], [1, doorSh]], 0, 0, 0, 1)}
      ${linGrad('{{id}}-ceramic', [[0, '#E3D3B8'], [0.28, '#FFF9EE'], [0.68, '#F6EAD5'], [1, '#CEB99A']], 0, 0, 1, 0)}
      ${linGrad('{{id}}-terra', [[0, '#A54E28'], [0.3, '#DD8452'], [0.68, '#C46838'], [1, '#8E3E1C']], 0, 0, 1, 0)}
      ${linGrad('{{id}}-terra-rim', [[0, '#B55B30'], [0.32, '#E8925E'], [0.7, '#CA6E3E'], [1, '#944420']], 0, 0, 1, 0)}
      ${radGrad('{{id}}-jug-body', [[0, '#FFFDF8'], [0.55, '#F6EAD6'], [0.85, '#DFCCB0'], [1, '#C5AE8E']], 0.36, 0.34, 0.66)}
      <pattern id="{{id}}-gingham-curt" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#FDF5EC"/>
        <rect width="8" height="16" fill="#D4575A" opacity="0.46"/>
        <rect width="16" height="8" fill="#D4575A" opacity="0.46"/>
        <rect width="8" height="8" fill="#B63034" opacity="0.54"/>
      </pattern>
    </defs>

    ${shelfDecor}
    ${windowAccessory}

    <!-- Back cabinetry run calibrated to 07-Kitchen.png (countertop y=434..452, floor line y=666!) -->
    <g id="{{id}}-back-cabinets">
      <rect x="48" y="427" width="498" height="9" fill="#EAE0CE" stroke="#B6A48A" stroke-width="1"/>
      <rect x="870" y="427" width="82" height="9" fill="#EAE0CE" stroke="#B6A48A" stroke-width="1"/>
      <!-- Left counter slab -->
      <rect x="48" y="434" width="498" height="18" rx="3" fill="url(#{{id}}-marble)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
      <line x1="52" y1="438" x2="542" y2="438" stroke="#FFFFFF" stroke-width="2" opacity="0.72"/>
      <path d="M94 443 Q142 439 188 446 M310 441 Q364 447 416 441" fill="none" stroke="#C6B69C" stroke-width="1.1" opacity="0.55"/>
      <!-- Left cabinet carcase reaching floor y=666 -->
      <rect x="48" y="452" width="498" height="214" fill="url(#{{id}}-cab-face)" stroke="${trimStroke}" stroke-width="1.9"/>
      <rect x="48" y="452" width="498" height="10" fill="#2A160B" opacity="0.22"/>

      <rect x="66" y="463" width="136" height="35" rx="3" fill="${doorPanel}" stroke="${trimStroke}" stroke-width="1.5"/>
      <rect x="71" y="468" width="126" height="25" rx="2" fill="none" stroke="${doorHi}" stroke-width="1.1" opacity="0.65"/>
      <circle cx="134" cy="481" r="5" fill="#E9BD5C" stroke="#6E4514" stroke-width="1.35"/>
      <rect x="216" y="463" width="136" height="35" rx="3" fill="${doorPanel}" stroke="${trimStroke}" stroke-width="1.5"/>
      <rect x="221" y="468" width="126" height="25" rx="2" fill="none" stroke="${doorHi}" stroke-width="1.1" opacity="0.65"/>
      <circle cx="284" cy="481" r="5" fill="#E9BD5C" stroke="#6E4514" stroke-width="1.35"/>

      <rect x="66" y="506" width="136" height="142" rx="4" fill="${doorMain}" stroke="${trimStroke}" stroke-width="1.6"/>
      <rect x="78" y="519" width="112" height="116" rx="3" fill="${doorPanel}" stroke="${trimStroke}" stroke-width="1.3"/>
      <path d="M80 633 L80 521 L188 521" fill="none" stroke="${doorSh}" stroke-width="1.4" opacity="0.5"/>
      <path d="M188 521 L188 633 L80 633" fill="none" stroke="${doorHi}" stroke-width="1.3" opacity="0.6"/>
      <circle cx="184" cy="560" r="5" fill="#E9BD5C" stroke="#6E4514" stroke-width="1.35"/>

      <rect x="216" y="506" width="136" height="142" rx="4" fill="${doorMain}" stroke="${trimStroke}" stroke-width="1.6"/>
      <rect x="228" y="519" width="112" height="116" rx="3" fill="${doorPanel}" stroke="${trimStroke}" stroke-width="1.3"/>
      <circle cx="234" cy="560" r="5" fill="#E9BD5C" stroke="#6E4514" stroke-width="1.35"/>

      <rect x="366" y="463" width="166" height="185" rx="4" fill="${doorMain}" stroke="${trimStroke}" stroke-width="1.6"/>
      <rect x="378" y="478" width="142" height="155" rx="3" fill="${doorPanel}" stroke="${trimStroke}" stroke-width="1.2"/>
      <!-- Recessed dark toe-kick plinth along floor line y=666 -->
      <rect x="48" y="650" width="498" height="16" fill="${doorSh}" stroke="${trimStroke}" stroke-width="1.4"/>
      <rect x="48" y="650" width="498" height="6" fill="#2A160B" opacity="0.28"/>

      <!-- Right cabinet run (x=870..952, flush against right edge of wider cooker) -->
      <rect x="870" y="434" width="82" height="18" rx="3" fill="url(#{{id}}-marble)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
      <line x1="874" y1="438" x2="948" y2="438" stroke="#FFFFFF" stroke-width="2" opacity="0.72"/>
      <rect x="870" y="452" width="82" height="214" fill="url(#{{id}}-cab-face)" stroke="${trimStroke}" stroke-width="1.9"/>
      <rect x="870" y="452" width="82" height="10" fill="#2A160B" opacity="0.22"/>
      <rect x="880" y="463" width="62" height="35" rx="3" fill="${doorPanel}" stroke="${trimStroke}" stroke-width="1.5"/>
      <circle cx="911" cy="481" r="4.8" fill="#E9BD5C" stroke="#6E4514" stroke-width="1.35"/>
      <rect x="880" y="506" width="62" height="142" rx="4" fill="${doorMain}" stroke="${trimStroke}" stroke-width="1.6"/>
      <rect x="889" y="519" width="44" height="116" rx="3" fill="${doorPanel}" stroke="${trimStroke}" stroke-width="1.3"/>
      <circle cx="892" cy="560" r="4.8" fill="#E9BD5C" stroke="#6E4514" stroke-width="1.35"/>
      <rect x="870" y="650" width="82" height="16" fill="${doorSh}" stroke="${trimStroke}" stroke-width="1.4"/>
      <rect x="870" y="650" width="82" height="6" fill="#2A160B" opacity="0.28"/>
    </g>

    <!-- Lush right-countertop potted cottage basil/mint herb (resting cleanly on right counter y=442) -->
    <g id="{{id}}-right-herb-pot">
      <ellipse cx="904" cy="442" rx="30" ry="5.5" fill="#3A1C0E" opacity="0.24"/>
      ${rightHerbFoliage}
      <path d="M876 392 L932 392 L924 442 L884 442 Z" fill="url(#{{id}}-ceramic)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.85"/>
      <rect x="872" y="386" width="64" height="10" rx="3.5" fill="#F2E4CC" stroke="${STORYBOOK_INK.wood}" stroke-width="1.65"/>
      <line x1="878" y1="390" x2="930" y2="390" stroke="#FFFDF6" stroke-width="1.6" opacity="0.72"/>
      <line x1="881" y1="406" x2="927" y2="406" stroke="#C9B290" stroke-width="1.1" opacity="0.65"/>
    </g>

    <!-- Back-countertop stoneware daisy pitcher (distinctly on BACK counter base y=446, cleanly behind island!) -->
    <g id="{{id}}-back-pitcher">
      <ellipse cx="444" cy="447" rx="37" ry="6.5" fill="#3A1C0E" opacity="0.26"/>
      ${stemLines}
      ${bouquetFoliage}
      ${daisies}
      <path d="M470 386 C490 384 490 424 468 426" fill="none" stroke="${STORYBOOK_INK.wood}" stroke-width="8.5" stroke-linecap="round"/>
      <path d="M470 386 C487 384 487 424 468 426" fill="none" stroke="#F4E7D2" stroke-width="4.8" stroke-linecap="round"/>
      <path d="M412 377 C408 373 405 372 409 369 L464 369 C469 372 466 377 466 382 C480 397 480 430 466 446 L418 446 C404 430 404 397 416 382 Z"
            fill="url(#{{id}}-jug-body)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
      <path d="M412 376 Q440 382 465 376" fill="none" stroke="${isSage ? '#4A6FA8' : '#C23134'}" stroke-width="2" opacity="0.8"/>
      <path d="M422 388 C416 404 416 422 424 436" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
      ${isSage ? delftBotanicalSprig(441, 414, 0.96) : cherrySprigMarkup(441, 417, 0.96)}
    </g>
  `;
}

function buildRangeCookerBody(variant: 'cream' | 'cherry'): string {
  const isCream = variant === 'cream';
  const bodyTop = isCream ? '#4C5E7A' : '#A82E34';
  const bodyMid = isCream ? '#35455E' : '#8A2026';
  const bodyBot = isCream ? '#233044' : '#5E1318';
  const doorTop = isCream ? '#FFF8E8' : '#C93D42';
  const doorMid = isCream ? '#F5E7CB' : '#AF2A30';
  const doorBot = isCream ? '#DFCA9E' : '#851A20';
  const doorTrim = isCream ? '#B59B72' : '#641318';

  return `
    <defs>
      ${linGrad('{{id}}-body', [[0, bodyTop], [0.45, bodyMid], [1, bodyBot]], 0, 0, 0, 1)}
      ${linGrad('{{id}}-door', [[0, doorTop], [0.62, doorMid], [1, doorBot]], 0, 0, 0, 1)}
      ${linGrad('{{id}}-hob-deck', [[0, '#4E5866'], [0.52, '#2B323C'], [1, '#1B2028']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-brass', [[0, '#FFF2B8'], [0.48, '#E6B954'], [1, '#99681A']], 0, 0, 0, 1)}
    </defs>

    <!-- Floor contact shadow beneath heavy cast-iron plinth (baseline y=252 -> room y=664) -->
    <ellipse cx="168" cy="250" rx="156" ry="5.5" fill="#2A140A" opacity="0.36"/>

    <!-- Cast-iron top hob deck (surface center y=25 -> room y=437, matching back marble counter!) -->
    <polygon points="16,10 320,10 330,42 6,42" fill="url(#{{id}}-hob-deck)" stroke="#181D24" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="18" y1="13" x2="318" y2="13" stroke="#8C99AC" stroke-width="1.6" opacity="0.65"/>
    <line x1="8" y1="40" x2="328" y2="40" stroke="#687486" stroke-width="1.2" opacity="0.55"/>

    <!-- Left & right cast-iron burner wells & 8-arm spider grates (left center x=96, right center x=240) -->
    <g id="{{id}}-hob-grates">
      <polygon points="28,15 160,15 164,37 22,37" fill="#1C222A" stroke="#5D6878" stroke-width="1.3"/>
      <polygon points="176,15 308,15 314,37 172,37" fill="#1C222A" stroke="#5D6878" stroke-width="1.3"/>
      <path d="M36 26 L154 26 M96 16 L96 36 M50 18 L142 34 M142 18 L50 34" stroke="#7A8698" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M36 26 L154 26 M50 18 L142 34 M142 18 L50 34" stroke="#B6C2D4" stroke-width="0.9" opacity="0.65"/>
      <ellipse cx="96" cy="26" rx="20" ry="6.5" fill="#262E38" stroke="#9AA6B8" stroke-width="1.8"/>
      <ellipse cx="96" cy="26" rx="9.5" ry="3.4" fill="#12161C" stroke="#586374" stroke-width="1.1"/>
      <path d="M182 26 L300 26 M240 16 L240 36 M194 18 L286 34 M286 18 L194 34" stroke="#7A8698" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M182 26 L300 26 M194 18 L286 34 M286 18 L194 34" stroke="#B6C2D4" stroke-width="0.9" opacity="0.65"/>
      <ellipse cx="240" cy="26" rx="20" ry="6.5" fill="#262E38" stroke="#9AA6B8" stroke-width="1.8"/>
      <ellipse cx="240" cy="26" rx="9.5" ry="3.4" fill="#12161C" stroke="#586374" stroke-width="1.1"/>
    </g>

    <!-- Main enamel range carcase -->
    <rect x="8" y="42" width="320" height="192" rx="4" fill="url(#{{id}}-body)" stroke="#241B18" stroke-width="2.2"/>
    <line x1="11" y1="45" x2="325" y2="45" stroke="#FFFFFF" stroke-width="1.3" opacity="0.28"/>

    <!-- Control fascia bar & 4 shadowed brass knobs -->
    <rect x="14" y="49" width="308" height="27" rx="2.5" fill="${bodyMid}" stroke="#201816" stroke-width="1.4"/>
    <line x1="16" y1="76" x2="320" y2="76" stroke="url(#{{id}}-brass)" stroke-width="3.2"/>
    ${[56, 116, 220, 280]
      .map(
        (kx) => `
      <circle cx="${kx}" cy="64.5" r="7.4" fill="#1C1410" opacity="0.35"/>
      <circle cx="${kx}" cy="62" r="7.2" fill="url(#{{id}}-brass)" stroke="#5E3C0E" stroke-width="1.35"/>
      <circle cx="${kx - 1.8}" cy="60" r="2.1" fill="#FFFDF0" opacity="0.86"/>`,
      )
      .join('')}

    <!-- Left & right beveled cast-iron oven doors -->
    <g id="{{id}}-oven-doors">
      <rect x="20" y="86" width="142" height="134" rx="7" fill="url(#{{id}}-door)" stroke="#2E2018" stroke-width="2"/>
      <rect x="28" y="94" width="126" height="118" rx="4.5" fill="none" stroke="${doorTrim}" stroke-width="1.5"/>
      <path d="M30 209 L30 96 L152 96" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.48"/>
      <rect x="17" y="108" width="28" height="8.8" rx="3.5" fill="url(#{{id}}-brass)" stroke="#5C3B10" stroke-width="1.25"/>
      <rect x="17" y="188" width="28" height="8.8" rx="3.5" fill="url(#{{id}}-brass)" stroke="#5C3B10" stroke-width="1.25"/>
      <circle cx="39" cy="112.4" r="1.6" fill="#5C3B10"/>
      <circle cx="39" cy="192.4" r="1.6" fill="#5C3B10"/>
      <circle cx="147" cy="156" r="7.2" fill="#3B1E10" opacity="0.28"/>
      <circle cx="146" cy="153" r="7" fill="url(#{{id}}-brass)" stroke="#5C3B10" stroke-width="1.35"/>
      <circle cx="144" cy="151" r="2" fill="#FFFDF0" opacity="0.82"/>

      <rect x="174" y="86" width="142" height="134" rx="7" fill="url(#{{id}}-door)" stroke="#2E2018" stroke-width="2"/>
      <rect x="182" y="94" width="126" height="118" rx="4.5" fill="none" stroke="${doorTrim}" stroke-width="1.5"/>
      <path d="M184 209 L184 96 L306 96" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.48"/>
      <rect x="291" y="108" width="28" height="8.8" rx="3.5" fill="url(#{{id}}-brass)" stroke="#5C3B10" stroke-width="1.25"/>
      <rect x="291" y="188" width="28" height="8.8" rx="3.5" fill="url(#{{id}}-brass)" stroke="#5C3B10" stroke-width="1.25"/>
      <circle cx="297" cy="112.4" r="1.6" fill="#5C3B10"/>
      <circle cx="297" cy="192.4" r="1.6" fill="#5C3B10"/>
      <circle cx="190" cy="156" r="7.2" fill="#3B1E10" opacity="0.28"/>
      <circle cx="189" cy="153" r="7" fill="url(#{{id}}-brass)" stroke="#5C3B10" stroke-width="1.35"/>
      <circle cx="187" cy="151" r="2" fill="#FFFDF0" opacity="0.82"/>
    </g>

    <!-- Heavy sculpted cast-iron base plinth & corner feet (baseline y=252) -->
    <path d="M10 234 L326 234 L326 251 L298 251 L294 244 L42 244 L38 251 L10 251 Z"
          fill="${isCream ? '#222E40' : '#2C2428'}" stroke="#161418" stroke-width="2" stroke-linejoin="round"/>
    <line x1="14" y1="237" x2="322" y2="237" stroke="#FFFFFF" stroke-width="1.1" opacity="0.24"/>
  `;
}

function buildCopperKettleBody(): string {
  return `
    <defs>
      ${hammeredCopperPattern('{{id}}-peen', 4253)}
      ${radGrad('{{id}}-kettle-copper', [[0, '#FFEBBA'], [0.2, '#F4AE5B'], [0.52, '#CB6F2C'], [0.84, '#8A3C14'], [1, '#592209']], 0.34, 0.36, 0.68)}
      ${linGrad('{{id}}-kettle-lid', [[0, '#8A3E16'], [0.32, '#FCE09B'], [0.62, '#D27530'], [1, '#6E2E0E']], 0, 0, 1, 0)}
      ${linGrad('{{id}}-walnut-grip', [[0, '#8B542E'], [0.45, '#593018'], [1, '#32180A']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-strap', [[0, '#8C4018'], [0.45, '#F4B464'], [1, '#783412']], 0, 0, 1, 0)}
    </defs>

    <!-- Grounding contact shadow on cast-iron hob grate (y=183) -->
    <ellipse cx="114" cy="183" rx="64" ry="8" fill="#160B05" opacity="0.44"/>

    <!-- Graceful arched copper gooseneck spout (left) -->
    <path d="M62 152 C42 146 32 126 24 108 L18 102 C16 98 24 94 31 99 L40 109 C48 118 55 126 68 126 Z"
          fill="url(#{{id}}-kettle-copper)" stroke="#52210A" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M30 107 C38 119 46 132 58 139" fill="none" stroke="#FFF4CE" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>

    <!-- Arched forged copper handle brackets & turned walnut top grip -->
    <path d="M74 96 C66 56 78 30 114 30 C150 30 162 56 154 96"
          fill="none" stroke="#52210A" stroke-width="11.5" stroke-linecap="round"/>
    <path d="M74 96 C66 56 78 30 114 30 C150 30 162 56 154 96"
          fill="none" stroke="url(#{{id}}-strap)" stroke-width="7.2" stroke-linecap="round"/>
    <path d="M84 36 C96 27 132 27 144 36 C147 41 144 47 138 46 C126 42 102 42 90 46 C84 47 81 41 84 36 Z"
          fill="url(#{{id}}-walnut-grip)" stroke="#2A1208" stroke-width="2.2"/>
    <path d="M92 34 C104 30 124 30 136 34" fill="none" stroke="#C98A56" stroke-width="2.2" stroke-linecap="round" opacity="0.62"/>

    <!-- Bell-bottomed vintage hammered copper kettle body -->
    <path d="M66 102 C56 118 50 144 54 170 C57 180 78 184 114 184 C150 184 171 180 174 170 C178 144 172 118 162 102 C152 88 136 84 114 84 C92 84 76 88 66 102 Z"
          fill="url(#{{id}}-kettle-copper)" stroke="#52210A" stroke-width="2.6"/>
    <path d="M66 102 C56 118 50 144 54 170 C57 180 78 184 114 184 C150 184 171 180 174 170 C178 144 172 118 162 102 C152 88 136 84 114 84 C92 84 76 88 66 102 Z"
          fill="url(#{{id}}-peen)"/>

    <!-- Rolled base rim & specular light band down left belly -->
    <path d="M55 169 Q114 180 173 169" fill="none" stroke="#5A230A" stroke-width="2.1" opacity="0.72"/>
    <path d="M58 165 Q114 175 170 165" fill="none" stroke="#F6B86C" stroke-width="1.6" opacity="0.48"/>
    <path d="M84 106 C74 126 73 148 80 164" fill="none" stroke="#FFF7DA" stroke-width="7" stroke-linecap="round" opacity="0.56"/>
    <path d="M98 112 C94 128 94 144 98 156" fill="none" stroke="#FFE4A4" stroke-width="3" stroke-linecap="round" opacity="0.34"/>

    <!-- Domed ringed copper lid & brass acorn finial -->
    <ellipse cx="114" cy="94" rx="41" ry="11.5" fill="url(#{{id}}-kettle-lid)" stroke="#52210A" stroke-width="2.2"/>
    <path d="M80 91 C88 73 140 73 148 91" fill="url(#{{id}}-kettle-lid)" stroke="#52210A" stroke-width="2.1"/>
    <ellipse cx="114" cy="75" rx="10" ry="7" fill="url(#{{id}}-kettle-lid)" stroke="#52210A" stroke-width="2"/>
    <ellipse cx="110" cy="72.5" rx="3.4" ry="2.1" fill="#FFF9E0" opacity="0.86"/>
  `;
}

function buildCherryTeapotBody(): string {
  return `
    <defs>
      ${radGrad('{{id}}-porcelain', [[0, '#FFFDF9'], [0.52, '#FAF0DE'], [0.82, '#E4D2B5'], [1, '#C7B08E']], 0.36, 0.34, 0.68)}
      ${radGrad('{{id}}-red-knob', [[0, '#FF8F86'], [0.4, '#D43032'], [1, '#781416']], 0.35, 0.3, 0.68)}
    </defs>

    <!-- Grounding contact shadow on cast-iron hob grate (y=183) -->
    <ellipse cx="114" cy="183" rx="56" ry="7.5" fill="#160B05" opacity="0.4"/>

    <!-- Graceful S-curved porcelain spout (left) -->
    <path d="M62 150 C40 144 31 120 19 102 C16 97 24 91 31 96 C41 104 46 116 66 119 Z"
          fill="url(#{{id}}-porcelain)" stroke="#5E3C26" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M27 104 C36 118 44 132 56 138" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>

    <!-- Ear-shaped scrolled porcelain handle with crimson trim stripe (right) -->
    <path d="M160 104 C194 94 201 144 164 156" fill="none" stroke="#5E3C26" stroke-width="12.5" stroke-linecap="round"/>
    <path d="M160 104 C191 95 198 143 164 156" fill="none" stroke="#F8EDDA" stroke-width="8" stroke-linecap="round"/>
    <path d="M165 104 C189 100 194 140 166 153" fill="none" stroke="#C42C2E" stroke-width="2.2" stroke-linecap="round" opacity="0.86"/>

    <!-- Footed base ring -->
    <ellipse cx="114" cy="179" rx="44" ry="8" fill="#DFCAA8" stroke="#5E3C26" stroke-width="2.1"/>

    <!-- Plump vintage porcelain teapot belly -->
    <path d="M64 104 C48 124 52 162 76 176 C94 184 134 184 152 176 C176 162 180 124 164 104 C152 89 136 86 114 86 C92 86 76 89 64 104 Z"
          fill="url(#{{id}}-porcelain)" stroke="#5E3C26" stroke-width="2.5"/>
    <path d="M74 114 C65 130 66 150 76 164" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>

    <!-- Crimson rim stripe & twin cherry botanical clusters -->
    <path d="M69 102 Q114 112 159 102" fill="none" stroke="#C42C2E" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M76 172 Q114 180 152 172" fill="none" stroke="#C42C2E" stroke-width="2.2" opacity="0.75"/>
    ${cherrySprigMarkup(94, 144, 1.18, -6)}
    ${cherrySprigMarkup(138, 149, 1.04, 10)}

    <!-- Domed porcelain lid & glossy cherry-red finial knob -->
    <path d="M76 96 C86 74 142 74 152 96 Q114 106 76 96 Z" fill="url(#{{id}}-porcelain)" stroke="#5E3C26" stroke-width="2.2"/>
    <path d="M84 91 Q114 82 144 91" fill="none" stroke="#C42C2E" stroke-width="1.8" opacity="0.75"/>
    <circle cx="114" cy="70" r="10.5" fill="url(#{{id}}-red-knob)" stroke="#681416" stroke-width="2"/>
    <ellipse cx="110.5" cy="66.5" rx="3.5" ry="2.2" transform="rotate(-24 110.5 66.5)" fill="#FFC8BE" opacity="0.88"/>
  `;
}

function buildIslandTableBody(): string {
  return `
    <defs>
      ${woodGradients('{{id}}')}
      ${woodGrainPatterns('{{id}}')}
      ${linGrad('{{id}}-top-oak', [[0, '#F4C982'], [0.45, '#DDA155'], [1, '#BA7B36']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-apron-oak', [[0, '#9E6126'], [0.34, '#C48440'], [1, '#965A22']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-leg-front', [[0, '#8E5420'], [0.24, '#DA9C54'], [0.52, '#EBB46B'], [0.82, '#B67634'], [1, '#784418']], 0, 0, 1, 0)}
      ${linGrad('{{id}}-leg-back', [[0, '#5A3212'], [0.5, '#7E4A20'], [1, '#4A280E']], 0, 0, 1, 0)}
    </defs>

    <!-- Grounding ambient shadows pooled beneath all 4 farmhouse legs -->
    <ellipse cx="136" cy="184" rx="28" ry="6.5" fill="#2A140A" opacity="0.4"/>
    <ellipse cx="424" cy="184" rx="28" ry="6.5" fill="#2A140A" opacity="0.4"/>
    <ellipse cx="64" cy="213" rx="34" ry="8" fill="#2A140A" opacity="0.44"/>
    <ellipse cx="496" cy="213" rx="34" ry="8" fill="#2A140A" opacity="0.44"/>

    <!-- Back chamfered square legs (receding perspective depth, y=184 -> room y=720) -->
    <rect x="122" y="88" width="28" height="96" rx="2.5" fill="url(#{{id}}-leg-back)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    <rect x="410" y="88" width="28" height="96" rx="2.5" fill="url(#{{id}}-leg-back)" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>

    <!-- Deep recessed wooden apron & rustic center drawer seam -->
    <rect x="66" y="48" width="428" height="44" rx="3" fill="url(#{{id}}-apron-oak)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
    <rect x="66" y="48" width="428" height="44" rx="3" fill="url(#{{id}}-wg-h)" opacity="0.44"/>
    <rect x="67" y="49" width="426" height="10" fill="#2C1508" opacity="0.34"/>
    <rect x="92" y="61" width="376" height="22" rx="2" fill="none" stroke="#6E3E16" stroke-width="1.35" opacity="0.65"/>
    <line x1="94" y1="84" x2="466" y2="84" stroke="#EAB872" stroke-width="1.2" opacity="0.42"/>

    <!-- Front chunky chamfered square farmhouse legs (y=214 -> room y=748) -->
    <g id="{{id}}-front-legs">
      <rect x="46" y="48" width="36" height="166" rx="3" fill="url(#{{id}}-leg-front)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="46" y="48" width="36" height="166" rx="3" fill="url(#{{id}}-wg-v)" opacity="0.45"/>
      <line x1="55" y1="56" x2="55" y2="208" stroke="#FFE7B4" stroke-width="1.5" opacity="0.5"/>
      <line x1="73" y1="56" x2="73" y2="208" stroke="#6E3C14" stroke-width="1.4" opacity="0.55"/>

      <rect x="478" y="48" width="36" height="166" rx="3" fill="url(#{{id}}-leg-front)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
      <rect x="478" y="48" width="36" height="166" rx="3" fill="url(#{{id}}-wg-v)" opacity="0.45"/>
      <line x1="487" y1="56" x2="487" y2="208" stroke="#FFE7B4" stroke-width="1.5" opacity="0.5"/>
      <line x1="505" y1="56" x2="505" y2="208" stroke="#6E3C14" stroke-width="1.4" opacity="0.55"/>
    </g>

    <!-- Thick weathered honey-oak plank butcher-block top (surface y=10..42 -> room y=557..587) -->
    <polygon points="28,10 532,10 554,42 6,42" fill="url(#{{id}}-top-oak)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2" stroke-linejoin="round"/>
    <polygon points="28,10 532,10 554,42 6,42" fill="url(#{{id}}-wg-h)" opacity="0.34"/>
    <line x1="21" y1="20" x2="539" y2="20" stroke="#854E1E" stroke-width="1.2" opacity="0.5"/>
    <line x1="14" y1="31" x2="546" y2="31" stroke="#854E1E" stroke-width="1.2" opacity="0.52"/>
    <line x1="30" y1="13" x2="530" y2="13" stroke="#FFF2C8" stroke-width="1.8" opacity="0.65"/>

    <!-- Beveled thick front tabletop edge -->
    <rect x="6" y="42" width="548" height="14" rx="3" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
    <rect x="6" y="42" width="548" height="14" rx="3" fill="url(#{{id}}-wg-h)" opacity="0.44"/>
    <line x1="10" y1="45" x2="550" y2="45" stroke="#FFE9B2" stroke-width="1.7" opacity="0.66"/>
  `;
}

function buildTeaTowelBody(variant: 'blue' | 'gingham'): string {
  const isBlue = variant === 'blue';
  return `
    <defs>
      ${linGrad('{{id}}-linen-top', [[0, '#FFFDF8'], [1, '#F2E7D3']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-linen-hang', [[0, '#E4D5BC'], [0.24, '#FFFDF7'], [0.52, '#E9DCC6'], [0.76, '#FAF3E4'], [1, '#D4C0A2']], 0, 0, 1, 0)}
      <pattern id="{{id}}-gingham-top" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#FCF4E8"/>
        <rect width="7" height="14" fill="#D24E52" opacity="0.46"/>
        <rect width="14" height="7" fill="#D24E52" opacity="0.46"/>
        <rect width="7" height="7" fill="#B2282C" opacity="0.52"/>
      </pattern>
      <pattern id="{{id}}-gingham-hang" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#FCF4E8"/>
        <rect width="8" height="16" fill="#D24E52" opacity="0.48"/>
        <rect width="16" height="8" fill="#D24E52" opacity="0.48"/>
        <rect width="8" height="8" fill="#B2282C" opacity="0.54"/>
      </pattern>
      ${linGrad('{{id}}-fold-shade', [[0, '#3C1E10', 0.2], [0.22, '#3C1E10', 0], [0.46, '#3C1E10', 0.16], [0.68, '#3C1E10', 0], [1, '#3C1E10', 0.24]], 0, 0, 1, 0)}
    </defs>

    <!-- Soft shadow cast by draped towel onto island tabletop & wooden apron -->
    <path d="M40 44 L154 44 L164 196 C126 202 82 200 44 194 Z" fill="#2A140A" opacity="0.24"/>

    <!-- Top folded linen portion resting flat across the oak island depth (y=10..42) -->
    <path d="M16 11 L114 11 C124 22 136 33 146 43 L38 43 C30 32 22 22 16 11 Z"
          fill="${isBlue ? 'url(#{{id}}-linen-top)' : 'url(#{{id}}-gingham-top)'}"
          stroke="${isBlue ? '#6B5A46' : '#742428'}" stroke-width="2" stroke-linejoin="round"/>
    ${
      isBlue
        ? `
      <path d="M56 12 L78 42" stroke="#5373A8" stroke-width="5" opacity="0.82"/>
      <path d="M68 12 L90 42" stroke="#5373A8" stroke-width="2.2" opacity="0.72"/>
      <path d="M104 12 L134 42" stroke="#5373A8" stroke-width="3.2" opacity="0.74"/>`
        : ''
    }

    <!-- Draped hanging front panel with gentle vertical fabric ripples & scalloped bottom hem -->
    <path d="M38 43 L146 43 C151 94 156 144 158 190 C138 196 118 191 98 195 C78 199 60 192 44 190 C42 142 40 92 38 43 Z"
          fill="${isBlue ? 'url(#{{id}}-linen-hang)' : 'url(#{{id}}-gingham-hang)'}"
          stroke="${isBlue ? '#6B5A46' : '#742428'}" stroke-width="2" stroke-linejoin="round"/>

    ${
      isBlue
        ? `
      <path d="M78 44 C81 94 84 144 86 194" fill="none" stroke="#4D6EA4" stroke-width="5.2" opacity="0.86"/>
      <path d="M90 44 C93 94 96 144 98 194" fill="none" stroke="#4D6EA4" stroke-width="2.3" opacity="0.78"/>
      <path d="M134 44 C138 94 142 144 145 191" fill="none" stroke="#4D6EA4" stroke-width="3.2" opacity="0.76"/>
      <path d="M43 166 C76 172 118 171 157 165" fill="none" stroke="#4D6EA4" stroke-width="4.8" opacity="0.85"/>
      <path d="M43 176 C76 182 118 181 157 175" fill="none" stroke="#4D6EA4" stroke-width="2.2" opacity="0.76"/>`
        : ''
    }

    <path d="M38 43 L146 43 C151 94 156 144 158 190 C138 196 118 191 98 195 C78 199 60 192 44 190 C42 142 40 92 38 43 Z"
          fill="url(#{{id}}-fold-shade)"/>
    <line x1="40" y1="44" x2="145" y2="44" stroke="#FFFFFF" stroke-width="2.4" opacity="0.68"/>
    <line x1="41" y1="48" x2="146" y2="48" stroke="#4B2B14" stroke-width="1.6" opacity="0.22"/>
    <path d="M46 184 C78 190 120 189 155 184" fill="none" stroke="${isBlue ? '#8E7B64' : '#8A3034'}" stroke-width="1.1" stroke-dasharray="3,2.5" opacity="0.65"/>
  `;
}

/**
 * Plump hand-drawn sunlit lemon with realistic pointed citrus tips (umbos).
 */
function plumpLemonMarkup(cx: number, cy: number, rx: number, ry: number, rot: number, gradId: string): string {
  const tipL = round2(-rx - 4.5);
  const tipR = round2(rx + 4.5);
  return `
    <g transform="translate(${round2(cx)} ${round2(cy)}) rotate(${round2(rot)})">
      <path d="M${tipL} 0 C${round2(-rx * 0.85)} ${round2(-ry * 0.85)} ${round2(-rx * 0.35)} ${round2(-ry)} 0 ${round2(-ry)}
               C${round2(rx * 0.35)} ${round2(-ry)} ${round2(rx * 0.85)} ${round2(-ry * 0.85)} ${tipR} 0
               C${round2(rx * 0.85)} ${round2(ry * 0.85)} ${round2(rx * 0.35)} ${round2(ry)} 0 ${round2(ry)}
               C${round2(-rx * 0.35)} ${round2(ry)} ${round2(-rx * 0.85)} ${round2(ry * 0.85)} ${tipL} 0 Z"
            fill="url(#${gradId})" stroke="#8C620E" stroke-width="2.1" stroke-linejoin="round"/>
      <ellipse cx="${round2(-rx * 0.24)}" cy="${round2(-ry * 0.34)}" rx="${round2(rx * 0.42)}" ry="${round2(ry * 0.22)}"
               transform="rotate(-12 ${round2(-rx * 0.24)} ${round2(-ry * 0.34)})"
               fill="#FFFBD0" opacity="0.72"/>
      <circle cx="${round2(rx * 0.26)}" cy="${round2(ry * 0.14)}" r="1.2" fill="#B88212" opacity="0.4"/>
      <circle cx="${round2(rx * 0.42)}" cy="${round2(-ry * 0.06)}" r="1.1" fill="#B88212" opacity="0.38"/>
      <circle cx="${round2(-rx * 0.18)}" cy="${round2(ry * 0.28)}" r="1.1" fill="#B88212" opacity="0.38"/>
    </g>`;
}

function buildLemonBowlBody(): string {
  return `
    <defs>
      ${radGrad('{{id}}-lemon', [[0, '#FFF8B4'], [0.34, '#FCE044'], [0.74, '#E8B21C'], [1, '#BA7C0E']], 0.34, 0.28, 0.68)}
      ${radGrad('{{id}}-bowl', [[0, '#FFFDF8'], [0.52, '#F4E8D4'], [0.84, '#DCC7A8'], [1, '#BEA482']], 0.38, 0.24, 0.74)}
      ${linGrad('{{id}}-bowl-in', [[0, '#C7B090'], [1, '#998265']], 0, 0, 0, 1)}
    </defs>

    <!-- Grounding contact shadow on foreground oak island (y=142) -->
    <ellipse cx="110" cy="142" rx="64" ry="8.5" fill="#2A140A" opacity="0.36"/>

    <!-- Shaded stoneware bowl interior cavity -->
    <ellipse cx="110" cy="68" rx="82" ry="18" fill="url(#{{id}}-bowl-in)" stroke="#5E4028" stroke-width="2"/>

    <!-- Lush fanned emerald citrus leaves clearly visible flanking left & right rim like 07-Kitchen.png -->
    <g transform="translate(34 48) rotate(-42) scale(1.16)">${pointedLeafMarkup(32, 15, '#78A335', '#3A5218')}</g>
    <g transform="translate(48 38) rotate(-18) scale(1.06)">${pointedLeafMarkup(30, 14, '#9AC046', '#3A5218')}</g>
    <g transform="translate(186 48) rotate(42) scale(1.16)">${pointedLeafMarkup(32, 15, '#78A335', '#3A5218')}</g>
    <g transform="translate(172 38) rotate(18) scale(1.06)">${pointedLeafMarkup(30, 14, '#9AC046', '#3A5218')}</g>
    <g transform="translate(94 24) rotate(-22) scale(0.92)">${pointedLeafMarkup(26, 12.5, '#A6C84C', '#3A5218')}</g>
    <g transform="translate(132 26) rotate(24) scale(0.9)">${pointedLeafMarkup(25, 12, '#6A922E', '#3A5218')}</g>

    <!-- Four plump sunlit lemons nestled generously inside the bowl -->
    ${plumpLemonMarkup(112, 42, 30, 21, -5, '{{id}}-lemon')}
    ${plumpLemonMarkup(74, 58, 31, 21, -18, '{{id}}-lemon')}
    ${plumpLemonMarkup(146, 60, 31, 21, 16, '{{id}}-lemon')}
    ${plumpLemonMarkup(109, 68, 32, 22, 3, '{{id}}-lemon')}

    <!-- Footed base ring -->
    <ellipse cx="110" cy="138" rx="45" ry="9" fill="#D9C3A2" stroke="#5E4028" stroke-width="2.1"/>

    <!-- Deep round Delft blue-and-cream stoneware bowl exterior -->
    <path d="M28 68 C31 114 60 138 110 138 C160 138 189 114 192 68 Q110 86 28 68 Z"
          fill="url(#{{id}}-bowl)" stroke="#5E4028" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M29 70 Q110 88 191 70" fill="none" stroke="#4468A4" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M44 82 C46 102 58 118 72 126" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round" opacity="0.62"/>
    ${delftBotanicalSprig(110, 108, 1.04, 0)}
    ${delftBotanicalSprig(62, 100, 0.78, -22)}
    ${delftBotanicalSprig(158, 100, 0.78, 22)}
  `;
}

function buildLatticePieBody(): string {
  const scallops: string[] = [];
  const count = 24;
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    const cx = round2(110 + Math.cos(a) * 79);
    const cy = round2(67 + Math.sin(a) * 32);
    const rot = round2((a * 180) / Math.PI + 90);
    scallops.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="11.2" ry="8" transform="rotate(${rot} ${cx} ${cy})" fill="url(#{{id}}-crust)" stroke="#753E12" stroke-width="1.7"/>`,
    );
  }

  const cherries: ReadonlyArray<readonly [number, number]> = [
    [76, 62], [96, 54], [116, 52], [136, 56], [150, 66],
    [66, 74], [88, 72], [110, 69], [132, 72], [152, 76],
    [82, 84], [104, 83], [126, 84], [142, 82],
  ];
  const cherryDots = cherries
    .map(
      ([cx, cy]) =>
        `<circle cx="${cx}" cy="${cy}" r="7.5" fill="#9A161E"/><circle cx="${cx - 2}" cy="${cy - 2}" r="2.2" fill="#F28A88" opacity="0.68"/>`,
    )
    .join('');

  const dishRibs: string[] = [];
  for (let rx = 46; rx <= 174; rx += 11.5) {
    const dx = (rx - 110) * 0.14;
    dishRibs.push(
      `<path d="M${round2(rx)} 84 Q${round2(rx + dx)} 108 ${round2(rx + dx * 1.4)} 124" fill="none" stroke="#B69F7E" stroke-width="1.35" opacity="0.72"/>`,
    );
  }

  return `
    <defs>
      ${radGrad('{{id}}-filling', [[0, '#B81C26'], [0.58, '#871018'], [1, '#58080E']], 0.45, 0.42, 0.62)}
      ${linGrad('{{id}}-crust', [[0, '#FCE094'], [0.45, '#DF9F46'], [1, '#A8621E']], 0, 0, 0, 1)}
      ${linGrad('{{id}}-lattice-a', [[0, '#FCE29B'], [0.52, '#DD9C42'], [1, '#AC6720']], 0, 0, 1, 1)}
      ${linGrad('{{id}}-lattice-b', [[0, '#F7D480'], [0.52, '#D08D36'], [1, '#9B591A']], 1, 0, 0, 1)}
      ${linGrad('{{id}}-dish', [[0, '#D4C0A2'], [0.28, '#FFFDF7'], [0.68, '#F0E3CC'], [1, '#C2AA8A']], 0, 0, 1, 0)}
      <clipPath id="{{id}}-pie-well-clip">
        <ellipse cx="110" cy="67" rx="76" ry="30"/>
      </clipPath>
    </defs>

    <!-- Soft shadow beneath wrought-iron cooling rack (resting solidly on foreground island y=142) -->
    <ellipse cx="110" cy="143" rx="94" ry="8" fill="#2A140A" opacity="0.34"/>

    <!-- Dark wrought-iron rectangular wire cooling rack with corner feet -->
    <g id="{{id}}-cooling-rack">
      <polygon points="28,118 192,118 206,142 14,142" fill="#2A2422" opacity="0.14"/>
      <path d="M16 142 L16 146 M204 142 L204 146" stroke="#2F2928" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="25" y1="124" x2="195" y2="124" stroke="#3C3432" stroke-width="1.8"/>
      <line x1="21" y1="130" x2="199" y2="130" stroke="#3C3432" stroke-width="1.8"/>
      <line x1="18" y1="136" x2="202" y2="136" stroke="#3C3432" stroke-width="1.8"/>
      ${[42, 66, 90, 110, 130, 154, 178]
        .map((x) => {
          const bot = round2(110 + (x - 110) * 1.12);
          return `<line x1="${x}" y1="118" x2="${bot}" y2="142" stroke="#3C3432" stroke-width="1.7"/>`;
        })
        .join('')}
      <polygon points="28,118 192,118 206,142 14,142" fill="none" stroke="#2A2322" stroke-width="2.8" stroke-linejoin="round"/>
    </g>

    <!-- Fluted cream stoneware pie dish resting squarely on the rack -->
    <path d="M36 74 L47 124 C66 135 154 135 173 124 L184 74 Z"
          fill="url(#{{id}}-dish)" stroke="#624732" stroke-width="2.2" stroke-linejoin="round"/>
    ${dishRibs.join('')}
    <path d="M39 78 Q110 100 181 78 L179 88 Q110 109 41 88 Z" fill="#5A3014" opacity="0.22"/>

    <!-- Bubbling ruby cherry filling & over/under woven golden pastry lattice -->
    <ellipse cx="110" cy="67" rx="77" ry="31" fill="url(#{{id}}-filling)" stroke="#621016" stroke-width="1.8"/>
    <g clip-path="url(#{{id}}-pie-well-clip)">
      ${cherryDots}
      ${[-44, -14, 16, 46]
        .map(
          (dx) => `
        <path d="M${56 + dx} 104 L${116 + dx} 28" stroke="#4D1A08" stroke-width="14.5" opacity="0.24"/>
        <path d="M${54 + dx} 102 L${114 + dx} 26" stroke="url(#{{id}}-lattice-a)" stroke-width="11.5"/>
        <path d="M${50 + dx} 100 L${110 + dx} 24" stroke="#FFF2C4" stroke-width="2" opacity="0.55"/>`,
        )
        .join('')}
      ${[-44, -14, 16, 46]
        .map(
          (dx) => `
        <path d="M${54 + dx} 30 L${116 + dx} 106" stroke="#4D1A08" stroke-width="14" opacity="0.24"/>
        <path d="M${54 + dx} 28 L${114 + dx} 104" stroke="url(#{{id}}-lattice-b)" stroke-width="11.5"/>
        <path d="M${57 + dx} 26 L${117 + dx} 102" stroke="#FFF2C4" stroke-width="1.8" opacity="0.5"/>`,
        )
        .join('')}
      ${[
        [82, 66], [112, 66], [142, 66], [97, 48], [127, 48], [97, 84], [127, 84],
      ]
        .map(
          ([ox, oy]) =>
            `<path d="M${ox - 10} ${oy + 12} L${ox + 10} ${oy - 12}" stroke="url(#{{id}}-lattice-a)" stroke-width="11.5" stroke-linecap="butt"/>
             <path d="M${ox - 10} ${oy + 12} L${ox + 10} ${oy - 12}" stroke="#FFF2C4" stroke-width="1.8" opacity="0.52"/>`,
        )
        .join('')}
    </g>

    <!-- Hand-pinched scalloped golden-toasted pastry crust rim -->
    <g id="{{id}}-pastry-crust">
      ${scallops.join('')}
      <ellipse cx="110" cy="67" rx="79" ry="32" fill="none" stroke="#FFF2C6" stroke-width="2" opacity="0.34"/>
    </g>
  `;
}

// ============================================================================
// Kitchen Asset Definitions (17 exact contract IDs)
// ============================================================================

const kitchenShell: SvgAssetDef = {
  id: 'kitchen-shell',
  name: 'Kitchen shell',
  ariaLabel: 'Cottage kitchen shell with arched sunlit garden window, floating oak shelves and four hanging hammered copper pans',
  viewBox: '0 0 1000 800',
  anchor: { x: 500, y: 400 },
  group: 'room-shell',
  body: buildKitchenShellBody(),
};

const kitchenOverlay: SvgAssetDef = {
  id: 'kitchen-frame-overlay',
  name: 'Kitchen carved oak frame',
  ariaLabel: 'Carved honey-oak storybook frame with central hanging corbel',
  viewBox: '0 0 1000 800',
  anchor: { x: 500, y: 400 },
  group: 'room-support',
  body: buildKitchenFrameOverlayBody(),
};

const kitchenWallBlue: SvgAssetDef = {
  id: 'kitchen-wall-blue',
  name: 'Farmhouse blue plaster',
  ariaLabel: 'Mottled dusty farmhouse-blue plaster kitchen wall with soft sunlit shafts',
  viewBox: '0 0 912 572',
  anchor: { x: 456, y: 286 },
  group: 'room-support',
  body: buildKitchenWallBlueBody(),
};

const kitchenWallPinkTile: SvgAssetDef = {
  id: 'kitchen-wall-pink-tile',
  name: 'Blush rose ceramic tile',
  ariaLabel: 'Hand-glazed antique blush-rose ceramic square kitchen wall tiles with warm afternoon sunlight',
  viewBox: '0 0 912 572',
  anchor: { x: 456, y: 286 },
  group: 'room-support',
  body: buildKitchenWallPinkTileBody(),
};

const kitchenFloorOak: SvgAssetDef = {
  id: 'kitchen-floor-oak',
  name: 'Warm oak floorboards',
  ariaLabel: 'Warm sunlit honey-oak kitchen floorboards with afternoon sunlight pools',
  viewBox: '0 0 912 164',
  anchor: { x: 456, y: 82 },
  group: 'room-support',
  body: buildKitchenFloorBody('oak'),
};

const kitchenFloorPale: SvgAssetDef = {
  id: 'kitchen-floor-pale',
  name: 'Sunlit pine floorboards',
  ariaLabel: 'Pale sunlit pine cottage kitchen floorboards with golden sunlight pools',
  viewBox: '0 0 912 164',
  anchor: { x: 456, y: 82 },
  group: 'room-support',
  body: buildKitchenFloorBody('pale'),
};

const kitchenCabinetsSage: SvgAssetDef = {
  id: 'kitchen-cabinets-sage',
  name: 'Sage shaker cabinets',
  ariaLabel: 'Sage-green farmhouse cabinets with marble counter, lush windowsill herbs and Delft daisy pitcher',
  viewBox: '0 0 1000 800',
  anchor: { x: 500, y: 400 },
  group: 'room-support',
  body: buildKitchenCabinetsBody('sage'),
};

const kitchenCabinetsCream: SvgAssetDef = {
  id: 'kitchen-cabinets-cream',
  name: 'Buttercream shaker cabinets',
  ariaLabel: 'Buttercream farmhouse cabinets with gathered red gingham curtains, cherry jars and cherry daisy pitcher',
  viewBox: '0 0 1000 800',
  anchor: { x: 500, y: 400 },
  group: 'room-support',
  body: buildKitchenCabinetsBody('cream'),
};

const kitchenCookerA: SvgAssetDef = {
  id: 'kitchen-cooker-a',
  name: 'Cream range',
  ariaLabel: 'Navy-framed farmhouse range cooker with cream enamel double oven doors, brass hinges and cast-iron hob',
  viewBox: '0 0 336 254',
  anchor: { x: 168, y: 252 },
  group: 'room-pair',
  body: buildRangeCookerBody('cream'),
};

const kitchenCookerB: SvgAssetDef = {
  id: 'kitchen-cooker-b',
  name: 'Cherry range',
  ariaLabel: 'Cherry-red farmhouse range cooker with crimson enamel double oven doors, brass hinges and cast-iron hob',
  viewBox: '0 0 336 254',
  anchor: { x: 168, y: 252 },
  group: 'room-pair',
  body: buildRangeCookerBody('cherry'),
};

const kitchenHobA: SvgAssetDef = {
  id: 'kitchen-hob-a',
  name: 'Copper kettle',
  ariaLabel: 'Vintage hammered copper stovetop kettle with arched walnut grip handle',
  viewBox: '0 0 220 192',
  anchor: { x: 114, y: 183 },
  group: 'room-pair',
  body: buildCopperKettleBody(),
};

const kitchenHobB: SvgAssetDef = {
  id: 'kitchen-hob-b',
  name: 'Cherry teapot',
  ariaLabel: 'Cream porcelain vintage teapot painted with crimson cherry sprigs and cherry-red lid finial',
  viewBox: '0 0 220 192',
  anchor: { x: 114, y: 183 },
  group: 'room-pair',
  body: buildCherryTeapotBody(),
};

const kitchenIslandA: SvgAssetDef = {
  id: 'kitchen-island-a',
  name: 'Lemon bowl',
  ariaLabel: 'Delft blue-and-cream floral stoneware bowl filled with bright sunlit lemons and citrus leaves',
  viewBox: '0 0 220 158',
  anchor: { x: 110, y: 142 },
  subAnchorKey: 'lemon',
  group: 'room-pair',
  body: buildLemonBowlBody(),
};

const kitchenIslandB: SvgAssetDef = {
  id: 'kitchen-island-b',
  name: 'Lattice pie',
  ariaLabel: 'Golden-brown woven lattice cherry pie in a fluted cream ceramic dish on a wrought-iron cooling rack',
  viewBox: '0 0 220 158',
  anchor: { x: 110, y: 142 },
  subAnchorKey: 'pie',
  group: 'room-pair',
  body: buildLatticePieBody(),
};

const kitchenIslandTable: SvgAssetDef = {
  id: 'kitchen-island-table',
  name: 'Farmhouse oak island',
  ariaLabel: 'Chunky foreground honey-oak farmhouse kitchen island table with chamfered square legs',
  viewBox: '0 0 560 218',
  anchor: { x: 280, y: 214 },
  group: 'room-support',
  body: buildIslandTableBody(),
};

const kitchenTowelBlue: SvgAssetDef = {
  id: 'kitchen-towel-blue',
  name: 'Blue striped tea towel',
  ariaLabel: 'Folded cream linen kitchen tea towel with woven blue stripes draped naturally over the oak island',
  viewBox: '0 0 180 206',
  anchor: { x: 90, y: 18 },
  group: 'room-support',
  body: buildTeaTowelBody('blue'),
};

const kitchenTowelGingham: SvgAssetDef = {
  id: 'kitchen-towel-gingham',
  name: 'Cherry gingham tea towel',
  ariaLabel: 'Red and cream gingham checked kitchen tea towel draped naturally over the oak island',
  viewBox: '0 0 180 206',
  anchor: { x: 90, y: 18 },
  group: 'room-support',
  body: buildTeaTowelBody('gingham'),
};

export const kitchenArt: RoomArtDefinition = {
  roomId: 'kitchen',
  name: 'Kitchen',
  storey: 3,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['Lemon Drizzle', 'Cherry Pie'],
  shell: kitchenShell,
  shellOverlay: kitchenOverlay,
  supportingAssets: [
    kitchenOverlay,
    kitchenWallBlue,
    kitchenWallPinkTile,
    kitchenFloorOak,
    kitchenFloorPale,
    kitchenCabinetsSage,
    kitchenCabinetsCream,
    kitchenIslandTable,
    kitchenTowelBlue,
    kitchenTowelGingham,
  ],
  pairAssets: [
    kitchenCookerA,
    kitchenCookerB,
    kitchenHobA,
    kitchenHobB,
    kitchenIslandA,
    kitchenIslandB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wall finish',
      slotType: 'wallpaper',
      x: 44,
      y: 48,
      width: 912,
      height: 572,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 430, y: 126 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 44,
      y: 596,
      width: 912,
      height: 164,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 856, y: 704 },
    },
    {
      slotId: 'cabinets',
      label: 'Cabinets & pantry',
      slotType: 'furniture',
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      zIndex: 42,
      editable: true,
      hotspot: { x: 180, y: 540 },
    },
    {
      slotId: 'cooker',
      label: 'Range cooker',
      slotType: 'furniture',
      x: 540,
      y: 412,
      width: 334,
      height: 254,
      zIndex: 50,
      editable: true,
      hotspot: { x: 707, y: 540 },
    },
    {
      slotId: 'hob',
      label: 'Kettle or teapot',
      slotType: 'tabletop',
      x: 572,
      y: 310,
      width: 158,
      height: 136,
      zIndex: 54,
      editable: true,
      acceptsSharedTypes: ['tabletop'],
      hotspot: { x: 651, y: 378 },
    },
    {
      slotId: 'island-base',
      label: 'Kitchen island',
      slotType: 'feature',
      x: 148,
      y: 548,
      width: 530,
      height: 204,
      zIndex: 58,
      editable: false,
    },
    {
      slotId: 'towel',
      label: 'Tea towel',
      slotType: 'curtain',
      x: 472,
      y: 549,
      width: 162,
      height: 186,
      zIndex: 66,
      editable: true,
      hotspot: { x: 556, y: 638 },
    },
    {
      slotId: 'island',
      label: 'Island centrepiece',
      slotType: 'tabletop',
      x: 242,
      y: 458,
      width: 174,
      height: 128,
      zIndex: 72,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'plant'],
      hotspot: { x: 342, y: 526 },
      subAnchors: {
        lemon: { x: 242, y: 458, width: 174, height: 128, zIndex: 72 },
        pie: { x: 348, y: 476, width: 204, height: 122, zIndex: 72 },
      },
    },
  ],
  catalogueItems: [
    {
      assetId: 'kitchen-cooker-a',
      slotId: 'cooker',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      stripOrder: 1,
    },
    {
      assetId: 'kitchen-cooker-b',
      slotId: 'cooker',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      stripOrder: 2,
    },
    {
      assetId: 'kitchen-hob-a',
      slotId: 'hob',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
      stripOrder: 3,
    },
    {
      assetId: 'kitchen-hob-b',
      slotId: 'hob',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'English Country Cottage'],
      stripOrder: 4,
    },
    {
      assetId: 'kitchen-island-a',
      slotId: 'island',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
      stripOrder: 5,
    },
    {
      assetId: 'kitchen-island-b',
      slotId: 'island',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
      stripOrder: 6,
    },
    {
      assetId: 'kitchen-wall-blue',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-wall-pink-tile',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Special',
      starter: false,
      crossRoomCompatible: true,
      collections: ['Strawberry Garden', 'Candy Kingdom'],
    },
    {
      assetId: 'kitchen-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-floor-pale',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: false,
      crossRoomCompatible: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-cabinets-sage',
      slotId: 'cabinets',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
    },
    {
      assetId: 'kitchen-cabinets-cream',
      slotId: 'cabinets',
      slotType: 'furniture',
      category: 'furniture',
      tier: 'Special',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage'],
    },
    {
      assetId: 'kitchen-towel-blue',
      slotId: 'towel',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
    },
    {
      assetId: 'kitchen-towel-gingham',
      slotId: 'towel',
      slotType: 'curtain',
      category: 'curtains',
      tier: 'Standard',
      starter: false,
      collections: ['Strawberry Garden', 'English Country Cottage'],
    },
  ],
  lookA: {
    wallpaper: 'kitchen-wall-blue',
    floor: 'kitchen-floor-oak',
    cabinets: 'kitchen-cabinets-sage',
    cooker: 'kitchen-cooker-a',
    hob: 'kitchen-hob-a',
    'island-base': 'kitchen-island-table',
    towel: 'kitchen-towel-blue',
    island: 'kitchen-island-a',
  },
  lookB: {
    wallpaper: 'kitchen-wall-pink-tile',
    floor: 'kitchen-floor-pale',
    cabinets: 'kitchen-cabinets-cream',
    cooker: 'kitchen-cooker-b',
    hob: 'kitchen-hob-b',
    'island-base': 'kitchen-island-table',
    towel: 'kitchen-towel-gingham',
    island: 'kitchen-island-b',
  },
  starterLayout: {
    wallpaper: 'kitchen-wall-blue',
    floor: 'kitchen-floor-oak',
    cabinets: 'kitchen-cabinets-sage',
    cooker: 'kitchen-cooker-a',
    hob: 'kitchen-hob-a',
    'island-base': 'kitchen-island-table',
    towel: 'kitchen-towel-blue',
    island: 'kitchen-island-a',
  },
};
