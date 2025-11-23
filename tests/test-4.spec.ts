import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://dev4.tuiflyprjuat.be/travel/your-account/managemybooking/login');
  await page.getByRole('button', { name: 'Close consent Widget' }).click();
  await page.getByRole('textbox', { name: 'Departure date' }).click();
  await page.getByRole('button', { name: 'Previous Month' }).click();
  await page.getByRole('button', { name: 'Previous Month' }).click();
  await page.getByRole('button', { name: 'Previous Month' }).click();
  await page.getByRole('option', { name: 'Choose Tuesday, 12 August' }).click();
});