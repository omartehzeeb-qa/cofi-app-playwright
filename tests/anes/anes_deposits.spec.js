import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js';

import exp from 'constants';

    test.beforeEach(async ({ page, anesDepositsPage }) => {
        await login(page, 'default', 'role', 'service_provider');
        await anesDepositsPage.navigateTo();

    });
    test.fixme('View Deposits', async ({ page,anesDepositsPage }) => {
        await expect(anesDepositsPage.table()).toBeVisible();
    });

    test.fixme('Export as Monthly statement', async ({ page,anesDepositsPage }) => {
        await anesDepositsPage.btnViewMonthlyStatements().click();
        const downloadPromise = page.waitForEvent('download');
        await anesDepositsPage.btnFirstDownload().click();
        const download = await downloadPromise;
        const filename = download.suggestedFilename();
        const filepath = downloadFolder[process.env.TARGET_ENV] + filename;
        await download.saveAs(filepath);
        expect(fs.existsSync(filepath)).toBeTruthy();
    });
    test.fixme('Filter Table', async ({ page, anesDepositsPage }) => {
        await anesDepositsPage.txtFilterInput().pressSequentially('321')

        await page.waitForTimeout(3000);

        var record1 = await anesDepositsPage.transactionIdCellByIndex(1).textContent();

        await expect(record1).toContain("321")


    });
    test.fixme('Table Headers are correct', async ({ page,anesDepositsPage }) => {
        var headers = await anesDepositsPage.tableHeaders().allInnerTexts();
        expect(headers[0]).toContain("Deposit Date");
        expect(headers[1]).toContain("Amount");
        expect(headers[2]).toContain("Transaction ID");
        expect(headers[3]).toContain("Invoices");
        expect(headers[4]).toContain("Marked as Posted");
    });

    test.fixme('Table Headers Sort properly', async ({ page,anesDepositsPage }) => {
        var headers = await anesDepositsPage.tableHeaders().all();
        var index = 1
       for(var header of headers){
        
            if(index == 5){
                header.click();
            }
            var cellValueBefore = await anesDepositsPage.tableCellByCellIndex(index).textContent();
            await page.waitForTimeout(500);
            await header.click();
            var cellValueAfter = await anesDepositsPage.tableCellByCellIndex(index).textContent();
    
            await expect(cellValueBefore).not.toEqual(cellValueAfter);
        index++
    }
});
test.fixme('View Deposit Details', async ({ page,anesDepositsPage }) => {
    await anesDepositsPage.transactionIdLinkCellByIndex(1).click();
    await expect(anesDepositsPage.depositDetailsHeader()).toBeVisible();
});
test.fixme('View Invoice', async ({ page,anesDepositsPage,anesPaymentsPage }) => {
    await anesDepositsPage.transactionIdLinkCellByIndex(1).click();
    await anesDepositsPage.lnkInvoiceByIndex(1).click();

    await expect(anesPaymentsPage.patientSectionHeader()).toBeVisible();
});
test.fixme('Deposit Details Table Headers are correct', async ({ page,anesDepositsPage }) => {
    await anesDepositsPage.transactionIdLinkCellByIndex(1).click();
    await page.waitForTimeout(500);

    var headers = await anesDepositsPage.depositDetailsTableHeaders().allInnerTexts();
    expect(headers[0]).toContain("Invoice #");
    expect(headers[1]).toContain("Patient Name");
    expect(headers[2]).toContain("Patient Paid");
    expect(headers[3]).toContain("Type");
    expect(headers[4]).toContain("Gross Amount");
    expect(headers[5]).toContain("Fees");
    expect(headers[6]).toContain("Net Amount");
    expect(headers[7]).toContain("Posted");



});
test.fixme('Back Button Works', async ({ page,anesDepositsPage }) => {
    await anesDepositsPage.transactionIdLinkCellByIndex(1).click();
    await page.waitForTimeout(500);
    await anesDepositsPage.btnBackToDeposits().click();
    await expect(anesDepositsPage.table()).toBeVisible();
});
