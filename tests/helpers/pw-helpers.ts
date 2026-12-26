import {test, type Page, type Locator } from "@playwright/test"

//Full page screenshot

async function takeFullScreenshot (Page: Page, screenshotName:string)  {
    const screenshot =await Page.screenshot({ fullPage:true});
    await test.info().attach(screenshotName,{
        body:screenshot,
        contentType:"image/png",
    });

}


//element screenshot

async function takeElementScreenshot( element: Locator, screenshotName:string){

    const screenshot = await element.screenshot();

    await test.info().attach(screenshotName,{
        body:screenshot,
        contentType:"image/png"
    })
}

export default {takeFullScreenshot,takeElementScreenshot};
