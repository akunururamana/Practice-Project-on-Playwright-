import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://st3.tuiprjuat.co.uk/destinations/your-account/managemybooking/login');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByText('What\'s this?').click();
});