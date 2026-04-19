import { expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js';

    test.beforeEach(async ({ page, anesScheduledPage }) => {
        await login(page, 'default', 'service_provider');
        await anesScheduledPage.navigateTo();

    });
    test.fixme('View Pending cases', async ({ page,anesScheduledPage }) => {
        await expect(anesScheduledPage.table()).toBeVisible();
    });

    test.fixme('Export as CSV', async ({ page,anesScheduledPage }) => {
        const downloadPromise = page.waitForEvent('download');
        await anesScheduledPage.btnExport().click();
        const download = await downloadPromise;
        const filename = download.suggestedFilename();
        const filepath = downloadFolder[process.env.TARGET_ENV] + filename;
        await download.saveAs(filepath);
        expect(fs.existsSync(filepath)).toBeTruthy();
    });
    test.fixme('Filter Pending Cases', async ({ page, anesScheduledPage }) => {

        await anesScheduledPage.txtFilterInput().pressSequentially('jerde')

        await page.waitForTimeout(3000);

        var record1 = await anesScheduledPage.patientNameCellsByIndex(1).textContent();

        await expect(record1.toLowerCase()).toContain("jerde")


    });
    test.fixme('Table Headers Sort properly', async ({ page,anesScheduledPage }) => {

        var headers = await anesScheduledPage.tableHeaders().all();
        var index = 1
       for(var header of headers){
        
        if(index !== 3 && index !== 4 ){
            var cellValueBefore = await anesScheduledPage.tableCellByCellIndex(index).textContent();
            await page.waitForTimeout(500);
            await header.click();
            var cellValueAfter = await anesScheduledPage.tableCellByCellIndex(index).textContent();
    
            await expect(cellValueBefore).not.toEqual(cellValueAfter);
        };
        index++
    }
});

    test.fixme('Details: Patient info', async ({ page,anesScheduledPage }) => {
        await anesScheduledPage.firstDetailsLink().click();
        await expect(anesScheduledPage.patientSectionHeader()).toBeVisible();

    });
    test.fixme('Details: Ophthalmologist info', async ({ page,anesScheduledPage }) => {
        await anesScheduledPage.firstDetailsLink().click();
        await expect(anesScheduledPage.ophthalmologistSectionHeader()).toBeVisible();

    }); test.fixme('Details: Procedure info', async ({ page,anesScheduledPage }) => {
        await anesScheduledPage.firstDetailsLink().click();
        await expect(anesScheduledPage.procedureSectionHeader()).toBeVisible();

    }); test.fixme('Details: Fee info', async ({ page,anesScheduledPage }) => {
        await anesScheduledPage.firstDetailsLink().click();
        await expect(anesScheduledPage.feeSectionHeader()).toBeVisible();

    });
