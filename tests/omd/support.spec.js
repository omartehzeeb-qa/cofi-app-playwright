import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

test.describe('Support tests', () => {

    test.beforeEach(async ({ page, omdSupportPage }) => {
        await login(page, 'default', 'omd');
        await omdSupportPage.navigateTo();
    });

    test('Support Links Work', async ({ page, omdSupportPage }) => {
        await omdSupportPage.linkTransactions().click();
        await expect(omdSupportPage.headingTransactions()).toBeInViewport();
        await omdSupportPage.linkRefunds().click();
        await expect(omdSupportPage.headingRefunds()).toBeInViewport();
        await omdSupportPage.linkUsers().click();
        await expect(omdSupportPage.headingUsers()).toBeInViewport();
        await omdSupportPage.linkProcedures().click();
        await expect(omdSupportPage.headingProcedures()).toBeInViewport();
        await omdSupportPage.linkFinancing().click();
        await expect(omdSupportPage.headingFinancing()).toBeInViewport();
    });
});