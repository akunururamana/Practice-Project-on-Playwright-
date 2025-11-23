import { describe } from "node:test";
import {test, expect} from "playwright/test"

test.describe(`Smoke Teting`,() => {

    test('Test 1', async({page}) => {
    console.log(`Test2 excution started...`)

    //Go to URL 
    await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'playwright by testers talk' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Before you continue to  YouTube');
});

test('Test 2', async({page}) => {
    console.log(`Test2 excution started...`)

    //Go to URL 
    await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'playwright by testers talk' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Before you continue to  YouTube');
});


test('Test 3', async({page}) => {
    console.log(`Test2 excution started...`)

    //Go to URL 
    await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'playwright by testers talk' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Before you continue to  YouTube');
});

})

test.describe (`Regression Testing`,() => {
test('Test 4', async({page}) => {
    console.log(`Test2 excution started...`)

    //Go to URL 
    await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'playwright by testers talk' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Before you continue to  YouTube');
});

test('Test 5', async({page}) => {
    console.log(`Test2 excution started...`)

    //Go to URL 
    await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'playwright by testers talk' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Before you continue to  YouTube');
});


test('Test 6', async({page}) => {
    console.log(`Test2 excution started...`)

    //Go to URL 
    await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'playwright by testers talk' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Before you continue to  YouTube');
})


});





