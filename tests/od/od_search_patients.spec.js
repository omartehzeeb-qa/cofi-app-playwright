import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Search Patient tests', (odSearchPatientsPage) => {

    test.beforeEach(async ({ page, odSearchPatientsPage}) => {
        await login(page, 'default', 'od');
        await odSearchPatientsPage.navigateTo();
    });

    test.fixme('Can Search', async ({ page,odSearchPatientsPage }) => {
        await odSearchPatientsPage.inputName().fill('SearchResultTest');
        await odSearchPatientsPage.btnSearch().click();
        await expect(odSearchPatientsPage.SearchResult('SearchResultTest', 'SearchResultTest')).toBeVisible();
        await expect(odSearchPatientsPage.SearchResult('SearchNoResultTest', 'SearchNoResultTest')).toHaveCount(0);
    });

    test.fixme('Search accepts blank input', async ({ page, odSearchPatientsPage}) => {
        await odSearchPatientsPage.btnSearch().click();
        await expect(odSearchPatientsPage.SearchResult('SearchResultTest', 'SearchResultTest')).toBeVisible();
    });

    test.fixme('No Result Handling', async ({ page,odSearchPatientsPage }) => {
        await odSearchPatientsPage.inputDOB().fill('01010000');
        await odSearchPatientsPage.btnSearch().click();
        await expect(odSearchPatientsPage.noScheduledResult()).toBeVisible();
        await expect(odSearchPatientsPage.noPaidResult()).toBeVisible();
    });
});