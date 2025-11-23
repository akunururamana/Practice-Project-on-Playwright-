import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://tuiretail-be-sit.tuiad.net/retail/');
  await page.getByRole('button', { name: 'Close consent Widget' }).click();
  await page.getByRole('link', { name: 'Retrieve a Booking' }).click();
  await page.getByRole('spinbutton', { name: 'Reserveringsnummer' }).click();
  await page.getByRole('spinbutton', { name: 'Reserveringsnummer' }).fill('116070771516');
  await page.getByRole('button', { name: 'button' }).click();
  await page.getByText('Passagiers', { exact: true }).click();
});