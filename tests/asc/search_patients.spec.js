import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

test.describe('Search Patient tests', () => {

    test.beforeEach(async ({ page, ascSearchPatientsPage }) => {
        await login(page, 'default', 'asc');
        await ascSearchPatientsPage.navigateTo();
    });

    test.fixme('Can Search', async ({ page, ascSearchPatientsPage }) => {
        await ascSearchPatientsPage.inputPatientName().fill('SearchResultTest');
        await ascSearchPatientsPage.btnSearch().click();
        await expect(ascSearchPatientsPage.cellPatient('SearchResultTest', 'SearchResultTest')).toBeVisible();
        await expect(ascSearchPatientsPage.cellPatient('SearchNoResultTest', 'SearchNoResultTest')).toHaveCount(0);
    });

    test.fixme('Search accepts blank input', async ({ page, ascSearchPatientsPage }) => {
        await ascSearchPatientsPage.btnSearch().click();
        await expect(ascSearchPatientsPage.cellPatient('SearchResultTest', 'SearchResultTest')).toBeVisible();
    });

    test.fixme('No Result Handling', async ({ page, ascSearchPatientsPage }) => {
        await ascSearchPatientsPage.inputDob().fill('01010000');
        await ascSearchPatientsPage.btnSearch().click();
        await expect(ascSearchPatientsPage.txtNoUnpaidResults()).toBeVisible();
        await expect(ascSearchPatientsPage.txtNoPaidResults()).toBeVisible();
    });
});