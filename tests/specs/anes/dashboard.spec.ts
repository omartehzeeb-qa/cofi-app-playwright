import { test } from '@fixtures/anesFixtures';

test.describe('Anesthesia Dashboard tests', () => {

  test('View Scheduled Procedures button leads to unpaid invoice list', async ({ anesDashboardPage }) => {
    await anesDashboardPage.clickViewScheduledProcedures();
    await anesDashboardPage.verifyScheduledNavigation();
  });

  test('Post Deposits leads to Deposit List', async ({ anesDashboardPage }) => {
    await anesDashboardPage.clickPostDeposits();
    await anesDashboardPage.verifyDepositsNavigation();
  });
});