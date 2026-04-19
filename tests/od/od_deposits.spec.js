import { expect } from '@playwright/test';
const fs = require('fs');

import { downloadFolder } from '../constants/constants.js';
import { test } from '../pages/baseFixture.js'
import exp from 'constants';

test.describe('Deposits tests', () => {

    test.beforeEach(async ({ page, odDepositsPage }) => {
        await login(page, 'default', 'od');
        await odDepositsPage.navigateTo();
    });

    test.fixme('Deposits Are visble', async ({ page, odDepositsPage }) => {
        await expect(odDepositsPage.lnkDepositRecordByIndex(1)).toBeVisible();
    });
    test.fixme('Can Mark as posted', async ({ page, odDepositsPage }) => {
        await odDepositsPage.lnkDepositRecordByIndex(1).click();

        const responsePromise = odDepositsPage.responsePost();
        await odDepositsPage.btnFirstPost().click()
        const response = await responsePromise;
        await expect(response.status()).toBe(200);
    });
    test.fixme('Can download monthly report csv', async ({ page, odDepositsPage}) => {
        await odDepositsPage.btnMonthlyReports().click();
        const downloadPromise = page.waitForEvent('download');
        await odDepositsPage.btnFirstDownload().click();
        const download = await downloadPromise;
        const filename = download.suggestedFilename();
        const filepath = downloadFolder[process.env.TARGET_ENV] + filename;
        await download.saveAs(filepath);
        expect(fs.existsSync(filepath)).toBeTruthy();
    });
    test.fixme('Has Proper Table Headers ', async ({ page,odDepositsPage }) => {

        var tabs = await odDepositsPage.namedHeaders().allInnerTexts()

        expect(tabs[0]).toContain("Deposit Date");
        expect(tabs[1]).toContain("Amount");
        expect(tabs[2]).toContain("Transaction ID");
        expect(tabs[3]).toContain("Invoices");
        expect(tabs[4]).toContain("Marked as Posted");


    });
    test.fixme('Filter Deposits', async ({ page, odDepositsPage }) => {

        await odDepositsPage.txtFilterInput().pressSequentially('2024')

        await page.waitForTimeout(3000);

        var record1 = await odDepositsPage.IdCellByCellIndex(1).textContent();
        var record2 = await odDepositsPage.IdCellByCellIndex(2).textContent();
        var record3 = await odDepositsPage.IdCellByCellIndex(3).textContent();

        await expect(record1.toLowerCase()).toContain("2024")
        await expect(record2.toLowerCase()).toContain("2024")
        await expect(record3.toLowerCase()).toContain("2024")


    });
    test.fixme('Table Headers Sort properly', async ({ page,odDepositsPage }) => {

        var headers = await odDepositsPage.namedHeaders().all();
        var index = 1
       for(var header of headers){
        
            var cellValueBefore = await odDepositsPage.IdCellByCellIndex(1).textContent();
            await page.waitForTimeout(1000);
            await header.click();
            if(index == 4){
            await header.click();
            }
            var cellValueAfter = await odDepositsPage.IdCellByCellIndex(1).textContent();
    
            await expect(cellValueBefore).not.toEqual(cellValueAfter);
        index++
    }


    });
});