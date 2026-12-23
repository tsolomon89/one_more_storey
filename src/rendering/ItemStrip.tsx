'use client';

import React from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { SvgAssetView } from './SvgAssetView';

export interface ItemStripProps {
  /** Exact 6 room pair items in contract order (1..6). */
  items: readonly SvgAssetDef[];
  /** Neutral storybook parchment background for deterministic 1500x300 strip capture. */
  captureMode?: boolean;
}

/**
 * Renders the 6 real inventory SVG items in contract order with clear gaps
 * and zero labels overlaid on top of the artwork (used by /capture/*-items and previews).
 */
export function ItemStrip({ items, captureMode = false }: ItemStripProps) {
  return (
    <div
      data-testid="item-strip"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))`,
        gap: captureMode ? '22px' : '12px',
        alignItems: 'center',
        justifyItems: 'center',
        width: captureMode ? '1500px' : '100%',
        height: captureMode ? '300px' : 'auto',
        padding: captureMode ? '20px 28px' : '12px',
        background: '#FAF1DF',
        borderRadius: captureMode ? '0px' : '18px',
        boxSizing: 'border-box',
      }}
    >
      {items.map((asset) => (
        <div
          key={asset.id}
          data-asset-id={asset.id}
          style={{
            width: '100%',
            height: captureMode ? '252px' : '120px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6px',
          }}
        >
          <SvgAssetView
            asset={asset}
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
          />
        </div>
      ))}
    </div>
  );
}
