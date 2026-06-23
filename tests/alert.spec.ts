import {test, expect} from '@playwright/test'
test('Verify javaScript Alerts and Popups',async({page})=>{
 await page.goto("https://apsrtconline.in/oprs-web/");

// here is used page.on because in this case we have multiple alerts and we want to handle all the alerts in the same way. so we can use page.on to handle all the alerts in the same way. if we use page.once then it will handle only one alert and then it will stop listening for the alerts. so it's better to use page.on in this case.
await page.on("dialog", async (alert) => {
    // await page.waitForTimeout(2000);
    console.log(alert.message());
    await alert.dismiss();
});
await page.waitForTimeout(2000);
await page.click("input[id='searchBtn']");

  await page.locator('input[id="fromPlaceName"]').fill("Hyderabad");
  await page.locator ('//span[text()="HYDERABAD" ]').click();
 await page.waitForTimeout(2000);
  await page.click("input[id='searchBtn']");
   await page.locator('input[id="toPlaceName"]').fill("Vijayawada");
 await page.locator ('//span[text()="VIJAYAWADA" ]').click();
  await page.click("input[id='searchBtn']");
  
});