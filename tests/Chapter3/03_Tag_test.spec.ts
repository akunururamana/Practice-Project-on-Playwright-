//import playwright module.
import {test, expect} from "playwright/test"

//Write a test

test('my first playwright typescript test 1', {tag: [`@SmokeTest`]}, async({page}) => {

        await page.goto('https://st3.tuiprjuat.co.uk/destinations/your-account/managemybooking/login');

    await page.getByRole('button', { name: 'Accept' }).click()
  
    await page.getByRole('textbox', { name: 'Departure date' }).click();
    await page.getByRole('option', { name: 'Choose Thursday, November 20th,' }).click();
     

}); 

test('my first playwright typescript test 2', {tag: [`@Regression, @SmokeTest`]}, async({page}) => {

        await page.goto('https://st3.tuiprjuat.co.uk/destinations/your-account/managemybooking/login');

    await page.getByRole('button', { name: 'Accept' }).click()
  
    await page.getByRole('textbox', { name: 'Departure date' }).click();
    await page.getByRole('option', { name: 'Choose Thursday, November 20th,' }).click();
     

}); 

test('my first playwright typescript test 3', {tag: [`@Regression`]}, async({page}) => {

        await page.goto('https://st3.tuiprjuat.co.uk/destinations/your-account/managemybooking/login');

    await page.getByRole('button', { name: 'Accept' }).click()
  
    await page.getByRole('textbox', { name: 'Departure date' }).click();
    await page.getByRole('option', { name: 'Choose Thursday, November 20th,' }).click();
     

}); 