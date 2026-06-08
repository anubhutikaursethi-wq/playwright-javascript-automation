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

test('Validating blinking text', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // locators
    const userName = page.locator('#username');
    const password = page.locator('[type="password"]');
    const documentLink = page.locator("[href*='documents-request']");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');

    //Validating whether the blinking text attribute is present or not
    await expect(documentLink).toHaveAttribute('class','blinkingText');
});

test('Handling Child Windows', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ]);

    const redText = newPage.locator('p.red');

    const text = await redText.textContent();
    console.log(text);

    await expect(redText).toHaveText(
        'Please email us at mentor@rahulshettyacademy.com with below template to receive response'
    );
});

test('Navigate back to the parent window and entering email id fetched from the new page', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ]);

    const redText = newPage.locator('p.red');
    const text = await redText.textContent();
    console.log(text);
    const email = text.split('@')[1].split(' ')[0];

    newPage.close();

    //Navigating back to the parent window
    await userName.fill(email);
    console.log(await userName.inputValue());
});