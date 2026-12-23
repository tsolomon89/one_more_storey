'use client';

import React, { useMemo } from 'react';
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
  ['#C8463A', '#8E2820', '#FCE08A'], // Crimson & gold
  ['#3B6B94', '#224564', '#F7D774'], // Cornflower & brass
  ['#4E824A', '#2F552C', '#F8DF8E'], // Meadow green & gold
  ['#D39237', '#9B6218', '#FFF0B8'], // Honey ochre & cream
  ['#7C528D', '#51315F', '#F7D57E'], // Plum & star gold
  ['#3B8480', '#225653', '#F5DF99'], // Teal & warm gold
  ['#C96845', '#914125', '#FCE4A2'], // Terracotta & gold
  ['#5A639D', '#373F6E', '#F9DE82'], // Periwinkle & gold
];

// Exact local bay geometry of `architecture-bookshelf-empty` (viewBox 0 0 320 620)
const SHELF_BAY_X = 52;
const SHELF_BASELINES: readonly number[] = [151, 253, 355, 457, 559]; // sy + 85 for sy in [66,168,270,372,474]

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
  /** Show ornate Special Bookcase gilded arch detailing around the working shelf. */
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
    }> = [];

    const count = anonymousMode && visibleBooks.length === 0 ? 0 : visibleBooks.length;
    for (let i = 0; i < count; i += 1) {
      const book = visibleBooks[i]!;
      const rowIdx = i < 4 ? 0 : 1;
      const colIdx = i % 4;
      const hash = hashString(book.colourSeed ?? `${book.workId}:${book.title}`);
      const palette = goldenLibraryStyle
        ? (['#D8A43C', '#9E6E1A', '#FFF7C8'] as const)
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
        hasStar: (book.readCount ?? 1) > 1 || hash % 3 === 0,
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

      {/* 2. Special Bookcase treasure: ornate gilded cornice & star trim (never obstructs shelf!) */}
      {specialBookcaseStyle ? (
        <g>
          <rect
            x="14"
            y="36"
            width="292"
            height="568"
            rx="8"
            fill="none"
            stroke="#F4C752"
            strokeWidth="5"
            opacity="0.92"
          />
          <circle cx="160" cy="42" r="14" fill="#F9DC6D" stroke="#5A3418" strokeWidth="2.2" />
          <polygon
            points="160,32 162.8,38.4 169.8,39 164.4,43.6 166,50.4 160,46.8 154,50.4 155.6,43.6 150.2,39 157.2,38.4"
            fill="#FFF7C2"
            stroke="#7A4C18"
            strokeWidth="1.1"
          />
        </g>
      ) : null}

      {/* 3. Dynamic reader finished book spines seated cleanly on the oak shelf planks */}
      {renderedSpines.map((s) => (
        <g key={s.key}>
          <rect
            x={s.sx}
            y={s.sy}
            width={s.sw}
            height={s.sh}
            rx="3.5"
            fill={s.fill}
            stroke="#4B3022"
            strokeWidth="2"
          />
          <rect
            x={s.sx + s.sw - 6}
            y={s.sy + 1.5}
            width="5"
            height={s.sh - 3}
            rx="1.5"
            fill={s.shade}
            opacity="0.55"
          />
          <line
            x1={s.sx + 4}
            y1={s.sy + 4}
            x2={s.sx + 4}
            y2={s.sy + s.sh - 4}
            stroke="#FFF8E2"
            strokeWidth="1.5"
            opacity="0.36"
          />
          <line
            x1={s.sx + 2}
            y1={s.sy + 12}
            x2={s.sx + s.sw - 2}
            y2={s.sy + 12}
            stroke={s.foil}
            strokeWidth="2.2"
          />
          <line
            x1={s.sx + 2}
            y1={s.sy + s.sh - 13}
            x2={s.sx + s.sw - 2}
            y2={s.sy + s.sh - 13}
            stroke={s.foil}
            strokeWidth="2.2"
          />
          {s.hasStar ? (
            <circle
              cx={s.sx + s.sw / 2}
              cy={s.sy + s.sh * 0.48}
              r="4"
              fill={s.foil}
              stroke="#4B3022"
              strokeWidth="1"
            />
          ) : null}
        </g>
      ))}

      {/* 4. Golden Bookmark tucked cleanly over the featured finished book (Board 06 screen 3!) */}
      {showGoldenBookmark ? (
        <g
          transform={`translate(${
            firstSpine ? firstSpine.sx + firstSpine.sw * 0.18 : 132
          }, ${firstSpine ? firstSpine.sy - 3 : 80})`}
        >
          <path
            d="M 0 0 L 22 0 L 22 52 L 11 42 L 0 52 Z"
            fill="#F8D25A"
            stroke="#5A3418"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 11 8 L 11 32 M 11 15 L 6 11 M 11 21 L 16 17 M 11 27 L 6 23"
            stroke="#9B6616"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="11" cy="35" r="3.4" fill="#FFF7C8" stroke="#7A4C18" strokeWidth="1.1" />
          <path
            d="M 17 0 C 24 -7, 32 3, 28 18"
            fill="none"
            stroke="#D89A2A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M 24 18 L 32 18 L 34 34 L 22 34 Z"
            fill="#F3C34B"
            stroke="#5A3418"
            strokeWidth="1.6"
          />
        </g>
      ) : null}
    </svg>
  );
}
