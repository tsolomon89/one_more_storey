import {
  DEFAULT_BALANCE_SETTINGS,
  ROOM_IDS,
  type RoomId,
  STARTER_ROOM_ID,
} from './types';

export interface MilestoneGrantCandidate {
  /** 1-based ordinal (1 = Living Room starter at threshold 0, 2..15 = unlockable choices). */
  milestoneOrdinal: number;
  thresholdPointsSnapshot: number;
}

export interface RoomUnlockRecord {
  id: string;
  milestoneOrdinal: number;
  thresholdPointsSnapshot: number;
  roomId: RoomId | null;
}

export interface MilestoneSummary {
  totalEntitlements: number;
  openRoomsCount: number;
  unclaimedKeysCount: number;
  openRoomIds: RoomId[];
  remainingRoomIds: RoomId[];
  nextMilestoneOrdinal: number | null;
  nextThresholdPoints: number | null;
  pointsToNextUnlock: number | null;
}

/**
 * Counts how many milestone entitlements (including the Living Room starter at 0)
 * are satisfied by a given lifetime point total against an ordered threshold list.
 */
export function countEntitlementsAtLifetime(
  lifetimePoints: number,
  thresholds: readonly number[] = DEFAULT_BALANCE_SETTINGS.roomUnlocks.thresholds,
): number {
  if (!Number.isInteger(lifetimePoints) || lifetimePoints < 0) {
    throw new RangeError(`lifetimePoints must be a non-negative integer, got ${lifetimePoints}`);
  }
  let count = 0;
  for (const threshold of thresholds) {
    if (lifetimePoints >= threshold) {
      count += 1;
    }
  }
  return count;
}

/**
 * Computes ONLY newly earned ordinal milestones that are not already granted.
 * Invariants:
 * - Ordinal-based (1..thresholds.length).
 * - Raising thresholds NEVER revokes already-granted ordinals.
 * - Lowering thresholds grants ONLY missing ordinals once.
 * - Never exceeds thresholds.length (15 rooms total).
 */
export function computeNewMilestoneGrants(params: {
  lifetimePoints: number;
  existingGrantedOrdinals: readonly number[];
  thresholds?: readonly number[];
}): MilestoneGrantCandidate[] {
  const thresholds = params.thresholds ?? DEFAULT_BALANCE_SETTINGS.roomUnlocks.thresholds;
  if (!Number.isInteger(params.lifetimePoints) || params.lifetimePoints < 0) {
    throw new RangeError(
      `lifetimePoints must be a non-negative integer, got ${params.lifetimePoints}`,
    );
  }

  const existing = new Set<number>(params.existingGrantedOrdinals);
  const grants: MilestoneGrantCandidate[] = [];

  for (let idx = 0; idx < thresholds.length; idx++) {
    const milestoneOrdinal = idx + 1;
    const threshold = thresholds[idx];
    if (params.lifetimePoints >= threshold && !existing.has(milestoneOrdinal)) {
      grants.push({
        milestoneOrdinal,
        thresholdPointsSnapshot: threshold,
      });
    }
  }

  return grants;
}

/**
 * Summarises a reader's current house unlock state from their durable ordinal unlock records.
 * Open rooms + unclaimed keys always equals total granted entitlements.
 */
export function getMilestoneSummary(params: {
  lifetimePoints: number;
  unlocks: readonly Pick<RoomUnlockRecord, 'milestoneOrdinal' | 'roomId'>[];
  thresholds?: readonly number[];
}): MilestoneSummary {
  const thresholds = params.thresholds ?? DEFAULT_BALANCE_SETTINGS.roomUnlocks.thresholds;
  const grantedOrdinals = new Set<number>();
  const openRoomSet = new Set<RoomId>();
  let unclaimedKeysCount = 0;

  for (const unlock of params.unlocks) {
    grantedOrdinals.add(unlock.milestoneOrdinal);
    if (unlock.roomId !== null) {
      openRoomSet.add(unlock.roomId);
    } else {
      unclaimedKeysCount += 1;
    }
  }

  const openRoomIds = ROOM_IDS.filter((id) => openRoomSet.has(id));
  const remainingRoomIds = ROOM_IDS.filter((id) => !openRoomSet.has(id));

  let nextMilestoneOrdinal: number | null = null;
  let nextThresholdPoints: number | null = null;
  for (let idx = 0; idx < thresholds.length; idx++) {
    const ordinal = idx + 1;
    if (!grantedOrdinals.has(ordinal)) {
      nextMilestoneOrdinal = ordinal;
      nextThresholdPoints = thresholds[idx];
      break;
    }
  }

  const pointsToNextUnlock =
    nextThresholdPoints !== null ? Math.max(0, nextThresholdPoints - params.lifetimePoints) : null;

  return {
    totalEntitlements: params.unlocks.length,
    openRoomsCount: openRoomIds.length,
    unclaimedKeysCount,
    openRoomIds,
    remainingRoomIds,
    nextMilestoneOrdinal,
    nextThresholdPoints,
    pointsToNextUnlock,
  };
}

/**
 * Selects the oldest unclaimed milestone key (lowest milestoneOrdinal with roomId === null).
 */
export function selectOldestUnclaimedMilestone<
  T extends Pick<RoomUnlockRecord, 'id' | 'milestoneOrdinal' | 'roomId'>,
>(unlocks: readonly T[]): T | null {
  let best: T | null = null;
  for (const unlock of unlocks) {
    if (unlock.roomId !== null) continue;
    if (best === null || unlock.milestoneOrdinal < best.milestoneOrdinal) {
      best = unlock;
    }
  }
  return best;
}

export type RoomClaimValidationResult<T> =
  | { ok: true; keyToClaim: T }
  | {
      ok: false;
      code: 'INVALID_ROOM' | 'ROOM_ALREADY_OPEN' | 'NO_UNCLAIMED_KEYS';
      message: string;
    };

export function isValidRoomId(value: string): value is RoomId {
  return (ROOM_IDS as readonly string[]).includes(value);
}

/**
 * Validates whether a reader can claim a chosen room with their oldest unclaimed milestone key.
 */
export function validateRoomClaim<
  T extends Pick<RoomUnlockRecord, 'id' | 'milestoneOrdinal' | 'roomId'>,
>(params: { roomId: string; unlocks: readonly T[] }): RoomClaimValidationResult<T> {
  if (!isValidRoomId(params.roomId)) {
    return {
      ok: false,
      code: 'INVALID_ROOM',
      message: `Unknown room "${params.roomId}".`,
    };
  }

  if (
    params.roomId === STARTER_ROOM_ID ||
    params.unlocks.some((u) => u.roomId === params.roomId)
  ) {
    return {
      ok: false,
      code: 'ROOM_ALREADY_OPEN',
      message: 'This room is already open.',
    };
  }

  const keyToClaim = selectOldestUnclaimedMilestone(params.unlocks);
  if (!keyToClaim) {
    return {
      ok: false,
      code: 'NO_UNCLAIMED_KEYS',
      message: 'You do not have an available room choice yet.',
    };
  }

  return { ok: true, keyToClaim };
}
