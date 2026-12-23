import { expect, test } from "@playwright/test";
import {
  E2E_BASE_URL,
  type E2eSeedState,
  loginViaUi,
  startFreshE2eServer,
  stopE2eServer,
  trackRuntimeErrors,
} from "./helpers/e2e-harness";

let seed: E2eSeedState;

test.describe("Responsive Viewports, Accessibility, Keyboard, Reduced Motion, PWA & Error Recovery", () => {
  test.beforeAll(async () => {
    seed = await startFreshE2eServer({ prefix: "ra-" });
  });

  test.afterAll(async () => {
    await stopE2eServer();
  });

  test("verifies PWA manifest, SVG-derived icons, responsive 320px/landscape/1440px, room list, keyboard nav, reduced motion & Still-to-save recovery", async ({
    browser,
    page,
  }) => {
    const errors = trackRuntimeErrors(page);

    // 1. Verify PWA manifest & icons
    const manifestRes = await page.request.get(`${E2E_BASE_URL}/manifest.webmanifest`);
    expect(manifestRes.status()).toBe(200);
    const manifest = await manifestRes.json();
    expect(manifest.name).toContain("One More Storey");
    expect(manifest.display).toBe("standalone");
    expect(Array.isArray(manifest.icons)).toBe(true);
    expect(manifest.icons.length).toBeGreaterThan(0);

    for (const iconPath of [
      "/icons/icon.svg",
      "/icons/icon-192.png",
      "/icons/icon-512.png",
      "/icons/apple-touch-icon.png",
    ]) {
      const iconRes = await page.request.get(`${E2E_BASE_URL}${iconPath}`);
      expect(iconRes.status(), `Icon ${iconPath} must load 200`).toBe(200);
    }

    // 2. Sign in & test narrow 320px portrait viewport (no horizontal overflow, accessible Room list works!)
    await page.setViewportSize({ width: 320, height: 640 });
    await loginViaUi(page, seed.readerA);
    await expect(page.getByTestId("house-dashboard")).toBeVisible();

    const overflow320 = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow320, "320px portrait should not overflow horizontally").toBeLessThanOrEqual(4);

    // Switch to accessible Room list alternative and enter Living Room using keyboard focus + Enter
    await page.getByTestId("house-view-list-btn").click();
    await expect(page.getByTestId("house-room-list")).toBeVisible();
    const lrBtn = page.getByTestId("room-list-item-living-room");
    await lrBtn.focus();
    await page.keyboard.press("Enter");
    await page.waitForURL(/\/rooms\/living-room/);

    // 3. Test phone landscape viewport (844x390) + reduced motion
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(page.getByTestId("room-scene-living-room")).toBeVisible();
    await expect(page.getByTestId("decorate-room-btn")).toBeVisible();

    // 4. Test offline / lost connection ("Still to save" banner + safe retry reconciliation!)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/books/${seed.works.willowWoodId}`);
    await page.getByTestId("start-reading-btn").click();
    await page.waitForURL(/\/books\/.*\/log/);
    await page.getByTestId("choose-format-paper").click();
    await page.getByLabel("Current page").fill("12");
    await page.getByLabel("Total pages").fill("40");

    // Simulate connection drop on first save attempt -> must show "Still to save" and NEVER show false saved confirmation
    let failOnce = true;
    await page.route("**/api/reading/progress", async (route) => {
      if (failOnce) {
        failOnce = false;
        await route.abort("failed");
      } else {
        await route.continue();
      }
    });

    await page.getByTestId("save-progress-btn").click();
    await expect(page.getByTestId("still-to-save-banner")).toBeVisible({ timeout: 10_000 });
    await expect(page.getByTestId("progress-saved-notice")).toHaveCount(0);

    // Click "Check & retry" -> reconnects & commits cleanly, banner disappears!
    await page.getByRole("button", { name: "Check & retry" }).click();
    await expect(page.getByTestId("still-to-save-banner")).toHaveCount(0, { timeout: 10_000 });
    await page.unroute("**/api/reading/progress");

    // 5. Test stale room layout revision conflict across two open sessions (409 -> reload prompt, never silent overwrite!)
    const ctx2 = await browser.newContext({
      baseURL: E2E_BASE_URL,
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1,
    });
    const page2 = await ctx2.newPage();
    const p2Errors = trackRuntimeErrors(page2);
    await loginViaUi(page2, seed.readerA);

    // Both devices open Living Room decorate on the same revision
    await page.goto("/rooms/living-room/decorate?slot=wallpaper");
    await page2.goto("/rooms/living-room/decorate?slot=wallpaper");

    // Device 2 saves Star wallpaper first -> advances revision on server
    await page2.getByTestId("decorate-option-detail-wall-stars").click();
    await page2.getByTestId("decorate-commit-btn").click();
    await expect(page2.getByTestId("decorate-saved-badge")).toBeVisible();

    // Device 1 (holding stale revision) tries to save Pale floor -> server rejects with 409, UI shows reload option!
    await page.getByTestId("slot-tab-flooring").click();
    await page.getByTestId("decorate-option-detail-pale-floor").click();
    await page.getByTestId("decorate-commit-btn").click();
    await expect(page.getByTestId("decorate-error")).toBeVisible({ timeout: 10_000 });

    // Sign-out clears session cleanly (subsequent /house redirects to /login)
    await page2.getByRole("button", { name: /Sign out/i }).click();
    await page2.waitForURL(/\/login/, { timeout: 10_000 });
    await page2.goto("/house");
    await page2.waitForURL(/\/login/);

    p2Errors.assertClean();
    await ctx2.close();
    errors.assertClean();
  });
});
