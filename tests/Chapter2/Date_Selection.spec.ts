//import playwright module.

import {test, expect} from "@playwright/test"

//Write a test

test('Selecting date value', async({page}) => {

    //Go to URL 
    await page.goto('https://st3.tuiprjuat.co.uk/destinations/your-account/managemybooking/login');

    await page.getByRole('button', { name: 'Accept' }).click()
  
    await page.getByRole('textbox', { name: 'Departure date' }).click();
    await page.getByRole('option', { name: 'Choose Thursday, November 20th,' }).click();
     

}); 