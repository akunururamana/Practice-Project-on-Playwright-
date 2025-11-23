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

    await expect(page).toHaveTitle('Pandiyas Frest Fish - Pandiyas Fresh Fish');
})

