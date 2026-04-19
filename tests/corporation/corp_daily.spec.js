import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

test.describe('Daily Tests', () => {

    test.beforeEach(async ({ page,corpDailyPage }) => {
        await login(page, 'default', 'corp');
        await corpDailyPage.navigateTo();
    });

    test.fixme('Table Heading', async ({ page,corpDailyPage }) => {
        await expect(corpDailyPage.pageHeader()).toBeVisible();
    });
});