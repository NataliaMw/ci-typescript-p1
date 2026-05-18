import { test, expect } from "@playwright/test";

test("user pastes markdown and renders a PDF", async ({ page }) => {
  await page.goto("/");

  const textarea = page.locator("#md");
  await textarea.fill("# Grace Hopper\n> Compiler pioneer.\n\n## Skills\n- COBOL\n- Nanoseconds\n");

  const [response] = await Promise.all([
    page.waitForResponse((r) => r.url().includes("/api/render") && r.request().method() === "POST"),
    page.getByTestId("render-btn").click()
  ]);

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");

  await expect(page.getByTestId("pdf-frame")).toBeVisible();
  await expect(page.getByTestId("download-link")).toBeVisible();
});
