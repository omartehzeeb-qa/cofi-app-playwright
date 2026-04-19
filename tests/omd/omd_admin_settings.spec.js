import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'
const fs = require('fs');

import { downloadFolder } from '../constants/constants.js';

test.describe('Settings Tests', () => {

    test.beforeEach(async ({ page, omdSettingsPage }) => {
        await login(page, 'default', 'omd');
        await omdSettingsPage.navigateTo();
    });

    test('Admin Has Proper Tabs', async ({ page, omdSettingsPage, }) => {
       var tabs = await omdSettingsPage.settingsTabs().allInnerTexts()

       expect(tabs[0]).toContain("Business Details");
       expect(tabs[1]).toContain("Bank Details");
       expect(tabs[2]).toContain("Surgeons");
       expect(tabs[3]).toContain("Payments");
       expect(tabs[4]).toContain("Email Notifications");
    });
});