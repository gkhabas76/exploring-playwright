// @ts-check
import { test, expect } from "@playwright/test";

test("Finding and Using Locators", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await expect(
    page.getByRole("heading", { name: "Login", exact: true }),
  ).toBeVisible();
  // await page.getByRole("link", { name: "Log in" }).click();
  // await expect(
  //   page.getByRole("heading", { name: "Log in", exact: true }),
  // ).toBeVisible();
  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();
  // await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Dashboard", exact: true }),
  ).toBeVisible({ timeout: 5000 });
  await expect(page.getByText("manda user", { exact: true })).toBeVisible();
});
