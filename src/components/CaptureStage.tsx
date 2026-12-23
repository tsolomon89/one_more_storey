'use client';

import React, { useMemo } from 'react';
import { ROOM_IDS, type RoomId } from '@/artwork/types';
import { isRoomId } from '@/config/balance';
import {
  getClientAssetById,
  getClientRoomArt,
  getRoomPairStripAssets,
  ROOMS_BY_ID,
} from '@/rendering/artwork-client';
import { HouseCutaway } from '@/rendering/HouseCutaway';
import { ItemStrip } from '@/rendering/ItemStrip';
import { RoomScene } from '@/rendering/RoomScene';

export interface CaptureStageProps {
  targetId: string;
}

/**
 * Deterministic isolated artwork stage used ONLY by non-production `npm run art:capture`
 * (guarded server-side in `/capture/[targetId]/page.tsx`).
 * Renders the EXACT SAME `HouseCutaway`, `RoomScene`, and `ItemStrip` components as the live app!
 */
export function CaptureStage({ targetId }: CaptureStageProps) {
  const allRoomsUnlocked = useMemo(() => new Set<RoomId>(ROOM_IDS), []);
  const freshUnlocked = useMemo(() => new Set<RoomId>(['living-room']), []);

  const allLookALayouts = useMemo(() => {
    const out: Partial<Record<RoomId, Readonly<Record<string, string>>>> = {};
    for (const rid of ROOM_IDS) {
      const art = ROOMS_BY_ID[rid];
      if (art) {
        out[rid] = art.lookA;
      }
    }
    return out;
  }, []);

  const freshLayouts = useMemo(() => {
    const lr = ROOMS_BY_ID['living-room'];
    return lr ? ({ 'living-room': lr.starterLayout } as Partial<Record<RoomId, Readonly<Record<string, string>>>>) : {};
  }, []);

  // 1. House artwork states
  if (targetId === 'house-complete') {
    return (
      <div className="oms-capture-stage" style={{ background: '#2D3566' }}>
        <div
          data-capture-root="house-complete"
          style={{ width: '100%', maxWidth: '720px', margin: '0 auto' }}
        >
          <HouseCutaway
            roomsById={ROOMS_BY_ID}
            getAsset={getClientAssetById}
            unlockedRoomIds={allRoomsUnlocked}
            layoutsByRoom={allLookALayouts}
            artworkOnly
            showTitleRibbon
            useFullLookbookShelf
          />
        </div>
      </div>
    );
  }

  if (targetId === 'house-new') {
    return (
      <div className="oms-capture-stage" style={{ background: '#2D3566' }}>
        <div
          data-capture-root="house-new"
          style={{ width: '100%', maxWidth: '720px', margin: '0 auto' }}
        >
          <HouseCutaway
            roomsById={ROOMS_BY_ID}
            getAsset={getClientAssetById}
            unlockedRoomIds={freshUnlocked}
            layoutsByRoom={freshLayouts}
            finishedBooks={[]}
            artworkOnly
            showTitleRibbon
          />
        </div>
      </div>
    );
  }

  // 2. Extra trouble-case shelf renders
  if (targetId === 'living-room-empty-shelf' || targetId === 'living-room-full-shelf') {
    const lr = getClientRoomArt('living-room');
    if (!lr) return <div data-capture-missing={targetId}>Room art not loaded</div>;
    const isFull = targetId === 'living-room-full-shelf';
    return (
      <div className="oms-capture-stage">
        <div
          data-capture-root={targetId}
          style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}
        >
          <RoomScene
            room={lr}
            getAsset={getClientAssetById}
            equippedSlots={isFull ? lr.lookA : lr.starterLayout}
            finishedBooks={
              isFull
                ? [
                    { workId: 'w1', title: 'Willow Wood', colourSeed: 'willow-wood' },
                    { workId: 'w2', title: 'Willow Lake', colourSeed: 'willow-lake' },
                    { workId: 'w3', title: 'Little Willow', colourSeed: 'little-willow' },
                    { workId: 'w4', title: 'The Star Lantern', colourSeed: 'star-lantern' },
                    { workId: 'w5', title: 'Cloud Meadow', colourSeed: 'cloud-meadow' },
                    { workId: 'w6', title: 'Orchard Cat', colourSeed: 'orchard-cat' },
                    { workId: 'w7', title: 'Copper Kettle', colourSeed: 'copper-kettle' },
                    { workId: 'w8', title: 'Northern Stars', colourSeed: 'northern-stars' },
                  ]
                : []
            }
            instanceSalt={targetId}
          />
        </div>
      </div>
    );
  }

  // 3. Six-item cutout strips: `<roomId>-items`
  if (targetId.endsWith('-items')) {
    const rawRoom = targetId.slice(0, -'-items'.length);
    if (isRoomId(rawRoom)) {
      const stripAssets = getRoomPairStripAssets(rawRoom);
      if (stripAssets.length > 0) {
        return (
          <div className="oms-capture-stage" style={{ background: '#FAF1DF' }}>
            <div data-capture-root={targetId}>
              <ItemStrip items={stripAssets} captureMode />
            </div>
          </div>
        );
      }
    }
  }

  // 4. Room Look A / Look B / Mixed: `<roomId>-a`, `<roomId>-b`, `<roomId>-mixed`
  const match = targetId.match(/^(.+)-(a|b|mixed)$/);
  if (match) {
    const rawRoom = match[1]!;
    const variant = match[2] as 'a' | 'b' | 'mixed';
    if (isRoomId(rawRoom)) {
      const room = getClientRoomArt(rawRoom);
      if (room) {
        let slots: Record<string, string>;
        if (variant === 'a') {
          slots = { ...room.lookA };
        } else if (variant === 'b') {
          slots = { ...room.lookB };
        } else {
          // Mixed look: combine lookA base with lookB secondary pair items
          const keys = Object.keys(room.lookB);
          slots = { ...room.lookA };
          keys.forEach((k, idx) => {
            if (idx % 2 === 1 && room.lookB[k]) {
              slots[k] = room.lookB[k]!;
            }
          });
          if (rawRoom === 'living-room') {
            slots = {
              ...room.lookA,
              'side-light': 'living-room-side-light-b',
              rug: 'living-room-rug-a',
            };
          }
        }

        return (
          <div className="oms-capture-stage">
            <div
              data-capture-root={targetId}
              style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}
            >
              <RoomScene
                room={room}
                getAsset={getClientAssetById}
                equippedSlots={slots}
                useFullLookbookShelf={rawRoom === 'living-room'}
                instanceSalt={`capture-${targetId}`}
              />
            </div>
          </div>
        );
      }
    }
  }

  return (
    <div className="oms-capture-stage" data-capture-missing={targetId}>
      <p>Unknown capture target: {targetId}</p>
    </div>
  );
}
