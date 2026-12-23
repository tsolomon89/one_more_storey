'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';

export interface PendingSaveAction {
  id: string;
  label: string;
  detail: string;
  retry: () => Promise<boolean>;
}

interface PendingSaveContextValue {
  pending: PendingSaveAction | null;
  registerPending: (action: PendingSaveAction) => void;
  clearPending: (id?: string) => void;
}

const PendingSaveContext = createContext<PendingSaveContextValue>({
  pending: null,
  registerPending: () => {},
  clearPending: () => {},
});

export function usePendingSave(): PendingSaveContextValue {
  return useContext(PendingSaveContext);
}

export function PendingSaveProvider({ children }: { children: React.ReactNode }) {
  const [pending, setPending] = useState<PendingSaveAction | null>(null);
  const [retrying, setRetrying] = useState(false);
  const [retryNote, setRetryNote] = useState<string | null>(null);

  const registerPending = useCallback((action: PendingSaveAction) => {
    setRetryNote(null);
    setPending(action);
  }, []);

  const clearPending = useCallback((id?: string) => {
    setRetryNote(null);
    setPending((prev) => (!id || !prev || prev.id === id ? null : prev));
  }, []);

  const handleRetry = useCallback(async () => {
    if (!pending || retrying) return;
    setRetrying(true);
    setRetryNote(null);
    try {
      const ok = await pending.retry();
      if (ok) {
        setPending(null);
      } else {
        setRetryNote('Still could not save. Your choice is kept here to try again.');
      }
    } catch {
      setRetryNote('Still offline. Your choice is kept here until you are back online.');
    } finally {
      setRetrying(false);
    }
  }, [pending, retrying]);

  return (
    <PendingSaveContext.Provider value={{ pending, registerPending, clearPending }}>
      {pending ? (
        <div
          className="oms-still-to-save"
          role="alert"
          aria-live="assertive"
          data-testid="still-to-save-banner"
        >
          <div style={{ display: 'grid', gap: '2px', flex: '1 1 220px' }}>
            <strong style={{ fontSize: '1rem' }}>Still to save · {pending.label}</strong>
            <span className="oms-help" style={{ color: '#5c3706' }}>
              {retryNote ?? pending.detail}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="oms-btn oms-btn--primary oms-btn--sm"
              onClick={handleRetry}
              disabled={retrying}
            >
              {retrying ? 'Checking...' : 'Check & retry'}
            </button>
            <button
              type="button"
              className="oms-btn oms-btn--secondary oms-btn--sm"
              onClick={() => clearPending(pending.id)}
              disabled={retrying}
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}
      {children}
    </PendingSaveContext.Provider>
  );
}
