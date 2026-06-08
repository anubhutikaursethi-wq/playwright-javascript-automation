import { expect, test } from '@playwright/test';

test('Navigations', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://google.com");
    await page.goBack();      // back to AutomationPractice
    await page.goForward();   // forward to google
});

test('Display and hide functionality', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");  // ← was missing
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
});