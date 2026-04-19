import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Support Tests', () => {

    test.beforeEach(async ({ page,corpSupportPage }) => {
        await login(page, 'default', 'corp');
        await corpSupportPage.navigateTo();
    });

    test.fixme('Support Text', async ({ page,corpSupportPage }) => {
        await expect(corpSupportPage.pageHeader()).toBeVisible();
        await expect(corpSupportPage.supportText()).toBeVisible();
    });
});