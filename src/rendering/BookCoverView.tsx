'use client';

import React, { useState } from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { SvgAssetView } from './SvgAssetView';

const COVER_COLOURS: ReadonlyArray<readonly [string, string, string]> = [
  ['#335A36', '#213D23', '#F5D47A'],
  ['#46588C', '#2B385F', '#F7D983'],
  ['#8E3D39', '#5E2320', '#F8DF96'],
  ['#6D4B82', '#472D57', '#F9DF8B'],
  ['#377571', '#214C49', '#F6DC8A'],
  ['#9E6830', '#69421A', '#FCE49D'],
];

function hashTitle(title: string): number {
  let h = 0;
  for (let i = 0; i < title.length; i += 1) {
    h = (h * 31 + title.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export interface BookCoverViewProps {
  title: string;
  author?: string | null;
  coverUrl?: string | null;
  /** Optional local SVG asset (e.g. library-book-willow-wood or library-book-fallback). */
  svgAsset?: SvgAssetDef | null;
  size?: 'sm' | 'md' | 'lg';
  showGoldenBookmark?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { width: 58, height: 78 },
  md: { width: 112, height: 150 },
  lg: { width: 184, height: 244 },
} as const;

/**
 * Renders a book cover safely:
 * 1. If an illustrated local SvgAssetDef is provided (e.g. Willow Wood synthetic fixture),
 *    renders it through SvgAssetView with unique IDs.
 * 2. If a validated external catalogue coverUrl is provided, loads it with graceful error fallback.
 * 3. Otherwise renders an illustrated storybook hardcover SVG tile with wrapped title & gilt frame.
 */
export function BookCoverView({
  title,
  author,
  coverUrl,
  svgAsset,
  size = 'md',
  showGoldenBookmark = false,
  className = '',
}: BookCoverViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const dims = SIZE_MAP[size];
  const palette = COVER_COLOURS[hashTitle(title) % COVER_COLOURS.length]!;
  const safeCover = coverUrl && !imgFailed && /^https?:\/\//i.test(coverUrl) ? coverUrl : null;

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: dims.width,
        height: dims.height,
        flexShrink: 0,
        borderRadius: size === 'sm' ? '7px' : '12px',
        overflow: 'hidden',
        border: '2px solid #5A3418',
        background: palette[0],
        boxShadow: '0 4px 10px rgba(58, 36, 24, 0.24)',
      }}
    >
      {svgAsset ? (
        <SvgAssetView
          asset={svgAsset}
          width="100%"
          height="100%"
          ariaLabel={`Book cover for ${title}`}
          preserveAspectRatio="xMidYMid slice"
        />
      ) : safeCover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={safeCover}
          alt={`Book cover for ${title}`}
          width={dims.width}
          height={dims.height}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: size === 'sm' ? '5px 5px 5px 9px' : '12px 10px 12px 16px',
            background: `linear-gradient(150deg, ${palette[0]} 0%, ${palette[1]} 100%)`,
            color: '#FFF9EA',
            position: 'relative',
          }}
        >
          {/* Spine shadow stripe */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: size === 'sm' ? '6px' : '10px',
              background: 'rgba(20, 10, 5, 0.34)',
              borderRight: `1px solid ${palette[2]}`,
            }}
          />
          {/* Inner gilt frame */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: size === 'sm' ? '3px 3px 3px 8px' : '6px 6px 6px 13px',
              border: `1.5px solid ${palette[2]}`,
              borderRadius: '4px',
              opacity: 0.72,
              pointerEvents: 'none',
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: 'var(--oms-font-serif)',
              fontWeight: 700,
              fontSize: size === 'sm' ? '0.62rem' : size === 'md' ? '0.84rem' : '1.1rem',
              lineHeight: 1.2,
              textAlign: 'center',
              overflowWrap: 'anywhere',
              display: '-webkit-box',
              WebkitLineClamp: size === 'sm' ? 3 : 4,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              marginTop: showGoldenBookmark
                ? size === 'lg'
                  ? '42px'
                  : size === 'md'
                    ? '28px'
                    : '12px'
                : size === 'sm'
                  ? '2px'
                  : '6px',
            }}
          >
            {title}
          </span>
          {size !== 'sm' && author ? (
            <span
              style={{
                position: 'relative',
                zIndex: 1,
                fontSize: size === 'md' ? '0.68rem' : '0.82rem',
                color: palette[2],
                textAlign: 'center',
                overflowWrap: 'anywhere',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {author}
            </span>
          ) : (
            <span
              aria-hidden="true"
              style={{
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
                color: palette[2],
                fontSize: size === 'sm' ? '0.65rem' : '0.9rem',
              }}
            >
              &#10022;
            </span>
          )}
        </div>
      )}

      {showGoldenBookmark ? (
        <svg
          width={size === 'lg' ? 34 : 24}
          height={size === 'lg' ? 54 : 38}
          viewBox="0 0 34 54"
          aria-label="Golden Bookmark"
          style={{
            position: 'absolute',
            top: '-2px',
            right: size === 'lg' ? '14px' : '8px',
            filter: 'drop-shadow(0 2px 4px rgba(58, 36, 24, 0.35))',
          }}
        >
          <path
            d="M 4 0 L 28 0 L 28 48 L 16 38 L 4 48 Z"
            fill="#F7CF55"
            stroke="#5A3418"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon
            points="16,13 18.2,18.2 23.8,18.7 19.5,22.4 20.8,27.9 16,24.9 11.2,27.9 12.5,22.4 8.2,18.7 13.8,18.2"
            fill="#FFF7C8"
            stroke="#8B5A17"
            strokeWidth="1.2"
          />
        </svg>
      ) : null}
    </div>
  );
}
