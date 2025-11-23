//import playwright module.

import {test, expect} from "playwright/test"

//Write a test

test('hadling drop down', async({page}) => {

    //Go to URL 
    await page.goto('https://www.facebook.com/');

   await page.getByRole(`button`, {name : `Create new account`}).click();
    
    //Select dropdown using value: 

    // await page.getByLabel(`Month`).selectOption(`3`); 
    
    // Select the dropdonw by validateHeaderValue

    // await page.getByLabel(`Month`).selectOption(`Oct`);

    // select the dropdown using visible text
 
    await expect (page.locator(`#month > option`)).toHaveText([`Jan`,`Feb`,`Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`]); 

});


