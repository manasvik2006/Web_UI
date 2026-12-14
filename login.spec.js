const { test,expect} = require('@playwright/test');

test('Login Automation',async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/login');

    console.log('Login page opened successfully');

    await page.locator('#username').fill('tomsmith');

    console.log('Login entered successfully');

    await page.locator('#password').fill('SuperSecretPassword!');

    console.log('Password entered successfully');

    await page.locator('button[type="submit"]').click();

    console.log('Login button clicked successfully');
    console.log('Login automation completed successfully');
});