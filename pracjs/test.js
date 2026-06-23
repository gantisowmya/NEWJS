import { test, expect } from '@playwright/test';
// test is used define tests
// expect is used create assertions

// syntax of test is test('test description', async ({page}) => { // test code })

test('Create and Delete Employee', async ({ page }) => {
    // Navigate to Application
    await page.goto("https://vibetestq-osondemand.orangehrm.com/auth/login");
    await page.getByRole("textbox", { name: "Username" }).fill("testadmin");
    await page.getByRole("textbox", { name: "Password" }).fill("Vibetestq@123#");
    await page.getByRole("button", { name: "Login" }).click();
    // verify login successful
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    await page.getByRole("link", { name: "PIM" }).click();
    await page.getByRole("button", { name: "Add" }).click();
    await page.getByRole("textbox", { name: "First Name" }).fill("John");
    await page.getByRole("textbox", { name: "Last Name" }).fill("Doe");
    let empId=await page.locator("//label[text()='Employee Id']/../..//input").getAttribute("value");
    await page.getByRole("button", { name: "Save" }).click();

    // Delete the employee created
    
})
