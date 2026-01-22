// @ts-check

import { test, expect } from "@playwright/test";

test("Home Page", async ({ page, context }) => {
  console.log("Before Navigation");
  await page.goto("https://www.demoblaze.com/");
  console.log("After Page loaded");
  const pageTitle = await page.title();
  console.log("Page title is", pageTitle);
  await expect(page).toHaveTitle(/STORE/);
  const pageURL = page.url();
  console.log("Page URL is:", pageURL);
  await expect(page).toHaveURL("https://www.demoblaze.com/");
  console.log("After await");
});
