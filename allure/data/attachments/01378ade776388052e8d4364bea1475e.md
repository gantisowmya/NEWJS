# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apsrtc.spec.ts >> Verify APSRTC website
- Location: tests\apsrtc.spec.ts:3:5

# Error details

```
Error: page.goto: net::ERR_ABORTED at https://www.apsrtconline.in/oprs-web/
Call log:
  - navigating to "https://www.apsrtconline.in/oprs-web/", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test('Verify APSRTC website',async({page})=>{
> 4  |     await page.goto("https://www.apsrtconline.in/oprs-web/");
     |                ^ Error: page.goto: net::ERR_ABORTED at https://www.apsrtconline.in/oprs-web/
  5  |     await page.locator("input[id='fromPlaceName']").fill("Hyderabad");
  6  |     await page.locator("//span[text()='HYDERABAD']").click();
  7  |     await page.locator("input[id='toPlaceName']").fill("Vijayawada");
  8  |     await page.locator("//span[text()='VIJAYAWADA']").click();
  9  |     // await page.locator("input[id='txtJourneyDate']").fill("30/05/2026");
  10 |     // await page.keyboard.press("Escape");
  11 |     await page.click("input[id='txtJourneyDate']");
  12 |     await page.locator("(//a[text()='30'])[1]").click();
  13 |     await page.click("input[id='searchBtn']");
  14 |     await expect(page.getByText("Book ticket in advance")).toBeVisible();
  15 |     await page.locator("//span[text()='Bus Type']").click();
  16 |     await page.locator("//span[normalize-space()='A/C CLASS']").click();
  17 | 
  18 |     let acServices = await page.locator("div.srvceNO:visible").all();
  19 | 
  20 |     //div[@class='srvceNO' and not(ancestor::div[@style='display: none;'])]
  21 | 
  22 |     console.log("Number of A/C CLASS services " + acServices.length);
  23 |     for(let i=0;i<acServices.length;i++){
  24 |         let text = (await acServices[i].innerText()).trim();
  25 |         console.log(text);
  26 |     }
  27 | })
  28 | 
```