import type { SvgAssetDef } from './types';

/**
 * Strict allowlist of safe SVG elements permitted inside production artwork.
 * Explicitly excludes raster embeds (<image>, <feImage>), <script>, <foreignObject>,
 * <iframe>, <object>, <embed>, <audio>, <video>, and external links.
 */
export const SVG_ALLOWED_TAGS = new Set<string>([
  'svg',
  'g',
  'defs',
  'title',
  'desc',
  'path',
  'rect',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
  'linearGradient',
  'radialGradient',
  'stop',
  'clipPath',
  'mask',
  'pattern',
  'symbol',
  'use',
  'filter',
  'feGaussianBlur',
  'feOffset',
  'feColorMatrix',
  'feMerge',
  'feMergeNode',
  'feDropShadow',
  'feComposite',
  'feFlood',
  'text',
  'tspan',
]);

export const SVG_FORBIDDEN_TAG_NAMES = new Set<string>([
  'image',
  'feImage',
  'script',
  'foreignObject',
  'iframe',
  'object',
  'embed',
  'audio',
  'video',
  'style',
  'link',
  'a',
]);

/**
 * Sanitizes an instance prefix to safe XML ID characters.
 */
export function sanitizeIdPrefix(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/^-+/, '');
  return cleaned.length > 0 ? `oms-${cleaned}` : 'oms-svg';
}

/**
 * Replaces every `{{id}}` placeholder inside an SvgAssetDef body with a deterministic
 * instance-unique prefix so mounted duplicates in RoomScene, HouseCutaway, and shop thumbnails
 * never collide on gradient/clipPath/mask/pattern IDs.
 */
export function resolveSvgBody(body: string, instancePrefix: string): string {
  const safePrefix = sanitizeIdPrefix(instancePrefix);
  return body.replaceAll('{{id}}', safePrefix);
}

function escapeXmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Builds a complete, standalone, self-contained XML SVG document from an SvgAssetDef.
 * Used by scripts/art-export.mjs to emit artifacts/oms/svg/<id>.svg directly from runtime art.
 */
export function buildStandaloneSvg(asset: SvgAssetDef, instancePrefix?: string): string {
  const prefix = sanitizeIdPrefix(instancePrefix ?? asset.id);
  const resolvedBody = asset.body.replaceAll('{{id}}', prefix);
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${escapeXmlAttr(asset.viewBox)}" role="img" aria-label="${escapeXmlAttr(asset.ariaLabel)}">`,
    `  <title>${escapeXmlAttr(asset.name)}</title>`,
    resolvedBody.trim(),
    `</svg>`,
    '',
  ].join('\n');
}

/**
 * Fast safety pre-check on raw SVG markup (the build-time art:check script performs
 * full XML AST parsing with fast-xml-parser + strict tag/attribute/reference validation).
 */
export function checkRawSvgSafety(svgMarkup: string): string[] {
  const errors: string[] = [];
  if (/<\s*(image|feImage|script|foreignObject|iframe|object|embed)\b/i.test(svgMarkup)) {
    errors.push('Forbidden element detected (raster/script/foreignObject).');
  }
  if (/\son[a-z]+\s*=/i.test(svgMarkup)) {
    errors.push('Inline event handler attribute detected.');
  }
  if (/(javascript:|data:|https?:\/\/)/i.test(svgMarkup)) {
    errors.push('External or data/javascript URI detected.');
  }
  if (svgMarkup.includes('{{id}}')) {
    errors.push('Unresolved {{id}} placeholder remained after prefix resolution.');
  }
  return errors;
}
