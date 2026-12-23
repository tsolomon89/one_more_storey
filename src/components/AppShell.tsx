'use client';

import React, { useId, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BrassKeyIcon, BrassStarIcon, LeafSprig } from './StorybookChrome';
import { apiFetch } from './client-api';

export interface ShellSummary {
  displayName: string;
  role: 'reader' | 'parent';
  availablePoints?: number;
  lifetimePoints?: number;
  unclaimedKeys?: number;
  nextThreshold?: number | null;
}

function useNavSvgId(tag: string): string {
  const raw = useId();
  return `oms-nav-${tag}-${raw.replace(/[^a-zA-Z0-9_-]/g, '') || '0'}`;
}

/** Storybook timber-framed cottage icon matching Boards 07 & 08 top navigation. */
export function HouseIcon({ size = 24 }: { size?: number }) {
  const uid = useNavSvgId('house');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBE6B2" />
          <stop offset="100%" stopColor="#E2B264" />
        </linearGradient>
        <linearGradient id={`${uid}-roof`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D66248" />
          <stop offset="100%" stopColor="#9A3628" />
        </linearGradient>
      </defs>
      {/* Brick chimney */}
      <rect x="21.5" y="6.2" width="3.8" height="6.8" rx="0.8" fill="#B8523C" stroke="#4B3022" strokeWidth="1.4" />
      {/* Warm cream cottage facade */}
      <path
        d="M6.2 14.8 L16 6.2 L25.8 14.8 V27.2 H6.2 Z"
        fill={`url(#${uid}-wall)`}
        stroke="#4B3022"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Terracotta pitched storybook roof */}
      <path
        d="M3.2 15.6 L16 4.4 L28.8 15.6 L26.2 16.2 L16 7.4 L5.8 16.2 Z"
        fill={`url(#${uid}-roof)`}
        stroke="#4B3022"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Arched cottage green front door & brass knob */}
      <path
        d="M13.2 27.2 V20.4 C13.2 18.5 18.8 18.5 18.8 20.4 V27.2 Z"
        fill="#486F3B"
        stroke="#4B3022"
        strokeWidth="1.4"
      />
      <circle cx="17.2" cy="23.2" r="0.85" fill="#FCE27C" />
      {/* Glowing sunlit 4-pane cottage windows */}
      <rect x="8.2" y="16.4" width="3.8" height="4.2" rx="0.8" fill="#FFF3AA" stroke="#4B3022" strokeWidth="1.2" />
      <rect x="20.0" y="16.4" width="3.8" height="4.2" rx="0.8" fill="#FFF3AA" stroke="#4B3022" strokeWidth="1.2" />
      <line x1="10.1" y1="16.4" x2="10.1" y2="20.6" stroke="#7A4C18" strokeWidth="0.7" />
      <line x1="21.9" y1="16.4" x2="21.9" y2="20.6" stroke="#7A4C18" strokeWidth="0.7" />
      {/* Leafy garden bushes hugging cottage corners */}
      <circle cx="5.2" cy="26.2" r="2.6" fill="#6F9A48" stroke="#365224" strokeWidth="1.1" />
      <circle cx="26.8" cy="26.2" r="2.6" fill="#7EA852" stroke="#365224" strokeWidth="1.1" />
    </svg>
  );
}

/** Gilded open storybook icon matching Boards 01 & 07 navigation. */
export function BooksIcon({ size = 24 }: { size?: number }) {
  const uid = useNavSvgId('books');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={`${uid}-cov`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C84A3E" />
          <stop offset="100%" stopColor="#862622" />
        </linearGradient>
        <linearGradient id={`${uid}-pg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDF4" />
          <stop offset="100%" stopColor="#F2DFBA" />
        </linearGradient>
      </defs>
      {/* Crimson leather outer cover boards */}
      <path
        d="M2.8 24.4 L5.2 9.4 C9.2 8.4 13.0 9.4 16 11.4 C19.0 9.4 22.8 8.4 26.8 9.4 L29.2 24.4 C24.4 23.2 19.6 24.2 16 26.2 C12.4 24.2 7.6 23.2 2.8 24.4 Z"
        fill={`url(#${uid}-cov)`}
        stroke="#4B3022"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Left & right arched cream parchment pages */}
      <path
        d="M5.2 22.2 L7.2 8.2 C10.6 7.4 13.6 8.4 16 10.6 V24.0 C12.6 22.2 9.0 21.6 5.2 22.2 Z"
        fill={`url(#${uid}-pg)`}
        stroke="#4B3022"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M26.8 22.2 L24.8 8.2 C21.4 7.4 18.4 8.4 16 10.6 V24.0 C19.4 22.2 23.0 21.6 26.8 22.2 Z"
        fill={`url(#${uid}-pg)`}
        stroke="#4B3022"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Subtle storybook page lines & golden ribbon tail */}
      <g stroke="#B89668" strokeWidth="0.95" strokeLinecap="round" opacity="0.72">
        <line x1="8.8" y1="12.4" x2="13.8" y2="13.2" />
        <line x1="8.4" y1="15.8" x2="13.8" y2="16.6" />
        <line x1="18.2" y1="13.2" x2="23.2" y2="12.4" />
        <line x1="18.2" y1="16.6" x2="23.6" y2="15.8" />
      </g>
      <path d="M14.8 24.0 L17.2 24.0 L17.2 28.4 L16 27.2 L14.8 28.4 Z" fill="#F8D258" stroke="#62390E" strokeWidth="0.95" />
    </svg>
  );
}

/** Burnished golden chalice trophy icon matching Board 06 Treasures. */
export function TreasureIcon({ size = 24 }: { size?: number }) {
  const uid = useNavSvgId('trophy');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B87A18" />
          <stop offset="32%" stopColor="#FFF6B8" />
          <stop offset="68%" stopColor="#E6AE36" />
          <stop offset="100%" stopColor="#8E5812" />
        </linearGradient>
      </defs>
      {/* Curled chalice handles */}
      <path
        d="M9.2 8.2 C5.0 7.6 4.4 13.6 8.2 15.2 M22.8 8.2 C27.0 7.6 27.6 13.6 23.8 15.2"
        fill="none"
        stroke="#4B3022"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M9.2 8.2 C5.0 7.6 4.4 13.6 8.2 15.2 M22.8 8.2 C27.0 7.6 27.6 13.6 23.8 15.2"
        fill="none"
        stroke="#F6CC56"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Chalice bowl, fluted stem & carved plinth */}
      <path
        d="M8.6 5.6 H23.4 V12.6 C23.4 17.6 20.0 20.8 16 20.8 C12.0 20.8 8.6 17.6 8.6 12.6 Z"
        fill={`url(#${uid}-gold)`}
        stroke="#4B3022"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect x="14" y="20.6" width="4" height="4.4" fill={`url(#${uid}-gold)`} stroke="#4B3022" strokeWidth="1.4" />
      <rect x="9.6" y="24.8" width="12.8" height="3.4" rx="1.4" fill="#B97D38" stroke="#4B3022" strokeWidth="1.5" />
      {/* Tiny sunlit sparkle on cup */}
      <path d="M16 9.4 L16.8 11.4 L18.8 12.2 L16.8 13.0 L16 15.0 L15.2 13.0 L13.2 12.2 L15.2 11.4 Z" fill="#FFFBE2" />
    </svg>
  );
}

/** Storybook arched doorway & burnished-brass exit arrow icon (legible on light & dark surfaces). */
export function SignOutIcon({ size = 22 }: { size?: number }) {
  const uid = useNavSvgId('out');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCE07A" />
          <stop offset="100%" stopColor="#C4821C" />
        </linearGradient>
      </defs>
      {/* Warm cream-filled arched doorway pill for instant contrast on both parchment & twilight */}
      <path
        d="M11 4.2 H6.4 C5.0 4.2 3.8 5.4 3.8 6.8 V17.2 C3.8 18.6 5.0 19.8 6.4 19.8 H11"
        fill="none"
        stroke="#4B3022"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 4.2 H6.4 C5.0 4.2 3.8 5.4 3.8 6.8 V17.2 C3.8 18.6 5.0 19.8 6.4 19.8 H11"
        fill="none"
        stroke="#D8A252"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Burnished gold exit arrow */}
      <path
        d="M15.2 16.4 L20.2 12.0 L15.2 7.6 M19.6 12.0 H9.4"
        fill="none"
        stroke="#4B3022"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 16.4 L20.2 12.0 L15.2 7.6 M19.6 12.0 H9.4"
        fill="none"
        stroke={`url(#${uid}-g)`}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Miniature golden ribbon bookmark emblem beside the brand wordmark (Boards 07 & 08). */
export function BrandBookmarkEmblem() {
  const uid = useNavSvgId('bmk');
  return (
    <svg
      width="18"
      height="24"
      viewBox="0 0 18 24"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF8BC" />
          <stop offset="46%" stopColor="#F4C750" />
          <stop offset="100%" stopColor="#BD7E18" />
        </linearGradient>
      </defs>
      <path
        d="M2.2 1.8 H15.8 V21.6 L9 17.2 L2.2 21.6 Z"
        fill={`url(#${uid}-g)`}
        stroke="#62390E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 5.6 L10.2 8.2 L13.0 8.5 L10.9 10.4 L11.5 13.2 L9 11.7 L6.5 13.2 L7.1 10.4 L5.0 8.5 L7.8 8.2 Z"
        fill="#FFFCE2"
        stroke="#7A4C18"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AppShell({
  summary,
  twilight = false,
  guestMode = false,
  children,
}: {
  summary?: ShellSummary | null;
  twilight?: boolean;
  guestMode?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const isParent = summary?.role === 'parent';

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Even if session already expired, route back to front door cleanly
    } finally {
      router.replace('/login');
      router.refresh();
    }
  };

  const navLinks = isParent
    ? [
        { href: '/parent', label: 'Family', icon: <HouseIcon size={22} />, match: (p: string) => p === '/parent' },
        { href: '/parent/readers', label: 'Readers', icon: <BooksIcon size={22} />, match: (p: string) => p.startsWith('/parent/readers') },
        { href: '/parent/queue', label: 'Queue', icon: <TreasureIcon size={22} />, match: (p: string) => p.startsWith('/parent/queue') },
        { href: '/parent/balance', label: 'Balance', icon: <BrassKeyIcon size={22} />, match: (p: string) => p.startsWith('/parent/balance') },
      ]
    : [
        { href: '/house', label: 'House', icon: <HouseIcon size={22} />, match: (p: string) => p === '/house' || p.startsWith('/rooms/') },
        { href: '/books', label: 'Books', icon: <BooksIcon size={22} />, match: (p: string) => p.startsWith('/books') },
        { href: '/treasures', label: 'Treasures', icon: <TreasureIcon size={22} />, match: (p: string) => p.startsWith('/treasures') },
        { href: '/visits', label: 'Visit', icon: <BrassKeyIcon size={22} />, match: (p: string) => p.startsWith('/visits') },
      ];

  return (
    <div className={`oms-shell ${twilight ? 'oms-shell--twilight' : ''}`}>
      {/* Laptop Top Bar matching Boards 07 & 08 */}
      <header className="oms-topbar">
        <Link href={isParent ? '/parent' : '/house'} className="oms-brand">
          <LeafSprig />
          <span>One More Storey</span>
          <BrandBookmarkEmblem />
        </Link>

        {guestMode ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="oms-badge oms-badge--guest" data-testid="guest-badge">
              <BrassStarIcon size={14} /> Guest <BrassStarIcon size={14} />
            </span>
            <Link href="/house" className="oms-btn oms-btn--primary oms-btn--sm">
              Go home
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            {summary && !isParent ? (
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}
                aria-label="Points and room keys"
              >
                <span className="oms-badge oms-badge--gold" data-testid="header-available-points">
                  <BrassStarIcon size={16} />
                  {summary.availablePoints ?? 0} available
                </span>
                <span className="oms-badge" data-testid="header-lifetime-points">
                  {summary.lifetimePoints ?? 0} lifetime
                </span>
                {(summary.unclaimedKeys ?? 0) > 0 ? (
                  <Link
                    href="/house?choose=1"
                    className="oms-badge oms-badge--forest"
                    style={{ textDecoration: 'none' }}
                    data-testid="header-keys-badge"
                  >
                    <BrassKeyIcon size={16} />
                    {summary.unclaimedKeys} {summary.unclaimedKeys === 1 ? 'room key' : 'room keys'}
                  </Link>
                ) : null}
              </div>
            ) : null}

            <nav className="oms-topbar-nav" aria-label="Main navigation">
              {navLinks.map((item) => {
                const active = item.match(pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`oms-nav-pill ${active ? 'oms-nav-pill--active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <button
                type="button"
                className="oms-nav-pill"
                onClick={handleSignOut}
                disabled={signingOut}
                data-testid="sign-out-btn"
              >
                <SignOutIcon size={18} />
                <span>Sign out</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Compact Header */}
      <header className="oms-mobile-header">
        <Link
          href={guestMode ? '/visits/guest' : isParent ? '/parent' : '/house'}
          className="oms-brand"
          style={{ fontSize: '1.08rem', gap: '6px' }}
        >
          <BrassStarIcon size={18} />
          <span>One More Storey</span>
        </Link>

        {guestMode ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="oms-badge oms-badge--guest" style={{ fontSize: '0.82rem', padding: '3px 10px' }}>
              <BrassStarIcon size={13} /> Guest
            </span>
            <Link href="/house" className="oms-btn oms-btn--primary oms-btn--sm" style={{ padding: '4px 12px', fontSize: '0.84rem' }}>
              Go home
            </Link>
          </div>
        ) : summary && !isParent ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="oms-badge oms-badge--gold" style={{ fontSize: '0.78rem', padding: '3px 8px' }}>
              <BrassStarIcon size={13} />
              {summary.availablePoints ?? 0}
            </span>
            {(summary.unclaimedKeys ?? 0) > 0 ? (
              <span className="oms-badge oms-badge--forest" style={{ fontSize: '0.78rem', padding: '3px 8px' }}>
                <BrassKeyIcon size={14} />
                {summary.unclaimedKeys}
              </span>
            ) : null}
          </div>
        ) : summary ? (
          <span className="oms-badge" style={{ fontSize: '0.78rem' }}>
            Parent
          </span>
        ) : null}
      </header>

      <main className="oms-main" id="main-content">
        {children}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      {!guestMode ? (
        <nav className="oms-bottom-nav" aria-label="Mobile navigation">
          {navLinks.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`oms-bottom-nav-item ${active ? 'oms-bottom-nav-item--active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            className="oms-bottom-nav-item"
            onClick={handleSignOut}
            disabled={signingOut}
            aria-label="Sign out"
          >
            <SignOutIcon size={20} />
            <span>Sign out</span>
          </button>
        </nav>
      ) : null}
    </div>
  );
}
