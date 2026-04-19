import {expect } from '@playwright/test';
const fs = require('fs');
import {test} from '../pages/baseFixture.js'

import { downloadFolder } from '../constants/constants.js';

test.describe('Partners Tests', () => {

    test.beforeEach(async ({ page, corpPartnersPage }) => {
        await login(page, 'default', 'corp');
        await corpPartnersPage.navigateTo();
    });

    test.fixme('Export as CSV', async ({ page,corpPartnersPage }) => {
        const downloadPromise = page.waitForEvent('download');
        await corpPartnersPage.exportLink().click();
        const download = await downloadPromise;
        const filename = download.suggestedFilename();
        const filepath = downloadFolder[process.env.TARGET_ENV] + filename;
        await download.saveAs(filepath);
        expect(fs.existsSync(filepath)).toBeTruthy();
    });

    test.fixme('Table has correct headers', async ({ page,corpPartnersPage }) => {
        await expect(corpPartnersPage.columnHeaders(1)).toHaveText('Partner');
        await expect(corpPartnersPage.columnHeaders(2)).toHaveText('Type');
        await expect(corpPartnersPage.columnHeaders(3)).toHaveText('Market');
        await expect(corpPartnersPage.columnHeaders(4)).toHaveText('Affiliate');
    });

    test.fixme('Page has correct header', async ({ page,corpPartnersPage }) => {
        await expect(corpPartnersPage.pageHeader()).toBeVisible();
    });
});