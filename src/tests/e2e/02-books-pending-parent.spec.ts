import { expect, test } from "@playwright/test";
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

test.describe("Books, Pending Backfill, Wordless vs Unknown, Parent Admin & Security Denials", () => {
  test.beforeAll(async () => {
    seed = await startFreshE2eServer({ prefix: "bp-" });
  });

  test.afterAll(async () => {
    await stopE2eServer();
  });

  test("handles manual book entry, wordless vs unknown pending + reread backfill, parent console, balance tuning, export & strict API denials", async ({
    browser,
    page,
  }) => {
    const errors = trackRuntimeErrors(page);

    // 1. Direct unauthenticated API denials (401)
    const unauthHouse = await page.request.get(`${E2E_BASE_URL}/api/house`);
    expect(unauthHouse.status()).toBe(401);
    const unauthParent = await page.request.get(`${E2E_BASE_URL}/api/parent/overview`);
    expect(unauthParent.status()).toBe(401);

    // 2. Reader A signs in -> verify direct reader attempt to hit parent API returns 403!
    await loginViaUi(page, seed.readerA);
    const readerHitParent = await page.request.get(`${E2E_BASE_URL}/api/parent/overview`);
    expect(readerHitParent.status()).toBe(403);
    const readerHitExport = await page.request.get(`${E2E_BASE_URL}/api/parent/export`);
    expect(readerHitExport.status()).toBe(403);

    // Verify unknown room returns 404
    const badRoom = await page.request.get(`${E2E_BASE_URL}/api/house/rooms/nonexistent-room`);
    expect(badRoom.status()).toBe(404);

    // 3. Manual book entry ("Add by hand") with long wrapping title & confirmed wordless book (0 words -> 10 pts)
    await page.goto("/books/find");
    await page.getByTestId("add-by-hand-toggle").click();
    await expect(page.getByTestId("manual-book-form")).toBeVisible();
    const longTitle =
      "The Remarkably Long Illustrated Adventures of Pip the Woodland Fox Across Five Cozy Storeys and Starry Rooftops";
    await page.getByLabel("Book title").fill(longTitle);
    await page.getByLabel("Author (optional)").fill("M. Storybook");
    await page.getByLabel("This is a confirmed wordless picture book (0 words)").check();
    await page.getByTestId("manual-book-submit").click();
    await page.waitForURL(/\/books\/[a-z0-9-]+$/i);
    await expect(page.getByTestId("book-award-preview")).toContainText("10 points");

    // Finish the wordless book -> earns 10 points immediately (distinct from unknown length!)
    await page.getByTestId("start-reading-btn").click();
    await page.waitForURL(/\/books\/.*\/log/);
    await page.getByTestId("choose-format-paper").click();
    await page.getByTestId("finish-from-log-btn").click();
    await page.getByTestId("confirm-finish-btn").click();
    await expect(page.getByTestId("celebrate-points")).toContainText("+10 points");

    // Verify favourite toggle & long title display on Finished shelf
    await page.goto("/books?tab=finished");
    await expect(page.getByRole("link", { name: longTitle, exact: true })).toBeVisible();
    await page.getByLabel(`Add ${longTitle} to favourites`).click();
    await page.getByTestId("shelf-tab-favourites").click();
    await expect(page.getByRole("link", { name: longTitle, exact: true })).toBeVisible();

    // 4. Unknown length book ("The Lantern Mystery") -> finishes with "On your shelf · points pending", then reread ALSO pending!
    await page.goto(`/books/${seed.works.unknownLengthId}`);
    await expect(page.getByTestId("book-award-preview")).toContainText("Points pending");
    await page.getByTestId("start-reading-btn").click();
    await page.waitForURL(/\/books\/.*\/log/);
    await page.getByTestId("choose-format-paper").click();
    await page.getByTestId("finish-from-log-btn").click();
    await page.getByTestId("confirm-finish-btn").click();
    await expect(page.getByTestId("celebrate-pending")).toContainText("On your shelf · points pending");

    // Reread unknown length book -> second pending attempt
    await page.goto(`/books/${seed.works.unknownLengthId}`);
    await page.getByTestId("read-again-btn").click();
    await page.getByTestId("start-again-btn").click();
    await page.waitForURL(/\/books\/.*\/log/);
    await page.getByTestId("choose-format-kindle").click();
    await page.getByTestId("finish-from-log-btn").click();
    await page.getByTestId("confirm-finish-btn").click();
    await expect(page.getByTestId("celebrate-pending")).toContainText("On your shelf · points pending");

    // 5. Parent signs in on separate context (never signs in as child!)
    const parentCtx = await createAuthenticatedContext(browser, seed.parent, {
      width: 1440,
      height: 960,
    });
    const parentPage = await parentCtx.newPage();
    const pErrors = trackRuntimeErrors(parentPage);

    // Parent creates a 3rd private reader account
    await parentPage.goto("/parent/readers");
    await expect(parentPage.getByTestId("parent-readers-view")).toBeVisible();
    await parentPage.getByLabel("Display name").fill("Lark");
    await parentPage.getByLabel("Username").fill("bp-lark");
    await parentPage.getByLabel("Password", { exact: true }).fill("LarkReader-Pass-2026!");
    await parentPage.getByTestId("create-reader-submit").click();
    await expect(parentPage.getByTestId("parent-reader-card-bp-lark")).toBeVisible({
      timeout: 15_000,
    });

    // Parent resolves The Lantern Mystery to 501-1,000 word band (40 pts base at level)
    // Expects 2 pending attempts settled once: 40 + 20 = 60 pts (+ 10 earlier = 70 lifetime & available, 1 room key!)
    await parentPage.goto("/parent/queue");
    await expect(parentPage.getByTestId("parent-queue-view")).toBeVisible();
    await parentPage.getByTestId(`queue-work-${seed.works.unknownLengthId}`).click();
    await expect(parentPage.getByTestId("queue-impact-preview")).toContainText("2 pending");
    await parentPage.locator("#oms-queue-band").selectOption("4"); // 501–1,000 words -> 40 pts
    await parentPage.getByTestId("queue-save-btn").click();
    await expect(parentPage.getByRole("status")).toContainText(/settled 2|Saved/i, {
      timeout: 15_000,
    });

    // Duplicate save on the same work MUST NOT double-grant points!
    await parentPage.getByTestId("queue-save-btn").click();
    await expect(parentPage.getByRole("status")).toBeVisible({ timeout: 10_000 });

    // Parent previews & saves a safe balance tuning tweak + downloads family export (zero secrets!)
    await parentPage.goto("/parent/balance");
    await expect(parentPage.getByTestId("parent-balance-view")).toBeVisible();
    await parentPage.getByTestId("threshold-input-2").fill("65"); // Lower 3rd room threshold from 100 -> 65 (Reader A at 70 gets 1 extra key!)
    await parentPage.getByTestId("balance-preview-btn").click();
    await expect(parentPage.getByTestId("balance-impact-preview")).toBeVisible();
    await parentPage.getByTestId("balance-save-btn").click();
    await expect(parentPage.getByRole("status")).toContainText("Balance settings saved", {
      timeout: 15_000,
    });

    // Verify family JSON export strips password hashes & visit secrets
    const exportRes = await parentCtx.request.get(`${E2E_BASE_URL}/api/parent/export`);
    expect(exportRes.status()).toBe(200);
    const exportText = await exportRes.text();
    expect(exportText).not.toContain("passwordHash");
    expect(exportText).not.toContain("secretHash");
    expect(exportText).not.toContain("PipReader-TestPass");
    const exportJson = JSON.parse(exportText);
    expect(exportJson.family.name).toBe("E2E Maple Family");

    // 6. Reader A refreshes house -> confirms 70 lifetime/available (10 + 40 + 20) and 2 unclaimed room keys (40 and lowered 65)!
    await page.goto("/house");
    await expect(page.getByTestId("house-stats-bar")).toContainText("70 available");
    await expect(page.getByTestId("house-stats-bar")).toContainText("70 lifetime");
    await expect(page.getByTestId("unclaimed-keys-count")).toContainText("2 room choices");

    pErrors.assertClean();
    await parentCtx.close();
    errors.assertClean();
  });
});
