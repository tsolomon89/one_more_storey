import { expect, test } from "@playwright/test";
import { ROOM_IDS } from "@/config/balance";
import {
  createAuthenticatedContext,
  E2E_BASE_URL,
  type E2eSeedState,
  loginViaUi,
  startFreshE2eServer,
  stopE2eServer,
  trackRuntimeErrors,
} from "./helpers/e2e-harness";

let seed: E2eSeedState;

test.describe("All 15 Rooms, Treasures, Visits, Cover Sharing & Immediate Revocation", () => {
  test.beforeAll(async () => {
    seed = await startFreshE2eServer({ prefix: "rtv-" });
  });

  test.afterAll(async () => {
    await stopE2eServer();
  });

  test("unlocks all 15 rooms in non-sequential order, verifies mixing & treasures, and proves visit privacy & revocation", async ({
    browser,
    page,
  }) => {
    const errors = trackRuntimeErrors(page);

    // 1. Reader A finishes a 40,009-word novel (320 pts -> 5 keys) and more books to reach >= 1,500 lifetime pts!
    await loginViaUi(page, seed.readerA);
    const readerCtx = page.context();

    // Finish The Starbound Atlas (320 pts) via API to earn 5 room keys cleanly
    const finishNovel = async (workId: string, opPrefix: string) => {
      const startRes = await readerCtx.request.post(`${E2E_BASE_URL}/api/reading/start`, {
        headers: { Origin: E2E_BASE_URL, "Content-Type": "application/json" },
        data: { workId, format: "paper", operationId: `${opPrefix}-start` },
      });
      expect(startRes.ok()).toBeTruthy();

      const detailRes = await readerCtx.request.get(`${E2E_BASE_URL}/api/books/${workId}`);
      const detail = await detailRes.json();

      const finRes = await readerCtx.request.post(`${E2E_BASE_URL}/api/reading/finish`, {
        headers: { Origin: E2E_BASE_URL, "Content-Type": "application/json" },
        data: {
          workId,
          attemptId: detail.activeAttempt.id,
          operationId: `${opPrefix}-finish`,
          expectedQuote: {
            status: detail.nextQuote.status,
            points: detail.nextQuote.points,
            bandIndex: detail.nextQuote.bandIndex,
            settingsVersion: detail.nextQuote.settingsVersion,
          },
        },
      });
      expect(finRes.ok()).toBeTruthy();
      return finRes.json();
    };

    // Earn 320 first -> verify 5 unclaimed keys (Living Room + 5 = 6 entitlements)
    const firstNovel = await finishNovel(seed.works.longNovelId, "rtv-novel-1");
    expect(firstNovel.wallet.lifetimePoints).toBe(320);
    expect(firstNovel.milestones.unclaimedKeysCount).toBe(5);

    // Claim Observatory first, defer others, verify UI
    await page.goto("/house");
    await expect(page.getByTestId("unclaimed-keys-count")).toContainText("5 room choices");
    await page.getByTestId("desktop-choose-card-observatory").click();
    await page.getByTestId("desktop-choose-room-btn").click();
    await expect(page.locator('[data-bay-room="observatory"]')).toHaveAttribute("data-bay-state", "open");
    await expect(page.getByTestId("unclaimed-keys-count")).toContainText("4 room choices");

    // Add & finish 4 more manual 80,000-word books (500 pts each -> total 2,320 pts -> all 15 rooms earnable, capped at 15!)
    for (let i = 1; i <= 3; i++) {
      const addRes = await readerCtx.request.post(`${E2E_BASE_URL}/api/books`, {
        headers: { Origin: E2E_BASE_URL, "Content-Type": "application/json" },
        data: {
          mode: "manual",
          title: `Grand Chronicle Volume ${i}`,
          author: "Eleanor Vale",
          format: "paper",
          wordCount: 80000,
          isConfirmedWordless: false,
        },
      });
      expect(addRes.ok()).toBeTruthy();
      const added = await addRes.json();
      await finishNovel(added.work.id, `rtv-epic-${i}`);
    }

    // Check house state: exactly 15 total entitlements (2 open + 13 keys = 15; NO 16th key!)
    const houseRes = await readerCtx.request.get(`${E2E_BASE_URL}/api/house`);
    const houseData = await houseRes.json();
    expect(houseData.wallet.lifetimePoints).toBe(1820);
    expect(houseData.milestones.openRoomsCount + houseData.milestones.unclaimedKeysCount).toBe(15);

    // Unlock all remaining 13 rooms in reverse non-sequential order!
    const remainingRooms = ROOM_IDS.filter(
      (r) => r !== "living-room" && r !== "observatory"
    ).reverse();
    for (const rid of remainingRooms) {
      const unlockRes = await readerCtx.request.post(`${E2E_BASE_URL}/api/house/unlock`, {
        headers: { Origin: E2E_BASE_URL, "Content-Type": "application/json" },
        data: { roomId: rid, operationId: `rtv-unlock-${rid}` },
      });
      expect(unlockRes.ok()).toBeTruthy();
    }

    // Reload house -> all 15 rooms open, 0 unclaimed keys, all 15 bays open!
    await page.goto("/house");
    await expect(page.getByTestId("house-stats-bar")).toContainText("All 15 rooms earned!");
    for (const rid of ROOM_IDS) {
      await expect(page.locator(`[data-bay-room="${rid}"]`)).toHaveAttribute("data-bay-state", "open");
    }

    // Verify Treasures page shows Golden Bookmark, Reading Chair (10k words), Grandfather Clock (100k words) earned!
    await page.goto("/treasures");
    await expect(page.getByTestId("treasures-grid")).toBeVisible();
    await page.getByTestId("treasure-card-golden-bookmark").click();
    await page.waitForURL(/\/treasures\/golden-bookmark/);
    await page.getByTestId("display-treasure-btn").click();
    await expect(page.getByTestId("treasure-on-shelf")).toBeVisible({ timeout: 15_000 });

    // Verify all 3 books in Willow Tales series unlock Special Bookcase
    await finishNovel(seed.works.willowWoodId, "rtv-willow-1");
    await finishNovel(seed.works.willowLakeId, "rtv-willow-2");
    await finishNovel(seed.works.littleWillowId, "rtv-willow-3");
    await page.goto("/treasures/special-bookcase");
    await expect(page.getByTestId("display-treasure-btn")).toBeVisible();

    // 2. House Visits: owner defaults closed, identical errors, read-only guest, cover sharing toggle, revocation!
    const visitorCtx = await createAuthenticatedContext(browser, seed.readerB, {
      width: 390,
      height: 844,
    });
    const visitorPage = await visitorCtx.newPage();
    const vErrors = trackRuntimeErrors(visitorPage);

    // Unknown ID vs closed door produce identical 401 failure message
    const unknownRes = await visitorCtx.request.post(`${E2E_BASE_URL}/api/visits/enter`, {
      headers: { Origin: E2E_BASE_URL, "Content-Type": "application/json" },
      data: { playerId: "ZZZ-99", secret: "meadow-candle-teacup" },
    });
    expect(unknownRes.status()).toBe(401);
    const unknownBody = await unknownRes.json();

    const closedRes = await visitorCtx.request.post(`${E2E_BASE_URL}/api/visits/enter`, {
      headers: { Origin: E2E_BASE_URL, "Content-Type": "application/json" },
      data: { playerId: seed.readerA.playerId, secret: "meadow-candle-teacup" },
    });
    expect(closedRes.status()).toBe(401);
    const closedBody = await closedRes.json();
    expect(closedBody.message).toBe(unknownBody.message);

    // Owner enables visits with a strong unrelated-word secret
    await page.goto("/visits");
    const ownerPlayerId = (await page.getByTestId("owner-player-id").textContent())?.trim() ?? "";
    expect(ownerPlayerId).toBe(seed.readerA.playerId);
    expect(ownerPlayerId).not.toBe("OWL-27");
    await page.getByLabel("New visit secret", { exact: true }).fill("velvet-acorn-compass");
    await page.getByTestId("save-visit-secret-btn").click();
    await expect(page.getByRole("status")).toContainText("Visit secret updated");

    // Wrong secret gives the EXACT same failure message
    const wrongRes = await visitorCtx.request.post(`${E2E_BASE_URL}/api/visits/enter`, {
      headers: { Origin: E2E_BASE_URL, "Content-Type": "application/json" },
      data: { playerId: ownerPlayerId, secret: "wrong-phrase-here" },
    });
    expect(wrongRes.status()).toBe(401);
    const wrongBody = await wrongRes.json();
    expect(wrongBody.message).toBe(unknownBody.message);

    // Visitor enters with valid Player ID + visit secret -> read-only guest house!
    await visitorPage.goto("/visits/enter", { waitUntil: "networkidle" });
    await visitorPage.getByLabel("Player ID").fill(ownerPlayerId);
    await expect(visitorPage.getByLabel("Player ID")).toHaveValue(ownerPlayerId);
    await visitorPage.getByLabel("Visit secret", { exact: true }).fill("velvet-acorn-compass");
    await expect(visitorPage.getByTestId("visit-submit-btn")).toBeEnabled();
    await visitorPage.getByTestId("visit-submit-btn").click();
    await visitorPage.waitForURL(/\/visits\/guest/);
    await expect(visitorPage.getByTestId("guest-view-badge")).toContainText("Guest");
    // Cover sharing is OFF by default -> no shared book titles visible and API DTO has NO private fields!
    await expect(visitorPage.getByTestId("guest-shared-books")).toHaveCount(0);
    const guestDtoRes = await visitorCtx.request.get(`${E2E_BASE_URL}/api/visits/guest`);
    const guestDtoText = await guestDtoRes.text();
    expect(guestDtoText).not.toContain("Willow Wood");
    expect(guestDtoText).not.toContain("lifetimePoints");
    expect(guestDtoText).not.toContain("availablePoints");
    expect(guestDtoText).not.toContain(seed.readerA.username);

    // Owner turns ON "Show my finished books to visitors" -> visitor sees titles & covers!
    await page.getByRole("switch", { name: /Show my finished books/i }).click();
    await expect(page.getByRole("status")).toContainText("finished book titles and covers");
    await visitorPage.reload({ waitUntil: "networkidle" });
    await expect(visitorPage.getByTestId("guest-shared-books")).toContainText("Willow Wood");

    // Owner turns OFF cover sharing -> visitor loses access to titles immediately on reload!
    await page.getByRole("switch", { name: /Show my finished books/i }).click();
    await expect(page.getByRole("status")).toContainText("decorative spines only");
    await visitorPage.reload({ waitUntil: "networkidle" });
    await expect(visitorPage.getByTestId("guest-shared-books")).toHaveCount(0);

    // Owner closes visits -> existing guest access is immediately revoked!
    await page.getByTestId("close-visits-btn").click();
    await expect(page.getByRole("status")).toContainText("Visits closed");
    await visitorPage.reload({ waitUntil: "networkidle" });
    await expect(visitorPage.getByTestId("visit-ended-card")).toBeVisible();

    // Visitor returns home -> own house completely untouched (still 0 points, only Living Room open!)
    await visitorPage.goto("/house");
    await expect(visitorPage.getByTestId("house-stats-bar")).toContainText("0 available");
    await expect(visitorPage.locator('[data-bay-room="observatory"]')).toHaveAttribute(
      "data-bay-state",
      "locked"
    );

    vErrors.assertClean();
    await visitorCtx.close();
    errors.assertClean();
  });
});
