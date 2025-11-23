import {test, expect} from "playwright/test"

//Write a test

test('Assertions demo', async({page}) => {

  // await page.goto(`https://ecommerce-playground.lambdatest.io/index.php?route=account/login`);
  
  // // await page.pause();
  // // await page.getByPlaceholder(`E-Mail Address`).fill(`lambdatestforplaywright@gmail.com`)
  // // await page.getByPlaceholder(`Password`).fill(`lambdatestforplaywright`); 
  // // await page.getByRole('button', { name: 'Login' }).click(); 
  //   await page.locator(`#input-email`).fill(`lambdatestforplaywright@gmail.com`); 
  //   await page.locator(`#input-password`).fill(`lambdatestforplaywright`);
  //   await page.locator(`//input[@type="submit"]`).click(); 

    // await page.goto(`https://kitchen.applitools.com/`); 
    // await expect (page.locator(`//p[@class='chakra-text css-la3nd4']`)).toHaveCount(1); 

    await page.goto(`https://www.youtube.com/results?search_query=playwright+testers+talk`);
    await expect(page.locator(`(//span[@id='title'])`)).toHaveText(`People also watched`); 
}); 

    // //Go to URL 
    // await page.goto('https://tuiretail-be-sit.tuiad.net/retail/travel/managebooking');
    // await page.goto('https://tuiretail-be-sit.tuiad.net/retail/');
    // await page.getByRole('button', { name: 'Close consent Widget' }).click();
    // await page.getByRole('link', { name: 'Retrieve a Booking' }).click();
    
     // Visible, Editabl, enabled, empty. 
    // await expect (page.getByRole('spinbutton',{exact:true})).toBeVisible();
    // await expect (page.getByRole(`spinbutton`,{exact:false}).first()).toBeEditable(); 
    // await expect (page.getByRole(`spinbutton`,{exact:true}).first()).toBeEnabled(); 
    // await expect (page.getByRole(`spinbutton`,{exact:true}).first()).toBeEmpty(); 

 
  // Visible, Editabl, enabled, empty. 
    // await expect (page.getByPlaceholder(`Geef je reserveringsnummer in`,{exact:true}).first()).toBeVisible(); 
    // await expect (page.getByPlaceholder(`Search for product,category,brand & etc`,{exact:true}).first()).toBeEditable(); 
    // await expect (page.getByPlaceholder(`Search for product,category,brand & etc`,{exact:true}).first()).toBeEnabled(); 
    // await expect (page.getByPlaceholder(`Search for product,category,brand & etc`,{exact:true}).first()).toBeEmpty(); 

    // Verify URL, text, count

    // await page.getByRole('spinbutton', { name: 'Reserveringsnummer' }).click();
    // await page.getByRole('spinbutton', { name: 'Reserveringsnummer' }).fill('116070771516');
    // await page.getByRole('button', { name: 'button' }).click();
    // await expect(page).toHaveURL(`https://turetail-be-sit.tuiad.net/retail/travel/nl/your-account/managemybooking/yourbooking`);
    
    //for text and count
    
    //  await page.goto('https://github.com/');
    //  await expect(page.locator(`span[class="d-block h4 color-fg-default my-1]`));

    // // await expect(page.locator(`span[class = "UI__quickLinksHeading"]`)).toHaveText("SNEL NAAR");
   
    // await expect(page.locator(`span[class = "MenuItem__navText"]`)).toHaveCount(3);

