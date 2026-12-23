import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <main className="oms-main oms-main--narrow" id="main-content">
      <div className="oms-arch-frame">
        <div className="oms-arch-crown" aria-hidden="true">
          <span style={{ color: '#462a0b', fontSize: '18px' }}>&#9733;</span>
        </div>
        <div className="oms-arch-inner" style={{ textAlign: 'center', display: 'grid', gap: '16px' }}>
          <div className="oms-ribbon">
            <h1 className="oms-ribbon-title">Room not found</h1>
          </div>
          <p style={{ color: 'var(--oms-ink-soft)' }}>
            We could not find that page in the house. Let&apos;s head back to the front hall.
          </p>
          <Link href="/house" className="oms-btn oms-btn--primary oms-btn--full">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
