'use client';

import React, { useMemo, useState } from 'react';
import {
  DESIGN_COLLECTIONS,
  type CatalogueItem,
  type DesignCollection,
  type RoomArtDefinition,
  type SvgAssetDef,
} from '@/artwork/types';
import { SHOP_CATEGORY_LABELS } from '@/domain/types';
import { RoomScene, type DisplayedTreasureItem } from '@/rendering/RoomScene';
import { SvgAssetView } from '@/rendering/SvgAssetView';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';
import {
  ArchFrame,
  BrassStarIcon,
  LeafSprig,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from './StorybookChrome';

export interface DecorateOption {
  item: CatalogueItem;
  price: number;
  owned: boolean;
  equipped: boolean;
}

export interface DecoratorViewProps {
  room: RoomArtDefinition;
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  equippedSlots: Readonly<Record<string, string>>;
  revision: number;
  availablePoints: number;
  lifetimePoints: number;
  /** Options grouped by slotId (from authoritative server catalogue & prices). */
  optionsBySlot: Readonly<Record<string, readonly DecorateOption[]>>;
  finishedBooks?: readonly FinishedBookSpine[];
  displayedTreasures?: readonly DisplayedTreasureItem[];
  initialSlotId?: string | null;
  initialPreviewItemId?: string | null;
  initialSaved?: boolean;
  onCommitSlot: (payload: {
    slotId: string;
    itemId: string;
    expectedPrice: number;
    expectedRevision: number;
  }) => Promise<void>;
  onRefreshRoom?: () => Promise<void>;
}

/**
 * Decorating screen matching Board 04 (mobile bottom picker) & Board 08 (laptop side-by-side).
 * - Tap "+" hotspots on the room OR labelled slot buttons (screen-reader & keyboard friendly!)
 * - Filter by any of the 10 design collections
 * - Live preview on the actual room background without charging anything
 * - Shows Use (owned), Buy for X (affordable), or Shortfall ("Need Y more points")
 * - Explicit Cancel, Saved confirmation, and Done actions
 */
export function DecoratorView({
  room,
  getAsset,
  equippedSlots,
  revision,
  availablePoints,
  lifetimePoints,
  optionsBySlot,
  finishedBooks = [],
  displayedTreasures = [],
  initialSlotId = null,
  initialPreviewItemId = null,
  initialSaved = false,
  onCommitSlot,
  onRefreshRoom,
}: DecoratorViewProps) {
  const editableSlots = useMemo(
    () => room.slots.filter((s) => s.editable && !s.protected),
    [room.slots],
  );

  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(
    initialSlotId ?? editableSlots[0]?.slotId ?? null,
  );
  const [previewItemId, setPreviewItemId] = useState<string | null>(initialPreviewItemId);
  const [collectionFilter, setCollectionFilter] = useState<DesignCollection | 'all'>('all');
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(initialSaved);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [staleConflict, setStaleConflict] = useState(false);

  const activeSlot = useMemo(
    () => editableSlots.find((s) => s.slotId === selectedSlotId) ?? editableSlots[0] ?? null,
    [editableSlots, selectedSlotId],
  );

  const slotOptions = useMemo(() => {
    if (!activeSlot) return [];
    const raw = optionsBySlot[activeSlot.slotId] ?? [];
    if (collectionFilter === 'all') return raw;
    return raw.filter((opt) => opt.item.collections.includes(collectionFilter));
  }, [activeSlot, collectionFilter, optionsBySlot]);

  const availableCollections = useMemo(() => {
    const present = new Set<DesignCollection>();
    for (const slot of editableSlots) {
      for (const opt of optionsBySlot[slot.slotId] ?? []) {
        for (const col of opt.item.collections) {
          present.add(col);
        }
      }
    }
    return DESIGN_COLLECTIONS.filter((c) => present.has(c));
  }, [editableSlots, optionsBySlot]);

  const previewOption = useMemo(() => {
    if (!activeSlot || !previewItemId) return null;
    return (
      (optionsBySlot[activeSlot.slotId] ?? []).find((o) => o.item.id === previewItemId) ?? null
    );
  }, [activeSlot, optionsBySlot, previewItemId]);

  const previewOverride =
    activeSlot && previewOption
      ? { slotId: activeSlot.slotId, assetId: previewOption.item.assetId }
      : null;

  const isPreviewChanged =
    previewOption !== null &&
    activeSlot !== null &&
    equippedSlots[activeSlot.slotId] !== previewOption.item.assetId;

  const needsPurchase =
    previewOption !== null && !previewOption.owned && previewOption.price > 0;
  const cost = needsPurchase ? previewOption.price : 0;
  const shortfall = needsPurchase ? Math.max(0, cost - availablePoints) : 0;
  const canCommit = Boolean(previewOption && isPreviewChanged && shortfall === 0 && !saving);

  const handleSelectSlot = (slotId: string) => {
    setSelectedSlotId(slotId);
    setPreviewItemId(null);
    setJustSaved(false);
    setErrorMsg(null);
    setStaleConflict(false);
  };

  const handleCommit = async () => {
    if (!activeSlot || !previewOption || !canCommit) return;
    setSaving(true);
    setErrorMsg(null);
    setStaleConflict(false);
    try {
      await onCommitSlot({
        slotId: activeSlot.slotId,
        itemId: previewOption.item.id,
        expectedPrice: cost,
        expectedRevision: revision,
      });
      setPreviewItemId(null);
      setJustSaved(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not save this change right now.';
      setErrorMsg(msg);
      if (msg.toLowerCase().includes('newer') || msg.toLowerCase().includes('revision')) {
        setStaleConflict(true);
      }
    } finally {
      setSaving(false);
    }
  };

  const headerTitle = previewOption
    ? `Try ${activeSlot?.label.toLowerCase() ?? 'item'}`
    : room.name;

  return (
    <div className="oms-desktop-split" data-testid="decorator-view">
      {/* Left / Top: Live Room Scene with interactive "+" hotspots */}
      <ArchFrame soft>
        <div style={{ display: 'grid', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <h1 style={{ fontSize: '1.35rem' }}>{headerTitle}</h1>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span className="oms-badge oms-badge--gold" data-testid="decorate-balance">
                <BrassStarIcon size={15} />
                {availablePoints} available
              </span>
              <span className="oms-badge">{lifetimePoints} lifetime</span>
            </div>
          </div>

          <RoomScene
            room={room}
            getAsset={getAsset}
            equippedSlots={equippedSlots}
            previewOverride={previewOverride}
            finishedBooks={room.roomId === 'living-room' ? finishedBooks : undefined}
            displayedTreasures={displayedTreasures}
            showHotspots={!previewOption}
            activeSlotId={activeSlot?.slotId ?? null}
            onSlotClick={handleSelectSlot}
            instanceSalt="decorate-live"
          />

          {/* Labelled accessible position buttons (never rely on SVG hotspots alone!) */}
          <div
            role="tablist"
            aria-label="Room positions to decorate"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}
          >
            {editableSlots.map((slot) => {
              const isSelected = activeSlot?.slotId === slot.slotId;
              return (
                <button
                  key={slot.slotId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`oms-btn oms-btn--sm ${
                    isSelected ? 'oms-btn--primary' : 'oms-btn--secondary'
                  }`}
                  onClick={() => handleSelectSlot(slot.slotId)}
                  data-testid={`slot-tab-${slot.slotId}`}
                >
                  {slot.label}
                </button>
              );
            })}
          </div>
        </div>
      </ArchFrame>

      {/* Right / Bottom: Storybook Picker Panel matching Board 04 & Board 08 */}
      <ArchFrame soft>
        <div style={{ display: 'grid', gap: '12px' }}>
          <RibbonBanner
            as="h2"
            title={activeSlot ? activeSlot.label : 'Decorate'}
            subtitle={
              previewOption
                ? `Previewing ${previewOption.item.name} — cancel any time for free`
                : 'Choose a piece to try in this spot'
            }
          />

          {/* Mixable collection filter tags */}
          {availableCollections.length > 0 ? (
            <div
              style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}
              aria-label="Filter by collection"
            >
              <button
                type="button"
                className={`oms-badge ${collectionFilter === 'all' ? 'oms-badge--forest' : ''}`}
                style={{ cursor: 'pointer', minHeight: '36px' }}
                onClick={() => setCollectionFilter('all')}
              >
                All styles
              </button>
              {availableCollections.map((col) => (
                <button
                  key={col}
                  type="button"
                  className={`oms-badge ${collectionFilter === col ? 'oms-badge--forest' : ''}`}
                  style={{ cursor: 'pointer', minHeight: '36px' }}
                  onClick={() => setCollectionFilter(col)}
                >
                  {col}
                </button>
              ))}
            </div>
          ) : null}

          {/* Saved confirmation badge matching Board 04 screen 3 */}
          {justSaved ? (
            <div
              className="oms-alert oms-alert--success"
              role="status"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontWeight: 700,
              }}
              data-testid="decorate-saved-badge"
            >
              <LeafSprig />
              <span>✓ Saved</span>
              <LeafSprig flip />
            </div>
          ) : null}

          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert" data-testid="decorate-error">
              <p>{errorMsg}</p>
              {staleConflict && onRefreshRoom ? (
                <div style={{ marginTop: '8px' }}>
                  <StoryButton variant="secondary" small onClick={onRefreshRoom}>
                    Reload latest room
                  </StoryButton>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Item options list */}
          {slotOptions.length === 0 ? (
            <div className="oms-card" style={{ textAlign: 'center' }}>
              <p className="oms-help">
                No items match this filter for {activeSlot?.label.toLowerCase() ?? 'this spot'}.
              </p>
              {collectionFilter !== 'all' ? (
                <div style={{ marginTop: '8px' }}>
                  <StoryButton variant="secondary" small onClick={() => setCollectionFilter('all')}>
                    Show all styles
                  </StoryButton>
                </div>
              ) : null}
            </div>
          ) : (
            <div
              style={{ display: 'grid', gap: '10px', maxHeight: '420px', overflowY: 'auto', padding: '2px' }}
              data-testid="decorate-options-list"
            >
              {slotOptions.map((opt) => {
                const asset = getAsset(opt.item.assetId);
                const isSelected = previewOption
                  ? previewOption.item.id === opt.item.id
                  : opt.equipped;
                return (
                  <button
                    key={opt.item.id}
                    type="button"
                    onClick={() => {
                      setPreviewItemId(opt.item.id);
                      setJustSaved(false);
                      setErrorMsg(null);
                    }}
                    className={`oms-card ${isSelected ? 'oms-card--selected' : ''}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      padding: '10px 12px',
                    }}
                    aria-pressed={isSelected}
                    data-testid={`decorate-option-${opt.item.id}`}
                  >
                    <div
                      style={{
                        width: '74px',
                        height: '58px',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--oms-paper-warm)',
                        borderRadius: '10px',
                        padding: '4px',
                      }}
                    >
                      {asset ? (
                        <SvgAssetView asset={asset} thumbnail width="100%" height="100%" decorative />
                      ) : null}
                    </div>
                    <div style={{ minWidth: 0, flex: 1, display: 'grid', gap: '3px' }}>
                      <strong style={{ fontSize: '1.02rem' }}>{opt.item.name}</strong>
                      <span className="oms-help">
                        {SHOP_CATEGORY_LABELS[opt.item.category]} · {opt.item.tier}
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '2px' }}>
                        {opt.equipped ? (
                          <span className="oms-badge oms-badge--forest">In room</span>
                        ) : opt.owned || opt.price === 0 ? (
                          <span className="oms-badge">Owned · Free swap</span>
                        ) : (
                          <span className="oms-badge oms-badge--gold">
                            <BrassStarIcon size={13} />
                            {opt.price} points
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Action bar: Buy for X / Use / Shortfall notice / Cancel / Done */}
          <div style={{ display: 'grid', gap: '8px', marginTop: '4px' }}>
            {previewOption && isPreviewChanged ? (
              shortfall > 0 ? (
                <div className="oms-alert oms-alert--warn" data-testid="decorate-shortfall">
                  <strong>
                    Need {shortfall} more {shortfall === 1 ? 'point' : 'points'}
                  </strong>
                  <p className="oms-help" style={{ marginTop: '2px', color: 'inherit' }}>
                    {previewOption.item.name} costs {cost} points and you have {availablePoints}{' '}
                    available.
                  </p>
                </div>
              ) : (
                <StoryButton
                  variant="primary"
                  full
                  disabled={!canCommit}
                  onClick={handleCommit}
                  testId="decorate-commit-btn"
                >
                  {saving ? (
                    'Saving...'
                  ) : needsPurchase ? (
                    <>
                      <span>Buy for {cost}</span>
                      <BrassStarIcon size={18} />
                    </>
                  ) : (
                    'Use'
                  )}
                </StoryButton>
              )
            ) : null}

            {previewOption ? (
              <StoryButton
                variant="secondary"
                full
                disabled={saving}
                onClick={() => {
                  setPreviewItemId(null);
                  setErrorMsg(null);
                }}
                testId="decorate-cancel-btn"
              >
                Cancel
              </StoryButton>
            ) : (
              <StoryLinkButton
                href={`/rooms/${encodeURIComponent(room.roomId)}`}
                variant="primary"
                full
                testId="decorate-done-btn"
              >
                Done
              </StoryLinkButton>
            )}
          </div>
        </div>
      </ArchFrame>
    </div>
  );
}
