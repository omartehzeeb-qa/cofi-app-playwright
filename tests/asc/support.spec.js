import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

test.describe('Support tests', () => {

    test.beforeEach(async ({ page, ascSupportPage }) => {
        await login(page, 'default', 'asc');
        await ascSupportPage.navigateTo();
    });

    test.fixme('Support Links Work', async ({ page, ascSupportPage }) => {
        await expect(page).toHaveURL('/support');
        await ascSupportPage.linkTransactions().click();
        await expect(ascSupportPage.headingTransactions()).toBeInViewport();
        await ascSupportPage.linkRefunds().click();
        await expect(ascSupportPage.headingRefunds()).toBeInViewport();
        await ascSupportPage.linkUsers().click();
        await expect(ascSupportPage.headingUsers()).toBeInViewport();
        await ascSupportPage.linkProcedures().click();
        await expect(ascSupportPage.headingProcedures()).toBeInViewport();
    });
});