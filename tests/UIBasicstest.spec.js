const {test, expect} = require('@playwright/test');


test ('Browser Context Playwright Test',async ({browser})=>
{
    //chrome - plugins/ cookies
    const context = await browser.newContext();
    const page =await context.newPage();
    await page.goto('https://www.google.com/');

});

test.only ('Page Playwright Test',async ({page})=>
{
    await page.goto('https://www.google.com//');// Opening the URL
    console.log(await page.title());// Getting the title of the page
    await expect(page).toHaveTitle('Google');// Assertion to check the title of the page
c

});