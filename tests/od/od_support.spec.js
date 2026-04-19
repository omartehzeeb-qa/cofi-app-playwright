import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'


test.describe('Support tests', () => {

    test.beforeEach(async ({ page, odSupportPage }) => {
        await login(page, 'default', 'od');
        await odSupportPage.navigateTo();
    });

    test.fixme('Support Links Work', async ({ page, odSupportPage }) => {
        await odSupportPage.linkTransactionAndDeposit().click();
        await expect(odSupportPage.headingTransactionAndDeposit()).toBeInViewport();
        await odSupportPage.linkRefunds().click();
        await expect(odSupportPage.headingRefunds()).toBeInViewport();
        await odSupportPage.linkUsersAndRoles().click();
        await expect(odSupportPage.headingUsersAndRoles()).toBeInViewport();
        await odSupportPage.linkProceduresAndPricing().click();
        await expect(odSupportPage.headingProceduresAndPricing()).toBeInViewport();
    });
});