import { test, expect } from '@playwright/test';
import { time } from 'console';

test('Timeout in Playwright', async ({ page }) => {
    await page.goto('https://www.youtube.com/');
    await page.waitForTimeout(1 * 6 * 1000);
    await page.getByRole('button', { name: 'Reject the use of cookies and' }).click();
    await page.getByRole('combobox', { name: 'Search' }).click();
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright with Tester');
    await page.getByRole('combobox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await page.getByRole('link', { name: 'Playwright for Testers Talk ✅' },).click();

    //   await page.waitForTimeout(60000); 

});


test('TimeOut in Playwright', async ({ page }) => {
    await page.goto('https://www.youtube.com/');
    await page.getByRole('button', { name: 'Reject the use of cookies and' }).click();
    await page.getByRole('combobox', { name: 'Search' }).click();
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright with Tester');
    await page.getByRole('combobox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await page.getByRole('link', { name: 'Playwright from Testers Talk ✅' }).click({timeout:5000});

    await expect(page).toHaveTitle(`#1 Playwright Tutorial Full Course 2025 | Playwright By Testing Tutorial - YouTube`,{timeout:5000});
});