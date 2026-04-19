import { test } from '@fixtures/omdFixtures';
import { proceduresInfo } from '@constants/constants';
import { expect } from '@playwright/test';

test.describe('Omd Procedures tests', () => {

    test('Should allow OMD to successfully create and archive a procedure', async ({ omdDashboardPage }) => {
        
        await test.step('Should create a procedure', async () => {
            await omdDashboardPage.omdProceduresPage.goToNewProcedurePage();
            await omdDashboardPage.omdProceduresPage.fillProcedureInfo(proceduresInfo.procedureName);
            await omdDashboardPage.omdProceduresPage.verifyProcedureCreation(proceduresInfo.procedureName);
        });
      
        await test.step('Should archive a procedure', async () => {
            await omdDashboardPage.omdProceduresPage.archiveProcedure();
            await expect(omdDashboardPage.omdProceduresPage.archivedProcedureBanner).toBeVisible();
        });
        
    });
});
