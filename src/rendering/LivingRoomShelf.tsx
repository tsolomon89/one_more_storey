'use client';

import React, { useId, useMemo } from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { NestedSvgAssetLayer } from './SvgAssetView';

export interface FinishedBookSpine {
  workId: string;
  title: string;
  author?: string | null;
  readCount?: number;
  /** Optional deterministic palette hue or colour seed. */
  colourSeed?: string;
}

const SPINE_PALETTE: ReadonlyArray<readonly [string, string, string]> = [
  ['#C44238', '#86241E', '#FCE08A'], // Crimson & gold
  ['#3A6894', '#214264', '#F8D876'], // Cornflower & brass
  ['#4B804A', '#2D522C', '#F8DF8E'], // Meadow green & gold
  ['#D29036', '#986018', '#FFF0B8'], // Honey ochre & cream
  ['#7B4F8A', '#4E2E5C', '#F7D680'], // Plum & star gold
  ['#39827E', '#215452', '#F5DF99'], // Teal & warm gold
  ['#C86442', '#8E3E22', '#FCE4A2'], // Terracotta & gold
  ['#58619B', '#353D6C', '#F9DE82'], // Periwinkle & gold
];

const GOLDEN_LIBRARY_PALETTE: ReadonlyArray<readonly [string, string, string]> = [
  ['#E2B042', '#9A6814', '#FFFCE0'], // Hammered gold heirloom
  ['#B83B38', '#761E1E', '#FFF2B2'], // Royal crimson & gold leaf
  ['#3C5490', '#20315E', '#FFF2B2'], // Celestial sapphire & gold leaf
  ['#D8A236', '#8E5C10', '#FFFCE0'], // Burnished antique brass
];

// Exact local bay geometry of `architecture-bookshelf-empty` (viewBox 0 0 320 620)
export const SHELF_BAY_X = 52;
export const SHELF_BASELINES: readonly number[] = [151, 253, 355, 457, 559]; // sy + 85 for sy in [66,168,270,372,474]

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export interface LivingRoomShelfSvgLayerProps {
  /** Shelf bounding box in 1000x800 room space (from protected bookshelf slot). */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Empty honey-oak bookcase asset (`architecture-bookshelf-empty`, viewBox 0 0 320 620). */
  emptyBookcaseAsset?: SvgAssetDef;
  /** Populated bookcase asset (`architecture-bookshelf-spines`) for lookbook reference renders. */
  fullBookcaseAsset?: SvgAssetDef;
  /** Use full decorative populated bookcase (e.g. lookbook A/B reference states). */
  useFullLookbookShelf?: boolean;
  /** Up to 8 most recently finished distinct works rendered as filled spines. */
  finishedBooks?: readonly FinishedBookSpine[];
  /** When true (default guest view), render colourful anonymous spines without titles. */
  anonymousMode?: boolean;
  /** Show the Golden Bookmark tucked into the featured finished book. */
  showGoldenBookmark?: boolean;
  /** Show ornate Special Bookcase gilded arch & ivy detailing around the working shelf. */
  specialBookcaseStyle?: boolean;
  /** Show Golden Library Collection luminous gilt spine accents. */
  goldenLibraryStyle?: boolean;
  instanceSalt?: string;
}

/**
 * Pure SVG layer rendered inside RoomScene's Living Room protected working-bookshelf
 * bounding box. Uses `architecture-bookshelf-empty` (viewBox 0 0 320 620, 5 open shelf bays
 * at x=48..272, sy=[66,168,270,372,474], bayHeight=86) and places dynamic reader book spines
 * directly on the wooden shelves.
 */
export function LivingRoomShelfSvgLayer({
  x,
  y,
  width,
  height,
  emptyBookcaseAsset,
  fullBookcaseAsset,
  useFullLookbookShelf = false,
  finishedBooks = [],
  anonymousMode = false,
  showGoldenBookmark = false,
  specialBookcaseStyle = false,
  goldenLibraryStyle = false,
  instanceSalt = 'shelf',
}: LivingRoomShelfSvgLayerProps) {
  const rawUid = useId();
  const uid = `oms-lrs-${rawUid.replace(/[^a-zA-Z0-9_-]/g, '') || '0'}`;
  const visibleBooks = useMemo(() => finishedBooks.slice(0, 8), [finishedBooks]);

  const renderedSpines = useMemo(() => {
    if (useFullLookbookShelf) return [];
    const items: Array<{
      key: string;
      sx: number;
      sy: number;
      sw: number;
      sh: number;
      fill: string;
      shade: string;
      foil: string;
      hasStar: boolean;
      doubleBand: boolean;
    }> = [];

    const count = anonymousMode && visibleBooks.length === 0 ? 0 : visibleBooks.length;
    for (let i = 0; i < count; i += 1) {
      const book = visibleBooks[i]!;
      const rowIdx = i < 4 ? 0 : 1;
      const colIdx = i % 4;
      const hash = hashString(book.colourSeed ?? `${book.workId}:${book.title}`);
      const palette = goldenLibraryStyle
        ? GOLDEN_LIBRARY_PALETTE[(i + hash) % GOLDEN_LIBRARY_PALETTE.length]!
        : SPINE_PALETTE[hash % SPINE_PALETTE.length]!;
      const sw = 24 + (hash % 10);
      const sh = 64 + ((hash >> 3) % 15);
      const baseline = SHELF_BASELINES[rowIdx]!;
      const sx = SHELF_BAY_X + 4 + colIdx * 52;
      const sy = baseline - sh;
      items.push({
        key: `${book.workId}-${i}`,
        sx,
        sy,
        sw,
        sh,
        fill: palette[0],
        shade: palette[1],
        foil: palette[2],
        hasStar: (book.readCount ?? 1) > 1 || goldenLibraryStyle || hash % 3 === 0,
        doubleBand: (hash >> 5) % 2 === 0 || goldenLibraryStyle,
      });
    }
    return items;
  }, [anonymousMode, goldenLibraryStyle, useFullLookbookShelf, visibleBooks]);

  const firstSpine = renderedSpines[0];
  const baseCabinet = useFullLookbookShelf && fullBookcaseAsset ? fullBookcaseAsset : emptyBookcaseAsset;

  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={height}
      viewBox="0 0 320 620"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF8BE" />
          <stop offset="34%" stopColor="#F8D460" />
          <stop offset="76%" stopColor="#CC8C1E" />
          <stop offset="100%" stopColor="#8A5210" />
        </linearGradient>
        <linearGradient id={`${uid}-tassel`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF4B0" />
          <stop offset="48%" stopColor="#F2C046" />
          <stop offset="100%" stopColor="#A66A14" />
        </linearGradient>
      </defs>

      {/* 1. Honey-oak bookcase cabinet */}
      {baseCabinet ? (
        <NestedSvgAssetLayer
          asset={baseCabinet}
          x={0}
          y={0}
          width={320}
          height={620}
          preserveAspectRatio="xMidYMid meet"
          instanceSalt={`${instanceSalt}-cabinet`}
        />
      ) : (
        <rect
          x="20"
          y="44"
          width="280"
          height="552"
          rx="6"
          fill="#B97D38"
          stroke="#4B3022"
          strokeWidth="3"
        />
      )}

      {/* 2. Special Bookcase treasure: ornate gilded cornice & trailing ivy trim hugging the exact cabinet bounds */}
      {specialBookcaseStyle ? (
        <g strokeLinejoin="round" strokeLinecap="round">
          <rect
            x="22"
            y="48"
            width="276"
            height="540"
            rx="7"
            fill="none"
            stroke="#5A3418"
            strokeWidth="6.8"
            opacity="0.72"
          />
          <rect
            x="22"
            y="48"
            width="276"
            height="540"
            rx="7"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="3.8"
          />
          {/* Corner brass rosettes seated squarely on the cabinet stiles */}
          <circle cx="29" cy="55" r="4.6" fill={`url(#${uid}-gold)`} stroke="#5A3418" strokeWidth="1.3" />
          <circle cx="291" cy="55" r="4.6" fill={`url(#${uid}-gold)`} stroke="#5A3418" strokeWidth="1.3" />
          <circle cx="29" cy="581" r="4.6" fill={`url(#${uid}-gold)`} stroke="#5A3418" strokeWidth="1.3" />
          <circle cx="291" cy="581" r="4.6" fill={`url(#${uid}-gold)`} stroke="#5A3418" strokeWidth="1.3" />
          {/* Trailing emerald ivy vines framing upper cornice lip (below top books!) */}
          <path
            d="M 32 62 C 62 46 110 46 146 53 M 288 62 C 258 46 210 46 174 53"
            fill="none"
            stroke="#365928"
            strokeWidth="2.8"
          />
          <g stroke="#2F4F24" strokeWidth="1.1">
            <ellipse cx="52" cy="54" rx="9" ry="4.8" transform="rotate(-18 52 54)" fill="#6C9A46" />
            <ellipse cx="82" cy="49" rx="9.5" ry="4.8" transform="rotate(-6 82 49)" fill="#84B254" />
            <ellipse cx="114" cy="50" rx="8.8" ry="4.5" transform="rotate(8 114 50)" fill="#5C8A3C" />
            <ellipse cx="268" cy="54" rx="9" ry="4.8" transform="rotate(18 268 54)" fill="#6C9A46" />
            <ellipse cx="238" cy="49" rx="9.5" ry="4.8" transform="rotate(6 238 49)" fill="#84B254" />
            <ellipse cx="206" cy="50" rx="8.8" ry="4.5" transform="rotate(-8 206 50)" fill="#5C8A3C" />
          </g>
          {/* Faceted burnished-gold crown star medallion */}
          <circle cx="160" cy="52" r="14.5" fill={`url(#${uid}-gold)`} stroke="#5A3418" strokeWidth="2.1" />
          <circle cx="160" cy="52" r="11" fill="#9E6216" stroke="#FCE284" strokeWidth="1" opacity="0.65" />
          <polygon
            points="160,42 162.8,48.8 170,49.4 164.5,54.2 166.2,61.2 160,57.4 153.8,61.2 155.5,54.2 150,49.4 157.2,48.8"
            fill="#FFF7C0"
            stroke="#6E4010"
            strokeWidth="1.1"
          />
        </g>
      ) : null}

      {/* 3. Dynamic reader finished book spines seated cleanly on the oak shelf planks */}
      {renderedSpines.map((s) => (
        <g key={s.key} strokeLinejoin="round">
          {/* Soft shelf contact shadow beneath each standing volume */}
          <ellipse cx={s.sx + s.sw * 0.5} cy={s.sy + s.sh + 1} rx={s.sw * 0.52} ry="2.2" fill="#2A1408" opacity="0.34" />
          {/* Cream top page block glimpse */}
          <polygon
            points={`${s.sx + 2},${s.sy} ${s.sx + s.sw - 2},${s.sy} ${s.sx + s.sw - 3.5},${s.sy - 3.2} ${s.sx + 3.5},${s.sy - 3.2}`}
            fill="#EFE2C2"
            stroke="#4B3022"
            strokeWidth="1.1"
          />
          {/* Rich leather/cloth spine body */}
          <rect
            x={s.sx}
            y={s.sy}
            width={s.sw}
            height={s.sh}
            rx="3.5"
            fill={s.fill}
            stroke="#432310"
            strokeWidth="2"
          />
          {/* Right cylindrical bevel shadow & sunlit left highlight edge */}
          <rect
            x={s.sx + s.sw - 6.5}
            y={s.sy + 1.5}
            width="5.2"
            height={s.sh - 3}
            rx="1.5"
            fill={s.shade}
            opacity="0.58"
          />
          <line
            x1={s.sx + 4.2}
            y1={s.sy + 4}
            x2={s.sx + 4.2}
            y2={s.sy + s.sh - 4}
            stroke="#FFF9E2"
            strokeWidth="1.6"
            opacity="0.38"
          />
          {/* Raised gilt leather tooling bands */}
          <line x1={s.sx + 2} y1={s.sy + 11.5} x2={s.sx + s.sw - 2} y2={s.sy + 11.5} stroke={s.foil} strokeWidth="2.3" />
          {s.doubleBand ? (
            <line x1={s.sx + 2} y1={s.sy + 16} x2={s.sx + s.sw - 2} y2={s.sy + 16} stroke={s.foil} strokeWidth="1.15" opacity="0.82" />
          ) : null}
          <line x1={s.sx + 2} y1={s.sy + s.sh - 12.5} x2={s.sx + s.sw - 2} y2={s.sy + s.sh - 12.5} stroke={s.foil} strokeWidth="2.3" />
          {/* Embossed gold 4-point star ornament on featured / reread / Golden Library spines */}
          {s.hasStar ? (
            <path
              d={`M ${s.sx + s.sw / 2} ${s.sy + s.sh * 0.48 - 5.5} Q ${s.sx + s.sw / 2 + 1.4} ${s.sy + s.sh * 0.48 - 1.4} ${s.sx + s.sw / 2 + 5.5} ${s.sy + s.sh * 0.48} Q ${s.sx + s.sw / 2 + 1.4} ${s.sy + s.sh * 0.48 + 1.4} ${s.sx + s.sw / 2} ${s.sy + s.sh * 0.48 + 5.5} Q ${s.sx + s.sw / 2 - 1.4} ${s.sy + s.sh * 0.48 + 1.4} ${s.sx + s.sw / 2 - 5.5} ${s.sy + s.sh * 0.48} Q ${s.sx + s.sw / 2 - 1.4} ${s.sy + s.sh * 0.48 - 1.4} ${s.sx + s.sw / 2} ${s.sy + s.sh * 0.48 - 5.5} Z`}
              fill={s.foil}
              stroke="#5A3418"
              strokeWidth="0.9"
            />
          ) : null}
        </g>
      ))}

      {/* Subtle golden motes when Golden Library Collection is active */}
      {goldenLibraryStyle ? (
        <g fill="#FFF8BE" opacity="0.86">
          <circle cx="84" cy="84" r="2.2" />
          <circle cx="242" cy="96" r="2.4" />
          <circle cx="158" cy="184" r="2.0" />
          <circle cx="222" cy="196" r="1.9" />
        </g>
      ) : null}

      {/* 4. Golden Bookmark tucked cleanly over the featured finished book (Board 06 screen 3!) */}
      {showGoldenBookmark ? (
        <g
          transform={`translate(${
            firstSpine ? firstSpine.sx + firstSpine.sw * 0.16 : 132
          }, ${firstSpine ? firstSpine.sy - 4 : 80})`}
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {/* Braided golden loop cord & silky tassel hanging to the right of the bookmark */}
          <path d="M 15 2 C 24 -9 34 2 31 20" fill="none" stroke="#432310" strokeWidth="5.2" />
          <path d="M 15 2 C 24 -9 34 2 31 20" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="3.0" />
          <ellipse cx="31" cy="20" rx="4.2" ry="2.8" fill={`url(#${uid}-gold)`} stroke="#432310" strokeWidth="1.4" />
          <path d="M 27.5 22 L 34.5 22 L 38 39 Q 31 42 24 39 Z" fill={`url(#${uid}-tassel)`} stroke="#432310" strokeWidth="1.5" />
          <line x1="29.5" y1="24" x2="28" y2="38" stroke="#8A5210" strokeWidth="0.9" opacity="0.7" />
          <line x1="32.5" y1="24" x2="34" y2="38" stroke="#8A5210" strokeWidth="0.9" opacity="0.7" />

          {/* Embossed golden bookmark plate matching awards-golden-bookmark */}
          <path
            d="M 0 3 C 0 0 2 -1 5 -1 L 19 -1 C 22 -1 24 0 24 3 L 24 55 L 12 45 L 0 55 Z"
            fill={`url(#${uid}-gold)`}
            stroke="#432310"
            strokeWidth="2.1"
          />
          <path
            d="M 3.5 3.5 L 20.5 3.5 L 20.5 48.5 L 12 41.5 L 3.5 48.5 Z"
            fill="none"
            stroke="#8A5410"
            strokeWidth="1.05"
            opacity="0.78"
          />
          {/* Engraved botanical laurel vine */}
          <path
            d="M 12 10 C 10 18 14 25 12 32 M 12 15 L 7 12 M 12 20 L 17 17 M 12 25 L 7 22 M 12 29 L 17 26"
            fill="none"
            stroke="#8A5410"
            strokeWidth="1.4"
          />
          {/* Raised 5-point star near dovetail notch */}
          <polygon
            points="12,33.5 13.3,36.6 16.6,36.9 14.1,39 14.9,42.3 12,40.5 9.1,42.3 9.9,39 7.4,36.9 10.7,36.6"
            fill="#FFF7C0"
            stroke="#7A4C18"
            strokeWidth="0.9"
          />
        </g>
      ) : null}
    </svg>
  );
}
