import { expect } from '@playwright/test';
const fs = require('fs');

import { downloadFolder } from '../constants/constants.js';
import { test } from '../pages/baseFixture.js'
import exp from 'constants';

test.describe('Scheduled tests', () => {

    test.beforeEach(async ({ page, odScheduledPage }) => {
        await login(page, 'default', 'od');
        await odScheduledPage.navigateTo();
    });

    test.fixme('View Pending Cases', async ({ page, odScheduledPage }) => {
        await expect(odScheduledPage.scheduledTable()).toBeVisible();

    });
    test.fixme('Can download Pending Cases csv', async ({ page, odScheduledPage}) => {
        const downloadPromise = page.waitForEvent('download');
        await odScheduledPage.btnExportAsCSV().click();
        const download = await downloadPromise;
        const filename = download.suggestedFilename();
        const filepath = downloadFolder[process.env.TARGET_ENV] + filename;
        await download.saveAs(filepath);
        expect(fs.existsSync(filepath)).toBeTruthy();
    });
    test.fixme('Filter Pending Cases', async ({ page, odScheduledPage }) => {

        await odScheduledPage.txtFilterInput().pressSequentially('test')

        await page.waitForTimeout(3000);

        var record1 = await odScheduledPage.patientNameCellsByIndex(1).textContent();
        var record2 = await odScheduledPage.patientNameCellsByIndex(2).textContent();
        var record3 = await odScheduledPage.patientNameCellsByIndex(3).textContent();

        await expect(record1.toLowerCase()).toContain("test")
        await expect(record2.toLowerCase()).toContain("test")
        await expect(record3.toLowerCase()).toContain("test")


    });
    test.fixme('Table Headers Sort properly', async ({ page,odScheduledPage }) => {

        var headers = await odScheduledPage.namedHeaders().all();
        var index = 1
       for(var header of headers){
        
        if(index !== 3 && index !== 4 && index !== 6){
            var cellValueBefore = await odScheduledPage.tableCellByCellIndex(index).textContent();
            const responsePromise = page.waitForResponse("https://px.ads.linkedin.com/wa/")
      
            await header.click();
            var cellValueAfter = await odScheduledPage.tableCellByCellIndex(index).textContent();
    
            await expect(cellValueBefore).not.toEqual(cellValueAfter);
        };
        index++
    }


    });
});