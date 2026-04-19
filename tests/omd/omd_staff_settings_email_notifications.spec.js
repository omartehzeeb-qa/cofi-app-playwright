import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js';

test.describe('Settings -> Email Notifications Tests', () => {
    test.beforeEach(async ({ page, omdSettingsPage }) => {
        await login(page, 'staff', 'od');
        await omdSettingsPage.navigateTo();
        await omdSettingsPage.tabEmailNotifications().click();
    });

     test('Staff User Only Sees Themself', async ({ page, omdSettingsPage }) => {
        await expect(omdSettingsPage.columnHeaderName()).toBeVisible();
        await expect(omdSettingsPage.cellUserName('Automated Tester')).not.toBeVisible();
     });
});