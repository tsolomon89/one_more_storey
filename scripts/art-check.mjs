#!/usr/bin/env node
/**
 * Strict SVG artwork validator for One More Storey.
 * - Parses every production SVG emitted from src/artwork/registry.ts using fast-xml-parser.
 * - Enforces tag allowlist (zero <image>, <feImage>, <script>, <foreignObject>, etc.).
 * - Rejects inline event handlers, external URLs, data: / javascript: URIs, and unresolved {{id}} or local #refs.
 * - Checks full coverage against docs/sprints/One-More-Storey-Sprint/contracts/art.json (155 required IDs).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { tsImport } from 'tsx/esm/api';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const allowPartial = process.argv.includes('--allow-partial');

const registry = await tsImport('../src/artwork/registry.ts', import.meta.url);
const sanitize = await tsImport('../src/artwork/sanitize.ts', import.meta.url);

const { ALL_SVG_ASSETS, SVG_ASSET_BY_ID } = registry;
const { SVG_ALLOWED_TAGS, SVG_FORBIDDEN_TAG_NAMES, buildStandaloneSvg } = sanitize;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  preserveOrder: true,
  allowBooleanAttributes: true,
  parseTagValue: false,
  parseAttributeValue: false,
});

const FORBIDDEN_URI_RE = /(javascript:|data:|vbscript:|https?:\/\/|^\/\/)/i;
const URL_REF_RE = /url\(\s*#([^)\s'"]+)\s*\)/g;
const LOCAL_HREF_RE = /^#(.+)$/;
const VIEWBOX_RE = /^-?\d+(?:\.\d+)?\s+-?\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s+\d+(?:\.\d+)?$/;

function walkOrderedNodes(nodes, state) {
  for (const entry of nodes) {
    for (const [key, value] of Object.entries(entry)) {
      if (key === ':@' || key === '#text' || key === '?xml' || key === '#comment') continue;

      const tagName = key;
      if (SVG_FORBIDDEN_TAG_NAMES.has(tagName) || !SVG_ALLOWED_TAGS.has(tagName)) {
        state.errors.push(`Disallowed SVG tag <${tagName}>`);
      }

      const attrs = entry[':@'] ?? {};
      for (const [rawAttr, rawVal] of Object.entries(attrs)) {
        const attrName = rawAttr.startsWith('@_') ? rawAttr.slice(2) : rawAttr;
        const val = String(rawVal ?? '');

        if (/^on/i.test(attrName)) {
          state.errors.push(`Disallowed event handler attribute "${attrName}" on <${tagName}>`);
        }

        if (attrName === 'id') {
          if (state.definedIds.has(val)) {
            state.errors.push(`Duplicate internal SVG id="${val}"`);
          }
          state.definedIds.add(val);
        }

        // Allow standard SVG namespace URI on root <svg xmlns="..."> ONLY
        const isSvgNamespace =
          tagName === 'svg' &&
          (attrName === 'xmlns' || attrName === 'xmlns:xlink') &&
          (val === 'http://www.w3.org/2000/svg' || val === 'http://www.w3.org/1999/xlink');

        if (!isSvgNamespace && FORBIDDEN_URI_RE.test(val)) {
          state.errors.push(`Forbidden external/data/script URI in ${attrName}="${val}" on <${tagName}>`);
        }

        // Track local url(#...) references
        for (const match of val.matchAll(URL_REF_RE)) {
          state.referencedIds.add(match[1]);
        }
        if ((attrName === 'href' || attrName === 'xlink:href') && val.length > 0) {
          const localMatch = LOCAL_HREF_RE.exec(val);
          if (!localMatch) {
            state.errors.push(`Non-local ${attrName}="${val}" on <${tagName}>`);
          } else {
            state.referencedIds.add(localMatch[1]);
          }
        }
      }

      if (Array.isArray(value)) {
        walkOrderedNodes(value, state);
      }
    }
  }
}

let failureCount = 0;
const assetFailures = [];

for (const asset of ALL_SVG_ASSETS) {
  const errors = [];

  if (!asset.id || !/^[a-z0-9-]+$/.test(asset.id)) {
    errors.push(`Invalid asset id format: "${asset.id}"`);
  }
  if (!asset.ariaLabel || asset.ariaLabel.trim().length < 4) {
    errors.push(`Missing descriptive ariaLabel`);
  }
  if (!VIEWBOX_RE.test(asset.viewBox.trim())) {
    errors.push(`Invalid viewBox "${asset.viewBox}"`);
  }

  const svgDoc = buildStandaloneSvg(asset, asset.id);
  if (svgDoc.includes('{{id}}')) {
    errors.push(`Unresolved {{id}} placeholder found after prefix resolution`);
  }

  const xmlValid = XMLValidator.validate(svgDoc);
  if (xmlValid !== true) {
    errors.push(`XML syntax error: ${xmlValid.err?.msg ?? 'invalid XML'} (line ${xmlValid.err?.line ?? '?'})`);
  } else {
    const ast = parser.parse(svgDoc);
    const state = {
      definedIds: new Set(),
      referencedIds: new Set(),
      errors,
    };
    walkOrderedNodes(ast, state);

    for (const refId of state.referencedIds) {
      if (!state.definedIds.has(refId)) {
        errors.push(`Unresolved local reference #${refId}`);
      }
    }
  }

  if (errors.length > 0) {
    failureCount++;
    assetFailures.push({ id: asset.id, errors });
  }
}

// Check required exports contract if sprint contract exists in workspace
const contractPath = path.join(ROOT, 'docs', 'sprints', 'One-More-Storey-Sprint', 'contracts', 'art.json');
let missingContractIds = [];
let contractTotal = 0;

if (fs.existsSync(contractPath)) {
  const contract = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
  const requiredIds = contract.requiredExports ?? [];
  contractTotal = requiredIds.length;
  missingContractIds = requiredIds.filter((id) => !SVG_ASSET_BY_ID[id]);
}

console.log(`art:check — validated ${ALL_SVG_ASSETS.length} production SVG assets.`);
if (assetFailures.length > 0) {
  console.error(`\nSVG validation failed for ${assetFailures.length} asset(s):`);
  for (const f of assetFailures) {
    console.error(`  ✗ ${f.id}`);
    for (const err of f.errors) {
      console.error(`      - ${err}`);
    }
  }
}

if (contractTotal > 0) {
  const presentCount = contractTotal - missingContractIds.length;
  console.log(`art:check — contract coverage: ${presentCount}/${contractTotal} required IDs present.`);
  if (missingContractIds.length > 0) {
    console.error(`Missing ${missingContractIds.length} contract IDs: ${missingContractIds.slice(0, 15).join(', ')}${missingContractIds.length > 15 ? ' ...' : ''}`);
    if (!allowPartial) {
      failureCount += missingContractIds.length;
    }
  }
}

if (failureCount > 0) {
  process.exit(1);
}
console.log('art:check — PASS (all SVGs strictly valid, zero rasters/scripts/broken refs).');
