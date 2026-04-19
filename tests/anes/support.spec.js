import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

test.describe('Support tests', () => {

    test.beforeEach(async ({ page, anesSupportPage }) => {
        await login(page, 'default', 'service_provider');
        await anesSupportPage.navigateTo();
    });

    test.fixme('Support Links Work', async ({ page, anesSupportPage }) => {
        await expect(page).toHaveURL('/support');
        await anesSupportPage.linkTransactions().click();
        await expect(anesSupportPage.headingTransactions()).toBeInViewport();
        await anesSupportPage.linkRefunds().click();
        await expect(anesSupportPage.headingRefunds()).toBeInViewport();
        await anesSupportPage.linkUsers().click();
        await expect(anesSupportPage.headingUsers()).toBeInViewport();
        await anesSupportPage.linkProcedures().click();
        await expect(anesSupportPage.headingProcedures()).toBeInViewport();
    });
});