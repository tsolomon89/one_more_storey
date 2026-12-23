import { NextResponse } from 'next/server';
import { getSvgAsset } from '@/artwork/registry';
import { buildStandaloneSvg } from '@/artwork/sanitize';
import { renderLocalFallbackCoverSvg } from '@/server/catalogue/covers';

export const dynamic = 'force-dynamic';

const SVG_HEADERS = {
  'Content-Type': 'image/svg+xml; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
  'Cache-Control': 'public, max-age=3600',
};

export async function GET(
  request: Request,
  context: { params: Promise<{ assetId: string }> },
) {
  const { assetId } = await context.params;
  if (!/^[a-z0-9-]+$/.test(assetId)) {
    return NextResponse.json({ error: 'Invalid asset ID' }, { status: 400 });
  }

  const matched = getSvgAsset(assetId);
  if (matched) {
    const svg = buildStandaloneSvg(matched);
    return new NextResponse(svg, { status: 200, headers: SVG_HEADERS });
  }

  const url = new URL(request.url);
  const title = url.searchParams.get('title') ?? 'One More Storey';
  const author = url.searchParams.get('author');

  if (assetId === 'fallback' || assetId === 'library-book-fallback') {
    const fallbackAsset = getSvgAsset('library-book-fallback');
    const svg = fallbackAsset
      ? buildStandaloneSvg(fallbackAsset)
      : renderLocalFallbackCoverSvg(title, author);
    return new NextResponse(svg, { status: 200, headers: SVG_HEADERS });
  }

  return new NextResponse(renderLocalFallbackCoverSvg(title, author), {
    status: 200,
    headers: SVG_HEADERS,
  });
}
