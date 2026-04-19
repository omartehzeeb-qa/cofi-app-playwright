import { expect} from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Reports tests', () => {

    test.beforeEach(async ({ page, odReportsPage }) => {
        await login(page, 'default', 'od');
        await odReportsPage.navigateTo();
    });
    
    test.fixme('Tab Order', async ({ page,odReportsPage }) => {
        await expect(odReportsPage.pageHeader()).toBeVisible();
        await expect(odReportsPage.paidInvoicesTab()).toBeVisible();
        await expect(odReportsPage.byPartnerPracticeTab()).toBeVisible();
        await expect(odReportsPage.byOphthalmologistTab()).toBeVisible();
        await expect(odReportsPage.byOptometristTab()).toBeVisible();
    });
});