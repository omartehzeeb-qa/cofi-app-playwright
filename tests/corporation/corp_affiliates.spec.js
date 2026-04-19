import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Affiliates Tests', () => {
    test.beforeEach(async ({ page, corpAffiliatesPage }) => {
        await login(page, 'default', 'corp');
        await corpAffiliatesPage.navigateTo();
    });

    test.fixme('Affiliates Blurb', async ({ page, corpAffiliatesPage }) => {
        await expect(corpAffiliatesPage.blurb()).toBeVisible();
    });

    test.fixme('Table Header', async ({ page, corpAffiliatesPage }) => {
        await expect(corpAffiliatesPage.pageHeader()).toBeVisible();
    });

    test.fixme('Table has correct headers', async ({ page,corpAffiliatesPage }) => {
        await expect(corpAffiliatesPage.columnHeaders(1)).toHaveText('Affiliate');
        await expect(corpAffiliatesPage.columnHeaders(2)).toHaveText('Market');
        await expect(corpAffiliatesPage.columnHeaders(3)).toHaveText('Activation Status');
    });
});