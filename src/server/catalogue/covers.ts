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
    if (hostname === 'books.google.com' || hostname === 'books.googleusercontent.com' || hostname === 'covers.openlibrary.org') {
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

/**
 * Generates a deterministic warm storybook colour seed for decorative or fallback book spines.
 */
export function deriveBookColourSeed(title: string, author?: string | null): string {
  const input = `${title.trim().toLowerCase()}|${(author ?? '').trim().toLowerCase()}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const palettes = [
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
  ] as const;
  return palettes[Math.abs(hash) % palettes.length];
}

function escapeXmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates a safe, self-contained local SVG fallback cover when no external cover is available.
 * Zero external requests, zero scripts, strictly escaped plain text.
 */
export function renderLocalFallbackCoverSvg(title: string, author?: string | null): string {
  const safeTitle = escapeXmlText((title || 'Untitled Book').trim().slice(0, 60));
  const safeAuthor = escapeXmlText((author || '').trim().slice(0, 48));

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340" role="img" aria-label="Book cover">',
    '  <defs>',
    '    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#5E7C52"/>',
    '      <stop offset="100%" stop-color="#385A34"/>',
    '    </linearGradient>',
    '  </defs>',
    '  <rect width="240" height="340" rx="14" fill="url(#bg)"/>',
    '  <rect x="14" y="14" width="212" height="312" rx="10" fill="none" stroke="#E5C07B" stroke-width="3"/>',
    '  <rect x="22" y="22" width="196" height="296" rx="6" fill="none" stroke="#E5C07B" stroke-width="1" stroke-opacity="0.6"/>',
    '  <circle cx="120" cy="78" r="22" fill="#E5C07B" fill-opacity="0.22" stroke="#E5C07B" stroke-width="2"/>',
    '  <path d="M120 62 L124 73 L136 73 L126 80 L130 92 L120 85 L110 92 L114 80 L104 73 L116 73 Z" fill="#F4D58D"/>',
    `  <text x="120" y="168" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="bold" fill="#FDF5E6">${safeTitle}</text>`,
    safeAuthor
      ? `  <text x="120" y="210" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#F4E3C1">${safeAuthor}</text>`
      : '',
    '</svg>',
  ]
    .filter(Boolean)
    .join('\n');
}
