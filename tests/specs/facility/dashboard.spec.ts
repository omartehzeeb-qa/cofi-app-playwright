import { test } from '@fixtures/facFixtures';

test.describe('Facility Dashboard tests', () => {

  test('View Scheduled Procedures button leads to unpaid invoice list', async ({ facDashboardPage }) => {
    await facDashboardPage.clickViewScheduledProcedures();
    await facDashboardPage.verifyScheduledNavigation();
  });

  test('Post Deposits leads to Deposit List', async ({ facDashboardPage }) => {
    await facDashboardPage.clickPostDeposits();
    await facDashboardPage.verifyDepositsNavigation();
  });
});