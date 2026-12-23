'use client';

import React, { useState } from 'react';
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

function HouseIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 15L16 5l11 10v12H5V15z" fill="#F2CF88" stroke="#4B3022" strokeWidth="2" strokeLinejoin="round" />
      <path d="M3 16L16 4l13 12" fill="none" stroke="#B44638" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="13" y="18" width="6" height="9" rx="2" fill="#385A34" stroke="#4B3022" strokeWidth="1.5" />
      <rect x="7.5" y="16" width="4" height="4" fill="#FFF3B0" stroke="#4B3022" strokeWidth="1.2" />
      <rect x="20.5" y="16" width="4" height="4" fill="#FFF3B0" stroke="#4B3022" strokeWidth="1.2" />
    </svg>
  );
}

function BooksIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M3 24L5 9c4-1 8 0 11 2 3-2 7-3 11-2l2 15c-5-1-9 0-13 2-4-2-8-3-13-2z" fill="#B84B3E" stroke="#4B3022" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M5 22L7 8c3.5-1 6.5 0 9 2v13c-3.5-1.5-7-2-11-1z" fill="#FFFBF0" stroke="#4B3022" strokeWidth="1.5" />
      <path d="M27 22L25 8c-3.5-1-6.5 0-9 2v13c3.5-1.5 7-2 11-1z" fill="#FFFBF0" stroke="#4B3022" strokeWidth="1.5" />
    </svg>
  );
}

function TreasureIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M9 6h14v7c0 4.5-3.2 7.5-7 7.5S9 17.5 9 13V6z" fill="#F4C752" stroke="#4B3022" strokeWidth="1.8" />
      <path d="M9 9H5.5c0 4 1.5 5.5 3.5 5.5M23 9h3.5c0 4-1.5 5.5-3.5 5.5" fill="none" stroke="#4B3022" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="14" y="20.5" width="4" height="4.5" fill="#D49B34" stroke="#4B3022" strokeWidth="1.5" />
      <rect x="10" y="25" width="12" height="3" rx="1.2" fill="#B97D38" stroke="#4B3022" strokeWidth="1.5" />
    </svg>
  );
}

function SignOutIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M9 4H5a2 2 0 00-2 2v12a2 2 0 002 2h4M16 17l5-5-5-5M21 12H9"
        fill="none"
        stroke="#4B3022"
        strokeWidth="2"
        strokeLinecap="round"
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
          <BrassStarIcon size={20} />
        </Link>

        {guestMode ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="oms-badge oms-badge--guest" data-testid="guest-badge">
              &#9733; Guest &#9733;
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
              &#9733; Guest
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
