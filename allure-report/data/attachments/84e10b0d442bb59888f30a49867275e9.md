# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: emp.spec.ts >> Create and Delete Employee using Xpath and CSS
- Location: tests\emp.spec.ts:7:5

# Error details

```
Error: page.goto: net::ERR_ABORTED at https://vibetestq-osondemand.orangehrm.com/auth/login
Call log:
  - navigating to "https://vibetestq-osondemand.orangehrm.com/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | // test is used define tests
  3  | // expect is used create assertions
  4  | 
  5  | // syntax of test is test('test description', async ({page}) => { // test code })
  6  | 
  7  | test('Create and Delete Employee using Xpath and CSS', async ({ page }) => {
  8  |     // Navigate to Application
> 9  |     await page.goto("https://vibetestq-osondemand.orangehrm.com/auth/login");
     |                ^ Error: page.goto: net::ERR_ABORTED at https://vibetestq-osondemand.orangehrm.com/auth/login
  10 | 
  11 |     // Login to Application
  12 |     await page.fill('input[name="username"]', 'testadmin');
  13 |     await page.locator('input[name="password"]').fill('Vibetestq@123#');
  14 |     await page.locator("//button[@type='submit']").click();
  15 | 
  16 |     //Verify Dashboard Page is displayed
  17 |     await expect(page.locator("//h6[text()='Dashboard']")).toBeVisible();
  18 | 
  19 |     await page.locator("//a[normalize-space()='PIM']").click();
  20 |     await page.locator("//button[normalize-space()='Add']").click();
  21 |     await page.locator("//input[@placeholder='First Name']").fill("Test");
  22 |     await page.locator("//input[@placeholder='Last Name']").fill("Employee");
  23 |     
  24 |     let empid= await page.locator("//label[text()='Employee Id']/../..//input").inputValue();
  25 |     console.log("Employee Id is "+empid);
  26 |     await page.locator("//button[normalize-space()='Save']").click();
  27 | 
  28 |     await expect(page.locator("//h6[text()='Personal Details']")).toBeVisible({timeout: 30000});
  29 |     await page.locator("//a[normalize-space()='Employee List']").click();
  30 |     // Delete the employee created
  31 |     await page.locator("//label[text()='Employee Id']/../..//input").fill(empid);
  32 |     await page.locator("//button[normalize-space()='Search']").click();
  33 |     // let empXpath ="//div[text()='"+empid+"']/../..//input[@type='checkbox']"
  34 |     let empXpath =`//div[text()='${empid}']/../..//i[contains(@class,'oxd-checkbox-input-icon')]`
  35 |     await page.locator(empXpath).click();
  36 |     await page.locator("//button[normalize-space()='Delete Selected']").click();
  37 |     await page.locator("//button[normalize-space()='Yes, Delete']").click();
  38 | 
  39 |     // Verify employee is deleted
  40 |     await page.locator("//label[text()='Employee Id']/../..//input").fill(empid);
  41 |     await page.locator("//button[normalize-space()='Search']").click();
  42 |     await expect(page.locator("//div[normalize-space()='No Records Found']")).toBeVisible();
  43 |     // await expect(page.locator("span:has-text('No Records Found')")).toBeVisible();
  44 |     await expect(page.locator("//div[normalize-space()='No Records Found']")).toBeVisible();
  45 | 
  46 |     // await expect(page.locator("span:has-text('No Records Found')")).toBeVisible();
  47 | 
  48 | })
  49 | 
```