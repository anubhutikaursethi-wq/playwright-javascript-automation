import { expect, test } from '@playwright/test';
import { login } from '../utils/auth';

test('Event Assignment in Playwright', async ({page }) => {

    // Step 1: Login
    await login(page, "anubhutikaur@gmail.com", "AnubhutiKaur@123");

    // Step 2: Create a new event

    const adminDropdown = "//button[text()='Admin']";
    const manageEvents = "//a[@href='/admin/events']";
    await page.locator(adminDropdown).click();
    await page.locator(manageEvents).first().click();

    const eventTitle = `TestEvent${Date.now()}`;

    const eventTitleField = '#event-title-input';
    const description = '#admin-event-form textarea';
    await page.locator(eventTitleField).fill(eventTitle);
    await page.locator(description).fill("Creating a new test event for today's date");
    await page.getByLabel("City").fill("Bangalore");
    await page.getByLabel("Venue").fill("City Center Hall");
    await page.getByLabel("Event Date & Time").nth(1).fill(futureDateValue());
    page.pause();
    await page.getByLabel("Price ($)").fill("100");
    await page.getByLabel("Total Seats").fill("50");
    
    const addEventButton = "#add-event-btn";
    await page.locator(addEventButton).click();
    await expect(page.getByText('✓Event created!×')).toBeVisible();
});