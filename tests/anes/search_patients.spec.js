import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

test.describe('Search Patient tests', () => {

    test.beforeEach(async ({ page, anesSearchPatientsPage }) => {
        await login(page, 'default', 'service_provider');
        await anesSearchPatientsPage.navigateTo();
    });

    test.fixme('Can Search', async ({ page, anesSearchPatientsPage }) => {
        await anesSearchPatientsPage.inputPatientName().fill('SearchResultTest');
        await anesSearchPatientsPage.btnSearch().click();
        await expect(anesSearchPatientsPage.cellPatient('SearchResultTest', 'SearchResultTest')).toBeVisible();
        await expect(anesSearchPatientsPage.cellPatient('SearchNoResultTest', 'SearchNoResultTest')).toHaveCount(0);
    });

    test.fixme('Search accepts blank input', async ({ page, anesSearchPatientsPage }) => {
        await anesSearchPatientsPage.btnSearch().click();
        await expect(anesSearchPatientsPage.cellPatient('SearchResultTest', 'SearchResultTest')).toBeVisible();
    });

    test.fixme('No Result Handling', async ({ page, anesSearchPatientsPage }) => {
        await anesSearchPatientsPage.inputDob().fill('01010000');
        await anesSearchPatientsPage.btnSearch().click();
        await expect(anesSearchPatientsPage.txtNoUnpaidResults()).toBeVisible();
        await expect(anesSearchPatientsPage.txtNoPaidResults()).toBeVisible();
    });
});