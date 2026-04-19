import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

    test.beforeEach(async ({ page, adminCorporationsPage }) => {
        test.skip(process.env.TARGET_ENV !== 'qa', 'Admin tests are only available in QA Environment');
        await login(page, 'admin', 'omd');
        await adminCorporationsPage.navigateTo()
    });

    test.fixme('Can Filter Corps', async ({ page, adminCorporationsPage}) => {
        await adminCorporationsPage.txtFilter().fill("Automated Corporate Test");
        await page.keyboard.press("Enter");
        await page.waitForLoadState("networkidle");
        await expect(adminCorporationsPage.lnkByName("Automated Corporate Test")).toBeVisible();
      });

      test.fixme('Can Edit Corps', async ({ page, adminCorporationsPage}) => {
        const address = crypto.randomUUID().toString().replace(/-/,'');
        await adminCorporationsPage.txtFilter().fill("Automated Corporate Test");
        await adminCorporationsPage.lnkByName("Automated Corporate Test").click();
        await adminCorporationsPage.btnEdit().click();
        await adminCorporationsPage.txtAddress2().fill(address);
        await adminCorporationsPage.btnSave().click();
        await adminCorporationsPage.btnEdit().click();
        await expect(adminCorporationsPage.txtAddress2()).toHaveValue(address);
      });

      test.fixme('Table Headers Sort properly', async ({ page,adminCorporationsPage }) => {
        for(const headerTxt of adminCorporationsPage.columnHeaders) {
            await adminCorporationsPage.columnHeaderByText(headerTxt).click();
            await expect(adminCorporationsPage.columnHeaderByText(headerTxt)).toHaveClass(/sorting_asc/);
            const cellValueBefore = await adminCorporationsPage.tableCellByCellIndex(1).textContent();
            await adminCorporationsPage.columnHeaderByText(headerTxt).click();
            await expect(adminCorporationsPage.columnHeaderByText(headerTxt)).toHaveClass(/sorting_desc/);
            const cellValueAfter = await adminCorporationsPage.tableCellByCellIndex(1).textContent();
            expect(cellValueBefore).not.toEqual(cellValueAfter);
        }
    });