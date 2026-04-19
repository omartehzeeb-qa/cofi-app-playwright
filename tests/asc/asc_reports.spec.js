import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Reports tests', () => {

    test.beforeEach(async ({ page,ascReportPage }) => {
        await login(page, 'default', 'asc');
        await ascReportPage.navigateTo();
    });
    
    test.fixme('Tab Order', async ({ page,ascReportPage }) => {
        await expect(ascReportPage.pageHeader()).toBeVisible();
        await expect(ascReportPage.paidInvoicesTab()).toBeVisible();
        await expect(ascReportPage.byPartnerPracticeTab()).toBeVisible();
        await expect(ascReportPage.byOphthalmologistTab()).toBeVisible();
    });
});