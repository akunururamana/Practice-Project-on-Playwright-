
import {test, expect} from "playwright/test"

test('Locators search in Playwright', async({page}) => {

//    await page.goto('https://pandiyasfreshfish.com/') 

   // By Role - getByRole

    // await page.getByRole(`link`, {name : `Login & signup`}).click(); 

// label - getByLabel

    // await page.goto('https://wcki-sit.cloud.tuifly.com/tuibe_nl/') 

    // await page.getByLabel(`Taalselector`, {exact : true}).first().click(); 

// Alt Atribute  - getByaAltText

    // await page.goto('https://github.com/bakkappaN/')

    // await page.getByAltText ("View BakkappaN's full-sized avatar").click();

//By Test ID - getbytestId

// await page.getByTestId ("overview").first().click();

//by Text - getByText
//by placeholder -getByPlaceHolder

// await page.getByPlaceholder("Search for product,category,brand & etc");

//XPath - 

// await page.locator(`//input[@type = "search"]`); 

//CSS -

// await page.locator(`//input[type = "search"]`);

// By Title
await page.goto(`https://www.google.com/`); 
await page.getByTitle(`Search`).fill(`pandiya fresh fish`); 
});