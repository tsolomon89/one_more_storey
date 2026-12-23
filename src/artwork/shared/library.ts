import type { SvgAssetDef } from '../types';
import {
  STORYBOOK_INK,
  contactShadowEllipse,
  handDrawnStarPath,
  linGrad,
  paperToothPattern,
  radGrad,
  round2,
  sparkleGlintPath,
  woodGrainPatterns,
} from '../storybook';

/**
 * Shared hardcover binding shell (`0 0 320 440`) for the cohesive storybook cover series:
 * - Warm ground contact shadow, thick gilt-trimmed cream page block, sculpted rounded spine
 *   with raised gilt bands, woven headbands, subtle paper-tooth cloth grain, and ornate
 *   embossed antique-gold double border with corner botanical filigree.
 */
function storybookHardcoverDefs(
  p: string,
  opts: {
    clothStops: readonly (readonly [number, string])[];
    spineStops: readonly (readonly [number, string])[];
    toothLight: string;
    toothDark: string;
    seed: number;
  },
): string {
  return [
    linGrad(`${p}-cloth`, opts.clothStops, 0.08, 0, 0.96, 1),
    linGrad(`${p}-spine`, opts.spineStops, 0, 0, 1, 0),
    linGrad(
      `${p}-foil`,
      [
        [0, '#FFF5C2'],
        [0.32, '#F4CF6D'],
        [0.7, '#D49E39'],
        [1, '#A66F1D'],
      ],
      0,
      0,
      1,
      1,
    ),
    linGrad(
      `${p}-pages`,
      [
        [0, '#FFFDF4'],
        [0.45, '#F5E5C3'],
        [0.82, '#E4CC9E'],
        [1, '#CBAE7D'],
      ],
      0,
      0,
      0,
      1,
    ),
    linGrad(
      `${p}-hinge`,
      [
        [0, '#1B0E06', 0.42],
        [0.35, '#1B0E06', 0.1],
        [0.7, '#FFF7D6', 0.16],
        [1, '#FFF7D6', 0],
      ],
      0,
      0,
      1,
      0,
    ),
    paperToothPattern(`${p}-tooth`, opts.toothLight, opts.toothDark, opts.seed, 0.2, 0.16),
  ].join('\n');
}

function storybookHardcoverBack(p: string, headbandA = '#DFB654', headbandB = '#7A2A22'): string {
  return `
  <g id="${p}-book-block" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(164, 427, 132, 9.5, 0.26, '#361909')}
    <!-- Lower & right cream gilt-edged page block -->
    <path d="M40 403 L284 403 C291 403 294 407 293 414 C292 421 286 426 278 426 L48 426 C35 426 27 419 28 408 Z"
          fill="url(#${p}-pages)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
    <path d="M46 410 L284 410 M46 415 L283 415 M48 420 L278 420"
          fill="none" stroke="#BFA274" stroke-width="1.15" opacity="0.82"/>
    <path d="M52 406 L282 406" fill="none" stroke="#FFFDF4" stroke-width="1.1" opacity="0.8"/>
    <!-- Woven tail headband peeking inside spine foot -->
    <path d="M35 408 C41 404 51 404 57 408 L57 415 C51 412 41 412 35 415 Z"
          fill="${headbandB}" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.2"/>
    <line x1="40" y1="406" x2="40" y2="413" stroke="${headbandA}" stroke-width="1.4"/>
    <line x1="46" y1="405" x2="46" y2="412" stroke="${headbandA}" stroke-width="1.4"/>
    <line x1="52" y1="406" x2="52" y2="413" stroke="${headbandA}" stroke-width="1.4"/>
    <!-- Sculpted rounded leather/cloth spine -->
    <path d="M26 34 C26 21 38 15 56 15 L65 15 L65 412 L54 412 C38 412 26 405 26 392 Z"
          fill="url(#${p}-spine)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <path d="M26 34 C26 21 38 15 56 15 L65 15 L65 412 L54 412 C38 412 26 405 26 392 Z"
          fill="url(#${p}-tooth)" opacity="0.72"/>
    <path d="M37 24 L37 401" fill="none" stroke="#FFF6D4" stroke-width="2.2" opacity="0.18"/>
    <!-- Embossed hardcover front board -->
    <rect x="57" y="15" width="237" height="397" rx="11" fill="url(#${p}-cloth)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <rect x="57" y="15" width="237" height="397" rx="11" fill="url(#${p}-tooth)" opacity="0.82"/>
    <!-- Bevelled top-left rim highlight & hinge crease -->
    <path d="M64 20 L284 20" fill="none" stroke="#FFF8DC" stroke-width="1.5" opacity="0.28"/>
    <rect x="58" y="17" width="16" height="393" fill="url(#${p}-hinge)"/>
    <line x1="60" y1="18" x2="60" y2="410" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5" opacity="0.65"/>
  </g>`;
}

function storybookHardcoverGiltOverlay(p: string, spineMotif: 'star' | 'leaf' | 'diamond'): string {
  const hubYs = [58, 126, 298, 366];
  const hubs = hubYs
    .map(
      (y) => `
      <path d="M28 ${y} Q44 ${y - 2.6} 59 ${y}" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="3.6" opacity="0.5"/>
      <path d="M28 ${y - 1.2} Q44 ${y - 3.6} 59 ${y - 1.2}" fill="none" stroke="url(#${p}-foil)" stroke-width="2.3"/>
      <path d="M29 ${y + 3.4} Q44 ${y + 1.4} 58 ${y + 3.4}" fill="none" stroke="#F6D87E" stroke-width="0.95" opacity="0.78"/>`,
    )
    .join('');

  const midStamp =
    spineMotif === 'star'
      ? `<path d="${handDrawnStarPath(43, 212, 8.5, 3.8)}" fill="url(#${p}-foil)" stroke="${STORYBOOK_INK.gold}" stroke-width="0.8"/>`
      : spineMotif === 'leaf'
        ? `<path d="M43 196 C48 204 48 220 43 228 C38 220 38 204 43 196 Z" fill="url(#${p}-foil)" stroke="${STORYBOOK_INK.gold}" stroke-width="0.8"/>
           <line x1="43" y1="199" x2="43" y2="225" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="0.8" opacity="0.65"/>`
        : `<path d="M43 200 L50 212 L43 224 L36 212 Z" fill="url(#${p}-foil)" stroke="${STORYBOOK_INK.gold}" stroke-width="0.8"/>`;

  return `
  <g id="${p}-gilt-border" stroke-linecap="round" stroke-linejoin="round">
    <!-- Spine raised hubs & center brass stamp -->
    ${hubs}
    ${midStamp}
    <circle cx="43" cy="92" r="2.2" fill="#F8DE8B" opacity="0.85"/>
    <circle cx="43" cy="332" r="2.2" fill="#F8DE8B" opacity="0.85"/>
    <!-- Double antique-gold front border -->
    <rect x="74" y="33" width="202" height="362" rx="8" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="4.4" opacity="0.34"/>
    <rect x="74" y="33" width="202" height="362" rx="8" fill="none" stroke="url(#${p}-foil)" stroke-width="3"/>
    <rect x="81" y="40" width="188" height="348" rx="5" fill="none" stroke="#F4D378" stroke-width="1.25" opacity="0.84"/>
    <!-- Corner filigree flourishes -->
    <g fill="none" stroke="url(#${p}-foil)" stroke-width="1.75">
      <path d="M77 56 C77 42 84 36 98 36 M84 52 C85 45 89 43 96 42"/>
      <path d="M273 56 C273 42 266 36 252 36 M266 52 C265 45 261 43 254 42"/>
      <path d="M77 372 C77 386 84 392 98 392 M84 376 C85 383 89 385 96 386"/>
      <path d="M273 372 C273 386 266 392 252 392 M266 376 C265 383 261 385 254 386"/>
    </g>
    <g fill="#FFF2B8" stroke="${STORYBOOK_INK.gold}" stroke-width="0.75">
      <circle cx="85" cy="44" r="2.6"/>
      <circle cx="265" cy="44" r="2.6"/>
      <circle cx="85" cy="384" r="2.6"/>
      <circle cx="265" cy="384" r="2.6"/>
    </g>
  </g>`;
}

/**
 * Miniature daisy blossom helper for meadow & woodland cover scenes.
 */
function coverDaisyMarkup(cx: number, cy: number, r: number): string {
  const petals: string[] = [];
  for (let i = 0; i < 6; i += 1) {
    const ang = (i * Math.PI) / 3;
    const px = round2(cx + Math.cos(ang) * r * 0.72);
    const py = round2(cy + Math.sin(ang) * r * 0.72);
    petals.push(`<circle cx="${px}" cy="${py}" r="${round2(r * 0.45)}" fill="#FFFDF4"/>`);
  }
  return `
  <g stroke="${STORYBOOK_INK.woodDeep}" stroke-width="0.7">
    ${petals.join('')}
    <circle cx="${round2(cx)}" cy="${round2(cy)}" r="${round2(r * 0.38)}" fill="#F6C84C" stroke="${STORYBOOK_INK.gold}" stroke-width="0.65"/>
  </g>`;
}

export const libraryAssets: SvgAssetDef[] = [
  // 1. library-book-fallback
  {
    id: 'library-book-fallback',
    name: 'Classic storybook cover',
    ariaLabel:
      'Hardcover storybook with midnight-teal cloth binding, gilded corner filigree, arched twilight vignette, crescent moon, and faceted brass star',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    ${storybookHardcoverDefs('{{id}}', {
      clothStops: [
        [0, '#447488'],
        [0.48, '#2C5064'],
        [1, '#1A3444'],
      ],
      spineStops: [
        [0, '#142632'],
        [0.34, '#366075'],
        [0.68, '#284A5D'],
        [1, '#162C39'],
      ],
      toothLight: '#D8EEF5',
      toothDark: '#0F222D',
      seed: 701,
    })}
    ${linGrad(
      '{{id}}-arch-sky',
      [
        [0, '#182A46'],
        [0.48, '#2C466F'],
        [0.82, '#536A92'],
        [1, '#8488A4'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${radGrad(
      '{{id}}-star-glow',
      [
        [0, '#FFF8C8', 0.72],
        [0.45, '#F5CE67', 0.25],
        [1, '#F5CE67', 0],
      ],
      0.5,
      0.46,
      0.5,
    )}
    ${linGrad(
      '{{id}}-brass',
      [
        [0, '#FFF7C8'],
        [0.36, '#F4C95E'],
        [0.74, '#CE8E29'],
        [1, '#9A5F16'],
      ],
      0.1,
      0,
      0.9,
      1,
    )}
    <clipPath id="{{id}}-medallion-clip">
      <path d="M110 294 L110 170 C110 118 139 88 175 88 C211 88 240 118 240 170 L240 294 Z"/>
    </clipPath>
  </defs>
  ${storybookHardcoverBack('{{id}}', '#F5D47A', '#224152')}
  <g id="{{id}}-vignette" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle blind-tooled corner diamonds inside cloth margin -->
    <g fill="none" stroke="#F6D884" stroke-width="1.15" opacity="0.45">
      <path d="M98 62 L252 62 M116 330 L234 330 M136 346 L214 346"/>
      <path d="M168 358 L175 351 L182 358 L175 365 Z" fill="#F6D884" opacity="0.72"/>
    </g>
    <!-- Arched twilight vignette -->
    <g clip-path="url(#{{id}}-medallion-clip)">
      <rect x="108" y="86" width="134" height="212" fill="url(#{{id}}-arch-sky)"/>
      <circle cx="175" cy="186" r="64" fill="url(#{{id}}-star-glow)"/>
      <!-- Soft storybook clouds & distant pine ridge -->
      <path d="M108 258 Q132 244 156 254 Q178 240 202 252 Q222 246 242 258 L242 296 L108 296 Z" fill="#3B4E73" opacity="0.76"/>
      <path d="M108 274 L124 256 L136 272 L152 252 L166 274 L184 258 L198 274 L216 254 L232 272 L242 264 L242 296 L108 296 Z" fill="#1C3042"/>
      <!-- Tiny twilight stars -->
      <circle cx="132" cy="138" r="1.7" fill="#FFF7CC" opacity="0.9"/>
      <circle cx="218" cy="134" r="1.6" fill="#FFF7CC" opacity="0.85"/>
      <circle cx="126" cy="216" r="1.5" fill="#FFF7CC" opacity="0.72"/>
      <circle cx="224" cy="214" r="1.8" fill="#FFF7CC" opacity="0.8"/>
      <path d="${sparkleGlintPath(136, 158, 7.5)}" fill="#FFF8CA"/>
      <path d="${sparkleGlintPath(214, 156, 6.5)}" fill="#FFF8CA"/>
      <path d="${sparkleGlintPath(175, 240, 6)}" fill="#FFF8CA"/>
      <!-- Delicate gold crescent cradling the star -->
      <path d="M196 206 C179 224 148 220 137 196 C128 175 137 148 158 139 C146 154 145 178 157 193 C168 207 183 211 196 206 Z"
            fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.gold}" stroke-width="1.35"/>
      <!-- Faceted antique-brass 5-point star -->
      <path d="${handDrawnStarPath(180, 178, 28, 12.2)}" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <path d="M180 150 L180 178 L206 170 M180 178 L196 200 M180 178 L164 200 M180 178 L154 170"
            fill="none" stroke="${STORYBOOK_INK.gold}" stroke-width="1.05" opacity="0.65"/>
      <path d="M180 154 L183 171 L176 175 Z" fill="#FFFBE0" opacity="0.72"/>
    </g>
    <!-- Double arched gold bezel -->
    <path d="M110 294 L110 170 C110 118 139 88 175 88 C211 88 240 118 240 170 L240 294 Z"
          fill="none" stroke="url(#{{id}}-foil)" stroke-width="3"/>
    <path d="M116 288 L116 171 C116 124 142 95 175 95 C208 95 234 124 234 171 L234 288 Z"
          fill="none" stroke="#F4D378" stroke-width="1.1" opacity="0.75"/>
    <!-- Botanical gold scroll below arch -->
    <path d="M132 316 Q154 304 175 314 Q196 304 218 316" fill="none" stroke="url(#{{id}}-foil)" stroke-width="2"/>
    <circle cx="175" cy="314" r="3.4" fill="#FFF3BD" stroke="${STORYBOOK_INK.gold}" stroke-width="1"/>
  </g>
  ${storybookHardcoverGiltOverlay('{{id}}', 'star')}`,
  },

  // 2. library-book-willow-wood (Matching 02-My-Books.png, 03-Finishing-a-Book.png & 09-Reading-Again.png)
  {
    id: 'library-book-willow-wood',
    name: 'Willow Wood cover illustration',
    ariaLabel:
      'Forest-green embossed hardcover of Willow Wood depicting a russet fox beside a woodland stream beneath a golden weeping willow',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    ${storybookHardcoverDefs('{{id}}', {
      clothStops: [
        [0, '#416E3D'],
        [0.48, '#2A4E2B'],
        [1, '#1A341C'],
      ],
      spineStops: [
        [0, '#142916'],
        [0.36, '#365E33'],
        [0.72, '#244525'],
        [1, '#152C17'],
      ],
      toothLight: '#E5F2C6',
      toothDark: '#102112',
      seed: 709,
    })}
    ${linGrad(
      '{{id}}-glade',
      [
        [0, '#1D372E'],
        [0.24, '#2A503E'],
        [0.54, '#6A945E'],
        [0.76, '#E4EEAF'],
        [1, '#4C7A3B'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${radGrad(
      '{{id}}-sun-mist',
      [
        [0, '#FFFAD0', 0.85],
        [0.45, '#F5E79F', 0.42],
        [1, '#F5E79F', 0],
      ],
      0.54,
      0.54,
      0.52,
    )}
    ${linGrad(
      '{{id}}-stream',
      [
        [0, '#CBEFFC'],
        [0.46, '#75B4D7'],
        [0.82, '#4A85B0'],
        [1, '#315F87'],
      ],
      0.2,
      0,
      0.9,
      1,
    )}
    ${linGrad(
      '{{id}}-bank',
      [
        [0, '#729E48'],
        [0.55, '#4F7B35'],
        [1, '#335424'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-fox-fur',
      [
        [0, '#FA9C48'],
        [0.46, '#DF6C27'],
        [0.85, '#B64616'],
        [1, '#8C2F0F'],
      ],
      0.15,
      0,
      0.85,
      1,
    )}
    <clipPath id="{{id}}-art-clip">
      <rect x="76" y="35" width="198" height="358" rx="7"/>
    </clipPath>
  </defs>
  ${storybookHardcoverBack('{{id}}', '#F5D576', '#214223')}
  <g id="{{id}}-scene" clip-path="url(#{{id}}-art-clip)" stroke-linecap="round" stroke-linejoin="round">
    <!-- Starlit forest canopy opening to sunlit glade -->
    <rect x="74" y="34" width="202" height="360" fill="url(#{{id}}-glade)"/>
    <ellipse cx="182" cy="230" rx="102" ry="96" fill="url(#{{id}}-sun-mist)"/>
    <!-- Soft distant woodland silhouettes -->
    <path d="M74 268 Q106 232 138 258 Q174 226 212 252 Q244 234 276 254 L276 320 L74 320 Z" fill="#466F45" opacity="0.58"/>
    <path d="M74 294 Q122 272 170 292 Q224 274 276 290 L276 336 L74 336 Z" fill="#5D8A46" opacity="0.72"/>
    <!-- Winding sparkling woodland stream -->
    <path d="M192 312 C214 322 238 334 278 344 L278 396 L112 396 C148 370 176 344 192 312 Z"
          fill="url(#{{id}}-stream)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
    <path d="M198 326 Q220 335 256 346 M174 352 Q208 350 248 364 M144 378 Q186 372 226 384"
          fill="none" stroke="#F0FCFF" stroke-width="2" opacity="0.78"/>
    <ellipse cx="242" cy="378" rx="8" ry="4" fill="#A9997F" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1"/>
    <ellipse cx="256" cy="382" rx="6" ry="3.2" fill="#C4B59A" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="0.9"/>
    <!-- Mossy foreground bank -->
    <path d="M72 320 Q130 304 196 328 C218 338 220 356 198 370 C158 386 112 394 72 394 Z"
          fill="url(#{{id}}-bank)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
    <path d="M84 328 Q132 316 186 334" fill="none" stroke="#A6C868" stroke-width="2.2" opacity="0.62"/>
    <!-- Gnarled weeping willow trunk with organic forked branches & mossy root flare -->
    <path d="M76 328 C82 312 88 262 96 220 C104 184 118 156 146 138 C134 156 124 180 120 208 C132 192 146 180 162 174 C146 192 132 212 122 238 C118 266 118 302 126 326 Z"
          fill="#6E4A2A" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
    <path d="M95 316 C97 268 106 218 126 174 M114 234 C122 214 134 198 148 186" fill="none" stroke="#A07549" stroke-width="1.9" opacity="0.6"/>
    <path d="M270 326 C264 270 256 216 232 152 C248 186 258 238 256 326 Z"
          fill="#5B3D22" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
    <!-- Deep starry emerald canopy arch -->
    <path d="M74 34 L276 34 L276 154 C244 134 210 124 175 124 C140 124 106 136 74 166 Z" fill="#1F402A"/>
    <path d="M74 134 C112 104 148 96 175 100 C206 96 240 106 276 134 L276 154 C240 132 204 126 175 130 C142 126 108 138 74 166 Z" fill="#356436" opacity="0.88"/>
    <!-- Cascading golden-chartreuse weeping willow fronds -->
    <g fill="none" stroke-linecap="round">
      <g stroke="#79A842" stroke-width="2.6" opacity="0.85">
        <path d="M88 122 Q82 184 94 252"/>
        <path d="M106 112 Q100 176 112 244"/>
        <path d="M126 110 Q120 170 132 230"/>
        <path d="M148 116 Q142 162 150 208"/>
        <path d="M206 114 Q212 164 204 212"/>
        <path d="M226 108 Q236 168 224 236"/>
        <path d="M246 114 Q256 178 244 248"/>
        <path d="M264 126 Q272 188 262 254"/>
      </g>
      <g stroke="#D1E87A" stroke-width="1.8" opacity="0.92">
        <path d="M92 120 Q87 180 98 242"/>
        <path d="M112 108 Q108 170 118 232"/>
        <path d="M134 114 Q130 162 138 214"/>
        <path d="M216 112 Q222 164 214 222"/>
        <path d="M238 110 Q246 170 236 238"/>
        <path d="M256 122 Q264 180 254 242"/>
      </g>
    </g>
    <!-- Delicate willow leaf clusters along fronds -->
    <g fill="#BBD964" stroke="#456625" stroke-width="0.65">
      <ellipse cx="92" cy="176" rx="2.6" ry="6.5" transform="rotate(-12 92 176)"/>
      <ellipse cx="110" cy="162" rx="2.5" ry="6" transform="rotate(10 110 162)"/>
      <ellipse cx="128" cy="186" rx="2.4" ry="5.8" transform="rotate(-8 128 186)"/>
      <ellipse cx="222" cy="166" rx="2.6" ry="6.4" transform="rotate(14 222 166)"/>
      <ellipse cx="242" cy="192" rx="2.5" ry="6.2" transform="rotate(-10 242 192)"/>
      <ellipse cx="258" cy="172" rx="2.4" ry="5.8" transform="rotate(12 258 172)"/>
    </g>
    <!-- Seated russet storybook fox gazing up at golden sparkles -->
    <g id="{{id}}-fox" transform="translate(148, 250)">
      ${contactShadowEllipse(20, 74, 34, 6.5, 0.32, '#213B18')}
      <!-- Plump curled white-tipped tail -->
      <path d="M14 70 C-14 78 -36 66 -32 48 C-28 34 -10 38 6 52 C14 58 18 65 14 70 Z"
            fill="url(#{{id}}-fox-fur)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <path d="M-32 48 C-30 37 -18 36 -11 45 C-15 51 -19 56 -28 54 C-31 53 -32 51 -32 48 Z"
            fill="#FFF7E6" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.2"/>
      <!-- Back haunch & seated body -->
      <path d="M4 70 C2 48 12 24 28 16 C38 22 46 44 43 70 C32 76 16 76 4 70 Z"
            fill="url(#{{id}}-fox-fur)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <!-- Soft warm cream chest fur -->
      <path d="M27 22 C36 30 41 48 36 66 C29 61 24 44 27 22 Z" fill="#FFF3DA"/>
      <!-- Neat tucked dark paws -->
      <ellipse cx="36" cy="71" rx="7" ry="3.8" fill="#5C2812" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>
      <ellipse cx="22" cy="72" rx="6.5" ry="3.6" fill="#5C2812" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>
      <!-- Pointed ears with peach inner fur -->
      <path d="M21 5 L14 -14 L30 -3 Z" fill="#C95620" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.7"/>
      <path d="M19 -1 L17 -10 L25 -3 Z" fill="#F9C59B"/>
      <path d="M31 -2 L37 -17 L43 -4 Z" fill="#C95620" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.7"/>
      <path d="M34 -4 L37 -12 L40 -5 Z" fill="#F9C59B"/>
      <!-- Uplifted fox head & cream cheek ruff -->
      <path d="M17 16 C17 3 28 -7 49 -9 C47 5 42 15 33 21 C26 24 19 22 17 16 Z"
            fill="url(#{{id}}-fox-fur)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <path d="M24 18 C32 16 40 10 46 -2 C44 10 38 18 30 21 C26 22 23 20 24 18 Z" fill="#FFF5DF"/>
      <!-- Expressive eye & dark button nose -->
      <circle cx="34" cy="3.5" r="2.5" fill="#2A140B"/>
      <circle cx="34.8" cy="2.6" r="0.85" fill="#FFFDF6"/>
      <ellipse cx="48.5" cy="-8" rx="2.7" ry="2.2" fill="#2A140B"/>
    </g>
    <!-- Pink foxglove spire on right bank -->
    <g transform="translate(244, 266)">
      <path d="M0 84 Q4 44 5 0" fill="none" stroke="#366227" stroke-width="2.4"/>
      <ellipse cx="-6" cy="14" rx="5.5" ry="7" transform="rotate(-24 -6 14)" fill="#F7ABC3" stroke="${STORYBOOK_INK.rose}" stroke-width="1.1"/>
      <ellipse cx="7" cy="24" rx="6" ry="7.5" transform="rotate(20 7 24)" fill="#EE87A7" stroke="${STORYBOOK_INK.rose}" stroke-width="1.1"/>
      <ellipse cx="-6" cy="38" rx="6.5" ry="8" transform="rotate(-22 -6 38)" fill="#F59FB9" stroke="${STORYBOOK_INK.rose}" stroke-width="1.1"/>
      <ellipse cx="7" cy="52" rx="6.8" ry="8.5" transform="rotate(18 7 52)" fill="#E37396" stroke="${STORYBOOK_INK.rose}" stroke-width="1.1"/>
      <ellipse cx="-5" cy="64" rx="6.5" ry="8" transform="rotate(-18 -5 64)" fill="#F296B3" stroke="${STORYBOOK_INK.rose}" stroke-width="1.1"/>
    </g>
    <!-- Left meadow daisies -->
    ${coverDaisyMarkup(96, 344, 7)}
    ${coverDaisyMarkup(114, 358, 6.2)}
    ${coverDaisyMarkup(132, 346, 5.5)}
    ${coverDaisyMarkup(104, 372, 5.4)}
    <!-- Floating twilight fireflies & stars -->
    <path d="${sparkleGlintPath(176, 152, 7.5)}" fill="#FFF8C8"/>
    <path d="${sparkleGlintPath(206, 190, 5.5)}" fill="#FFF8C8"/>
    <path d="${sparkleGlintPath(146, 198, 4.8)}" fill="#FFF8C8"/>
    <circle cx="122" cy="76" r="1.6" fill="#FFF7C8" opacity="0.88"/>
    <circle cx="164" cy="64" r="1.9" fill="#FFF7C8" opacity="0.92"/>
    <circle cx="212" cy="72" r="1.6" fill="#FFF7C8" opacity="0.86"/>
    <circle cx="238" cy="96" r="1.5" fill="#FFF7C8" opacity="0.78"/>
    <!-- Paper-tooth painterly unification -->
    <rect x="74" y="34" width="202" height="360" fill="url(#{{id}}-tooth)" opacity="0.5"/>
  </g>
  ${storybookHardcoverGiltOverlay('{{id}}', 'leaf')}`,
  },

  // 3. library-book-willow-lake (Matching 02-My-Books.png series sibling)
  {
    id: 'library-book-willow-lake',
    name: 'Willow Lake cover illustration',
    ariaLabel:
      'Lake-teal embossed hardcover of Willow Lake depicting weeping willows over a twilight blue lake with blooming pink waterlilies',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    ${storybookHardcoverDefs('{{id}}', {
      clothStops: [
        [0, '#3D6F82'],
        [0.48, '#284D5F'],
        [1, '#193342'],
      ],
      spineStops: [
        [0, '#132732'],
        [0.36, '#325F72'],
        [0.72, '#214455'],
        [1, '#142A36'],
      ],
      toothLight: '#E0F3F8',
      toothDark: '#0F222C',
      seed: 719,
    })}
    ${linGrad(
      '{{id}}-sky',
      [
        [0, '#4E7FA8'],
        [0.38, '#8CBAD7'],
        [0.74, '#FBE9BE'],
        [1, '#F7D29B'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-lake',
      [
        [0, '#8EC0DC'],
        [0.35, '#5E96BF'],
        [0.78, '#3B6F99'],
        [1, '#264E72'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${radGrad(
      '{{id}}-sun',
      [
        [0, '#FFFDF0', 0.95],
        [0.42, '#FDE59D', 0.6],
        [1, '#FDE59D', 0],
      ],
      0.56,
      0.5,
      0.5,
    )}
    <clipPath id="{{id}}-art-clip">
      <rect x="76" y="35" width="198" height="358" rx="7"/>
    </clipPath>
  </defs>
  ${storybookHardcoverBack('{{id}}', '#F5D576', '#214454')}
  <g id="{{id}}-scene" clip-path="url(#{{id}}-art-clip)" stroke-linecap="round" stroke-linejoin="round">
    <rect x="74" y="34" width="202" height="224" fill="url(#{{id}}-sky)"/>
    <circle cx="192" cy="196" r="68" fill="url(#{{id}}-sun)"/>
    <!-- Misty far hills & wooded lake shore -->
    <path d="M74 218 Q120 184 166 202 Q216 178 276 206 L276 244 L74 244 Z" fill="#7D8EB0" opacity="0.72"/>
    <path d="M74 234 Q134 210 198 228 Q242 216 276 230 L276 254 L74 254 Z" fill="#5D875C"/>
    <!-- Tranquil shimmering lake -->
    <rect x="74" y="246" width="202" height="148" fill="url(#{{id}}-lake)"/>
    <!-- Golden sunset water reflections -->
    <g fill="#FFF5C8" opacity="0.58">
      <ellipse cx="192" cy="260" rx="28" ry="3.2"/>
      <ellipse cx="188" cy="272" rx="36" ry="3.4"/>
      <ellipse cx="196" cy="285" rx="24" ry="2.8"/>
      <ellipse cx="182" cy="298" rx="18" ry="2.4"/>
    </g>
    <path d="M96 278 Q128 274 156 280 M210 356 Q238 352 264 358 M92 368 Q124 364 152 370"
          fill="none" stroke="#DCF3FC" stroke-width="1.5" opacity="0.52"/>
    <!-- Floating lily pads with pink waterlilies -->
    <g>
      <path d="M138 340 m-36 0 a36 13 0 1 0 72 0 a36 13 0 1 0 -72 0 M138 340 L170 336"
            fill="#578B44" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>
      <path d="M218 320 m-28 0 a28 10 0 1 0 56 0 a28 10 0 1 0 -56 0 M218 320 L192 318"
            fill="#4D7E3D" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.35"/>
      <ellipse cx="176" cy="364" rx="22" ry="8" fill="#467537" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.2"/>
      <!-- Waterlily 1 (foreground left) -->
      <g transform="translate(136, 333)">
        <ellipse cx="-10" cy="1" rx="8" ry="4" transform="rotate(-14 -10 1)" fill="#F39BB6" stroke="${STORYBOOK_INK.rose}" stroke-width="0.9"/>
        <ellipse cx="10" cy="1" rx="8" ry="4" transform="rotate(14 10 1)" fill="#F39BB6" stroke="${STORYBOOK_INK.rose}" stroke-width="0.9"/>
        <ellipse cx="-6" cy="-4" rx="6.5" ry="4" transform="rotate(-34 -6 -4)" fill="#FBD0DF" stroke="${STORYBOOK_INK.rose}" stroke-width="0.85"/>
        <ellipse cx="6" cy="-4" rx="6.5" ry="4" transform="rotate(34 6 -4)" fill="#FBD0DF" stroke="${STORYBOOK_INK.rose}" stroke-width="0.85"/>
        <ellipse cx="0" cy="-6" rx="5" ry="6" fill="#FFE8F0" stroke="${STORYBOOK_INK.rose}" stroke-width="0.85"/>
        <circle cx="0" cy="-2" r="3.4" fill="#F8CF58"/>
      </g>
      <!-- Waterlily 2 (mid-right) -->
      <g transform="translate(218, 314) scale(0.84)">
        <ellipse cx="-10" cy="1" rx="8" ry="4" transform="rotate(-14 -10 1)" fill="#F295B2" stroke="${STORYBOOK_INK.rose}" stroke-width="0.9"/>
        <ellipse cx="10" cy="1" rx="8" ry="4" transform="rotate(14 10 1)" fill="#F295B2" stroke="${STORYBOOK_INK.rose}" stroke-width="0.9"/>
        <ellipse cx="-5" cy="-4" rx="6" ry="4" transform="rotate(-32 -5 -4)" fill="#FBD0DF" stroke="${STORYBOOK_INK.rose}" stroke-width="0.85"/>
        <ellipse cx="5" cy="-4" rx="6" ry="4" transform="rotate(32 5 -4)" fill="#FBD0DF" stroke="${STORYBOOK_INK.rose}" stroke-width="0.85"/>
        <ellipse cx="0" cy="-6" rx="4.6" ry="5.6" fill="#FFE8F0" stroke="${STORYBOOK_INK.rose}" stroke-width="0.85"/>
        <circle cx="0" cy="-2" r="3" fill="#F8CF58"/>
      </g>
    </g>
    <!-- Foreground grassy bank & cattails on right -->
    <path d="M234 394 Q248 354 276 348 L276 394 Z" fill="#416D36" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.4"/>
    <path d="M254 374 L250 314 M264 374 L262 324" fill="none" stroke="#36592B" stroke-width="2"/>
    <ellipse cx="250" cy="322" rx="3.4" ry="9" fill="#6F4324" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1"/>
    <ellipse cx="262" cy="331" rx="3" ry="8" fill="#6F4324" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1"/>
    <!-- Left willow tree trunk & organic arching bough -->
    <path d="M74 286 C78 230 88 178 114 136 C120 128 130 122 140 120 C124 138 112 166 105 204 C114 190 124 180 136 174 C118 192 106 220 98 286 Z"
          fill="#6B4A2D" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.65"/>
    <path d="M84 274 C88 224 96 178 116 142" fill="none" stroke="#9C7349" stroke-width="1.7" opacity="0.56"/>
    <path d="M74 34 L276 34 L276 136 C234 114 196 106 164 112 C126 118 96 134 74 156 Z" fill="#2D5836"/>
    <g fill="none" stroke-linecap="round">
      <g stroke="#7CA84B" stroke-width="2.5" opacity="0.86">
        <path d="M90 104 Q86 168 96 232"/>
        <path d="M112 96 Q106 162 118 224"/>
        <path d="M136 96 Q130 154 140 206"/>
        <path d="M222 96 Q230 158 218 216"/>
        <path d="M244 102 Q254 166 242 230"/>
        <path d="M264 114 Q272 172 262 232"/>
      </g>
      <g stroke="#CBE27A" stroke-width="1.65" opacity="0.9">
        <path d="M96 102 Q92 164 102 222"/>
        <path d="M120 94 Q114 156 126 212"/>
        <path d="M232 96 Q240 158 228 216"/>
        <path d="M254 106 Q262 166 250 222"/>
      </g>
    </g>
    <!-- Soft twilight sparkles -->
    <path d="${sparkleGlintPath(172, 146, 6.2)}" fill="#FFF8CC"/>
    <path d="${sparkleGlintPath(202, 164, 4.8)}" fill="#FFF8CC"/>
    <rect x="74" y="34" width="202" height="360" fill="url(#{{id}}-tooth)" opacity="0.48"/>
  </g>
  ${storybookHardcoverGiltOverlay('{{id}}', 'diamond')}`,
  },

  // 4. library-book-little-willow (Matching 02-My-Books.png series sibling)
  {
    id: 'library-book-little-willow',
    name: 'Little Willow cover illustration',
    ariaLabel:
      'Sage-green embossed hardcover of Little Willow depicting a sweet brown woodland rabbit in a sunlit daisy meadow beneath willow boughs',
    viewBox: '0 0 320 440',
    group: 'library',
    body: `
  <defs>
    ${storybookHardcoverDefs('{{id}}', {
      clothStops: [
        [0, '#588246'],
        [0.48, '#3D6231'],
        [1, '#26411F'],
      ],
      spineStops: [
        [0, '#1D3318'],
        [0.36, '#487039'],
        [0.72, '#325228'],
        [1, '#1E3519'],
      ],
      toothLight: '#EDF6D4',
      toothDark: '#162812',
      seed: 727,
    })}
    ${linGrad(
      '{{id}}-meadow',
      [
        [0, '#A5CE84'],
        [0.28, '#E6F4C0'],
        [0.64, '#B5D67B'],
        [1, '#54823B'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${radGrad(
      '{{id}}-sunbeam',
      [
        [0, '#FFFCE0', 0.9],
        [0.5, '#F8EFAA', 0.42],
        [1, '#F8EFAA', 0],
      ],
      0.52,
      0.46,
      0.54,
    )}
    ${linGrad(
      '{{id}}-bunny',
      [
        [0, '#DEB082'],
        [0.52, '#BD8959'],
        [1, '#8F5E34'],
      ],
      0.2,
      0,
      0.85,
      1,
    )}
    <clipPath id="{{id}}-art-clip">
      <rect x="76" y="35" width="198" height="358" rx="7"/>
    </clipPath>
  </defs>
  ${storybookHardcoverBack('{{id}}', '#F5D576', '#2F5125')}
  <g id="{{id}}-scene" clip-path="url(#{{id}}-art-clip)" stroke-linecap="round" stroke-linejoin="round">
    <rect x="74" y="34" width="202" height="360" fill="url(#{{id}}-meadow)"/>
    <ellipse cx="176" cy="212" rx="96" ry="96" fill="url(#{{id}}-sunbeam)"/>
    <!-- Rolling sunlit meadow hills -->
    <path d="M74 276 Q136 244 198 268 Q238 254 276 270 L276 340 L74 340 Z" fill="#84B153"/>
    <path d="M74 316 Q132 296 196 312 Q240 302 276 314 L276 394 L74 394 Z" fill="#5D8C3F" stroke="${STORYBOOK_INK.leaf}" stroke-width="1.4"/>
    <path d="M88 322 Q140 310 194 322" fill="none" stroke="#B6DA72" stroke-width="2" opacity="0.6"/>
    <!-- Arching willow canopy & sunlit trailing fronds -->
    <path d="M74 34 L276 34 L276 144 C236 120 198 110 175 112 C144 112 108 124 74 150 Z" fill="#325F2C"/>
    <path d="M74 128 C114 98 150 92 175 94 C204 92 238 100 276 126 L276 144 C238 122 204 116 175 118 C144 116 110 128 74 150 Z" fill="#4C8239" opacity="0.9"/>
    <g fill="none" stroke-linecap="round">
      <g stroke="#8BB94A" stroke-width="2.5" opacity="0.88">
        <path d="M90 106 Q84 170 96 232"/>
        <path d="M114 98 Q108 160 120 218"/>
        <path d="M236 98 Q244 160 232 222"/>
        <path d="M258 108 Q266 172 254 234"/>
      </g>
      <g stroke="#D9EC84" stroke-width="1.75" opacity="0.92">
        <path d="M96 106 Q92 164 102 222"/>
        <path d="M122 96 Q116 152 126 206"/>
        <path d="M244 98 Q252 158 240 216"/>
      </g>
    </g>
    <!-- Little fluttering butter-yellow butterfly -->
    <g transform="translate(208, 210) rotate(-14)">
      <ellipse cx="-6" cy="-4" rx="7" ry="4.8" fill="#FCE694" stroke="${STORYBOOK_INK.gold}" stroke-width="1"/>
      <ellipse cx="6" cy="-4" rx="7" ry="4.8" fill="#FCE694" stroke="${STORYBOOK_INK.gold}" stroke-width="1"/>
      <ellipse cx="-4.5" cy="3" rx="4.8" ry="3.5" fill="#F8D26A" stroke="${STORYBOOK_INK.gold}" stroke-width="0.9"/>
      <ellipse cx="4.5" cy="3" rx="4.8" ry="3.5" fill="#F8D26A" stroke="${STORYBOOK_INK.gold}" stroke-width="0.9"/>
      <line x1="0" y1="-6" x2="0" y2="6" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
    </g>
    <!-- Charming seated storybook woodland rabbit -->
    <g id="{{id}}-rabbit" transform="translate(148, 256)">
      ${contactShadowEllipse(24, 82, 32, 6.2, 0.3, '#27441A')}
      <!-- Fluffy cream cottontail -->
      <circle cx="-1" cy="68" r="10.5" fill="#FFF8E8" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
      <circle cx="-3" cy="65" r="4.5" fill="#FFFFFF" opacity="0.7"/>
      <!-- Upright ears with warm pink inner lining -->
      <ellipse cx="21" cy="0" rx="6.2" ry="19" transform="rotate(-14 21 0)" fill="url(#{{id}}-bunny)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <ellipse cx="21.5" cy="1" rx="3" ry="12" transform="rotate(-14 21.5 1)" fill="#F3B8B2"/>
      <ellipse cx="33" cy="1" rx="6.2" ry="19" transform="rotate(11 33 1)" fill="url(#{{id}}-bunny)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <ellipse cx="32.5" cy="2" rx="3" ry="12" transform="rotate(11 32.5 2)" fill="#F3B8B2"/>
      <!-- Plump bunny body & cream tummy -->
      <path d="M5 74 C1 52 10 32 26 30 C41 30 48 48 44 74 C36 81 13 81 5 74 Z"
            fill="url(#{{id}}-bunny)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <path d="M27 36 C36 42 40 58 35 74 C27 72 22 54 27 36 Z" fill="#FFF3DC"/>
      <!-- Cute tucked paws -->
      <ellipse cx="36" cy="77" rx="9" ry="4.4" fill="#CE9B6B" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
      <ellipse cx="18" cy="78" rx="8" ry="4.2" fill="#B88354" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
      <!-- Gentle bunny head -->
      <ellipse cx="29" cy="25" rx="16.5" ry="14.5" fill="url(#{{id}}-bunny)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.9"/>
      <ellipse cx="36" cy="29" rx="7" ry="5.2" fill="#FFF3DC"/>
      <!-- Bright eye, pink nose & whiskers -->
      <circle cx="34" cy="22.5" r="2.6" fill="#2B150B"/>
      <circle cx="34.9" cy="21.6" r="0.9" fill="#FFFDF6"/>
      <ellipse cx="44" cy="26.5" rx="2.3" ry="1.7" fill="#D97C86"/>
      <path d="M44 29 L52 28 M44 30.5 L51 32" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="0.9" opacity="0.65"/>
    </g>
    <!-- Meadow daisies & sunny buttercups -->
    ${coverDaisyMarkup(106, 352, 7)}
    ${coverDaisyMarkup(126, 368, 5.8)}
    ${coverDaisyMarkup(232, 348, 6.8)}
    ${coverDaisyMarkup(216, 366, 5.6)}
    <circle cx="96" cy="332" r="3.4" fill="#FBE06E" stroke="${STORYBOOK_INK.gold}" stroke-width="0.8"/>
    <circle cx="248" cy="332" r="3.2" fill="#FBE06E" stroke="${STORYBOOK_INK.gold}" stroke-width="0.8"/>
    <path d="${sparkleGlintPath(158, 168, 6.4)}" fill="#FFF9CE"/>
    <path d="${sparkleGlintPath(192, 144, 5)}" fill="#FFF9CE"/>
    <rect x="74" y="34" width="202" height="360" fill="url(#{{id}}-tooth)" opacity="0.46"/>
  </g>
  ${storybookHardcoverGiltOverlay('{{id}}', 'leaf')}`,
  },

  // 5. library-reading-paper (Matching 10-Reading-Log.png)
  {
    id: 'library-reading-paper',
    name: 'Paper book format icon',
    ariaLabel:
      'Illustrated open crimson hardcover paper storybook with fanned cream pages, woodland vignette, and forest-green silk ribbon bookmark',
    viewBox: '0 0 240 180',
    group: 'library',
    body: `
  <defs>
    ${linGrad(
      '{{id}}-cover',
      [
        [0, '#C25140'],
        [0.52, '#9A362B'],
        [1, '#6E221B'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-page-l',
      [
        [0, '#FFFDF5'],
        [0.62, '#F7EAD0'],
        [0.9, '#E6D0A7'],
        [1, '#CBB082'],
      ],
      0,
      0,
      1,
      0.15,
    )}
    ${linGrad(
      '{{id}}-page-r',
      [
        [0, '#CBB082'],
        [0.12, '#E8D3AC'],
        [0.44, '#F9EED7'],
        [1, '#FFFDF6'],
      ],
      0,
      0.15,
      1,
      0,
    )}
    ${linGrad(
      '{{id}}-ribbon',
      [
        [0, '#6A9656'],
        [0.55, '#48703A'],
        [1, '#2D4D25'],
      ],
      0,
      0,
      1,
      1,
    )}
    ${paperToothPattern('{{id}}-tooth', '#FFFDF4', '#7C532E', 733, 0.16, 0.14)}
  </defs>
  <g id="{{id}}-paper-book" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(120, 152, 102, 11, 0.25, '#3E1E0D')}
    <!-- Crimson cloth hardcover open boards with brass corner tips -->
    <path d="M14 140 L28 40 Q76 32 120 49 Q164 32 212 40 L226 140 Q168 129 120 149 Q72 129 14 140 Z"
          fill="url(#{{id}}-cover)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <path d="M18 134 L25 133 M222 134 L215 133" stroke="#F4CE6A" stroke-width="2.2"/>
    <!-- Fanned cream page-block edges beneath the top open spread -->
    <path d="M22 134 L34 38 Q78 28 120 44 L120 142 Q76 124 22 134 Z"
          fill="#EBD7B1" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    <path d="M218 134 L206 38 Q162 28 120 44 L120 142 Q164 124 218 134 Z"
          fill="#EBD7B1" stroke="${STORYBOOK_INK.wood}" stroke-width="2"/>
    <path d="M26 129 Q74 119 118 137 M214 129 Q166 119 122 137" fill="none" stroke="#BFA274" stroke-width="1.2"/>
    <!-- Top open curved parchment pages -->
    <path d="M30 124 L40 31 Q80 21 120 40 L120 135 Q80 116 30 124 Z"
          fill="url(#{{id}}-page-l)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
    <path d="M210 124 L200 31 Q160 21 120 40 L120 135 Q160 116 210 124 Z"
          fill="url(#{{id}}-page-r)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
    <path d="M30 124 L40 31 Q80 21 120 40 Q160 21 200 31 L210 124 Q160 116 120 135 Q80 116 30 124 Z"
          fill="url(#{{id}}-tooth)" opacity="0.65"/>
    <!-- Left page: illuminated drop-cap + warm sepia lines -->
    <rect x="52" y="45" width="18" height="20" rx="3" fill="#F2D794" stroke="${STORYBOOK_INK.gold}" stroke-width="1.3"/>
    <path d="M57 60 L61 50 L65 60 M58.5 57 L63.5 57" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
    <g stroke="#7C5638" stroke-width="1.8" opacity="0.72">
      <line x1="76" y1="50" x2="106" y2="53"/>
      <line x1="76" y1="61" x2="106" y2="64"/>
      <line x1="49" y1="76" x2="105" y2="80"/>
      <line x1="47" y1="89" x2="105" y2="93"/>
      <line x1="45" y1="102" x2="96" y2="105"/>
    </g>
    <!-- Right page: miniature storybook willow-and-hill vignette -->
    <rect x="135" y="44" width="52" height="40" rx="4" fill="#EEF4DE" stroke="${STORYBOOK_INK.gold}" stroke-width="1.3"/>
    <path d="M136 74 Q161 65 186 75 L186 83 L136 83 Z" fill="#82AC56"/>
    <path d="M148 74 C150 60 158 52 170 50" fill="none" stroke="#6B4426" stroke-width="2"/>
    <path d="M154 50 Q152 60 155 68 M164 49 Q164 59 167 66 M174 52 Q176 60 173 67" fill="none" stroke="#5F8D3C" stroke-width="1.4"/>
    <circle cx="176" cy="54" r="2.6" fill="#F6CA54"/>
    <g stroke="#7C5638" stroke-width="1.8" opacity="0.72">
      <line x1="136" y1="95" x2="188" y2="92"/>
      <line x1="136" y1="106" x2="178" y2="103"/>
    </g>
    <!-- Center spine shadow crease -->
    <line x1="120" y1="40" x2="120" y2="136" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6" opacity="0.62"/>
    <!-- Draped emerald-sage silk ribbon bookmark with gold stitch -->
    <path d="M115 134 L127 134 L132 170 L121 160 L110 170 Z"
          fill="url(#{{id}}-ribbon)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2"/>
    <path d="M121 138 L121 155" fill="none" stroke="#F4D57A" stroke-width="1.15" stroke-dasharray="2.5 2.5" opacity="0.85"/>
  </g>`,
  },

  // 6. library-reading-device (Matching 10-Reading-Log.png right panel & Kindle button)
  {
    id: 'library-reading-device',
    name: 'Kindle e-reader format icon',
    ariaLabel:
      'Warm cream-framed e-reader tablet displaying a monochrome sepia-ink storybook illustration of a fox beneath a weeping willow',
    viewBox: '0 0 180 240',
    group: 'library',
    body: `
  <defs>
    ${linGrad(
      '{{id}}-bezel',
      [
        [0, '#FDF5E6'],
        [0.45, '#F0DFC2'],
        [0.88, '#D9C09A'],
        [1, '#C3A67C'],
      ],
      0.1,
      0,
      0.95,
      1,
    )}
    ${linGrad(
      '{{id}}-screen',
      [
        [0, '#F5EFE2'],
        [0.65, '#ECE3CE'],
        [1, '#E0D4BA'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-screen-ao',
      [
        [0, '#4E3119', 0.2],
        [0.24, '#4E3119', 0],
      ],
      0,
      0,
      0,
      1,
    )}
    ${paperToothPattern('{{id}}-tooth', '#FFFDF6', '#6F5438', 739, 0.16, 0.16)}
  </defs>
  <g id="{{id}}-device" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(90, 229, 64, 7, 0.24, '#3D200E')}
    <!-- Warm matte cream e-reader chassis -->
    <rect x="20" y="12" width="140" height="214" rx="18" fill="url(#{{id}}-bezel)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.8"/>
    <rect x="20" y="12" width="140" height="214" rx="18" fill="url(#{{id}}-tooth)" opacity="0.45"/>
    <!-- Soft inner chamfer highlight -->
    <rect x="24" y="16" width="132" height="206" rx="15" fill="none" stroke="#FFFDF6" stroke-width="1.35" opacity="0.62"/>
    <circle cx="90" cy="21" r="2" fill="#B59870"/>
    <!-- Recessed e-ink paper display -->
    <rect x="33" y="29" width="114" height="162" rx="6" fill="url(#{{id}}-screen)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.2"/>
    <rect x="33" y="29" width="114" height="162" rx="6" fill="url(#{{id}}-tooth)" opacity="0.65"/>
    <rect x="34" y="30" width="112" height="16" rx="5" fill="url(#{{id}}-screen-ao)"/>
    <!-- Delicate sepia-ink woodcut engraving inside e-ink screen -->
    <rect x="41" y="38" width="98" height="106" rx="3" fill="none" stroke="#7A5D42" stroke-width="1.2" opacity="0.78"/>
    <!-- Woodcut rolling hill & willow boughs -->
    <path d="M42 128 Q84 114 138 130 L138 143 L42 143 Z" fill="#C9BC9F" opacity="0.55"/>
    <path d="M42 128 Q84 114 138 130" fill="none" stroke="#5D412A" stroke-width="1.6"/>
    <path d="M48 128 C52 98 62 72 82 54 C74 72 68 92 66 126 Z" fill="#7D6045" opacity="0.72" stroke="#5A3F29" stroke-width="1.15"/>
    <path d="M42 46 C62 40 88 40 112 46 C122 49 130 53 138 56" fill="none" stroke="#5A3F29" stroke-width="2" opacity="0.7"/>
    <g fill="none" stroke="#6E523A" stroke-width="1.45" opacity="0.86">
      <path d="M62 48 Q58 76 64 102"/>
      <path d="M78 44 Q74 74 80 96"/>
      <path d="M96 44 Q94 70 98 92"/>
      <path d="M114 46 Q118 76 112 102"/>
      <path d="M126 52 Q130 78 124 102"/>
    </g>
    <!-- Woodcut sitting fox silhouette -->
    <g fill="#6B4D35" stroke="#4D3320" stroke-width="1.2">
      <path d="M84 128 C72 128 68 120 74 115 C78 113 84 118 88 122 Z"/>
      <path d="M86 128 C87 115 92 106 99 102 C104 108 106 119 103 128 Z"/>
      <path d="M94 102 C95 94 102 89 111 89 C110 96 106 101 100 104 Z"/>
      <path d="M96 94 L94 86 L101 91 Z"/>
      <path d="M102 91 L106 85 L108 92 Z"/>
    </g>
    <!-- Crescent & stars in sepia ink -->
    <path d="M124 54 C120 58 114 57 112 52 C110 48 113 43 118 42 C115 46 116 51 124 54 Z" fill="#6F533A"/>
    <circle cx="88" cy="54" r="1.4" fill="#6F533A"/>
    <circle cx="104" cy="60" r="1.2" fill="#6F533A"/>
    <!-- E-ink serif caption lines & subtle progress rule -->
    <g stroke="#6E523A" stroke-width="1.65" opacity="0.82">
      <line x1="46" y1="157" x2="134" y2="157"/>
      <line x1="46" y1="168" x2="122" y2="168"/>
      <line x1="46" y1="179" x2="96" y2="179"/>
    </g>
    <line x1="112" y1="179" x2="134" y2="179" stroke="#A68B66" stroke-width="2.2"/>
    <!-- Tactile oval home pill button -->
    <rect x="72" y="203" width="36" height="10" rx="5" fill="#D5BC94" stroke="${STORYBOOK_INK.wood}" stroke-width="1.75"/>
    <line x1="78" y1="206.2" x2="102" y2="206.2" stroke="#FFF9E8" stroke-width="1.15" opacity="0.75"/>
  </g>`,
  },

  // 7. library-completed-book (Matching 03-Finishing-a-Book.png & 09-Reading-Again.png)
  {
    id: 'library-completed-book',
    name: 'Finished book celebration emblem',
    ariaLabel:
      'Forest-green gilded storybook wrapped with a beveled golden star ribbon bookmark surrounded by celebration sparkles and laurel sprigs',
    viewBox: '0 0 240 240',
    group: 'library',
    body: `
  <defs>
    ${radGrad(
      '{{id}}-aura',
      [
        [0, '#FFF8C4', 0.92],
        [0.44, '#F9DC74', 0.42],
        [0.78, '#F4C64E', 0.12],
        [1, '#F4C64E', 0],
      ],
      0.5,
      0.5,
      0.48,
    )}
    ${linGrad(
      '{{id}}-cover',
      [
        [0, '#447240'],
        [0.52, '#2B4E2B'],
        [1, '#1A341B'],
      ],
      0.1,
      0,
      0.9,
      1,
    )}
    ${linGrad(
      '{{id}}-gold',
      [
        [0, '#FFF6C0'],
        [0.32, '#F7CE5E'],
        [0.74, '#D6972C'],
        [1, '#A46517'],
      ],
      0.1,
      0,
      0.9,
      1,
    )}
    ${paperToothPattern('{{id}}-tooth', '#FFF7D6', '#142614', 743, 0.16, 0.15)}
  </defs>
  <g id="{{id}}-glow" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="120" cy="120" r="110" fill="url(#{{id}}-aura)"/>
    <!-- Golden celebratory laurel sprigs flanking the book -->
    <g fill="#EBB948" stroke="${STORYBOOK_INK.gold}" stroke-width="1.15">
      <path d="M46 196 C28 176 24 146 34 118" fill="none" stroke="${STORYBOOK_INK.gold}" stroke-width="2"/>
      <ellipse cx="32" cy="176" rx="7.5" ry="3.6" transform="rotate(-38 32 176)"/>
      <ellipse cx="26" cy="156" rx="7.5" ry="3.6" transform="rotate(-18 26 156)"/>
      <ellipse cx="28" cy="136" rx="7" ry="3.4" transform="rotate(10 28 136)"/>
      <ellipse cx="40" cy="166" rx="6.8" ry="3.2" transform="rotate(28 40 166)"/>
      <ellipse cx="38" cy="144" rx="6.6" ry="3.1" transform="rotate(42 38 144)"/>

      <path d="M194 196 C212 176 216 146 206 118" fill="none" stroke="${STORYBOOK_INK.gold}" stroke-width="2"/>
      <ellipse cx="208" cy="176" rx="7.5" ry="3.6" transform="rotate(38 208 176)"/>
      <ellipse cx="214" cy="156" rx="7.5" ry="3.6" transform="rotate(18 214 156)"/>
      <ellipse cx="212" cy="136" rx="7" ry="3.4" transform="rotate(-10 212 136)"/>
      <ellipse cx="200" cy="166" rx="6.8" ry="3.2" transform="rotate(-28 200 166)"/>
      <ellipse cx="202" cy="144" rx="6.6" ry="3.1" transform="rotate(-42 202 144)"/>
    </g>
    <!-- Warm starburst celebration sparkles -->
    <path d="${sparkleGlintPath(38, 56, 13)}" fill="#FFF8C8" stroke="${STORYBOOK_INK.gold}" stroke-width="1"/>
    <path d="${sparkleGlintPath(204, 58, 12)}" fill="#FFF8C8" stroke="${STORYBOOK_INK.gold}" stroke-width="1"/>
    <path d="${sparkleGlintPath(120, 22, 9.5)}" fill="#FFF8C8" stroke="${STORYBOOK_INK.gold}" stroke-width="0.9"/>
    <path d="${sparkleGlintPath(28, 102, 7.5)}" fill="#FFF8C8" stroke="${STORYBOOK_INK.gold}" stroke-width="0.85"/>
    <path d="${sparkleGlintPath(212, 104, 7.5)}" fill="#FFF8C8" stroke="${STORYBOOK_INK.gold}" stroke-width="0.85"/>
    <circle cx="56" cy="36" r="2.8" fill="#FFF8CA"/>
    <circle cx="186" cy="38" r="2.6" fill="#FFF8CA"/>
  </g>
  <g id="{{id}}-book" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(122, 208, 72, 8, 0.28, '#3B1E0C')}
    <!-- Thick cream gilt page block -->
    <path d="M58 192 L182 192 C186 192 188 196 187 201 C186 205 182 208 177 208 L62 208 C54 208 49 202 51 196 Z"
          fill="#F5E5C2" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
    <line x1="60" y1="198" x2="180" y2="198" stroke="#C5A879" stroke-width="1.2"/>
    <line x1="61" y1="203" x2="178" y2="203" stroke="#C5A879" stroke-width="1.1"/>
    <!-- Rounded emerald spine with raised gold bands -->
    <path d="M48 52 C48 44 55 40 66 40 L70 40 L70 198 L64 198 C54 198 48 193 48 186 Z"
          fill="#1D3A1F" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <path d="M50 66 Q59 64 68 66 M50 172 Q59 170 68 172" fill="none" stroke="#F4CF6C" stroke-width="2.2"/>
    <!-- Forest-green embossed front cover -->
    <rect x="65" y="40" width="123" height="158" rx="8" fill="url(#{{id}}-cover)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <rect x="65" y="40" width="123" height="158" rx="8" fill="url(#{{id}}-tooth)" opacity="0.65"/>
    <!-- Double antique-gold frame & central crest -->
    <rect x="75" y="50" width="103" height="138" rx="5" fill="none" stroke="url(#{{id}}-gold)" stroke-width="2.4"/>
    <rect x="80" y="55" width="93" height="128" rx="3" fill="none" stroke="#F6DA86" stroke-width="1" opacity="0.72"/>
    <circle cx="126" cy="142" r="24" fill="#1F3E22" stroke="url(#{{id}}-gold)" stroke-width="1.8"/>
    <path d="${handDrawnStarPath(126, 142, 13, 5.8)}" fill="url(#{{id}}-gold)" stroke="${STORYBOOK_INK.gold}" stroke-width="1"/>
    <!-- Draped beveled Golden Bookmark ribbon with embossed star -->
    <path d="M132 34 C132 31 136 30 140 30 L162 30 C166 30 168 33 168 38 L168 122 L150 107 L132 122 Z"
          fill="#4A250D" opacity="0.28" transform="translate(2 4)"/>
    <path d="M132 35 C132 31 135 29 140 29 L160 29 C165 29 168 32 168 37 L168 120 L150 105 L132 120 Z"
          fill="url(#{{id}}-gold)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.3"/>
    <path d="M137 35 L163 35" fill="none" stroke="#FFFBE0" stroke-width="1.7" opacity="0.82"/>
    <path d="M137 40 L137 110 L150 99 L163 110 L163 40" fill="none" stroke="#9D6418" stroke-width="1.15" opacity="0.68"/>
    <path d="${handDrawnStarPath(150, 72, 11, 5)}" fill="#FFF8CC" stroke="${STORYBOOK_INK.gold}" stroke-width="1.35"/>
  </g>`,
  },

  // 8. library-closed-door (Matching 05-House-Visits.png center panel!)
  {
    id: 'library-closed-door',
    name: 'Closed visit garden door',
    ariaLabel:
      'Closed moss-green arched wooden cottage garden door with glowing four-pane round window, brass ring knocker, climbing pink roses, lavender, glowing lantern, and mossy stone steps',
    viewBox: '0 0 260 320',
    group: 'library',
    body: `
  <defs>
    ${linGrad(
      '{{id}}-stone',
      [
        [0, '#E3D5BC'],
        [0.48, '#C8B495'],
        [1, '#9E896A'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-door',
      [
        [0, '#6F9556'],
        [0.52, '#52783F'],
        [1, '#39572B'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-door-ao',
      [
        [0, '#223618', 0.48],
        [0.36, '#223618', 0.1],
        [1, '#223618', 0],
      ],
      0,
      0,
      0,
      1,
    )}
    ${radGrad(
      '{{id}}-porthole',
      [
        [0, '#FFFDF0'],
        [0.46, '#FBE28A'],
        [0.84, '#E3A43B'],
        [1, '#BD7A22'],
      ],
      0.48,
      0.44,
      0.56,
    )}
    ${linGrad(
      '{{id}}-brass',
      [
        [0, '#FFF3B6'],
        [0.36, '#F0C054'],
        [0.74, '#C88524'],
        [1, '#8D5514'],
      ],
      0,
      0,
      1,
      1,
    )}
    ${radGrad(
      '{{id}}-lantern-glow',
      [
        [0, '#FFFBE0', 0.85],
        [0.5, '#F9D15F', 0.28],
        [1, '#F9D15F', 0],
      ],
      0.5,
      0.5,
      0.5,
    )}
    ${woodGrainPatterns('{{id}}', 'oak', 751)}
    ${paperToothPattern('{{id}}-tooth', '#FFF9EA', '#5A4126', 757, 0.16, 0.16)}
    <clipPath id="{{id}}-door-clip">
      <path d="M62 274 L62 146 C62 88 92 60 130 60 C168 60 198 88 198 146 L198 274 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-door-vignette" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(130, 309, 114, 9, 0.24, '#362312')}
    <!-- Weathered limestone arched doorway surround with voussoir stone joints -->
    <path d="M36 276 L36 144 C36 62 78 32 130 32 C182 32 224 62 224 144 L224 276 Z"
          fill="url(#{{id}}-stone)" stroke="${STORYBOOK_INK.wood}" stroke-width="2.8"/>
    <path d="M36 276 L36 144 C36 62 78 32 130 32 C182 32 224 62 224 144 L224 276 Z"
          fill="url(#{{id}}-tooth)" opacity="0.72"/>
    <g stroke="#8A7456" stroke-width="1.4" opacity="0.72">
      <line x1="38" y1="224" x2="62" y2="224"/>
      <line x1="38" y1="172" x2="62" y2="172"/>
      <line x1="198" y1="224" x2="222" y2="224"/>
      <line x1="198" y1="172" x2="222" y2="172"/>
      <line x1="46" y1="112" x2="69" y2="120"/>
      <line x1="214" y1="112" x2="191" y2="120"/>
      <line x1="76" y1="54" x2="90" y2="74"/>
      <line x1="184" y1="54" x2="170" y2="74"/>
    </g>
    <!-- Recessed moss-sage wooden plank garden door -->
    <g clip-path="url(#{{id}}-door-clip)">
      <rect x="60" y="58" width="140" height="218" fill="url(#{{id}}-door)"/>
      <rect x="60" y="58" width="140" height="218" fill="url(#{{id}}-wg-v)" opacity="0.34"/>
      <rect x="60" y="58" width="140" height="218" fill="url(#{{id}}-tooth)" opacity="0.5"/>
      <!-- Vertical wooden plank seams & bevel highlights -->
      <g stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.65" opacity="0.62">
        <line x1="88" y1="68" x2="88" y2="274"/>
        <line x1="116" y1="60" x2="116" y2="274"/>
        <line x1="144" y1="60" x2="144" y2="274"/>
        <line x1="172" y1="68" x2="172" y2="274"/>
      </g>
      <g stroke="#92BA6D" stroke-width="1" opacity="0.38">
        <line x1="90" y1="72" x2="90" y2="272"/>
        <line x1="118" y1="64" x2="118" y2="272"/>
        <line x1="146" y1="64" x2="146" y2="272"/>
        <line x1="174" y1="72" x2="174" y2="272"/>
      </g>
      <!-- Wrought-iron/brass decorative door strap hinges -->
      <path d="M62 170 L84 170 C88 170 90 176 84 178 L62 178 Z M62 238 L84 238 C88 238 90 244 84 246 L62 246 Z"
            fill="#574129" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.3"/>
      <circle cx="72" cy="174" r="1.6" fill="#E9C36B"/>
      <circle cx="72" cy="242" r="1.6" fill="#E9C36B"/>
      <!-- Deep arched recess top shadow -->
      <rect x="60" y="58" width="140" height="46" fill="url(#{{id}}-door-ao)"/>
    </g>
    <path d="M62 274 L62 146 C62 88 92 60 130 60 C168 60 198 88 198 146 L198 274 Z"
          fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.6"/>
    <!-- Glowing 4-pane round cottage porthole window with soft warm halo -->
    <circle cx="130" cy="124" r="42" fill="url(#{{id}}-lantern-glow)" opacity="0.62"/>
    <circle cx="130" cy="124" r="30" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.2"/>
    <circle cx="130" cy="124" r="24.5" fill="url(#{{id}}-porthole)" stroke="${STORYBOOK_INK.wood}" stroke-width="1.8"/>
    <line x1="130" y1="99.5" x2="130" y2="148.5" stroke="#8C5820" stroke-width="3.6"/>
    <line x1="105.5" y1="124" x2="154.5" y2="124" stroke="#8C5820" stroke-width="3.6"/>
    <line x1="129" y1="101" x2="129" y2="147" stroke="#F8D882" stroke-width="1.1" opacity="0.75"/>
    <line x1="107" y1="123" x2="153" y2="123" stroke="#F8D882" stroke-width="1.1" opacity="0.75"/>
    <!-- Sculpted brass ring knocker with roseate backplate -->
    <ellipse cx="130" cy="198" rx="16" ry="17" fill="#2A3E1D" opacity="0.3"/>
    <circle cx="130" cy="178" r="8.5" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
    <circle cx="130" cy="198" r="14.5" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="8"/>
    <circle cx="130" cy="198" r="14.5" fill="none" stroke="url(#{{id}}-brass)" stroke-width="5.2"/>
    <circle cx="130" cy="178" r="3.4" fill="#FFF4C2" stroke="${STORYBOOK_INK.gold}" stroke-width="0.9"/>
    <!-- Lush arching climbing vine & English garden roses across stone crown -->
    <g id="{{id}}-roses">
      <path d="M26 146 C34 52 78 24 130 22 C182 24 226 52 234 146"
            fill="none" stroke="#3D682B" stroke-width="15" stroke-linecap="round"/>
      <!-- Layered botanical leaves along arch -->
      <g fill="#5C8E3D" stroke="#2D4D1E" stroke-width="1.15">
        <ellipse cx="38" cy="116" rx="12" ry="6.5" transform="rotate(-64 38 116)"/>
        <ellipse cx="52" cy="84" rx="13" ry="7" transform="rotate(-48 52 84)"/>
        <ellipse cx="76" cy="54" rx="13" ry="7" transform="rotate(-30 76 54)"/>
        <ellipse cx="106" cy="34" rx="12" ry="6.5" transform="rotate(-14 106 34)"/>
        <ellipse cx="136" cy="30" rx="12" ry="6.5" transform="rotate(8 136 30)"/>
        <ellipse cx="166" cy="40" rx="13" ry="7" transform="rotate(24 166 40)"/>
        <ellipse cx="194" cy="64" rx="13" ry="7" transform="rotate(42 194 64)"/>
        <ellipse cx="216" cy="96" rx="12" ry="6.5" transform="rotate(60 216 96)"/>
        <ellipse cx="226" cy="130" rx="11" ry="6" transform="rotate(76 226 130)"/>
      </g>
      <g fill="#84B554" stroke="#365A24" stroke-width="0.95">
        <ellipse cx="44" cy="98" rx="9" ry="4.8" transform="rotate(-54 44 98)"/>
        <ellipse cx="90" cy="42" rx="9.5" ry="5" transform="rotate(-20 90 42)"/>
        <ellipse cx="148" cy="32" rx="9" ry="4.8" transform="rotate(14 148 32)"/>
        <ellipse cx="206" cy="78" rx="9.5" ry="5" transform="rotate(48 206 78)"/>
        <ellipse cx="32" cy="138" rx="8.5" ry="4.5" transform="rotate(-74 32 138)"/>
      </g>
      <!-- Spiral blush-pink climbing English roses -->
      <g transform="translate(154, 34)">
        <circle cx="0" cy="0" r="13.5" fill="#EA7B9A" stroke="${STORYBOOK_INK.rose}" stroke-width="1.5"/>
        <circle cx="-2" cy="-2" r="9" fill="#F6A3BB"/>
        <path d="M-5 2 C-6 -4 1 -7 5 -3 C8 1 3 6 -1 4 C-3 3 -2 -1 1 -1" fill="none" stroke="#B6496A" stroke-width="1.4"/>
      </g>
      <g transform="translate(186, 52)">
        <circle cx="0" cy="0" r="12.5" fill="#F293AE" stroke="${STORYBOOK_INK.rose}" stroke-width="1.5"/>
        <circle cx="-1.5" cy="-1.5" r="8.2" fill="#FAC0D1"/>
        <path d="M-4 2 C-5 -3 1 -6 4 -2 C6 1 2 5 -1 3" fill="none" stroke="#B6496A" stroke-width="1.35"/>
      </g>
      <g transform="translate(208, 82)">
        <circle cx="0" cy="0" r="11.5" fill="#E36E8E" stroke="${STORYBOOK_INK.rose}" stroke-width="1.4"/>
        <circle cx="-1" cy="-1.5" r="7.4" fill="#F49CB5"/>
        <path d="M-4 1 C-4 -3 1 -5 4 -2 C5 1 2 4 -1 2.5" fill="none" stroke="#A63F5E" stroke-width="1.25"/>
      </g>
      <g transform="translate(222, 114)">
        <circle cx="0" cy="0" r="9" fill="#F4A4BC" stroke="${STORYBOOK_INK.rose}" stroke-width="1.3"/>
        <circle cx="-1" cy="-1" r="5.2" fill="#FCCAD8"/>
      </g>
      <g transform="translate(70, 56)">
        <circle cx="0" cy="0" r="9.5" fill="#F5A7BF" stroke="${STORYBOOK_INK.rose}" stroke-width="1.35"/>
        <circle cx="-1" cy="-1" r="5.6" fill="#FDD0DD"/>
      </g>
      <circle cx="122" cy="28" r="5.5" fill="#F8BACD" stroke="${STORYBOOK_INK.rose}" stroke-width="1.1"/>
      <circle cx="48" cy="84" r="5" fill="#F9C5D5" stroke="${STORYBOOK_INK.rose}" stroke-width="1.1"/>
    </g>
    <!-- Mossy stone steps -->
    <rect x="44" y="272" width="172" height="16" rx="4.5" fill="#D8C9AE" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
    <line x1="50" y1="276" x2="210" y2="276" stroke="#FAF2E0" stroke-width="1.3" opacity="0.72"/>
    <rect x="28" y="288" width="204" height="17" rx="5" fill="#C7B596" stroke="${STORYBOOK_INK.wood}" stroke-width="2.1"/>
    <line x1="34" y1="292" x2="226" y2="292" stroke="#F4E9D2" stroke-width="1.3" opacity="0.65"/>
    <!-- Left lavender spikes & glowing brass garden lantern -->
    <g id="{{id}}-left-garden">
      <g stroke="#4E6F38" stroke-width="1.6">
        <line x1="22" y1="286" x2="18" y2="240"/>
        <line x1="28" y1="286" x2="29" y2="232"/>
        <line x1="36" y1="284" x2="40" y2="244"/>
      </g>
      <g fill="#9A78C4" stroke="#5A4080" stroke-width="0.9">
        <ellipse cx="18" cy="242" rx="3.4" ry="7"/>
        <ellipse cx="29" cy="234" rx="3.6" ry="8"/>
        <ellipse cx="40" cy="246" rx="3.2" ry="6.5"/>
      </g>
      <circle cx="46" cy="276" r="26" fill="url(#{{id}}-lantern-glow)"/>
      <path d="M37 264 L55 264 L53 291 L39 291 Z" fill="#FFF5C2" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <path d="M35 264 L46 254 L57 264 Z" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
      <path d="M43 254 C43 249 49 249 49 254" fill="none" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.6"/>
      <rect x="36" y="290" width="20" height="5" rx="2" fill="url(#{{id}}-brass)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.5"/>
      <path d="${handDrawnStarPath(46, 277, 6.2, 2.8)}" fill="#F6BE42" stroke="${STORYBOOK_INK.gold}" stroke-width="0.7"/>
    </g>
    <!-- Right terracotta pot with creamy-white garden hydrangea -->
    <g id="{{id}}-right-pot">
      <path d="M204 268 L234 268 L229 297 L209 297 Z" fill="#C97648" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.8"/>
      <rect x="201" y="263" width="36" height="7" rx="2.5" fill="#DC8958" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.7"/>
      <g fill="#4F7D36" stroke="#2D4C1E" stroke-width="1">
        <ellipse cx="204" cy="256" rx="9" ry="5" transform="rotate(-24 204 256)"/>
        <ellipse cx="234" cy="256" rx="9" ry="5" transform="rotate(24 234 256)"/>
      </g>
      <g fill="#FFFDF4" stroke="#B6A584" stroke-width="1">
        <circle cx="212" cy="248" r="8"/>
        <circle cx="226" cy="248" r="8"/>
        <circle cx="219" cy="239" r="9"/>
        <circle cx="219" cy="251" r="7.5"/>
      </g>
    </g>
  </g>`,
  },

  // 9. library-guest-badge (Matching 05-House-Visits.png right panel "★ Guest ★")
  {
    id: 'library-guest-badge',
    name: 'Guest visit ribbon badge',
    ariaLabel:
      'Warm aged-parchment guest badge framed in carved honey-gold moulding with leafy flourishes and twin faceted brass stars',
    viewBox: '0 0 260 84',
    group: 'library',
    body: `
  <defs>
    ${linGrad(
      '{{id}}-pill',
      [
        [0, '#FFFDF6'],
        [0.52, '#F9EBD0'],
        [1, '#ECD4A7'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-gold-rim',
      [
        [0, '#FCE298'],
        [0.34, '#E7AE4B'],
        [0.74, '#C58124'],
        [1, '#8D5214'],
      ],
      0,
      0,
      0,
      1,
    )}
    ${linGrad(
      '{{id}}-star',
      [
        [0, '#FFF6C0'],
        [0.38, '#F6CA58'],
        [0.8, '#CE8B24'],
        [1, '#985C14'],
      ],
      0.1,
      0,
      0.9,
      1,
    )}
    ${paperToothPattern('{{id}}-tooth', '#FFFDF5', '#8C6235', 761, 0.16, 0.14)}
  </defs>
  <g id="{{id}}-badge" stroke-linecap="round" stroke-linejoin="round">
    ${contactShadowEllipse(130, 75, 114, 6.5, 0.22, '#40210D')}
    <!-- Outer carved honey-gold moulding pill -->
    <rect x="8" y="8" width="244" height="66" rx="33" fill="url(#{{id}}-gold-rim)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="2.4"/>
    <rect x="13" y="13" width="234" height="56" rx="28" fill="url(#{{id}}-pill)" stroke="${STORYBOOK_INK.gold}" stroke-width="1.5"/>
    <rect x="13" y="13" width="234" height="56" rx="28" fill="url(#{{id}}-tooth)" opacity="0.62"/>
    <!-- Subtle sunlit top inner bevel & filigree dots -->
    <path d="M40 16 L220 16" fill="none" stroke="#FFFDF6" stroke-width="1.5" opacity="0.82"/>
    <rect x="18" y="18" width="224" height="46" rx="23" fill="none" stroke="#D5A34E" stroke-width="1.15" opacity="0.72"/>
    <!-- Delicate botanical gold flourishes tucked beside each star -->
    <g fill="#7A9E47" stroke="${STORYBOOK_INK.leaf}" stroke-width="0.85" opacity="0.86">
      <ellipse cx="67" cy="34" rx="4.8" ry="2.3" transform="rotate(-24 67 34)"/>
      <ellipse cx="67" cy="48" rx="4.8" ry="2.3" transform="rotate(24 67 48)"/>
      <ellipse cx="193" cy="34" rx="4.8" ry="2.3" transform="rotate(24 193 34)"/>
      <ellipse cx="193" cy="48" rx="4.8" ry="2.3" transform="rotate(-24 193 48)"/>
    </g>
    <!-- Twin faceted hammered-brass 5-point stars -->
    <g id="{{id}}-star-l">
      <path d="${handDrawnStarPath(43, 41, 14.5, 6.4)}" fill="url(#{{id}}-star)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.75"/>
      <path d="M43 27 L43 41 L56 37 M43 41 L51 52 M43 41 L35 52 M43 41 L30 37" fill="none" stroke="${STORYBOOK_INK.gold}" stroke-width="0.9" opacity="0.62"/>
      <path d="M43 29 L45 38 L41 39 Z" fill="#FFFBE2" opacity="0.72"/>
    </g>
    <g id="{{id}}-star-r">
      <path d="${handDrawnStarPath(217, 41, 14.5, 6.4)}" fill="url(#{{id}}-star)" stroke="${STORYBOOK_INK.woodDeep}" stroke-width="1.75"/>
      <path d="M217 27 L217 41 L230 37 M217 41 L225 52 M217 41 L209 52 M217 41 L204 37" fill="none" stroke="${STORYBOOK_INK.gold}" stroke-width="0.9" opacity="0.62"/>
      <path d="M217 29 L219 38 L215 39 Z" fill="#FFFBE2" opacity="0.72"/>
    </g>
  </g>`,
  },
];
