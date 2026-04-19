import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js';

    test.beforeEach(async ({ page, anesPaymentsPage }) => {
        await login(page, 'default', 'service_provider');
        await anesPaymentsPage.navigateTo();

    });
    test.fixme('View Payments', async ({ page,anesPaymentsPage }) => {
        await expect(anesPaymentsPage.table()).toBeVisible();
    });

    test.fixme('Export as CSV', async ({ page,anesPaymentsPage }) => {
        const downloadPromise = page.waitForEvent('download');
        await anesPaymentsPage.btnExport().click();
        const download = await downloadPromise;
        const filename = download.suggestedFilename();
        const filepath = downloadFolder[process.env.TARGET_ENV] + filename;
        await download.saveAs(filepath);
        expect(fs.existsSync(filepath)).toBeTruthy();
    });
    test.fixme('Filter Table', async ({ page, anesPaymentsPage }) => {
        await anesPaymentsPage.btnArchived().click();
        await page.waitForTimeout(3000);
        await anesPaymentsPage.txtFilterInput().pressSequentially('beier')

        await page.waitForTimeout(3000);

        var record1 = await anesPaymentsPage.patientNameCellsByIndex(1).textContent();

        await expect(record1.toLowerCase()).toContain("beier")


    });
    test.fixme('Table Headers are correct', async ({ page,anesPaymentsPage }) => {
        await anesPaymentsPage.btnArchived().click();
        await page.waitForTimeout(3000);
        var headers = await anesPaymentsPage.tableHeaders().allInnerTexts();
        expect(headers[0]).toContain("Code");
        expect(headers[1]).toContain("Status");
        expect(headers[2]).toContain("Patient");
        expect(headers[3]).toContain("DOB");
        expect(headers[4]).toContain("Surgery Date");
        expect(headers[5]).toContain("Ophthalmologist");
    });

    test.fixme('Table Headers Sort properly', async ({ page,anesPaymentsPage }) => {
        await anesPaymentsPage.btnArchived().click();
        await page.waitForTimeout(3000);

        var headers = await anesPaymentsPage.tableHeaders().all();
        var index = 1
       for(var header of headers){
        
        if(index !== 6 && index !== 2 && index !== 4){
            if(index == 5){
                header.click();
            }
            var cellValueBefore = await anesPaymentsPage.tableCellByCellIndex(index).textContent();
            await page.waitForTimeout(500);
            await header.click();
            var cellValueAfter = await anesPaymentsPage.tableCellByCellIndex(index).textContent();
    
            await expect(cellValueBefore).not.toEqual(cellValueAfter);
        };
        index++
    }
});
