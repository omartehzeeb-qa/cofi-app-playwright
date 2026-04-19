import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'


import { getCredentials } from '../constants/creds.js';

test.describe('Change password tests', () => {

  test.beforeEach(async ({ page, sharedChangePassword }) => {
    await login(page, 'passwordTest');
    await sharedChangePassword.navigateTo('omd');
  });

  test('Current Password Wrong error', async ({ page, sharedChangePassword }) => {
    await sharedChangePassword.inputCurrentPwd().fill('test');
    await sharedChangePassword.inputNewPwd().fill('test12345678');
    await sharedChangePassword.inputConfirmPwd().fill('test12345678');
    await sharedChangePassword.btnSave().click();
    await expect(sharedChangePassword.msgWrongPwd()).toBeVisible();
  });

  test('Password Too Short error', async ({ page, sharedChangePassword }) => {
    await sharedChangePassword.inputCurrentPwd().fill(String(process.env.LOGIN_PASSWORD));
    await sharedChangePassword.inputNewPwd().fill('test');
    await sharedChangePassword.inputConfirmPwd().fill('test');
    await sharedChangePassword.btnSave().click();
    await expect(sharedChangePassword.msgTooShort()).toBeVisible();
  });

  test('Password Cannot Be Blank error', async ({ page, sharedChangePassword }) => {
    await sharedChangePassword.inputCurrentPwd().fill(String(process.env.LOGIN_PASSWORD));
    await await sharedChangePassword.btnSave().click();
    await expect(sharedChangePassword.msgBlankPwd()).toBeVisible();
  });

  test('Password Must Match error', async ({ page, sharedChangePassword }) => {
    await sharedChangePassword.inputCurrentPwd().fill(String(process.env.LOGIN_PASSWORD));
    await sharedChangePassword.inputNewPwd().fill('test1234');
    await sharedChangePassword.inputConfirmPwd().fill('test5678');
    await sharedChangePassword.btnSave().click();
    await expect(sharedChangePassword.msgNoMatch()).toBeVisible();
  });

  test('Can Change Password', async ({ page, sharedChangePassword }) => {
    const creds = getCredentials('passwordTest');
    await sharedChangePassword.inputCurrentPwd().fill(String(process.env.LOGIN_PASSWORD));
    await sharedChangePassword.inputNewPwd().fill(`${String(process.env.LOGIN_PASSWORD)}1`);
    await sharedChangePassword.inputConfirmPwd().fill(`${String(process.env.LOGIN_PASSWORD)}1`);
    await sharedChangePassword.btnSave().click();

    await page.getByText('Automated Tester').isVisible();
    await page.getByRole('button', { name: 'Automated Tester' }).click();
    await page.getByRole('link', { name: 'Sign Out' }).click();
    await page.fill('#username', creds.email);
    await page.click('text=Next');
    await page.fill('#password', `${String(process.env.LOGIN_PASSWORD)}1`);
    await page.click('text=Sign in');

    await page.getByRole('button', { name: 'Automated Tester' }).click();
    await page.getByRole('link', { name: 'Change Password' }).click();
    await sharedChangePassword.inputCurrentPwd().fill(`${String(process.env.LOGIN_PASSWORD)}1`);
    await sharedChangePassword.inputNewPwd().fill(String(process.env.LOGIN_PASSWORD));
    await sharedChangePassword.inputConfirmPwd().fill(String(process.env.LOGIN_PASSWORD));
    await sharedChangePassword.btnSave().click();
    await page.getByText('Automated Tester').isVisible();
    expect(page.url()).toBe(baseUrl + '/omd');
  });
});