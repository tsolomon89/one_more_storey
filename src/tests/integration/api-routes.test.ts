import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { applyMigrations, closeDefaultDb, getDbHandle } from '@/db';
import { seedFixtureWorks, seedSyntheticFamily, type SeededFamilyResult, type SeededFixtureWorks } from '@/db/fixtures';
import { GET as getHealth } from '@/app/api/health/route';
import { POST as postLogin } from '@/app/api/auth/login/route';
import { POST as postLogout } from '@/app/api/auth/logout/route';
import { GET as getMe } from '@/app/api/auth/me/route';
import { GET as getHouse } from '@/app/api/house/route';
import { POST as postUnlock } from '@/app/api/house/unlock/route';
import { GET as getRoom } from '@/app/api/house/rooms/[roomId]/route';
import { POST as postRoomLayout } from '@/app/api/house/rooms/[roomId]/layout/route';
import { POST as postStartReading } from '@/app/api/reading/start/route';
import { POST as postFinishReading } from '@/app/api/reading/finish/route';
import { PATCH as patchVisitSettings } from '@/app/api/visits/settings/route';
import { POST as postVisitEnter } from '@/app/api/visits/enter/route';
import { GET as getGuestHouse } from '@/app/api/visits/guest/route';
import { GET as getParentOverview } from '@/app/api/parent/overview/route';
import { GET as getParentExport } from '@/app/api/parent/export/route';

function extractCookiePairs(response: Response): string {
  const setCookies = response.headers.getSetCookie
    ? response.headers.getSetCookie()
    : [response.headers.get('set-cookie') ?? ''].filter(Boolean);
  return setCookies
    .map((c) => c.split(';')[0]?.trim())
    .filter(Boolean)
    .join('; ');
}

function makeReq(
  urlPath: string,
  options: { method?: string; cookie?: string; body?: unknown; origin?: string; operationId?: string } = {},
): Request {
  const origin = options.origin ?? 'http://localhost:3000';
  const headers: Record<string, string> = {
    origin,
    host: 'localhost:3000',
  };
  if (options.cookie) headers.cookie = options.cookie;
  if (options.operationId) headers['x-operation-id'] = options.operationId;
  if (options.body !== undefined) headers['content-type'] = 'application/json';

  return new Request(`http://localhost:3000${urlPath}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

describe('Integration: HTTP API Route Handlers (Auth, CSRF, Cookies, Permissions, Guest Revocation)', () => {
  const originalDbUrl = process.env.DATABASE_URL;
  let family: SeededFamilyResult;
  let works: SeededFixtureWorks;

  beforeEach(async () => {
    await closeDefaultDb();
    process.env.DATABASE_URL = 'pglite://:memory:';
    const handle = getDbHandle();
    await applyMigrations(handle);
    family = await seedSyntheticFamily(handle.db);
    works = await seedFixtureWorks(handle.db, family.familyId);
  });

  afterEach(async () => {
    await closeDefaultDb();
    if (originalDbUrl === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = originalDbUrl;
  });

  it('enforces health, auth, CSRF cross-origin denial, role scoping, and full Willow Wood API flow', async () => {
    const healthRes = await getHealth();
    expect(healthRes.status).toBe(200);

    // Unauthenticated requests return 401
    expect((await getMe(makeReq('/api/auth/me'))).status).toBe(401);
    expect((await getHouse(makeReq('/api/house'))).status).toBe(401);
    expect((await getParentOverview(makeReq('/api/parent/overview'))).status).toBe(401);

    // Cross-origin CSRF mutation rejected with 403
    const csrfRes = await postLogin(
      makeReq('/api/auth/login', {
        method: 'POST',
        origin: 'https://evil.example',
        body: { username: family.readerA.username, password: family.readerA.password },
      }),
    );
    expect(csrfRes.status).toBe(403);
    expect((await csrfRes.json()).code).toBe('CSRF_ORIGIN_MISMATCH');

    // Reader A signs in -> receives HTTP-only session cookie
    const loginA = await postLogin(
      makeReq('/api/auth/login', {
        method: 'POST',
        body: { username: family.readerA.username, password: family.readerA.password },
      }),
    );
    expect(loginA.status).toBe(200);
    const cookieA = extractCookiePairs(loginA);
    expect(cookieA).toContain('oms_session=');

    // Reader A cannot access parent routes (403)
    const deniedParent = await getParentOverview(
      makeReq('/api/parent/overview', { cookie: cookieA }),
    );
    expect(deniedParent.status).toBe(403);
    expect((await deniedParent.json()).code).toBe('PARENT_REQUIRED');

    // Start & finish Willow Wood via HTTP routes
    const startRes = await postStartReading(
      makeReq('/api/reading/start', {
        method: 'POST',
        cookie: cookieA,
        body: { workId: works.willowWoodId, format: 'paper', totalPages: 40 },
      }),
    );
    expect(startRes.status).toBe(200);

    const finishRes = await postFinishReading(
      makeReq('/api/reading/finish', {
        method: 'POST',
        cookie: cookieA,
        operationId: 'http-ww-1',
        body: {
          workId: works.willowWoodId,
          expectedQuote: { status: 'known', points: 40 },
        },
      }),
    );
    expect(finishRes.status).toBe(200);
    const finishBody = await finishRes.json();
    expect(finishBody.pointsAwarded).toBe(40);
    expect(finishBody.milestones.unclaimedKeysCount).toBe(1);

    // Inspect Living Room & buy Meadow rug via HTTP layout mutation
    const lrRes = await getRoom(makeReq('/api/house/rooms/living-room', { cookie: cookieA }), {
      params: Promise.resolve({ roomId: 'living-room' }),
    });
    expect(lrRes.status).toBe(200);
    const lrBody = await lrRes.json();
    expect(lrBody.revision).toBe(1);

    const buyRes = await postRoomLayout(
      makeReq('/api/house/rooms/living-room/layout', {
        method: 'POST',
        cookie: cookieA,
        operationId: 'http-buy-meadow',
        body: {
          slotId: 'rug',
          itemId: 'living-room-rug-a',
          expectedRevision: 1,
          intent: 'buy-and-equip',
          expectedPrice: 25,
        },
      }),
      { params: Promise.resolve({ roomId: 'living-room' }) },
    );
    expect(buyRes.status).toBe(200);
    const buyBody = await buyRes.json();
    expect(buyBody.wallet).toEqual({ lifetimePoints: 40, availablePoints: 15 });

    // Unlock Observatory via HTTP
    const unlockRes = await postUnlock(
      makeReq('/api/house/unlock', {
        method: 'POST',
        cookie: cookieA,
        operationId: 'http-unlock-obs',
        body: { roomId: 'observatory' },
      }),
    );
    expect(unlockRes.status).toBe(200);

    // Reader A opens visits with secret, Reader B visits via HTTP, then Reader A closes visits -> 403 + cookie cleared
    const openVisitRes = await patchVisitSettings(
      makeReq('/api/visits/settings', {
        method: 'PATCH',
        cookie: cookieA,
        body: { enabled: true, newSecret: 'amber kettle willow', shareFinishedBooks: false },
      }),
    );
    expect(openVisitRes.status).toBe(200);

    const loginB = await postLogin(
      makeReq('/api/auth/login', {
        method: 'POST',
        body: { username: family.readerB.username, password: family.readerB.password },
      }),
    );
    const cookieB = extractCookiePairs(loginB);

    const enterRes = await postVisitEnter(
      makeReq('/api/visits/enter', {
        method: 'POST',
        cookie: cookieB,
        body: { playerId: family.readerA.playerId, secret: 'amber kettle willow' },
      }),
    );
    expect(enterRes.status).toBe(200);
    const guestCookie = extractCookiePairs(enterRes);
    const combinedCookieB = `${cookieB}; ${guestCookie}`;

    const guestRes = await getGuestHouse(
      makeReq('/api/visits/guest', { cookie: combinedCookieB }),
    );
    expect(guestRes.status).toBe(200);
    const guestJson = await guestRes.json();
    expect(guestJson.guest.openRoomIds).toContain('observatory');
    expect(guestJson.guest.shelfSpines[0]).not.toHaveProperty('title');

    // Owner closes visits -> next guest GET returns 403 GUEST_GRANT_REVOKED
    await patchVisitSettings(
      makeReq('/api/visits/settings', {
        method: 'PATCH',
        cookie: cookieA,
        body: { closeVisits: true },
      }),
    );
    const revokedRes = await getGuestHouse(
      makeReq('/api/visits/guest', { cookie: combinedCookieB }),
    );
    expect(revokedRes.status).toBe(403);
    expect((await revokedRes.json()).code).toBe('GUEST_GRANT_REVOKED');

    // Parent logs in and exports JSON with zero credentials/secrets
    const loginParent = await postLogin(
      makeReq('/api/auth/login', {
        method: 'POST',
        body: { username: family.parent.username, password: family.parent.password },
      }),
    );
    const cookieP = extractCookiePairs(loginParent);
    const exportRes = await getParentExport(
      makeReq('/api/parent/export', { cookie: cookieP }),
    );
    expect(exportRes.status).toBe(200);
    const exportText = await exportRes.text();
    expect(exportText).toContain('Willow Wood');
    expect(exportText).not.toContain('scrypt$');
    expect(exportText).not.toContain('amber kettle willow');

    // Logout revokes Reader A's session immediately
    await postLogout(makeReq('/api/auth/logout', { method: 'POST', cookie: cookieA }));
    expect((await getMe(makeReq('/api/auth/me', { cookie: cookieA }))).status).toBe(401);
  });
});
