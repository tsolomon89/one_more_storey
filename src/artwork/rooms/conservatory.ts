import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';
import {
  PALETTE,
  castShadowEllipse,
  oakFrameDefs,
} from '../tokens';

/**
 * Storybook artwork for Storey 5, Left — Conservatory (Traditional).
 * Looks: "Orange Blossom" / "Fern House".
 */

function glasshouseStructure(
  tone: 'jade' | 'emerald' | 'neutral',
  includeOutdoorGarden: boolean,
  p = '{{id}}',
): string {
  const ribLight =
    tone === 'jade' ? '#95BA9C' : tone === 'emerald' ? '#498261' : '#80A88A';
  const ribMid =
    tone === 'jade' ? '#6D9879' : tone === 'emerald' ? '#2F6448' : '#588266';
  const ribDeep =
    tone === 'jade' ? '#497358' : tone === 'emerald' ? '#1B402D' : '#3B5E49';

  const outdoorBackdrop = includeOutdoorGarden
    ? `
    <!-- Bright sunlit sky and lush garden tree canopy outside the Victorian glasshouse -->
    <rect x="0" y="0" width="872" height="580" fill="url(#${p}-sky)"/>
    <!-- Soft misty sunlit tree canopies through the glass panes -->
    <g opacity="0.88">
      <circle cx="92" cy="145" r="88" fill="#B6CE7B"/>
      <circle cx="240" cy="128" r="95" fill="#C9DC8B"/>
      <circle cx="654" cy="118" r="92" fill="#C5DA87"/>
      <circle cx="798" cy="148" r="86" fill="#AAC571"/>
      <circle cx="110" cy="365" r="112" fill="#8EAD5A"/>
      <circle cx="290" cy="395" r="122" fill="#A6C26D"/>
      <circle cx="482" cy="382" r="118" fill="#BBD37C"/>
      <circle cx="672" cy="395" r="124" fill="#9BB962"/>
      <circle cx="804" cy="368" r="108" fill="#82A250"/>
      <rect x="0" y="425" width="872" height="155" fill="#6F9044" opacity="0.72"/>
    </g>
    <!-- Soft dappled golden garden blossoms & leaves behind glass -->
    <g fill="#E5EE9E" opacity="0.58">
      <circle cx="182" cy="282" r="24"/><circle cx="386" cy="242" r="28"/>
      <circle cx="556" cy="264" r="26"/><circle cx="718" cy="256" r="24"/>
      <circle cx="268" cy="356" r="22"/><circle cx="614" cy="348" r="26"/>
    </g>
    <!-- Warm upper-right sunbeams pouring through pitched conservatory roof -->
    <polygon points="560,0 872,0 440,580 180,580" fill="url(#${p}-sunbeam)"/>
    <polygon points="735,40 872,40 650,580 480,580" fill="url(#${p}-sunbeam)" opacity="0.75"/>`
    : '';

  // Coordinates relative to 872×580 interior (offset +64,+40 when placed in 1000×800 shell)
  return `
  <g id="${p}-glasshouse-ribs">
    ${outdoorBackdrop}
    <!-- Low panelled Victorian wainscot dado along side walls and back wall -->
    <path d="M 0 434 L 112 414 L 760 414 L 872 434 L 872 580 L 0 580 Z"
          fill="${ribMid}" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Recessed dado wainscot panels -->
    <g fill="${ribDeep}" stroke="${PALETTE.ink}" stroke-width="1.5" opacity="0.88">
      <polygon points="10,452 96,436 96,554 10,572"/>
      <rect x="134" y="432" width="136" height="114" rx="2"/>
      <rect x="292" y="432" width="136" height="114" rx="2"/>
      <rect x="448" y="432" width="136" height="114" rx="2"/>
      <rect x="604" y="432" width="136" height="114" rx="2"/>
      <polygon points="776,436 862,452 862,572 776,554"/>
    </g>
    <!-- Wainscot horizontal cap rail -->
    <path d="M 0 434 L 112 414 L 760 414 L 872 434" fill="none" stroke="${ribLight}" stroke-width="6"/>
    <path d="M 0 434 L 112 414 L 760 414 L 872 434" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Vertical Victorian iron-and-timber conservatory wall pilasters & arched lancet bays -->
    <g stroke="${PALETTE.ink}" stroke-width="2">
      <!-- Angled perspective side mullions (left) -->
      <line x1="56" y1="162" x2="56" y2="574" stroke="${ribMid}" stroke-width="8"/>
      <line x1="56" y1="162" x2="56" y2="574" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="106" y="182" width="16" height="394" fill="${ribMid}"/>
      <!-- Back wall lancet mullions -->
      <rect x="268" y="182" width="14" height="394" fill="${ribMid}"/>
      <rect x="430" y="182" width="14" height="394" fill="${ribMid}"/>
      <rect x="592" y="182" width="14" height="394" fill="${ribMid}"/>
      <rect x="750" y="182" width="16" height="394" fill="${ribMid}"/>
      <!-- Angled perspective side mullions (right) -->
      <line x1="816" y1="162" x2="816" y2="574" stroke="${ribMid}" stroke-width="8"/>
      <line x1="816" y1="162" x2="816" y2="574" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Delicate gothic pointed-arch lancet heads in each back window bay -->
    <g fill="none" stroke="${ribMid}" stroke-width="6" stroke-linecap="round">
      <path d="M 122 256 C 122 204 162 192 195 192 C 228 192 268 204 268 256"/>
      <path d="M 282 256 C 282 204 322 192 356 192 C 390 192 430 204 430 256"/>
      <path d="M 444 256 C 444 204 484 192 518 192 C 552 192 592 204 592 256"/>
      <path d="M 606 256 C 606 204 646 192 678 192 C 710 192 750 204 750 256"/>
      <!-- Side wall arches -->
      <path d="M 4 242 C 12 192 34 176 56 208 C 72 184 96 194 106 244"/>
      <path d="M 868 242 C 860 192 838 176 816 208 C 800 184 776 194 766 244"/>
    </g>
    <g fill="none" stroke="${PALETTE.ink}" stroke-width="1.5">
      <path d="M 122 256 C 122 204 162 192 195 192 C 228 192 268 204 268 256"/>
      <path d="M 282 256 C 282 204 322 192 356 192 C 390 192 430 204 430 256"/>
      <path d="M 444 256 C 444 204 484 192 518 192 C 552 192 592 204 592 256"/>
      <path d="M 606 256 C 606 204 646 192 678 192 C 710 192 750 204 750 256"/>
    </g>
    <!-- Fine horizontal glazing bars across lancet panes -->
    <g stroke="${ribMid}" stroke-width="3.2" opacity="0.86">
      <line x1="120" y1="306" x2="752" y2="306"/>
      <line x1="0" y1="316" x2="112" y2="306"/>
      <line x1="760" y1="306" x2="872" y2="316"/>
    </g>

    <!-- Upper pitched Victorian roof eave beam -->
    <path d="M 0 144 L 112 186 L 760 186 L 872 144" fill="none" stroke="${PALETTE.ink}" stroke-width="14" stroke-linejoin="round"/>
    <path d="M 0 144 L 112 186 L 760 186 L 872 144" fill="none" stroke="${ribMid}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M 4 140 L 112 182 L 760 182 L 868 140" fill="none" stroke="${ribLight}" stroke-width="2.2" opacity="0.85"/>

    <!-- Gabled glass roof trusses & semicircular sunburst radial fanlight -->
    <g id="${p}-sunburst-truss">
      <!-- Radial sunburst glass mullions -->
      <g stroke="${ribMid}" stroke-width="5" stroke-linecap="round">
        <line x1="436" y1="186" x2="210" y2="146"/>
        <line x1="436" y1="186" x2="274" y2="106"/>
        <line x1="436" y1="186" x2="348" y2="68"/>
        <line x1="436" y1="186" x2="436" y2="26"/>
        <line x1="436" y1="186" x2="524" y2="68"/>
        <line x1="436" y1="186" x2="598" y2="106"/>
        <line x1="436" y1="186" x2="662" y2="146"/>
      </g>
      <g stroke="${PALETTE.ink}" stroke-width="1.3">
        <line x1="436" y1="186" x2="210" y2="146"/>
        <line x1="436" y1="186" x2="274" y2="106"/>
        <line x1="436" y1="186" x2="348" y2="68"/>
        <line x1="436" y1="186" x2="436" y2="26"/>
        <line x1="436" y1="186" x2="524" y2="68"/>
        <line x1="436" y1="186" x2="598" y2="106"/>
        <line x1="436" y1="186" x2="662" y2="146"/>
      </g>
      <!-- Concentric arched sunburst fanlight rings -->
      <path d="M 350 186 A 86 86 0 0 1 522 186" fill="none" stroke="${PALETTE.ink}" stroke-width="8"/>
      <path d="M 350 186 A 86 86 0 0 1 522 186" fill="none" stroke="${ribMid}" stroke-width="5"/>
      <path d="M 272 186 A 164 132 0 0 1 600 186" fill="none" stroke="${PALETTE.ink}" stroke-width="9"/>
      <path d="M 272 186 A 164 132 0 0 1 600 186" fill="none" stroke="${ribMid}" stroke-width="5.5"/>
      <!-- Pitched main gable ridge beams rising to apex (436, 18) -->
      <path d="M 106 186 L 436 18 L 766 186" fill="none" stroke="${PALETTE.ink}" stroke-width="14" stroke-linejoin="round"/>
      <path d="M 106 186 L 436 18 L 766 186" fill="none" stroke="${ribMid}" stroke-width="9.5" stroke-linejoin="round"/>
      <path d="M 110 182 L 436 16 L 762 182" fill="none" stroke="${ribLight}" stroke-width="2.2" opacity="0.8"/>
      <!-- Perspective side roof rafters -->
      <line x1="0" y1="144" x2="210" y2="54" stroke="${ribMid}" stroke-width="7"/>
      <line x1="872" y1="144" x2="662" y2="54" stroke="${ribMid}" stroke-width="7"/>
      <line x1="56" y1="164" x2="310" y2="38" stroke="${ribMid}" stroke-width="5"/>
      <line x1="816" y1="164" x2="562" y2="38" stroke="${ribMid}" stroke-width="5"/>
    </g>
  </g>`;
}

const conservatoryShell: SvgAssetDef = {
  id: 'conservatory-shell',
  name: 'Conservatory glasshouse shell',
  ariaLabel: 'Victorian gabled conservatory glazing mullions, sunburst fanlight, and sunlit glass reflections',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-glass-gleam" x1="1" y1="0" x2="0.1" y2="0.9">
      <stop offset="0%" stop-color="#FFFDF0" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#FFFDF0" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#2B4230" stop-opacity="0.08"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-shell-glazing">
    <!-- Subtle architectural glazing sheen & crisp structural roof ridge lines (transparent interior!) -->
    <rect x="64" y="40" width="872" height="580" fill="url(#{{id}}-glass-gleam)"/>
    <g transform="translate(64,40)" opacity="0.28">
      ${glasshouseStructure('neutral', false, '{{id}}')}
    </g>
    <line x1="64" y1="620" x2="936" y2="620" stroke="${PALETTE.ink}" stroke-width="2" opacity="0.5"/>
  </g>`,
};

const conservatoryShellOverlay: SvgAssetDef = {
  id: 'conservatory-shell-overlay',
  name: 'Conservatory gabled oak frame',
  ariaLabel: 'Carved honey-oak gabled conservatory arch frame topped with a turned finial',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
  </defs>
  <g id="{{id}}-gabled-oak-frame">
    <!-- Left vertical pilaster -->
    <rect x="26" y="76" width="38" height="674" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="38" y1="90" x2="38" y2="736" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <rect x="19" y="132" width="52" height="16" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="19" y="718" width="52" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Right vertical pilaster -->
    <rect x="936" y="76" width="38" height="674" fill="url(#{{id}}-oak-v)" stroke="${PALETTE.ink}" stroke-width="2.6"/>
    <line x1="948" y1="90" x2="948" y2="736" stroke="${PALETTE.oakHighlight}" stroke-width="1.6" opacity="0.7"/>
    <rect x="929" y="132" width="52" height="16" rx="5" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    <rect x="929" y="718" width="52" height="22" rx="4" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.2"/>

    <!-- Peaked Victorian glasshouse honey-oak gabled crown matching 13-Conservatory.png -->
    <path d="M 22 114 C 22 54 64 46 134 46 C 266 44 388 38 500 18 C 612 38 734 44 866 46 C 936 46 978 54 978 114 L 978 134 L 936 134 C 928 96 894 82 818 80 C 708 78 602 72 500 46 C 398 72 292 78 182 80 C 106 82 72 96 64 134 L 22 134 Z"
          fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 68 104 C 96 74 176 68 308 64 C 402 60 456 54 500 34 C 544 54 598 60 692 64 C 824 68 904 74 932 104"
          fill="none" stroke="${PALETTE.oakHighlight}" stroke-width="2.2" opacity="0.82"/>
    <!-- Carved corner scrollwork -->
    <path d="M 38 112 C 36 68 56 58 88 62 C 66 72 54 86 52 108" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M 962 112 C 964 68 944 58 912 62 C 934 72 946 86 948 108" fill="none" stroke="${PALETTE.ink}" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Top central carved brass-oak finial -->
    <circle cx="500" cy="18" r="11" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <circle cx="500" cy="6" r="5" fill="url(#{{id}}-brass-disc)" stroke="${PALETTE.ink}" stroke-width="1.6"/>

    <!-- Bottom floor-frame sill -->
    <rect x="14" y="744" width="972" height="34" rx="7" fill="url(#{{id}}-oak-h)" stroke="${PALETTE.ink}" stroke-width="2.8"/>
    <line x1="28" y1="755" x2="972" y2="755" stroke="${PALETTE.oakHighlight}" stroke-width="2.2" opacity="0.75" stroke-linecap="round"/>
    <line x1="28" y1="769" x2="972" y2="769" stroke="${PALETTE.oakShadow}" stroke-width="1.8" opacity="0.6" stroke-linecap="round"/>
  </g>`,
};

// --- Supporting assets for Conservatory ---

const conservatoryGlazingJade: SvgAssetDef = {
  id: 'conservatory-glazing-jade',
  name: 'Pale jade glasshouse',
  ariaLabel: 'Sunlit Victorian conservatory glazing with pale sage-jade ironwork ribs and garden greenery outside',
  viewBox: '0 0 872 580',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#CFE6F4"/>
      <stop offset="42%" stop-color="#F7F5D4"/>
      <stop offset="100%" stop-color="#E7EAB2"/>
    </linearGradient>
    <linearGradient id="{{id}}-sunbeam" x1="1" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#FFFDE4" stop-opacity="0.46"/>
      <stop offset="65%" stop-color="#FFF5C2" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFF5C2" stop-opacity="0"/>
    </linearGradient>
  </defs>
  ${glasshouseStructure('jade', true, '{{id}}')}`,
};

const conservatoryGlazingEmerald: SvgAssetDef = {
  id: 'conservatory-glazing-emerald',
  name: 'Dark emerald glasshouse',
  ariaLabel: 'Lush Victorian fern-house conservatory glazing with dark emerald green ironwork ribs and sunlit garden foliage',
  viewBox: '0 0 872 580',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-sky" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#C8E2EC"/>
      <stop offset="46%" stop-color="#EEF0C4"/>
      <stop offset="100%" stop-color="#C9DC86"/>
    </linearGradient>
    <linearGradient id="{{id}}-sunbeam" x1="1" y1="0" x2="0.1" y2="1">
      <stop offset="0%" stop-color="#FFFCE0" stop-opacity="0.4"/>
      <stop offset="65%" stop-color="#F8F0B4" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#F8F0B4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  ${glasshouseStructure('emerald', true, '{{id}}')}`,
};

const conservatoryFloorChecked: SvgAssetDef = {
  id: 'conservatory-floor-checked',
  name: 'Checked conservatory tiles',
  ariaLabel: 'Perspective checkerboard floor of warm cream marble and dusty jade-blue tiles',
  viewBox: '0 0 872 144',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-tile-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3B4D42" stop-opacity="0.22"/>
      <stop offset="40%" stop-color="#FFFBE8" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#3B4D42" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-checked-floor">
    <rect x="0" y="0" width="872" height="144" fill="#F4EAD4"/>
    <!-- 4 perspective rows × 10 alternating jade-blue & cream tiles -->
    ${[0, 1, 2, 3]
      .map((row) => {
        const y0 = row * 36;
        const y1 = y0 + 36;
        const expand0 = row * 48;
        const expand1 = (row + 1) * 48;
        const xL0 = 60 - expand0;
        const xR0 = 812 + expand0;
        const xL1 = 60 - expand1;
        const xR1 = 812 + expand1;
        return Array.from({ length: 10 }, (_, col) => {
          const t0 = col / 10;
          const t1 = (col + 1) / 10;
          const p1x = (xL0 + (xR0 - xL0) * t0).toFixed(1);
          const p2x = (xL0 + (xR0 - xL0) * t1).toFixed(1);
          const p3x = (xL1 + (xR1 - xL1) * t1).toFixed(1);
          const p4x = (xL1 + (xR1 - xL1) * t0).toFixed(1);
          const fill = (row + col) % 2 === 0 ? '#85A39B' : '#F4EAD4';
          return `<polygon points="${p1x},${y0} ${p2x},${y0} ${p3x},${y1} ${p4x},${y1}" fill="${fill}" stroke="#7E8E80" stroke-width="1.2"/>`;
        }).join('\n');
      })
      .join('\n')}
    <rect x="0" y="0" width="872" height="144" fill="url(#{{id}}-tile-shade)"/>
  </g>`,
};

const conservatoryFloorMosaic: SvgAssetDef = {
  id: 'conservatory-floor-mosaic',
  name: 'Botanical mosaic floor',
  ariaLabel: 'Victorian emerald and cream mosaic tile floor with a central botanical medallion',
  viewBox: '0 0 872 144',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-mosaic-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#223D2E" stop-opacity="0.22"/>
      <stop offset="45%" stop-color="#FFFBE8" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#223D2E" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-mosaic-floor">
    <rect x="0" y="0" width="872" height="144" fill="#F2E7CE"/>
    <!-- Emerald geometric border tiles -->
    ${[0, 1, 2, 3]
      .map((row) => {
        const y0 = row * 36;
        const y1 = y0 + 36;
        const expand0 = row * 48;
        const expand1 = (row + 1) * 48;
        const xL0 = 60 - expand0;
        const xR0 = 812 + expand0;
        const xL1 = 60 - expand1;
        const xR1 = 812 + expand1;
        return Array.from({ length: 12 }, (_, col) => {
          const t0 = col / 12;
          const t1 = (col + 1) / 12;
          const p1x = (xL0 + (xR0 - xL0) * t0).toFixed(1);
          const p2x = (xL0 + (xR0 - xL0) * t1).toFixed(1);
          const p3x = (xL1 + (xR1 - xL1) * t1).toFixed(1);
          const p4x = (xL1 + (xR1 - xL1) * t0).toFixed(1);
          const fill = (row + col) % 2 === 0 ? '#5F876B' : '#F4EAD2';
          return `<polygon points="${p1x},${y0} ${p2x},${y0} ${p3x},${y1} ${p4x},${y1}" fill="${fill}" stroke="#3F6049" stroke-width="1.2"/>`;
        }).join('\n');
      })
      .join('\n')}
    <!-- Outer rectangular cream frame inset -->
    <polygon points="94,16 778,16 832,128 40,128" fill="none" stroke="#355841" stroke-width="6"/>
    <polygon points="104,22 768,22 818,122 54,122" fill="none" stroke="#F4EAD2" stroke-width="2.5"/>
    <!-- Central elliptical cream & emerald botanical rosette medallion matching Look B -->
    <ellipse cx="436" cy="72" rx="188" ry="48" fill="#F5ECD6" stroke="#355841" stroke-width="4.5"/>
    <ellipse cx="436" cy="72" rx="164" ry="40" fill="none" stroke="#6E9472" stroke-width="2.5"/>
    <!-- 8-petal emerald botanical rosette in medallion center -->
    <g transform="translate(436,72) scale(1,0.34)" fill="#5B8562" stroke="#2D4A35" stroke-width="2">
      <ellipse cx="0" cy="-58" rx="18" ry="46"/>
      <ellipse cx="0" cy="58" rx="18" ry="46"/>
      <ellipse cx="-58" cy="0" rx="46" ry="18"/>
      <ellipse cx="58" cy="0" rx="46" ry="18"/>
      <ellipse cx="-42" cy="-42" rx="16" ry="42" transform="rotate(-45 -42 -42)"/>
      <ellipse cx="42" cy="-42" rx="16" ry="42" transform="rotate(45 42 -42)"/>
      <ellipse cx="-42" cy="42" rx="16" ry="42" transform="rotate(45 -42 42)"/>
      <ellipse cx="42" cy="42" rx="16" ry="42" transform="rotate(-45 42 42)"/>
      <circle cx="0" cy="0" r="18" fill="#E8D298"/>
    </g>
    <rect x="0" y="0" width="872" height="144" fill="url(#{{id}}-mosaic-shade)"/>
  </g>`,
};

const conservatoryAccentSunbeams: SvgAssetDef = {
  id: 'conservatory-accent-sunbeams',
  name: 'Morning glasshouse light',
  ariaLabel: 'Gentle warm morning sunbeams shining across the glasshouse conservatory',
  viewBox: '0 0 872 610',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-ray" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFCE4" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FFFCE4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-sun-wash">
    <polygon points="590,0 820,0 380,610 170,610" fill="url(#{{id}}-ray)"/>
  </g>`,
};

const conservatoryAccentFernhouse: SvgAssetDef = {
  id: 'conservatory-accent-fernhouse',
  name: 'Fern house foliage and watering can',
  ariaLabel: 'Lush background conservatory foliage, right hanging vine basket, and vintage blue metal watering can',
  viewBox: '0 0 872 610',
  group: 'room-support',
  body: `
  <defs>
    <linearGradient id="{{id}}-blue-can" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#4A7094"/>
      <stop offset="38%" stop-color="#86AFCE"/>
      <stop offset="76%" stop-color="#648FB2"/>
      <stop offset="100%" stop-color="#3C5E80"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-fern-house-extras">
    <!-- Lush tropical broad leaves peeking behind the cane loveseat -->
    <g fill="#73A146" stroke="${PALETTE.ink}" stroke-width="1.8">
      <path d="M 412 375 C 378 302 368 258 394 236 C 424 264 432 316 426 376 Z"/>
      <path d="M 442 368 C 446 286 468 242 504 226 C 508 268 486 318 456 372 Z" fill="#89B652"/>
      <path d="M 654 374 C 668 290 698 240 742 222 C 742 268 714 324 676 378 Z"/>
      <path d="M 702 390 C 734 322 778 280 828 272 C 814 318 774 360 726 398 Z" fill="#89B652"/>
    </g>

    <!-- Balancing upper-right hanging vine basket suspended from roof beam -->
    <g transform="translate(690,0)">
      <line x1="76" y1="12" x2="42" y2="124" stroke="#B9872C" stroke-width="3.2" stroke-dasharray="6 3"/>
      <line x1="76" y1="12" x2="110" y2="124" stroke="#B9872C" stroke-width="3.2" stroke-dasharray="6 3"/>
      <circle cx="76" cy="12" r="5" fill="${PALETTE.brassLight}" stroke="${PALETTE.ink}" stroke-width="1.4"/>
      <path d="M 32 122 L 120 122 C 114 156 96 172 76 172 C 56 172 38 156 32 122 Z" fill="#A67442" stroke="${PALETTE.ink}" stroke-width="2"/>
      <g fill="#8BB64D" stroke="${PALETTE.ink}" stroke-width="1.3">
        <circle cx="38" cy="116" r="14"/><circle cx="62" cy="106" r="16"/><circle cx="88" cy="108" r="16"/><circle cx="112" cy="118" r="14"/>
        <circle cx="24" cy="138" r="11"/><circle cx="126" cy="136" r="11"/>
        <circle cx="34" cy="166" r="8"/><circle cx="118" cy="168" r="8.5"/><circle cx="106" cy="192" r="7.5"/><circle cx="48" cy="196" r="7"/>
      </g>
    </g>

    <!-- Vintage pale-blue painted metal watering can on bottom-right tiles matching Look B -->
    <g transform="translate(706,450)">
      ${castShadowEllipse(98, 134, 52, 9, 0.24)}
      <!-- Arched handle on right -->
      <path d="M 102 44 C 138 30 156 64 148 106 C 142 122 128 124 122 118" fill="none" stroke="${PALETTE.ink}" stroke-width="9" stroke-linecap="round"/>
      <path d="M 102 44 C 138 30 156 64 148 106 C 142 122 128 124 122 118" fill="none" stroke="#85AECB" stroke-width="5.2" stroke-linecap="round"/>
      <!-- Spout pointing left -->
      <path d="M 68 112 L 18 52 L 10 60 L 60 124 Z" fill="url(#{{id}}-blue-can)" stroke="${PALETTE.ink}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="10" cy="52" rx="12" ry="7" transform="rotate(-40 10 52)" fill="#A8CCE4" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- Cylindrical watering can body -->
      <path d="M 62 54 L 128 54 L 134 126 C 120 134 70 134 56 126 Z" fill="url(#{{id}}-blue-can)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="95" cy="54" rx="33" ry="8" fill="#52789A" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <!-- White folk floral stencil on front -->
      <circle cx="95" cy="92" r="5" fill="#F8F3E4"/>
      <circle cx="87" cy="88" r="4" fill="#F8F3E4" opacity="0.85"/><circle cx="103" cy="88" r="4" fill="#F8F3E4" opacity="0.85"/>
      <circle cx="95" cy="82" r="4" fill="#F8F3E4" opacity="0.85"/><circle cx="95" cy="100" r="4" fill="#F8F3E4" opacity="0.85"/>
    </g>
  </g>`,
};

// --- 6 Canonical Pair Cutouts (matching contracts/art.json & 13-Conservatory.png) ---

const conservatorySeatA: SvgAssetDef = {
  id: 'conservatory-seat-a',
  name: 'Wicker chair',
  ariaLabel: 'Honey-woven Victorian wicker armchair with cream seat cushion, orange-blossom pillow, and fringed knit throw',
  viewBox: '0 0 420 380',
  anchor: { x: 210, y: 356 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-wicker" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#F1C984"/>
      <stop offset="52%" stop-color="#D49E52"/>
      <stop offset="100%" stop-color="#9A682B"/>
    </linearGradient>
    <linearGradient id="{{id}}-cushion" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="68%" stop-color="#F2E4C8"/>
      <stop offset="100%" stop-color="#D8C29C"/>
    </linearGradient>
    <clipPath id="{{id}}-back-clip">
      <path d="M 104 206 C 96 122 126 52 210 52 C 294 52 324 122 316 206 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-wicker-chair">
    ${castShadowEllipse(210, 356, 146, 16, 0.25)}

    <!-- Arched honey-rattan wicker backrest -->
    <g id="{{id}}-backrest">
      <path d="M 94 212 C 84 114 120 38 210 38 C 300 38 336 114 326 212 Z"
            fill="url(#{{id}}-wicker)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Woven lattice criss-cross cane texture inside backrest -->
      <g clip-path="url(#{{id}}-back-clip)" stroke="#8B5A24" stroke-width="1.6" opacity="0.62">
        ${Array.from({ length: 13 }, (_, i) => {
          const offset = i * 24 - 60;
          return `<line x1="${80 + offset}" y1="44" x2="${220 + offset}" y2="212"/>
                  <line x1="${340 - offset}" y1="44" x2="${200 - offset}" y2="212"/>`;
        }).join('')}
      </g>
      <!-- Braided inner rim around backrest arch -->
      <path d="M 104 206 C 96 122 126 52 210 52 C 294 52 324 122 316 206"
            fill="none" stroke="#F8DBA2" stroke-width="4" stroke-dasharray="7 5" opacity="0.72"/>
      <path d="M 104 206 C 96 122 126 52 210 52 C 294 52 324 122 316 206"
            fill="none" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Embroidered cream orange-blossom pillow resting against backrest -->
    <g id="{{id}}-pillow" transform="translate(142,118) rotate(-3)">
      <path d="M 10 8 C 46 2 92 2 126 8 C 134 40 134 78 126 106 C 90 112 46 112 10 106 C 2 78 2 40 10 8 Z"
            fill="url(#{{id}}-cushion)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Embroidered orange blossom & tangerine motif -->
      <path d="M 32 82 C 56 62 82 44 106 32" fill="none" stroke="#5E853B" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="48" cy="54" rx="14" ry="6.5" transform="rotate(-36 48 54)" fill="#78A348" stroke="${PALETTE.ink}" stroke-width="1"/>
      <ellipse cx="84" cy="68" rx="14" ry="6.5" transform="rotate(24 84 68)" fill="#78A348" stroke="${PALETTE.ink}" stroke-width="1"/>
      <circle cx="88" cy="46" r="10" fill="#F0942D" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <circle cx="52" cy="70" r="8.5" fill="#F0942D" stroke="${PALETTE.ink}" stroke-width="1.2"/>
      <!-- Tiny white citrus blossom -->
      <circle cx="68" cy="46" r="5" fill="#FFFFFF" stroke="${PALETTE.inkSoft}" stroke-width="0.8"/>
      <circle cx="76" cy="52" r="5" fill="#FFFFFF" stroke="${PALETTE.inkSoft}" stroke-width="0.8"/>
      <circle cx="64" cy="56" r="5" fill="#FFFFFF" stroke="${PALETTE.inkSoft}" stroke-width="0.8"/>
      <circle cx="70" cy="52" r="3.2" fill="#F4C54C"/>
    </g>

    <!-- Plush cream upholstered seat cushion -->
    <path d="M 96 226 C 96 206 114 202 210 202 C 306 202 324 206 324 226 L 324 252 C 324 264 306 268 210 268 C 114 268 96 264 96 252 Z"
          fill="url(#{{id}}-cushion)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 104 238 C 146 244 274 244 316 238" fill="none" stroke="#CBB692" stroke-width="1.8"/>

    <!-- Woven wicker lower skirt, rolled arms, and curved legs -->
    <g id="{{id}}-frame-base">
      <!-- Left & right rolled woven armrests -->
      <path d="M 96 188 C 66 186 58 208 66 246 L 72 346 L 96 346 L 106 296 L 106 218 Z"
            fill="url(#{{id}}-wicker)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 324 188 C 354 186 362 208 354 246 L 348 346 L 324 346 L 314 296 L 314 218 Z"
            fill="url(#{{id}}-wicker)" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Front woven wicker apron with gentle arched cutout -->
      <path d="M 96 260 L 324 260 L 324 322 C 284 298 136 298 96 322 Z"
            fill="url(#{{id}}-wicker)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Horizontal wicker weave texture lines across apron -->
      <g stroke="#8A5922" stroke-width="1.6" opacity="0.65">
        <line x1="100" y1="274" x2="320" y2="274"/>
        <line x1="100" y1="286" x2="320" y2="286"/>
        <line x1="100" y1="298" x2="320" y2="298"/>
      </g>
      <!-- Back inner legs for 3D grounding -->
      <rect x="114" y="308" width="14" height="32" rx="4" fill="#9A672C" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <rect x="292" y="308" width="14" height="32" rx="4" fill="#9A672C" stroke="${PALETTE.ink}" stroke-width="1.8"/>
    </g>

    <!-- Cozy folded cream fringed throw blanket draped softly over right armrest -->
    <g id="{{id}}-throw-blanket">
      <path d="M 278 214 C 304 196 344 194 358 216 C 368 248 366 284 358 314 C 344 316 326 310 314 318 C 296 320 278 312 262 316 C 266 282 270 246 278 214 Z"
            fill="url(#{{id}}-cushion)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Soft knit fold shadow lines -->
      <path d="M 314 206 C 316 244 314 282 310 314 M 338 214 C 342 250 342 282 338 312"
            fill="none" stroke="#CBB590" stroke-width="1.8" opacity="0.72"/>
      <!-- Cream woven fringe tassels along bottom hem of throw -->
      <g stroke="#E6D4B2" stroke-width="2.6" stroke-linecap="round">
        <line x1="268" y1="316" x2="266" y2="334"/><line x1="278" y1="316" x2="276" y2="334"/>
        <line x1="288" y1="316" x2="287" y2="334"/><line x1="298" y1="317" x2="297" y2="335"/>
        <line x1="308" y1="318" x2="308" y2="336"/><line x1="322" y1="315" x2="323" y2="333"/>
        <line x1="334" y1="314" x2="335" y2="332"/><line x1="346" y1="314" x2="348" y2="332"/>
      </g>
    </g>
  </g>`,
};

const conservatorySeatB: SvgAssetDef = {
  id: 'conservatory-seat-b',
  name: 'Cane loveseat',
  ariaLabel: 'Honey-rattan Victorian cane loveseat with cream bench cushion and two embroidered botanical fern pillows',
  viewBox: '0 0 420 380',
  anchor: { x: 210, y: 356 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-cane" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#F2CA84"/>
      <stop offset="55%" stop-color="#D39D50"/>
      <stop offset="100%" stop-color="#966427"/>
    </linearGradient>
    <linearGradient id="{{id}}-cushion" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/>
      <stop offset="68%" stop-color="#F2E4C8"/>
      <stop offset="100%" stop-color="#D8C29C"/>
    </linearGradient>
    <clipPath id="{{id}}-loveseat-back">
      <path d="M 52 214 C 48 122 86 78 210 78 C 334 78 372 122 368 214 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-cane-loveseat">
    ${castShadowEllipse(210, 356, 186, 16, 0.25)}

    <!-- Sweeping curved cane backrest frame -->
    <g id="{{id}}-backrest">
      <path d="M 40 222 C 36 116 80 64 210 64 C 340 64 384 116 380 222 Z"
            fill="url(#{{id}}-cane)" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Open woven hexagonal cane lattice inside back panel -->
      <g clip-path="url(#{{id}}-loveseat-back)" stroke="#855622" stroke-width="1.5" opacity="0.62">
        ${Array.from({ length: 17 }, (_, i) => {
          const ox = i * 24 - 60;
          return `<line x1="${30 + ox}" y1="72" x2="${180 + ox}" y2="220"/>
                  <line x1="${390 - ox}" y1="72" x2="${240 - ox}" y2="220"/>`;
        }).join('')}
        <line x1="44" y1="106" x2="376" y2="106"/><line x1="44" y1="136" x2="376" y2="136"/>
        <line x1="44" y1="166" x2="376" y2="166"/><line x1="44" y1="196" x2="376" y2="196"/>
      </g>
      <path d="M 52 214 C 48 122 86 78 210 78 C 334 78 372 122 368 214" fill="none" stroke="${PALETTE.ink}" stroke-width="2"/>
    </g>

    <!-- Left embroidered fern-frond cushion -->
    <g transform="translate(68,128) rotate(-5)">
      <path d="M 8 6 C 40 2 78 2 106 6 C 114 34 114 70 106 98 C 76 104 40 104 8 98 C 0 70 0 34 8 6 Z"
            fill="url(#{{id}}-cushion)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Embroidered feathery fern frond -->
      <path d="M 28 84 C 44 58 64 38 86 20" fill="none" stroke="#4F7A36" stroke-width="2.4" stroke-linecap="round"/>
      <g fill="#6B9842" stroke="${PALETTE.inkSoft}" stroke-width="0.8">
        <ellipse cx="44" cy="70" rx="14" ry="4" transform="rotate(-12 44 70)"/>
        <ellipse cx="56" cy="56" rx="14" ry="4" transform="rotate(-16 56 56)"/>
        <ellipse cx="66" cy="42" rx="12" ry="3.8" transform="rotate(-22 66 42)"/>
        <ellipse cx="76" cy="30" rx="9" ry="3.2" transform="rotate(-28 76 30)"/>
        <ellipse cx="64" cy="72" rx="12" ry="3.8" transform="rotate(24 64 72)"/>
        <ellipse cx="74" cy="58" rx="11" ry="3.6" transform="rotate(20 74 58)"/>
      </g>
    </g>

    <!-- Right embroidered botanical-leaf cushion -->
    <g transform="translate(238,128) rotate(5)">
      <path d="M 8 6 C 40 2 78 2 106 6 C 114 34 114 70 106 98 C 76 104 40 104 8 98 C 0 70 0 34 8 6 Z"
            fill="url(#{{id}}-cushion)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Embroidered botanical sprig -->
      <path d="M 52 88 C 56 64 60 40 62 18" fill="none" stroke="#4F7A36" stroke-width="2.4" stroke-linecap="round"/>
      <g fill="#7EA94C" stroke="${PALETTE.ink}" stroke-width="1">
        <ellipse cx="40" cy="64" rx="14" ry="7" transform="rotate(-38 40 64)"/>
        <ellipse cx="74" cy="62" rx="14" ry="7" transform="rotate(34 74 62)"/>
        <ellipse cx="44" cy="42" rx="12" ry="6.5" transform="rotate(-32 44 42)"/>
        <ellipse cx="72" cy="40" rx="12" ry="6.5" transform="rotate(30 72 40)"/>
        <ellipse cx="61" cy="22" rx="9" ry="12"/>
      </g>
    </g>

    <!-- Plush wide cream bench seat cushion -->
    <path d="M 46 232 C 46 212 64 208 210 208 C 356 208 374 212 374 232 L 374 260 C 374 270 356 274 210 274 C 64 274 46 270 46 260 Z"
          fill="url(#{{id}}-cushion)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M 56 244 L 364 244" stroke="#CCB894" stroke-width="1.8"/>

    <!-- Curved rattan arms, arched under-stretcher & tapered bamboo legs -->
    <g id="{{id}}-rattan-legs">
      <!-- Left & right curved bentwood arms -->
      <path d="M 48 188 C 20 184 18 206 32 246 L 44 274 L 62 274 L 54 216 Z"
            fill="url(#{{id}}-cane)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 372 188 C 400 184 402 206 388 246 L 376 274 L 358 274 L 366 216 Z"
            fill="url(#{{id}}-cane)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Horizontal double rattan seat rail -->
      <rect x="38" y="266" width="344" height="18" rx="7" fill="url(#{{id}}-cane)" stroke="${PALETTE.ink}" stroke-width="2.4"/>
      <!-- Arched bentwood under-stretcher -->
      <path d="M 56 326 C 98 282 168 282 210 318 C 252 282 322 282 364 326"
            fill="none" stroke="${PALETTE.ink}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 56 326 C 98 282 168 282 210 318 C 252 282 322 282 364 326"
            fill="none" stroke="url(#{{id}}-cane)" stroke-width="7.2" stroke-linecap="round"/>
      <!-- Four gracefully splayed cane legs + center support foot -->
      <path d="M 48 282 L 64 282 L 52 354 L 38 354 Z" fill="url(#{{id}}-cane)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 202 282 L 218 282 L 216 346 L 204 346 Z" fill="url(#{{id}}-cane)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 356 282 L 372 282 L 382 354 L 368 354 Z" fill="url(#{{id}}-cane)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
    </g>
  </g>`,
};

const conservatoryPlanterA: SvgAssetDef = {
  id: 'conservatory-planter-a',
  name: 'Orange tree',
  ariaLabel: 'Potted dwarf citrus orange tree in a terracotta pot bursting with bright oranges and white blossoms',
  viewBox: '0 0 320 420',
  anchor: { x: 160, y: 398 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-terracotta" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#A65532"/>
      <stop offset="35%" stop-color="#E48854"/>
      <stop offset="72%" stop-color="#C96A3B"/>
      <stop offset="100%" stop-color="#8B4022"/>
    </linearGradient>
    <radialGradient id="{{id}}-orange-fruit" cx="35%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#FFD970"/>
      <stop offset="45%" stop-color="#F69528"/>
      <stop offset="100%" stop-color="#C25912"/>
    </radialGradient>
    <linearGradient id="{{id}}-trunk" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5B3820"/>
      <stop offset="48%" stop-color="#8E5F39"/>
      <stop offset="100%" stop-color="#4A2B16"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-orange-tree">
    ${castShadowEllipse(160, 398, 76, 13, 0.25)}

    <!-- Classic weathered ribbed terracotta flowerpot -->
    <g id="{{id}}-terracotta-pot">
      <path d="M 92 276 L 228 276 L 210 390 C 194 400 126 400 110 390 Z"
            fill="url(#{{id}}-terracotta)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Dark rich potting soil ellipse -->
      <ellipse cx="160" cy="272" rx="70" ry="12" fill="#5D3B24" stroke="${PALETTE.ink}" stroke-width="2"/>
      <!-- Thick rolled terracotta pot collar -->
      <path d="M 84 268 L 236 268 L 232 290 C 206 298 114 298 88 290 Z"
            fill="url(#{{id}}-terracotta)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 94 276 C 122 282 198 282 226 276" fill="none" stroke="#F6B483" stroke-width="1.8" opacity="0.65"/>
    </g>

    <!-- Woody branching citrus tree trunk -->
    <path d="M 148 274 C 150 242 148 214 134 190 M 172 274 C 170 242 172 214 188 188" fill="none" stroke="${PALETTE.ink}" stroke-width="2.4"/>
    <path d="M 146 274 C 150 240 150 212 132 184 L 146 178 C 156 196 158 208 160 212 C 164 202 170 190 182 178 L 194 186 C 174 214 172 242 174 274 Z"
          fill="url(#{{id}}-trunk)" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>

    <!-- Dense layered citrus foliage canopy -->
    <g id="{{id}}-canopy">
      <!-- Deep back canopy leaves -->
      <g fill="#3E6E28" stroke="${PALETTE.ink}" stroke-width="1.6">
        <circle cx="94" cy="148" r="34"/><circle cx="158" cy="112" r="44"/>
        <circle cx="226" cy="148" r="34"/><circle cx="112" cy="196" r="30"/>
        <circle cx="208" cy="196" r="30"/><circle cx="160" cy="168" r="46"/>
      </g>
      <!-- Pointed glossy emerald & lime citrus leaves fanning outward -->
      ${[
        [52, 162, -26, '#76A640'], [64, 120, -42, '#88B84E'], [98, 82, -55, '#6C9B3A'],
        [136, 58, -74, '#88B84E'], [178, 54, -98, '#73A23E'], [220, 76, -124, '#88B84E'],
        [254, 114, -142, '#6C9B3A'], [268, 158, -162, '#86B64C'], [254, 198, 156, '#659436'],
        [222, 224, 134, '#79A842'], [98, 224, 46, '#74A33E'], [68, 198, 24, '#649234'],
        [114, 136, -24, '#92C156'], [166, 108, 14, '#9AC75D'], [208, 136, 28, '#8BBA50'],
        [140, 174, -18, '#87B54D'], [190, 176, 22, '#95C258'], [160, 144, -8, '#A2CE64'],
      ]
        .map(
          ([x, y, rot, fill]) =>
            `<ellipse cx="${x}" cy="${y}" rx="23" ry="10.5" transform="rotate(${rot} ${x} ${y})" fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.5"/>`,
        )
        .join('')}
    </g>

    <!-- 9 radiant ripe oranges nestled in the foliage -->
    <g id="{{id}}-oranges">
      ${[
        [152, 96, 17], [108, 132, 17.5], [202, 120, 16.5],
        [78, 172, 16], [142, 152, 18.5], [186, 168, 17.5],
        [236, 164, 17], [116, 198, 16.5], [208, 206, 16.5],
      ]
        .map(
          ([cx, cy, r]) => `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#{{id}}-orange-fruit)" stroke="${PALETTE.ink}" stroke-width="2"/>
        <circle cx="${(cx - r * 0.32).toFixed(1)}" cy="${(cy - r * 0.34).toFixed(1)}" r="${(r * 0.24).toFixed(1)}" fill="#FFF5C4" opacity="0.72"/>`,
        )
        .join('')}
    </g>

    <!-- Delicate 5-petal white orange blossoms with golden centers -->
    <g id="{{id}}-blossoms">
      ${[
        [128, 106, 8.5], [184, 90, 8], [164, 132, 9],
        [102, 166, 8], [220, 144, 8.5], [160, 194, 8.5],
      ]
        .map(
          ([cx, cy, r]) => `
        <g transform="translate(${cx},${cy})">
          <circle cx="0" cy="${(-r * 0.85).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(r * 0.82).toFixed(1)}" cy="${(-r * 0.25).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(r * 0.52).toFixed(1)}" cy="${(r * 0.72).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(-r * 0.52).toFixed(1)}" cy="${(r * 0.72).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(-r * 0.82).toFixed(1)}" cy="${(-r * 0.25).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="0" cy="0" r="${(r * 0.42).toFixed(1)}" fill="#F6C542"/>
        </g>`,
        )
        .join('')}
    </g>
  </g>`,
};

function fernFrond(
  startX: number,
  startY: number,
  ctrlX: number,
  ctrlY: number,
  endX: number,
  endY: number,
  fill: string,
): string {
  // Renders a gracefully arched multi-pinna fern frond
  const steps = 8;
  const leaflets: string[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / (steps + 0.5);
    const inv = 1 - t;
    const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
    const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
    const dx = 2 * inv * (ctrlX - startX) + 2 * t * (endX - ctrlX);
    const dy = 2 * inv * (ctrlY - startY) + 2 * t * (endY - ctrlY);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const size = (1 - t * 0.68) * 18;
    leaflets.push(
      `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(size * 0.34).toFixed(1)}" ry="${size.toFixed(1)}" transform="rotate(${(angle + 18).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.2"/>`,
    );
  }
  return `
  <g>
    ${leaflets.join('')}
    <path d="M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}" fill="none" stroke="#3F6524" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}

const conservatoryPlanterB: SvgAssetDef = {
  id: 'conservatory-planter-b',
  name: 'Potted fern',
  ariaLabel: 'Abundant arching green Boston fern spilling from a sculpted terracotta urn with carved acanthus leaf relief',
  viewBox: '0 0 320 420',
  anchor: { x: 160, y: 398 },
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-urn" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#9A5632"/>
      <stop offset="36%" stop-color="#E4A36A"/>
      <stop offset="72%" stop-color="#C57B48"/>
      <stop offset="100%" stop-color="#834424"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-potted-fern">
    ${castShadowEllipse(160, 398, 76, 13, 0.25)}

    <!-- Back arching emerald fern fronds -->
    <g id="{{id}}-fronds-back">
      ${fernFrond(160, 260, 96, 146, 36, 128, '#5D8C36')}
      ${fernFrond(160, 260, 128, 122, 84, 68, '#6B9A3E')}
      ${fernFrond(160, 260, 160, 108, 152, 46, '#5D8C36')}
      ${fernFrond(160, 260, 194, 120, 236, 68, '#6B9A3E')}
      ${fernFrond(160, 260, 224, 146, 286, 128, '#5D8C36')}
      ${fernFrond(160, 260, 74, 198, 22, 228, '#4F7B2E')}
      ${fernFrond(160, 260, 246, 198, 298, 228, '#4F7B2E')}
    </g>

    <!-- Sculpted classical terracotta urn with acanthus relief -->
    <g id="{{id}}-urn-group">
      <!-- Circular pedestal base -->
      <ellipse cx="160" cy="392" rx="56" ry="12" fill="url(#{{id}}-urn)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <path d="M 118 386 C 128 366 136 356 138 346 L 182 346 C 184 356 192 366 202 386 C 184 394 136 394 118 386 Z"
            fill="url(#{{id}}-urn)" stroke="${PALETTE.ink}" stroke-width="2.2"/>
      <!-- Fluted rounded urn bowl -->
      <path d="M 94 268 L 226 268 C 220 318 202 348 160 354 C 118 348 100 318 94 268 Z"
            fill="url(#{{id}}-urn)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Rolled urn rim -->
      <path d="M 86 258 L 234 258 L 228 276 C 198 284 122 284 92 276 Z"
            fill="url(#{{id}}-urn)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Carved acanthus leaf motifs on urn face -->
      <g fill="#EBB47F" stroke="#7A4222" stroke-width="1.5" stroke-linejoin="round" opacity="0.88">
        <path d="M 160 342 C 148 326 144 304 160 288 C 176 304 172 326 160 342 Z"/>
        <path d="M 128 334 C 114 318 112 298 124 286 C 138 298 138 320 128 334 Z"/>
        <path d="M 192 334 C 182 320 182 298 196 286 C 208 298 206 318 192 334 Z"/>
      </g>
    </g>

    <!-- Front luminous sunlit lime-green spilling fern fronds -->
    <g id="{{id}}-fronds-front">
      ${fernFrond(160, 260, 96, 184, 28, 190, '#8BBA4C')}
      ${fernFrond(160, 260, 128, 166, 78, 134, '#9AC857')}
      ${fernFrond(160, 260, 160, 160, 164, 114, '#A6D162')}
      ${fernFrond(160, 260, 198, 166, 246, 136, '#96C554')}
      ${fernFrond(160, 260, 224, 186, 292, 194, '#88B84A')}
      ${fernFrond(160, 262, 116, 242, 60, 282, '#9AC857')}
      ${fernFrond(160, 262, 206, 242, 260, 284, '#96C453')}
    </g>
  </g>`,
};

const conservatoryGardenDisplayA: SvgAssetDef = {
  id: 'conservatory-garden-display-a',
  name: 'Plant stand',
  ariaLabel: 'Three-tier cream wrought-iron scrollwork Victorian plant stand holding trailing ivy, daisies, and potted foliage',
  viewBox: '0 0 230 430',
  anchor: { x: 115, y: 412 },
  subAnchorKey: 'ground',
  group: 'room-pair',
  body: `
  <defs>
    <linearGradient id="{{id}}-iron" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#DFD2B8"/>
      <stop offset="50%" stop-color="#FFFBF0"/>
      <stop offset="100%" stop-color="#C4B498"/>
    </linearGradient>
    <linearGradient id="{{id}}-pot" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#A65532"/>
      <stop offset="42%" stop-color="#E48854"/>
      <stop offset="100%" stop-color="#8B4022"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-plant-stand">
    ${castShadowEllipse(115, 412, 86, 11, 0.24)}

    <!-- Back curved cream wrought-iron frame & scrolling heart crest -->
    <g fill="none" stroke="${PALETTE.ink}" stroke-linecap="round" stroke-linejoin="round">
      <!-- Outer outline of ironwork -->
      <path d="M 38 408 L 38 110 C 38 64 70 46 115 46 C 160 46 192 64 192 110 L 192 408" stroke-width="10"/>
      <path d="M 38 408 L 38 110 C 38 64 70 46 115 46 C 160 46 192 64 192 110 L 192 408" stroke="#FAF2E0" stroke-width="5.6"/>
      <!-- Curled ornamental top Victorian crest -->
      <path d="M 92 46 C 84 22 106 16 115 32 C 124 16 146 22 138 46" stroke-width="8.5"/>
      <path d="M 92 46 C 84 22 106 16 115 32 C 124 16 146 22 138 46" stroke="#FAF2E0" stroke-width="4.5"/>
      <!-- Side scrollwork curls & arched feet -->
      <path d="M 38 408 C 22 408 18 394 30 390 M 192 408 C 208 408 212 394 200 390" stroke-width="8"/>
      <path d="M 38 408 C 22 408 18 394 30 390 M 192 408 C 208 408 212 394 200 390" stroke="#FAF2E0" stroke-width="4.2"/>
      <!-- Scrolled brackets beneath shelves -->
      <path d="M 40 166 C 58 178 72 164 64 154 M 190 166 C 172 178 158 164 166 154" stroke-width="6"/>
      <path d="M 40 166 C 58 178 72 164 64 154 M 190 166 C 172 178 158 164 166 154" stroke="#FAF2E0" stroke-width="3"/>
      <path d="M 40 278 C 58 290 72 276 64 266 M 190 278 C 172 290 158 276 166 266" stroke-width="6"/>
      <path d="M 40 278 C 58 290 72 276 64 266 M 190 278 C 172 290 158 276 166 266" stroke="#FAF2E0" stroke-width="3"/>
    </g>

    <!-- Three cream iron shelf trays -->
    <rect x="28" y="146" width="174" height="12" rx="5" fill="url(#{{id}}-iron)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="24" y="258" width="182" height="12" rx="5" fill="url(#{{id}}-iron)" stroke="${PALETTE.ink}" stroke-width="2"/>
    <rect x="20" y="376" width="190" height="12" rx="5" fill="url(#{{id}}-iron)" stroke="${PALETTE.ink}" stroke-width="2"/>

    <!-- Top Tier: Trailing green ivy in terracotta pot -->
    <g transform="translate(68,66)">
      <path d="M 18 36 L 76 36 L 68 80 L 26 80 Z" fill="url(#{{id}}-pot)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="14" y="30" width="66" height="9" rx="3" fill="url(#{{id}}-pot)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <g fill="#7CA846" stroke="${PALETTE.ink}" stroke-width="1.3">
        <ellipse cx="22" cy="24" rx="16" ry="9" transform="rotate(-24 22 24)"/>
        <ellipse cx="48" cy="18" rx="18" ry="10"/>
        <ellipse cx="72" cy="26" rx="16" ry="9" transform="rotate(24 72 26)"/>
        <ellipse cx="6" cy="46" rx="11" ry="7" transform="rotate(-48 6 46)"/>
        <ellipse cx="2" cy="70" rx="10" ry="6.5" transform="rotate(-30 2 70)"/>
        <ellipse cx="8" cy="94" rx="9" ry="6" transform="rotate(-15 8 94)"/>
      </g>
    </g>

    <!-- Middle Tier: White daisies in blue-and-white ceramic bowl -->
    <g transform="translate(66,178)">
      <path d="M 18 44 L 80 44 C 82 64 70 78 49 80 C 28 78 16 64 18 44 Z" fill="#F8F3E8" stroke="${PALETTE.ink}" stroke-width="2"/>
      <circle cx="49" cy="60" r="8" fill="none" stroke="#4F72AA" stroke-width="2.2"/>
      <circle cx="30" cy="58" r="4" fill="#4F72AA" opacity="0.8"/><circle cx="68" cy="58" r="4" fill="#4F72AA" opacity="0.8"/>
      <g fill="#74A042" stroke="${PALETTE.ink}" stroke-width="1.2">
        <ellipse cx="20" cy="38" rx="14" ry="7" transform="rotate(-24 20 38)"/>
        <ellipse cx="78" cy="38" rx="14" ry="7" transform="rotate(24 78 38)"/>
      </g>
      ${[
        [28, 28, 8.5], [49, 18, 9.5], [70, 28, 8.5], [38, 38, 8], [60, 38, 8],
      ]
        .map(
          ([x, y, r]) => `
        <g transform="translate(${x},${y})">
          <circle cx="0" cy="${(-r * 0.8).toFixed(1)}" r="${(r * 0.58).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(r * 0.78).toFixed(1)}" cy="${(-r * 0.25).toFixed(1)}" r="${(r * 0.58).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(r * 0.5).toFixed(1)}" cy="${(r * 0.7).toFixed(1)}" r="${(r * 0.58).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(-r * 0.5).toFixed(1)}" cy="${(r * 0.7).toFixed(1)}" r="${(r * 0.58).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="${(-r * 0.78).toFixed(1)}" cy="${(-r * 0.25).toFixed(1)}" r="${(r * 0.58).toFixed(1)}" fill="#FFFDF6" stroke="${PALETTE.inkSoft}" stroke-width="0.9"/>
          <circle cx="0" cy="0" r="${(r * 0.42).toFixed(1)}" fill="#F4C54C"/>
        </g>`,
        )
        .join('')}
    </g>

    <!-- Bottom Tier: Broad-leaved glossy conservatory plant in terracotta pot -->
    <g transform="translate(56,288)">
      <path d="M 24 46 L 94 46 L 84 88 L 34 88 Z" fill="url(#{{id}}-pot)" stroke="${PALETTE.ink}" stroke-width="2"/>
      <rect x="18" y="40" width="82" height="10" rx="3" fill="url(#{{id}}-pot)" stroke="${PALETTE.ink}" stroke-width="1.8"/>
      <g fill="#7BA944" stroke="${PALETTE.ink}" stroke-width="1.6">
        <path d="M 58 42 C 30 34 10 24 4 10 C 26 8 46 18 58 38 Z"/>
        <path d="M 60 42 C 88 34 108 24 114 10 C 92 8 72 18 60 38 Z" fill="#8EBC52"/>
        <path d="M 58 42 C 42 22 38 4 46 -6 C 58 4 64 22 60 40 Z" fill="#95C358"/>
        <path d="M 60 42 C 76 22 86 8 92 2 C 82 20 72 32 62 42 Z" fill="#6D9A3B"/>
      </g>
    </g>
  </g>`,
};

const conservatoryGardenDisplayB: SvgAssetDef = {
  id: 'conservatory-garden-display-b',
  name: 'Hanging basket',
  ariaLabel: 'Woven wicker hanging plant basket suspended by golden chains and overflowing with cascading green trailing vines',
  viewBox: '0 0 240 290',
  anchor: { x: 120, y: 14 },
  subAnchorKey: 'ceiling',
  group: 'room-pair',
  body: `
  <defs>
    ${oakFrameDefs('{{id}}')}
    <linearGradient id="{{id}}-basket" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#8B5A2C"/>
      <stop offset="40%" stop-color="#C89254"/>
      <stop offset="78%" stop-color="#A67038"/>
      <stop offset="100%" stop-color="#6B421E"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-hanging-basket">
    <!-- Ceiling brass suspension ring & double linked hanging chains -->
    <circle cx="120" cy="18" r="10" fill="none" stroke="${PALETTE.ink}" stroke-width="5.5"/>
    <circle cx="120" cy="18" r="10" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2.6"/>
    <g stroke="${PALETTE.ink}" stroke-width="6.5" stroke-linecap="round">
      <line x1="114" y1="28" x2="66" y2="152"/>
      <line x1="126" y1="28" x2="174" y2="152"/>
    </g>
    <g stroke="${PALETTE.brassLight}" stroke-width="3.2" stroke-dasharray="8 4" stroke-linecap="round">
      <line x1="114" y1="28" x2="66" y2="152"/>
      <line x1="126" y1="28" x2="174" y2="152"/>
    </g>

    <!-- Hemispherical woven wicker basket -->
    <path d="M 52 152 L 188 152 C 180 198 156 220 120 220 C 84 220 60 198 52 152 Z"
          fill="url(#{{id}}-basket)" stroke="${PALETTE.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Woven horizontal basket ribs -->
    <g fill="none" stroke="#5B3618" stroke-width="1.8" opacity="0.65">
      <path d="M 56 168 Q 120 180 184 168"/>
      <path d="M 64 186 Q 120 198 176 186"/>
      <path d="M 76 202 Q 120 212 164 202"/>
    </g>

    <!-- Abundant mound of lush trailing vine leaves overflowing basket -->
    <g id="{{id}}-vine-foliage">
      <!-- Hanging vine stems -->
      <g fill="none" stroke="#4A722A" stroke-width="2.2" stroke-linecap="round">
        <path d="M 58 156 C 46 196 42 232 48 268"/>
        <path d="M 76 162 C 66 202 68 238 62 274"/>
        <path d="M 164 162 C 174 200 172 238 178 272"/>
        <path d="M 184 156 C 198 194 200 228 192 262"/>
      </g>
      <!-- Full dome of sunlit round lime & emerald leaves -->
      ${[
        [60, 146, 15, '#72A03E'], [82, 130, 17, '#8BBA4C'], [108, 120, 18, '#9AC858'],
        [136, 122, 18, '#87B64A'], [164, 132, 17, '#95C454'], [184, 148, 15, '#76A440'],
        [44, 156, 13, '#89B84C'], [196, 156, 13, '#89B84C'], [96, 148, 16, '#A3D060'],
        [124, 146, 17, '#95C454'], [152, 148, 16, '#A3D060'], [72, 162, 14, '#79A742'],
        [168, 162, 14, '#79A742'],
        // Trailing cascade leaflets on left & right
        [36, 182, 10, '#8BBA4C'], [52, 198, 9.5, '#9AC858'], [40, 220, 9, '#7EA944'],
        [52, 240, 8.5, '#92C152'], [46, 260, 7.5, '#A3D060'], [68, 224, 9, '#8BBA4C'],
        [64, 250, 8, '#7CA743'], [204, 180, 10, '#8BBA4C'], [188, 198, 9.5, '#9AC858'],
        [200, 220, 9, '#7EA944'], [186, 240, 8.5, '#92C152'], [192, 258, 7.5, '#A3D060'],
        [172, 224, 9, '#8BBA4C'], [178, 252, 8, '#7CA743'],
      ]
        .map(
          ([cx, cy, r, fill]) =>
            `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${PALETTE.ink}" stroke-width="1.4"/>`,
        )
        .join('')}
    </g>
  </g>`,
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
      x: 64,
      y: 40,
      width: 872,
      height: 580,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 500, y: 176 },
    },
    {
      slotId: 'floor',
      label: 'Conservatory tiles',
      slotType: 'floor',
      x: 64,
      y: 604,
      width: 872,
      height: 144,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 486, y: 716 },
    },
    {
      slotId: 'accent',
      label: 'Conservatory greenery',
      slotType: 'ambient',
      x: 64,
      y: 110,
      width: 872,
      height: 610,
      zIndex: 42,
      editable: true,
      hotspot: { x: 846, y: 238 },
    },
    {
      slotId: 'planter',
      label: 'Featured tree or fern',
      slotType: 'plant',
      x: 248,
      y: 274,
      width: 282,
      height: 416,
      zIndex: 52,
      editable: true,
      acceptsSharedTypes: ['plant'],
      hotspot: { x: 386, y: 458 },
    },
    {
      slotId: 'seat',
      label: 'Conservatory seating',
      slotType: 'seat',
      x: 498,
      y: 364,
      width: 412,
      height: 356,
      zIndex: 54,
      editable: true,
      acceptsSharedTypes: ['seat'],
      hotspot: { x: 702, y: 544 },
    },
    {
      slotId: 'garden-display',
      label: 'Plant display',
      slotType: 'plant',
      x: 76,
      y: 274,
      width: 192,
      height: 428,
      zIndex: 62,
      subAnchors: {
        ground: { x: 76, y: 274, width: 192, height: 428, zIndex: 62 },
        ceiling: { x: 116, y: 112, width: 224, height: 268, zIndex: 66 },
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
