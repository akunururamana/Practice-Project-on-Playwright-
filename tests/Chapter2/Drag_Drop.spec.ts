//import playwright module.

import { constants } from "node:buffer";
import {test, expect} from "playwright/test"

//Write a test

test('hadling IFrames drag and drop', async({page}) => {

    //Go to URL 
    await page.goto('https://jqueryui.com/droppable/');

   const IFrames = page.frameLocator(`[class="demo-frame"]`);
    const dragElement = IFrames.locator(`[id="draggable"]`);
    const dropElement = IFrames.locator(`[id="droppable"]`);

    await dragElement.dragTo(dropElement); 
});