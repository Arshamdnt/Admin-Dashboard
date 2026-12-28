import { expect, test } from "@playwright/test";

test("guest is redirected, can log in and validate a product", async ({ page }) => {
  await page.goto("/products");
  await expect(page).toHaveURL(/login/);
  await page.getByRole("button", { name: "ورود" }).click();
  await expect(page).toHaveURL(/dashboard/);
  await page.goto("/products/new");
  await page.getByRole("button", { name: "ذخیره‌ی محصول" }).click();
  await expect(page.getByText("نام حداقل ۳ حرف باشد")).toBeVisible();
});
