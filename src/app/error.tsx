'use client';

import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="oms-main oms-main--narrow" id="main-content">
      <div className="oms-arch-frame">
        <div className="oms-arch-crown" aria-hidden="true">
          <span style={{ color: '#462a0b', fontSize: '18px' }}>&#9733;</span>
        </div>
        <div className="oms-arch-inner" style={{ textAlign: 'center', display: 'grid', gap: '16px' }}>
          <div className="oms-ribbon">
            <h1 className="oms-ribbon-title">Something went sideways</h1>
          </div>
          <p className="oms-help" style={{ fontSize: '0.98rem', color: 'var(--oms-ink-soft)' }}>
            Nothing has been lost. Try loading this page again, or head back to your house.
          </p>
          {error.digest ? (
            <p className="oms-help">Reference: {error.digest}</p>
          ) : null}
          <div style={{ display: 'grid', gap: '10px' }}>
            <button type="button" className="oms-btn oms-btn--primary oms-btn--full" onClick={() => reset()}>
              Try again
            </button>
            <Link href="/house" className="oms-btn oms-btn--secondary oms-btn--full">
              Go home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
