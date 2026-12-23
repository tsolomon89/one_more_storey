'use client';

import React, { useMemo, useState } from 'react';
import {
  DEFAULT_EDITABLE_BALANCE_SETTINGS,
  SHOP_CATEGORIES,
  type EditableBalanceSettings,
  type ShopCategory,
} from '@/config/balance';
import {
  DIFFICULTY_LABELS,
  DIFFICULTY_ORDER,
  SHOP_CATEGORY_LABELS,
  type Difficulty,
} from '@/domain/types';
import {
  ArchFrame,
  RibbonBanner,
  StoryButton,
  StoryInput,
  StoryLinkButton,
} from './StorybookChrome';

export interface ParentReaderSummary {
  id: string;
  username: string;
  displayName: string;
  playerId: string;
  defaultDifficulty: Difficulty;
  availablePoints: number;
  lifetimePoints: number;
  unlockedRoomCount: number;
  finishedWorkCount: number;
  pendingCount: number;
  visitsEnabled: boolean;
  shareFinishedBooks: boolean;
  active: boolean;
}

export interface ParentAuditItem {
  id: string;
  action: string;
  targetType: string;
  targetId: string;
  createdAt: string;
  summary?: string;
}

export interface ParentPendingWorkItem {
  workId: string;
  title: string;
  author: string | null;
  wordCount: number | null;
  wordBandIndex: number | null;
  isConfirmedWordless: boolean;
  wordSource: string | null;
  seriesName: string | null;
  seriesOrder: number | null;
  seriesTotalVolumes: number | null;
  pendingAttemptsCount: number;
  affectedReaders: Array<{
    readerId: string;
    displayName: string;
    difficulty: Difficulty;
    pendingAttempts: number;
  }>;
}

export interface ParentReaderBookItem {
  workId: string;
  title: string;
  author: string;
  status: 'want_to_read' | 'reading' | 'finished';
  completedCount: number;
  hasPending: boolean;
  difficulty: Difficulty;
  isFavourite: boolean;
}

export interface ParentReadersViewProps {
  familyName: string;
  readers: readonly ParentReaderSummary[];
  onCreateReader: (payload: {
    username: string;
    displayName: string;
    password: string;
    defaultDifficulty: Difficulty;
  }) => Promise<void>;
  onResetPassword: (readerId: string, newPassword: string) => Promise<void>;
  onCloseVisits: (readerId: string) => Promise<void>;
  onUpdateDefaultDifficulty: (readerId: string, difficulty: Difficulty) => Promise<void>;
  onLoadReaderBooks?: (readerId: string) => Promise<ParentReaderBookItem[]>;
}

/**
 * Parent Readers Console (/parent/readers) matching storybook parchment style.
 */
export function ParentReadersView({
  familyName,
  readers,
  onCreateReader,
  onResetPassword,
  onCloseVisits,
  onUpdateDefaultDifficulty,
  onLoadReaderBooks,
}: ParentReadersViewProps) {
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [defaultDiff, setDefaultDiff] = useState<Difficulty>('atLevel');
  const [creating, setCreating] = useState(false);
  const [resetTargetId, setResetTargetId] = useState<string | null>(null);
  const [resetPassword, setResetPassword] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [inspectReader, setInspectReader] = useState<{
    readerId: string;
    displayName: string;
    books: ParentReaderBookItem[];
  } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setMessage(null);
    setCreating(true);
    try {
      await onCreateReader({
        username: username.trim(),
        displayName: displayName.trim(),
        password,
        defaultDifficulty: defaultDiff,
      });
      setUsername('');
      setDisplayName('');
      setPassword('');
      setMessage('Reader account created with a fresh starter Living Room.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not create reader account.');
    } finally {
      setCreating(false);
    }
  };

  const handleReset = async (readerId: string) => {
    if (!resetPassword) return;
    setErrorMsg(null);
    setMessage(null);
    setBusyId(readerId);
    try {
      await onResetPassword(readerId, resetPassword);
      setResetTargetId(null);
      setResetPassword('');
      setMessage('Password updated and previous sessions signed out.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not reset password.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'grid', gap: '18px' }} data-testid="parent-readers-view">
      <ArchFrame soft>
        <div style={{ display: 'grid', gap: '16px' }}>
          <RibbonBanner title="Readers & Accounts" subtitle={`${familyName} · Family administration`} />

          {message ? (
            <div className="oms-alert oms-alert--success" role="status">
              {message}
            </div>
          ) : null}
          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '14px',
            }}
          >
            {readers.map((reader) => (
              <article
                key={reader.id}
                className="oms-card"
                style={{ display: 'grid', gap: '10px' }}
                data-testid={`parent-reader-card-${reader.username}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div>
                    <h2 style={{ fontSize: '1.15rem' }}>{reader.displayName}</h2>
                    <span className="oms-help">
                      Login: {reader.username} · Player ID: {reader.playerId}
                    </span>
                  </div>
                  <span className={`oms-badge ${reader.visitsEnabled ? 'oms-badge--forest' : ''}`}>
                    {reader.visitsEnabled ? 'Visits open' : 'Visits closed'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="oms-badge oms-badge--gold">
                    {reader.availablePoints} available / {reader.lifetimePoints} lifetime
                  </span>
                  <span className="oms-badge">{reader.unlockedRoomCount} / 15 rooms</span>
                  <span className="oms-badge">{reader.finishedWorkCount} finished</span>
                  {reader.pendingCount > 0 ? (
                    <span className="oms-badge oms-badge--pending">
                      {reader.pendingCount} pending
                    </span>
                  ) : null}
                </div>

                <div className="oms-field">
                  <label htmlFor={`diff-${reader.id}`} className="oms-label">
                    Default challenge level
                  </label>
                  <select
                    id={`diff-${reader.id}`}
                    className="oms-select"
                    value={reader.defaultDifficulty}
                    disabled={busyId === reader.id}
                    onChange={async (e) => {
                      const next = e.target.value as Difficulty;
                      setBusyId(reader.id);
                      setErrorMsg(null);
                      try {
                        await onUpdateDefaultDifficulty(reader.id, next);
                        setMessage(`Updated ${reader.displayName}'s default difficulty.`);
                      } catch (err) {
                        setErrorMsg(err instanceof Error ? err.message : 'Could not update difficulty.');
                      } finally {
                        setBusyId(null);
                      }
                    }}
                  >
                    {DIFFICULTY_ORDER.map((d) => (
                      <option key={d} value={d}>
                        {DIFFICULTY_LABELS[d]}
                      </option>
                    ))}
                  </select>
                </div>

                {resetTargetId === reader.id ? (
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <StoryInput
                      label={`New password for ${reader.displayName}`}
                      type="password"
                      value={resetPassword}
                      onChange={setResetPassword}
                      allowReveal
                      placeholder="8+ characters"
                    />
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <StoryButton
                        variant="primary"
                        small
                        disabled={busyId === reader.id || resetPassword.length < 8}
                        onClick={() => handleReset(reader.id)}
                      >
                        Save new password
                      </StoryButton>
                      <StoryButton
                        variant="secondary"
                        small
                        onClick={() => {
                          setResetTargetId(null);
                          setResetPassword('');
                        }}
                      >
                        Cancel
                      </StoryButton>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <StoryButton
                      variant="secondary"
                      small
                      onClick={() => {
                        setResetTargetId(reader.id);
                        setResetPassword('');
                      }}
                    >
                      Reset login
                    </StoryButton>
                    {onLoadReaderBooks ? (
                      <StoryButton
                        variant="secondary"
                        small
                        disabled={busyId === reader.id}
                        onClick={async () => {
                          setBusyId(reader.id);
                          setErrorMsg(null);
                          try {
                            const books = await onLoadReaderBooks(reader.id);
                            setInspectReader({
                              readerId: reader.id,
                              displayName: reader.displayName,
                              books,
                            });
                          } catch (err) {
                            setErrorMsg(
                              err instanceof Error ? err.message : 'Could not load reader books.',
                            );
                          } finally {
                            setBusyId(null);
                          }
                        }}
                        testId={`inspect-books-${reader.username}`}
                      >
                        View bookshelf
                      </StoryButton>
                    ) : null}
                    {reader.visitsEnabled ? (
                      <StoryButton
                        variant="danger"
                        small
                        disabled={busyId === reader.id}
                        onClick={async () => {
                          setBusyId(reader.id);
                          setErrorMsg(null);
                          try {
                            await onCloseVisits(reader.id);
                            setMessage(`Closed house visits for ${reader.displayName}.`);
                          } catch (err) {
                            setErrorMsg(err instanceof Error ? err.message : 'Could not close visits.');
                          } finally {
                            setBusyId(null);
                          }
                        }}
                      >
                        Close visits
                      </StoryButton>
                    ) : null}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Reader bookshelf inspector (parent views either reader's library without signing in as them) */}
          {inspectReader ? (
            <section className="oms-card" style={{ display: 'grid', gap: '10px' }} data-testid="parent-reader-bookshelf">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.12rem' }}>{inspectReader.displayName}&apos;s library</h2>
                <StoryButton variant="ghost" small onClick={() => setInspectReader(null)}>
                  Close
                </StoryButton>
              </div>
              {inspectReader.books.length === 0 ? (
                <p className="oms-help">No books on this reader&apos;s shelf yet.</p>
              ) : (
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px' }}>
                  {inspectReader.books.map((b) => (
                    <li
                      key={b.workId}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '8px',
                        flexWrap: 'wrap',
                        paddingBottom: '6px',
                        borderBottom: '1px solid rgba(140, 88, 38, 0.2)',
                      }}
                    >
                      <div>
                        <strong>{b.title}</strong>{' '}
                        <span className="oms-help">by {b.author}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <span className="oms-badge">{b.status.replace('_', ' ')}</span>
                        <span className="oms-badge">{DIFFICULTY_LABELS[b.difficulty]}</span>
                        {b.completedCount > 0 ? (
                          <span className="oms-badge oms-badge--forest">
                            Read {b.completedCount}×
                          </span>
                        ) : null}
                        {b.hasPending ? (
                          <span className="oms-badge oms-badge--pending">Pending</span>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : null}

          {/* Add Reader Form */}
          <form
            onSubmit={handleCreate}
            className="oms-card"
            style={{ display: 'grid', gap: '12px' }}
            data-testid="create-reader-form"
          >
            <h2 style={{ fontSize: '1.15rem' }}>Add a reader</h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '12px',
              }}
            >
              <StoryInput
                label="Display name"
                value={displayName}
                onChange={setDisplayName}
                placeholder="e.g. Pip"
                required
              />
              <StoryInput
                label="Username"
                value={username}
                onChange={setUsername}
                placeholder="e.g. pip-reader"
                required
              />
              <StoryInput
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="8+ characters"
                allowReveal
                required
              />
              <div className="oms-field">
                <label htmlFor="oms-new-reader-diff" className="oms-label">
                  Starting difficulty
                </label>
                <select
                  id="oms-new-reader-diff"
                  className="oms-select"
                  value={defaultDiff}
                  onChange={(e) => setDefaultDiff(e.target.value as Difficulty)}
                >
                  {DIFFICULTY_ORDER.map((d) => (
                    <option key={d} value={d}>
                      {DIFFICULTY_LABELS[d]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <StoryButton
                type="submit"
                variant="primary"
                disabled={creating || !username.trim() || !displayName.trim() || password.length < 8}
                testId="create-reader-submit"
              >
                {creating ? 'Creating...' : 'Create reader account'}
              </StoryButton>
            </div>
          </form>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <StoryLinkButton href="/parent" variant="secondary" small>
              Back to Family overview
            </StoryLinkButton>
            <StoryLinkButton href="/parent/queue" variant="secondary" small>
              Resolution queue
            </StoryLinkButton>
            <StoryLinkButton href="/parent/balance" variant="secondary" small>
              Balance & export
            </StoryLinkButton>
          </div>
        </div>
      </ArchFrame>
    </div>
  );
}

export interface ParentQueueViewProps {
  works: readonly ParentPendingWorkItem[];
  readers: readonly ParentReaderSummary[];
  settings: EditableBalanceSettings;
  onResolveWork: (payload: {
    workId: string;
    wordCount?: number | null;
    wordBandIndex?: number | null;
    isConfirmedWordless?: boolean;
    seriesName?: string | null;
    seriesOrder?: number | null;
    seriesTotalVolumes?: number | null;
  }) => Promise<{ settledAttempts?: number; message?: string }>;
  onUpdateReaderWorkDifficulty: (
    readerId: string,
    workId: string,
    difficulty: Difficulty,
  ) => Promise<void>;
  onPreviewMerge: (
    sourceWorkId: string,
    targetWorkId: string,
  ) => Promise<{
    affectedAttempts: number;
    affectedReaders: number;
    summary: string;
  }>;
  onConfirmMerge: (sourceWorkId: string, targetWorkId: string) => Promise<void>;
}

/**
 * Parent Pending Queue, Series & Work Merge Console (/parent/queue).
 */
export function ParentQueueView({
  works,
  readers,
  settings,
  onResolveWork,
  onUpdateReaderWorkDifficulty,
  onPreviewMerge,
  onConfirmMerge,
}: ParentQueueViewProps) {
  const [selectedWorkId, setSelectedWorkId] = useState<string>(works[0]?.workId ?? '');
  const activeWork = useMemo(
    () => works.find((w) => w.workId === selectedWorkId) ?? works[0] ?? null,
    [selectedWorkId, works],
  );

  const [bandIdx, setBandIdx] = useState<string>(
    activeWork?.wordBandIndex !== null && activeWork?.wordBandIndex !== undefined
      ? String(activeWork.wordBandIndex)
      : '4',
  );
  const [exactWords, setExactWords] = useState<string>(
    activeWork?.wordCount !== null && activeWork?.wordCount !== undefined
      ? String(activeWork.wordCount)
      : '',
  );
  const [wordless, setWordless] = useState(Boolean(activeWork?.isConfirmedWordless));
  const [seriesName, setSeriesName] = useState(activeWork?.seriesName ?? '');
  const [seriesOrder, setSeriesOrder] = useState(
    activeWork?.seriesOrder ? String(activeWork.seriesOrder) : '',
  );
  const [seriesTotal, setSeriesTotal] = useState(
    activeWork?.seriesTotalVolumes ? String(activeWork.seriesTotalVolumes) : '',
  );

  // Merge state
  const [mergeSourceId, setMergeSourceId] = useState('');
  const [mergeTargetId, setMergeTargetId] = useState('');
  const [mergePreview, setMergePreview] = useState<{
    affectedAttempts: number;
    affectedReaders: number;
    summary: string;
  } | null>(null);

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectWork = (w: ParentPendingWorkItem) => {
    setSelectedWorkId(w.workId);
    setBandIdx(w.wordBandIndex !== null ? String(w.wordBandIndex) : '4');
    setExactWords(w.wordCount !== null ? String(w.wordCount) : '');
    setWordless(w.isConfirmedWordless);
    setSeriesName(w.seriesName ?? '');
    setSeriesOrder(w.seriesOrder ? String(w.seriesOrder) : '');
    setSeriesTotal(w.seriesTotalVolumes ? String(w.seriesTotalVolumes) : '');
    setStatusMsg(null);
    setErrorMsg(null);
  };

  const selectedBand = settings.wordBands[Number.parseInt(bandIdx, 10)];

  const handleSaveResolution = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeWork || busy) return;
    setErrorMsg(null);
    setStatusMsg(null);
    setBusy(true);
    try {
      const parsedWords = wordless
        ? 0
        : exactWords.trim()
          ? Number.parseInt(exactWords.trim(), 10)
          : null;
      const parsedBand = wordless ? 0 : Number.parseInt(bandIdx, 10);
      const res = await onResolveWork({
        workId: activeWork.workId,
        wordCount: parsedWords,
        wordBandIndex: Number.isInteger(parsedBand) ? parsedBand : null,
        isConfirmedWordless: wordless,
        seriesName: seriesName.trim() || null,
        seriesOrder: seriesOrder.trim() ? Number.parseInt(seriesOrder.trim(), 10) : null,
        seriesTotalVolumes: seriesTotal.trim() ? Number.parseInt(seriesTotal.trim(), 10) : null,
      });
      setStatusMsg(
        res.message ??
          `Saved book metadata and settled ${res.settledAttempts ?? 0} pending reading(s).`,
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not resolve this work.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'grid', gap: '18px' }} data-testid="parent-queue-view">
      <ArchFrame soft>
        <div style={{ display: 'grid', gap: '16px' }}>
          <RibbonBanner
            title="Pending & Metadata Queue"
            subtitle="Resolve missing word bands, exact counts, series, reader difficulty & duplicate works"
          />

          {statusMsg ? (
            <div className="oms-alert oms-alert--success" role="status">
              {statusMsg}
            </div>
          ) : null}
          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          <div className="oms-desktop-split">
            {/* Works list (pending items first) */}
            <div style={{ display: 'grid', gap: '10px' }}>
              <h2 style={{ fontSize: '1.1rem' }}>Family catalogue ({works.length})</h2>
              {works.length === 0 ? (
                <div className="oms-card">
                  <p className="oms-help">No family books have been added yet.</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '8px' }}>
                  {works.map((w) => (
                    <button
                      key={w.workId}
                      type="button"
                      onClick={() => selectWork(w)}
                      className={`oms-card ${activeWork?.workId === w.workId ? 'oms-card--selected' : ''}`}
                      style={{ textAlign: 'left', cursor: 'pointer', display: 'grid', gap: '4px' }}
                      data-testid={`queue-work-${w.workId}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                        <strong>{w.title}</strong>
                        {w.pendingAttemptsCount > 0 ? (
                          <span className="oms-badge oms-badge--pending">
                            {w.pendingAttemptsCount} pending
                          </span>
                        ) : w.wordBandIndex !== null ? (
                          <span className="oms-badge oms-badge--forest">Band set</span>
                        ) : (
                          <span className="oms-badge">No band</span>
                        )}
                      </div>
                      <span className="oms-help">
                        {w.author ?? 'Unknown author'}
                        {w.wordCount !== null
                          ? ` · ${w.wordCount.toLocaleString('en-GB')} known words`
                          : ''}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selected work editor with impact preview */}
            {activeWork ? (
              <form
                onSubmit={handleSaveResolution}
                className="oms-card"
                style={{ display: 'grid', gap: '12px' }}
                data-testid="queue-resolve-form"
              >
                <h2 style={{ fontSize: '1.15rem' }}>{activeWork.title}</h2>
                {activeWork.pendingAttemptsCount > 0 ? (
                  <div className="oms-alert oms-alert--warn" data-testid="queue-impact-preview">
                    <strong>Pending impact preview:</strong> Saving a word band will immediately
                    settle {activeWork.pendingAttemptsCount} pending{' '}
                    {activeWork.pendingAttemptsCount === 1 ? 'finish' : 'finishes'} in order
                    {selectedBand ? ` (base ${selectedBand.basePoints} pts at level)` : ''}.
                  </div>
                ) : null}

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '44px' }}>
                  <input
                    type="checkbox"
                    checked={wordless}
                    onChange={(e) => setWordless(e.target.checked)}
                    style={{ width: '20px', height: '20px' }}
                  />
                  <span>Confirmed wordless book (0 words · Band 0)</span>
                </label>

                {!wordless ? (
                  <>
                    <div className="oms-field">
                      <label htmlFor="oms-queue-band" className="oms-label">
                        Word band (sets reward points immediately)
                      </label>
                      <select
                        id="oms-queue-band"
                        className="oms-select"
                        value={bandIdx}
                        onChange={(e) => setBandIdx(e.target.value)}
                      >
                        {settings.wordBands.map((b, i) => (
                          <option key={i} value={String(i)}>
                            {b.minWords.toLocaleString('en-GB')}
                            {b.maxWords !== null ? `–${b.maxWords.toLocaleString('en-GB')}` : '+'}{' '}
                            words → {b.basePoints} pts at level
                          </option>
                        ))}
                      </select>
                    </div>

                    <StoryInput
                      label="Exact confirmed word count (optional — for Known words treasures)"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={exactWords}
                      onChange={setExactWords}
                      placeholder="Leave blank if only selecting a band"
                      helpText="Never guessed from page count or band; backfills each completed read once."
                    />
                  </>
                ) : null}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <StoryInput
                    label="Series name (optional)"
                    value={seriesName}
                    onChange={setSeriesName}
                    placeholder="e.g. Willow Tales"
                  />
                  <StoryInput
                    label="Total volumes in series"
                    type="number"
                    min={1}
                    value={seriesTotal}
                    onChange={setSeriesTotal}
                    placeholder="e.g. 3"
                  />
                </div>
                <StoryInput
                  label="Volume order in series (optional)"
                  type="number"
                  min={1}
                  value={seriesOrder}
                  onChange={setSeriesOrder}
                  placeholder="e.g. 1"
                />

                {/* Per-reader difficulty for this work */}
                {readers.length > 0 ? (
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <span className="oms-label">Difficulty per reader</span>
                    {readers.map((r) => {
                      const existing = activeWork.affectedReaders.find((ar) => ar.readerId === r.id);
                      return (
                        <div
                          key={r.id}
                          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}
                        >
                          <span>{r.displayName}</span>
                          <select
                            aria-label={`Difficulty for ${r.displayName} on ${activeWork.title}`}
                            className="oms-select"
                            style={{ width: 'auto', minWidth: '160px' }}
                            defaultValue={existing?.difficulty ?? r.defaultDifficulty}
                            onChange={async (e) => {
                              try {
                                await onUpdateReaderWorkDifficulty(
                                  r.id,
                                  activeWork.workId,
                                  e.target.value as Difficulty,
                                );
                                setStatusMsg(`Updated difficulty for ${r.displayName}.`);
                              } catch (err) {
                                setErrorMsg(err instanceof Error ? err.message : 'Update failed.');
                              }
                            }}
                          >
                            {DIFFICULTY_ORDER.map((d) => (
                              <option key={d} value={d}>
                                {DIFFICULTY_LABELS[d]}
                              </option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                <StoryButton type="submit" variant="primary" full disabled={busy} testId="queue-save-btn">
                  {busy ? 'Saving & settling...' : 'Save metadata & settle pending'}
                </StoryButton>
              </form>
            ) : null}
          </div>

          {/* Duplicate Work Merge Tool with Impact Preview */}
          {works.length >= 2 ? (
            <section className="oms-card" style={{ display: 'grid', gap: '12px' }} data-testid="work-merge-panel">
              <h2 style={{ fontSize: '1.1rem' }}>Merge duplicate works</h2>
              <p className="oms-help">
                Preserves all dated completions and historic grants while preventing duplicate
                first-read payouts.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '10px',
                }}
              >
                <div className="oms-field">
                  <label htmlFor="oms-merge-source" className="oms-label">
                    Duplicate work to merge away
                  </label>
                  <select
                    id="oms-merge-source"
                    className="oms-select"
                    value={mergeSourceId}
                    onChange={(e) => {
                      setMergeSourceId(e.target.value);
                      setMergePreview(null);
                    }}
                  >
                    <option value="">Choose duplicate...</option>
                    {works.map((w) => (
                      <option key={w.workId} value={w.workId}>
                        {w.title} ({w.author ?? 'Unknown'})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="oms-field">
                  <label htmlFor="oms-merge-target" className="oms-label">
                    Canonical work to keep
                  </label>
                  <select
                    id="oms-merge-target"
                    className="oms-select"
                    value={mergeTargetId}
                    onChange={(e) => {
                      setMergeTargetId(e.target.value);
                      setMergePreview(null);
                    }}
                  >
                    <option value="">Choose canonical work...</option>
                    {works
                      .filter((w) => w.workId !== mergeSourceId)
                      .map((w) => (
                        <option key={w.workId} value={w.workId}>
                          {w.title} ({w.author ?? 'Unknown'})
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              {mergePreview ? (
                <div className="oms-alert oms-alert--warn" data-testid="merge-impact-preview">
                  <strong>Merge preview:</strong> {mergePreview.summary} ({mergePreview.affectedAttempts}{' '}
                  recorded readings across {mergePreview.affectedReaders} reader(s)).
                </div>
              ) : null}

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <StoryButton
                  variant="secondary"
                  small
                  disabled={busy || !mergeSourceId || !mergeTargetId || mergeSourceId === mergeTargetId}
                  onClick={async () => {
                    setBusy(true);
                    setErrorMsg(null);
                    try {
                      const prev = await onPreviewMerge(mergeSourceId, mergeTargetId);
                      setMergePreview(prev);
                    } catch (err) {
                      setErrorMsg(err instanceof Error ? err.message : 'Preview failed.');
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Preview merge impact
                </StoryButton>
                {mergePreview ? (
                  <StoryButton
                    variant="primary"
                    small
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      setErrorMsg(null);
                      try {
                        await onConfirmMerge(mergeSourceId, mergeTargetId);
                        setMergePreview(null);
                        setMergeSourceId('');
                        setMergeTargetId('');
                        setStatusMsg('Works merged cleanly with full history preserved.');
                      } catch (err) {
                        setErrorMsg(err instanceof Error ? err.message : 'Merge failed.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    Confirm merge
                  </StoryButton>
                ) : null}
              </div>
            </section>
          ) : null}
        </div>
      </ArchFrame>
    </div>
  );
}

export interface ParentBalanceViewProps {
  settings: EditableBalanceSettings;
  auditLogs: readonly ParentAuditItem[];
  onPreviewSettings: (
    next: EditableBalanceSettings,
  ) => Promise<{
    valid: boolean;
    errors?: string[];
    impactSummary: string;
    newlyGrantedKeysByReader?: Array<{ displayName: string; extraKeys: number }>;
  }>;
  onSaveSettings: (next: EditableBalanceSettings) => Promise<void>;
  exportUrl: string;
}

/**
 * Parent Balance Settings, Impact Preview, Family JSON Export & Audit Log (/parent/balance).
 */
export function ParentBalanceView({
  settings,
  auditLogs,
  onPreviewSettings,
  onSaveSettings,
  exportUrl,
}: ParentBalanceViewProps) {
  const [draft, setDraft] = useState<EditableBalanceSettings>(() =>
    structuredClone(settings ?? DEFAULT_EDITABLE_BALANCE_SETTINGS),
  );
  const [previewInfo, setPreviewInfo] = useState<{
    valid: boolean;
    errors?: string[];
    impactSummary: string;
    newlyGrantedKeysByReader?: Array<{ displayName: string; extraKeys: number }>;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateThreshold = (index: number, raw: string) => {
    const val = Number.parseInt(raw, 10);
    setDraft((prev) => {
      const nextThresholds = [...prev.roomUnlocks.thresholds];
      nextThresholds[index] = Number.isNaN(val) ? 0 : Math.max(0, val);
      return {
        ...prev,
        roomUnlocks: { ...prev.roomUnlocks, thresholds: nextThresholds },
      };
    });
    setPreviewInfo(null);
  };

  const updatePrice = (cat: ShopCategory, tierIdx: 0 | 1 | 2, raw: string) => {
    const val = Number.parseInt(raw, 10);
    setDraft((prev) => {
      const triple: [number, number, number] = [...prev.prices[cat]] as [number, number, number];
      triple[tierIdx] = Number.isNaN(val) ? 1 : Math.max(1, val);
      return {
        ...prev,
        prices: { ...prev.prices, [cat]: triple },
      };
    });
    setPreviewInfo(null);
  };

  const updateBandBase = (bandIdx: number, raw: string) => {
    const val = Number.parseInt(raw, 10);
    setDraft((prev) => {
      const nextBands = prev.wordBands.map((b, i) =>
        i === bandIdx ? { ...b, basePoints: Number.isNaN(val) ? 1 : Math.max(1, val) } : b,
      );
      return { ...prev, wordBands: nextBands };
    });
    setPreviewInfo(null);
  };

  const handlePreview = async () => {
    setBusy(true);
    setErrorMsg(null);
    setSavedMsg(null);
    try {
      const res = await onPreviewSettings(draft);
      setPreviewInfo(res);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Validation failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async () => {
    setBusy(true);
    setErrorMsg(null);
    setSavedMsg(null);
    try {
      await onSaveSettings(draft);
      setSavedMsg(
        'Balance settings saved! Past awards, earned rooms, and owned furniture remain untouched.',
      );
      setPreviewInfo(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not save settings.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'grid', gap: '18px' }} data-testid="parent-balance-view">
      <ArchFrame soft>
        <div style={{ display: 'grid', gap: '18px' }}>
          <RibbonBanner
            title="Balance & Family Export"
            subtitle="Tune future point bands, prices & room thresholds safely without removing past progress"
          />

          {savedMsg ? (
            <div className="oms-alert oms-alert--success" role="status">
              {savedMsg}
            </div>
          ) : null}
          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          {/* 15 Room Unlock Thresholds */}
          <section className="oms-card" style={{ display: 'grid', gap: '10px' }}>
            <h2 style={{ fontSize: '1.1rem' }}>Room unlock lifetime point thresholds (1 to 15)</h2>
            <p className="oms-help">
              Room 1 (Living Room) starts at 0. Lowering a threshold grants any newly crossed keys
              once; raising a threshold never removes already-earned keys.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
                gap: '8px',
              }}
            >
              {draft.roomUnlocks.thresholds.map((t, idx) => (
                <label key={idx} className="oms-field">
                  <span className="oms-help">Room {idx + 1}</span>
                  <input
                    type="number"
                    className="oms-input"
                    style={{ padding: '6px 10px', minHeight: '42px' }}
                    value={t}
                    disabled={idx === 0}
                    min={0}
                    onChange={(e) => updateThreshold(idx, e.target.value)}
                    data-testid={`threshold-input-${idx}`}
                  />
                </label>
              ))}
            </div>
          </section>

          {/* Shop Category Tier Prices — responsive grid with zero horizontal overflow on 320px/390px */}
          <section className="oms-card" style={{ display: 'grid', gap: '10px' }}>
            <h2 style={{ fontSize: '1.1rem' }}>Shop prices (Standard / Special / Luxury)</h2>
            <div className="oms-price-header" aria-hidden="true">
              <span>Category</span>
              <span>Standard</span>
              <span>Special</span>
              <span>Luxury</span>
            </div>
            <div className="oms-price-list">
              {SHOP_CATEGORIES.map((cat) => (
                <div key={cat} className="oms-price-row">
                  <span className="oms-price-cat">{SHOP_CATEGORY_LABELS[cat]}</span>
                  <div className="oms-price-tiers">
                    {(['Standard', 'Special', 'Luxury'] as const).map((tierName, rawIdx) => {
                      const tierIdx = rawIdx as 0 | 1 | 2;
                      return (
                        <label key={tierName} className="oms-price-tier-field">
                          <span className="oms-price-tier-label">{tierName}</span>
                          <input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            className="oms-input oms-input--no-spin"
                            style={{
                              padding: '6px 8px',
                              minHeight: '42px',
                              textAlign: 'center',
                            }}
                            value={draft.prices[cat][tierIdx]}
                            aria-label={`${SHOP_CATEGORY_LABELS[cat]} ${tierName} price`}
                            onChange={(e) => updatePrice(cat, tierIdx, e.target.value)}
                            data-testid={`price-input-${cat}-${tierIdx}`}
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Word Band Base Points */}
          <section className="oms-card" style={{ display: 'grid', gap: '10px' }}>
            <h2 style={{ fontSize: '1.1rem' }}>Word band base awards (At my level ×1)</h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                gap: '8px',
              }}
            >
              {draft.wordBands.map((b, i) => (
                <label key={i} className="oms-field">
                  <span className="oms-help">
                    {b.minWords.toLocaleString('en-GB')}
                    {b.maxWords !== null ? `–${b.maxWords.toLocaleString('en-GB')}` : '+'} words
                  </span>
                  <input
                    type="number"
                    min={1}
                    className="oms-input"
                    style={{ padding: '6px 10px', minHeight: '40px' }}
                    value={b.basePoints}
                    onChange={(e) => updateBandBase(i, e.target.value)}
                  />
                </label>
              ))}
            </div>
          </section>

          {/* Preview & Save Bar */}
          {previewInfo ? (
            <div
              className={`oms-alert ${previewInfo.valid ? 'oms-alert--warn' : 'oms-alert--error'}`}
              data-testid="balance-impact-preview"
            >
              <strong>{previewInfo.valid ? 'Impact preview:' : 'Validation issues:'}</strong>{' '}
              {previewInfo.impactSummary}
              {previewInfo.errors && previewInfo.errors.length > 0 ? (
                <ul style={{ margin: '6px 0 0 18px' }}>
                  {previewInfo.errors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              ) : null}
              {previewInfo.newlyGrantedKeysByReader &&
              previewInfo.newlyGrantedKeysByReader.length > 0 ? (
                <p className="oms-help" style={{ marginTop: '6px', color: 'inherit' }}>
                  New room keys unlocked by lowering thresholds:{' '}
                  {previewInfo.newlyGrantedKeysByReader
                    .map((r) => `${r.displayName} (+${r.extraKeys})`)
                    .join(', ')}
                </p>
              ) : null}
            </div>
          ) : null}

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <StoryButton
              variant="secondary"
              disabled={busy}
              onClick={handlePreview}
              testId="balance-preview-btn"
            >
              Preview effect
            </StoryButton>
            <StoryButton
              variant="primary"
              disabled={busy || (previewInfo !== null && !previewInfo.valid)}
              onClick={handleSave}
              testId="balance-save-btn"
            >
              {busy ? 'Saving...' : 'Save balance settings'}
            </StoryButton>
            <a
              href={exportUrl}
              download="one-more-storey-family-export.json"
              className="oms-btn oms-btn--secondary"
              data-testid="family-export-btn"
            >
              Export family reading history (JSON)
            </a>
          </div>

          {/* Audit history */}
          <section className="oms-card" style={{ display: 'grid', gap: '8px' }}>
            <h2 style={{ fontSize: '1.08rem' }}>Recent family changes</h2>
            {auditLogs.length === 0 ? (
              <p className="oms-help">No parent changes recorded yet.</p>
            ) : (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '6px' }}>
                {auditLogs.slice(0, 12).map((item) => (
                  <li
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '10px',
                      flexWrap: 'wrap',
                      borderBottom: '1px solid rgba(140, 88, 38, 0.2)',
                      paddingBottom: '6px',
                      fontSize: '0.9rem',
                    }}
                  >
                    <span>
                      <strong>{item.action}</strong>
                      {item.summary ? ` — ${item.summary}` : ` (${item.targetType})`}
                    </span>
                    <span className="oms-help">{item.createdAt.slice(0, 16).replace('T', ' ')}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </ArchFrame>
    </div>
  );
}
