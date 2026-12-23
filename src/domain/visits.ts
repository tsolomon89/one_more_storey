import { type RoomId, type TreasureId, type ValidationResult } from './types';

/**
 * Identical friendly message returned for unknown player ID, closed house, wrong secret,
 * or expired/revoked visitor grant so no target enumeration is possible.
 */
export const GENERIC_VISIT_DENIED_MESSAGE =
  'We could not open that door. Check the player ID and visit secret, or ask if visits are open.';

const COMMON_WEAK_SECRETS = new Set([
  'password',
  'password1',
  'password123',
  '123456',
  '12345678',
  '123456789',
  '1234567890',
  '00000000',
  '11111111',
  'qwerty',
  'qwertyui',
  'qwerty123',
  'letmein',
  'welcome',
  'welcome1',
  'secret',
  'mysecret',
  'housekey',
  'myhouse',
  'openhouse',
  'opensesame',
  'onemorestorey',
  'storybook',
  'reading',
  'books',
  'library',
  'magic',
  'princess',
  'sunshine',
  'rainbow',
  'unicorn',
  'hello',
  'hello123',
  'abcdef',
  'abcdefgh',
  'admin',
  'guest',
  'visitor',
  'family',
  'friend',
  'friends',
  'owl27',
  'iloveyou',
  'football',
  'dragon',
  'monkey',
  'master',
]);

const SEQUENTIAL_PATTERNS = ['0123456789', '9876543210', 'abcdefghijklmnopqrstuvwxyz', 'qwertyuiopasdfghjklzxcvbnm'];

function normalizeForWeakCheck(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export interface VisitSecretContext {
  loginPassword?: string;
  username?: string;
  playerId?: string;
  displayName?: string;
}

/**
 * Validates an owner-chosen house visit secret:
 * - Rejects blank, overly short (< 8 chars), overly long (> 64 chars)
 * - Rejects common/weak words, repeated characters, numeric-only or keyboard sequences
 * - Requires either 2+ distinct words (e.g. "mossy kettle lantern") OR 10+ chars with letters & digits/symbols
 * - Rejects reuse of login password, username, player ID, or display name
 */
export function validateVisitSecret(
  rawSecret: string,
  context?: VisitSecretContext,
): ValidationResult<string> {
  const errors: string[] = [];

  if (typeof rawSecret !== 'string' || rawSecret.trim().length === 0) {
    return { valid: false, errors: ['Choose a visit secret phrase before opening your door.'] };
  }

  const trimmed = rawSecret.trim().replace(/\s+/g, ' ');

  if (trimmed.length < 8) {
    errors.push('Visit secret must be at least 8 characters long (for example, two or three unrelated words).');
  }

  if (trimmed.length > 64) {
    errors.push('Visit secret must be 64 characters or fewer.');
  }

  const compact = normalizeForWeakCheck(trimmed);
  if (compact.length === 0) {
    errors.push('Visit secret must include letters or numbers.');
  }

  if (COMMON_WEAK_SECRETS.has(compact)) {
    errors.push('That phrase is too common. Try two or three unrelated words instead.');
  }

  if (/^\d+$/.test(compact)) {
    errors.push('Visit secret cannot be numbers only. Use unrelated words instead.');
  }

  if (compact.length > 0 && new Set(compact).size <= 2) {
    errors.push('Visit secret is too repetitive. Try unrelated words.');
  }

  if (compact.length >= 6 && SEQUENTIAL_PATTERNS.some((seq) => seq.includes(compact))) {
    errors.push('Visit secret is too easy to guess. Avoid simple sequences.');
  }

  const words = trimmed
    .toLowerCase()
    .split(/[\s\-_]+/)
    .filter((w) => w.length > 0);
  const distinctWords = new Set(words);
  const hasMultipleDistinctWords = distinctWords.size >= 2 && words.every((w) => w.length >= 2);
  const hasStrongSingleToken =
    trimmed.length >= 10 && /[a-z]/i.test(trimmed) && (/\d/.test(trimmed) || /[^a-z0-9\s]/i.test(trimmed));

  if (trimmed.length >= 8 && !hasMultipleDistinctWords && !hasStrongSingleToken) {
    errors.push(
      'Use at least two unrelated words (such as "amber kettle willow") so the visit secret is easy to remember and hard to guess.',
    );
  }

  if (context?.loginPassword) {
    const loginTrimmed = context.loginPassword.trim();
    if (
      trimmed === loginTrimmed ||
      trimmed.toLowerCase() === loginTrimmed.toLowerCase() ||
      (compact.length > 0 && compact === normalizeForWeakCheck(loginTrimmed))
    ) {
      errors.push('Your visit secret must be different from your sign-in password.');
    }
  }

  if (context?.username) {
    const u = normalizeForWeakCheck(context.username);
    if (u.length >= 3 && (compact === u || compact.includes(u))) {
      errors.push('Your visit secret should not contain your username.');
    }
  }

  if (context?.playerId) {
    const p = normalizeForWeakCheck(context.playerId);
    if (p.length >= 3 && (compact === p || compact.includes(p))) {
      errors.push('Your visit secret should not contain your player ID.');
    }
  }

  if (context?.displayName) {
    const d = normalizeForWeakCheck(context.displayName);
    if (d.length >= 3 && compact === d) {
      errors.push('Your visit secret cannot be your display name.');
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, value: trimmed, errors: [] };
}

const PHRASE_WORDS_A = [
  'amber',
  'mossy',
  'velvet',
  'copper',
  'silver',
  'clover',
  'pebble',
  'willow',
  'meadow',
  'russet',
  'thistle',
  'bramble',
  'hazel',
  'linden',
  'ochre',
  'sorrel',
] as const;

const PHRASE_WORDS_B = [
  'kettle',
  'lantern',
  'acorn',
  'teacup',
  'compass',
  'mitten',
  'orchard',
  'sparrow',
  'feather',
  'ribbon',
  'peacock',
  'badger',
  'otter',
  'satchel',
  'bellows',
  'thimble',
] as const;

const PHRASE_WORDS_C = [
  'harbour',
  'banyan',
  'marigold',
  'fennel',
  'cobble',
  'birch',
  'walnut',
  'almond',
  'juniper',
  'saffron',
  'marmot',
  'kestrel',
  'cedar',
  'tartan',
  'quartz',
  'primrose',
] as const;

/**
 * Generates memorable unrelated 3-word phrases for the "Suggest a phrase" control.
 */
export function suggestVisitSecretPhrases(
  count = 3,
  rng: () => number = Math.random,
): string[] {
  const results: string[] = [];
  const seen = new Set<string>();
  let guard = 0;

  while (results.length < count && guard < count * 20) {
    guard += 1;
    const w1 = PHRASE_WORDS_A[Math.floor(rng() * PHRASE_WORDS_A.length)];
    const w2 = PHRASE_WORDS_B[Math.floor(rng() * PHRASE_WORDS_B.length)];
    const w3 = PHRASE_WORDS_C[Math.floor(rng() * PHRASE_WORDS_C.length)];
    const phrase = `${w1} ${w2} ${w3}`;
    if (!seen.has(phrase) && validateVisitSecret(phrase).valid) {
      seen.add(phrase);
      results.push(phrase);
    }
  }

  return results;
}

export interface GuestBookSpineDto {
  id: string;
  colourSeed: string;
  title?: string;
  author?: string;
  coverUrl?: string | null;
}

export interface GuestDisplayedTreasureDto {
  treasureId: TreasureId;
  slotId: string | null;
}

export interface GuestRoomDto {
  roomId: RoomId;
  equipped: Record<string, string>;
  displayedTreasures: GuestDisplayedTreasureDto[];
}

export interface GuestHouseProjection {
  mode: 'guest';
  ownerPlayerId: string;
  ownerDisplayName: string;
  openRoomIds: RoomId[];
  rooms: Record<string, GuestRoomDto>;
  shareFinishedBooks: boolean;
  finishedBookCount: number;
  shelfSpines: GuestBookSpineDto[];
}

export interface GuestProjectionSource {
  ownerPlayerId: string;
  ownerDisplayName: string;
  shareFinishedBooks: boolean;
  openRoomIds: readonly RoomId[];
  roomLayouts: Readonly<Record<string, Readonly<Record<string, string>>>>;
  displayedTreasures: ReadonlyArray<{
    treasureId: TreasureId;
    displayedRoomId: RoomId | null;
    displayedSlotId: string | null;
  }>;
  finishedBooks: ReadonlyArray<{
    spineId: string;
    colourSeed: string;
    title: string;
    author: string;
    coverUrl: string | null;
  }>;
}

/**
 * Explicit allowlist mapper for read-only guest house views.
 * NEVER spreads raw DB rows. Omits titles, authors, and covers unless shareFinishedBooks === true.
 * Never exposes dates, scores, balances, progress, lists, usernames, credentials, or secrets.
 */
export function projectGuestHouse(source: GuestProjectionSource): GuestHouseProjection {
  const openRoomSet = new Set<RoomId>(source.openRoomIds);
  const rooms: Record<string, GuestRoomDto> = {};

  for (const roomId of source.openRoomIds) {
    const rawEquipped = source.roomLayouts[roomId] ?? {};
    const equipped: Record<string, string> = {};
    for (const [slotId, itemId] of Object.entries(rawEquipped)) {
      if (typeof slotId === 'string' && typeof itemId === 'string') {
        equipped[slotId] = itemId;
      }
    }

    const roomTreasures: GuestDisplayedTreasureDto[] = [];
    for (const treasure of source.displayedTreasures) {
      if (treasure.displayedRoomId === roomId && openRoomSet.has(roomId)) {
        roomTreasures.push({
          treasureId: treasure.treasureId,
          slotId: treasure.displayedSlotId ?? null,
        });
      }
    }

    rooms[roomId] = {
      roomId,
      equipped,
      displayedTreasures: roomTreasures,
    };
  }

  const shelfSpines: GuestBookSpineDto[] = source.finishedBooks.map((book) => {
    if (source.shareFinishedBooks) {
      return {
        id: book.spineId,
        colourSeed: book.colourSeed,
        title: book.title,
        author: book.author,
        coverUrl: book.coverUrl,
      };
    }
    return {
      id: book.spineId,
      colourSeed: book.colourSeed,
    };
  });

  return {
    mode: 'guest',
    ownerPlayerId: source.ownerPlayerId,
    ownerDisplayName: source.ownerDisplayName,
    openRoomIds: [...source.openRoomIds],
    rooms,
    shareFinishedBooks: source.shareFinishedBooks,
    finishedBookCount: source.finishedBooks.length,
    shelfSpines,
  };
}
