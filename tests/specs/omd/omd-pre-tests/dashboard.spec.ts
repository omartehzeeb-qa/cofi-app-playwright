import { test as omd } from '@fixtures/omdFixtures';
import { test as admin } from '@fixtures/adminFixtures';
import { expect, mergeTests } from '@playwright/test';
import { invoiceInfo } from '@constants/constants';
import { AUTH_STATES } from '@playwright-config';

const test = mergeTests(omd, admin);

test.describe('Omd Dashboard tests', () => {
  test.use({ storageStatePath: AUTH_STATES.omdNew });
  test('Verify set up a new invoice card', async ({ omdDashboardPage }) => {
    await omdDashboardPage.clickSetUpNewInvoice();
    await omdDashboardPage.verifyNewInvNavigation();
  });

  test('Verify process payments leads to Unpaid List', async ({ omdDashboardPage }) => {
    await omdDashboardPage.clickProcessPayments();
    await omdDashboardPage.verifyUnpaidNavigation();
  });

  test('Verify post deposits leads to Deposit List', async ({ omdDashboardPage }) => {
    await omdDashboardPage.clickPostDeposits();
    await omdDashboardPage.verifyDepositsNavigation();
  });

  test('Fee lookup: Search for non existant provider and verify results', async ({ omdDashboardPage, adminOmdPractices }) => {
    await test.step('As an admin verify omd partnered with OD', async () => {
      await adminOmdPractices.selectnewbbOmdPracticeAccount();
      await adminOmdPractices.partnersTab.goToPartnersTab();
      await adminOmdPractices.partnersTab.activatePartner('od');
    });

    await test.step('As an OMD user search for non existant provider', async () => {
      await omdDashboardPage.page.reload({ waitUntil: 'domcontentloaded' });
      await omdDashboardPage.searchProvider('a1@');
      await expect(omdDashboardPage.noResultsMessage).toContainText('No results matched');
    });
  });

  test('Fee lookup: Search for existant provider, select the results and verify redirection', async ({ omdDashboardPage, adminOmdPractices }) => {
    await test.step('As an admin verify omd partnered with OD', async () => {
      await adminOmdPractices.selectnewbbOmdPracticeAccount();
      await adminOmdPractices.partnersTab.goToPartnersTab();
      await adminOmdPractices.partnersTab.activatePartner('od');
    });

    await test.step('As an OMD user search for existant provider', async () => {
      await omdDashboardPage.page.reload({ waitUntil: 'domcontentloaded' });
      await omdDashboardPage.searchProvider(invoiceInfo.coManagingOD);
      await omdDashboardPage.page.getByText(invoiceInfo.coManagingOD).click();
      await omdDashboardPage.page.waitForURL(/.*fee_lookup/);
      await expect(omdDashboardPage.quickLookupHeading).toBeVisible();
    });
  });

  test('Clicking on Procedure link from side bar should navigate to Procedure Screen', async ({ omdDashboardPage }) => {
    await omdDashboardPage.goToProcedures();
    await omdDashboardPage.verifyProcedureNavigation();
  })

});