import type { SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  handDrawnStarPath,
  linGrad,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  sparkleGlintPath,
  woodGradients,
} from '../storybook';

/**
 * Shared faceted five-point hammered brass star with bone-coloured specular
 * catchlights and warm sepia ink contour, matching the top-of-card medallions
 * and inline point stars across Boards 01–06.
 */
function facetedBrassStarMarkup(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  prefix: string,
  strokeWidth = 2,
): string {
  const outerPts: Array<[number, number]> = [];
  const innerPts: Array<[number, number]> = [];
  for (let i = 0; i < 5; i += 1) {
    const aOut = ((-90 + i * 72) * Math.PI) / 180;
    const aIn = ((-54 + i * 72) * Math.PI) / 180;
    outerPts.push([round2(cx + Math.cos(aOut) * rOuter), round2(cy + Math.sin(aOut) * rOuter)]);
    innerPts.push([round2(cx + Math.cos(aIn) * rInner), round2(cy + Math.sin(aIn) * rInner)]);
  }

  const facets: string[] = [];
  for (let i = 0; i < 5; i += 1) {
    const [ox, oy] = outerPts[i]!;
    const [ixR, iyR] = innerPts[i]!;
    const [ixL, iyL] = innerPts[(i + 4) % 5]!;
    // Left half-facet (brighter bone-gold on upper-left slopes)
    const leftFill = i === 0 || i === 4 ? '#FFF9D4' : i === 1 ? '#FBE07A' : '#E7AB32';
    // Right half-facet (richer hammered honey-bronze on lower-right slopes)
    const rightFill = i === 0 ? '#F2C34C' : i === 4 ? '#E2A42C' : i === 1 ? '#CE891E' : '#B57016';
    facets.push(
      `<polygon points="${cx},${cy} ${ox},${oy} ${ixL},${iyL}" fill="${leftFill}" opacity="0.88"/>`,
      `<polygon points="${cx},${cy} ${ox},${oy} ${ixR},${iyR}" fill="${rightFill}" opacity="0.86"/>`,
    );
  }

  const outline = handDrawnStarPath(cx, cy, rOuter, rInner);
  const [topX, topY] = outerPts[0]!;
  const [leftX, leftY] = outerPts[4]!;
  const [leftInX, leftInY] = innerPts[4]!;

  return `
    <path d="${outline}" fill="url(#${prefix}-brass-fill)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="${round2(strokeWidth + 0.6)}" stroke-linejoin="round"/>
    ${facets.join('\n    ')}
    <path d="M${leftX} ${leftY} L${leftInX} ${leftInY} L${topX} ${topY}" fill="none" stroke="#FFFDF2" stroke-width="${round2(Math.max(1.1, strokeWidth * 0.65))}" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
    <path d="${outline}" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
}

/**
 * Shared warm brass gradient set with bone-coloured highlight and deep bronze shadow.
 */
function brassGradDefs(prefix: string): string {
  return [
    radGrad(
      `${prefix}-brass-fill`,
      [
        [0, '#FFFDF2'],
        [0.28, '#FCE488'],
        [0.64, '#E2A634'],
        [0.9, '#B87419'],
        [1, '#8D5210'],
      ],
      0.34,
      0.28,
      0.76,
    ),
    linGrad(
      `${prefix}-brass-h`,
      [
        [0, '#FFFDF2'],
        [0.24, '#FCE282'],
        [0.58, '#DF9F2E'],
        [0.88, '#AE6C17'],
        [1, '#854D10'],
      ],
      0,
      0,
      0,
      1,
    ),
    linGrad(
      `${prefix}-brass-v`,
      [
        [0, '#9A5C14'],
        [0.24, '#E8AE3C'],
        [0.44, '#FFF8CC'],
        [0.72, '#D79526'],
        [1, '#8B5010'],
      ],
      0,
      0,
      1,
      0,
    ),
  ].join('\n    ');
}

/**
 * Shared olive-sage botanical sprig (4 veined leaves on a curved woody stem),
 * matching the signature sprigs across Boards 01–06.
 */
function ribbonSprigMarkup(cx: number, cy: number, flipX: boolean, scale = 1): string {
  const sx = flipX ? -scale : scale;
  return `
    <g transform="translate(${cx} ${cy}) scale(${sx} ${scale})">
      <path d="M0 10 C12 2 26 -4 44 -7" fill="none" stroke="#536824" stroke-width="2" stroke-linecap="round"/>
      <g transform="translate(10 4) rotate(-52) scale(0.74)">${pointedLeafMarkup(24, 12, '#8CA93E', '#43571A')}</g>
      <g transform="translate(20 0) rotate(24) scale(0.72)">${pointedLeafMarkup(23, 11.5, '#7B9834', '#43571A')}</g>
      <g transform="translate(27 -4) rotate(-38) scale(0.7)">${pointedLeafMarkup(22, 11, '#A2BC4C', '#43571A')}</g>
      <g transform="translate(38 -6) rotate(-14) scale(0.68)">${pointedLeafMarkup(22, 10.5, '#96B244', '#43571A')}</g>
      <circle cx="14" cy="-3" r="1.5" fill="#FFF8D2" opacity="0.72"/>
    </g>`;
}

/**
 * Shared storybook cottage emblem used by `interface-app-mark` and `public/icons/icon.svg`.
 * Designed with generous maskable safe-area margins (`r <= 51` from center 64,64) and bold
 * high-contrast silhouette so it remains crisp at 32px favicons as well as 512px icons.
 */
export function buildAppMarkBody(prefix = '{{id}}', fullBleed = false): string {
  const bgShape = fullBleed
    ? `
    <rect x="0" y="0" width="128" height="128" fill="url(#${prefix}-wood-h)"/>
    <rect x="4" y="4" width="120" height="120" rx="22" fill="none" stroke="#FFF4CE" stroke-width="1.6" opacity="0.62"/>
    <rect x="9" y="9" width="110" height="110" rx="19" fill="url(#${prefix}-sky)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>`
    : `
    <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#${prefix}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <rect x="7" y="7" width="114" height="114" rx="25" fill="none" stroke="#FFF4CE" stroke-width="1.5" opacity="0.64"/>
    <rect x="10" y="10" width="108" height="108" rx="22" fill="url(#${prefix}-sky)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>`;

  return `
  <defs>
    ${woodGradients(prefix, 'oak')}
    ${brassGradDefs(prefix)}
    ${radGrad(
      `${prefix}-sky`,
      [
        [0, '#6B72B8'],
        [0.48, '#464A88'],
        [0.86, '#2B2E62'],
        [1, '#1E2048'],
      ],
      0.5,
      0.32,
      0.72,
    )}
    ${linGrad(
      `${prefix}-wall`,
      [
        [0, '#FFF0C6'],
        [0.42, '#F4CF8A'],
        [0.85, '#DA9E52'],
        [1, '#BC7C34'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      `${prefix}-roof`,
      [
        [0, '#6E7BA6'],
        [0.45, '#4C5680'],
        [1, '#313758'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${radGrad(
      `${prefix}-glow`,
      [
        [0, '#FFFDF2'],
        [0.42, '#FFE98E'],
        [0.82, '#F2B938'],
        [1, '#D2881E'],
      ],
      0.5,
      0.45,
      0.62,
    )}
    ${radGrad(
      `${prefix}-halo`,
      [
        [0, '#FFF6BD', 0.42],
        [0.55, '#F6C652', 0.14],
        [1, '#F6C652', 0],
      ],
      0.5,
      0.5,
      0.5,
    )}
    ${linGrad(
      `${prefix}-door`,
      [
        [0, '#638C4D'],
        [0.48, '#456B35'],
        [1, '#2D4A22'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      `${prefix}-chimney`,
      [
        [0, '#DE7E5D'],
        [0.55, '#BA583E'],
        [1, '#8C3825'],
      ],
      0,
      0,
      1,
      0,
    )}
    ${paperToothPattern(`${prefix}-tooth`, '#FFFBF0', '#5A3214', 4103, 0.14, 0.12)}
  </defs>
  <g id="${prefix}-badge" stroke-linecap="round" stroke-linejoin="round">
    ${bgShape}
    <!-- Soft dusk horizon glow behind cottage -->
    <ellipse cx="64" cy="74" rx="44" ry="32" fill="url(#${prefix}-halo)"/>
    <!-- Twilight stars & slim crescent moon tucked comfortably inside 80% maskable safe circle -->
    <g transform="translate(64 65) scale(0.9) translate(-64 -64)">
      <path d="M29 35 A7.2 7.2 0 1 0 38 43.5 A5.6 5.6 0 1 1 29 35 Z" fill="#FFF7CA" stroke="#B68022" stroke-width="0.9"/>
      <path d="${sparkleGlintPath(96, 35, 5)}" fill="#FFF9D2" stroke="#C58B22" stroke-width="0.7"/>
      <path d="${sparkleGlintPath(42, 27, 3.4)}" fill="#FFF8CE" opacity="0.9"/>
      <path d="${sparkleGlintPath(85, 26, 3.2)}" fill="#FFF8CE" opacity="0.88"/>
      <circle cx="25" cy="50" r="1.4" fill="#FFF5C4" opacity="0.78"/>
      <circle cx="102" cy="48" r="1.4" fill="#FFF5C4" opacity="0.78"/>
    </g>
  </g>
  <g id="${prefix}-house-silhouette" transform="translate(64 65) scale(0.9) translate(-64 -64)" stroke-linecap="round" stroke-linejoin="round">
    <!-- Brick chimney with mortar cap -->
    <rect x="82" y="37" width="11" height="23" rx="1.8" fill="url(#${prefix}-chimney)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
    <rect x="80.5" y="35.5" width="14" height="4.2" rx="1.5" fill="#E89A78" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.7"/>
    <!-- Warm plaster & honey-oak cottage walls -->
    <path d="M30 62 L64 34 L98 62 L98 103 L30 103 Z" fill="url(#${prefix}-wall)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.5"/>
    <path d="M30 62 L64 34 L98 62 L98 103 L30 103 Z" fill="url(#${prefix}-tooth)" opacity="0.55"/>
    <!-- Subtle storey stringcourse timber band -->
    <rect x="30" y="72.5" width="68" height="3.8" fill="url(#${prefix}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.3"/>
    <!-- Slate roof with scalloped ridge highlight and oak bargeboards -->
    <path d="M19 64.5 L64 28.5 L109 64.5 L102.5 71 L64 40 L25.5 71 Z" fill="url(#${prefix}-roof)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.5"/>
    <path d="M23 64 L64 31.5 L105 64" fill="none" stroke="#9EAAD0" stroke-width="1.6" opacity="0.78"/>
    <path d="M26.5 69.5 L64 39.5 L101.5 69.5" fill="none" stroke="#F8D892" stroke-width="2" opacity="0.84"/>
    <!-- Glowing arched upper storybook attic window -->
    <path d="M53.5 68.5 L53.5 57.5 C53.5 49 74.5 49 74.5 57.5 L74.5 68.5 Z" fill="url(#${prefix}-glow)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    <line x1="64" y1="51.5" x2="64" y2="68.5" stroke="${STORYBOOK_INK.wood}" stroke-width="1.7"/>
    <line x1="53.5" y1="60.5" x2="74.5" y2="60.5" stroke="${STORYBOOK_INK.wood}" stroke-width="1.5"/>
    <rect x="51.5" y="68" width="25" height="3.2" rx="1.2" fill="url(#${prefix}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.3"/>
    <!-- Ground-floor warm lit mullioned windows -->
    <rect x="35.5" y="80" width="15.5" height="15" rx="2" fill="url(#${prefix}-glow)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
    <line x1="43.25" y1="80" x2="43.25" y2="95" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
    <line x1="35.5" y1="87.5" x2="51" y2="87.5" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
    <rect x="77" y="80" width="15.5" height="15" rx="2" fill="url(#${prefix}-glow)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
    <line x1="84.75" y1="80" x2="84.75" y2="95" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
    <line x1="77" y1="87.5" x2="92.5" y2="87.5" stroke="${STORYBOOK_INK.wood}" stroke-width="1.3"/>
    <!-- Arched forest-green storybook cottage door with tiny lit porthole & brass handle -->
    <path d="M56 103 L56 84 C56 76.5 72 76.5 72 84 L72 103 Z" fill="url(#${prefix}-door)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    <circle cx="64" cy="85.5" r="3.6" fill="url(#${prefix}-glow)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.3"/>
    <circle cx="68.5" cy="94" r="1.8" fill="#FFF7C8" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="0.9"/>
    <!-- Mossy garden tufts & warm stone threshold -->
    <ellipse cx="29" cy="102" rx="10" ry="5.5" fill="#5D843B" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
    <ellipse cx="99" cy="102" rx="10" ry="5.5" fill="#5D843B" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
    <ellipse cx="33" cy="100" rx="5.5" ry="3.2" fill="#84AD4E"/>
    <ellipse cx="95" cy="100" rx="5.5" ry="3.2" fill="#84AD4E"/>
    <circle cx="25" cy="100.5" r="1.8" fill="#F29EB8"/>
    <circle cx="102" cy="100" r="1.8" fill="#C29CEE"/>
    <rect x="52" y="102" width="24" height="4.8" rx="2.4" fill="#EBD8B4" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
    <!-- Sculpted brass crown star above roof peak -->
    ${facetedBrassStarMarkup(64, 23.5, 11, 5, prefix, 1.7)}
  </g>`;
}

export const interfaceAssets: SvgAssetDef[] = [
  // 1. interface-app-mark (also master source for public/icons/icon.svg & PWA PNGs)
  {
    id: 'interface-app-mark',
    name: 'One More Storey app emblem',
    ariaLabel: 'Warm storybook dollhouse emblem with golden sunlit windows and a brass star above the eaves',
    viewBox: '0 0 128 128',
    group: 'interface',
    body: buildAppMarkBody('{{id}}', false),
  },

  // 2. interface-title-ribbon
  {
    id: 'interface-title-ribbon',
    name: 'Storybook parchment title ribbon',
    ariaLabel: 'Curved parchment banner ribbon trimmed in honey gold with botanical leaf sprigs',
    viewBox: '0 0 640 130',
    group: 'interface',
    body: `
  <defs>
    ${linGrad(
      '{{id}}-parchment',
      [
        [0, '#FFFDF5'],
        [0.48, '#FBF0D6'],
        [0.86, '#EED6A8'],
        [1, '#DEC08A'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-tail-l',
      [
        [0, '#E3C288'],
        [0.35, '#F5E1B8'],
        [0.78, '#E6C78E'],
        [1, '#C59A5A'],
      ],
      0,
      0,
      1,
      0,
    )}
    ${linGrad(
      '{{id}}-tail-r',
      [
        [0, '#C59A5A'],
        [0.22, '#E6C78E'],
        [0.65, '#F5E1B8'],
        [1, '#E3C288'],
      ],
      0,
      0,
      1,
      0,
    )}
    ${linGrad(
      '{{id}}-fold',
      [
        [0, '#B58344'],
        [0.55, '#8B5A26'],
        [1, '#683F18'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${paperToothPattern('{{id}}-tooth', '#FFFDF4', '#946B38', 4211, 0.22, 0.14)}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle warm drop shadow beneath ribbon -->
    <g id="{{id}}-shadow" opacity="0.22">
      <path d="M104 33 Q320 5 536 33 L527 107 Q320 77 113 107 Z" fill="#5A2F12"/>
      <path d="M22 47 Q64 36 116 35 L120 100 Q74 104 30 115 L52 81 Z" fill="#5A2F12"/>
      <path d="M618 47 Q576 36 524 35 L520 100 Q566 104 610 115 L588 81 Z" fill="#5A2F12"/>
    </g>

    <!-- Left and right gracefully curled swallowtail ribbon tails -->
    <g id="{{id}}-tails">
      <path d="M18 43 Q64 31 116 30 L119 95 Q74 99 28 111 L51 77 Z"
            fill="url(#{{id}}-tail-l)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.5"/>
      <path d="M18 43 Q64 31 116 30 L119 95 Q74 99 28 111 L51 77 Z"
            fill="url(#{{id}}-tooth)"/>
      <path d="M26 47 Q68 37 110 36" fill="none" stroke="#FFFDF4" stroke-width="1.6" opacity="0.72"/>
      <path d="M36 102 Q74 93 111 90" fill="none" stroke="#B68546" stroke-width="1.3" opacity="0.65"/>

      <path d="M622 43 Q576 31 524 30 L521 95 Q566 99 612 111 L589 77 Z"
            fill="url(#{{id}}-tail-r)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.5"/>
      <path d="M622 43 Q576 31 524 30 L521 95 Q566 99 612 111 L589 77 Z"
            fill="url(#{{id}}-tooth)"/>
      <path d="M614 47 Q572 37 530 36" fill="none" stroke="#FFFDF4" stroke-width="1.6" opacity="0.72"/>
      <path d="M604 102 Q566 93 529 90" fill="none" stroke="#B68546" stroke-width="1.3" opacity="0.65"/>

      <!-- Deep folded ribbon underside triangles -->
      <path d="M103 95 L127 107 L119 72 Z" fill="url(#{{id}}-fold)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <path d="M537 95 L513 107 L521 72 Z" fill="url(#{{id}}-fold)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    </g>

    <!-- Main arched parchment banner body (clean bright interior for overlay title text) -->
    <g id="{{id}}-banner">
      <path d="M96 26 Q320 -2 544 26 L536 99 Q320 70 104 99 Z"
            fill="url(#{{id}}-parchment)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.7"/>
      <path d="M96 26 Q320 -2 544 26 L536 99 Q320 70 104 99 Z"
            fill="url(#{{id}}-tooth)"/>
      <!-- Bone-coloured sunlit top rim highlight -->
      <path d="M104 29 Q320 2 536 29" fill="none" stroke="#FFFDF6" stroke-width="2.4" opacity="0.88"/>
      <!-- Warm shaded lower curl bevel -->
      <path d="M110 95 Q320 67 530 95" fill="none" stroke="#C69C5E" stroke-width="2" opacity="0.58"/>
      <!-- Delicate inner honey-gold framed border -->
      <path d="M110 34 Q320 8 530 34 L523 90 Q320 63 117 90 Z"
            fill="none" stroke="#C99238" stroke-width="1.6" opacity="0.78"/>
      <!-- Subtle central bottom gold scroll dot accent -->
      <circle cx="320" cy="82" r="3" fill="#E6B248" stroke="${STORYBOOK_INK.wood}" stroke-width="1.1"/>
      <path d="M300 82.5 Q310 80 315 82 M325 82 Q330 80 340 82.5" fill="none" stroke="#B6802E" stroke-width="1.3" opacity="0.75"/>
    </g>

    <!-- Olive-sage botanical leaf sprigs tucked cleanly on outer ribbon tails (clear of center title text!) -->
    <g id="{{id}}-leaves">
      ${ribbonSprigMarkup(54, 71, false, 1.08)}
      ${ribbonSprigMarkup(586, 71, true, 1.08)}
    </g>
  </g>`,
  },

  // 3. interface-brass-star
  {
    id: 'interface-brass-star',
    name: 'Carved brass star medallion',
    ariaLabel: 'Gleaming golden five-point brass star mounted in a carved honey-oak medallion',
    viewBox: '0 0 100 100',
    group: 'interface',
    body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${brassGradDefs('{{id}}')}
    ${radGrad(
      '{{id}}-dish',
      [
        [0, '#B87B32'],
        [0.52, '#8F561E'],
        [0.88, '#6B3B12'],
        [1, '#522A0C'],
      ],
      0.42,
      0.38,
      0.66,
    )}
    ${radGrad(
      '{{id}}-ring',
      [
        [0, '#FFF8D0'],
        [0.46, '#F2C062'],
        [0.82, '#C88532'],
        [1, '#8F541A'],
      ],
      0.32,
      0.26,
      0.78,
    )}
  </defs>
  <g id="{{id}}-star" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle warm drop shadow -->
    <circle cx="50" cy="52" r="42" fill="#4A220B" opacity="0.22"/>
    <!-- Carved honey-oak & gilded circular medallion bezel -->
    <circle cx="50" cy="50" r="42" fill="url(#{{id}}-ring)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <!-- Bone-coloured upper-left rim specular arc -->
    <path d="M22 36 A34 34 0 0 1 66 16" fill="none" stroke="#FFFDF2" stroke-width="2.6" opacity="0.86"/>
    <!-- Recessed warm bronze-oak dish -->
    <circle cx="50" cy="50" r="34.5" fill="url(#{{id}}-dish)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    <!-- Inner engraved brass fillet ring -->
    <circle cx="50" cy="50" r="31" fill="none" stroke="#EBC064" stroke-width="1.3" opacity="0.72"/>
    <!-- Subtle inner top cast shadow -->
    <path d="M21 44 A30 30 0 0 1 79 44" fill="none" stroke="#3B1A08" stroke-width="2.5" opacity="0.34"/>
    <!-- Dimensional faceted 5-point hammered brass star -->
    ${facetedBrassStarMarkup(50, 50.5, 27.5, 12.2, '{{id}}', 2.2)}
  </g>`,
  },

  // 4. interface-key-room (Horizontal ornate quatrefoil brass key matching Board 03 Screen 3)
  {
    id: 'interface-key-room',
    name: 'Room unlock brass key',
    ariaLabel: 'Ornate golden brass key with a clover bow representing an earned room choice',
    viewBox: '0 0 140 80',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
    ${linGrad(
      '{{id}}-shaft',
      [
        [0, '#FFFDF2'],
        [0.26, '#FBE284'],
        [0.62, '#DF9D2D'],
        [1, '#985A14'],
      ],
      0,
      0,
      0,
      1,
    )}
  </defs>
  <g id="{{id}}-glints" stroke-linecap="round" stroke-linejoin="round">
    <!-- Celebratory golden rays framing the horizontal room key (Board 03 Screen 3) -->
    <line x1="7" y1="22" x2="15" y2="27" stroke="#E0A12C" stroke-width="2.2" opacity="0.82"/>
    <line x1="5" y1="40" x2="13" y2="40" stroke="#E0A12C" stroke-width="2.2" opacity="0.82"/>
    <line x1="8" y1="58" x2="16" y2="53" stroke="#E0A12C" stroke-width="2.2" opacity="0.82"/>
    <line x1="125" y1="22" x2="134" y2="17" stroke="#E0A12C" stroke-width="2.2" opacity="0.82"/>
    <line x1="127" y1="39" x2="136" y2="39" stroke="#E0A12C" stroke-width="2.2" opacity="0.82"/>
    <line x1="124" y1="56" x2="133" y2="61" stroke="#E0A12C" stroke-width="2.2" opacity="0.82"/>
    <path d="${sparkleGlintPath(22, 13, 5)}" fill="#FFF8CC" stroke="#C58B20" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(112, 14, 4.4)}" fill="#FFF8CC" stroke="#C58B20" stroke-width="0.8"/>
  </g>
  <g id="{{id}}-key" stroke-linecap="round" stroke-linejoin="round">
    <!-- Soft contact shadow -->
    <path d="M40 18 C50 18 57 25 57 34 L126 37 C130 37 132 39 132 42 C132 45 130 47 126 47 L119 47 L119 65 L95 65 L95 47 L57 47 C57 56 50 66 40 66 C30 66 24 60 23 53 C16 52 12 47 12 42 C12 36 16 32 23 31 C24 23 30 18 40 18 Z"
          fill="#4A220A" opacity="0.16"/>
    <!-- Ornate four-lobed quatrefoil clover bow with TRUE transparent pierced center (fill-rule="evenodd") -->
    <path d="M39 13 C49 13 56 20 56 29 C62 30 66 34.5 66 40 C66 45.5 62 50 56 51 C56 60 49 67 39 67 C30 67 24 61 23 53 C15 52 10 46.5 10 40 C10 33.5 15 28 23 27 C24 19 30 13 39 13 Z M39 26.5 C35.2 26.5 32.2 29.2 32 33 C28.8 33.6 26.5 36.5 26.5 40 C26.5 43.5 28.8 46.4 32 47 C32.2 50.8 35.2 53.5 39 53.5 C42.8 53.5 45.8 50.8 46 47 C49.2 46.4 51.5 43.5 51.5 40 C51.5 36.5 49.2 33.6 46 33 C45.8 29.2 42.8 26.5 39 26.5 Z"
          fill="url(#{{id}}-brass-fill)" fill-rule="evenodd" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
    <!-- Molded inner filigree groove -->
    <path d="M39 19.5 C45.2 19.5 50 24.2 50.3 30.5 C54.5 31.5 57.5 35.2 57.5 40 C57.5 44.8 54.5 48.5 50.3 49.5 C50 55.8 45.2 60.5 39 60.5 C33.5 60.5 29.2 56.5 28.6 50.8 C23.2 50 19.2 45.6 19.2 40 C19.2 34.4 23.2 30 28.6 29.2 C29.2 23.5 33.5 19.5 39 19.5 Z"
          fill="none" stroke="#9C5F14" stroke-width="1.4" opacity="0.7"/>
    <!-- Bone-coloured rim specular catchlights on upper bow lobes -->
    <path d="M29 19 C33 15.5 43 15.5 48 19" fill="none" stroke="#FFFDF2" stroke-width="2.1" opacity="0.88"/>
    <path d="M14 38 C14.5 33.5 18 30.5 23 29.5" fill="none" stroke="#FFFDF2" stroke-width="1.8" opacity="0.8"/>

    <!-- Turned double brass collar rings -->
    <rect x="61" y="30" width="6.5" height="20" rx="3" fill="url(#{{id}}-brass-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.1"/>
    <rect x="67.5" y="32.5" width="5.5" height="15" rx="2.4" fill="url(#{{id}}-brass-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>

    <!-- Cylindrical shaft & unmistakable stepped twin-tooth warded bit -->
    <path d="M73 35.2 L124 35.2 C127.8 35.2 130 37.2 130 40 C130 42.8 127.8 44.8 124 44.8 L119 44.8 L119 63.5 L110.5 63.5 L110.5 54 L105.5 54 L105.5 58.5 L101 58.5 L101 63.5 L92.5 63.5 L92.5 44.8 L73 44.8 Z"
          fill="url(#{{id}}-shaft)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
    <!-- Bone-coloured shaft ridge highlight -->
    <line x1="76" y1="38.2" x2="124" y2="38.2" stroke="#FFFDF2" stroke-width="2.1" opacity="0.88"/>
    <!-- Beveled tooth highlights & engraved groove -->
    <line x1="95.5" y1="47.5" x2="95.5" y2="60.5" stroke="#FFF9D2" stroke-width="1.6" opacity="0.82"/>
    <line x1="113.5" y1="47.5" x2="113.5" y2="60.5" stroke="#FFF9D2" stroke-width="1.6" opacity="0.82"/>
    <line x1="76" y1="42.8" x2="122" y2="42.8" stroke="#985A14" stroke-width="1.3" opacity="0.65"/>
  </g>`,
  },

  // 5. interface-key-visit (Vertical hanging ornate house key with sage silk ribbon bow matching Board 05 Screen 1)
  {
    id: 'interface-key-visit',
    name: 'House visit key with sage ribbon',
    ariaLabel: 'Ornate hanging brass house visit key tied with a soft sage-green silk ribbon bow',
    viewBox: '0 0 160 220',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
    ${linGrad(
      '{{id}}-ribbon-front',
      [
        [0, '#E0EED6'],
        [0.32, '#BCD3B0'],
        [0.72, '#8CAE82'],
        [1, '#66875D'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-ribbon-back',
      [
        [0, '#80A276'],
        [0.55, '#64855B'],
        [1, '#4A6843'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-ribbon-tail',
      [
        [0, '#B5CEA9'],
        [0.45, '#99B88E'],
        [0.82, '#7D9E73'],
        [1, '#64855B'],
      ],
      0,
      0,
      0,
      1,
    )}
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- Soft ambient wall drop shadow behind bow & hanging key -->
    <g id="{{id}}-shadow" opacity="0.16">
      <path d="M77 62 C55 104 38 142 44 186 L61 168 C67 132 76 98 82 70 Z" fill="#3D2210"/>
      <path d="M87 62 C109 104 124 142 119 186 L102 168 C97 132 88 98 82 70 Z" fill="#3D2210"/>
      <rect x="75" y="118" width="14" height="94" rx="6" fill="#3D2210"/>
    </g>

    <!-- Flowing soft sage-green silk ribbon bow (Board 05 Screen 1) -->
    <g id="{{id}}-ribbon-bow">
      <!-- Graceful undulating silk tails behind the key -->
      <path d="M74 56 C52 94 34 134 39 182 C44 176 52 170 59 164 C61 130 70 96 79 68 Z"
            fill="url(#{{id}}-ribbon-tail)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <path d="M47 166 C49 136 58 104 71 74" fill="none" stroke="#EAF4E2" stroke-width="1.6" opacity="0.72"/>

      <path d="M86 56 C108 94 126 134 121 182 C116 176 108 170 101 164 C99 130 90 96 81 68 Z"
            fill="url(#{{id}}-ribbon-tail)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <path d="M113 166 C111 136 102 104 89 74" fill="none" stroke="#EAF4E2" stroke-width="1.6" opacity="0.68"/>

      <!-- Left & right bow loop dark inner shadows -->
      <path d="M74 54 C46 34 22 48 26 65 C30 79 58 70 74 58 Z" fill="url(#{{id}}-ribbon-back)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <path d="M86 54 C114 34 138 48 134 65 C130 79 102 70 86 58 Z" fill="url(#{{id}}-ribbon-back)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>

      <!-- Left & right plump sunlit bow loops -->
      <path d="M76 48 C50 18 16 28 20 54 C24 72 54 68 75 56 Z"
            fill="url(#{{id}}-ribbon-front)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
      <path d="M30 42 C42 32 58 36 70 48" fill="none" stroke="#F4FAEE" stroke-width="2.1" opacity="0.82"/>
      <path d="M34 55 C46 58 60 56 71 53" fill="none" stroke="#5D7D54" stroke-width="1.5" opacity="0.68"/>

      <path d="M84 48 C110 18 144 28 140 54 C136 72 106 68 85 56 Z"
            fill="url(#{{id}}-ribbon-front)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
      <path d="M130 42 C118 32 102 36 90 48" fill="none" stroke="#F4FAEE" stroke-width="2.1" opacity="0.82"/>
      <path d="M126 55 C114 58 100 56 89 53" fill="none" stroke="#5D7D54" stroke-width="1.5" opacity="0.68"/>

      <!-- Small brass hanging peg ring at very top of knot -->
      <circle cx="80" cy="24" r="7.5" fill="url(#{{id}}-brass-fill)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
      <path d="M76 20 A5 5 0 0 1 84 20" fill="none" stroke="#FFFDF2" stroke-width="1.5" opacity="0.86"/>
      <line x1="80" y1="31.5" x2="80" y2="42" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="3.2"/>
      <line x1="80" y1="31.5" x2="80" y2="42" stroke="#EAB442" stroke-width="1.8"/>

      <!-- Pleated silk center bow knot -->
      <rect x="68.5" y="42" width="23" height="21" rx="8.5" fill="url(#{{id}}-ribbon-front)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
      <path d="M72 48 Q80 45 88 48" fill="none" stroke="#F4FAEE" stroke-width="1.8" opacity="0.82"/>
      <path d="M72 56 Q80 59 88 56" fill="none" stroke="#5A7A51" stroke-width="1.5" opacity="0.62"/>
    </g>

    <!-- Vertical hanging ornate brass house key (trefoil-crown bow, unmistakably distinct from room key!) -->
    <g id="{{id}}-vertical-key">
      <!-- Outer trefoil-crown ornate bow with TRUE transparent pierced trefoil center -->
      <path d="M80 62 C95 62 104 71 104 82 C113 84 118 92 115 101 C112 109 102 113 94 110 C90 116 70 116 66 110 C58 113 48 109 45 101 C42 92 47 84 56 82 C56 71 65 62 80 62 Z M80 76 C74 76 70 80 70 85.5 C65.5 86.5 63 90.5 64.5 95 C66 99 71.5 100.5 75.5 99 C77.5 101.8 82.5 101.8 84.5 99 C88.5 100.5 94 99 95.5 95 C97 90.5 94.5 86.5 90 85.5 C90 80 86 76 80 76 Z"
            fill="url(#{{id}}-brass-fill)" fill-rule="evenodd" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.5"/>
      <!-- Carved inner trefoil filigree ridge -->
      <path d="M80 69 C90 69 96 75 96.5 83.5 C103 85 106.5 91 104.5 97.5 C102.5 103 95 105.5 89 103.5 C86 108 74 108 71 103.5 C65 105.5 57.5 103 55.5 97.5 C53.5 91 57 85 63.5 83.5 C64 75 70 69 80 69 Z"
            fill="none" stroke="#9B5E14" stroke-width="1.6" opacity="0.72"/>
      <!-- Bone-coloured highlights along bow crown -->
      <path d="M68 68 C73 64.5 87 64.5 92 68" fill="none" stroke="#FFFDF2" stroke-width="2.1" opacity="0.88"/>
      <path d="M49 95 C49 90 52 86.5 57 85.5" fill="none" stroke="#FFFDF2" stroke-width="1.8" opacity="0.78"/>

      <!-- Sculpted double collar molding -->
      <rect x="67" y="113" width="26" height="8.5" rx="4" fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
      <rect x="70.5" y="121.5" width="19" height="6.5" rx="3" fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>

      <!-- Vertical fluted brass shaft & bold right-facing stepped warded teeth -->
      <path d="M73.5 128 L86.5 128 L86.5 170 L108 170 L108 180.5 L97.5 180.5 L97.5 186.5 L103 186.5 L103 192.5 L108 192.5 L108 203.5 L86.5 203.5 C86 210 74 210 73.5 203.5 Z"
            fill="url(#{{id}}-brass-v)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.5"/>
      <!-- Bone-coloured vertical specular shaft ridge -->
      <line x1="77.5" y1="131" x2="77.5" y2="203" stroke="#FFFDF2" stroke-width="2.3" opacity="0.88"/>
      <!-- Bevel catchlights on bit teeth -->
      <line x1="89" y1="173.5" x2="105" y2="173.5" stroke="#FFF9D2" stroke-width="1.7" opacity="0.85"/>
      <line x1="89" y1="196" x2="105" y2="196" stroke="#FFF9D2" stroke-width="1.7" opacity="0.85"/>
      <!-- Decorative rounded brass finial highlight -->
      <circle cx="80" cy="204.5" r="2.2" fill="#FFF9D2" opacity="0.8"/>
    </g>
  </g>`,
  },

  // 6. interface-nav-house (Iconic mossy-green cottage with 4 glowing panes matching Board 01 bottom nav!)
  {
    id: 'interface-nav-house',
    name: 'House navigation icon',
    ariaLabel: 'Cosy storybook cottage icon for My House',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    ${linGrad(
      '{{id}}-body',
      [
        [0, '#5E8849'],
        [0.45, '#446A34'],
        [1, '#2B4721'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-roof',
      [
        [0, '#4E763B'],
        [0.55, '#37582A'],
        [1, '#233B1A'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${radGrad(
      '{{id}}-pane',
      [
        [0, '#FFFDF2'],
        [0.52, '#FFE684'],
        [1, '#E8AE32'],
      ],
      0.48,
      0.45,
      0.62,
    )}
  </defs>
  <g id="{{id}}-cottage" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle grounded shadow -->
    <ellipse cx="48" cy="84" rx="34" ry="5" fill="#3B200E" opacity="0.2"/>
    <!-- Right chimney matching Board 01 nav icon -->
    <rect x="64" y="20" width="12" height="23" rx="2" fill="url(#{{id}}-roof)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <rect x="62.5" y="18" width="15" height="5" rx="1.8" fill="#699252" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
    <!-- Cottage facade -->
    <path d="M18 45 L48 19 L78 45 L78 82 C78 83.5 76.5 84 75 84 L21 84 C19.5 84 18 83.5 18 82 Z"
          fill="url(#{{id}}-body)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <!-- Subtle timber clapboard lines -->
    <line x1="21" y1="53" x2="75" y2="53" stroke="#253E1B" stroke-width="1.2" opacity="0.34"/>
    <line x1="21" y1="68" x2="75" y2="68" stroke="#253E1B" stroke-width="1.2" opacity="0.34"/>
    <!-- Bold overhanging gable roof -->
    <path d="M9 48 L48 14 L87 48 L80.5 55 L48 26.5 L15.5 55 Z"
          fill="url(#{{id}}-roof)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <!-- Bone-tinted sunlit roof ridge catchlight -->
    <path d="M14 47.5 L48 18 L82 47.5" fill="none" stroke="#A6C888" stroke-width="2" opacity="0.72"/>
    <!-- Glowing 4-pane central storybook window (unmistakable at 20px!) -->
    <rect x="33.5" y="47" width="29" height="26" rx="3.2" fill="#3B2310" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
    <rect x="36.2" y="49.7" width="10.8" height="9.6" rx="1.4" fill="url(#{{id}}-pane)"/>
    <rect x="49" y="49.7" width="10.8" height="9.6" rx="1.4" fill="url(#{{id}}-pane)"/>
    <rect x="36.2" y="61.2" width="10.8" height="9.6" rx="1.4" fill="url(#{{id}}-pane)"/>
    <rect x="49" y="61.2" width="10.8" height="9.6" rx="1.4" fill="url(#{{id}}-pane)"/>
    <!-- Window sill highlight -->
    <rect x="31" y="72.5" width="34" height="4.2" rx="1.8" fill="#82AB64" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
    <!-- Tiny sunlit gable attic circle -->
    <circle cx="48" cy="36.5" r="4.5" fill="url(#{{id}}-pane)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
  </g>`,
  },

  // 7. interface-nav-books (Iconic open warm leather storybook matching Board 01 bottom nav!)
  {
    id: 'interface-nav-books',
    name: 'Books navigation icon',
    ariaLabel: 'Illustrated open storybook icon for My Books',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    ${linGrad(
      '{{id}}-cover',
      [
        [0, '#D47B3E'],
        [0.52, '#A84E22'],
        [1, '#753114'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-page-l',
      [
        [0, '#FFFDF6'],
        [0.62, '#F7E7C4'],
        [1, '#E2C590'],
      ],
      0,
      0,
      1,
      0,
    )}
    ${linGrad(
      '{{id}}-page-r',
      [
        [0, '#E2C590'],
        [0.38, '#F7E7C4'],
        [1, '#FFFDF6'],
      ],
      0,
      0,
      1,
      0,
    )}
    ${linGrad(
      '{{id}}-edge',
      [
        [0, '#F0D9AD'],
        [1, '#C9A46A'],
      ],
      0,
      0,
      0,
      1,
    )}
  </defs>
  <g id="{{id}}-open-book" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="48" cy="82" rx="38" ry="5.5" fill="#3E1E0C" opacity="0.2"/>
    <!-- Warm sienna-leather hardcover boards & rounded spine -->
    <path d="M7 74 L12 29 Q31 24 48 33 Q65 24 84 29 L89 74 Q66 69 48 80 Q30 69 7 74 Z"
          fill="url(#{{id}}-cover)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.7"/>
    <!-- Stacked parchment page edges underneath -->
    <path d="M11 71 L14 33 Q32 27 48 35 Q64 27 82 33 L85 71 Q64 65 48 75 Q32 65 11 71 Z"
          fill="url(#{{id}}-edge)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    <!-- Left open arched cream-ivory page -->
    <path d="M14 66 L17.5 24 Q33 17 48 28 L48 70 Q33 60 14 66 Z"
          fill="url(#{{id}}-page-l)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
    <!-- Right open arched cream-ivory page -->
    <path d="M82 66 L78.5 24 Q63 17 48 28 L48 70 Q63 60 82 66 Z"
          fill="url(#{{id}}-page-r)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
    <!-- Bone-white top page curvature sheen -->
    <path d="M20 26 Q33 20 45 29" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.82"/>
    <path d="M76 26 Q63 20 51 29" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.82"/>
    <!-- Fine sepia storybook lines on left page -->
    <path d="M23 35 Q32 32 42 36" fill="none" stroke="#8C6238" stroke-width="2" opacity="0.72"/>
    <path d="M22 44 Q32 41 42 45" fill="none" stroke="#8C6238" stroke-width="2" opacity="0.72"/>
    <path d="M21 53 Q31 50 41 54" fill="none" stroke="#8C6238" stroke-width="2" opacity="0.68"/>
    <!-- Fine lines & tiny golden star vignette on right page -->
    <path d="M55 36 Q64 33 73 35" fill="none" stroke="#8C6238" stroke-width="2" opacity="0.72"/>
    <path d="M55 45 Q64 42 74 44" fill="none" stroke="#8C6238" stroke-width="2" opacity="0.68"/>
    <path d="${sparkleGlintPath(64, 54, 6.2)}" fill="#F6C948" stroke="#9C6014" stroke-width="1"/>
    <!-- Golden ribbon bookmark peeking neatly from spine bottom -->
    <path d="M44.5 72 L51.5 72 L51.5 83.5 L48 79.5 L44.5 83.5 Z" fill="#F2BE42" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
  </g>`,
  },

  // 8. interface-nav-visit (Diagonal 45° golden antique key matching Board 01 bottom nav!)
  {
    id: 'interface-nav-visit',
    name: 'Visit navigation icon',
    ariaLabel: 'Golden brass house key icon for House Visits',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
  </defs>
  <g id="{{id}}-key" stroke-linecap="round" stroke-linejoin="round">
    <g transform="rotate(-45 48 48)">
      <!-- Subtle drop shadow -->
      <path d="M68 29 C77 29 85 37 85 47 C85 57 77 65 68 65 C60 65 54 60 52 52 L14 52 C11 52 9 50 9 47 C9 44 11 42 14 42 L52 42 C54 34 60 29 68 29 Z"
            fill="#4A220A" opacity="0.18"/>
      <!-- Sculpted trefoil/heart antique bow with TRUE transparent aperture (top-right after -45° rotation!) -->
      <path d="M68 26 C77.5 26 85 33.5 85 43 C85 52.5 77.5 60 68 60 C60 60 54.5 55 52.5 48 L48 48 L48 53 L42 53 L42 48 L36 48 L36 62 L27.5 62 L27.5 54 L23 54 L23 62 L14.5 62 L14.5 48 L12 48 C9 48 7.5 46 7.5 43 C7.5 40 9 38 12 38 L42 38 L42 33 L48 33 L48 38 L52.5 38 C54.5 31 60 26 68 26 Z M69 35.8 A7.2 7.2 0 1 0 69 50.2 A7.2 7.2 0 1 0 69 35.8 Z"
            fill="url(#{{id}}-brass-fill)" fill-rule="evenodd" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
      <!-- Bone-coloured specular catchlight along bow rim and shaft -->
      <path d="M60 32 C64 28.5 74 28.5 78 32.5" fill="none" stroke="#FFFDF2" stroke-width="2.1" opacity="0.88"/>
      <line x1="13" y1="41.2" x2="50" y2="41.2" stroke="#FFFDF2" stroke-width="2.1" opacity="0.88"/>
      <line x1="17.8" y1="50.5" x2="17.8" y2="59" stroke="#FFF9D2" stroke-width="1.6" opacity="0.82"/>
      <line x1="30.8" y1="50.5" x2="30.8" y2="59" stroke="#FFF9D2" stroke-width="1.6" opacity="0.82"/>
    </g>
  </g>`,
  },

  // 9. interface-lock (Carved antique brass padlock matching Board 06 Screen 1!)
  {
    id: 'interface-lock',
    name: 'Golden brass padlock icon',
    ariaLabel: 'Locked brass padlock icon',
    viewBox: '0 0 96 96',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
    ${linGrad(
      '{{id}}-body',
      [
        [0, '#FFF5C4'],
        [0.24, '#F5CB5C'],
        [0.64, '#D99426'],
        [1, '#9E5E14'],
      ],
      0,
      0,
      0,
      1,
    )}
  </defs>
  <g id="{{id}}-padlock-body" stroke-linecap="round" stroke-linejoin="round">
    <!-- Soft bottom contact shadow -->
    <ellipse cx="48" cy="86" rx="28" ry="4.8" fill="#3E1E0C" opacity="0.22"/>
    <!-- Arched brass shackle (ink outer -> brass body -> soft bone highlight) -->
    <path d="M31 46 L31 32 C31 16 65 16 65 32 L65 46" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="13"/>
    <path d="M31 46 L31 32 C31 16 65 16 65 32 L65 46" fill="none" stroke="url(#{{id}}-brass-v)" stroke-width="8"/>
    <path d="M31 39 L31 32 C31 22 42 19.2 50 20.5" fill="none" stroke="#FFFDF2" stroke-width="2" opacity="0.82"/>
    <!-- Chamfered brass padlock case -->
    <rect x="19" y="42" width="58" height="43" rx="11" fill="url(#{{id}}-body)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <!-- Beveled inner face plate -->
    <rect x="24" y="47" width="48" height="33" rx="7" fill="none" stroke="#FFF8D2" stroke-width="1.6" opacity="0.72"/>
    <path d="M25 78 L71 78" fill="none" stroke="#8C4E10" stroke-width="2" opacity="0.52"/>
    <!-- Corner brass rivets -->
    <circle cx="27" cy="50" r="1.6" fill="#9E5E14"/>
    <circle cx="69" cy="50" r="1.6" fill="#9E5E14"/>
    <circle cx="27" cy="77" r="1.6" fill="#9E5E14"/>
    <circle cx="69" cy="77" r="1.6" fill="#9E5E14"/>
    <!-- Crisp deeply recessed keyhole with warm rim catchlight -->
    <path d="M48 53 C52 53 55 56 55 59.8 C55 62.5 53.3 64.8 51.2 65.8 L53.5 76.5 L42.5 76.5 L44.8 65.8 C42.7 64.8 41 62.5 41 59.8 C41 56 44 53 48 53 Z"
          fill="#3E1E0C" stroke="#FFF6C8" stroke-width="1.1"/>
  </g>`,
  },

  // 10. interface-plus (Warm golden-parchment decorator hotspot medallion matching Board 04 Screen 1!)
  {
    id: 'interface-plus',
    name: 'Decorator slot plus medallion',
    ariaLabel: 'Add or change decoration here button',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
    ${radGrad(
      '{{id}}-disc',
      [
        [0, '#FFFDF6'],
        [0.64, '#F9E8C0'],
        [0.92, '#E6C27D'],
        [1, '#CE9B4C'],
      ],
      0.38,
      0.32,
      0.72,
    )}
  </defs>
  <g id="{{id}}-medallion" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="40" cy="42.5" r="34" fill="#3E1E0C" opacity="0.24"/>
    <!-- Carved burnished-brass outer bezel -->
    <circle cx="40" cy="40" r="34" fill="url(#{{id}}-brass-fill)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <path d="M17 29 A27 27 0 0 1 52 13" fill="none" stroke="#FFFDF2" stroke-width="2.2" opacity="0.86"/>
    <!-- Recessed butter-cream parchment inset disc -->
    <circle cx="40" cy="40" r="27" fill="url(#{{id}}-disc)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
    <circle cx="40" cy="40" r="24.2" fill="none" stroke="#FFFDF6" stroke-width="1.3" opacity="0.78"/>
    <!-- Bold friendly sepia-ink plus mark with subtle debossed bone highlight -->
    <path d="M40 24.5 L40 57.5 M24.5 41 L57.5 41" stroke="#FFFDF4" stroke-width="7.2" opacity="0.65"/>
    <path d="M40 23.5 L40 56.5 M23.5 40 L56.5 40" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="6.8"/>
  </g>`,
  },

  // 11. interface-check (Moss-green storybook wax/button seal with ivory checkmark matching Board 04 Screen 3!)
  {
    id: 'interface-check',
    name: 'Saved checkmark icon',
    ariaLabel: 'Saved checkmark badge',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
    ${radGrad(
      '{{id}}-badge',
      [
        [0, '#78A85B'],
        [0.54, '#4B763A'],
        [1, '#2D4D23'],
      ],
      0.34,
      0.28,
      0.74,
    )}
  </defs>
  <g id="{{id}}-check" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="40" cy="42.5" r="33.5" fill="#2A180B" opacity="0.22"/>
    <!-- Honey-gold rim bezel echoing storybook buttons -->
    <circle cx="40" cy="40" r="33.5" fill="url(#{{id}}-brass-fill)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <!-- Painted forest-moss inset disc -->
    <circle cx="40" cy="40" r="29" fill="url(#{{id}}-badge)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
    <path d="M20 30 A23 23 0 0 1 52 17" fill="none" stroke="#B6D896" stroke-width="2" opacity="0.58"/>
    <!-- Crisp cream-ivory checkmark with subtle shadow bevel -->
    <path d="M24.5 42.5 L35.5 54 L57 29.5" fill="none" stroke="#1E3617" stroke-width="8.5" opacity="0.48"/>
    <path d="M24.5 41 L35.5 52.5 L57 28" fill="none" stroke="#FFFDF2" stroke-width="7.6"/>
  </g>`,
  },

  // 12. interface-heart (Plump storybook strawberry-crimson stitched heart!)
  {
    id: 'interface-heart',
    name: 'Favourite heart icon',
    ariaLabel: 'Berry-red favourite heart icon',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    ${radGrad(
      '{{id}}-berry',
      [
        [0, '#FA9F94'],
        [0.36, '#DF5A50'],
        [0.78, '#B7322E'],
        [1, '#841D1E'],
      ],
      0.34,
      0.28,
      0.74,
    )}
  </defs>
  <g id="{{id}}-heart" stroke-linecap="round" stroke-linejoin="round">
    <path d="M40 70.5 C19.5 55.5 10 42.5 10 29 C10 17.5 19 11 29.5 11 C35.5 11 38.5 15 40 19 C41.5 15 44.5 11 50.5 11 C61 11 70 17.5 70 29 C70 42.5 60.5 55.5 40 70.5 Z"
          fill="#4A1A14" opacity="0.2"/>
    <path d="M40 68 C19.5 53 10 40 10 26.5 C10 15 19 8.5 29.5 8.5 C35.5 8.5 38.5 12.5 40 16.5 C41.5 12.5 44.5 8.5 50.5 8.5 C61 8.5 70 15 70 26.5 C70 40 60.5 53 40 68 Z"
          fill="url(#{{id}}-berry)" stroke="${STORYBOOK_INK.crimson}" stroke-width="2.8"/>
    <!-- Delicate golden-cream embroidered stitch contour inside heart -->
    <path d="M40 61.5 C23.5 49 16 38.5 16 27 C16 19 22 14.5 29.5 14.5 C34.5 14.5 38 18 40 22.5 C42 18 45.5 14.5 50.5 14.5 C58 14.5 64 19 64 27 C64 38.5 56.5 49 40 61.5 Z"
          fill="none" stroke="#FFE2CC" stroke-width="1.4" stroke-dasharray="3.5 3.5" opacity="0.62"/>
    <!-- Bone-rose specular gleam -->
    <path d="M20 26 C20.5 20.5 25 16.5 31 16.5" fill="none" stroke="#FFF4F0" stroke-width="3.2" opacity="0.78"/>
    <circle cx="21" cy="32" r="1.8" fill="#FFF4F0" opacity="0.7"/>
  </g>`,
  },

  // 13. interface-back (Pressed carved-oak & parchment button medallion with graceful storybook arrow!)
  {
    id: 'interface-back',
    name: 'Back arrow icon',
    ariaLabel: 'Storybook curved back arrow',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    ${woodGradients('{{id}}', 'oak')}
    ${radGrad(
      '{{id}}-dish',
      [
        [0, '#FFFDF6'],
        [0.64, '#F8E7C2'],
        [1, '#DEC086'],
      ],
      0.4,
      0.32,
      0.72,
    )}
  </defs>
  <g id="{{id}}-arrow" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="40" cy="42.5" r="34" fill="#3E1E0C" opacity="0.22"/>
    <!-- Carved honey-oak bezel ring matching storybook chrome -->
    <circle cx="40" cy="40" r="34" fill="url(#{{id}}-wood-h)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <path d="M17 29 A27 27 0 0 1 52 13" fill="none" stroke="#FFF8DC" stroke-width="2" opacity="0.78"/>
    <!-- Pressed cream parchment inner dish -->
    <circle cx="40" cy="40" r="27" fill="url(#{{id}}-dish)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
    <circle cx="40" cy="40" r="24.2" fill="none" stroke="#FFFDF6" stroke-width="1.3" opacity="0.76"/>
    <!-- Graceful hand-drawn storybook left arrow with subtle warm highlight -->
    <path d="M44 25 L26 41 L44 57 M28 41 L57 41" fill="none" stroke="#FFFDF4" stroke-width="6.8" opacity="0.62"/>
    <path d="M44 24 L26 40 L44 56" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="6.2"/>
    <path d="M28 40 Q42 39.2 56.5 40" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="6.2"/>
  </g>`,
  },

  // 14. interface-bookmark-progress (Gleaming stitched golden ribbon bookmark with botanical leaf & star!)
  {
    id: 'interface-bookmark-progress',
    name: 'Golden progress bookmark',
    ariaLabel: 'Golden stitched ribbon bookmark embossed with a star representing reading progress',
    viewBox: '0 0 80 110',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
    ${linGrad(
      '{{id}}-ribbon-fill',
      [
        [0, '#FFF8CC'],
        [0.24, '#F7D260'],
        [0.64, '#DF9F2B'],
        [1, '#B36F16'],
      ],
      0,
      0,
      1,
      1,
    )}
    ${paperToothPattern('{{id}}-tooth', '#FFFDF4', '#8A5212', 4327, 0.16, 0.12)}
  </defs>
  <g id="{{id}}-ribbon" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle shadow -->
    <path d="M18 17 C18 13 22 10 26 10 L58 10 C62 10 66 13 66 17 L66 104 L42 87 L18 104 Z" fill="#4A220A" opacity="0.2"/>
    <!-- Braided golden cord loop at top -->
    <path d="M33 14 C32 4 48 4 47 14" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="5.2"/>
    <path d="M33 14 C32 4 48 4 47 14" fill="none" stroke="#F6CE62" stroke-width="2.6"/>
    <!-- Main golden satin swallowtail bookmark -->
    <path d="M16 16 C16 12 20 10 24 10 L56 10 C60 10 64 12 64 16 L64 102 L40 85 L16 102 Z"
          fill="url(#{{id}}-ribbon-fill)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.7"/>
    <path d="M16 16 C16 12 20 10 24 10 L56 10 C60 10 64 12 64 16 L64 102 L40 85 L16 102 Z"
          fill="url(#{{id}}-tooth)"/>
    <!-- Bone-coloured silk top & diagonal sheen -->
    <path d="M21 14 L59 14" fill="none" stroke="#FFFDF2" stroke-width="2" opacity="0.86"/>
    <path d="M18 36 L62 22 L62 32 L18 46 Z" fill="#FFFDF2" opacity="0.22"/>
    <!-- Stitched embossed border -->
    <path d="M22 17 L58 17 L58 91 L40 78 L22 91 Z"
          fill="none" stroke="#8C5412" stroke-width="1.5" stroke-dasharray="3.8 3.2" opacity="0.78"/>
    <!-- Eyelet grommet at top -->
    <circle cx="40" cy="22" r="3.4" fill="#9A5C14" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.3"/>
    <circle cx="40" cy="22" r="1.4" fill="#FFFDF4"/>
    <!-- Delicate embossed botanical sprig above star -->
    <path d="M40 30 Q43 38 39 46" fill="none" stroke="#8E5614" stroke-width="1.6" opacity="0.82"/>
    <ellipse cx="34.5" cy="36" rx="4.8" ry="2.2" transform="rotate(-32 34.5 36)" fill="#FFF5C4" stroke="#8E5614" stroke-width="1"/>
    <ellipse cx="45.5" cy="39" rx="4.8" ry="2.2" transform="rotate(28 45.5 39)" fill="#FFF5C4" stroke="#8E5614" stroke-width="1"/>
    <!-- Faceted embossed brass star -->
    ${facetedBrassStarMarkup(40, 62, 14.5, 6.5, '{{id}}', 1.8)}
  </g>`,
  },

  // 15. interface-price-star (Crisp standalone faceted five-point reading points star matching Board 02 Screen 3!)
  {
    id: 'interface-price-star',
    name: 'Reading points star',
    ariaLabel: 'Golden five-point star icon representing reading points',
    viewBox: '0 0 80 80',
    group: 'interface',
    body: `
  <defs>
    ${brassGradDefs('{{id}}')}
  </defs>
  <g id="{{id}}-star" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle warm shadow for crisp edge contrast on parchment or dark cards -->
    <path d="${handDrawnStarPath(40, 43, 33, 14.5)}" fill="#4A220A" opacity="0.18"/>
    <!-- Dimensional faceted 5-point reading points star -->
    ${facetedBrassStarMarkup(40, 41, 33, 14.5, '{{id}}', 2.4)}
    <!-- Delicate bone sparkle catchlight -->
    <path d="${sparkleGlintPath(64, 18, 5.2)}" fill="#FFFDF2" stroke="#C58B20" stroke-width="0.9"/>
  </g>`,
  },
];
