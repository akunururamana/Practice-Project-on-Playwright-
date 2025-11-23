//import playwright module.

import { constants } from "node:buffer";
import {test, expect} from "playwright/test"

//Write a test

test('Mouse actions', async({page}) => {

    //Go to URL 
    await page.goto('https://st3.tuiprjuat.co.uk/destinations/your-account/managemybooking/login');

    await page.getByRole('button', { name: 'Accept' }).click();

    // await page.getByRole(`link`, {name : `Extras`}).click({button : `left`}); 

    // await page.getByRole(`link`, {name : `Travel Information`}).click({button : `middle`});

    // await page.getByRole(`link`, {name : `View our security policy`}).click({button : `right`});

     await page.getByText('What\'s this?').click();

});