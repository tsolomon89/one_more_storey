import { expect, test } from "@playwright/test";
import {
  E2E_BASE_URL,
  type E2eSeedState,
  isServerProductionBuild,
  loginViaUi,
  startFreshE2eServer,
  stopE2eServer,
  trackRuntimeErrors,
} from "./helpers/e2e-harness";

let seed: E2eSeedState;

test.describe("Vertical Slice: Willow Wood end-to-end journey & two-reader isolation", () => {
  test.beforeAll(async () => {
    seed = await startFreshE2eServer({ prefix: "vs-" });
  });

  test.afterAll(async () => {
    await stopE2eServer();
  });

  test("proves full 5-step Willow Wood journey across two sessions and Reader B isolation", async ({
    browser,
    page,
  }) => {
    const errors = trackRuntimeErrors(page);

    // Production guard check: /capture/* must return 404 on a production build
    if (isServerProductionBuild()) {
      const capRes = await page.request.get(`${E2E_BASE_URL}/capture/living-room-a`);
      expect(capRes.status()).toBe(404);
    }

    // Deep-link auth redirect check
    await page.goto("/house");
    await page.waitForURL(/\/login/);

    // Step 1: Sign in as Reader A (Pip), see cutaway with only Living Room open & free starter swaps
    await loginViaUi(page, seed.readerA);
    await expect(page.getByTestId("house-dashboard")).toBeVisible();
    await expect(page.getByTestId("house-stats-bar")).toContainText("0 available");
    await expect(page.getByTestId("house-stats-bar")).toContainText("0 lifetime");
    await expect(page.locator('[data-bay-room="living-room"]')).toHaveAttribute(
      "data-bay-state",
      "open"
    );
    await expect(page.locator('[data-bay-room="observatory"]')).toHaveAttribute(
      "data-bay-state",
      "locked"
    );

    // Enter Living Room, verify empty bookshelf leads to Find a book, and verify a free starter swap
    await page.getByTestId("house-room-btn-living-room").click();
    await page.waitForURL(/\/rooms\/living-room/);
    await expect(page.getByTestId("open-bookshelf-btn")).toHaveAttribute("href", "/books/find");

    // Verify free day-1 decor swap (Strawberry wallpaper <-> Star wallpaper) costs 0 points
    await page.getByTestId("decorate-room-btn").click();
    await page.waitForURL(/\/rooms\/living-room\/decorate/);
    await page.getByTestId("slot-tab-wallpaper").click();
    await page.getByTestId("decorate-option-detail-wall-stars").click();
    await expect(page.getByTestId("decorate-commit-btn")).toHaveText("Use");
    await page.getByTestId("decorate-commit-btn").click();
    await expect(page.getByTestId("decorate-saved-badge")).toBeVisible();
    // Swap back to Strawberry wallpaper so room stays classic
    await page.getByTestId("decorate-option-detail-wall-strawberries").click();
    await page.getByTestId("decorate-commit-btn").click();
    await expect(page.getByTestId("decorate-saved-badge")).toBeVisible();

    // Step 2: Open Willow Wood (687 words, 40 pages), confirm 40-point at-level preview
    await page.goto(`/books/${seed.works.willowWoodId}`);
    await expect(page.getByTestId("book-award-preview")).toContainText("40 points");
    await page.getByTestId("start-reading-btn").click();
    await page.waitForURL(/\/books\/.*\/log/);

    // Step 3: Choose paper book, save page 24 of 40 (60%), verify 0 points awarded
    await page.getByTestId("choose-format-paper").click();
    await page.getByLabel("Current page").fill("24");
    await page.getByLabel("Total pages").fill("40");
    await expect(page.getByTestId("progress-percent-display")).toHaveText("60%");
    await page.getByTestId("save-progress-btn").click();
    await expect(page.getByTestId("progress-saved-notice")).toContainText("60%");

    // Verify persistence on a fresh second device/session + 100% still awards 0 points
    const device2Context = await browser.newContext({
      baseURL: E2E_BASE_URL,
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1,
    });
    const device2Page = await device2Context.newPage();
    const d2Errors = trackRuntimeErrors(device2Page);
    await loginViaUi(device2Page, seed.readerA);
    await expect(device2Page.getByTestId("house-stats-bar")).toContainText("0 available");
    await device2Page.goto(`/books/${seed.works.willowWoodId}/log?format=paper`);
    await expect(device2Page.getByTestId("progress-percent-display")).toHaveText("60%");

    // Set 40/40 (100%) — still 0 points until explicit confirmation
    await device2Page.getByLabel("Current page").fill("40");
    await device2Page.getByTestId("save-progress-btn").click();
    await expect(device2Page.getByTestId("progress-percent-display")).toHaveText("100%");
    await device2Page.goto("/house");
    await expect(device2Page.getByTestId("house-stats-bar")).toContainText("0 lifetime");

    // Cancel path on finish confirmation grants 0 points
    await device2Page.goto(`/books/${seed.works.willowWoodId}/finish`);
    await expect(device2Page.getByTestId("finish-ready")).toContainText("+40 points");
    await device2Page.getByTestId("cancel-finish-btn").click();
    await device2Page.waitForURL(/\/books\/.*\/log/);

    // Confirm finish -> +40 points, Golden Bookmark, 1 permanent room choice
    await device2Page.getByTestId("finish-from-log-btn").click();
    await device2Page.waitForURL(/\/books\/.*\/finish/);
    await device2Page.getByTestId("confirm-finish-btn").click();
    await expect(device2Page.getByTestId("finish-celebration")).toBeVisible();
    await expect(device2Page.getByTestId("celebrate-points")).toContainText("+40 points");
    await expect(device2Page.getByTestId("newly-earned-treasures")).toContainText("Golden Bookmark");
    await expect(device2Page.getByTestId("choose-a-room-btn")).toBeVisible();

    // Step 4: Preview Meadow rug (25 pts), cancel without charge, then Buy for 25 -> 15 available, 40 lifetime
    await device2Page.goto("/rooms/living-room/decorate?slot=rug");
    await expect(device2Page.getByTestId("decorate-balance")).toContainText("40 available");
    await device2Page.getByTestId("decorate-option-living-room-rug-a").click();
    await expect(device2Page.getByTestId("decorate-commit-btn")).toContainText("Buy for 25");

    // Cancel preview without charge
    await device2Page.getByTestId("decorate-cancel-btn").click();
    await expect(device2Page.getByTestId("decorate-balance")).toContainText("40 available");

    // Buy Meadow rug for 25
    await device2Page.getByTestId("decorate-option-living-room-rug-a").click();
    await device2Page.getByTestId("decorate-commit-btn").click();
    await expect(device2Page.getByTestId("decorate-saved-badge")).toBeVisible();
    await expect(device2Page.getByTestId("decorate-balance")).toContainText("15 available");
    await expect(device2Page.getByTestId("decorator-view")).toContainText("40 lifetime");

    // Step 5: Choose Observatory (top centre) even though every other room is still closed
    await device2Page.goto("/house");
    await expect(device2Page.getByTestId("unclaimed-keys-count")).toContainText("1 room choice");
    await device2Page.getByTestId("desktop-choose-card-observatory").click();
    await device2Page.getByTestId("desktop-choose-room-btn").click();
    await expect(device2Page.locator('[data-bay-room="observatory"]')).toHaveAttribute(
      "data-bay-state",
      "open",
      { timeout: 15_000 }
    );
    await expect(device2Page.locator('[data-bay-room="bedroom"]')).toHaveAttribute(
      "data-bay-state",
      "locked"
    );

    d2Errors.assertClean();
    await device2Context.close();

    // Re-open on original device -> verify Observatory & Meadow rug persisted, then reread via Kindle for +20 pts!
    await page.goto("/house");
    await expect(page.locator('[data-bay-room="observatory"]')).toHaveAttribute("data-bay-state", "open");
    await expect(page.getByTestId("house-stats-bar")).toContainText("15 available");
    await expect(page.getByTestId("house-stats-bar")).toContainText("40 lifetime");

    // Start deliberate reread of Willow Wood via Kindle -> preview 20 points
    await page.goto(`/books/${seed.works.willowWoodId}`);
    await expect(page.getByTestId("finished-summary-card")).toContainText("Read once");
    await page.getByTestId("read-again-btn").click();
    await expect(page.getByTestId("reread-award-preview")).toContainText("20 points");
    await page.getByTestId("start-again-btn").click();
    await page.waitForURL(/\/books\/.*\/log/);
    await page.getByTestId("choose-format-kindle").click();
    await page.getByTestId("kindle-percent-input").fill("60");
    await page.getByTestId("save-progress-btn").click();
    await expect(page.getByTestId("progress-saved-notice")).toContainText("60%");

    // Finish reread -> +20 pts -> 60 lifetime, 35 available, no duplicate Golden Bookmark
    await page.getByTestId("finish-from-log-btn").click();
    await page.waitForURL(/\/books\/.*\/finish/);
    await page.getByTestId("confirm-finish-btn").click();
    await expect(page.getByTestId("celebrate-points")).toContainText("+20 points");
    await expect(page.getByTestId("celebrate-points")).toContainText("35 available · 60 lifetime");
    await expect(page.getByTestId("newly-earned-treasures")).toHaveCount(0);

    // Verify 1 spine on Finished shelf & 2 dated entries in work history
    await page.goto(`/books/${seed.works.willowWoodId}`);
    await expect(page.getByTestId("finished-summary-card")).toContainText("Read 2 times");
    await expect(page.getByTestId("book-reading-history").locator("li")).toHaveCount(2);

    // Reader B isolation: fresh context signed in as Reader B has zero of Reader A's state
    const readerBContext = await browser.newContext({
      baseURL: E2E_BASE_URL,
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
    });
    const readerBPage = await readerBContext.newPage();
    const bErrors = trackRuntimeErrors(readerBPage);
    await loginViaUi(readerBPage, seed.readerB);
    await expect(readerBPage.getByTestId("house-stats-bar")).toContainText("0 available");
    await expect(readerBPage.getByTestId("house-stats-bar")).toContainText("0 lifetime");
    await expect(readerBPage.locator('[data-bay-room="observatory"]')).toHaveAttribute(
      "data-bay-state",
      "locked"
    );
    await readerBPage.goto("/books?tab=finished");
    await expect(readerBPage.getByTestId("bookshelf-empty")).toBeVisible();

    bErrors.assertClean();
    await readerBContext.close();
    errors.assertClean();
  });
});
