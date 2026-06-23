import { expect} from '@playwright/test';
import {test} from "../lib/basetest";
// test is used define tests
// expect is used create assertions

// syntax of test is test('test description', async ({page}) => { // test code })

test('Create and Delete Employee using Xpath and CSS', async ({ page,basePage,loginPage,dashboardPage,addEmpPage,pimPage,personalDetailsPage }) => {

    // Navigate to Application
    await basePage.navigateToURL("https://vibetestq-osondemand.orangehrm.com/auth/login");
    await loginPage.EnterUserName('testadmin');
    await loginPage.EnterPassword('Vibetestq@123#');
    await loginPage.ClickLogin();

    //Dashboard
    await dashboardPage.verifyDashboardPage();
    await dashboardPage.ClickPIM();

    await pimPage.verifyPIMPage();
    await pimPage.ClickAdd();

    await addEmpPage.EnterFirstName("John");
    await addEmpPage.EnterLastName("Smith");
    await addEmpPage.ClickSave();

    await personalDetailsPage.verifyPersonalDetailsPage();

})
