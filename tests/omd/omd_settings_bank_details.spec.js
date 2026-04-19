import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

import { testAccounts } from '../constants/creds.js';

test.describe('Settings -> Bank Details Tests', () => {
    test.beforeEach(async ({ page, omdSettingsPage }) => {
        await login(page, 'default', 'omd');
        await omdSettingsPage.navigateTo();
        await omdSettingsPage.tabBankDetails().click();
    });

    test('Page Header is Correct', async ({ page, omdSettingsPage }) => {
        await expect(omdSettingsPage.pageHeader()).toBeVisible();
    });

    test('Bank Details Correct', async ({ page, omdSettingsPage }) => {
        await expect(omdSettingsPage.txtBankDetailsName()).toBeVisible();
     });
});