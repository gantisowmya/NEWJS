# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: alert.spec.ts >> Verify javaScript Alerts and Popups
- Location: tests\alert.spec.ts:2:5

# Error details

```
TimeoutError: page.goto: Timeout 60000ms exceeded.
Call log:
  - navigating to "https://apsrtconline.in/oprs-web/", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | test('Verify javaScript Alerts and Popups',async({page})=>{
> 3  |  await page.goto("https://apsrtconline.in/oprs-web/");
     |             ^ TimeoutError: page.goto: Timeout 60000ms exceeded.
  4  | 
  5  | // here is used page.on because in this case we have multiple alerts and we want to handle all the alerts in the same way. so we can use page.on to handle all the alerts in the same way. if we use page.once then it will handle only one alert and then it will stop listening for the alerts. so it's better to use page.on in this case.
  6  | await page.on("dialog", async (alert) => {
  7  |     // await page.waitForTimeout(2000);
  8  |     console.log(alert.message());
  9  |     await alert.dismiss();
  10 | });
  11 | await page.waitForTimeout(2000);
  12 | await page.click("input[id='searchBtn']");
  13 | 
  14 |   await page.locator('input[id="fromPlaceName"]').fill("Hyderabad");
  15 |   await page.locator ('//span[text()="HYDERABAD" ]').click();
  16 |  await page.waitForTimeout(2000);
  17 |   await page.click("input[id='searchBtn']");
  18 |    await page.locator('input[id="toPlaceName"]').fill("Vijayawada");
  19 |  await page.locator ('//span[text()="VIJAYAWADA" ]').click();
  20 |   await page.click("input[id='searchBtn']");
  21 |   
  22 | });
```