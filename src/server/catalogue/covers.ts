const ALLOWED_COVER_HOSTS = new Set<string>([
  'covers.openlibrary.org',
  'books.google.com',
  'books.googleusercontent.com',
]);

const ALLOWED_LOCAL_ASSET_PREFIX = 'asset:';

export const FALLBACK_COVER_ASSET = 'asset:library-book-fallback';

/**
 * Validates and normalises a book cover URL against a strict host allowlist to prevent SSRF,
 * script injection, or arbitrary remote fetches.
 * - Accepts internal local SVG asset references (`asset:library-book-...`)
 * - Accepts safe root-relative app paths (`/api/covers/...` or `/icons/...`, never `//`)
 * - Accepts HTTPS URLs (upgrading http->https only for allowlisted Google Books hosts)
 *   strictly from `covers.openlibrary.org`, `books.google.com`, or `books.googleusercontent.com`
 * - Rejects credentials, non-standard ports, data:/javascript: URIs, and all other hosts.
 */
export function sanitizeCoverUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) {
    return null;
  }

  if (trimmed.startsWith(ALLOWED_LOCAL_ASSET_PREFIX)) {
    const assetId = trimmed.slice(ALLOWED_LOCAL_ASSET_PREFIX.length);
    if (/^[a-z0-9-]+$/.test(assetId)) {
      return trimmed;
    }
    return null;
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    if (/^\/[a-zA-Z0-9/_.-]+$/.test(trimmed)) {
      return trimmed;
    }
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const hostname = parsed.hostname.toLowerCase();
  if (!ALLOWED_COVER_HOSTS.has(hostname)) {
    return null;
  }

  if (parsed.username || parsed.password) {
    return null;
  }

  if (parsed.port && parsed.port !== '443' && parsed.port !== '80') {
    return null;
  }

  if (parsed.protocol === 'http:') {
    if (
      hostname === 'books.google.com' ||
      hostname === 'books.googleusercontent.com' ||
      hostname === 'covers.openlibrary.org'
    ) {
      parsed.protocol = 'https:';
      if (parsed.port === '80') {
        parsed.port = '';
      }
    } else {
      return null;
    }
  } else if (parsed.protocol !== 'https:') {
    return null;
  }

  return parsed.toString();
}

export function isAllowedCoverHost(hostname: string): boolean {
  return ALLOWED_COVER_HOSTS.has(hostname.toLowerCase());
}

export type BookColourSeed =
  | 'berry'
  | 'moss'
  | 'ochre'
  | 'plum'
  | 'slate'
  | 'terracotta'
  | 'sage'
  | 'indigo'
  | 'honey'
  | 'rosewood';

const BOOK_COLOUR_SEEDS: readonly BookColourSeed[] = [
  'berry',
  'moss',
  'ochre',
  'plum',
  'slate',
  'terracotta',
  'sage',
  'indigo',
  'honey',
  'rosewood',
];

/**
 * Generates a deterministic warm storybook colour seed for decorative or fallback book spines.
 */
export function deriveBookColourSeed(title: string, author?: string | null): BookColourSeed {
  const input = `${title.trim().toLowerCase()}|${(author ?? '').trim().toLowerCase()}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return BOOK_COLOUR_SEEDS[Math.abs(hash) % BOOK_COLOUR_SEEDS.length]!;
}

interface FallbackCoverTheme {
  clothTop: string;
  clothMid: string;
  clothDeep: string;
  spineLight: string;
  spineDark: string;
  foilLight: string;
  foilMid: string;
  foilDeep: string;
  skyTop: string;
  skyBottom: string;
  accent: string;
}

const FALLBACK_COVER_THEMES: Record<BookColourSeed, FallbackCoverTheme> = {
  berry: {
    clothTop: '#9B3F4A',
    clothMid: '#732732',
    clothDeep: '#4B161F',
    spineLight: '#84313C',
    spineDark: '#3A1018',
    foilLight: '#FFF5C4',
    foilMid: '#F2CA6B',
    foilDeep: '#B37B22',
    skyTop: '#4A1B2A',
    skyBottom: '#8C4B5C',
    accent: '#F6A7B8',
  },
  moss: {
    clothTop: '#4A7341',
    clothMid: '#2F522C',
    clothDeep: '#1D361C',
    spineLight: '#3D6236',
    spineDark: '#162A15',
    foilLight: '#FFF5C0',
    foilMid: '#F1CB68',
    foilDeep: '#AE7720',
    skyTop: '#213D31',
    skyBottom: '#78A26A',
    accent: '#CFE482',
  },
  ochre: {
    clothTop: '#B57B35',
    clothMid: '#8C5820',
    clothDeep: '#5D3711',
    spineLight: '#9C6628',
    spineDark: '#47280B',
    foilLight: '#FFF8CE',
    foilMid: '#F7D77A',
    foilDeep: '#B4791E',
    skyTop: '#6A4728',
    skyBottom: '#E0AC5C',
    accent: '#FFF2B2',
  },
  plum: {
    clothTop: '#76508C',
    clothMid: '#513366',
    clothDeep: '#331D44',
    spineLight: '#634078',
    spineDark: '#261435',
    foilLight: '#FFF4C4',
    foilMid: '#F3CB6E',
    foilDeep: '#AF7822',
    skyTop: '#251942',
    skyBottom: '#6E5390',
    accent: '#FDE696',
  },
  slate: {
    clothTop: '#436B80',
    clothMid: '#2A4B5E',
    clothDeep: '#193140',
    spineLight: '#365B6F',
    spineDark: '#132531',
    foilLight: '#FFF5C4',
    foilMid: '#F0CA6C',
    foilDeep: '#AA7420',
    skyTop: '#264663',
    skyBottom: '#8BB8D4',
    accent: '#FCE59E',
  },
  terracotta: {
    clothTop: '#B3583D',
    clothMid: '#873A25',
    clothDeep: '#5B2315',
    spineLight: '#9A4730',
    spineDark: '#45190E',
    foilLight: '#FFF6C8',
    foilMid: '#F6D172',
    foilDeep: '#B0741D',
    skyTop: '#562A24',
    skyBottom: '#D68963',
    accent: '#FFE59D',
  },
  sage: {
    clothTop: '#5C825B',
    clothMid: '#3F6040',
    clothDeep: '#273F29',
    spineLight: '#4D714D',
    spineDark: '#1D311F',
    foilLight: '#FFF6C4',
    foilMid: '#F2CE70',
    foilDeep: '#AC7620',
    skyTop: '#32523E',
    skyBottom: '#9EC088',
    accent: '#FFF7D6',
  },
  indigo: {
    clothTop: '#42538B',
    clothMid: '#2B3865',
    clothDeep: '#1A2344',
    spineLight: '#354577',
    spineDark: '#121933',
    foilLight: '#FFF6C4',
    foilMid: '#F5CF6E',
    foilDeep: '#B07820',
    skyTop: '#161F42',
    skyBottom: '#4E639B',
    accent: '#FFF2B2',
  },
  honey: {
    clothTop: '#A87836',
    clothMid: '#7E551F',
    clothDeep: '#543610',
    spineLight: '#926528',
    spineDark: '#3E270B',
    foilLight: '#FFF9D0',
    foilMid: '#F7D980',
    foilDeep: '#AD741C',
    skyTop: '#523819',
    skyBottom: '#D49E4F',
    accent: '#FFF5BE',
  },
  rosewood: {
    clothTop: '#914858',
    clothMid: '#682D3B',
    clothDeep: '#431A24',
    spineLight: '#7C3948',
    spineDark: '#32121B',
    foilLight: '#FFF5C8',
    foilMid: '#F4CE74',
    foilDeep: '#AE7622',
    skyTop: '#441C2B',
    skyBottom: '#9B5B6E',
    accent: '#FCE49D',
  },
};

function escapeXmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanPlainText(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Deterministically wraps plain text into balanced lines, splitting overlong unbroken words
 * cleanly with hyphens so rendered SVG titles and authors never clip past the gilt border.
 */
function wrapCoverText(raw: string, maxCharsPerLine: number, maxLines: number): string[] {
  const cleaned = cleanPlainText(raw);
  if (!cleaned) return [];

  const tokens: string[] = [];
  for (const word of cleaned.split(' ')) {
    if (word.length <= maxCharsPerLine) {
      tokens.push(word);
    } else {
      let rest = word;
      while (rest.length > maxCharsPerLine) {
        const chunkLen = Math.max(2, maxCharsPerLine - 1);
        tokens.push(`${rest.slice(0, chunkLen)}-`);
        rest = rest.slice(chunkLen);
      }
      if (rest) tokens.push(rest);
    }
  }

  const lines: string[] = [];
  let current = '';
  let truncated = false;

  for (const token of tokens) {
    if (!current) {
      current = token;
      continue;
    }
    const candidate = `${current} ${token}`;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      lines.push(current);
      if (lines.length === maxLines) {
        truncated = true;
        current = '';
        break;
      }
      current = token;
    }
  }

  if (current) {
    if (lines.length < maxLines) {
      lines.push(current);
    } else {
      truncated = true;
    }
  }

  if (truncated && lines.length > 0) {
    const lastIdx = lines.length - 1;
    const base = lines[lastIdx]!.replace(/[-.,;:\s]+$/, '');
    const clipped =
      base.length >= maxCharsPerLine ? base.slice(0, Math.max(1, maxCharsPerLine - 1)) : base;
    lines[lastIdx] = `${clipped}\u2026`;
  }

  return lines;
}

/**
 * Illustrated arched vignette motif inside `cx=132, cy=80` (arch bounds x=92..172, y=38..122),
 * paired deterministically to each of the 10 storybook colour seeds.
 */
function renderSeedVignetteMarkup(seed: BookColourSeed, theme: FallbackCoverTheme): string {
  switch (seed) {
    case 'berry':
      return `
      <path d="M96 112 Q114 96 132 104 Q150 96 168 112 L168 122 L96 122 Z" fill="#46202C"/>
      <path d="M114 106 C122 86 134 72 146 58" fill="none" stroke="#8EB160" stroke-width="2.2"/>
      <ellipse cx="122" cy="84" rx="8" ry="4" transform="rotate(-36 122 84)" fill="#7EA34D" stroke="#3B2014" stroke-width="0.9"/>
      <ellipse cx="142" cy="76" rx="8" ry="4" transform="rotate(28 142 76)" fill="#7EA34D" stroke="#3B2014" stroke-width="0.9"/>
      <circle cx="128" cy="90" r="6.5" fill="#E35967" stroke="#4D1A1E" stroke-width="1.2"/>
      <circle cx="141" cy="94" r="5.5" fill="#D54657" stroke="#4D1A1E" stroke-width="1.2"/>
      <circle cx="136" cy="78" r="5" fill="#F07884" stroke="#4D1A1E" stroke-width="1.1"/>
      <circle cx="126" cy="88" r="1.5" fill="#FFE6B8"/>
      <circle cx="139" cy="92" r="1.3" fill="#FFE6B8"/>`;
    case 'moss':
      return `
      <path d="M92 104 Q132 94 172 106 L172 122 L92 122 Z" fill="#3B6131"/>
      <path d="M108 110 C112 86 122 68 144 58" fill="none" stroke="#6E4A2A" stroke-width="3.2"/>
      <path d="M106 60 Q104 82 108 98 M122 54 Q120 78 124 94 M142 56 Q146 78 140 96 M156 62 Q160 82 154 98"
            fill="none" stroke="${theme.accent}" stroke-width="2" opacity="0.9"/>
      <circle cx="132" cy="78" r="2.6" fill="#FFF8C8"/>
      <circle cx="146" cy="88" r="2" fill="#FFF8C8" opacity="0.85"/>`;
    case 'ochre':
      return `
      <circle cx="132" cy="82" r="15" fill="#FFF3B8" stroke="#A66B1A" stroke-width="1.4"/>
      <g stroke="#FCE084" stroke-width="1.8" opacity="0.9">
        <line x1="132" y1="54" x2="132" y2="62"/>
        <line x1="112" y1="62" x2="118" y2="68"/>
        <line x1="152" y1="62" x2="146" y2="68"/>
        <line x1="104" y1="82" x2="112" y2="82"/>
        <line x1="152" y1="82" x2="160" y2="82"/>
      </g>
      <path d="M92 108 Q112 94 130 104 Q148 92 172 106 L172 122 L92 122 Z" fill="#F6E5C0" opacity="0.86"/>`;
    case 'plum':
      return `
      <path d="M92 108 Q118 96 144 106 Q158 100 172 106 L172 122 L92 122 Z" fill="#3B2452"/>
      <path d="M142 92 C131 100 115 96 111 82 C107 70 115 57 128 55 C120 64 120 77 128 86 C133 91 138 92 142 92 Z"
            fill="url(#oms-cov-foil)" stroke="#754916" stroke-width="1.1"/>
      <path d="M144 64 L146.4 70.5 L153.2 71 L148 75.2 L149.6 81.8 L144 78.2 L138.4 81.8 L140 75.2 L134.8 71 L141.6 70.5 Z"
            fill="#FFF7C8" stroke="#8C591A" stroke-width="0.9"/>
      <circle cx="110" cy="60" r="1.6" fill="#FFF7CC"/>
      <circle cx="154" cy="92" r="1.5" fill="#FFF7CC"/>`;
    case 'slate':
      return `
      <rect x="92" y="96" width="80" height="26" fill="#3C6B8D"/>
      <path d="M96 106 Q114 101 132 106 Q150 111 168 106 M102 114 Q122 109 144 114" fill="none" stroke="#CFE9F7" stroke-width="1.5" opacity="0.72"/>
      <path d="M114 94 L150 94 L144 103 L120 103 Z" fill="#A65E32" stroke="#4A2512" stroke-width="1.3"/>
      <line x1="132" y1="60" x2="132" y2="94" stroke="#4A2512" stroke-width="1.8"/>
      <path d="M132 62 L150 90 L132 90 Z" fill="#FFF7E2" stroke="#5A3318" stroke-width="1.1"/>
      <path d="M130 68 L116 90 L130 90 Z" fill="#F2DEC0" stroke="#5A3318" stroke-width="1.1"/>
      <circle cx="152" cy="64" r="6" fill="#FCE59A" opacity="0.88"/>`;
    case 'terracotta':
      return `
      <path d="M92 106 Q132 98 172 108 L172 122 L92 122 Z" fill="#6D4B32"/>
      <rect x="114" y="82" width="36" height="26" rx="2" fill="#F6E5C6" stroke="#532A16" stroke-width="1.4"/>
      <path d="M108 84 L132 62 L156 84 Z" fill="#A83E30" stroke="#532A16" stroke-width="1.5"/>
      <rect x="142" y="64" width="6" height="12" fill="#8E4E34" stroke="#532A16" stroke-width="1.2"/>
      <path d="M145 60 Q148 54 144 50" fill="none" stroke="#FFF3DA" stroke-width="1.5" opacity="0.78"/>
      <rect x="126" y="90" width="12" height="18" rx="5" fill="#7D4927" stroke="#4E2612" stroke-width="1.2"/>
      <circle cx="120" cy="91" r="3.2" fill="#FCE28A" stroke="#532A16" stroke-width="1"/>`;
    case 'sage':
      return `
      <path d="M92 106 Q132 94 172 106 L172 122 L92 122 Z" fill="#3D6435"/>
      <path d="M132 108 L132 76" stroke="#365A2B" stroke-width="2"/>
      <ellipse cx="122" cy="96" rx="8" ry="3.8" transform="rotate(-24 122 96)" fill="#7EA94E" stroke="#365A2B" stroke-width="0.9"/>
      <ellipse cx="142" cy="96" rx="8" ry="3.8" transform="rotate(24 142 96)" fill="#7EA94E" stroke="#365A2B" stroke-width="0.9"/>
      <g fill="#FFFDF4" stroke="#5A391E" stroke-width="0.85">
        <circle cx="132" cy="64" r="5"/>
        <circle cx="141" cy="70" r="5"/>
        <circle cx="140" cy="80" r="5"/>
        <circle cx="132" cy="85" r="5"/>
        <circle cx="124" cy="80" r="5"/>
        <circle cx="123" cy="70" r="5"/>
      </g>
      <circle cx="132" cy="75" r="5.2" fill="#F6C84C" stroke="#9B6616" stroke-width="1"/>`;
    case 'indigo':
      return `
      <circle cx="132" cy="80" r="22" fill="none" stroke="#F6D884" stroke-width="1" stroke-dasharray="3 3" opacity="0.68"/>
      <path d="M132 54 L136.5 73 L156 80 L136.5 87 L132 106 L127.5 87 L108 80 L127.5 73 Z"
            fill="url(#oms-cov-foil)" stroke="#6E4412" stroke-width="1.2"/>
      <circle cx="132" cy="80" r="4.5" fill="#FFF9D6" stroke="#8C5818" stroke-width="1"/>
      <circle cx="110" cy="62" r="1.8" fill="#FFF7CC"/>
      <circle cx="154" cy="64" r="1.6" fill="#FFF7CC"/>
      <circle cx="112" cy="100" r="1.5" fill="#FFF7CC"/>
      <circle cx="152" cy="98" r="1.8" fill="#FFF7CC"/>`;
    case 'honey':
      return `
      <circle cx="132" cy="82" r="22" fill="#FFF6C0" opacity="0.28"/>
      <path d="M122 68 L142 68 L139 98 L125 98 Z" fill="#FFF5C4" stroke="#5A3314" stroke-width="1.5"/>
      <path d="M119 68 L132 57 L145 68 Z" fill="url(#oms-cov-foil)" stroke="#5A3314" stroke-width="1.4"/>
      <path d="M128 57 C128 52 136 52 136 57" fill="none" stroke="#5A3314" stroke-width="1.5"/>
      <rect x="121" y="98" width="22" height="5" rx="2" fill="url(#oms-cov-foil)" stroke="#5A3314" stroke-width="1.4"/>
      <path d="M132 76 L134 81.5 L139.8 82 L135.4 85.6 L136.8 91.2 L132 88 L127.2 91.2 L128.6 85.6 L124.2 82 L130 81.5 Z"
            fill="#F3B83A"/>`;
    case 'rosewood':
      return `
      <path d="M104 98 L110 74 Q121 70 132 76 Q143 70 154 74 L160 98 Q144 92 132 100 Q120 92 104 98 Z"
            fill="#FFF7E4" stroke="#5A2A20" stroke-width="1.4"/>
      <line x1="132" y1="76" x2="132" y2="100" stroke="#7A4434" stroke-width="1.2"/>
      <path d="M132 55 L134 61 L140 62 L135 66 L136.5 72 L132 68.5 L127.5 72 L129 66 L124 62 L130 61 Z"
            fill="#FFF4B8" stroke="#9B6618" stroke-width="0.9"/>
      <circle cx="116" cy="64" r="1.8" fill="#FFF7CC"/>
      <circle cx="148" cy="64" r="1.8" fill="#FFF7CC"/>`;
  }
}

/**
 * Generates a safe, self-contained local SVG fallback cover when no external cover is available.
 * Matches the storybook hardcover craft of `BookCoverView` and `library-*`: deterministic
 * 10-palette binding, sculpted spine with raised hubs, gilt double border, arched illustrated
 * vignette, warm cream page edges, wrapped typography, zero external requests, zero scripts,
 * and strictly XML-escaped plain text.
 */
export function renderLocalFallbackCoverSvg(title: string, author?: string | null): string {
  const cleanedTitle = cleanPlainText(title) || 'Untitled Book';
  const cleanedAuthor = cleanPlainText(author ?? '');
  const seed = deriveBookColourSeed(cleanedTitle, cleanedAuthor);
  const theme = FALLBACK_COVER_THEMES[seed];

  const compactTitle = cleanedTitle.length > 34;
  const veryLongTitle = cleanedTitle.length > 52;
  const titleFontSize = veryLongTitle ? 13.5 : compactTitle ? 15.5 : 17.5;
  const titleMaxChars = veryLongTitle ? 19 : compactTitle ? 16 : 14;
  const titleLines = wrapCoverText(cleanedTitle.slice(0, 96), titleMaxChars, 4);
  const titleLineHeight = veryLongTitle ? 18 : compactTitle ? 20.5 : 23;

  const authorLines = cleanedAuthor ? wrapCoverText(cleanedAuthor.slice(0, 64), 21, 2) : [];

  const titleBlockHeight = titleLines.length * titleLineHeight;
  const titleCenterY = authorLines.length > 0 ? 196 : 210;
  const titleStartY = Math.round(titleCenterY - titleBlockHeight / 2 + titleFontSize * 0.78);

  const titleTspans = titleLines
    .map(
      (line, idx) =>
        `    <tspan x="132" y="${titleStartY + idx * titleLineHeight}">${escapeXmlText(line)}</tspan>`,
    )
    .join('\n');

  const authorStartY = authorLines.length === 2 ? 266 : 274;
  const authorMarkup =
    authorLines.length > 0
      ? [
          '  <line x1="88" y1="250" x2="176" y2="250" stroke="url(#oms-cov-foil)" stroke-width="1" opacity="0.65"/>',
          '  <text text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-style="italic" fill="#F9E7BA">',
          ...authorLines.map(
            (line, idx) =>
              `    <tspan x="132" y="${authorStartY + idx * 15}">${escapeXmlText(line)}</tspan>`,
          ),
          '  </text>',
        ].join('\n')
      : '  <path d="M104 274 Q118 266 132 273 Q146 266 160 274" fill="none" stroke="url(#oms-cov-foil)" stroke-width="1.5" opacity="0.82"/>\n  <path d="M132 266 L136 273 L132 280 L128 273 Z" fill="url(#oms-cov-foil)"/>';

  const ariaLabel = escapeXmlText(
    cleanedAuthor
      ? `Storybook cover for ${cleanedTitle} by ${cleanedAuthor}`
      : `Storybook cover for ${cleanedTitle}`,
  );

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340" role="img" aria-label="${ariaLabel}">`,
    '  <defs>',
    '    <linearGradient id="oms-cov-bg" x1="0.08" y1="0" x2="0.96" y2="1">',
    `      <stop offset="0" stop-color="${theme.clothTop}"/>`,
    `      <stop offset="0.52" stop-color="${theme.clothMid}"/>`,
    `      <stop offset="1" stop-color="${theme.clothDeep}"/>`,
    '    </linearGradient>',
    '    <linearGradient id="oms-cov-spine" x1="0" y1="0" x2="1" y2="0">',
    `      <stop offset="0" stop-color="${theme.spineDark}"/>`,
    `      <stop offset="0.38" stop-color="${theme.spineLight}"/>`,
    `      <stop offset="0.78" stop-color="${theme.clothDeep}"/>`,
    `      <stop offset="1" stop-color="${theme.spineDark}"/>`,
    '    </linearGradient>',
    '    <linearGradient id="oms-cov-foil" x1="0" y1="0" x2="1" y2="1">',
    `      <stop offset="0" stop-color="${theme.foilLight}"/>`,
    `      <stop offset="0.45" stop-color="${theme.foilMid}"/>`,
    `      <stop offset="1" stop-color="${theme.foilDeep}"/>`,
    '    </linearGradient>',
    '    <linearGradient id="oms-cov-sky" x1="0" y1="0" x2="0" y2="1">',
    `      <stop offset="0" stop-color="${theme.skyTop}"/>`,
    `      <stop offset="1" stop-color="${theme.skyBottom}"/>`,
    '    </linearGradient>',
    '    <linearGradient id="oms-cov-pages" x1="0" y1="0" x2="0" y2="1">',
    '      <stop offset="0" stop-color="#FFFDF4"/>',
    '      <stop offset="0.55" stop-color="#F2E0BC"/>',
    '      <stop offset="1" stop-color="#C9AC7B"/>',
    '    </linearGradient>',
    '    <pattern id="oms-cov-tooth" width="29" height="23" patternUnits="userSpaceOnUse">',
    '      <path d="M2 5l2 1M11 3l2 2M21 7l2 1M5 14l2 2M15 12l2 1M25 16l2 2M8 20l2 1M19 21l2 1" fill="none" stroke="#FFF9E6" stroke-width="0.7" opacity="0.14" stroke-linecap="round"/>',
    '      <path d="M6 8l1.5 1.5M16 6l1.5 1.5M24 11l1.5 1.5M3 18l1.5 1.5M13 17l1.5 1.5M22 19l1.5 1.5" fill="none" stroke="#1A0E07" stroke-width="0.7" opacity="0.14" stroke-linecap="round"/>',
    '    </pattern>',
    '    <clipPath id="oms-cov-arch">',
    '      <path d="M92 122 L92 78 C92 52 109 38 132 38 C155 38 172 52 172 78 L172 122 Z"/>',
    '    </clipPath>',
    '  </defs>',
    '  <g stroke-linecap="round" stroke-linejoin="round">',
    '    <ellipse cx="122" cy="332" rx="102" ry="6" fill="#2A1408" opacity="0.24"/>',
    '    <path d="M20 314 L222 314 C227 314 229 318 228 323 C227 328 222 331 216 331 L26 331 C16 331 11 325 12 318 Z" fill="url(#oms-cov-pages)" stroke="#472310" stroke-width="2"/>',
    '    <line x1="26" y1="320" x2="221" y2="320" stroke="#BEA071" stroke-width="1"/>',
    '    <line x1="27" y1="325" x2="219" y2="325" stroke="#BEA071" stroke-width="1"/>',
    '    <path d="M10 24 C10 14 19 10 34 10 L40 10 L40 320 L32 320 C19 320 10 314 10 304 Z" fill="url(#oms-cov-spine)" stroke="#472310" stroke-width="2.2"/>',
    '    <rect x="34" y="10" width="194" height="310" rx="10" fill="url(#oms-cov-bg)" stroke="#472310" stroke-width="2.2"/>',
    '    <rect x="10" y="10" width="218" height="310" rx="10" fill="url(#oms-cov-tooth)"/>',
    '    <line x1="36" y1="12" x2="36" y2="318" stroke="#241007" stroke-width="1.5" opacity="0.55"/>',
    '    <line x1="39" y1="14" x2="39" y2="316" stroke="#FFF7D4" stroke-width="1.1" opacity="0.2"/>',
    '    <path d="M12 46 Q24 44 35 46 M12 104 Q24 102 35 104 M12 224 Q24 222 35 224 M12 282 Q24 280 35 282" fill="none" stroke="url(#oms-cov-foil)" stroke-width="2"/>',
    '    <path d="M23 156 L27 164 L23 172 L19 164 Z" fill="url(#oms-cov-foil)" opacity="0.88"/>',
    '    <rect x="48" y="23" width="168" height="284" rx="7" fill="none" stroke="url(#oms-cov-foil)" stroke-width="2.4"/>',
    '    <rect x="54" y="29" width="156" height="272" rx="4" fill="none" stroke="#F6D884" stroke-width="1" opacity="0.72"/>',
    '    <g fill="none" stroke="url(#oms-cov-foil)" stroke-width="1.4">',
    '      <path d="M51 42 C51 31 56 26 67 26"/>',
    '      <path d="M213 42 C213 31 208 26 197 26"/>',
    '      <path d="M51 288 C51 299 56 304 67 304"/>',
    '      <path d="M213 288 C213 299 208 304 197 304"/>',
    '    </g>',
    '    <g clip-path="url(#oms-cov-arch)">',
    '      <rect x="90" y="36" width="84" height="88" fill="url(#oms-cov-sky)"/>',
    renderSeedVignetteMarkup(seed, theme),
    '    </g>',
    '    <path d="M92 122 L92 78 C92 52 109 38 132 38 C155 38 172 52 172 78 L172 122 Z" fill="none" stroke="url(#oms-cov-foil)" stroke-width="2.2"/>',
    '    <path d="M84 136 Q108 130 132 136 Q156 130 180 136" fill="none" stroke="url(#oms-cov-foil)" stroke-width="1.3" opacity="0.82"/>',
    '    <circle cx="132" cy="136" r="2.4" fill="#FFF3C0"/>',
    '  </g>',
    `  <text text-anchor="middle" font-family="Georgia, serif" font-size="${titleFontSize}" font-weight="bold" fill="#FFFBF0">`,
    titleTspans,
    '  </text>',
    authorMarkup,
    '</svg>',
  ]
    .filter(Boolean)
    .join('\n');
}
