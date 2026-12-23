'use client';

import React, { useId, useState } from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { SvgAssetView } from './SvgAssetView';

type ClientBookColourSeed =
  | 'berry'
  | 'moss'
  | 'ochre'
  | 'plum'
  | 'slate'
  | 'terracotta'
  | 'sage'
  | 'indigo'
  | 'honey'
  | 'rosewood';

const CLIENT_COLOUR_SEEDS: readonly ClientBookColourSeed[] = [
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
];

interface StorybookCoverTheme {
  clothTop: string;
  clothMid: string;
  clothDeep: string;
  spineLight: string;
  spineDark: string;
  foilLight: string;
  foilMid: string;
  foilDeep: string;
  skyTop: string;
  skyBottom: string;
  accent: string;
}

const STORYBOOK_THEMES: Record<ClientBookColourSeed, StorybookCoverTheme> = {
  berry: {
    clothTop: '#9B3F4A',
    clothMid: '#732732',
    clothDeep: '#4B161F',
    spineLight: '#84313C',
    spineDark: '#3A1018',
    foilLight: '#FFF5C4',
    foilMid: '#F2CA6B',
    foilDeep: '#B37B22',
    skyTop: '#4A1B2A',
    skyBottom: '#8C4B5C',
    accent: '#F6A7B8',
  },
  moss: {
    clothTop: '#4A7341',
    clothMid: '#2F522C',
    clothDeep: '#1D361C',
    spineLight: '#3D6236',
    spineDark: '#162A15',
    foilLight: '#FFF5C0',
    foilMid: '#F1CB68',
    foilDeep: '#AE7720',
    skyTop: '#213D31',
    skyBottom: '#78A26A',
    accent: '#CFE482',
  },
  ochre: {
    clothTop: '#B57B35',
    clothMid: '#8C5820',
    clothDeep: '#5D3711',
    spineLight: '#9C6628',
    spineDark: '#47280B',
    foilLight: '#FFF8CE',
    foilMid: '#F7D77A',
    foilDeep: '#B4791E',
    skyTop: '#6A4728',
    skyBottom: '#E0AC5C',
    accent: '#FFF2B2',
  },
  plum: {
    clothTop: '#76508C',
    clothMid: '#513366',
    clothDeep: '#331D44',
    spineLight: '#634078',
    spineDark: '#261435',
    foilLight: '#FFF4C4',
    foilMid: '#F3CB6E',
    foilDeep: '#AF7822',
    skyTop: '#251942',
    skyBottom: '#6E5390',
    accent: '#FDE696',
  },
  slate: {
    clothTop: '#436B80',
    clothMid: '#2A4B5E',
    clothDeep: '#193140',
    spineLight: '#365B6F',
    spineDark: '#132531',
    foilLight: '#FFF5C4',
    foilMid: '#F0CA6C',
    foilDeep: '#AA7420',
    skyTop: '#264663',
    skyBottom: '#8BB8D4',
    accent: '#FCE59E',
  },
  terracotta: {
    clothTop: '#B3583D',
    clothMid: '#873A25',
    clothDeep: '#5B2315',
    spineLight: '#9A4730',
    spineDark: '#45190E',
    foilLight: '#FFF6C8',
    foilMid: '#F6D172',
    foilDeep: '#B0741D',
    skyTop: '#562A24',
    skyBottom: '#D68963',
    accent: '#FFE59D',
  },
  sage: {
    clothTop: '#5C825B',
    clothMid: '#3F6040',
    clothDeep: '#273F29',
    spineLight: '#4D714D',
    spineDark: '#1D311F',
    foilLight: '#FFF6C4',
    foilMid: '#F2CE70',
    foilDeep: '#AC7620',
    skyTop: '#32523E',
    skyBottom: '#9EC088',
    accent: '#FFF7D6',
  },
  indigo: {
    clothTop: '#42538B',
    clothMid: '#2B3865',
    clothDeep: '#1A2344',
    spineLight: '#354577',
    spineDark: '#121933',
    foilLight: '#FFF6C4',
    foilMid: '#F5CF6E',
    foilDeep: '#B07820',
    skyTop: '#161F42',
    skyBottom: '#4E639B',
    accent: '#FFF2B2',
  },
  honey: {
    clothTop: '#A87836',
    clothMid: '#7E551F',
    clothDeep: '#543610',
    spineLight: '#926528',
    spineDark: '#3E270B',
    foilLight: '#FFF9D0',
    foilMid: '#F7D980',
    foilDeep: '#AD741C',
    skyTop: '#523819',
    skyBottom: '#D49E4F',
    accent: '#FFF5BE',
  },
  rosewood: {
    clothTop: '#914858',
    clothMid: '#682D3B',
    clothDeep: '#431A24',
    spineLight: '#7C3948',
    spineDark: '#32121B',
    foilLight: '#FFF5C8',
    foilMid: '#F4CE74',
    foilDeep: '#AE7622',
    skyTop: '#441C2B',
    skyBottom: '#9B5B6E',
    accent: '#FCE49D',
  },
};

/**
 * Matches `deriveBookColourSeed` in `src/server/catalogue/covers.ts` identically
 * without importing server code into client bundles.
 */
function deriveClientBookSeed(title: string, author?: string | null): ClientBookColourSeed {
  const input = `${title.trim().toLowerCase()}|${(author ?? '').trim().toLowerCase()}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return CLIENT_COLOUR_SEEDS[Math.abs(hash) % CLIENT_COLOUR_SEEDS.length]!;
}

function renderClientVignette(
  seed: ClientBookColourSeed,
  theme: StorybookCoverTheme,
  foilId: string,
): React.ReactNode {
  switch (seed) {
    case 'berry':
      return (
        <>
          <path d="M96 112 Q114 96 132 104 Q150 96 168 112 L168 122 L96 122 Z" fill="#46202C" />
          <path d="M114 106 C122 86 134 72 146 58" fill="none" stroke="#8EB160" strokeWidth="2.2" />
          <ellipse
            cx="122"
            cy="84"
            rx="8"
            ry="4"
            transform="rotate(-36 122 84)"
            fill="#7EA34D"
            stroke="#3B2014"
            strokeWidth="0.9"
          />
          <ellipse
            cx="142"
            cy="76"
            rx="8"
            ry="4"
            transform="rotate(28 142 76)"
            fill="#7EA34D"
            stroke="#3B2014"
            strokeWidth="0.9"
          />
          <circle cx="128" cy="90" r="6.5" fill="#E35967" stroke="#4D1A1E" strokeWidth="1.2" />
          <circle cx="141" cy="94" r="5.5" fill="#D54657" stroke="#4D1A1E" strokeWidth="1.2" />
          <circle cx="136" cy="78" r="5" fill="#F07884" stroke="#4D1A1E" strokeWidth="1.1" />
          <circle cx="126" cy="88" r="1.5" fill="#FFE6B8" />
          <circle cx="139" cy="92" r="1.3" fill="#FFE6B8" />
        </>
      );
    case 'moss':
      return (
        <>
          <path d="M92 104 Q132 94 172 106 L172 122 L92 122 Z" fill="#3B6131" />
          <path d="M108 110 C112 86 122 68 144 58" fill="none" stroke="#6E4A2A" strokeWidth="3.2" />
          <path
            d="M106 60 Q104 82 108 98 M122 54 Q120 78 124 94 M142 56 Q146 78 140 96 M156 62 Q160 82 154 98"
            fill="none"
            stroke={theme.accent}
            strokeWidth="2"
            opacity="0.9"
          />
          <circle cx="132" cy="78" r="2.6" fill="#FFF8C8" />
          <circle cx="146" cy="88" r="2" fill="#FFF8C8" opacity="0.85" />
        </>
      );
    case 'ochre':
      return (
        <>
          <circle cx="132" cy="82" r="15" fill="#FFF3B8" stroke="#A66B1A" strokeWidth="1.4" />
          <g stroke="#FCE084" strokeWidth="1.8" opacity="0.9">
            <line x1="132" y1="54" x2="132" y2="62" />
            <line x1="112" y1="62" x2="118" y2="68" />
            <line x1="152" y1="62" x2="146" y2="68" />
            <line x1="104" y1="82" x2="112" y2="82" />
            <line x1="152" y1="82" x2="160" y2="82" />
          </g>
          <path
            d="M92 108 Q112 94 130 104 Q148 92 172 106 L172 122 L92 122 Z"
            fill="#F6E5C0"
            opacity="0.86"
          />
        </>
      );
    case 'plum':
      return (
        <>
          <path d="M92 108 Q118 96 144 106 Q158 100 172 106 L172 122 L92 122 Z" fill="#3B2452" />
          <path
            d="M142 92 C131 100 115 96 111 82 C107 70 115 57 128 55 C120 64 120 77 128 86 C133 91 138 92 142 92 Z"
            fill={`url(#${foilId})`}
            stroke="#754916"
            strokeWidth="1.1"
          />
          <path
            d="M144 64 L146.4 70.5 L153.2 71 L148 75.2 L149.6 81.8 L144 78.2 L138.4 81.8 L140 75.2 L134.8 71 L141.6 70.5 Z"
            fill="#FFF7C8"
            stroke="#8C591A"
            strokeWidth="0.9"
          />
          <circle cx="110" cy="60" r="1.6" fill="#FFF7CC" />
          <circle cx="154" cy="92" r="1.5" fill="#FFF7CC" />
        </>
      );
    case 'slate':
      return (
        <>
          <rect x="92" y="96" width="80" height="26" fill="#3C6B8D" />
          <path
            d="M96 106 Q114 101 132 106 Q150 111 168 106 M102 114 Q122 109 144 114"
            fill="none"
            stroke="#CFE9F7"
            strokeWidth="1.5"
            opacity="0.72"
          />
          <path d="M114 94 L150 94 L144 103 L120 103 Z" fill="#A65E32" stroke="#4A2512" strokeWidth="1.3" />
          <line x1="132" y1="60" x2="132" y2="94" stroke="#4A2512" strokeWidth="1.8" />
          <path d="M132 62 L150 90 L132 90 Z" fill="#FFF7E2" stroke="#5A3318" strokeWidth="1.1" />
          <path d="M130 68 L116 90 L130 90 Z" fill="#F2DEC0" stroke="#5A3318" strokeWidth="1.1" />
          <circle cx="152" cy="64" r="6" fill="#FCE59A" opacity="0.88" />
        </>
      );
    case 'terracotta':
      return (
        <>
          <path d="M92 106 Q132 98 172 108 L172 122 L92 122 Z" fill="#6D4B32" />
          <rect x="114" y="82" width="36" height="26" rx="2" fill="#F6E5C6" stroke="#532A16" strokeWidth="1.4" />
          <path d="M108 84 L132 62 L156 84 Z" fill="#A83E30" stroke="#532A16" strokeWidth="1.5" />
          <rect x="142" y="64" width="6" height="12" fill="#8E4E34" stroke="#532A16" strokeWidth="1.2" />
          <path d="M145 60 Q148 54 144 50" fill="none" stroke="#FFF3DA" strokeWidth="1.5" opacity="0.78" />
          <rect x="126" y="90" width="12" height="18" rx="5" fill="#7D4927" stroke="#4E2612" strokeWidth="1.2" />
          <circle cx="120" cy="91" r="3.2" fill="#FCE28A" stroke="#532A16" strokeWidth="1" />
        </>
      );
    case 'sage':
      return (
        <>
          <path d="M92 106 Q132 94 172 106 L172 122 L92 122 Z" fill="#3D6435" />
          <path d="M132 108 L132 76" stroke="#365A2B" strokeWidth="2" />
          <ellipse
            cx="122"
            cy="96"
            rx="8"
            ry="3.8"
            transform="rotate(-24 122 96)"
            fill="#7EA94E"
            stroke="#365A2B"
            strokeWidth="0.9"
          />
          <ellipse
            cx="142"
            cy="96"
            rx="8"
            ry="3.8"
            transform="rotate(24 142 96)"
            fill="#7EA94E"
            stroke="#365A2B"
            strokeWidth="0.9"
          />
          <g fill="#FFFDF4" stroke="#5A391E" strokeWidth="0.85">
            <circle cx="132" cy="64" r="5" />
            <circle cx="141" cy="70" r="5" />
            <circle cx="140" cy="80" r="5" />
            <circle cx="132" cy="85" r="5" />
            <circle cx="124" cy="80" r="5" />
            <circle cx="123" cy="70" r="5" />
          </g>
          <circle cx="132" cy="75" r="5.2" fill="#F6C84C" stroke="#9B6616" strokeWidth="1" />
        </>
      );
    case 'indigo':
      return (
        <>
          <circle
            cx="132"
            cy="80"
            r="22"
            fill="none"
            stroke="#F6D884"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.68"
          />
          <path
            d="M132 54 L136.5 73 L156 80 L136.5 87 L132 106 L127.5 87 L108 80 L127.5 73 Z"
            fill={`url(#${foilId})`}
            stroke="#6E4412"
            strokeWidth="1.2"
          />
          <circle cx="132" cy="80" r="4.5" fill="#FFF9D6" stroke="#8C5818" strokeWidth="1" />
          <circle cx="110" cy="62" r="1.8" fill="#FFF7CC" />
          <circle cx="154" cy="64" r="1.6" fill="#FFF7CC" />
          <circle cx="112" cy="100" r="1.5" fill="#FFF7CC" />
          <circle cx="152" cy="98" r="1.8" fill="#FFF7CC" />
        </>
      );
    case 'honey':
      return (
        <>
          <circle cx="132" cy="82" r="22" fill="#FFF6C0" opacity="0.28" />
          <path d="M122 68 L142 68 L139 98 L125 98 Z" fill="#FFF5C4" stroke="#5A3314" strokeWidth="1.5" />
          <path d="M119 68 L132 57 L145 68 Z" fill={`url(#${foilId})`} stroke="#5A3314" strokeWidth="1.4" />
          <path d="M128 57 C128 52 136 52 136 57" fill="none" stroke="#5A3314" strokeWidth="1.5" />
          <rect x="121" y="98" width="22" height="5" rx="2" fill={`url(#${foilId})`} stroke="#5A3314" strokeWidth="1.4" />
          <path
            d="M132 76 L134 81.5 L139.8 82 L135.4 85.6 L136.8 91.2 L132 88 L127.2 91.2 L128.6 85.6 L124.2 82 L130 81.5 Z"
            fill="#F3B83A"
          />
        </>
      );
    case 'rosewood':
      return (
        <>
          <path
            d="M104 98 L110 74 Q121 70 132 76 Q143 70 154 74 L160 98 Q144 92 132 100 Q120 92 104 98 Z"
            fill="#FFF7E4"
            stroke="#5A2A20"
            strokeWidth="1.4"
          />
          <line x1="132" y1="76" x2="132" y2="100" stroke="#7A4434" strokeWidth="1.2" />
          <path
            d="M132 55 L134 61 L140 62 L135 66 L136.5 72 L132 68.5 L127.5 72 L129 66 L124 62 L130 61 Z"
            fill="#FFF4B8"
            stroke="#9B6618"
            strokeWidth="0.9"
          />
          <circle cx="116" cy="64" r="1.8" fill="#FFF7CC" />
          <circle cx="148" cy="64" r="1.8" fill="#FFF7CC" />
        </>
      );
  }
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
 * 3. Otherwise renders an illustrated storybook hardcover SVG tile matching `covers.ts`,
 *    with deterministic colour seed, sculpted spine, gilt filigree frame, arched vignette,
 *    and safely escaped wrapped title & author.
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
  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null);
  const reactId = useId();
  const uid = `oms-bc-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const dims = SIZE_MAP[size];
  const displayTitle = title.trim() || 'Untitled Book';
  const displayAuthor = (author ?? '').trim();
  const seed = deriveClientBookSeed(displayTitle, displayAuthor);
  const theme = STORYBOOK_THEMES[seed];

  const imgFailed = Boolean(coverUrl && failedCoverUrl === coverUrl);
  const safeCover = coverUrl && !imgFailed && /^https?:\/\//i.test(coverUrl) ? coverUrl : null;

  const isVeryLongTitle = displayTitle.length > 34 || /\S{15,}/.test(displayTitle);
  const titleFontSize =
    size === 'sm'
      ? isVeryLongTitle
        ? '0.48rem'
        : '0.56rem'
      : size === 'md'
        ? isVeryLongTitle
          ? '0.62rem'
          : '0.76rem'
        : isVeryLongTitle
          ? '0.86rem'
          : '1.02rem';

  const bgGradId = `${uid}-bg`;
  const spineGradId = `${uid}-spine`;
  const foilGradId = `${uid}-foil`;
  const skyGradId = `${uid}-sky`;
  const pageGradId = `${uid}-pages`;
  const toothPatternId = `${uid}-tooth`;
  const archClipId = `${uid}-arch`;
  const bmGradId = `${uid}-bm-gold`;

  const isLocalBookSvg = Boolean(svgAsset);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: dims.width,
        height: dims.height,
        flexShrink: 0,
        borderRadius: isLocalBookSvg ? 0 : size === 'sm' ? '7px' : '11px',
        overflow: isLocalBookSvg ? 'visible' : 'hidden',
        border: isLocalBookSvg ? 'none' : '2px solid #4A2410',
        background: isLocalBookSvg ? 'transparent' : theme.clothMid,
        boxShadow: isLocalBookSvg ? 'none' : '0 4px 10px rgba(58, 36, 24, 0.25)',
      }}
    >
      {svgAsset ? (
        <SvgAssetView
          asset={svgAsset}
          width="100%"
          height="100%"
          ariaLabel={`Book cover for ${displayTitle}`}
          preserveAspectRatio="xMidYMid meet"
        />
      ) : safeCover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={safeCover}
          alt={`Book cover for ${displayTitle}`}
          width={dims.width}
          height={dims.height}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailedCoverUrl(coverUrl ?? null)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div
          role="img"
          aria-label={
            displayAuthor
              ? `Storybook cover for ${displayTitle} by ${displayAuthor}`
              : `Storybook cover for ${displayTitle}`
          }
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            color: '#FFFBF0',
          }}
        >
          {/* Illustrated hardcover cloth, raised spine hubs, page block & arched vignette SVG */}
          <svg
            viewBox="0 0 240 340"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'block',
              pointerEvents: 'none',
            }}
          >
            <defs>
              <linearGradient id={bgGradId} x1="0.08" y1="0" x2="0.96" y2="1">
                <stop offset="0" stopColor={theme.clothTop} />
                <stop offset="0.52" stopColor={theme.clothMid} />
                <stop offset="1" stopColor={theme.clothDeep} />
              </linearGradient>
              <linearGradient id={spineGradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={theme.spineDark} />
                <stop offset="0.38" stopColor={theme.spineLight} />
                <stop offset="0.78" stopColor={theme.clothDeep} />
                <stop offset="1" stopColor={theme.spineDark} />
              </linearGradient>
              <linearGradient id={foilGradId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={theme.foilLight} />
                <stop offset="0.45" stopColor={theme.foilMid} />
                <stop offset="1" stopColor={theme.foilDeep} />
              </linearGradient>
              <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={theme.skyTop} />
                <stop offset="1" stopColor={theme.skyBottom} />
              </linearGradient>
              <linearGradient id={pageGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFFDF4" />
                <stop offset="0.55" stopColor="#F2E0BC" />
                <stop offset="1" stopColor="#C9AC7B" />
              </linearGradient>
              <pattern id={toothPatternId} width="29" height="23" patternUnits="userSpaceOnUse">
                <path
                  d="M2 5l2 1M11 3l2 2M21 7l2 1M5 14l2 2M15 12l2 1M25 16l2 2M8 20l2 1M19 21l2 1"
                  fill="none"
                  stroke="#FFF9E6"
                  strokeWidth="0.7"
                  opacity="0.14"
                  strokeLinecap="round"
                />
                <path
                  d="M6 8l1.5 1.5M16 6l1.5 1.5M24 11l1.5 1.5M3 18l1.5 1.5M13 17l1.5 1.5M22 19l1.5 1.5"
                  fill="none"
                  stroke="#1A0E07"
                  strokeWidth="0.7"
                  opacity="0.14"
                  strokeLinecap="round"
                />
              </pattern>
              <clipPath id={archClipId}>
                <path d="M92 122 L92 78 C92 52 109 38 132 38 C155 38 172 52 172 78 L172 122 Z" />
              </clipPath>
            </defs>

            <g strokeLinecap="round" strokeLinejoin="round">
              {/* Cream gilt page block peeking along bottom */}
              <rect x="0" y="324" width="240" height="16" fill={`url(#${pageGradId})`} />
              <line x1="28" y1="330" x2="234" y2="330" stroke="#BEA071" strokeWidth="1.2" />
              <line x1="28" y1="335" x2="234" y2="335" stroke="#BEA071" strokeWidth="1.1" />
              {/* Main cloth board & paper tooth */}
              <rect x="26" y="0" width="214" height="325" fill={`url(#${bgGradId})`} />
              {/* Sculpted leather spine */}
              <rect x="0" y="0" width="30" height="340" fill={`url(#${spineGradId})`} />
              <rect x="0" y="0" width="240" height="325" fill={`url(#${toothPatternId})`} />
              <line x1="30" y1="0" x2="30" y2="340" stroke="#241007" strokeWidth="2.2" opacity="0.58" />
              <line x1="33" y1="0" x2="33" y2="324" stroke="#FFF7D4" strokeWidth="1.3" opacity="0.22" />
              {/* Spine raised gilded bands */}
              <path
                d="M2 42 Q15 40 28 42 M2 102 Q15 100 28 102 M2 224 Q15 222 28 224 M2 284 Q15 282 28 284"
                fill="none"
                stroke={`url(#${foilGradId})`}
                strokeWidth="2.4"
              />
              <path d="M15 154 L19 163 L15 172 L11 163 Z" fill={`url(#${foilGradId})`} opacity="0.9" />
              {/* Double antique-gold storybook frame & corner filigree */}
              <rect
                x="42"
                y="14"
                width="184"
                height="296"
                rx="8"
                fill="none"
                stroke={`url(#${foilGradId})`}
                strokeWidth={size === 'sm' ? 4 : 2.8}
              />
              <rect
                x="49"
                y="21"
                width="170"
                height="282"
                rx="4"
                fill="none"
                stroke="#F6D884"
                strokeWidth="1.2"
                opacity="0.72"
              />
              <g fill="none" stroke={`url(#${foilGradId})`} strokeWidth="1.6">
                <path d="M45 34 C45 23 50 18 61 18" />
                <path d="M223 34 C223 23 218 18 207 18" />
                <path d="M45 290 C45 301 50 306 61 306" />
                <path d="M223 290 C223 301 218 306 207 306" />
              </g>

              {size === 'sm' ? (
                /* Compact gilded star crest for 58x78 thumbnails to maximize title room */
                <g>
                  <path
                    d="M134 32 L137.4 41.2 L147.2 42 L139.8 48.2 L142.2 57.6 L134 52.4 L125.8 57.6 L128.2 48.2 L120.8 42 L130.6 41.2 Z"
                    fill={`url(#${foilGradId})`}
                    stroke="#5C3210"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M78 286 Q106 278 134 286 Q162 278 190 286"
                    fill="none"
                    stroke={`url(#${foilGradId})`}
                    strokeWidth="2.4"
                    opacity="0.82"
                  />
                </g>
              ) : (
                /* Full arched illustrated vignette for md & lg covers matching covers.ts */
                <g>
                  <g clipPath={`url(#${archClipId})`}>
                    <rect x="90" y="36" width="84" height="88" fill={`url(#${skyGradId})`} />
                    {renderClientVignette(seed, theme, foilGradId)}
                  </g>
                  <path
                    d="M92 122 L92 78 C92 52 109 38 132 38 C155 38 172 52 172 78 L172 122 Z"
                    fill="none"
                    stroke={`url(#${foilGradId})`}
                    strokeWidth="2.4"
                  />
                  <path
                    d="M84 134 Q108 128 132 134 Q156 128 180 134"
                    fill="none"
                    stroke={`url(#${foilGradId})`}
                    strokeWidth="1.4"
                    opacity="0.85"
                  />
                  <circle cx="132" cy="134" r="2.6" fill="#FFF3C0" />
                </g>
              )}
            </g>
          </svg>

          {/* Dynamic wrapped title & optional author placed strictly inside the gilded text bay */}
          <div
            style={{
              position: 'absolute',
              top: size === 'sm' ? (showGoldenBookmark ? '24%' : '20%') : '40%',
              bottom: size === 'sm' ? '11%' : '9%',
              left: size === 'sm' ? '19%' : '21%',
              right: size === 'sm' ? '8%' : '9%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: displayAuthor && size !== 'sm' ? 'space-between' : 'center',
              gap: size === 'sm' ? '2px' : '4px',
              textAlign: 'center',
              zIndex: 1,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--oms-font-serif, Georgia, serif)',
                fontWeight: 700,
                fontSize: titleFontSize,
                lineHeight: size === 'sm' ? 1.14 : 1.16,
                color: '#FFFBF0',
                textShadow: '0 1px 2px rgba(24, 10, 4, 0.52)',
                overflowWrap: 'break-word',
                wordBreak: 'normal',
                display: '-webkit-box',
                WebkitLineClamp: size === 'sm' ? 3 : size === 'md' && displayAuthor ? 3 : 4,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                width: '100%',
              }}
            >
              {displayTitle}
            </span>

            {size !== 'sm' && displayAuthor ? (
              <span
                style={{
                  fontFamily: 'var(--oms-font-serif, Georgia, serif)',
                  fontStyle: 'italic',
                  fontSize: size === 'md' ? '0.58rem' : '0.75rem',
                  lineHeight: 1.15,
                  color: theme.foilLight,
                  textShadow: '0 1px 2px rgba(24, 10, 4, 0.45)',
                  overflowWrap: 'break-word',
                  wordBreak: 'normal',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  borderTop: `1px solid ${theme.foilMid}66`,
                  paddingTop: size === 'md' ? '2px' : '4px',
                  width: '92%',
                }}
              >
                {displayAuthor}
              </span>
            ) : size !== 'sm' ? (
              <span
                aria-hidden="true"
                style={{
                  color: theme.foilMid,
                  fontSize: size === 'md' ? '0.68rem' : '0.84rem',
                  lineHeight: 1,
                  opacity: 0.9,
                }}
              >
                &#10022;
              </span>
            ) : null}
          </div>
        </div>
      )}

      {showGoldenBookmark ? (
        <svg
          width={size === 'lg' ? 34 : size === 'md' ? 24 : 18}
          height={size === 'lg' ? 54 : size === 'md' ? 38 : 28}
          viewBox="0 0 34 54"
          aria-label="Golden Bookmark"
          style={{
            position: 'absolute',
            top: isLocalBookSvg ? (size === 'lg' ? '4px' : size === 'md' ? '3px' : '1px') : '-2px',
            right: isLocalBookSvg
              ? size === 'lg'
                ? '22px'
                : size === 'md'
                  ? '14px'
                  : '7px'
              : size === 'lg'
                ? '12px'
                : size === 'md'
                  ? '8px'
                  : '5px',
            filter: 'drop-shadow(0 2px 4px rgba(58, 36, 24, 0.38))',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        >
          <defs>
            <linearGradient id={bmGradId} x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0" stopColor="#FFF6C0" />
              <stop offset="0.34" stopColor="#F7CE5E" />
              <stop offset="0.76" stopColor="#D6952A" />
              <stop offset="1" stopColor="#A16216" />
            </linearGradient>
          </defs>
          <path
            d="M4 0 L30 0 L30 49 L17 38.5 L4 49 Z"
            fill={`url(#${bmGradId})`}
            stroke="#4D2610"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 3.5 L7.5 41.5 L17 33.8 L26.5 41.5 L26.5 3.5"
            fill="none"
            stroke="#9B6116"
            strokeWidth="1.1"
            opacity="0.72"
          />
          <line x1="7" y1="3" x2="27" y2="3" stroke="#FFFBE0" strokeWidth="1.4" opacity="0.82" />
          <polygon
            points="17,13 19.3,18.4 25.1,19 20.6,22.8 22,28.5 17,25.4 12,28.5 13.4,22.8 8.9,19 14.7,18.4"
            fill="#FFF8CC"
            stroke="#8A5514"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </div>
  );
}
