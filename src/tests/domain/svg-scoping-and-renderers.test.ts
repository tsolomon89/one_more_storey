import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { awardAssets } from '@/artwork/shared/awards';
import { ALL_SVG_ASSETS, getSvgAsset } from '@/artwork/registry';
import { livingRoomArt } from '@/artwork/rooms/living-room';
import { makeSvgInstancePrefix, resolveSvgAssetBody } from '@/rendering/SvgAssetView';
import { LivingRoomShelfSvgLayer, SHELF_BASELINES } from '@/rendering/LivingRoomShelf';
import { RoomSceneLayers } from '@/rendering/RoomScene';
import { BrassKeyIcon, BrassStarIcon, LeafSprig, RibbonBanner } from '@/components/StorybookChrome';
import {
  BooksIcon,
  BrandBookmarkEmblem,
  HouseIcon,
  SignOutIcon,
  TreasureIcon,
} from '@/components/AppShell';

function extractSvgIds(markup: string): string[] {
  const ids: string[] = [];
  const re = /\bid=(["'])([^"']+)\1/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(markup)) !== null) {
    ids.push(m[2]!);
  }
  return ids;
}

describe('SVG ID scoping and renderer invariants', () => {
  it('makeSvgInstancePrefix produces clean XML-safe prefixes even with React 19 useId punctuation', () => {
    expect(makeSvgInstancePrefix('awards-golden-bookmark', ':r1:')).toBe('oms-awards-golden-bookmark-r1');
    expect(makeSvgInstancePrefix('awards-chair', '«r2a»')).toBe('oms-awards-chair-r2a');
    expect(makeSvgInstancePrefix('awards-clock', ':::')).toBe('oms-awards-clock-0');
  });

  it('resolveSvgAssetBody scopes {{id}} tokens and stray un-prefixed local IDs across url(), href, and xlink:href', () => {
    const sample = `
      <defs>
        <linearGradient id="{{id}}-grad"><stop offset="0%" stop-color="#fff"/></linearGradient>
        <clipPath id="raw-clip"><rect width="10" height="10"/></clipPath>
        <mask id="raw-mask"><rect width="10" height="10"/></mask>
        <filter id="raw-blur"><feGaussianBlur stdDeviation="2"/></filter>
        <path id="raw-shape" d="M0 0 L10 10"/>
      </defs>
      <g clip-path="url(#raw-clip)" mask="url(#raw-mask)" filter="url(#raw-blur)">
        <rect fill="url(#{{id}}-grad)"/>
        <use href="#raw-shape"/>
        <use xlink:href="#raw-shape"/>
      </g>
    `;

    const a = resolveSvgAssetBody(sample, 'oms-test-r1');
    const b = resolveSvgAssetBody(sample, 'oms-test-r2');

    expect(a).toContain('id="oms-test-r1-grad"');
    expect(a).toContain('fill="url(#oms-test-r1-grad)"');
    expect(a).toContain('id="oms-test-r1-raw-clip"');
    expect(a).toContain('clip-path="url(#oms-test-r1-raw-clip)"');
    expect(a).toContain('mask="url(#oms-test-r1-raw-mask)"');
    expect(a).toContain('filter="url(#oms-test-r1-raw-blur)"');
    expect(a).toContain('href="#oms-test-r1-raw-shape"');
    expect(a).toContain('xlink:href="#oms-test-r1-raw-shape"');

    const combinedIds = [...extractSvgIds(a), ...extractSvgIds(b)];
    expect(new Set(combinedIds).size).toBe(combinedIds.length);
  });

  it('produces zero internal or cross-mount duplicate DOM IDs across all 8 awards and zero cross-mount collisions across all registered SVG assets', () => {
    expect(awardAssets).toHaveLength(8);
    expect(ALL_SVG_ASSETS.length).toBeGreaterThanOrEqual(300);

    // 1. Strict internal + cross-mount uniqueness for all 8 award assets
    const awardSeen = new Set<string>();
    for (const asset of awardAssets) {
      const m1 = resolveSvgAssetBody(asset.body, makeSvgInstancePrefix(asset.id, ':r1:'));
      const m2 = resolveSvgAssetBody(asset.body, makeSvgInstancePrefix(asset.id, ':r2:'));
      for (const id of [...extractSvgIds(m1), ...extractSvgIds(m2)]) {
        expect(awardSeen.has(id), `Duplicate DOM id "${id}" in award "${asset.id}"`).toBe(false);
        awardSeen.add(id);
      }
      expect(m1).not.toContain('{{id}}');
      expect(m2).not.toContain('{{id}}');
    }

    // 2. Strict cross-mount disjointness across ALL 318+ registered assets
    for (const asset of ALL_SVG_ASSETS) {
      const m1 = resolveSvgAssetBody(asset.body, makeSvgInstancePrefix(asset.id, ':r1:'));
      const m2 = resolveSvgAssetBody(asset.body, makeSvgInstancePrefix(asset.id, ':r2:'));
      const set1 = new Set(extractSvgIds(m1));
      for (const id of extractSvgIds(m2)) {
        expect(set1.has(id), `Cross-mount collision "${id}" in asset "${asset.id}"`).toBe(false);
      }
      expect(m1).not.toContain('{{id}}');
      expect(m2).not.toContain('{{id}}');
    }
  });

  it('preserves LivingRoomShelf exact shelf baselines and produces zero duplicate IDs across repeated mounts', () => {
    expect(SHELF_BASELINES).toEqual([151, 253, 355, 457, 559]);
    const books = [
      { workId: 'w1', title: 'Willow Wood', readCount: 1 },
      { workId: 'w2', title: 'Starlight Atlas', readCount: 2 },
    ];
    const html = renderToStaticMarkup(
      React.createElement(
        'svg',
        null,
        React.createElement(LivingRoomShelfSvgLayer, {
          x: 0,
          y: 0,
          width: 274,
          height: 530,
          finishedBooks: books,
          showGoldenBookmark: true,
          specialBookcaseStyle: true,
          goldenLibraryStyle: true,
          instanceSalt: 'mount-a',
        }),
        React.createElement(LivingRoomShelfSvgLayer, {
          x: 300,
          y: 0,
          width: 274,
          height: 530,
          finishedBooks: books,
          showGoldenBookmark: true,
          specialBookcaseStyle: true,
          instanceSalt: 'mount-b',
        }),
      ),
    );
    const ids = extractSvgIds(html);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('omits room shellOverlay when hideShellOverlay is enabled in RoomSceneLayers', () => {
    const withOverlay = renderToStaticMarkup(
      React.createElement(
        'svg',
        { viewBox: '0 0 1000 800' },
        React.createElement(RoomSceneLayers, {
          room: livingRoomArt,
          getAsset: getSvgAsset,
          equippedSlots: livingRoomArt.lookA,
          useFullLookbookShelf: true,
          instanceSalt: 'full',
        }),
      ),
    );
    const withoutOverlay = renderToStaticMarkup(
      React.createElement(
        'svg',
        { viewBox: '0 0 1000 800' },
        React.createElement(RoomSceneLayers, {
          room: livingRoomArt,
          getAsset: getSvgAsset,
          equippedSlots: livingRoomArt.lookA,
          useFullLookbookShelf: true,
          hideShellOverlay: true,
          instanceSalt: 'cutaway',
        }),
      ),
    );
    expect(withOverlay).toContain('living-room-frame');
    expect(withoutOverlay).not.toContain('living-room-frame');
    // Cutaway rectangular clip uses rx="0" rather than rx="44"
    expect(withOverlay).toContain('rx="44"');
    expect(withoutOverlay).toContain('rx="0"');
  });

  it('inline StorybookChrome and AppShell icons produce unique gradient IDs across multiple mounts', () => {
    const html = renderToStaticMarkup(
      React.createElement(
        'div',
        null,
        React.createElement(BrassStarIcon, { size: 20 }),
        React.createElement(BrassStarIcon, { size: 20 }),
        React.createElement(LeafSprig, null),
        React.createElement(LeafSprig, { flip: true }),
        React.createElement(BrassKeyIcon, { size: 22 }),
        React.createElement(BrassKeyIcon, { size: 22 }),
        React.createElement(RibbonBanner, { title: 'My treasures' }),
        React.createElement(HouseIcon, { size: 22 }),
        React.createElement(HouseIcon, { size: 22 }),
        React.createElement(BooksIcon, { size: 22 }),
        React.createElement(BooksIcon, { size: 22 }),
        React.createElement(TreasureIcon, { size: 22 }),
        React.createElement(TreasureIcon, { size: 22 }),
        React.createElement(SignOutIcon, { size: 20 }),
        React.createElement(SignOutIcon, { size: 20 }),
        React.createElement(BrandBookmarkEmblem, null),
        React.createElement(BrandBookmarkEmblem, null),
      ),
    );
    const ids = extractSvgIds(html);
    expect(ids.length).toBeGreaterThan(20);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
