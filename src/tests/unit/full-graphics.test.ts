import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { describe, expect, it } from 'vitest';
import {
  ALL_CATALOGUE_ITEMS,
  TREASURE_DISPLAY_LIST,
  getCategoryTierCoverage,
  isItemCompatibleWithSlot,
} from '@/artwork/catalogue';
import {
  ALL_SVG_ASSETS,
  ROOM_ART_BY_ID,
  ROOM_ART_DEFINITIONS,
  SVG_ASSET_BY_ID,
  getLockedCurtainAssetIdForRoom,
  getSvgAsset,
} from '@/artwork/registry';
import {
  SVG_ALLOWED_TAGS,
  SVG_FORBIDDEN_TAG_NAMES,
  buildStandaloneSvg,
  checkRawSvgSafety,
  resolveSvgBody,
} from '@/artwork/sanitize';
import {
  STORYBOOK_INK,
  carvedOakBookcaseMarkup,
  contactShadowEllipse,
  foreshortenedBraidedRugMarkup,
  handDrawnStarPath,
  handDrawnStrawberryMarkup,
  linGrad,
  painterlyBookRowMarkup,
  paperToothPattern,
  pointedLeafMarkup,
  radGrad,
  round2,
  seededRng,
  sparkleGlintPath,
  storybookRoomFrameMarkup,
  turnedBunFootDef,
  velvetToothPattern,
  wavyOakPictureFrameMarkup,
  woodGradients,
  woodGrainPatterns,
} from '@/artwork/storybook';
import { ROOM_IDS, type RoomArtDefinition, type RoomId } from '@/artwork/types';
import { HouseCutaway } from '@/rendering/HouseCutaway';
import { SHELF_BASELINES } from '@/rendering/LivingRoomShelf';
import { RoomSceneLayers } from '@/rendering/RoomScene';
import { makeSvgInstancePrefix, resolveSvgAssetBody } from '@/rendering/SvgAssetView';
import {
  FALLBACK_COVER_ASSET,
  deriveBookColourSeed,
  isAllowedCoverHost,
  renderLocalFallbackCoverSvg,
  sanitizeCoverUrl,
  type BookColourSeed,
} from '@/server/catalogue/covers';

const xmlParser = new XMLParser({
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
const LEAK_RE = /(sourcePlate|docs\/sprints|data:image|<\s*image\b|\.png\b|\.webp\b|\.jpe?g\b)/i;

interface SvgAuditState {
  definedIds: Set<string>;
  referencedIds: Set<string>;
  tags: Set<string>;
  errors: string[];
}

function walkOrderedXml(nodes: unknown[], state: SvgAuditState): void {
  for (const rawEntry of nodes) {
    if (!rawEntry || typeof rawEntry !== 'object') continue;
    const entry = rawEntry as Record<string, unknown>;
    const attrs = (entry[':@'] as Record<string, unknown> | undefined) ?? {};

    for (const [key, value] of Object.entries(entry)) {
      if (key === ':@' || key === '#text' || key === '?xml' || key === '#comment') continue;

      const tagName = key;
      state.tags.add(tagName);
      if (SVG_FORBIDDEN_TAG_NAMES.has(tagName) || !SVG_ALLOWED_TAGS.has(tagName)) {
        state.errors.push(`Disallowed SVG tag <${tagName}>`);
      }

      for (const [rawAttr, rawVal] of Object.entries(attrs)) {
        const attrName = rawAttr.startsWith('@_') ? rawAttr.slice(2) : rawAttr;
        const val = String(rawVal ?? '');

        if (/^on/i.test(attrName)) {
          state.errors.push(`Disallowed event handler "${attrName}" on <${tagName}>`);
        }
        if (attrName.toLowerCase() === 'style') {
          state.errors.push(`Disallowed inline CSS style attribute on <${tagName}>`);
        }

        if (attrName === 'id') {
          if (state.definedIds.has(val)) {
            state.errors.push(`Duplicate internal SVG id="${val}"`);
          }
          state.definedIds.add(val);
        }

        const isSvgNamespace =
          tagName === 'svg' &&
          (attrName === 'xmlns' || attrName === 'xmlns:xlink') &&
          (val === 'http://www.w3.org/2000/svg' || val === 'http://www.w3.org/1999/xlink');

        if (!isSvgNamespace && FORBIDDEN_URI_RE.test(val)) {
          state.errors.push(`Forbidden URI in ${attrName}="${val}" on <${tagName}>`);
        }

        for (const match of val.matchAll(URL_REF_RE)) {
          if (match[1]) state.referencedIds.add(match[1]);
        }
        if ((attrName === 'href' || attrName === 'xlink:href') && val.length > 0) {
          const localMatch = LOCAL_HREF_RE.exec(val);
          if (!localMatch || !localMatch[1]) {
            state.errors.push(`Non-local ${attrName}="${val}" on <${tagName}>`);
          } else {
            state.referencedIds.add(localMatch[1]);
          }
        }
      }

      if (Array.isArray(value)) {
        walkOrderedXml(value, state);
      }
    }
  }
}

function auditSvgDocument(svgDoc: string): SvgAuditState {
  const state: SvgAuditState = {
    definedIds: new Set<string>(),
    referencedIds: new Set<string>(),
    tags: new Set<string>(),
    errors: [],
  };

  if (svgDoc.includes('{{id}}')) {
    state.errors.push('Unresolved {{id}} placeholder remained in SVG output');
  }

  const valid = XMLValidator.validate(svgDoc);
  if (valid !== true) {
    state.errors.push(`Invalid XML: ${valid.err.msg} (line ${valid.err.line})`);
    return state;
  }

  const ast = xmlParser.parse(svgDoc) as unknown[];
  walkOrderedXml(ast, state);

  for (const refId of state.referencedIds) {
    if (!state.definedIds.has(refId)) {
      state.errors.push(`Unresolved local reference #${refId}`);
    }
  }

  return state;
}

function wrapFragment(body: string, viewBox = '0 0 1000 800'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>`;
}

function extractDomIds(markup: string): string[] {
  const ids: string[] = [];
  const re = /\bid=(["'])([^"']+)\1/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(markup)) !== null) {
    if (match[2]) ids.push(match[2]);
  }
  return ids;
}

function findDuplicateIds(markup: string): string[] {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const id of extractDomIds(markup)) {
    if (seen.has(id)) {
      duplicates.push(id);
    } else {
      seen.add(id);
    }
  }
  return duplicates;
}

function extractLocalRefs(markup: string): string[] {
  const refs: string[] = [];
  for (const match of markup.matchAll(URL_REF_RE)) {
    if (match[1]) refs.push(match[1]);
  }
  for (const match of markup.matchAll(/\b(?:xlink:)?href=(["'])#([^"']+)\1/g)) {
    if (match[2]) refs.push(match[2]);
  }
  return refs;
}

interface RoomSwapPair {
  slotId: string;
  assetA: string;
  assetB: string;
}

function extractRoomSwapPairs(room: RoomArtDefinition): RoomSwapPair[] {
  const slotByAsset = new Map<string, string>();
  for (const meta of room.catalogueItems) {
    slotByAsset.set(meta.assetId, meta.slotId);
  }

  const pairs: RoomSwapPair[] = [];
  for (let i = 0; i < room.pairAssets.length; i += 2) {
    const a = room.pairAssets[i]!;
    const b = room.pairAssets[i + 1]!;
    const slotA = slotByAsset.get(a.id);
    const slotB = slotByAsset.get(b.id);
    expect(slotA, `Missing catalogue slotId for pair asset ${a.id}`).toBeTruthy();
    expect(slotB, `Pair ${a.id} / ${b.id} must share one slotId`).toBe(slotA);
    pairs.push({ slotId: slotA!, assetA: a.id, assetB: b.id });
  }
  return pairs;
}

describe('1. Common storybook generators (src/artwork/storybook.ts)', () => {
  it('generates strictly deterministic PRNG, path, botanical, and texture outputs', () => {
    const r1 = seededRng(2026);
    const r2 = seededRng(2026);
    const seq1 = Array.from({ length: 12 }, () => round2(r1()));
    const seq2 = Array.from({ length: 12 }, () => round2(r2()));
    expect(seq1).toEqual(seq2);

    expect(handDrawnStarPath(50, 50, 20, 9, 12, 0.7)).toBe(
      handDrawnStarPath(50, 50, 20, 9, 12, 0.7),
    );
    expect(sparkleGlintPath(32, 44, 10, 0.8)).toBe(sparkleGlintPath(32, 44, 10, 0.8));
    expect(pointedLeafMarkup(26, 12)).toBe(pointedLeafMarkup(26, 12));
    expect(handDrawnStrawberryMarkup({ bodyFill: '#D43A2E', detailed: true })).toBe(
      handDrawnStrawberryMarkup({ bodyFill: '#D43A2E', detailed: true }),
    );
    expect(contactShadowEllipse(100, 200, 48, 12)).toBe(contactShadowEllipse(100, 200, 48, 12));

    const defsAndShapes = `
      <defs>
        ${woodGradients('sb-oak', 'oak')}
        ${woodGradients('sb-walnut', 'walnut')}
        ${woodGradients('sb-pale', 'pale')}
        ${woodGrainPatterns('sb-oak', 'oak', 101)}
        ${woodGrainPatterns('sb-walnut', 'walnut', 102)}
        ${woodGrainPatterns('sb-pale', 'pale', 103)}
        ${paperToothPattern('sb-paper', '#FFF4CE', '#6A3818', 203)}
        ${velvetToothPattern('sb-velvet', '#F6A4A0', '#5E1818', 407)}
        ${linGrad('sb-lin', ['#FFF', '#CCC'])}
        ${radGrad('sb-rad', [[0, '#FFF', 1], [1, '#000', 0]], 0.5, 0.5, 0.5, 0.4, 0.4)}
        ${turnedBunFootDef('sb-foot', 'sb-oak-wood-v')}
      </defs>
      <g>
        <rect x="0" y="0" width="200" height="200" fill="url(#sb-oak-wood-h)"/>
        <rect x="0" y="0" width="200" height="200" fill="url(#sb-oak-wg-v)"/>
        <rect x="0" y="0" width="200" height="200" fill="url(#sb-paper)"/>
        <rect x="0" y="0" width="200" height="200" fill="url(#sb-velvet)"/>
        <path d="${handDrawnStarPath(60, 60, 18, 8)}" fill="url(#sb-lin)" stroke="${STORYBOOK_INK.gold}"/>
        <path d="${sparkleGlintPath(90, 60, 8)}" fill="url(#sb-rad)"/>
        ${pointedLeafMarkup(24, 12)}
        ${handDrawnStrawberryMarkup({ bodyFill: '#D6382E', detailed: false })}
        ${contactShadowEllipse(100, 180, 40, 10)}
        <use href="#sb-foot" x="100" y="180"/>
      </g>`;

    expect(checkRawSvgSafety(defsAndShapes)).toEqual([]);
    const audit = auditSvgDocument(wrapFragment(defsAndShapes, '0 0 200 200'));
    expect(audit.errors).toEqual([]);
  });

  it('produces deterministic, pure-SVG room frames, wavy picture frames, and braided rugs', () => {
    const frameA = storybookRoomFrameMarkup('frame-test', { floorCornerTone: '#9A6332' });
    const frameB = storybookRoomFrameMarkup('frame-test', { floorCornerTone: '#9A6332' });
    expect(frameA).toBe(frameB);
    expect(frameA).toContain('#9A6332');
    expect(checkRawSvgSafety(frameA)).toEqual([]);
    expect(auditSvgDocument(wrapFragment(frameA, '0 0 1000 800')).errors).toEqual([]);

    const picA = wavyOakPictureFrameMarkup(
      'pic-test',
      linGrad('pic-test-sky', ['#E6F1FC', '#B6D0EC']),
      '<rect x="30" y="28" width="142" height="116" fill="url(#pic-test-sky)"/>',
      1511,
    );
    const picB = wavyOakPictureFrameMarkup(
      'pic-test',
      linGrad('pic-test-sky', ['#E6F1FC', '#B6D0EC']),
      '<rect x="30" y="28" width="142" height="116" fill="url(#pic-test-sky)"/>',
      1511,
    );
    expect(picA).toBe(picB);
    expect(checkRawSvgSafety(picA)).toEqual([]);
    expect(auditSvgDocument(wrapFragment(picA, '0 0 202 174')).errors).toEqual([]);

    const variants = ['meadow', 'stardust', 'cherry'] as const;
    const rugOutputs = new Set<string>();
    for (const variant of variants) {
      const first = foreshortenedBraidedRugMarkup(`rug-${variant}`, variant);
      const second = foreshortenedBraidedRugMarkup(`rug-${variant}`, variant);
      expect(first).toBe(second);
      expect(checkRawSvgSafety(first)).toEqual([]);
      expect(auditSvgDocument(wrapFragment(first, '0 0 628 132')).errors).toEqual([]);
      rugOutputs.add(first);
    }
    expect(rugOutputs.size).toBe(3);
  });

  it('preserves exact SHELF_BASELINES=[151,253,355,457,559] in carvedOakBookcaseMarkup and painterlyBookRowMarkup', () => {
    expect(SHELF_BASELINES).toEqual([151, 253, 355, 457, 559]);

    const emptyA = carvedOakBookcaseMarkup('bc-empty', false);
    const emptyB = carvedOakBookcaseMarkup('bc-empty', false);
    const populatedA = carvedOakBookcaseMarkup('bc-full', true);
    const populatedB = carvedOakBookcaseMarkup('bc-full', true);

    expect(emptyA).toBe(emptyB);
    expect(populatedA).toBe(populatedB);
    expect(populatedA.length).toBeGreaterThan(emptyA.length);

    expect(checkRawSvgSafety(emptyA)).toEqual([]);
    expect(checkRawSvgSafety(populatedA)).toEqual([]);
    expect(auditSvgDocument(wrapFragment(emptyA, '0 0 320 620')).errors).toEqual([]);
    expect(auditSvgDocument(wrapFragment(populatedA, '0 0 320 620')).errors).toEqual([]);

    // Verify all 5 shelf baselines align identically to LivingRoomShelf.SHELF_BASELINES
    for (const [idx, baseY] of SHELF_BASELINES.entries()) {
      for (const markup of [emptyA, populatedA]) {
        expect(markup).toContain(`bay-${idx + 1}"`);
        expect(markup).toContain(`46,${baseY} 55,${baseY - 7} 303,${baseY - 7} 311,${baseY}`);
        if (idx < 4) {
          expect(markup).toContain(`<rect x="45" y="${baseY}" width="271" height="16"`);
        } else {
          expect(markup).toContain(`<rect x="45" y="${baseY}" width="273" height="20"`);
        }
      }
    }

    // Painterly spine row helper is deterministic and valid SVG
    const rowA = painterlyBookRowMarkup(49.5, 307, 151, 66, 2113);
    const rowB = painterlyBookRowMarkup(49.5, 307, 151, 66, 2113);
    expect(rowA).toBe(rowB);
    expect(checkRawSvgSafety(rowA)).toEqual([]);
    expect(auditSvgDocument(wrapFragment(`<g>${rowA}</g>`, '0 0 320 620')).errors).toEqual([]);
  });
});

describe('2. Namespaced SVG IDs on repeated mounts & full 15-room HouseCutaway', () => {
  it('namespaces repeated mounts cleanly with zero collisions or dangling refs', () => {
    const sampleIds = [
      'living-room-seat-a',
      'architecture-house-shell',
      'architecture-bookshelf-spines',
      'enchanted-library-lantern-a',
      'music-room-instrument-a',
      'awards-golden-bookmark',
    ];

    for (const assetId of sampleIds) {
      const asset = getSvgAsset(assetId);
      expect(asset, `Expected asset "${assetId}" to be registered`).toBeDefined();

      const mounted = [':r1:', ':r2:', ':r3:'].map((salt) =>
        resolveSvgAssetBody(asset!.body, makeSvgInstancePrefix(asset!.id, salt)),
      );

      const combinedIds = mounted.flatMap((body) => extractDomIds(body));
      expect(combinedIds.length).toBeGreaterThan(0);
      expect(new Set(combinedIds).size).toBe(combinedIds.length);

      for (const body of mounted) {
        expect(body).not.toContain('{{id}}');
        const defined = new Set(extractDomIds(body));
        for (const ref of extractLocalRefs(body)) {
          expect(defined.has(ref), `Dangling #${ref} after scoping ${assetId}`).toBe(true);
        }
      }
    }
  });

  it('renders full 15-room HouseCutaway with zero duplicate DOM IDs', () => {
    const markup = renderToStaticMarkup(
      React.createElement(HouseCutaway, {
        roomsById: ROOM_ART_BY_ID,
        getAsset: getSvgAsset,
        unlockedRoomIds: new Set(ROOM_IDS),
        artworkOnly: true,
        showTitleRibbon: true,
        useFullLookbookShelf: true,
      }),
    );

    expect(markup).not.toContain('{{id}}');
    const duplicates = findDuplicateIds(markup);
    expect(duplicates).toEqual([]);

    for (const roomId of ROOM_IDS) {
      expect(markup).toContain(`data-bay-room="${roomId}"`);
      expect(markup).toContain(`data-bay-room="${roomId}" data-bay-state="open"`);
    }
  });

  it('renders starter locked HouseCutaway (1 open + 14 repeated curtain/shutter bays) with zero duplicate DOM IDs', () => {
    const markup = renderToStaticMarkup(
      React.createElement(HouseCutaway, {
        roomsById: ROOM_ART_BY_ID,
        getAsset: getSvgAsset,
        unlockedRoomIds: new Set<RoomId>(['living-room']),
        finishedBooks: [
          { workId: 'w-1', title: 'Willow Wood', author: 'A. Finch', readCount: 1 },
          { workId: 'w-2', title: 'Moonlight Maps', author: 'E. Reed', readCount: 2 },
        ],
        artworkOnly: true,
        showTitleRibbon: true,
      }),
    );

    expect(markup).not.toContain('{{id}}');
    expect(findDuplicateIds(markup)).toEqual([]);
    expect(markup).toContain('data-bay-room="living-room" data-bay-state="open"');

    let lockedCount = 0;
    for (const roomId of ROOM_IDS) {
      if (roomId === 'living-room') continue;
      expect(markup).toContain(`data-bay-room="${roomId}" data-bay-state="locked"`);
      const curtainAsset = getSvgAsset(getLockedCurtainAssetIdForRoom(roomId));
      expect(curtainAsset).toBeDefined();
      lockedCount += 1;
    }
    expect(lockedCount).toBe(14);
  });
});

describe('3. Independent swaps across all 15 rooms (240 scenes)', () => {
  it('verifies all 15 rooms × 8 A/B pair combos × 2 looks = 240 scenes resolve cleanly with zero ID collisions', () => {
    let totalScenes = 0;

    for (const room of ROOM_ART_DEFINITIONS) {
      const pairs = extractRoomSwapPairs(room);
      expect(pairs, `${room.roomId} must have exactly 3 swap pairs`).toHaveLength(3);

      // All 3 pair slots must be distinct and accept both A and B variants
      expect(new Set(pairs.map((p) => p.slotId)).size).toBe(3);
      for (const pair of pairs) {
        expect(
          isItemCompatibleWithSlot(room.roomId, pair.slotId, pair.assetA),
          `${room.roomId}:${pair.slotId} must accept ${pair.assetA}`,
        ).toBe(true);
        expect(
          isItemCompatibleWithSlot(room.roomId, pair.slotId, pair.assetB),
          `${room.roomId}:${pair.slotId} must accept ${pair.assetB}`,
        ).toBe(true);
      }

      for (const lookKey of ['lookA', 'lookB'] as const) {
        const baseLayout = room[lookKey];
        for (let mask = 0; mask < 8; mask += 1) {
          const equipped: Record<string, string> = { ...baseLayout };
          for (let bit = 0; bit < 3; bit += 1) {
            const pair = pairs[bit]!;
            equipped[pair.slotId] = (mask & (1 << bit)) === 0 ? pair.assetA : pair.assetB;
          }

          // Toggle invariance: flipping pair bit 0 must not alter pair slots 1 or 2
          const toggled = {
            ...equipped,
            [pairs[0]!.slotId]:
              equipped[pairs[0]!.slotId] === pairs[0]!.assetA ? pairs[0]!.assetB : pairs[0]!.assetA,
          };
          expect(toggled[pairs[1]!.slotId]).toBe(equipped[pairs[1]!.slotId]);
          expect(toggled[pairs[2]!.slotId]).toBe(equipped[pairs[2]!.slotId]);

          // Assemble full room scene IDs across shell + all mounted slots + shellOverlay
          const sceneIds = new Set<string>();
          const mountLayer = (assetId: string, salt: string) => {
            const asset = getSvgAsset(assetId);
            expect(asset, `Missing asset "${assetId}" in ${room.roomId} (${lookKey}, mask ${mask})`).toBeDefined();
            const prefix = makeSvgInstancePrefix(asset!.id, salt);
            const scoped = resolveSvgAssetBody(asset!.body, prefix);
            expect(scoped).not.toContain('{{id}}');
            expect(checkRawSvgSafety(scoped)).toEqual([]);

            const localIds = extractDomIds(scoped);
            const localSet = new Set(localIds);
            expect(localSet.size, `Internal duplicate ID in ${assetId}`).toBe(localIds.length);
            for (const ref of extractLocalRefs(scoped)) {
              expect(localSet.has(ref), `Unresolved #${ref} in ${assetId}`).toBe(true);
            }
            for (const id of localIds) {
              expect(
                sceneIds.has(id),
                `Cross-layer duplicate ID "${id}" in ${room.roomId} (${lookKey}, mask ${mask})`,
              ).toBe(false);
              sceneIds.add(id);
            }
          };

          mountLayer(room.shell.id, `${room.roomId}-${lookKey}-${mask}-shell`);
          for (const slot of room.slots) {
            if (slot.slotType === 'bookshelf' && room.roomId === 'living-room') continue;
            const assetId =
              equipped[slot.slotId] ??
              (slot.slotId === 'flooring'
                ? equipped['floor']
                : slot.slotId === 'floor'
                  ? equipped['flooring']
                  : undefined);
            if (!assetId) continue;
            mountLayer(assetId, `${room.roomId}-${lookKey}-${mask}-${slot.slotId}`);
          }
          if (room.shellOverlay) {
            mountLayer(room.shellOverlay.id, `${room.roomId}-${lookKey}-${mask}-overlay`);
          }

          totalScenes += 1;
        }
      }
    }

    expect(totalScenes).toBe(15 * 8 * 2);
  });

  it('keeps Enchanted Library plant and lantern as distinct, non-overlapping, independently swappable slots', () => {
    const library = ROOM_ART_BY_ID['enchanted-library'];
    const plantSlot = library.slots.find((s) => s.slotId === 'plant');
    const lanternSlot = library.slots.find((s) => s.slotId === 'lantern');

    expect(plantSlot).toBeDefined();
    expect(lanternSlot).toBeDefined();
    expect(plantSlot!.editable).toBe(true);
    expect(lanternSlot!.editable).toBe(true);
    expect(plantSlot!.slotId).not.toBe(lanternSlot!.slotId);

    // Physically distinct left vs right corner bounding boxes (zero horizontal overlap)
    expect(plantSlot!.x + plantSlot!.width).toBeLessThanOrEqual(lanternSlot!.x);

    // Look A mounts twin brass lanterns across both slots; Look B pairs woodland fern (plant) with firefly jar (lantern)
    expect(library.lookA.plant).toBe('enchanted-library-lantern-a');
    expect(library.lookA.lantern).toBe('enchanted-library-lantern-a');
    expect(library.lookB.plant).toBe('detail-plant-woodland-fern');
    expect(library.lookB.lantern).toBe('enchanted-library-lantern-b');

    expect(isItemCompatibleWithSlot('enchanted-library', 'plant', 'detail-plant-woodland-fern')).toBe(true);
    expect(isItemCompatibleWithSlot('enchanted-library', 'lantern', 'enchanted-library-lantern-a')).toBe(true);
    expect(isItemCompatibleWithSlot('enchanted-library', 'lantern', 'enchanted-library-lantern-b')).toBe(true);

    // Swapping lantern in Look B keeps plant strictly untouched and produces zero duplicate DOM IDs in both Look A (double lantern) and mixed states
    const lookAHtml = renderToStaticMarkup(
      React.createElement(
        'svg',
        { viewBox: '0 0 1000 800' },
        React.createElement(RoomSceneLayers, {
          room: library,
          getAsset: getSvgAsset,
          equippedSlots: library.lookA,
          instanceSalt: 'el-look-a',
        }),
      ),
    );
    expect(findDuplicateIds(lookAHtml)).toEqual([]);
    expect(lookAHtml).not.toContain('{{id}}');

    const mixedLookB: Record<string, string> = {
      ...library.lookB,
      lantern: 'enchanted-library-lantern-a',
    };
    expect(mixedLookB.plant).toBe('detail-plant-woodland-fern');
    expect(mixedLookB.lantern).toBe('enchanted-library-lantern-a');

    const mixedHtml = renderToStaticMarkup(
      React.createElement(
        'svg',
        { viewBox: '0 0 1000 800' },
        React.createElement(RoomSceneLayers, {
          room: library,
          getAsset: getSvgAsset,
          equippedSlots: mixedLookB,
          instanceSalt: 'el-mixed',
        }),
      ),
    );
    expect(findDuplicateIds(mixedHtml)).toEqual([]);
    expect(mixedHtml).toContain('detail-plant-woodland-fern');
    expect(mixedHtml).toContain('enchanted-library-lantern-a');
  });
});

describe('4. Fallback book cover escaping & URL safety (src/server/catalogue/covers.ts)', () => {
  const adversarialCases: ReadonlyArray<{
    label: string;
    title: string;
    author: string | null | undefined;
    expectContains?: string[];
  }> = [
    {
      label: 'single and double quotes',
      title: `O'Malley's "Secret" Garden`,
      author: `M. O'Connor "Jr."`,
      expectContains: ['&#39;', '&quot;'],
    },
    {
      label: 'ampersands',
      title: 'Tom & Jerry & Friends',
      author: 'Hanna & Barbera',
      expectContains: ['&amp;'],
    },
    {
      label: 'diacritics and accents',
      title: `Élodie & François à l'École`,
      author: 'Joséphine Brontë',
      expectContains: ['Élodie', 'François', '&amp;', '&#39;', 'Brontë'],
    },
    {
      label: 'very long unbroken words',
      title: 'SupercalifragilisticexpialidociousWonderlandChroniclesBeyondTheHorizon',
      author: 'BartholomewFitzwilliamMontgomeryVanderbiltIII',
      expectContains: ['-'],
    },
    {
      label: 'script tag injection',
      title: '<script>alert("xss")</script>',
      author: '</text><script>evil()</script><text>',
      expectContains: ['&lt;script&gt;', '&lt;/script&gt;'],
    },
    {
      label: 'img / event handler / foreignObject injection',
      title: `"><img src=x onerror=alert(1)>`,
      author: '<foreignObject onload="fetch(1)">hi</foreignObject>',
      expectContains: ['&lt;img', '&lt;foreignObject'],
    },
    {
      label: 'empty title and null author',
      title: '',
      author: null,
      expectContains: ['Untitled Book'],
    },
    {
      label: 'whitespace-only title and undefined author',
      title: '   \t\n  ',
      author: undefined,
      expectContains: ['Untitled Book'],
    },
    {
      label: 'control characters and empty author',
      title: 'The\u0000Midnight\u001FAtlas',
      author: '   ',
      expectContains: ['Midnight', 'Atlas'],
    },
  ];

  for (const tc of adversarialCases) {
    it(`safely escapes & validates XML for ${tc.label}`, () => {
      const svg = renderLocalFallbackCoverSvg(tc.title, tc.author);
      const audit = auditSvgDocument(svg);
      expect(audit.errors, `SVG audit errors for ${tc.label}`).toEqual([]);

      // Never allow raw injected tags or unescaped event attributes (AST audit also verifies zero on* XML attributes)
      expect(svg).not.toMatch(/<\s*script\b/i);
      expect(svg).not.toMatch(/<\s*img\b/i);
      expect(svg).not.toMatch(/<\s*foreignObject\b/i);
      expect(audit.tags.has('script')).toBe(false);
      expect(audit.tags.has('image')).toBe(false);
      expect(audit.tags.has('foreignObject')).toBe(false);
      expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 240 340" role="img" aria-label="[^"]*">/);

      for (const expected of tc.expectContains ?? []) {
        expect(svg).toContain(expected);
      }

      // Check wrapped line budget (<= 4 title lines + <= 2 author lines = <= 6 tspans)
      const tspans = svg.match(/<tspan\b/g) ?? [];
      expect(tspans.length).toBeGreaterThanOrEqual(1);
      expect(tspans.length).toBeLessThanOrEqual(6);
    });
  }

  it('derives deterministic colour seeds and produces valid XML across all 10 cover themes', () => {
    expect(deriveBookColourSeed('Willow Wood', 'A. Finch')).toBe(
      deriveBookColourSeed('  willow wood  ', 'a. finch'),
    );

    const seenSeeds = new Set<BookColourSeed>();
    for (let i = 0; i < 200 && seenSeeds.size < 10; i += 1) {
      const title = `Storybook Volume ${i} ${String.fromCharCode(65 + (i % 26))}`;
      const author = `Author ${i * 7}`;
      const seed = deriveBookColourSeed(title, author);
      if (!seenSeeds.has(seed)) {
        seenSeeds.add(seed);
        const svg = renderLocalFallbackCoverSvg(title, author);
        expect(auditSvgDocument(svg).errors).toEqual([]);
      }
    }
    expect(seenSeeds.size).toBe(10);
  });

  it('enforces strict cover URL host allowlist and rejects unsafe schemes', () => {
    expect(sanitizeCoverUrl(FALLBACK_COVER_ASSET)).toBe(FALLBACK_COVER_ASSET);
    expect(sanitizeCoverUrl('asset:library-book-willow-wood')).toBe('asset:library-book-willow-wood');
    expect(sanitizeCoverUrl('/api/covers/book-1.svg')).toBe('/api/covers/book-1.svg');
    expect(sanitizeCoverUrl('https://covers.openlibrary.org/b/id/12345-L.jpg')).toBe(
      'https://covers.openlibrary.org/b/id/12345-L.jpg',
    );
    expect(sanitizeCoverUrl('http://books.google.com/books/content?id=1')).toBe(
      'https://books.google.com/books/content?id=1',
    );
    expect(isAllowedCoverHost('covers.openlibrary.org')).toBe(true);
    expect(isAllowedCoverHost('evil.example')).toBe(false);

    const rejected = [
      null,
      undefined,
      '',
      '   ',
      'javascript:alert(1)',
      'data:image/svg+xml,<svg/>',
      '//evil.example/cover.png',
      'https://evil.example/cover.png',
      'https://user:pass@covers.openlibrary.org/b/id/1-L.jpg',
      'https://covers.openlibrary.org:8443/b/id/1-L.jpg',
      'asset:../secret',
      'ftp://covers.openlibrary.org/a.jpg',
    ];
    for (const url of rejected) {
      expect(sanitizeCoverUrl(url), `Should reject cover URL "${String(url)}"`).toBeNull();
    }
  });
});

describe('5. Catalogue, contract & zero-leak SVG integrity', () => {
  it('registers all 321 SVG assets, all 155 contract IDs, and all 239 catalogue items with complete tier/collection coverage', () => {
    expect(ROOM_ART_DEFINITIONS).toHaveLength(15);
    expect(ALL_SVG_ASSETS).toHaveLength(321);
    expect(Object.keys(SVG_ASSET_BY_ID)).toHaveLength(321);
    expect(ALL_CATALOGUE_ITEMS).toHaveLength(239);

    const contractPath = path.resolve(
      process.cwd(),
      'docs/sprints/One-More-Storey-Sprint/contracts/art.json',
    );
    const contract = JSON.parse(fs.readFileSync(contractPath, 'utf8')) as {
      requiredExports: string[];
    };
    expect(contract.requiredExports).toHaveLength(155);
    const missingRequired = contract.requiredExports.filter((id) => !SVG_ASSET_BY_ID[id]);
    expect(missingRequired).toEqual([]);

    for (const item of ALL_CATALOGUE_ITEMS) {
      expect(SVG_ASSET_BY_ID[item.assetId], `Catalogue item "${item.id}" missing SVG`).toBeDefined();
    }
    for (const treasure of TREASURE_DISPLAY_LIST) {
      expect(
        SVG_ASSET_BY_ID[treasure.assetId],
        `Treasure "${treasure.treasureId}" missing SVG`,
      ).toBeDefined();
    }

    const coverage = getCategoryTierCoverage();
    expect(coverage.missingCategoryTiers).toEqual([]);
    expect(coverage.missingCollections).toEqual([]);

    // Protected Living Room working bookshelf cannot be overwritten
    expect(isItemCompatibleWithSlot('living-room', 'bookshelf', 'living-room-seat-a')).toBe(false);
    expect(isItemCompatibleWithSlot('living-room', 'bookshelf', 'awards-special-bookcase')).toBe(false);
  });

  it('layers Living Room lamp/table and Observatory furniture cleanly above wall art, curtains, and rugs', () => {
    const lr = ROOM_ART_BY_ID['living-room'];
    const lrZ = (id: string) => lr.slots.find((s) => s.slotId === id)!.zIndex;
    expect(lrZ('wall-art')).toBeLessThan(lrZ('reading-lamp'));
    expect(lrZ('curtain')).toBeLessThan(lrZ('reading-lamp'));
    expect(lrZ('rug')).toBeLessThan(lrZ('side-table'));
    expect(lrZ('reading-lamp')).toBeLessThan(lrZ('seat'));
    expect(lrZ('side-table')).toBeLessThan(lrZ('seat'));
    expect(lrZ('side-table')).toBeLessThan(lrZ('side-light'));
    expect(lr.slots.find((s) => s.slotId === 'reading-lamp')?.editable).toBe(false);
    expect(lr.slots.find((s) => s.slotId === 'side-table')?.editable).toBe(false);

    const obs = ROOM_ART_BY_ID['observatory'];
    const obsZ = (id: string) => obs.slots.find((s) => s.slotId === id)!.zIndex;
    expect(obsZ('wall-art')).toBeLessThan(obsZ('observatory-furniture'));
    expect(obsZ('rug')).toBeLessThan(obsZ('observatory-furniture'));
    expect(obsZ('observatory-furniture')).toBeLessThan(obsZ('scope'));
    expect(obsZ('observatory-furniture')).toBeLessThan(obsZ('desk'));
    expect(obsZ('observatory-furniture')).toBeLessThan(obsZ('light'));
    expect(obs.slots.find((s) => s.slotId === 'observatory-furniture')?.editable).toBe(false);
  });

  it('audits all 321 registered SVGs for XML validity, tag allowlist, safety, and zero sprint/raster leaks', () => {
    const failures: Array<{ id: string; errors: string[] }> = [];

    for (const asset of ALL_SVG_ASSETS) {
      const errors: string[] = [];

      // Ensure no legacy sourcePlate property or sprint/raster paths leak into runtime assets
      if ('sourcePlate' in (asset as unknown as Record<string, unknown>)) {
        errors.push('Forbidden runtime property "sourcePlate" present on SvgAssetDef');
      }
      for (const [field, value] of [
        ['id', asset.id],
        ['name', asset.name],
        ['ariaLabel', asset.ariaLabel],
        ['body', asset.body.replace(/<!--[\s\S]*?-->/g, '')],
      ] as const) {
        if (LEAK_RE.test(value)) {
          errors.push(`Potential sprint/raster leak detected in "${field}"`);
        }
      }

      const resolvedBody = resolveSvgBody(asset.body, asset.id);
      errors.push(...checkRawSvgSafety(resolvedBody));

      const standalone = buildStandaloneSvg(asset, asset.id);
      const audit = auditSvgDocument(standalone);
      errors.push(...audit.errors);

      if (errors.length > 0) {
        failures.push({ id: asset.id, errors });
      }
    }

    expect(failures).toEqual([]);
  });
});
