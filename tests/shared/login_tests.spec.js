import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

import { testAccounts } from '../constants/creds.js';
// import { loginCreds, testAccounts } from '../constants/creds.js';

test.describe('Login tests', () => {

  test('Can log out successfully', async ({ page, sharedTopNav, sharedLoginPage }) => {
    await sharedTopNav.btnName('Automated Tester').click();
    await sharedTopNav.linkSignOut().click();
    await sharedLoginPage.inputEmail().click(); // waiting for navigation to finish
    await expect(page).toHaveURL('/sign_in');
  });

  test('Shows correct error when email does not exist', async ({ page, sharedLoginPage }) => {
    await page.goto('/');
    await sharedLoginPage.inputEmail().fill("test@test.com");
    await sharedLoginPage.btnNext().click();
    await expect(sharedLoginPage.msgUnknownEmail()).toBeVisible();
  });

  test('Shows correct error when email is blank', async ({ page, sharedLoginPage }) => {
    await page.goto('/');
    await sharedLoginPage.btnNext().click();
    await expect(sharedLoginPage.msgNoEmail()).toBeVisible();
  });

  test('Shows correct error when password is incorrect', async ({ page, sharedLoginPage }) => {
    await page.goto('/');
    await sharedLoginPage.inputEmail().fill("aaron+100@cofimd.com");
    await sharedLoginPage.btnNext().click();
    await sharedLoginPage.inputPassword().fill('test');
    await sharedLoginPage.btnSignIn().click();
    await expect(sharedLoginPage.msgInvalidPassword()).toBeVisible();
  });

  test('Can switch between linked accounts', async ({ page, sharedTopNav }) => {
    await login(page, 'default', 'omd');
    await sharedTopNav.btnName('Automated Tester').click();
    await sharedTopNav.linkPractice(testAccounts.od_account).click();
    await expect(page).toHaveURL('/od');
    await sharedTopNav.btnName('Automated Tester').click();
    await sharedTopNav.linkPractice(testAccounts.asc_account).click();
    await expect(page).toHaveURL('/asc');
    await sharedTopNav.btnName('Automated Tester').click();
    await sharedTopNav.linkPractice(testAccounts.anes_account).click();
    await expect(page).toHaveURL('/service_provider');
  });
});