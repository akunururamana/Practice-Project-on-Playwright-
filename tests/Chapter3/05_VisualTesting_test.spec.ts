import { test, expect } from '@playwright/test';

test('Visual testing', async ({ page }) => {
  await page.goto('https://github.com/login');

  await expect (page).toHaveScreenshot(`GitHubScreenshot.png`)

//   await page.locator(`//input[@id='login_field']`).fill(`Who is this`); 

//   await expect (page).toHaveScreenshot(`GitHubScreenshot.png`)
  
});


test('Element Testing', async ({ page }) => {
  await page.goto('https://github.com/login');

  await expect (page).toHaveScreenshot(`GitHubScreenshot.png`)

  const element = page.locator(`(//div[@class='authentication '])[1]`); 

    await expect(element).toHaveScreenshot(`GitHubLoginForm.png`);  

  await page.locator(`//input[@id='login_field']`).fill(`Who is this`); 

  await expect (page).toHaveScreenshot(`GitHubScreenshot.png`)

  
});