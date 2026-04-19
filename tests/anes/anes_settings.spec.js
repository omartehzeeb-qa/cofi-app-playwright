import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js';

test.describe('Settings tests', () => {

    test.fixme('Tabs Available for Admin User', async ({ page, anesSettingsPage }) => {
        await login(page, 'default', 'service_provider');
        await anesSettingsPage.navigateTo();
        await expect(anesSettingsPage.pageHeader()).toBeVisible();
        await expect(anesSettingsPage.practiceTab()).toBeVisible();
        await expect(anesSettingsPage.bankDetailsTab()).toBeVisible();
        await expect(anesSettingsPage.emailNotificationsTab()).toBeVisible();
    });

    test.fixme('Tabs Available for Staff User', async ({ page, anesSettingsPage }) => {
        await login(page, 'staff', 'service_provider');
        await anesSettingsPage.navigateTo();
        await expect(anesSettingsPage.pageHeader()).toBeVisible();
        await expect(anesSettingsPage.practiceTab()).toBeVisible();
        await expect(anesSettingsPage.bankDetailsTab()).toBeVisible();
        await expect(anesSettingsPage.emailNotificationsTab()).toBeVisible();
    });
});