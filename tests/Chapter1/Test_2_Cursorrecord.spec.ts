//import playwright module.
import {test, expect} from "playwright/test"

//Write a test

test('my first playwright typescript test', async({page}) => {

    //Go to URL 
    await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('pandiyas fresh fishh');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'Pandiyas Fresh Fish Pandiyas' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Pandiyas Fresh Fish - Pandiyas Fresh Fish');

    await expect(page.getByRole('link', { name: 'Fillets', exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Fish Good for Gravy' }).click();
    await page.getByRole('link', { name: 'Fillets' }).click();
    await expect(page.getByRole('link', { name: 'Fish Good for Gravy' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Fillets', exact: true })).toBeVisible();
   
})


