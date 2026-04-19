import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Monthly Tests', () => {

    test.beforeEach(async ({ page, corpMonthlyPage }) => {
        await login(page, 'default', 'corp');
        await corpMonthlyPage.navigateTo();
    });

    test.fixme('Page has correct header', async ({ page, corpMonthlyPage }) => {
        await expect(corpMonthlyPage.pageHeader()).toBeVisible();
    });
});