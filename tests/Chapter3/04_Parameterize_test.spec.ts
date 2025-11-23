import { test, expect } from '@playwright/test';

const searchKeyWords = [`#1 Playwright Tutorial Full Course 2025 | Playwright Testing Tutorial `, `Cypress Tutorial Full Course | Cypress Automation | Learn Cypress in 5 Hrs `,`API Testing Postman Tutorial Full Course 2024 `]

for (const searchKeyWord of searchKeyWords) {
    test(`Parameterize test in Playwright ${searchKeyWord}`, async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('button', { name: 'Reject the use of cookies and' }).click();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill(searchKeyWord);
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');

  await page.getByRole(`link`,{name:searchKeyWord}).first().click();

  await expect(page).toHaveTitle(searchKeyWord+`- YouTube`);
})
    
};


