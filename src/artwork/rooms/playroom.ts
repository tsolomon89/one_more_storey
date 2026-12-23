import type { RoomArtDefinition, SvgAssetDef } from '../types';
import { ROOM_VIEWBOX } from '../types';

/**
 * Deterministic PRNG (Mulberry32) for reproducible hand-drawn coloured-pencil
 * tooth, cold-press paper grain, timber streaks, woven rug texture, and plush fur.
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
 * Warm sepia & storybook coloured-pencil ink tokens sampled directly from 10-Playroom.png.
 */
const INK = {
  deep: '#5A3015',
  warm: '#6E3D1C',
  soft: '#8A542A',
  crimson: '#6E1E1A',
  navy: '#273D63',
  leaf: '#3D541A',
} as const;

/**
 * Dual-layer coprime cold-press watercolour paper & coloured-pencil tooth patterns.
 */
function paperToothDefs(
  p: string,
  darkStroke: string,
  lightStroke: string,
  seed: number,
  darkOp = 0.17,
  lightOp = 0.22,
): string {
  const rng = makeRng(seed);
  const darkMarks: string[] = [];
  const lightMarks: string[] = [];
  const dots: string[] = [];

  for (let i = 0; i < 44; i++) {
    const x = rng() * 57 + 2;
    const y = rng() * 57 + 2;
    const dx = (rng() - 0.5) * 6.8;
    const dy = (rng() - 0.5) * 4.0;
    darkMarks.push(`M${f1(x)} ${f1(y)}l${f1(dx)} ${f1(dy)}`);
  }
  for (let i = 0; i < 38; i++) {
    const x = rng() * 57 + 2;
    const y = rng() * 57 + 2;
    const dx = (rng() - 0.5) * 6.2;
    const dy = (rng() - 0.5) * 3.8;
    lightMarks.push(`M${f1(x)} ${f1(y)}l${f1(dx)} ${f1(dy)}`);
  }
  for (let i = 0; i < 34; i++) {
    const cx = rng() * 57 + 2;
    const cy = rng() * 57 + 2;
    const r = 0.5 + rng() * 0.56;
    const col = i % 2 === 0 ? darkStroke : lightStroke;
    const op = i % 2 === 0 ? darkOp : lightOp;
    dots.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f2(r)}" fill="${col}" opacity="${f2(op)}"/>`);
  }

  const longDark: string[] = [];
  const longLight: string[] = [];
  for (let i = 0; i < 32; i++) {
    const x = rng() * 100 + 4;
    const y = rng() * 96 + 4;
    const len = 8 + rng() * 12;
    const bow = (rng() - 0.5) * 3.6;
    const seg = `M${f1(x)} ${f1(y)}Q${f1(x + len * 0.5)} ${f1(y + bow)} ${f1(x + len)} ${f1(y + (rng() - 0.5) * 2.0)}`;
    if (i % 3 === 0) longLight.push(seg);
    else longDark.push(seg);
  }

  return `
  <pattern id="${p}-tooth-a" width="61" height="61" patternUnits="userSpaceOnUse">
    <path d="${darkMarks.join(' ')}" fill="none" stroke="${darkStroke}" stroke-width="0.88" stroke-linecap="round" opacity="${f2(darkOp)}"/>
    <path d="${lightMarks.join(' ')}" fill="none" stroke="${lightStroke}" stroke-width="0.88" stroke-linecap="round" opacity="${f2(lightOp)}"/>
    ${dots.join('')}
  </pattern>
  <pattern id="${p}-tooth-b" width="113" height="107" patternUnits="userSpaceOnUse">
    <path d="${longDark.join(' ')}" fill="none" stroke="${darkStroke}" stroke-width="0.86" stroke-linecap="round" opacity="${f2(darkOp * 0.92)}"/>
    <path d="${longLight.join(' ')}" fill="none" stroke="${lightStroke}" stroke-width="0.90" stroke-linecap="round" opacity="${f2(lightOp * 0.92)}"/>
  </pattern>`;
}

/**
 * Coprime directional honey-oak coloured-pencil woodgrain patterns (horizontal & vertical).
 */
function woodGrainDefs(p: string, seed: number, dark = '#7B4015', light = '#FFF2BE'): string {
  const rng = makeRng(seed);
  const darkLines: string[] = [];
  const lightLines: string[] = [];
  for (let row = 0; row < 12; row++) {
    const y = row * 3.6 + 1.2;
    const qx = 28 + rng() * 80;
    const qy = y + (rng() - 0.5) * 2.8;
    darkLines.push(`M-4 ${f1(y)} Q${f1(qx)} ${f1(qy)} 144 ${f1(y)}`);
    const y2 = y + 1.75;
    const qx2 = 24 + rng() * 86;
    const qy2 = y2 + (rng() - 0.5) * 2.4;
    lightLines.push(`M-4 ${f1(y2)} Q${f1(qx2)} ${f1(qy2)} 144 ${f1(y2)}`);
  }
  return `
  <pattern id="${p}-wood-h" width="139" height="43" patternUnits="userSpaceOnUse">
    <path d="${darkLines.join(' ')}" fill="none" stroke="${dark}" stroke-width="0.98" opacity="0.36"/>
    <path d="${lightLines.join(' ')}" fill="none" stroke="${light}" stroke-width="0.90" opacity="0.30"/>
    <path d="M20 13 Q60 6 100 14 Q62 21 20 13 Z" fill="none" stroke="${dark}" stroke-width="0.80" opacity="0.24"/>
    <path d="M72 31 Q105 25 132 32 Q103 39 72 31 Z" fill="none" stroke="${light}" stroke-width="0.78" opacity="0.24"/>
  </pattern>
  <pattern id="${p}-wood-v" width="139" height="43" patternUnits="userSpaceOnUse" patternTransform="rotate(90)" href="#${p}-wood-h"/>`;
}

/**
 * Warm honey-oak timber gradients calibrated to 10-Playroom.png.
 */
function playroomOakGrads(p: string): string {
  return `
  <linearGradient id="${p}-oak-h" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#FCE094"/>
    <stop offset="22%" stop-color="#EBB052"/>
    <stop offset="64%" stop-color="#CE8832"/>
    <stop offset="92%" stop-color="#A4621E"/>
    <stop offset="100%" stop-color="#7D4513"/>
  </linearGradient>
  <linearGradient id="${p}-oak-v" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#9E5E1D"/>
    <stop offset="24%" stop-color="#DC983E"/>
    <stop offset="56%" stop-color="#F7C970"/>
    <stop offset="84%" stop-color="#C47D2A"/>
    <stop offset="100%" stop-color="#844A16"/>
  </linearGradient>
  <linearGradient id="${p}-oak-dark" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#6E3A13"/>
    <stop offset="46%" stop-color="#9E5E1F"/>
    <stop offset="80%" stop-color="#B8732B"/>
    <stop offset="100%" stop-color="#60310F"/>
  </linearGradient>
  <linearGradient id="${p}-oak-top" x1="0" y1="0" x2="1" y2="0.2">
    <stop offset="0%" stop-color="#E6A64C"/>
    <stop offset="48%" stop-color="#FCE094"/>
    <stop offset="100%" stop-color="#DF9A40"/>
  </linearGradient>
  <radialGradient id="${p}-gold-star" cx="38%" cy="32%" r="70%">
    <stop offset="0%" stop-color="#FFF7B2"/>
    <stop offset="46%" stop-color="#F6CA46"/>
    <stop offset="84%" stop-color="#CE8F22"/>
    <stop offset="100%" stop-color="#986014"/>
  </radialGradient>`;
}

/**
 * Hand-drawn soft 5-point storybook star path centered at (cx, cy).
 */
function starPath(cx: number, cy: number, rOuter: number, rInner: number, rotDeg = 0): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const ang = ((-90 + rotDeg + i * 36) * Math.PI) / 180;
    const rad = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${f1(cx + Math.cos(ang) * rad)},${f1(cy + Math.sin(ang) * rad)}`);
  }
  return `M${pts.join(' L')} Z`;
}

/**
 * Plush mohair / felt fuzzy micro-strokes pattern for teddy bear, bunny & fox puppets.
 */
function plushFurPattern(p: string, darkCol: string, lightCol: string, seed: number): string {
  const rng = makeRng(seed);
  const darkS: string[] = [];
  const lightS: string[] = [];
  for (let i = 0; i < 64; i++) {
    const x = rng() * 33 + 1;
    const y = rng() * 29 + 1;
    const dx = (rng() - 0.5) * 3.4;
    const dy = 1.6 + rng() * 2.4;
    const seg = `M${f1(x)} ${f1(y)}q${f1(dx * 0.5)} ${f1(dy * 0.5)} ${f1(dx)} ${f1(dy)}`;
    if (i % 2 === 0) darkS.push(seg);
    else lightS.push(seg);
  }
  return `
  <pattern id="${p}-fur-tex" width="37" height="31" patternUnits="userSpaceOnUse">
    <path d="${darkS.join(' ')}" fill="none" stroke="${darkCol}" stroke-width="0.95" stroke-linecap="round" opacity="0.34"/>
    <path d="${lightS.join(' ')}" fill="none" stroke="${lightCol}" stroke-width="0.90" stroke-linecap="round" opacity="0.36"/>
  </pattern>`;
}

/**
 * Small organic heart/pointed vine leaf for the arched playroom window.
 */
function vineLeaf(x: number, y: number, len: number, w: number, deg: number, fill: string): string {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})">
    <path d="M 0 0 C ${f1(-w)} ${f1(-len * 0.28)} ${f1(-w * 0.85)} ${f1(-len * 0.78)} 0 ${f1(-len)} C ${f1(w * 0.85)} ${f1(-len * 0.78)} ${f1(w)} ${f1(-len * 0.28)} 0 0 Z"
          fill="${fill}" stroke="${INK.leaf}" stroke-width="1.15" stroke-linejoin="round"/>
    <path d="M 0 ${f1(-len * 0.12)} L 0 ${f1(-len * 0.86)}" stroke="#E6F49A" stroke-width="0.8" opacity="0.72" stroke-linecap="round"/>
  </g>`;
}

/* ============================================================================
 * 1. PLAYROOM SHELL (Gothic arched sunlit window, wall shelf + storybooks, baseboard)
 * ============================================================================ */

const playroomShell: SvgAssetDef = {
  id: 'playroom-shell',
  name: 'Playroom shell',
  ariaLabel: 'Sunlit honey-oak playroom interior architecture with Gothic-tracery arched garden window, carved wall shelf with classic storybooks, and timber skirting',
  viewBox: ROOM_VIEWBOX,
  group: 'room-shell',
  body: `
  <defs>
    ${playroomOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 1001)}
    ${paperToothDefs('{{id}}', '#8C5B24', '#FFF9E0', 1002, 0.15, 0.18)}
    <filter id="{{id}}-soft" x="-18%" y="-18%" width="136%" height="136%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <filter id="{{id}}-foliage" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <clipPath id="{{id}}-win-glass">
      <path d="M 96 410 L 96 206 C 96 144 134 114 178 114 C 222 114 260 144 260 206 L 260 410 Z"/>
    </clipPath>
    <linearGradient id="{{id}}-win-sky" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#FFFDF0"/>
      <stop offset="38%" stop-color="#FFF3C4"/>
      <stop offset="76%" stop-color="#E8EA98"/>
      <stop offset="100%" stop-color="#C8DA76"/>
    </linearGradient>
    <linearGradient id="{{id}}-win-glint" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFDF6" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#FFF7D4" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFF7D4" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-room-ao" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5A3012" stop-opacity="0.16"/>
      <stop offset="16%" stop-color="#5A3012" stop-opacity="0"/>
      <stop offset="86%" stop-color="#5A3012" stop-opacity="0"/>
      <stop offset="100%" stop-color="#5A3012" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="{{id}}-skirt-cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C8904C"/><stop offset="100%" stop-color="#8B5626"/>
    </linearGradient>
    <linearGradient id="{{id}}-skirt-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#855128"/><stop offset="50%" stop-color="#A46D3A"/><stop offset="100%" stop-color="#70401E"/>
    </linearGradient>
    <linearGradient id="{{id}}-bk-olive" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#587434"/><stop offset="48%" stop-color="#8CA852"/><stop offset="100%" stop-color="#4A642B"/>
    </linearGradient>
    <linearGradient id="{{id}}-bk-sage" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4E6B38"/><stop offset="48%" stop-color="#7B9B5A"/><stop offset="100%" stop-color="#3E582B"/>
    </linearGradient>
    <linearGradient id="{{id}}-bk-blue" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#344F7A"/><stop offset="48%" stop-color="#5B7EB0"/><stop offset="100%" stop-color="#283F64"/>
    </linearGradient>
    <linearGradient id="{{id}}-bk-red" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A2A22"/><stop offset="48%" stop-color="#DA5244"/><stop offset="100%" stop-color="#7E1E19"/>
    </linearGradient>
    <linearGradient id="{{id}}-bk-rust" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9E4822"/><stop offset="48%" stop-color="#DD743B"/><stop offset="100%" stop-color="#84381A"/>
    </linearGradient>
  </defs>

  <!-- Subtle architectural ambient occlusion & warm timber skirting matching board y=552..582 -->
  <g id="{{id}}-ambient-architecture">
    <rect x="48" y="54" width="904" height="504" fill="url(#{{id}}-room-ao)"/>
    <rect x="48" y="548" width="904" height="6" fill="#46220B" opacity="0.24"/>
    <rect x="48" y="552" width="904" height="8" fill="url(#{{id}}-skirt-cap)"/>
    <rect x="48" y="560" width="904" height="24" fill="url(#{{id}}-skirt-body)"/>
    <rect x="48" y="560" width="904" height="24" fill="url(#{{id}}-wood-h)" opacity="0.46"/>
    <line x1="48" y1="553.5" x2="952" y2="553.5" stroke="#FCE2A6" stroke-width="1.4" opacity="0.56"/>
    <line x1="48" y1="560" x2="952" y2="560" stroke="${INK.warm}" stroke-width="1.4" opacity="0.68"/>
    <line x1="48" y1="584" x2="952" y2="584" stroke="#3C1C0A" stroke-width="2.0"/>
  </g>

  <!-- Left arched Gothic-tracery garden window matching 10-Playroom.png [76,94,284,434] -->
  <g id="{{id}}-window-left">
    <path d="M 80 426 L 80 206 C 80 130 124 96 182 96 C 240 96 286 130 286 206 L 286 426 Z"
          fill="#5C3110" opacity="0.22" filter="url(#{{id}}-soft)"/>
    <rect x="76" y="428" width="212" height="12" rx="4" fill="#4A250C" opacity="0.26" filter="url(#{{id}}-soft)"/>

    <!-- Moulded honey-oak outer arch casing -->
    <path d="M 76 416 L 76 204 C 76 126 120 94 178 94 C 236 94 282 126 282 204 L 282 416 Z"
          fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 76 416 L 76 204 C 76 126 120 94 178 94 C 236 94 282 126 282 204 L 282 416 Z"
          fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <path d="M 85 414 L 85 205 C 85 134 126 104 178 104 C 230 104 272 134 272 205 L 272 414 Z"
          fill="url(#{{id}}-oak-dark)" stroke="${INK.warm}" stroke-width="1.5"/>

    <!-- Sunlit garden exterior & trailing vines clipped to glass opening -->
    <g clip-path="url(#{{id}}-win-glass)">
      <rect x="94" y="112" width="168" height="300" fill="url(#{{id}}-win-sky)"/>
      <!-- Soft sunlit impressionist foliage clusters beyond glass -->
      <g filter="url(#{{id}}-foliage)" opacity="0.90">
        <circle cx="118" cy="368" r="34" fill="#A6C456"/><circle cx="164" cy="382" r="36" fill="#8FB246"/>
        <circle cx="222" cy="374" r="38" fill="#A8C658"/><circle cx="250" cy="336" r="28" fill="#C4DA6E"/>
        <circle cx="134" cy="322" r="26" fill="#C8DC72"/><circle cx="204" cy="326" r="30" fill="#D8E884"/>
        <circle cx="236" cy="272" r="26" fill="#DCE888"/><circle cx="116" cy="264" r="22" fill="#CCE07A"/>
        <circle cx="176" cy="396" r="32" fill="#739434"/><circle cx="242" cy="404" r="28" fill="#6B8C30"/>
      </g>
      <g fill="#F6FA9E" opacity="0.80">
        <circle cx="120" cy="348" r="7"/><circle cx="144" cy="362" r="6"/><circle cx="182" cy="356" r="8"/>
        <circle cx="216" cy="346" r="7"/><circle cx="240" cy="368" r="6"/><circle cx="158" cy="326" r="6"/>
      </g>
      <!-- Delicate trailing green garden ivy vines across upper left panes -->
      <g id="{{id}}-win-vines" stroke-linecap="round">
        <path d="M 142 114 C 132 146 112 178 106 218 C 102 246 118 274 114 316" fill="none" stroke="#5A7228" stroke-width="1.8"/>
        <path d="M 134 148 C 154 160 166 178 164 206 M 112 204 C 134 214 144 232 140 256" fill="none" stroke="#5A7228" stroke-width="1.4"/>
        ${vineLeaf(136, 128, 22, 9.5, -135, '#86AA3C')}
        ${vineLeaf(150, 146, 20, 8.5, 128, '#9EC04A')}
        ${vineLeaf(122, 162, 24, 10, -142, '#789E34')}
        ${vineLeaf(144, 178, 22, 9.5, 146, '#B0CF56')}
        ${vineLeaf(110, 198, 23, 9.5, -156, '#84A83A')}
        ${vineLeaf(132, 220, 22, 9.5, 138, '#9EC04A')}
        ${vineLeaf(114, 248, 21, 9, -148, '#7A9E34')}
        ${vineLeaf(136, 266, 20, 8.5, 152, '#B0CF56')}
        ${vineLeaf(116, 294, 20, 8.5, -152, '#86AA3C')}
        ${vineLeaf(178, 132, 18, 8, 144, '#B4D45C')}
        ${vineLeaf(214, 154, 19, 8.2, -136, '#9EC04A')}
      </g>

      <!-- Diagonal golden morning window reflections -->
      <polygon points="94,186 210,112 248,112 94,254" fill="url(#{{id}}-win-glint)"/>
      <polygon points="94,296 262,174 262,216 94,344" fill="url(#{{id}}-win-glint)" opacity="0.72"/>
      <rect x="94" y="112" width="168" height="300" fill="url(#{{id}}-tooth-a)" opacity="0.45"/>

      <!-- Crisp intersecting Gothic arched tracery & muntin lattice matching 10-Playroom.png -->
      <g fill="none" stroke-linecap="round">
        <!-- Intersecting pointed Gothic arch ribs -->
        <path d="M 96 206 C 110 156 138 128 178 114 C 218 128 246 156 260 206" stroke="${INK.warm}" stroke-width="5.6"/>
        <path d="M 96 206 C 110 156 138 128 178 114 C 218 128 246 156 260 206" stroke="#DF9E46" stroke-width="3.2"/>
        <path d="M 136 124 C 148 158 164 184 178 206 C 192 184 208 158 220 124" stroke="${INK.warm}" stroke-width="5.2"/>
        <path d="M 136 124 C 148 158 164 184 178 206 C 192 184 208 158 220 124" stroke="#DF9E46" stroke-width="2.8"/>
        <path d="M 96 206 C 118 166 144 148 178 142 C 212 148 238 166 260 206" stroke="${INK.warm}" stroke-width="4.8"/>
        <path d="M 96 206 C 118 166 144 148 178 142 C 212 148 238 166 260 206" stroke="#E4A44C" stroke-width="2.6"/>
        <!-- Vertical & horizontal muntin bars (3 cols × 3 lower rows matching board) -->
        <rect x="135" y="122" width="5.2" height="290" fill="url(#{{id}}-oak-v)" stroke="${INK.warm}" stroke-width="1.1"/>
        <rect x="175.4" y="114" width="5.2" height="298" fill="url(#{{id}}-oak-v)" stroke="${INK.warm}" stroke-width="1.1"/>
        <rect x="215.8" y="122" width="5.2" height="290" fill="url(#{{id}}-oak-v)" stroke="${INK.warm}" stroke-width="1.1"/>

        <rect x="94" y="204" width="168" height="5.4" fill="url(#{{id}}-oak-h)" stroke="${INK.warm}" stroke-width="1.1"/>
        <rect x="94" y="272" width="168" height="5.2" fill="url(#{{id}}-oak-h)" stroke="${INK.warm}" stroke-width="1.1"/>
        <rect x="94" y="340" width="168" height="5.2" fill="url(#{{id}}-oak-h)" stroke="${INK.warm}" stroke-width="1.1"/>
      </g>
    </g>

    <!-- Crisp inner window sash outline -->
    <path d="M 96 410 L 96 206 C 96 144 134 114 178 114 C 222 114 260 144 260 206 L 260 410 Z"
          fill="none" stroke="${INK.deep}" stroke-width="2.0"/>
    <!-- Highlight on right arch casing -->
    <path d="M 178 98 C 232 98 276 128 276 204 L 276 392" fill="none" stroke="#FCE8A8" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>

    <!-- Moulded honey-oak windowsill ledge at exact board y=410..432 -->
    <path d="M 70 410 L 288 410 L 286 418 L 72 418 Z" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M 72 417 L 286 417 L 284 431 C 284 432.5 282.5 433 280 433 L 78 433 C 74.5 433 73 432 73 430 Z"
          fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.0" stroke-linejoin="round"/>
    <path d="M 72 417 L 286 417 L 284 431 L 74 431 Z" fill="url(#{{id}}-wood-h)" opacity="0.48"/>
    <line x1="80" y1="413.5" x2="278" y2="413.5" stroke="#FFF4C8" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>
  </g>

  <!-- Upper-right honey-oak wall shelf (top edge y=288 matching 10-Playroom.png 286/290!) + 5 classic storybooks -->
  <g id="{{id}}-wall-shelf" stroke-linejoin="round">
    <!-- Cast shadows on wall below shelf and corbels -->
    <path d="M 686 312 L 938 312 L 936 326 L 692 326 Z" fill="#603310" opacity="0.22" filter="url(#{{id}}-soft)"/>
    <ellipse cx="722" cy="364" rx="18" ry="8" fill="#603310" opacity="0.20" filter="url(#{{id}}-soft)"/>
    <ellipse cx="894" cy="364" rx="18" ry="8" fill="#603310" opacity="0.20" filter="url(#{{id}}-soft)"/>

    <!-- Left carved scroll corbel bracket -->
    <path d="M 706 308 L 736 308 L 736 326 C 736 336 728 342 728 352 C 728 360 722 365 714 364 C 708 363 706 356 706 346 Z"
          fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.0"/>
    <path d="M 706 308 L 736 308 L 728 352 L 706 346 Z" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <path d="M 712 318 C 722 320 726 326 720 334 C 714 340 722 348 716 356" fill="none" stroke="#8C4E1B" stroke-width="1.4" stroke-linecap="round"/>

    <!-- Right carved scroll corbel bracket -->
    <path d="M 876 308 L 906 308 L 906 326 C 906 336 898 342 898 352 C 898 360 892 365 884 364 C 878 363 876 356 876 346 Z"
          fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.0"/>
    <path d="M 876 308 L 906 308 L 898 352 L 876 346 Z" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <path d="M 882 318 C 892 320 896 326 890 334 C 884 340 892 348 886 356" fill="none" stroke="#8C4E1B" stroke-width="1.4" stroke-linecap="round"/>

    <!-- Top bevelled shelf surface & thick front fascia (exact top y=288!) -->
    <path d="M 678 288 L 940 288 L 938 294 L 680 294 Z" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="1.7"/>
    <rect x="678" y="292" width="262" height="17" rx="3.5" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.05"/>
    <rect x="678" y="292" width="262" height="17" rx="3.5" fill="url(#{{id}}-wood-h)" opacity="0.52"/>
    <line x1="686" y1="295.5" x2="932" y2="295.5" stroke="#FFF4C8" stroke-width="1.7" stroke-linecap="round" opacity="0.82"/>

    <!-- Five rich textured leather-bound classic storybooks on right side of shelf (x=818..932) -->
    <g id="{{id}}-shelf-books" transform="translate(8, 0)">
      <!-- Book 1: Leaning olive-green primer -->
      <g transform="rotate(8 820 288)">
        <rect x="810" y="218" width="18" height="70" rx="2.5" fill="url(#{{id}}-bk-olive)" stroke="${INK.deep}" stroke-width="1.8"/>
        <rect x="810" y="218" width="18" height="70" rx="2.5" fill="url(#{{id}}-tooth-a)" opacity="0.55"/>
        <line x1="812" y1="229" x2="826" y2="229" stroke="#F8DE8C" stroke-width="1.6"/>
        <line x1="812" y1="276" x2="826" y2="276" stroke="#F8DE8C" stroke-width="1.6"/>
      </g>
      <!-- Book 2: Sage-green storybook -->
      <rect x="832" y="212" width="20" height="76" rx="2.5" fill="url(#{{id}}-bk-sage)" stroke="${INK.deep}" stroke-width="1.85"/>
      <rect x="832" y="212" width="20" height="76" rx="2.5" fill="url(#{{id}}-tooth-a)" opacity="0.55"/>
      <line x1="834" y1="224" x2="850" y2="224" stroke="#F6DC88" stroke-width="1.6"/>
      <line x1="834" y1="274" x2="850" y2="274" stroke="#F6DC88" stroke-width="1.6"/>
      <!-- Book 3: Slate-blue tall storybook -->
      <rect x="852" y="198" width="24" height="90" rx="3" fill="url(#{{id}}-bk-blue)" stroke="${INK.deep}" stroke-width="1.9"/>
      <rect x="852" y="198" width="24" height="90" rx="3" fill="url(#{{id}}-tooth-a)" opacity="0.55"/>
      <line x1="855" y1="212" x2="873" y2="212" stroke="#F8E092" stroke-width="1.7"/>
      <line x1="855" y1="274" x2="873" y2="274" stroke="#F8E092" stroke-width="1.7"/>
      <circle cx="864" cy="242" r="2.6" fill="#F8E092" opacity="0.86"/>
      <!-- Book 4: Crimson-red tall storybook -->
      <rect x="876" y="192" width="26" height="96" rx="3" fill="url(#{{id}}-bk-red)" stroke="${INK.deep}" stroke-width="1.9"/>
      <rect x="876" y="192" width="26" height="96" rx="3" fill="url(#{{id}}-tooth-a)" opacity="0.55"/>
      <line x1="879" y1="208" x2="899" y2="208" stroke="#FCE498" stroke-width="1.8"/>
      <line x1="879" y1="213" x2="899" y2="213" stroke="#FCE498" stroke-width="1.2"/>
      <line x1="879" y1="274" x2="899" y2="274" stroke="#FCE498" stroke-width="1.8"/>
      <!-- Book 5: Terracotta-orange storybook -->
      <rect x="902" y="200" width="22" height="88" rx="3" fill="url(#{{id}}-bk-rust)" stroke="${INK.deep}" stroke-width="1.9"/>
      <rect x="902" y="200" width="22" height="88" rx="3" fill="url(#{{id}}-tooth-a)" opacity="0.55"/>
      <line x1="905" y1="214" x2="921" y2="214" stroke="#FCE498" stroke-width="1.7"/>
      <line x1="905" y1="274" x2="921" y2="274" stroke="#FCE498" stroke-width="1.7"/>
      <rect x="908" y="232" width="10" height="16" rx="1.5" fill="none" stroke="#FCE498" stroke-width="1.2" opacity="0.78"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 2. CARVED HONEY-OAK FRAME OVERLAY (Central star medallion, corner scrolls, rx=44 spandrels)
 * ============================================================================ */

const playroomShellOverlay: SvgAssetDef = {
  id: 'playroom-shell-overlay',
  name: 'Playroom oak arch frame',
  ariaLabel: 'Carved honey-oak storybook playroom frame with central golden star medallion, sculpted corner leaf scrolls, fluted pilasters, woodgrain, and seamless floor spandrels',
  viewBox: ROOM_VIEWBOX,
  group: 'room-support',
  body: `
  <defs>
    ${woodGrainDefs('{{id}}', 1005, '#824618', '#FFF2C0')}
    <filter id="{{id}}-shadow-blur" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="5.0"/>
    </filter>
    <filter id="{{id}}-inner-soft" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>

    <clipPath id="{{id}}-spandrel-l">
      <path d="M 45.5 716 A 42.5 42.5 0 0 0 88 758.5 L 94 758.5 L 94 762 L 45.5 762 Z"/>
    </clipPath>
    <clipPath id="{{id}}-spandrel-r">
      <path d="M 912 758.5 A 42.5 42.5 0 0 0 954.5 716 L 954.5 762 L 906 762 L 906 758.5 Z"/>
    </clipPath>

    <linearGradient id="{{id}}-spandrel-l-fill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9A6434"/><stop offset="100%" stop-color="#764720"/>
    </linearGradient>
    <linearGradient id="{{id}}-spandrel-r-fill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B07740"/><stop offset="100%" stop-color="#845125"/>
    </linearGradient>

    <linearGradient id="{{id}}-crown" x1="0.14" y1="0" x2="0.86" y2="1">
      <stop offset="0%" stop-color="#EEA84A"/>
      <stop offset="28%" stop-color="#FCCC70"/>
      <stop offset="64%" stop-color="#DC9238"/>
      <stop offset="100%" stop-color="#B46C20"/>
    </linearGradient>
    <linearGradient id="{{id}}-pilaster-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#AE671E"/><stop offset="30%" stop-color="#E0973C"/>
      <stop offset="68%" stop-color="#F8C86E"/><stop offset="92%" stop-color="#CC822C"/><stop offset="100%" stop-color="#8C4F18"/>
    </linearGradient>
    <linearGradient id="{{id}}-pilaster-r" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8E5019"/><stop offset="24%" stop-color="#D89036"/>
      <stop offset="62%" stop-color="#FCCC74"/><stop offset="86%" stop-color="#E29B40"/><stop offset="100%" stop-color="#A8641E"/>
    </linearGradient>
    <linearGradient id="{{id}}-flute" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8F501A" stop-opacity="0.52"/>
      <stop offset="50%" stop-color="#C27E2E" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FCE298" stop-opacity="0.46"/>
    </linearGradient>
    <linearGradient id="{{id}}-collar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEE8A2"/><stop offset="38%" stop-color="#EAA648"/>
      <stop offset="76%" stop-color="#BC7424"/><stop offset="100%" stop-color="#844A16"/>
    </linearGradient>
    <linearGradient id="{{id}}-sill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDE294"/><stop offset="28%" stop-color="#E8A64A"/>
      <stop offset="72%" stop-color="#CC842E"/><stop offset="100%" stop-color="#92541A"/>
    </linearGradient>
    <linearGradient id="{{id}}-petal" x1="0.1" y1="0" x2="0.55" y2="1">
      <stop offset="0%" stop-color="#FEE8A4"/><stop offset="44%" stop-color="#EAA84C"/>
      <stop offset="82%" stop-color="#CA822E"/><stop offset="100%" stop-color="#A6621C"/>
    </linearGradient>
    <linearGradient id="{{id}}-hollow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8A4E1A" stop-opacity="0.58"/>
      <stop offset="60%" stop-color="#B8762A" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#D8943E" stop-opacity="0.12"/>
    </linearGradient>
    <radialGradient id="{{id}}-medallion-bg" cx="44%" cy="38%" r="62%">
      <stop offset="0%" stop-color="#BA7424"/><stop offset="68%" stop-color="#8E5016"/><stop offset="100%" stop-color="#6B380E"/>
    </radialGradient>
    <radialGradient id="{{id}}-star-gold" cx="38%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFF7B4"/><stop offset="48%" stop-color="#F8CE48"/><stop offset="88%" stop-color="#CE8C1E"/><stop offset="100%" stop-color="#965D10"/>
    </radialGradient>
    <linearGradient id="{{id}}-arch-sh" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#321808" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#45240E" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#45240E" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-side-sh-l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#321808" stop-opacity="0.38"/><stop offset="100%" stop-color="#321808" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="{{id}}-side-sh-r" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0%" stop-color="#321808" stop-opacity="0.38"/><stop offset="100%" stop-color="#321808" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Seamless rx=44 bottom oak spandrel patches + inner recess shadows -->
  <g id="{{id}}-shadows">
    <g clip-path="url(#{{id}}-spandrel-l)">
      <rect x="45" y="714" width="50" height="49" fill="url(#{{id}}-spandrel-l-fill)"/>
      <line x1="45" y1="744" x2="95" y2="744" stroke="#5A3215" stroke-width="1.6" opacity="0.82"/>
    </g>
    <g clip-path="url(#{{id}}-spandrel-r)">
      <rect x="905" y="714" width="50" height="49" fill="url(#{{id}}-spandrel-r-fill)"/>
      <line x1="905" y1="744" x2="955" y2="744" stroke="#5A3215" stroke-width="1.6" opacity="0.82"/>
    </g>
    <path d="M 53 176 C 58 130 96 98 164 84 C 244 72 360 70 442 74 C 468 78 486 88 500 92 C 514 88 532 78 558 74 C 640 70 756 72 836 84 C 904 98 942 130 947 176 L 932 186 C 926 142 892 114 830 100 C 752 88 640 86 558 90 C 534 94 514 102 500 106 C 486 102 466 94 442 90 C 360 86 248 88 170 100 C 108 114 74 142 68 186 Z"
          fill="url(#{{id}}-arch-sh)" filter="url(#{{id}}-shadow-blur)"/>
    <rect x="53" y="168" width="18" height="588" fill="url(#{{id}}-side-sh-l)" filter="url(#{{id}}-inner-soft)"/>
    <rect x="929" y="168" width="18" height="588" fill="url(#{{id}}-side-sh-r)" filter="url(#{{id}}-inner-soft)"/>
    <rect x="54" y="746" width="892" height="11" fill="#32180A" opacity="0.24" filter="url(#{{id}}-inner-soft)"/>
  </g>

  <!-- Sculpted honey-oak structure -->
  <g id="{{id}}-structure">
    <path d="M 20 172 L 55 172 L 55 712 L 20 712 Z" fill="url(#{{id}}-pilaster-l)"/>
    <path d="M 20 172 L 55 172 L 55 712 L 20 712 Z" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <path d="M 945 172 L 980 172 L 980 712 L 945 712 Z" fill="url(#{{id}}-pilaster-r)"/>
    <path d="M 945 172 L 980 172 L 980 712 L 945 712 Z" fill="url(#{{id}}-wood-v)" opacity="0.46"/>
    <rect x="30" y="188" width="14" height="506" rx="6" fill="url(#{{id}}-flute)"/>
    <rect x="956" y="188" width="14" height="506" rx="6" fill="url(#{{id}}-flute)"/>

    <!-- Bowed playroom crown arch with rounded circular medallion crest matching 10-Playroom.png -->
    <path d="M 18 172 L 18 84 C 18 54 34 44 54 44 C 70 44 82 52 94 58 C 166 36 278 30 432 32 C 454 20 476 12 500 12 C 524 12 546 20 568 32 C 722 30 834 36 906 58 C 918 52 930 44 946 44 C 966 44 982 54 982 84 L 982 172 L 945 172 C 942 128 908 98 842 84 C 758 70 642 68 558 72 C 534 78 518 89 500 91 C 482 89 466 78 442 72 C 358 68 242 70 158 84 C 92 98 58 128 55 172 Z"
          fill="url(#{{id}}-crown)"/>
    <path d="M 18 172 L 18 84 C 18 54 34 44 54 44 C 70 44 82 52 94 58 C 166 36 278 30 432 32 C 454 20 476 12 500 12 C 524 12 546 20 568 32 C 722 30 834 36 906 58 C 918 52 930 44 946 44 C 966 44 982 54 982 84 L 982 172 L 945 172 C 942 128 908 98 842 84 C 758 70 642 68 558 72 C 534 78 518 89 500 91 C 482 89 466 78 442 72 C 358 68 242 70 158 84 C 92 98 58 128 55 172 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.50"/>

    <!-- Bottom floor-frame sill & corner plinths -->
    <rect x="14" y="754" width="972" height="26" rx="6" fill="url(#{{id}}-sill)"/>
    <rect x="14" y="754" width="972" height="26" rx="6" fill="url(#{{id}}-wood-h)" opacity="0.50"/>
    <path d="M 18 716 L 56 716 L 58 756 C 58 758.5 56.2 760 53.8 760 L 18 760 C 15.8 760 14 758.5 14 756 Z" fill="url(#{{id}}-pilaster-l)"/>
    <path d="M 944 716 L 982 716 L 986 756 C 986 758.5 984.2 760 982 760 L 946.2 760 C 943.8 760 942 758.5 942 756 Z" fill="url(#{{id}}-pilaster-r)"/>
  </g>

  <!-- Flowing hand-drawn woodgrain & sunlit catchlights -->
  <g id="{{id}}-woodgrain" fill="none" stroke-linecap="round">
    <g stroke="#854818" opacity="0.48">
      <path d="M 102 60 C 190 42 312 36 426 40 M 116 68 C 214 52 330 46 436 52 M 138 76 C 236 62 348 58 442 64" stroke-width="1.25"/>
      <path d="M 574 40 C 688 36 810 42 898 60 M 564 52 C 670 46 786 52 884 68 M 558 64 C 652 58 764 62 862 76" stroke-width="1.25"/>
      <path d="M 24 188 C 25 338 23 512 25 696 M 49 188 C 48 344 50 518 49 696" stroke-width="1.05"/>
      <path d="M 951 188 C 952 344 950 518 951 696 M 976 188 C 975 338 977 512 975 696" stroke-width="1.05"/>
      <path d="M 24 764 C 190 762 370 766 530 763 C 700 761 848 765 976 763 M 28 772 C 220 774 430 770 640 773 C 790 775 896 771 972 773" stroke-width="1.2"/>
    </g>
    <g stroke="#FFF4C8" opacity="0.78">
      <path d="M 568 35 C 660 34 756 38 848 48 M 152 48 C 244 38 340 34 432 35" stroke-width="1.9"/>
      <path d="M 46 196 L 46 440 M 46 488 L 46 686 M 972 196 L 972 454 M 972 496 L 972 686" stroke-width="1.7"/>
      <path d="M 66 757.5 L 336 757.5 M 378 757.5 L 692 757.5 M 730 757.5 L 934 757.5" stroke-width="2.0"/>
    </g>
  </g>

  <!-- Moulding collars & crisp sepia outline trim -->
  <g id="{{id}}-trim">
    <path d="M 98 64 C 172 44 282 38 432 40 M 568 40 C 718 38 828 44 902 64" fill="none" stroke="#8C4F1C" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M 50 164 C 54 126 88 94 156 80 C 240 66 356 64 442 67 M 558 67 C 644 64 760 66 844 80 C 912 94 946 126 950 164" fill="none" stroke="#854A1B" stroke-width="1.35" stroke-linecap="round"/>
    <rect x="30" y="188" width="14" height="506" rx="6" fill="none" stroke="#854B1C" stroke-width="1.25"/>
    <rect x="956" y="188" width="14" height="506" rx="6" fill="none" stroke="#854B1C" stroke-width="1.25"/>

    <rect x="12" y="164" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>
    <rect x="17" y="175" width="41" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
    <rect x="937" y="164" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>
    <rect x="942" y="175" width="41" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
    <rect x="16" y="698" width="44" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
    <rect x="12" y="704" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>
    <rect x="940" y="698" width="44" height="6" rx="2.8" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.5"/>
    <rect x="937" y="704" width="51" height="11" rx="5" fill="url(#{{id}}-collar)" stroke="${INK.warm}" stroke-width="1.85"/>

    <path d="M 18 164 L 18 84 C 18 54 34 44 54 44 C 70 44 82 52 94 58 C 166 36 278 30 432 32 C 454 20 476 12 500 12 C 524 12 546 20 568 32 C 722 30 834 36 906 58 C 918 52 930 44 946 44 C 966 44 982 54 982 84 L 982 164" fill="none" stroke="${INK.warm}" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M 55 164 C 58 128 92 98 158 84 C 242 70 358 68 442 72 C 466 78 482 89 500 91 C 518 89 534 78 558 72 C 642 68 758 70 842 84 C 908 98 942 128 945 164" fill="none" stroke="${INK.warm}" stroke-width="2.05" stroke-linejoin="round"/>
    <path d="M 20 181 L 20 698 M 55 181 L 55 698 M 945 181 L 945 698 M 980 181 L 980 698" fill="none" stroke="${INK.warm}" stroke-width="2.05"/>
    <rect x="14" y="754" width="972" height="26" rx="6" fill="none" stroke="${INK.warm}" stroke-width="2.1"/>
    <path d="M 18 715 L 14 756 C 14 758.5 15.8 760 18 760 L 53.8 760 C 56.2 760 58 758.5 58 756 L 56 715" fill="none" stroke="${INK.warm}" stroke-width="2.0" stroke-linejoin="round"/>
    <path d="M 944 715 L 942 756 C 942 758.5 943.8 760 946.2 760 L 982 760 C 984.2 760 986 758.5 986 756 L 982 715" fill="none" stroke="${INK.warm}" stroke-width="2.0" stroke-linejoin="round"/>
  </g>

  <!-- Central circular carved star medallion & corner botanical scrolls -->
  <g id="{{id}}-carvings">
    <g id="{{id}}-star-crest">
      <circle cx="500" cy="52" r="33" fill="url(#{{id}}-collar)" stroke="${INK.deep}" stroke-width="2.0"/>
      <circle cx="500" cy="52" r="27" fill="url(#{{id}}-medallion-bg)" stroke="${INK.warm}" stroke-width="1.6"/>
      <path d="${starPath(500, 52, 21, 9.2)}" fill="url(#{{id}}-star-gold)" stroke="${INK.deep}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M 493 46 L 500 35 L 504 44" fill="none" stroke="#FFFCE0" stroke-width="1.3" stroke-linecap="round" opacity="0.82"/>
      <!-- Flanking decorative carved curls -->
      <path d="M 464 52 C 452 44 442 48 440 58 M 536 52 C 548 44 558 48 560 58" fill="none" stroke="#85481A" stroke-width="1.8" stroke-linecap="round"/>
    </g>

    <g id="{{id}}-scroll-l">
      <path d="M 24 152 C 22 110 26 74 42 52 C 58 47 82 56 102 72 C 77 94 58 120 48 156 Z" fill="url(#{{id}}-hollow)"/>
      <path d="M 32 104 C 24 82 28 58 46 50 C 58 50 60 70 46 94 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 44 108 C 50 84 66 64 90 62 C 98 68 86 86 58 108 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 48 126 C 60 104 82 86 102 83 C 100 92 80 108 54 130 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 26 154 C 24 134 30 112 44 104 C 50 118 46 138 36 156 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
    </g>
    <g id="{{id}}-scroll-r">
      <path d="M 976 152 C 978 110 974 74 958 52 C 942 47 918 56 898 72 C 923 94 942 120 952 156 Z" fill="url(#{{id}}-hollow)"/>
      <path d="M 968 104 C 976 82 972 58 954 50 C 942 50 940 70 954 94 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 956 108 C 950 84 934 64 910 62 C 902 68 914 86 942 108 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 952 126 C 940 104 918 86 898 83 C 900 92 920 108 946 130 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M 974 154 C 976 134 970 112 956 104 C 950 118 954 138 964 156 Z" fill="url(#{{id}}-petal)" stroke="#7A441A" stroke-width="1.3" stroke-linejoin="round"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 3. SUPPORTING WALLS, FLOOR, BUNTING, RUGS & BLOCK CASTLE
 * ============================================================================ */

function buildPlayroomWall(p: string, tone: 'mustard' | 'butter'): string {
  const isMustard = tone === 'mustard';
  const stops = isMustard
    ? ['#F9CE5E', '#E8AE38', '#D18F20', '#B67214']
    : ['#FBDA72', '#EEB946', '#D89A2A', '#BE7E18'];
  const seam = isMustard ? '#9E6212' : '#AC6F18';
  const plankXs = isMustard
    ? [78, 156, 234, 312, 390, 468, 546, 624, 702, 780, 858]
    : [68, 136, 204, 272, 340, 408, 476, 544, 612, 680, 748, 816];
  const seams = plankXs
    .map(
      (x) =>
        `<line x1="${x}" y1="0" x2="${x}" y2="520" stroke="${seam}" stroke-width="1.15" opacity="0.20"/><line x1="${x + 1.4}" y1="0" x2="${x + 1.4}" y2="520" stroke="#FFF2B4" stroke-width="0.9" opacity="0.18"/>`,
    )
    .join('');

  return `
  <defs>
    ${paperToothDefs(p, '#9A5B0E', '#FFF4BE', isMustard ? 1011 : 1012, 0.22, 0.25)}
    <filter id="${p}-sun-soft" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="10.5"/>
    </filter>
    <radialGradient id="${p}-base" cx="56%" cy="42%" r="76%">
      <stop offset="0%" stop-color="${stops[0]}"/>
      <stop offset="44%" stop-color="${stops[1]}"/>
      <stop offset="78%" stop-color="${stops[2]}"/>
      <stop offset="100%" stop-color="${stops[3]}"/>
    </radialGradient>
    <radialGradient id="${p}-wash-warm" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFECA4" stop-opacity="0.34"/>
      <stop offset="60%" stop-color="#FAD46E" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#E8AE38" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-wash-deep" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#B0680E" stop-opacity="0.28"/>
      <stop offset="62%" stop-color="#C67C18" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#DC9428" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-beam" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF9D6" stop-opacity="${isMustard ? '0.52' : '0.58'}"/>
      <stop offset="56%" stop-color="#FFEA9C" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFE080" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${p}-top-vig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8A4B0C" stop-opacity="0.28"/>
      <stop offset="32%" stop-color="#A66214" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#D49428" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g id="${p}-surface">
    <rect x="0" y="0" width="872" height="520" fill="url(#${p}-base)"/>
    <ellipse cx="410" cy="210" rx="260" ry="155" fill="url(#${p}-wash-warm)"/>
    <ellipse cx="700" cy="180" rx="200" ry="135" fill="url(#${p}-wash-warm)"/>
    <ellipse cx="220" cy="360" rx="210" ry="135" fill="url(#${p}-wash-deep)"/>
    <ellipse cx="640" cy="400" rx="220" ry="120" fill="url(#${p}-wash-deep)"/>
    <!-- Subtle vertical painted wood-panel wainscoting seams -->
    <g id="${p}-panel-seams">${seams}</g>
    <!-- Soft diffused golden morning sunbeams from upper right matching 10-Playroom.png -->
    <g filter="url(#${p}-sun-soft)">
      <polygon points="656,0 792,0 448,476 312,476" fill="url(#${p}-beam)"/>
      <polygon points="784,126 872,56 872,188 616,476 508,476" fill="url(#${p}-beam)" opacity="0.86"/>
    </g>
    <rect x="0" y="0" width="872" height="520" fill="url(#${p}-tooth-a)"/>
    <rect x="0" y="0" width="872" height="520" fill="url(#${p}-tooth-b)"/>
    <rect x="0" y="0" width="872" height="150" fill="url(#${p}-top-vig)"/>
  </g>`;
}

const playroomWallMustard: SvgAssetDef = {
  id: 'playroom-wall-mustard',
  name: 'Mustard timber wash',
  ariaLabel: 'Warm mottled mustard-gold playroom wall with painted wood-panel grooves, cold-press tooth, and slanted morning sunbeams',
  viewBox: '0 0 872 520',
  group: 'room-support',
  body: buildPlayroomWall('{{id}}', 'mustard'),
};

const playroomWallButter: SvgAssetDef = {
  id: 'playroom-wall-butter',
  name: 'Honey buttercream wall',
  ariaLabel: 'Bright sunlit honey-buttercream panelled playroom wall with warm ochre beadboard and morning sunbeams',
  viewBox: '0 0 872 520',
  group: 'room-support',
  body: buildPlayroomWall('{{id}}', 'butter'),
};

function buildPlayroomFloor(p: string): string {
  const rng = makeRng(1015);
  const tones = ['#B87E46', '#A86F3C', '#C48A50', '#9E6636', '#BC824A', '#B07640'];
  const ys = [30, 48, 68, 92, 120, 152, 188, 206];
  const elems: string[] = [];

  for (let r = 0; r < ys.length - 1; r++) {
    const y0 = ys[r]!;
    const y1 = ys[r + 1]!;
    const joints: number[] = [0];
    let cx = 118 + ((r * 149) % 190);
    while (cx < 810) {
      joints.push(cx);
      cx += 210 + Math.round(rng() * 145);
    }
    joints.push(872);

    for (let j = 0; j < joints.length - 1; j++) {
      const x0 = joints[j]!;
      const x1 = joints[j + 1]!;
      const slant0 = ((x0 - 436) / 436) * (y1 - y0) * 0.34;
      const slant1 = ((x1 - 436) / 436) * (y1 - y0) * 0.34;
      const bx0 = j === 0 ? 0 : x0 + slant0;
      const bx1 = j === joints.length - 2 ? 872 : x1 + slant1;
      const fill = tones[(r * 3 + j + Math.floor(rng() * 2)) % tones.length]!;
      elems.push(
        `<polygon points="${f1(x0)},${y0} ${f1(x1)},${y0} ${f1(bx1)},${y1} ${f1(bx0)},${y1}" fill="${fill}"/>`,
      );
      const midY = y0 + (y1 - y0) * 0.48;
      const mx = (x0 + x1) * 0.5;
      elems.push(
        `<path d="M${f1(x0 + 6)} ${f1(midY)} Q${f1(mx)} ${f1(midY + (rng() - 0.5) * 2.4)} ${f1(x1 - 6)} ${f1(midY)}" fill="none" stroke="#6B3A18" stroke-width="0.95" opacity="0.34"/>`,
      );
      if (j > 0) {
        elems.push(`<line x1="${f1(x0)}" y1="${y0}" x2="${f1(bx0)}" y2="${y1}" stroke="#5C3114" stroke-width="1.35" opacity="0.64"/>`);
      }
    }
    elems.push(
      `<line x1="0" y1="${y1}" x2="872" y2="${y1}" stroke="#5C3114" stroke-width="${r >= 3 ? 1.55 : 1.25}" opacity="0.66"/>`,
      `<line x1="0" y1="${y0 + 1.4}" x2="872" y2="${y0 + 1.4}" stroke="#F6DAA0" stroke-width="0.9" opacity="0.26"/>`,
    );
  }

  return `
  <defs>
    ${woodGrainDefs(p, 1016, '#6B3A16', '#FCE2A8')}
    ${paperToothDefs(p, '#6B3A16', '#FCE2A8', 1017, 0.16, 0.14)}
    <linearGradient id="${p}-wall-ao" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#381A08" stop-opacity="0.44"/>
      <stop offset="40%" stop-color="#4A240E" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#4A240E" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${p}-sun" cx="64%" cy="56%" r="54%">
      <stop offset="0%" stop-color="#FFF0B4" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FFF0B4" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-side-vig" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3B1A08" stop-opacity="0.32"/>
      <stop offset="12%" stop-color="#3B1A08" stop-opacity="0"/>
      <stop offset="88%" stop-color="#3B1A08" stop-opacity="0"/>
      <stop offset="100%" stop-color="#3B1A08" stop-opacity="0.28"/>
    </linearGradient>
  </defs>
  <g id="${p}-floor">
    <rect x="0" y="0" width="872" height="30" fill="#8C592C"/>
    ${elems.join('\n    ')}
    <rect x="0" y="30" width="872" height="176" fill="url(#${p}-wood-h)" opacity="0.46"/>
    <rect x="0" y="30" width="872" height="176" fill="url(#${p}-tooth-a)" opacity="0.60"/>
    <rect x="0" y="30" width="872" height="44" fill="url(#${p}-wall-ao)"/>
    <rect x="0" y="30" width="872" height="176" fill="url(#${p}-sun)"/>
    <rect x="0" y="30" width="872" height="176" fill="url(#${p}-side-vig)"/>
  </g>`;
}

const playroomFloorOak: SvgAssetDef = {
  id: 'playroom-floor-oak',
  name: 'Warm oak playroom floorboards',
  ariaLabel: 'Warm toasted honey-oak receding playroom floorboards with coloured-pencil woodgrain',
  viewBox: '0 0 872 206',
  group: 'room-support',
  body: buildPlayroomFloor('{{id}}'),
};

const playroomBuntingPrimary: SvgAssetDef = {
  id: 'playroom-bunting-primary',
  name: 'Festive fabric bunting',
  ariaLabel: 'Draped hemp twine string of six stitched cotton pennant flags in slate blue, warm cream, crimson red, and sunflower yellow',
  viewBox: '0 0 436 128',
  group: 'room-support',
  body: `
  <defs>
    ${paperToothDefs('{{id}}', '#5C3A1E', '#FFFDF4', 1021, 0.16, 0.22)}
    <filter id="{{id}}-sh" x="-12%" y="-18%" width="124%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <linearGradient id="{{id}}-blue" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#6B8EBF"/><stop offset="56%" stop-color="#4A6B9B"/><stop offset="100%" stop-color="#354F78"/>
    </linearGradient>
    <linearGradient id="{{id}}-cream" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FFFBF0"/><stop offset="58%" stop-color="#F2E2C2"/><stop offset="100%" stop-color="#DBC49A"/>
    </linearGradient>
    <linearGradient id="{{id}}-red" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#E45A4C"/><stop offset="56%" stop-color="#C43A30"/><stop offset="100%" stop-color="#962420"/>
    </linearGradient>
    <linearGradient id="{{id}}-gold" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FDE266"/><stop offset="56%" stop-color="#F2BF34"/><stop offset="100%" stop-color="#CF921E"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-pennants" stroke-linejoin="round">
    <!-- Soft cast shadow on mustard wall -->
    <g fill="#5C320E" opacity="0.22" filter="url(#{{id}}-sh)" transform="translate(3,6)">
      <polygon points="18,16 86,44 26,96"/>
      <polygon points="86,44 156,58 112,118"/>
      <polygon points="156,58 228,60 194,122"/>
      <polygon points="228,60 300,52 284,118"/>
      <polygon points="300,52 368,34 364,104"/>
      <polygon points="368,34 424,8 424,78"/>
    </g>

    <!-- 6 textured cotton pennant triangles matching 10-Playroom.png exact drape & order -->
    <polygon points="18,16 86,44 26,96" fill="url(#{{id}}-blue)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="86,44 156,58 112,118" fill="url(#{{id}}-cream)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="156,58 228,60 194,122" fill="url(#{{id}}-red)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="228,60 300,52 284,118" fill="url(#{{id}}-gold)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="300,52 368,34 364,104" fill="url(#{{id}}-blue)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="368,34 424,8 424,78" fill="url(#{{id}}-red)" stroke="${INK.deep}" stroke-width="1.95"/>

    <!-- Cotton weave tooth overlay across all 6 pennants -->
    <g fill="url(#{{id}}-tooth-a)" opacity="0.72">
      <polygon points="18,16 86,44 26,96"/><polygon points="86,44 156,58 112,118"/>
      <polygon points="156,58 228,60 194,122"/><polygon points="228,60 300,52 284,118"/>
      <polygon points="300,52 368,34 364,104"/><polygon points="368,34 424,8 424,78"/>
    </g>

    <!-- Delicate hand-stitched hem lines -->
    <path d="M 24 23 L 30 86 M 92 48 L 114 108 M 162 62 L 194 112 M 234 63 L 281 108 M 306 55 L 360 95 M 374 37 L 418 71"
          fill="none" stroke="#FFF9E6" stroke-width="1.05" stroke-dasharray="3.2 3.2" opacity="0.54"/>

    <!-- Braided hemp twine string -->
    <path d="M 4 8 Q 214 96 432 4" fill="none" stroke="${INK.deep}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 4 8 Q 214 96 432 4" fill="none" stroke="#D2A264" stroke-width="1.4" stroke-linecap="round"/>
  </g>`,
};

function buildFringeTassels(leftTopX: number, leftBotX: number, rightTopX: number, rightBotX: number, topY: number, botY: number): string {
  const lines: string[] = [];
  const count = 13;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const y = topY + (botY - topY) * t;
    const lx = leftTopX + (leftBotX - leftTopX) * t;
    const rx = rightTopX + (rightBotX - rightTopX) * t;
    const len = 18 + (i % 3) * 2.2;
    lines.push(
      `<line x1="${f1(lx)}" y1="${f1(y)}" x2="${f1(lx - len)}" y2="${f1(y + 1.2)}" stroke="#8A6440" stroke-width="4.2" stroke-linecap="round"/>`,
      `<line x1="${f1(lx)}" y1="${f1(y)}" x2="${f1(lx - len)}" y2="${f1(y + 1.2)}" stroke="#F5E6C8" stroke-width="2.4" stroke-linecap="round"/>`,
      `<line x1="${f1(rx)}" y1="${f1(y)}" x2="${f1(rx + len)}" y2="${f1(y + 1.2)}" stroke="#8A6440" stroke-width="4.2" stroke-linecap="round"/>`,
      `<line x1="${f1(rx)}" y1="${f1(y)}" x2="${f1(rx + len)}" y2="${f1(y + 1.2)}" stroke="#F5E6C8" stroke-width="2.4" stroke-linecap="round"/>`,
    );
  }
  return lines.join('');
}

function buildStripedRug(p: string): string {
  const topY = 12;
  const botY = 118;
  const topL = 82;
  const topR = 774;
  const botL = 32;
  const botR = 824;

  const palette = [
    '#F5E8CE', '#D25C48', '#F4E6CB', '#7B8CA4', '#F5E8CE', '#E5B052', '#F4E6CB', '#D25C48',
    '#F5E8CE', '#7B8CA4', '#F4E6CB', '#E5B052', '#F5E8CE', '#D25C48', '#F4E6CB', '#7B8CA4',
    '#F5E8CE', '#E5B052', '#F4E6CB', '#D25C48', '#F5E8CE', '#7B8CA4', '#F4E6CB', '#E5B052',
    '#F5E8CE', '#D25C48', '#F4E6CB',
  ];
  const weights = [
    0.7, 1.0, 0.55, 0.85, 0.55, 1.05, 0.6, 1.05,
    0.6, 0.85, 0.6, 1.05, 0.6, 1.05, 0.6, 0.85,
    0.6, 1.05, 0.6, 1.05, 0.6, 0.85, 0.6, 1.0,
    0.55, 0.95, 0.7,
  ];
  const totalW = weights.reduce((a, b) => a + b, 0);
  const stripes: string[] = [];
  let acc = 0;
  for (let i = 0; i < palette.length; i++) {
    const u0 = acc / totalW;
    acc += weights[i]!;
    const u1 = acc / totalW;
    const x00 = topL + (topR - topL) * u0;
    const x10 = topL + (topR - topL) * u1;
    const x11 = botL + (botR - botL) * u1;
    const x01 = botL + (botR - botL) * u0;
    stripes.push(
      `<polygon points="${f1(x00)},${topY} ${f1(x10)},${topY} ${f1(x11)},${botY} ${f1(x01)},${botY}" fill="${palette[i]}"/>`,
    );
  }
  const weft: string[] = [];
  for (let y = 20; y < botY; y += 8) {
    weft.push(`<line x1="28" y1="${y}" x2="828" y2="${y}" stroke="#6E4424" stroke-width="0.85" stroke-dasharray="5 3" opacity="0.22"/>`);
  }

  return `
  <defs>
    ${paperToothDefs(p, '#783B24', '#FFF9EC', 1025, 0.24, 0.28)}
    <filter id="${p}-sh" x="-8%" y="-30%" width="116%" height="160%">
      <feGaussianBlur stdDeviation="3.8"/>
    </filter>
    <clipPath id="${p}-clip">
      <polygon points="${topL},${topY} ${topR},${topY} ${botR},${botY} ${botL},${botY}"/>
    </clipPath>
    <linearGradient id="${p}-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A2412" stop-opacity="0.18"/>
      <stop offset="32%" stop-color="#FFF5D4" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#4A2412" stop-opacity="0.14"/>
    </linearGradient>
  </defs>
  <g id="${p}-rug">
    <polygon points="80,17 778,17 830,124 26,124" fill="#321608" opacity="0.28" filter="url(#${p}-sh)"/>
    <g id="${p}-fringe">${buildFringeTassels(topL, botL, topR, botR, topY + 2, botY - 2)}</g>
    <polygon points="${topL},${topY + 3} ${topR},${topY + 3} ${botR},${botY + 3} ${botL},${botY + 3}" fill="#B88E6C" stroke="${INK.warm}" stroke-width="1.9" stroke-linejoin="round"/>
    <g clip-path="url(#${p}-clip)">
      ${stripes.join('')}
      ${weft.join('')}
      <rect x="20" y="8" width="820" height="114" fill="url(#${p}-tooth-a)"/>
      <rect x="20" y="8" width="820" height="114" fill="url(#${p}-tooth-b)"/>
      <rect x="20" y="8" width="820" height="114" fill="url(#${p}-shade)"/>
    </g>
    <polygon points="${topL},${topY} ${topR},${topY} ${botR},${botY} ${botL},${botY}" fill="none" stroke="${INK.warm}" stroke-width="2.1" stroke-linejoin="round"/>
  </g>`;
}

function buildCheckerRug(p: string): string {
  const rng = makeRng(1028);
  const topY = 10;
  const botY = 120;
  const topL = 82;
  const topR = 774;
  const botL = 32;
  const botR = 824;
  const cols = 9;
  const rows = 4;

  const reds = ['#CD4C42', '#C5463E', '#D55449'];
  const creams = ['#F8EBD2', '#F3E3C6', '#FCF0DA'];
  const cells: string[] = [];
  const rowTs = [0, 0.22, 0.46, 0.72, 1.0];

  for (let r = 0; r < rows; r++) {
    const t0 = rowTs[r]!;
    const t1 = rowTs[r + 1]!;
    const y0 = topY + (botY - topY) * t0;
    const y1 = topY + (botY - topY) * t1;
    const xl0 = topL + (botL - topL) * t0;
    const xr0 = topR + (botR - topR) * t0;
    const xl1 = topL + (botL - topL) * t1;
    const xr1 = topR + (botR - topR) * t1;
    for (let c = 0; c < cols; c++) {
      const u0 = c / cols;
      const u1 = (c + 1) / cols;
      const x00 = xl0 + (xr0 - xl0) * u0;
      const x10 = xl0 + (xr0 - xl0) * u1;
      const x11 = xl1 + (xr1 - xl1) * u1;
      const x01 = xl1 + (xr1 - xl1) * u0;
      const isRed = (r + c) % 2 === 0;
      const pick = Math.floor(rng() * 3);
      cells.push(
        `<polygon points="${f1(x00)},${f1(y0)} ${f1(x10)},${f1(y0)} ${f1(x11)},${f1(y1)} ${f1(x01)},${f1(y1)}" fill="${isRed ? reds[pick] : creams[pick]}"/>`,
      );
    }
  }
  const weft: string[] = [];
  for (let y = 16; y < botY; y += 6.5) {
    weft.push(
      `<line x1="28" y1="${f1(y)}" x2="828" y2="${f1(y)}" stroke="#6E3B22" stroke-width="0.95" stroke-dasharray="6 3" opacity="0.26"/>`,
      `<line x1="34" y1="${f1(y + 2.4)}" x2="822" y2="${f1(y + 2.4)}" stroke="#FFF6E2" stroke-width="0.85" stroke-dasharray="4 5" opacity="0.34"/>`,
    );
  }

  return `
  <defs>
    ${paperToothDefs(p, '#783424', '#FFF9EC', 1029, 0.25, 0.28)}
    <filter id="${p}-sh" x="-8%" y="-30%" width="116%" height="160%">
      <feGaussianBlur stdDeviation="3.8"/>
    </filter>
    <clipPath id="${p}-clip">
      <polygon points="${topL},${topY} ${topR},${topY} ${botR},${botY} ${botL},${botY}"/>
    </clipPath>
    <linearGradient id="${p}-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A2412" stop-opacity="0.18"/>
      <stop offset="32%" stop-color="#FFF5D4" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#4A2412" stop-opacity="0.14"/>
    </linearGradient>
  </defs>
  <g id="${p}-rug">
    <polygon points="80,16 778,16 830,126 26,126" fill="#321608" opacity="0.28" filter="url(#${p}-sh)"/>
    <g id="${p}-fringe">${buildFringeTassels(topL, botL, topR, botR, topY + 2, botY - 2)}</g>
    <polygon points="${topL},${topY + 3} ${topR},${topY + 3} ${botR},${botY + 3} ${botL},${botY + 3}" fill="#BA8874" stroke="${INK.warm}" stroke-width="1.9" stroke-linejoin="round"/>
    <g clip-path="url(#${p}-clip)">
      ${cells.join('')}
      ${weft.join('')}
      <rect x="20" y="6" width="820" height="118" fill="url(#${p}-tooth-a)"/>
      <rect x="20" y="6" width="820" height="118" fill="url(#${p}-tooth-b)"/>
      <rect x="20" y="6" width="820" height="118" fill="url(#${p}-shade)"/>
    </g>
    <polygon points="${topL},${topY} ${topR},${topY} ${botR},${botY} ${botL},${botY}" fill="none" stroke="${INK.warm}" stroke-width="2.1" stroke-linejoin="round"/>
  </g>`;
}

const playroomRugStriped: SvgAssetDef = {
  id: 'playroom-rug-striped',
  name: 'Striped cotton rug',
  ariaLabel: 'Perspective flatweave striped cotton rug in terracotta red, cream, mustard, and slate blue with hand-knotted fringe',
  viewBox: '0 0 856 132',
  group: 'room-support',
  body: buildStripedRug('{{id}}'),
};

const playroomRugChecker: SvgAssetDef = {
  id: 'playroom-rug-checker',
  name: 'Checkerboard play rug',
  ariaLabel: 'Perspective red-and-cream woven checkerboard playroom rug with hand-knotted fringe',
  viewBox: '0 0 856 132',
  group: 'room-support',
  body: buildCheckerRug('{{id}}'),
};

const playroomBlocksTower: SvgAssetDef = {
  id: 'playroom-blocks-tower',
  name: 'Wooden block castle',
  ariaLabel: 'Hand-painted 3D maple, crimson, cobalt, and sage wooden toy building blocks stacked into a fairytale castle',
  viewBox: '0 0 276 276',
  group: 'room-support',
  body: `
  <defs>
    ${woodGrainDefs('{{id}}', 1031)}
    ${paperToothDefs('{{id}}', '#6E3E1C', '#FFFBF0', 1032, 0.16, 0.20)}
    <filter id="{{id}}-sh" x="-15%" y="-30%" width="130%" height="160%">
      <feGaussianBlur stdDeviation="3.6"/>
    </filter>
    <linearGradient id="{{id}}-maple" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FCE498"/><stop offset="56%" stop-color="#EAC068"/><stop offset="100%" stop-color="#C8923E"/>
    </linearGradient>
    <linearGradient id="{{id}}-maple-side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C68E3C"/><stop offset="100%" stop-color="#9E6822"/>
    </linearGradient>
    <linearGradient id="{{id}}-red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E65D4E"/><stop offset="58%" stop-color="#C43830"/><stop offset="100%" stop-color="#8C211D"/>
    </linearGradient>
    <linearGradient id="{{id}}-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6F94C6"/><stop offset="58%" stop-color="#4A6D9E"/><stop offset="100%" stop-color="#324D78"/>
    </linearGradient>
    <linearGradient id="{{id}}-green" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#90B45E"/><stop offset="58%" stop-color="#688A40"/><stop offset="100%" stop-color="#486628"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-blocks" stroke-linejoin="round">
    <ellipse cx="144" cy="256" rx="118" ry="14" fill="#3B1D0A" opacity="0.28" filter="url(#{{id}}-sh)"/>

    <!-- Ground-tier left cream block + small sage cube tucked in front -->
    <polygon points="18,176 92,176 102,168 30,168" fill="#FCE8A8" stroke="${INK.deep}" stroke-width="1.8"/>
    <rect x="18" y="176" width="74" height="72" rx="3" fill="url(#{{id}}-maple)" stroke="${INK.deep}" stroke-width="2.05"/>
    <rect x="18" y="176" width="74" height="72" rx="3" fill="url(#{{id}}-wood-h)" opacity="0.46"/>
    <polygon points="92,176 104,168 104,240 92,248" fill="url(#{{id}}-maple-side)" stroke="${INK.deep}" stroke-width="1.8"/>

    <!-- Front-left small sage green block -->
    <polygon points="8,214 52,214 60,206 18,206" fill="#A4C472" stroke="${INK.deep}" stroke-width="1.8"/>
    <rect x="8" y="214" width="44" height="40" rx="2.5" fill="url(#{{id}}-green)" stroke="${INK.deep}" stroke-width="2.0"/>
    <polygon points="52,214 60,206 60,246 52,254" fill="#466428" stroke="${INK.deep}" stroke-width="1.8"/>

    <!-- Central crimson pillar supporting arch -->
    <rect x="132" y="176" width="24" height="76" rx="2" fill="url(#{{id}}-red)" stroke="${INK.deep}" stroke-width="2.0"/>
    <polygon points="156,176 164,170 164,244 156,252" fill="#821F1A" stroke="${INK.deep}" stroke-width="1.7"/>

    <!-- Right cream archway block matching 10-Playroom.png -->
    <polygon points="158,176 254,176 264,168 170,168" fill="#FCE8A8" stroke="${INK.deep}" stroke-width="1.8"/>
    <path d="M 158 176 L 254 176 L 254 254 L 228 254 L 228 222 C 228 208 218 200 206 200 C 194 200 184 208 184 222 L 184 254 L 158 254 Z"
          fill="url(#{{id}}-maple)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 158 176 L 254 176 L 254 254 L 228 254 L 228 222 C 228 208 218 200 206 200 C 194 200 184 208 184 222 L 184 254 L 158 254 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.46"/>
    <polygon points="254,176 264,168 264,246 254,254" fill="url(#{{id}}-maple-side)" stroke="${INK.deep}" stroke-width="1.8"/>

    <!-- Mid-tier: left blue upright pillar, wide cream central bridge arch, right blue turret -->
    <rect x="36" y="114" width="28" height="62" rx="2.5" fill="url(#{{id}}-blue)" stroke="${INK.deep}" stroke-width="2.0"/>
    <polygon points="64,114 72,108 72,170 64,176" fill="#2B446C" stroke="${INK.deep}" stroke-width="1.7"/>

    <path d="M 64 114 L 164 114 L 164 176 L 140 176 L 140 152 C 140 138 128 130 114 130 C 100 130 88 138 88 152 L 88 176 L 64 176 Z"
          fill="url(#{{id}}-maple)" stroke="${INK.deep}" stroke-width="2.05"/>
    <path d="M 64 114 L 164 114 L 164 176 L 140 176 L 140 152 C 140 138 128 130 114 130 C 100 130 88 138 88 152 L 88 176 L 64 176 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.46"/>
    <polygon points="164,114 172,108 172,170 164,176" fill="url(#{{id}}-maple-side)" stroke="${INK.deep}" stroke-width="1.8"/>

    <rect x="180" y="120" width="44" height="56" rx="2.5" fill="url(#{{id}}-blue)" stroke="${INK.deep}" stroke-width="2.0"/>
    <polygon points="224,120 234,112 234,168 224,176" fill="#2B446C" stroke="${INK.deep}" stroke-width="1.8"/>
    <polygon points="166,120 202,78 238,120" fill="url(#{{id}}-red)" stroke="${INK.deep}" stroke-width="2.05"/>
    <polygon points="202,78 238,120 245,114 210,74" fill="#8A221D" stroke="${INK.deep}" stroke-width="1.7"/>

    <!-- Third-tier blocks & top spire -->
    <rect x="44" y="84" width="26" height="30" rx="2" fill="url(#{{id}}-green)" stroke="${INK.deep}" stroke-width="1.9"/>
    <rect x="70" y="80" width="46" height="34" rx="2" fill="url(#{{id}}-maple)" stroke="${INK.deep}" stroke-width="1.95"/>
    <rect x="116" y="80" width="38" height="34" rx="2" fill="url(#{{id}}-green)" stroke="${INK.deep}" stroke-width="1.95"/>
    <polygon points="154,80 162,74 162,108 154,114" fill="#466428" stroke="${INK.deep}" stroke-width="1.7"/>

    <rect x="74" y="48" width="76" height="32" rx="2.5" fill="url(#{{id}}-maple)" stroke="${INK.deep}" stroke-width="2.0"/>
    <rect x="74" y="48" width="76" height="32" rx="2.5" fill="url(#{{id}}-wood-h)" opacity="0.46"/>
    <polygon points="150,48 158,42 158,74 150,80" fill="url(#{{id}}-maple-side)" stroke="${INK.deep}" stroke-width="1.8"/>
    <polygon points="62,48 112,8 162,48" fill="url(#{{id}}-red)" stroke="${INK.deep}" stroke-width="2.1"/>
    <polygon points="112,8 162,48 169,43 120,6" fill="#8A221D" stroke="${INK.deep}" stroke-width="1.7"/>

    <!-- Warm inter-block contact ambient occlusion lines -->
    <g stroke="#4A240C" stroke-width="2.2" opacity="0.28">
      <line x1="74" y1="49" x2="150" y2="49"/><line x1="44" y1="114" x2="164" y2="114"/>
      <line x1="180" y1="121" x2="224" y2="121"/><line x1="18" y1="176" x2="92" y2="176"/>
      <line x1="158" y1="176" x2="254" y2="176"/>
    </g>
    <!-- Coloured-pencil paper grain & warm sunlit edge highlights -->
    <rect x="6" y="6" width="264" height="252" fill="url(#{{id}}-tooth-a)" opacity="0.54"/>
    <path d="M 112 16 L 148 44 M 202 86 L 228 116 M 80 54 L 142 54 M 72 120 L 156 120"
          fill="none" stroke="#FFF6D4" stroke-width="1.7" stroke-linecap="round" opacity="0.62"/>
  </g>`,
};

const playroomCornerClear: SvgAssetDef = {
  id: 'playroom-corner-clear',
  name: 'Open puppet floor',
  ariaLabel: 'Open sunlit playroom corner ready for puppet theatre shows',
  viewBox: '0 0 276 276',
  group: 'room-support',
  body: `
  <g id="{{id}}-open-corner">
    <rect x="0" y="0" width="276" height="276" fill="#FFF4C8" opacity="0.01"/>
  </g>`,
};

/* ============================================================================
 * 4. PAIR 1 — CENTREPIECE TOYS (Crimson Folk Rocking Horse & Populated Puppet Stage)
 * ============================================================================ */

const playroomToyA: SvgAssetDef = {
  id: 'playroom-toy-a',
  name: 'Rocking horse',
  ariaLabel: 'Heirloom carved crimson wooden rocking horse with textured paint, golden folk daisies and star, cream saddle, flowing dark mane, and curved oak-trimmed rockers',
  viewBox: '0 0 524 398',
  thumbnailViewBox: '4 4 516 390',
  anchor: { x: 262, y: 382 },
  subAnchorKey: 'horse',
  group: 'room-pair',
  body: `
  <defs>
    ${woodGrainDefs('{{id}}', 1041, '#6E1E16', '#F89882')}
    ${paperToothDefs('{{id}}', '#6B1C16', '#FFDFC4', 1042, 0.22, 0.24)}
    <filter id="{{id}}-sh" x="-12%" y="-30%" width="124%" height="160%">
      <feGaussianBlur stdDeviation="4.0"/>
    </filter>
    <linearGradient id="{{id}}-red-body" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#E25244"/>
      <stop offset="46%" stop-color="#C4342B"/>
      <stop offset="84%" stop-color="#9A241E"/>
      <stop offset="100%" stop-color="#761915"/>
    </linearGradient>
    <linearGradient id="{{id}}-red-far" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="#A62B24"/><stop offset="100%" stop-color="#6B1614"/>
    </linearGradient>
    <linearGradient id="{{id}}-rocker" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DA483C"/><stop offset="56%" stop-color="#B62D26"/><stop offset="100%" stop-color="#7C1B17"/>
    </linearGradient>
    <linearGradient id="{{id}}-mane" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7A513A"/><stop offset="55%" stop-color="#523121"/><stop offset="100%" stop-color="#321A10"/>
    </linearGradient>
    <linearGradient id="{{id}}-saddle" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF4CE"/><stop offset="60%" stop-color="#E8BE6E"/><stop offset="100%" stop-color="#BC8A3C"/>
    </linearGradient>
    <linearGradient id="{{id}}-hoof" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAE4B2"/><stop offset="60%" stop-color="#DFB468"/><stop offset="100%" stop-color="#B0823E"/>
    </linearGradient>
  </defs>

  <g id="{{id}}-rocking-horse" stroke-linejoin="round">
    <ellipse cx="262" cy="382" rx="224" ry="14" fill="#3B1D0A" opacity="0.26" filter="url(#{{id}}-sh)"/>

    <!-- Far-side wooden rocker rail -->
    <path d="M 38 268 C 122 356 392 356 488 268 L 502 284 C 402 378 116 378 24 284 Z"
          fill="#8E221D" stroke="${INK.deep}" stroke-width="2.2"/>
    <path d="M 38 268 C 122 356 392 356 488 268 L 502 284 C 402 378 116 378 24 284 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.44"/>

    <!-- Far legs (slightly recessed & deeper crimson) -->
    <g id="{{id}}-far-legs">
      <path d="M 186 218 L 114 316 L 146 324 L 218 228 Z" fill="url(#{{id}}-red-far)" stroke="${INK.deep}" stroke-width="2.2"/>
      <path d="M 114 312 L 148 320 L 138 338 L 104 328 Z" fill="url(#{{id}}-hoof)" stroke="${INK.deep}" stroke-width="1.85"/>
      <path d="M 332 214 L 402 314 L 370 322 L 302 224 Z" fill="url(#{{id}}-red-far)" stroke="${INK.deep}" stroke-width="2.2"/>
      <path d="M 370 318 L 404 310 L 414 328 L 380 336 Z" fill="url(#{{id}}-hoof)" stroke="${INK.deep}" stroke-width="1.85"/>
    </g>

    <!-- Carved flowing dark wooden tail with feathery comb grooves -->
    <g id="{{id}}-tail">
      <path d="M 184 146 C 142 130 104 146 92 184 C 82 212 66 226 54 228 C 76 260 120 260 142 228 C 154 208 162 184 186 174 Z"
            fill="url(#{{id}}-mane)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 170 156 C 134 152 114 176 102 210 C 94 228 80 238 68 238 M 168 168 C 138 172 122 198 110 228 M 162 182 C 142 194 130 214 120 236"
            fill="none" stroke="#9E7052" stroke-width="1.8" opacity="0.68" stroke-linecap="round"/>
      <path d="M 172 162 C 136 164 116 190 104 224" fill="none" stroke="#24120A" stroke-width="1.6" opacity="0.58" stroke-linecap="round"/>
    </g>

    <!-- Carved dark scalloped mane along gracefully arched neck -->
    <g id="{{id}}-mane-group">
      <path d="M 412 20 C 378 8 338 14 318 34 C 296 40 282 56 286 72 C 266 84 260 102 268 118 C 254 130 256 146 270 154 C 264 162 276 170 294 166 L 348 124 L 418 44 Z"
            fill="url(#{{id}}-mane)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 392 26 C 362 22 336 32 322 50 M 368 48 C 338 50 310 66 300 84 M 342 74 C 314 82 292 100 286 120 M 322 104 C 298 114 282 130 278 148 M 308 134 C 292 144 282 154 282 162"
            fill="none" stroke="#9E7052" stroke-width="1.85" opacity="0.72" stroke-linecap="round"/>
    </g>

    <!-- Sculpted heirloom crimson wooden horse body with graceful arched neck, crisp throat tuck & lifted belly -->
    <g id="{{id}}-body">
      <path d="M 172 152 C 198 128 238 140 282 146 C 306 146 318 112 334 78 C 348 48 372 24 402 20 C 416 18 428 26 434 38 L 460 92 C 468 108 466 126 454 136 C 444 144 426 142 414 130 L 402 112 C 390 120 382 138 380 162 C 378 184 386 204 374 222 C 358 236 244 236 196 226 C 166 218 150 184 172 152 Z"
            fill="url(#{{id}}-red-body)" stroke="${INK.deep}" stroke-width="2.45"/>
      <path d="M 172 152 C 198 128 238 140 282 146 C 306 146 318 112 334 78 C 348 48 372 24 402 20 C 416 18 428 26 434 38 L 460 92 C 468 108 466 126 454 136 C 444 144 426 142 414 130 L 402 112 C 390 120 382 138 380 162 C 378 184 386 204 374 222 C 358 236 244 236 196 226 C 166 218 150 184 172 152 Z"
            fill="url(#{{id}}-wood-h)" opacity="0.46"/>
      <path d="M 172 152 C 198 128 238 140 282 146 C 306 146 318 112 334 78 C 348 48 372 24 402 20 C 416 18 428 26 434 38 L 460 92 C 468 108 466 126 454 136 C 444 144 426 142 414 130 L 402 112 C 390 120 382 138 380 162 C 378 184 386 204 374 222 C 358 236 244 236 196 226 C 166 218 150 184 172 152 Z"
            fill="url(#{{id}}-tooth-a)" opacity="0.76"/>
      <!-- Warm shaded belly contour & sunlit neck ridge -->
      <path d="M 198 220 C 244 230 322 230 364 218" fill="none" stroke="#6E1612" stroke-width="5.2" opacity="0.34" stroke-linecap="round"/>
      <path d="M 382 40 C 358 64 342 98 338 134" fill="none" stroke="#F89A84" stroke-width="3.6" opacity="0.38" stroke-linecap="round"/>

      <!-- Cream forehead blaze & warm wooden muzzle -->
      <path d="M 432 46 L 456 96 L 444 102 L 424 54 Z" fill="#FBEAC4" opacity="0.88"/>
      <path d="M 426 106 C 444 98 460 104 464 118 C 466 130 456 142 440 142 C 426 142 418 132 420 118 Z"
            fill="#F9E5B8" stroke="${INK.deep}" stroke-width="1.85"/>
      <ellipse cx="450" cy="122" rx="3.2" ry="4.4" fill="${INK.deep}" transform="rotate(-14 450 122)"/>
      <path d="M 430 133 Q 442 139 452 133" fill="none" stroke="${INK.deep}" stroke-width="1.6" stroke-linecap="round"/>

      <!-- Carved pointed ears & gentle dark storybook eye -->
      <path d="M 404 28 L 418 6 L 430 28 Z" fill="url(#{{id}}-red-body)" stroke="${INK.deep}" stroke-width="2.0"/>
      <path d="M 422 30 L 438 14 L 442 38 Z" fill="url(#{{id}}-red-body)" stroke="${INK.deep}" stroke-width="2.0"/>
      <path d="M 426 29 L 436 20 L 438 34 Z" fill="#F4C29E"/>
      <path d="M 430 28 C 446 28 458 34 464 42 C 452 44 440 42 428 36 Z" fill="url(#{{id}}-mane)" stroke="${INK.deep}" stroke-width="1.5"/>

      <circle cx="426" cy="70" r="6.4" fill="#FFFDF4" stroke="${INK.deep}" stroke-width="1.5"/>
      <circle cx="428" cy="70" r="4.0" fill="#2A160B"/>
      <circle cx="429.5" cy="68.5" r="1.4" fill="#FFFFFF"/>

      <!-- Leather bridle straps, brass bit ring & reins -->
      <path d="M 400 38 L 424 106 M 392 66 L 452 100 M 418 112 C 392 142 356 158 312 162"
            fill="none" stroke="#FCE29C" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M 400 38 L 424 106 M 392 66 L 452 100 M 418 112 C 392 142 356 158 312 162"
            fill="none" stroke="${INK.deep}" stroke-width="1.35" stroke-linecap="round"/>
      <circle cx="422" cy="112" r="6.4" fill="none" stroke="#F8D468" stroke-width="2.8"/>
      <circle cx="422" cy="112" r="6.4" fill="none" stroke="${INK.deep}" stroke-width="1.1"/>
      <path d="M 382 178 C 350 174 328 164 310 154" fill="none" stroke="#FCE29C" stroke-width="4.0" stroke-linecap="round"/>
      <path d="M 382 178 C 350 174 328 164 310 154" fill="none" stroke="${INK.deep}" stroke-width="1.25" stroke-linecap="round"/>
    </g>

    <!-- Near sculpted tapered legs (foreground) -->
    <g id="{{id}}-near-legs">
      <path d="M 188 206 C 168 250 142 292 120 330 L 152 342 C 176 304 202 262 228 224 Z" fill="url(#{{id}}-red-body)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 188 206 C 168 250 142 292 120 330 L 152 342 C 176 304 202 262 228 224 Z" fill="url(#{{id}}-tooth-a)" opacity="0.62"/>
      <path d="M 120 326 L 154 338 L 144 360 L 110 346 Z" fill="url(#{{id}}-hoof)" stroke="${INK.deep}" stroke-width="2.0"/>

      <path d="M 332 204 C 356 248 384 290 412 328 L 380 342 C 354 304 328 262 302 224 Z" fill="url(#{{id}}-red-body)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 332 204 C 356 248 384 290 412 328 L 380 342 C 354 304 328 262 302 224 Z" fill="url(#{{id}}-tooth-a)" opacity="0.62"/>
      <path d="M 378 338 L 412 326 L 422 348 L 388 360 Z" fill="url(#{{id}}-hoof)" stroke="${INK.deep}" stroke-width="2.0"/>
    </g>

    <!-- Sculpted honey-cream scalloped saddle -->
    <g id="{{id}}-saddle-group">
      <path d="M 212 138 C 236 156 286 156 310 134 C 318 146 314 168 296 176 C 276 184 240 182 222 174 C 204 166 202 148 212 138 Z"
            fill="url(#{{id}}-saddle)" stroke="${INK.deep}" stroke-width="2.15"/>
      <path d="M 218 148 C 242 162 280 162 304 144" fill="none" stroke="#B6342A" stroke-width="2.1" stroke-dasharray="4 3"/>
      <circle cx="232" cy="166" r="2.5" fill="#FCE69E" stroke="${INK.deep}" stroke-width="1"/>
      <circle cx="260" cy="170" r="2.5" fill="#FCE69E" stroke="${INK.deep}" stroke-width="1"/>
      <circle cx="288" cy="166" r="2.5" fill="#FCE69E" stroke="${INK.deep}" stroke-width="1"/>
    </g>

    <!-- Folk-art rosemaling golden daisies, sweeping sage vine & star on crimson flank -->
    <g id="{{id}}-ornament">
      <g transform="translate(216,192) scale(1.12)">
        <path d="M -28 24 C -16 14 -6 6 8 0" fill="none" stroke="#C8DA74" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="-20" cy="24" rx="10" ry="4.5" transform="rotate(-48 -20 24)" fill="#A8C45C" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="-26" cy="10" rx="9" ry="4" transform="rotate(-14 -26 10)" fill="#A8C45C" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="16" cy="12" rx="10" ry="4.2" transform="rotate(20 16 12)" fill="#A8C45C" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="0" cy="-12" rx="4.6" ry="9.5" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="11" cy="-3" rx="4.6" ry="9.5" transform="rotate(72 11 -3)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="6.5" cy="10" rx="4.6" ry="9.5" transform="rotate(144 6.5 10)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="-6.5" cy="10" rx="4.6" ry="9.5" transform="rotate(216 -6.5 10)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="-11" cy="-3" rx="4.6" ry="9.5" transform="rotate(288 -11 -3)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <circle cx="0" cy="0" r="5.2" fill="#E89A30" stroke="${INK.deep}" stroke-width="1.1"/>
      </g>
      <g transform="translate(338,196) scale(1.14)">
        <ellipse cx="-18" cy="12" rx="9.5" ry="4.2" transform="rotate(-28 -18 12)" fill="#A8C45C" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="16" cy="-10" rx="9.5" ry="4.2" transform="rotate(-24 16 -10)" fill="#A8C45C" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="0" cy="-11.5" rx="4.5" ry="9" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="10.5" cy="-3" rx="4.5" ry="9" transform="rotate(72 10.5 -3)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="6.2" cy="9.5" rx="4.5" ry="9" transform="rotate(144 6.2 9.5)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="-6.2" cy="9.5" rx="4.5" ry="9" transform="rotate(216 -6.2 9.5)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <ellipse cx="-10.5" cy="-3" rx="4.5" ry="9" transform="rotate(288 -10.5 -3)" fill="#FCE898" stroke="${INK.deep}" stroke-width="1.1"/>
        <circle cx="0" cy="0" r="5.0" fill="#E89A30" stroke="${INK.deep}" stroke-width="1.1"/>
      </g>
      <path d="${starPath(278, 198, 13, 5.4)}" fill="#FCE694" stroke="${INK.deep}" stroke-width="1.2"/>
      <circle cx="256" cy="206" r="2.2" fill="#FCE8A0"/><circle cx="300" cy="206" r="2.2" fill="#FCE8A0"/>
    </g>

    <!-- Chunky sculpted curved crimson wooden rocker rail with cream bevel stripe -->
    <g id="{{id}}-rocker-front">
      <path d="M 8 286 C 102 400 420 400 516 292 C 522 284 514 270 500 268 C 412 364 110 364 24 264 C 12 268 4 278 8 286 Z"
            fill="url(#{{id}}-rocker)" stroke="${INK.deep}" stroke-width="2.45"/>
      <path d="M 8 286 C 102 400 420 400 516 292 C 522 284 514 270 500 268 C 412 364 110 364 24 264 C 12 268 4 278 8 286 Z"
            fill="url(#{{id}}-wood-h)" opacity="0.48"/>
      <path d="M 8 286 C 102 400 420 400 516 292 C 522 284 514 270 500 268 C 412 364 110 364 24 264 C 12 268 4 278 8 286 Z"
            fill="url(#{{id}}-tooth-a)" opacity="0.68"/>
      <path d="M 22 276 C 110 374 414 374 502 278" fill="none" stroke="#F8E2B0" stroke-width="3.2" stroke-linecap="round" opacity="0.90"/>
      <path d="M 30 294 C 116 386 408 386 494 296" fill="none" stroke="#7A1814" stroke-width="2.0" stroke-linecap="round" opacity="0.62"/>
    </g>
  </g>`,
};

const playroomToyB: SvgAssetDef = {
  id: 'playroom-toy-b',
  name: 'Puppet stage',
  ariaLabel: 'Carved honey-oak and starry royal-blue wooden puppet theatre with richly gathered crimson velvet curtains, golden tassels, and cheerful bunny and fox hand puppets peeking out of the stage opening',
  viewBox: '0 0 410 438',
  thumbnailViewBox: '4 4 402 430',
  anchor: { x: 205, y: 426 },
  subAnchorKey: 'stage',
  group: 'room-pair',
  body: `
  <defs>
    ${playroomOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 1045)}
    ${paperToothDefs('{{id}}', '#46221C', '#FFF6E4', 1046, 0.20, 0.22)}
    ${plushFurPattern('{{id}}', '#8C5226', '#FFF8E6', 1047)}
    <filter id="{{id}}-sh" x="-12%" y="-24%" width="124%" height="148%">
      <feGaussianBlur stdDeviation="4.0"/>
    </filter>
    <linearGradient id="{{id}}-blue-panel" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#6084BA"/>
      <stop offset="52%" stop-color="#436599"/>
      <stop offset="100%" stop-color="#2D4875"/>
    </linearGradient>
    <linearGradient id="{{id}}-curtain-l" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0%" stop-color="#9A2422"/><stop offset="32%" stop-color="#DA4D42"/>
      <stop offset="68%" stop-color="#B62D28"/><stop offset="100%" stop-color="#7A1918"/>
    </linearGradient>
    <linearGradient id="{{id}}-curtain-r" x1="1" y1="0" x2="0" y2="0.3">
      <stop offset="0%" stop-color="#9A2422"/><stop offset="32%" stop-color="#DA4D42"/>
      <stop offset="68%" stop-color="#B62D28"/><stop offset="100%" stop-color="#7A1918"/>
    </linearGradient>
    <linearGradient id="{{id}}-backdrop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#362542"/><stop offset="48%" stop-color="#533D64"/><stop offset="100%" stop-color="#382646"/>
    </linearGradient>
    <radialGradient id="{{id}}-bunny-fur" cx="44%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#FFFDF5"/><stop offset="58%" stop-color="#F6E8CF"/><stop offset="100%" stop-color="#D8C2A2"/>
    </radialGradient>
    <radialGradient id="{{id}}-fox-fur" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#F99B4C"/><stop offset="56%" stop-color="#E27128"/><stop offset="100%" stop-color="#B24B14"/>
    </radialGradient>
  </defs>

  <g id="{{id}}-puppet-stage" stroke-linejoin="round">
    <ellipse cx="205" cy="428" rx="190" ry="12" fill="#3B1D0A" opacity="0.28" filter="url(#{{id}}-sh)"/>

    <!-- Deep velvety plum recessed stage interior -->
    <rect x="34" y="102" width="342" height="202" fill="url(#{{id}}-backdrop)" stroke="${INK.deep}" stroke-width="2.0"/>
    <g stroke="#291B34" stroke-width="5" opacity="0.40">
      <line x1="78" y1="106" x2="78" y2="300"/><line x1="120" y1="106" x2="120" y2="300"/>
      <line x1="162" y1="106" x2="162" y2="300"/><line x1="205" y1="106" x2="205" y2="300"/>
      <line x1="248" y1="106" x2="248" y2="300"/><line x1="290" y1="106" x2="290" y2="300"/>
      <line x1="332" y1="106" x2="332" y2="300"/>
    </g>
    <rect x="34" y="102" width="342" height="202" fill="url(#{{id}}-tooth-a)" opacity="0.54"/>
    <!-- Warm stage spotlight halo illuminating the bunny & fox actors -->
    <ellipse cx="205" cy="212" rx="116" ry="78" fill="#FFF2C2" opacity="0.16" filter="url(#{{id}}-sh)"/>

    <!-- POPULATED STAGE ACTORS: Cheerful Cream Rabbit Puppet & Waving Russet Fox Puppet (matching 10-Playroom.png!) -->
    <g id="{{id}}-stage-puppets">
      <!-- LEFT ACTOR: Cream Plush Bunny Hand Puppet (x=104..204, y=150..302) -->
      <g id="{{id}}-stage-bunny">
        <!-- Tall floppy-tipped bunny ears -->
        <path d="M 134 206 C 122 184 106 168 112 156 C 118 148 134 158 146 196 Z" fill="url(#{{id}}-bunny-fur)" stroke="${INK.deep}" stroke-width="2.0"/>
        <path d="M 134 198 C 124 182 114 168 117 161 C 122 158 132 168 140 192 Z" fill="#F2B8B0"/>
        <path d="M 150 196 C 148 172 146 150 156 146 C 166 144 168 166 164 198 Z" fill="url(#{{id}}-bunny-fur)" stroke="${INK.deep}" stroke-width="2.0"/>
        <path d="M 154 192 C 152 174 152 156 157 154 C 162 154 163 170 160 192 Z" fill="#F2B8B0"/>
        <!-- Felt bunny tunic with outstretched cheering paws -->
        <path d="M 132 302 L 132 266 L 106 250 C 98 244 102 232 114 234 L 140 246 L 172 246 L 194 226 C 204 218 212 228 204 238 L 182 268 L 186 302 Z"
              fill="url(#{{id}}-bunny-fur)" stroke="${INK.deep}" stroke-width="2.1"/>
        <path d="M 132 302 L 132 266 L 106 250 C 98 244 102 232 114 234 L 140 246 L 172 246 L 194 226 C 204 218 212 228 204 238 L 182 268 L 186 302 Z"
              fill="url(#{{id}}-fur-tex)"/>
        <!-- Sweet rounded bunny head -->
        <ellipse cx="154" cy="222" rx="31" ry="26" fill="url(#{{id}}-bunny-fur)" stroke="${INK.deep}" stroke-width="2.1"/>
        <ellipse cx="154" cy="222" rx="30" ry="25" fill="url(#{{id}}-fur-tex)"/>
        <!-- Rosy cheeks, glossy button eyes, pink nose & smile -->
        <ellipse cx="136" cy="228" rx="6" ry="3.8" fill="#F09E92" opacity="0.54"/>
        <ellipse cx="174" cy="225" rx="6" ry="3.8" fill="#F09E92" opacity="0.54"/>
        <circle cx="144" cy="217" r="3.4" fill="#2A170D"/><circle cx="143" cy="215.8" r="1.1" fill="#FFFFFF"/>
        <circle cx="164" cy="215" r="3.4" fill="#2A170D"/><circle cx="163" cy="213.8" r="1.1" fill="#FFFFFF"/>
        <ellipse cx="155" cy="224" rx="4.2" ry="3.0" fill="#DE7670" stroke="${INK.deep}" stroke-width="1.1"/>
        <path d="M 155 227 L 155 232 M 148 231 Q 155 237 162 230" fill="none" stroke="${INK.deep}" stroke-width="1.6" stroke-linecap="round"/>
      </g>

      <!-- RIGHT ACTOR: Smiling Russet-Orange Fox Hand Puppet (x=216..328, y=170..302) -->
      <g id="{{id}}-stage-fox">
        <!-- Fox felt tunic & waving dark-tipped paws -->
        <path d="M 234 302 L 238 266 L 216 244 C 210 234 218 224 228 230 L 250 248 L 284 248 L 312 234 C 322 230 328 242 318 250 L 292 268 L 296 302 Z"
              fill="url(#{{id}}-fox-fur)" stroke="${INK.deep}" stroke-width="2.1"/>
        <path d="M 234 302 L 238 266 L 216 244 C 210 234 218 224 228 230 L 250 248 L 284 248 L 312 234 C 322 230 328 242 318 250 L 292 268 L 296 302 Z"
              fill="url(#{{id}}-fur-tex)"/>
        <path d="M 216 244 C 210 234 218 224 228 230 L 232 234 L 222 248 Z" fill="#522F1C" stroke="${INK.deep}" stroke-width="1.6"/>
        <path d="M 318 250 C 328 242 322 230 312 234 L 306 238 L 312 252 Z" fill="#522F1C" stroke="${INK.deep}" stroke-width="1.6"/>
        <!-- Pointed fox ears with dark brown tips -->
        <path d="M 244 202 L 246 172 C 248 168 256 170 264 186 Z" fill="url(#{{id}}-fox-fur)" stroke="${INK.deep}" stroke-width="2.0"/>
        <path d="M 246 180 L 246 172 C 248 168 254 170 258 178 Z" fill="#462514"/>
        <path d="M 248 196 L 250 180 L 260 190 Z" fill="#FFF7E6"/>
        <path d="M 284 198 L 306 176 C 312 174 314 182 308 206 Z" fill="url(#{{id}}-fox-fur)" stroke="${INK.deep}" stroke-width="2.0"/>
        <path d="M 300 182 L 306 176 C 312 174 314 182 311 188 Z" fill="#462514"/>
        <path d="M 288 196 L 303 184 L 302 200 Z" fill="#FFF7E6"/>
        <!-- Expressive triangular fox head & fluffy cream cheeks -->
        <path d="M 232 214 C 234 192 254 184 272 186 C 292 188 308 200 306 220 C 304 238 286 248 266 246 C 246 244 230 232 232 214 Z"
              fill="url(#{{id}}-fox-fur)" stroke="${INK.deep}" stroke-width="2.1"/>
        <path d="M 232 218 C 246 216 256 222 264 226 C 272 222 288 220 305 224 C 302 240 284 248 266 246 C 248 244 234 234 232 218 Z"
              fill="#FFF8EA" stroke="${INK.deep}" stroke-width="1.6"/>
        <circle cx="254" cy="212" r="3.4" fill="#2A170D"/><circle cx="253" cy="210.8" r="1.1" fill="#FFFFFF"/>
        <circle cx="280" cy="215" r="3.4" fill="#2A170D"/><circle cx="279" cy="213.8" r="1.1" fill="#FFFFFF"/>
        <ellipse cx="264" cy="224" rx="4.4" ry="3.2" fill="#2A170D"/>
        <path d="M 254 231 Q 264 238 275 232" fill="none" stroke="${INK.deep}" stroke-width="1.6" stroke-linecap="round"/>
      </g>
    </g>

    <!-- Lush gathered crimson velvet upper curtains & scalloped swag valance -->
    <g id="{{id}}-curtains-upper">
      <!-- Deep double-scalloped crimson velvet swag valance -->
      <path d="M 38 98 C 66 142 132 148 188 112 L 222 112 C 278 148 344 142 372 98 L 372 88 L 38 88 Z"
            fill="#A62824" stroke="${INK.deep}" stroke-width="2.05"/>
      <path d="M 52 104 C 84 134 134 134 182 106 M 228 106 C 276 134 326 134 358 104" fill="none" stroke="#6E1414" stroke-width="2.0" opacity="0.62" stroke-linecap="round"/>
      <path d="M 64 108 C 96 124 136 124 176 106 M 234 106 C 274 124 314 124 348 108" fill="none" stroke="#F48A7A" stroke-width="1.5" opacity="0.52" stroke-linecap="round"/>

      <!-- Left & right upper gathered drapes sweeping into the tiebacks -->
      <path d="M 38 96 C 72 104 114 106 140 100 C 122 154 92 196 46 222 L 36 222 Z"
            fill="url(#{{id}}-curtain-l)" stroke="${INK.deep}" stroke-width="2.2"/>
      <path d="M 38 96 C 72 104 114 106 140 100 C 122 154 92 196 46 222 L 36 222 Z" fill="url(#{{id}}-tooth-a)" opacity="0.60"/>
      <path d="M 62 104 C 66 154 58 192 42 220 M 90 104 C 86 154 72 192 46 220 M 118 102 C 104 150 84 188 50 220"
            fill="none" stroke="#6E1414" stroke-width="2.0" opacity="0.76" stroke-linecap="round"/>
      <path d="M 76 112 C 74 150 64 184 48 212 M 104 110 C 94 146 78 180 56 210" fill="none" stroke="#F89080" stroke-width="1.5" opacity="0.52" stroke-linecap="round"/>

      <path d="M 372 96 C 338 104 296 106 270 100 C 288 154 318 196 364 222 L 374 222 Z"
            fill="url(#{{id}}-curtain-r)" stroke="${INK.deep}" stroke-width="2.2"/>
      <path d="M 372 96 C 338 104 296 106 270 100 C 288 154 318 196 364 222 L 374 222 Z" fill="url(#{{id}}-tooth-a)" opacity="0.60"/>
      <path d="M 348 104 C 344 154 352 192 368 220 M 320 104 C 324 154 338 192 364 220 M 292 102 C 306 150 326 188 360 220"
            fill="none" stroke="#6E1414" stroke-width="2.0" opacity="0.76" stroke-linecap="round"/>
      <path d="M 334 112 C 336 150 346 184 362 212 M 306 110 C 316 146 332 180 354 210" fill="none" stroke="#F89080" stroke-width="1.5" opacity="0.52" stroke-linecap="round"/>
    </g>

    <!-- Wooden stage sill ledge (y=298..318) -->
    <rect x="30" y="298" width="350" height="20" rx="3" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <rect x="30" y="298" width="350" height="20" rx="3" fill="url(#{{id}}-wood-h)" opacity="0.50"/>
    <line x1="38" y1="302.5" x2="372" y2="302.5" stroke="#FFF4C8" stroke-width="1.7" opacity="0.80"/>

    <!-- Lower royal-blue proscenium apron with golden star & ornate Baroque acanthus scrolls -->
    <g id="{{id}}-lower-panel">
      <rect x="36" y="318" width="338" height="96" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
      <rect x="46" y="326" width="318" height="80" rx="3" fill="url(#{{id}}-blue-panel)" stroke="${INK.deep}" stroke-width="2.0"/>
      <rect x="46" y="326" width="318" height="80" rx="3" fill="url(#{{id}}-tooth-a)" opacity="0.54"/>
      <rect x="52" y="332" width="306" height="68" rx="2" fill="none" stroke="#FCE294" stroke-width="1.35" opacity="0.78"/>
      <path d="${starPath(205, 366, 23, 9.6)}" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.6"/>
      <!-- Graceful double-curling golden acanthus leaf flourishes left & right matching 10-Playroom.png -->
      <g fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.3">
        <path d="M 162 390 C 134 396 108 380 96 364 C 82 356 70 356 68 348 C 74 338 92 344 104 356 C 118 370 138 382 162 382 Z"/>
        <path d="M 132 374 C 122 352 104 334 114 328 C 126 326 138 344 140 370 Z"/>
        <path d="M 152 380 C 154 360 144 344 152 338 C 162 340 166 358 160 378 Z"/>
        <path d="M 118 378 C 100 382 82 386 78 378 C 82 368 100 366 116 372 Z"/>
        <path d="M 248 390 C 276 396 302 380 314 364 C 328 356 340 356 342 348 C 336 338 318 344 306 356 C 292 370 272 382 248 382 Z"/>
        <path d="M 278 374 C 288 352 306 334 296 328 C 284 326 272 344 270 370 Z"/>
        <path d="M 258 380 C 256 360 266 344 258 338 C 248 340 244 358 250 378 Z"/>
        <path d="M 292 378 C 310 382 328 386 332 378 C 328 368 310 366 294 372 Z"/>
      </g>
    </g>

    <!-- Tall sculpted starry royal-blue crown marquee (matching 10-Playroom.png triple scallop!) -->
    <g id="{{id}}-marquee">
      <path d="M 32 102 L 32 72 C 66 56 92 32 128 32 C 148 32 162 18 176 10 C 194 2 216 2 234 10 C 248 18 262 32 282 32 C 318 32 344 56 378 72 L 378 102 C 316 84 94 84 32 102 Z"
            fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.25"/>
      <path d="M 38 92 L 38 76 C 72 60 98 40 128 40 C 150 40 166 26 180 18 C 196 10 214 10 230 18 C 244 26 260 40 282 40 C 312 40 338 60 372 76 L 372 92 C 314 76 96 76 38 92 Z"
            fill="url(#{{id}}-blue-panel)" stroke="${INK.deep}" stroke-width="1.8"/>
      <path d="${starPath(205, 48, 22, 9.2)}" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.5"/>
      <path d="${starPath(140, 60, 12.5, 5.2)}" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.35"/>
      <path d="${starPath(270, 60, 12.5, 5.2)}" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.35"/>
      <path d="${starPath(90, 72, 8.0, 3.4)}" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.15"/>
      <path d="${starPath(320, 72, 8.0, 3.4)}" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.15"/>
    </g>

    <!-- Left & right turned oak proscenium posts with brass ball finials -->
    <g id="{{id}}-posts">
      <rect x="20" y="68" width="24" height="346" rx="4" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.2"/>
      <rect x="20" y="68" width="24" height="346" rx="4" fill="url(#{{id}}-wood-v)" opacity="0.50"/>
      <rect x="16" y="102" width="32" height="10" rx="4" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.7"/>
      <circle cx="32" cy="56" r="14" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="2.0"/>

      <rect x="366" y="68" width="24" height="346" rx="4" fill="url(#{{id}}-oak-v)" stroke="${INK.deep}" stroke-width="2.2"/>
      <rect x="366" y="68" width="24" height="346" rx="4" fill="url(#{{id}}-wood-v)" opacity="0.50"/>
      <rect x="362" y="102" width="32" height="10" rx="4" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.7"/>
      <circle cx="378" cy="56" r="14" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="2.0"/>

      <!-- Solid oak base plinth resting cleanly on rug/floor at y=426 -->
      <rect x="16" y="408" width="378" height="18" rx="4" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.2"/>
      <rect x="16" y="408" width="378" height="18" rx="4" fill="url(#{{id}}-wood-h)" opacity="0.50"/>
      <line x1="26" y1="412" x2="384" y2="412" stroke="#FFF4C8" stroke-width="1.6" opacity="0.80"/>
    </g>

    <!-- Lower velvet curtain tails draping lushly OVER the columns + golden braided tiebacks & fringed tassels! -->
    <g id="{{id}}-lower-curtains-and-tassels">
      <!-- Left lower flared velvet tail draped over left oak column -->
      <path d="M 38 220 C 52 246 56 286 52 332 C 38 340 16 338 6 326 C 8 286 16 248 34 218 Z"
            fill="url(#{{id}}-curtain-l)" stroke="${INK.deep}" stroke-width="2.15"/>
      <path d="M 38 220 C 52 246 56 286 52 332 C 38 340 16 338 6 326 C 8 286 16 248 34 218 Z" fill="url(#{{id}}-tooth-a)" opacity="0.58"/>
      <path d="M 28 238 C 22 272 18 302 20 330 M 40 240 C 40 274 40 306 36 332" fill="none" stroke="#6E1414" stroke-width="1.8" opacity="0.72" stroke-linecap="round"/>

      <!-- Right lower flared velvet tail draped over right oak column -->
      <path d="M 372 220 C 358 246 354 286 358 332 C 372 340 394 338 404 326 C 402 286 394 248 376 218 Z"
            fill="url(#{{id}}-curtain-r)" stroke="${INK.deep}" stroke-width="2.15"/>
      <path d="M 372 220 C 358 246 354 286 358 332 C 372 340 394 338 404 326 C 402 286 394 248 376 218 Z" fill="url(#{{id}}-tooth-a)" opacity="0.58"/>
      <path d="M 382 238 C 388 272 392 302 390 330 M 370 240 C 370 274 370 306 374 332" fill="none" stroke="#6E1414" stroke-width="1.8" opacity="0.72" stroke-linecap="round"/>

      <!-- Plump golden braided tiebacks & fringed tassels -->
      <path d="M 28 214 C 44 226 62 226 70 214" fill="none" stroke="#F8CE48" stroke-width="7.0" stroke-linecap="round"/>
      <path d="M 28 214 C 44 226 62 226 70 214" fill="none" stroke="${INK.deep}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M 46 226 L 28 274 C 40 282 60 282 72 274 L 58 226 Z" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.85"/>
      <path d="M 40 238 L 35 274 M 50 238 L 50 276 M 60 238 L 65 274" stroke="#9A6012" stroke-width="1.3" opacity="0.75"/>
      <circle cx="52" cy="224" r="8.2" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.7"/>

      <path d="M 382 214 C 366 226 348 226 340 214" fill="none" stroke="#F8CE48" stroke-width="7.0" stroke-linecap="round"/>
      <path d="M 382 214 C 366 226 348 226 340 214" fill="none" stroke="${INK.deep}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M 364 226 L 382 274 C 370 282 350 282 338 274 L 352 226 Z" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.85"/>
      <path d="M 370 238 L 375 274 M 360 238 L 360 276 M 350 238 L 345 274" stroke="#9A6012" stroke-width="1.3" opacity="0.75"/>
      <circle cx="358" cy="224" r="8.2" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.7"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 5. PAIR 2 — FLOOR TOYS (Heirloom Wooden Train & Vintage Striped Parade Drum)
 * ============================================================================ */

const playroomFloorToyA: SvgAssetDef = {
  id: 'playroom-floor-toy-a',
  name: 'Wooden train',
  ariaLabel: 'Heirloom painted wooden toy steam engine in cobalt blue, scarlet red, and honey gold pulling sage green and buttercup yellow wagons',
  viewBox: '0 0 384 142',
  thumbnailViewBox: '2 4 380 134',
  anchor: { x: 192, y: 128 },
  subAnchorKey: 'right',
  group: 'room-pair',
  body: `
  <defs>
    ${playroomOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 1051)}
    ${paperToothDefs('{{id}}', '#5C3016', '#FFF8E2', 1052, 0.16, 0.20)}
    <filter id="{{id}}-sh" x="-10%" y="-35%" width="120%" height="170%">
      <feGaussianBlur stdDeviation="3.4"/>
    </filter>
    <linearGradient id="{{id}}-boiler" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#769ACE"/><stop offset="48%" stop-color="#4B70A4"/><stop offset="100%" stop-color="#2D4872"/>
    </linearGradient>
    <linearGradient id="{{id}}-cab" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E45A4C"/><stop offset="58%" stop-color="#BE342B"/><stop offset="100%" stop-color="#861F1B"/>
    </linearGradient>
    <linearGradient id="{{id}}-green" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#92B662"/><stop offset="56%" stop-color="#6B8E42"/><stop offset="100%" stop-color="#48662A"/>
    </linearGradient>
    <linearGradient id="{{id}}-yellow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDE06E"/><stop offset="58%" stop-color="#E8B238"/><stop offset="100%" stop-color="#B87E1E"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-wooden-train" stroke-linejoin="round">
    <ellipse cx="192" cy="130" rx="176" ry="10" fill="#3B1D0A" opacity="0.28" filter="url(#{{id}}-sh)"/>

    <!-- Rear yellow wooden cargo wagon (3/4 perspective!) -->
    <g id="{{id}}-wagon-2">
      <polygon points="282,58 358,52 372,62 296,68" fill="#FFF0AE" stroke="${INK.deep}" stroke-width="1.85"/>
      <polygon points="296,68 372,62 372,102 296,108" fill="url(#{{id}}-yellow)" stroke="${INK.deep}" stroke-width="2.05"/>
      <polygon points="282,58 296,68 296,108 282,98" fill="#C48A24" stroke="${INK.deep}" stroke-width="1.9"/>
      <polygon points="296,68 372,62 372,102 296,108" fill="url(#{{id}}-wood-h)" opacity="0.42"/>
      <circle cx="316" cy="112" r="15.5" fill="#9A5B1D" stroke="${INK.deep}" stroke-width="2.1"/>
      <circle cx="318" cy="112" r="14.2" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
      <circle cx="318" cy="112" r="6.2" fill="#FCE6A2" stroke="${INK.deep}" stroke-width="1.4"/>
      <circle cx="356" cy="108" r="15.5" fill="#9A5B1D" stroke="${INK.deep}" stroke-width="2.1"/>
      <circle cx="358" cy="108" r="14.2" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
      <circle cx="358" cy="108" r="6.2" fill="#FCE6A2" stroke="${INK.deep}" stroke-width="1.4"/>
    </g>
    <rect x="274" y="96" width="16" height="7" rx="2.5" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.6"/>

    <!-- Middle sage-green wooden cargo wagon -->
    <g id="{{id}}-wagon-1">
      <polygon points="184,64 268,58 280,68 196,74" fill="#B2CF84" stroke="${INK.deep}" stroke-width="1.85"/>
      <polygon points="196,74 280,68 280,108 196,114" fill="url(#{{id}}-green)" stroke="${INK.deep}" stroke-width="2.05"/>
      <polygon points="184,64 196,74 196,114 184,104" fill="#4B6B2C" stroke="${INK.deep}" stroke-width="1.9"/>
      <polygon points="196,74 280,68 280,108 196,114" fill="url(#{{id}}-wood-h)" opacity="0.42"/>
      <circle cx="216" cy="116" r="16.5" fill="#9A5B1D" stroke="${INK.deep}" stroke-width="2.1"/>
      <circle cx="218" cy="116" r="15.2" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
      <circle cx="218" cy="116" r="6.6" fill="#FCE6A2" stroke="${INK.deep}" stroke-width="1.4"/>
      <circle cx="262" cy="114" r="16.5" fill="#9A5B1D" stroke="${INK.deep}" stroke-width="2.1"/>
      <circle cx="264" cy="114" r="15.2" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.8"/>
      <circle cx="264" cy="114" r="6.6" fill="#FCE6A2" stroke="${INK.deep}" stroke-width="1.4"/>
    </g>
    <rect x="172" y="102" width="18" height="7.5" rx="2.5" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.6"/>

    <!-- Front heirloom wooden locomotive engine -->
    <g id="{{id}}-engine">
      <!-- Red wooden base chassis & front bumper -->
      <path d="M 8 118 L 24 100 L 178 100 L 178 118 L 46 128 L 8 118 Z" fill="url(#{{id}}-cab)" stroke="${INK.deep}" stroke-width="2.1"/>
      <!-- Turned golden smokestack -->
      <path d="M 44 64 L 40 24 L 66 24 L 62 64 Z" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="2.0"/>
      <ellipse cx="53" cy="24" rx="14.5" ry="5" fill="#FFF2B4" stroke="${INK.deep}" stroke-width="1.8"/>
      <!-- Cobalt-blue cylindrical boiler -->
      <rect x="30" y="58" width="84" height="46" rx="14" fill="url(#{{id}}-boiler)" stroke="${INK.deep}" stroke-width="2.15"/>
      <rect x="30" y="58" width="84" height="46" rx="14" fill="url(#{{id}}-tooth-a)" opacity="0.54"/>
      <!-- Front brass boiler disc -->
      <ellipse cx="34" cy="81" rx="17" ry="23" fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="2.1"/>
      <ellipse cx="31" cy="81" rx="10" ry="14" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="1.5"/>
      <circle cx="29" cy="80" r="3.6" fill="#FFF8CC"/>
      <!-- Scarlet wooden cab (3/4 angled front + side) -->
      <polygon points="94,20 116,32 116,104 94,94" fill="#9E2620" stroke="${INK.deep}" stroke-width="2.0"/>
      <rect x="116" y="30" width="60" height="74" rx="3" fill="url(#{{id}}-cab)" stroke="${INK.deep}" stroke-width="2.15"/>
      <rect x="116" y="30" width="60" height="74" rx="3" fill="url(#{{id}}-tooth-a)" opacity="0.52"/>
      <!-- Overhanging red cab roof -->
      <polygon points="88,18 158,14 182,28 112,32" fill="#EC685A" stroke="${INK.deep}" stroke-width="2.05"/>
      <polygon points="112,32 182,28 182,36 112,40" fill="#B83028" stroke="${INK.deep}" stroke-width="1.8"/>
      <!-- Recessed dark cab window -->
      <rect x="132" y="44" width="32" height="28" rx="3" fill="#46281C" stroke="${INK.deep}" stroke-width="1.8"/>
      <line x1="136" y1="48" x2="160" y2="48" stroke="#D8AA74" stroke-width="1.4" opacity="0.46"/>
      <!-- Three turned honey-oak engine wheels -->
      <circle cx="60" cy="118" r="15.5" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.2"/>
      <circle cx="60" cy="118" r="6.8" fill="#FCE6A2" stroke="${INK.deep}" stroke-width="1.4"/>
      <circle cx="102" cy="118" r="16" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.2"/>
      <circle cx="102" cy="118" r="7.0" fill="#FCE6A2" stroke="${INK.deep}" stroke-width="1.4"/>
      <circle cx="150" cy="113" r="20.5" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.25"/>
      <circle cx="150" cy="113" r="9.2" fill="#FCE6A2" stroke="${INK.deep}" stroke-width="1.5"/>
      <circle cx="150" cy="113" r="2.8" fill="${INK.deep}"/>
    </g>
  </g>`,
};

const playroomFloorToyB: SvgAssetDef = {
  id: 'playroom-floor-toy-b',
  name: 'Striped drum',
  ariaLabel: 'Vintage crimson and cream zig-zag striped wooden parade toy drum with brass-studded honey-oak hoops and two drumsticks',
  viewBox: '0 0 206 196',
  thumbnailViewBox: '4 4 198 188',
  anchor: { x: 103, y: 184 },
  subAnchorKey: 'left',
  group: 'room-pair',
  body: `
  <defs>
    ${playroomOakGrads('{{id}}')}
    ${woodGrainDefs('{{id}}', 1055)}
    ${paperToothDefs('{{id}}', '#6E2B1E', '#FFF9EC', 1056, 0.20, 0.24)}
    <filter id="{{id}}-sh" x="-15%" y="-30%" width="130%" height="160%">
      <feGaussianBlur stdDeviation="3.6"/>
    </filter>
    <linearGradient id="{{id}}-drum-cream" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D7BE98"/><stop offset="30%" stop-color="#FCF2DE"/>
      <stop offset="72%" stop-color="#F2DFBC"/><stop offset="100%" stop-color="#C6A77A"/>
    </linearGradient>
    <linearGradient id="{{id}}-drum-red" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8C221E"/><stop offset="38%" stop-color="#D8483E"/>
      <stop offset="76%" stop-color="#BA3028"/><stop offset="100%" stop-color="#781A17"/>
    </linearGradient>
    <clipPath id="{{id}}-shell-clip">
      <path d="M 20 62 L 20 154 C 20 174 58 186 103 186 C 148 186 186 174 186 154 L 186 62 C 186 82 148 94 103 94 C 58 94 20 82 20 62 Z"/>
    </clipPath>
  </defs>
  <g id="{{id}}-striped-drum" stroke-linejoin="round">
    <ellipse cx="103" cy="182" rx="90" ry="13" fill="#3B1D0A" opacity="0.28" filter="url(#{{id}}-sh)"/>

    <!-- Cylindrical painted drum shell with crimson & cream triangles -->
    <g clip-path="url(#{{id}}-shell-clip)">
      <rect x="18" y="58" width="170" height="132" fill="url(#{{id}}-drum-cream)"/>
      <polygon points="18,162 28,74 52,174" fill="url(#{{id}}-drum-red)" stroke="${INK.deep}" stroke-width="1.5"/>
      <polygon points="52,174 82,84 114,182" fill="url(#{{id}}-drum-red)" stroke="${INK.deep}" stroke-width="1.5"/>
      <polygon points="114,182 144,84 170,174" fill="url(#{{id}}-drum-red)" stroke="${INK.deep}" stroke-width="1.5"/>
      <polygon points="170,174 186,74 196,162" fill="url(#{{id}}-drum-red)" stroke="${INK.deep}" stroke-width="1.5"/>
      <rect x="18" y="58" width="170" height="132" fill="url(#{{id}}-tooth-a)" opacity="0.72"/>
    </g>
    <path d="M 20 62 L 20 154 C 20 174 58 186 103 186 C 148 186 186 174 186 154 L 186 62"
          fill="none" stroke="${INK.deep}" stroke-width="2.2"/>

    <!-- Bottom oak rim hoop with brass studs -->
    <path d="M 16 146 C 16 168 56 180 103 180 C 150 180 190 168 190 146 L 190 160 C 190 182 150 192 103 192 C 56 192 16 182 16 160 Z"
          fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <path d="M 16 146 C 16 168 56 180 103 180 C 150 180 190 168 190 146 L 190 160 C 190 182 150 192 103 192 C 56 192 16 182 16 160 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.46"/>

    <!-- Stretched parchment drumhead -->
    <ellipse cx="103" cy="60" rx="87" ry="30" fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.2"/>
    <ellipse cx="103" cy="59" rx="77" ry="24" fill="#FAF0DA" stroke="${INK.deep}" stroke-width="1.75"/>
    <ellipse cx="103" cy="59" rx="76" ry="23" fill="url(#{{id}}-tooth-a)" opacity="0.60"/>
    <ellipse cx="108" cy="55" rx="56" ry="15" fill="#FFFDF4" opacity="0.56"/>

    <!-- Top wooden hoop collar & brass tension studs -->
    <path d="M 16 60 C 16 82 56 94 103 94 C 150 94 190 82 190 60 L 190 73 C 190 95 150 106 103 106 C 56 106 16 95 16 73 Z"
          fill="url(#{{id}}-oak-h)" stroke="${INK.deep}" stroke-width="2.1"/>
    <path d="M 16 60 C 16 82 56 94 103 94 C 150 94 190 82 190 60 L 190 73 C 190 95 150 106 103 106 C 56 106 16 95 16 73 Z"
          fill="url(#{{id}}-wood-h)" opacity="0.46"/>
    <g fill="url(#{{id}}-gold-star)" stroke="${INK.deep}" stroke-width="1.05">
      <circle cx="38" cy="88" r="3.2"/><circle cx="70" cy="96" r="3.2"/><circle cx="103" cy="99" r="3.2"/>
      <circle cx="136" cy="96" r="3.2"/><circle cx="168" cy="88" r="3.2"/>
      <circle cx="44" cy="176" r="3.0"/><circle cx="103" cy="185" r="3.0"/><circle cx="162" cy="176" r="3.0"/>
    </g>

    <!-- Two turned honey-oak drumsticks resting cleanly across the parchment drumhead with cast shadows -->
    <g id="{{id}}-drumsticks">
      <line x1="68" y1="68" x2="146" y2="20" stroke="#5A3012" stroke-width="6.5" stroke-linecap="round" opacity="0.22"/>
      <line x1="98" y1="74" x2="174" y2="30" stroke="#5A3012" stroke-width="6.5" stroke-linecap="round" opacity="0.22"/>

      <line x1="68" y1="62" x2="146" y2="12" stroke="${INK.deep}" stroke-width="8.4" stroke-linecap="round"/>
      <line x1="68" y1="62" x2="146" y2="12" stroke="#EBC06E" stroke-width="4.8" stroke-linecap="round"/>
      <circle cx="66" cy="63" r="7.2" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="1.9"/>

      <line x1="98" y1="68" x2="174" y2="22" stroke="${INK.deep}" stroke-width="8.4" stroke-linecap="round"/>
      <line x1="98" y1="68" x2="174" y2="22" stroke="#F6CF80" stroke-width="4.8" stroke-linecap="round"/>
      <circle cx="96" cy="69" r="7.2" fill="url(#{{id}}-oak-top)" stroke="${INK.deep}" stroke-width="1.9"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 6. PAIR 3 — SHELF TOYS (Plush Mohair Teddy Bear & Handcrafted Fox Hand Puppet)
 * ============================================================================ */

const playroomShelfA: SvgAssetDef = {
  id: 'playroom-shelf-a',
  name: 'Teddy bear',
  ariaLabel: 'Plush golden-honey mohair seated teddy bear with soft fur texture, stitched snout, cream paw pads, and crimson satin ribbon bow',
  viewBox: '0 0 240 240',
  thumbnailViewBox: '16 14 208 214',
  anchor: { x: 120, y: 222 },
  group: 'room-pair',
  body: `
  <defs>
    ${plushFurPattern('{{id}}', '#7D4B22', '#FFF4DA', 1061)}
    <filter id="{{id}}-sh" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="3.0"/>
    </filter>
    <radialGradient id="{{id}}-fur" cx="42%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#ECC082"/><stop offset="54%" stop-color="#CC9354"/><stop offset="100%" stop-color="#96602E"/>
    </radialGradient>
    <radialGradient id="{{id}}-pad" cx="45%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#FFF0CE"/><stop offset="100%" stop-color="#DCBA84"/>
    </radialGradient>
    <linearGradient id="{{id}}-bow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E45246"/><stop offset="56%" stop-color="#B82F28"/><stop offset="100%" stop-color="#801A18"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-teddy-bear" stroke-linejoin="round">
    <ellipse cx="120" cy="222" rx="76" ry="11" fill="#3B1D0A" opacity="0.28" filter="url(#{{id}}-sh)"/>

    <!-- Rounded fuzzy ears -->
    <circle cx="72" cy="46" r="22" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.3"/>
    <circle cx="72" cy="46" r="21" fill="url(#{{id}}-fur-tex)"/>
    <circle cx="72" cy="47" r="11" fill="#8C592C" opacity="0.65"/>
    <circle cx="168" cy="46" r="22" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.3"/>
    <circle cx="168" cy="46" r="21" fill="url(#{{id}}-fur-tex)"/>
    <circle cx="168" cy="47" r="11" fill="#8C592C" opacity="0.65"/>

    <!-- Plump mohair seated torso -->
    <ellipse cx="120" cy="164" rx="58" ry="52" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.35"/>
    <ellipse cx="120" cy="164" rx="57" ry="51" fill="url(#{{id}}-fur-tex)"/>
    <ellipse cx="120" cy="170" rx="34" ry="32" fill="#F2CFA0" opacity="0.44"/>

    <!-- Soft plush teddy arms -->
    <ellipse cx="64" cy="154" rx="22" ry="38" transform="rotate(18 64 154)" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.3"/>
    <ellipse cx="64" cy="154" rx="21" ry="37" transform="rotate(18 64 154)" fill="url(#{{id}}-fur-tex)"/>
    <ellipse cx="176" cy="154" rx="22" ry="38" transform="rotate(-18 176 154)" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.3"/>
    <ellipse cx="176" cy="154" rx="21" ry="37" transform="rotate(-18 176 154)" fill="url(#{{id}}-fur-tex)"/>

    <!-- Seated legs with cream oval paw pads -->
    <g id="{{id}}-paws">
      <ellipse cx="75" cy="198" rx="29" ry="27" transform="rotate(-14 75 198)" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.3"/>
      <ellipse cx="74" cy="200" rx="18" ry="17" transform="rotate(-14 74 200)" fill="url(#{{id}}-pad)" stroke="${INK.soft}" stroke-width="1.35"/>
      <ellipse cx="165" cy="198" rx="29" ry="27" transform="rotate(14 165 198)" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.3"/>
      <ellipse cx="166" cy="200" rx="18" ry="17" transform="rotate(14 166 200)" fill="url(#{{id}}-pad)" stroke="${INK.soft}" stroke-width="1.35"/>
    </g>

    <!-- Crimson satin neck ribbon bow -->
    <g id="{{id}}-ribbon">
      <path d="M 114 132 L 94 174 L 108 172 L 118 138 Z" fill="url(#{{id}}-bow)" stroke="${INK.deep}" stroke-width="1.8"/>
      <path d="M 126 132 L 146 174 L 132 172 L 122 138 Z" fill="url(#{{id}}-bow)" stroke="${INK.deep}" stroke-width="1.8"/>
      <path d="M 118 128 C 96 112 78 120 82 136 C 86 150 104 144 118 136 Z" fill="url(#{{id}}-bow)" stroke="${INK.deep}" stroke-width="2.0"/>
      <path d="M 122 128 C 144 112 162 120 158 136 C 154 150 136 144 122 136 Z" fill="url(#{{id}}-bow)" stroke="${INK.deep}" stroke-width="2.0"/>
      <circle cx="120" cy="132" r="8.5" fill="#D83F36" stroke="${INK.deep}" stroke-width="1.8"/>
    </g>

    <!-- Round plush teddy head -->
    <g id="{{id}}-head">
      <ellipse cx="120" cy="84" rx="54" ry="48" fill="url(#{{id}}-fur)" stroke="${INK.deep}" stroke-width="2.35"/>
      <ellipse cx="120" cy="84" rx="53" ry="47" fill="url(#{{id}}-fur-tex)"/>
      <ellipse cx="120" cy="99" rx="22" ry="17" fill="url(#{{id}}-pad)" stroke="${INK.soft}" stroke-width="1.4"/>
      <path d="M 112 91 Q 120 88 128 91 Q 124 100 120 101 Q 116 100 112 91 Z" fill="#321B0E"/>
      <path d="M 120 101 L 120 108 M 112 106 Q 120 112 128 106" fill="none" stroke="#321B0E" stroke-width="2.0" stroke-linecap="round"/>
      <circle cx="99" cy="78" r="6.0" fill="#2A160B"/><circle cx="97" cy="76" r="2.0" fill="#FFFDF5"/>
      <circle cx="141" cy="78" r="6.0" fill="#2A160B"/><circle cx="139" cy="76" r="2.0" fill="#FFFDF5"/>
      <path d="M 120 40 L 120 56" stroke="${INK.soft}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.55"/>
    </g>
  </g>`,
};

const playroomShelfB: SvgAssetDef = {
  id: 'playroom-shelf-b',
  name: 'Fox puppet',
  ariaLabel: 'Handcrafted russet-orange wool-felt fox hand puppet with fluffy cream cheeks, dark ear tips, waving brown paws, and open cuff',
  viewBox: '0 0 240 240',
  thumbnailViewBox: '16 14 208 214',
  anchor: { x: 120, y: 222 },
  group: 'room-pair',
  body: `
  <defs>
    ${plushFurPattern('{{id}}', '#8C380E', '#FFE6B8', 1065)}
    <filter id="{{id}}-sh" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="3.0"/>
    </filter>
    <radialGradient id="{{id}}-fox-fur" cx="44%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#FA9C4E"/><stop offset="54%" stop-color="#E27128"/><stop offset="100%" stop-color="#B04A14"/>
    </radialGradient>
    <linearGradient id="{{id}}-fox-tunic" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F68F40"/><stop offset="62%" stop-color="#DC6B22"/><stop offset="100%" stop-color="#A64411"/>
    </linearGradient>
    <linearGradient id="{{id}}-cream-fur" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF5"/><stop offset="100%" stop-color="#ECD9BC"/>
    </linearGradient>
  </defs>
  <g id="{{id}}-fox-puppet" stroke-linejoin="round">
    <ellipse cx="120" cy="222" rx="60" ry="10" fill="#3B1D0A" opacity="0.26" filter="url(#{{id}}-sh)"/>

    <!-- Wool-felt hand-puppet tunic & outstretched waving paws -->
    <g id="{{id}}-tunic">
      <path d="M 74 214 C 72 178 75 154 78 144 L 34 118 C 24 110 28 94 42 94 C 52 94 74 110 92 122 L 148 122 C 166 110 188 94 198 94 C 212 94 216 110 206 118 L 162 144 C 165 154 168 178 166 214 C 150 226 90 226 74 214 Z"
            fill="url(#{{id}}-fox-tunic)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 74 214 C 72 178 75 154 78 144 L 34 118 C 24 110 28 94 42 94 C 52 94 74 110 92 122 L 148 122 C 166 110 188 94 198 94 C 212 94 216 110 206 118 L 162 144 C 165 154 168 178 166 214 Z"
            fill="url(#{{id}}-fur-tex)"/>
      <path d="M 34 118 C 24 110 28 94 42 94 C 48 94 54 98 60 102 L 48 126 Z" fill="#52301E" stroke="${INK.deep}" stroke-width="1.95"/>
      <path d="M 206 118 C 216 110 212 94 198 94 C 192 94 186 98 180 102 L 192 126 Z" fill="#52301E" stroke="${INK.deep}" stroke-width="1.95"/>
      <ellipse cx="120" cy="174" rx="24" ry="28" fill="url(#{{id}}-cream-fur)" opacity="0.34"/>
      <ellipse cx="120" cy="214" rx="46" ry="11" fill="#7D3211" stroke="${INK.deep}" stroke-width="2.0"/>
      <ellipse cx="120" cy="215" rx="35" ry="6.5" fill="#4C1D09"/>
      <path d="M 84 148 L 82 202 M 156 148 L 158 202" stroke="#FCE3C0" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.52"/>
    </g>

    <!-- Pointed fox ears with dark brown tips -->
    <g id="{{id}}-ears">
      <path d="M 74 68 L 62 22 C 62 18 70 18 76 22 L 106 50 Z" fill="url(#{{id}}-fox-fur)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 65 34 L 62 22 C 62 18 70 18 76 22 L 84 30 Z" fill="#46281A"/>
      <path d="M 78 62 L 73 36 L 96 52 Z" fill="url(#{{id}}-cream-fur)"/>

      <path d="M 166 68 L 178 22 C 178 18 170 18 164 22 L 134 50 Z" fill="url(#{{id}}-fox-fur)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 175 34 L 178 22 C 178 18 170 18 164 22 L 156 30 Z" fill="#46281A"/>
      <path d="M 162 62 L 167 36 L 144 52 Z" fill="url(#{{id}}-cream-fur)"/>
    </g>

    <!-- Fox head with fluffy scalloped cream cheeks -->
    <g id="{{id}}-head">
      <path d="M 62 88 C 62 56 88 42 120 42 C 152 42 178 56 178 88 C 178 114 152 132 120 132 C 88 132 62 114 62 88 Z"
            fill="url(#{{id}}-fox-fur)" stroke="${INK.deep}" stroke-width="2.35"/>
      <path d="M 62 88 C 62 56 88 42 120 42 C 152 42 178 56 178 88 C 178 114 152 132 120 132 C 88 132 62 114 62 88 Z"
            fill="url(#{{id}}-fur-tex)"/>
      <path d="M 62 92 C 74 88 92 92 108 102 C 114 96 126 96 132 102 C 148 92 166 88 178 92 C 174 114 150 132 120 132 C 90 132 66 114 62 92 Z"
            fill="url(#{{id}}-cream-fur)" stroke="${INK.deep}" stroke-width="1.8"/>
      <circle cx="96" cy="80" r="6.0" fill="#2A160B"/><circle cx="94.5" cy="78" r="2.0" fill="#FFFFFF"/>
      <circle cx="144" cy="80" r="6.0" fill="#2A160B"/><circle cx="142.5" cy="78" r="2.0" fill="#FFFFFF"/>
      <ellipse cx="120" cy="102" rx="7.4" ry="5.4" fill="#2A160B"/>
      <ellipse cx="118" cy="100.5" rx="2.2" ry="1.4" fill="#FFFFFF" opacity="0.56"/>
      <path d="M 120 107 L 120 114 M 109 112 Q 120 120 131 112" fill="none" stroke="#2A160B" stroke-width="2.0" stroke-linecap="round"/>
    </g>
  </g>`,
};

/* ============================================================================
 * 7. PLAYROOM ROOM DEFINITION & CALIBRATED SLOTS (10-Playroom.png <= 2.0 pp)
 * ============================================================================ */

export const playroomArt: RoomArtDefinition = {
  roomId: 'playroom',
  name: 'Playroom',
  storey: 4,
  column: 'Left',
  family: 'Traditional',
  lookNames: ['The Toybox', 'The Puppet Show'],
  shell: playroomShell,
  shellOverlay: playroomShellOverlay,
  supportingAssets: [
    playroomWallMustard,
    playroomWallButter,
    playroomFloorOak,
    playroomBuntingPrimary,
    playroomRugStriped,
    playroomRugChecker,
    playroomBlocksTower,
    playroomCornerClear,
  ],
  pairAssets: [
    playroomToyA,
    playroomToyB,
    playroomFloorToyA,
    playroomFloorToyB,
    playroomShelfA,
    playroomShelfB,
  ],
  slots: [
    {
      slotId: 'wallpaper',
      label: 'Wall finish',
      slotType: 'wallpaper',
      x: 54,
      y: 60,
      width: 892,
      height: 520,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
      hotspot: { x: 465, y: 205 },
    },
    {
      slotId: 'floor',
      label: 'Flooring',
      slotType: 'floor',
      x: 54,
      y: 552,
      width: 892,
      height: 206,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
      hotspot: { x: 860, y: 710 },
    },
    {
      slotId: 'wall-art',
      label: 'Wall bunting',
      slotType: 'wall-art',
      x: 288,
      y: 80,
      width: 436,
      height: 128,
      zIndex: 30,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
      hotspot: { x: 472, y: 146 },
    },
    {
      slotId: 'rug',
      label: 'Playroom rug',
      slotType: 'rug',
      x: 72,
      y: 602,
      width: 856,
      height: 132,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
      hotspot: { x: 240, y: 706 },
    },
    {
      slotId: 'corner-accent',
      label: 'Play corner',
      slotType: 'accessory',
      x: 642,
      y: 336,
      width: 276,
      height: 276,
      zIndex: 45,
      editable: true,
      hotspot: { x: 808, y: 492 },
    },
    {
      slotId: 'toy',
      label: 'Centrepiece toy',
      slotType: 'feature',
      x: 112,
      y: 242,
      width: 524,
      height: 398,
      zIndex: 50,
      subAnchors: {
        horse: { x: 112, y: 242, width: 524, height: 398, zIndex: 50 },
        stage: { x: 282, y: 194, width: 410, height: 438, zIndex: 50 },
      },
      editable: true,
      hotspot: { x: 398, y: 448 },
    },
    {
      slotId: 'floor-toy',
      label: 'Floor toy',
      slotType: 'accessory',
      x: 522,
      y: 576,
      width: 384,
      height: 142,
      zIndex: 70,
      subAnchors: {
        right: { x: 522, y: 576, width: 384, height: 142, zIndex: 70 },
        left: { x: 80, y: 478, width: 206, height: 196, zIndex: 70 },
      },
      editable: true,
      hotspot: { x: 705, y: 658 },
    },
    {
      slotId: 'shelf',
      label: 'Shelf toy',
      slotType: 'tabletop',
      x: 682,
      y: 152,
      width: 142,
      height: 144,
      zIndex: 65,
      editable: true,
      acceptsSharedTypes: ['tabletop', 'accessory'],
      hotspot: { x: 752, y: 224 },
    },
  ],
  catalogueItems: [
    {
      assetId: 'playroom-toy-a',
      slotId: 'toy',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Woodland Friends'],
      stripOrder: 1,
    },
    {
      assetId: 'playroom-toy-b',
      slotId: 'toy',
      slotType: 'feature',
      category: 'special-room-features',
      tier: 'Special',
      starter: false,
      collections: ['Candy Kingdom', 'Enchanted Castle'],
      stripOrder: 2,
    },
    {
      assetId: 'playroom-floor-toy-a',
      slotId: 'floor-toy',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Dinosaur Adventure'],
      stripOrder: 3,
    },
    {
      assetId: 'playroom-floor-toy-b',
      slotId: 'floor-toy',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['Candy Kingdom', 'Rainbow Dreams'],
      stripOrder: 4,
    },
    {
      assetId: 'playroom-shelf-a',
      slotId: 'shelf',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Woodland Friends', 'English Country Cottage'],
      crossRoomCompatible: true,
      stripOrder: 5,
    },
    {
      assetId: 'playroom-shelf-b',
      slotId: 'shelf',
      slotType: 'tabletop',
      category: 'small-decorations',
      tier: 'Special',
      starter: false,
      collections: ['Woodland Friends', 'Fairy Garden'],
      crossRoomCompatible: true,
      stripOrder: 6,
    },
    {
      assetId: 'playroom-wall-mustard',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-wall-butter',
      slotId: 'wallpaper',
      slotType: 'wallpaper',
      category: 'wallpaper',
      tier: 'Standard',
      starter: false,
      freeStarterAlt: true,
      collections: ['Rainbow Dreams', 'English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-floor-oak',
      slotId: 'floor',
      slotType: 'floor',
      category: 'flooring',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-bunting-primary',
      slotId: 'wall-art',
      slotType: 'wall-art',
      category: 'pictures',
      tier: 'Standard',
      starter: true,
      collections: ['Rainbow Dreams', 'Candy Kingdom'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-rug-striped',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Standard',
      starter: true,
      collections: ['English Country Cottage', 'Rainbow Dreams'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-rug-checker',
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs',
      tier: 'Special',
      starter: false,
      collections: ['Candy Kingdom', 'Strawberry Garden'],
      crossRoomCompatible: true,
    },
    {
      assetId: 'playroom-blocks-tower',
      slotId: 'corner-accent',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: true,
      collections: ['Candy Kingdom', 'Dinosaur Adventure'],
    },
    {
      assetId: 'playroom-corner-clear',
      slotId: 'corner-accent',
      slotType: 'accessory',
      category: 'small-decorations',
      tier: 'Standard',
      starter: false,
      freeStarterAlt: true,
      collections: ['English Country Cottage'],
    },
  ],
  lookA: {
    wallpaper: 'playroom-wall-mustard',
    floor: 'playroom-floor-oak',
    'wall-art': 'playroom-bunting-primary',
    rug: 'playroom-rug-striped',
    'corner-accent': 'playroom-blocks-tower',
    toy: 'playroom-toy-a',
    'floor-toy': 'playroom-floor-toy-a',
    shelf: 'playroom-shelf-a',
  },
  lookB: {
    wallpaper: 'playroom-wall-butter',
    floor: 'playroom-floor-oak',
    'wall-art': 'playroom-bunting-primary',
    rug: 'playroom-rug-checker',
    'corner-accent': 'playroom-corner-clear',
    toy: 'playroom-toy-b',
    'floor-toy': 'playroom-floor-toy-b',
    shelf: 'playroom-shelf-b',
  },
  starterLayout: {
    wallpaper: 'playroom-wall-mustard',
    floor: 'playroom-floor-oak',
    'wall-art': 'playroom-bunting-primary',
    rug: 'playroom-rug-striped',
    'corner-accent': 'playroom-blocks-tower',
    toy: 'playroom-toy-a',
    'floor-toy': 'playroom-floor-toy-a',
    shelf: 'playroom-shelf-a',
  },
};
