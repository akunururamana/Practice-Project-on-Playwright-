//import playwright module.
import {test, expect} from "playwright/test"

//Write a test

test('capture screenshots in playwright', async({page}) => {

    //Go to URL 
    await page.goto('https://www.youtube.com/@testerstalk') 

// // Elemment screenshot
//     await page.locator(`#page-header-container`).screenshot({path : `./screenshots/ElementScreenshot.png`});

// // page screenshot
//     await page.screenshot({path : `./screenshots/PageElement.png`});

// // full page screenshot
//     await page.screenshot({path : `./screenshots/FullPageElement.png`, fullPage:true});


});
