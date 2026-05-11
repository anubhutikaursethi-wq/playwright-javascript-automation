const {test,expect} = require('@playwright/test');

test('Validating drop down on the login page', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // locators
    const userName = page.locator('#username');
    const password = page.locator('[type="password"]');
    const dropdown = page.locator("select.form-control");


    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await dropdown.selectOption("Student");
    //await page.pause();
});

test('Selecting radio button', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // locators
    const userName = page.locator('#username');
    const password = page.locator('[type="password"]');
    const userRadioBtn = page.locator('[value="user"]');
    const okayBtn = page.locator('#okayBtn');

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await userRadioBtn.click();
    await okayBtn.click();

    expect(userRadioBtn.isChecked()).toBeTruthy();

    //await page.pause();
});

test('Selecting checkbox, unchecking it and validating whether its unchecked successfully', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // locators
    const userName = page.locator('#username');
    const password = page.locator('[type="password"]');
    const termsCheckbox = page.locator('input#terms');

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');

    //Checking the checkbox and validating whether its checked successfully
    await termsCheckbox.check();
    expect(termsCheckbox.isChecked()).toBeTruthy();

    //Unchecking the checkbox and validating whether its unchecked successfully
    await termsCheckbox.uncheck();
    expect(await termsCheckbox.isChecked()).toBeFalsy();
});

test.only('Validating blinking text', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // locators
    const userName = page.locator('#username');
    const password = page.locator('[type="password"]');
    const blinkingText = page.locator(" ");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');

    //Validating whether the blinking text attribute is present or not

});