//import playwright module.

import {test, expect} from "playwright/test"

//Write a test

test('Keyboard actions', async({page}) => {

    //Go to URL 
    await page.goto('https://www.google.com/?zx=1762861772930&no_sw_cr=1');
    
    await page.getByRole('button', { name: 'Accept' }).click();

    // await page.getByLabel(`Search`, {exact: true}).first().click();

    // await page.getByLabel(`Search`, {exact: true}).first().fill(`https://st3.tuiprjuat.co.uk/destinations/your-account/managemybooking/login`);
 
    // await page.getByLabel(`Search`, {exact: true}).first().press(`Enter`); 

    // // selecting & Deleting 

    // await page.getByLabel(`Search`, {exact: true}).first().click();

    // await page.keyboard.press(`Control+A`); 
    
    // await page.keyboard.press(`Delete`)

        // selecting TAB and Enger
    // await page.getByLabel(`Search`, {exact: true}).first().click();

    // await page.keyboard.press(`Tab`);

    // await page.keyboard.press(`Enter`);


}); 