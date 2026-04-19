import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'
const fs = require('fs');

test.describe('Settings Tests', () => {
    test.beforeEach(async ({ page, omdSettingsPage }) => {
        await login(page, 'staff', 'omd');
        await omdSettingsPage.navigateTo();
    });

    test('Staff Has Proper Tabs', async ({ page, omdSettingsPage }) => {
        const tabs = await omdSettingsPage.settingsTabs().allInnerTexts()
 
        expect(tabs[0]).toContain("Surgeons");
        expect(tabs[1]).toContain("Email Notifications");
     });
});