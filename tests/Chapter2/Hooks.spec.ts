//import playwright module.
import {test, expect} from "playwright/test"

test.beforeAll(async() => {
    console.log(`Running before all tests.....`);
})

test.afterAll(async() => {
    console.log(`Running after all tests.....`);
})

test.afterEach(async() => {
    console.log(`Running after each tests.....`);
})

test.beforeEach(async({page}) => {

     await page.goto('https://www.google.com/') 
    
     console.log(`Running after each tests....`);
})

test('Test 1', async({page}) => {
    console.log(`Test1 excution started...`)
    //Go to URL 
    // await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('pandiyas fresh fishh');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'Pandiyas Fresh Fish Pandiyas' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Pandiyas Frest Fish - Pandiyas Fresh Fish');
})




test('Test 2', async({page}) => {
    console.log(`Test2 excution started...`)

    //Go to URL 
    // await page.goto('https://www.google.com/') 

//Search with keywords. 

    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by testers talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
//click on playlist

    await page.getByRole('link', { name: 'playwright by testers talk' }).first().click();

//validate webpage title. 

    await expect(page).toHaveTitle('Before you continue to  YouTube');
})

