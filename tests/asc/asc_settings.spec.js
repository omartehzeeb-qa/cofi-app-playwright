import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js';

test.describe('Settings tests', () => {

    test.fixme('Tabs Available for Admin User', async ({ page, ascSettingsPage }) => {
        await login(page, 'default', 'asc');
        await ascSettingsPage.navigateTo();
        await expect(ascSettingsPage.pageHeader()).toBeVisible();
        await expect(ascSettingsPage.practiceTab()).toBeVisible();
        await expect(ascSettingsPage.bankDetailsTab()).toBeVisible();
        await expect(ascSettingsPage.emailNotificationsTab()).toBeVisible();
    });

    test.fixme('Tabs Available for Staff User', async ({ page,ascSettingsPage }) => {
        await login(page, 'staff', 'asc');
        await ascSettingsPage.navigateTo();
        await expect(ascSettingsPage.pageHeader()).toBeVisible();
        await expect(ascSettingsPage.practiceTab()).toBeVisible();
        await expect(ascSettingsPage.bankDetailsTab()).toBeVisible();
        await expect(ascSettingsPage.emailNotificationsTab()).toBeVisible();
    });
});