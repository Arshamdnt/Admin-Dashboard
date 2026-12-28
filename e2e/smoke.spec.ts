import { expect, test } from "@playwright/test";

test("guest is redirected, can log in and validate a product", async ({ page }) => {
  await page.goto("/products");
  await expect(page).toHaveURL(/login/);
  await page.getByRole("button", { name: "ورود" }).click();
  await expect(page).toHaveURL(/dashboard/);
  // The public demo account is read-only
  await page.goto("/products/new");
  await expect(page).toHaveURL(/products$/);
});
