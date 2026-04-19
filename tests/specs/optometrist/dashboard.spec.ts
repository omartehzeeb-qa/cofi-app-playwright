import { test } from '@fixtures/optometristFixtures';

test.describe('Optometrist Dashboard tests', () => {

  test('View Scheduled Procedures button leads to unpaid invoice list', async ({ optometristDashboardPage }) => {
    await optometristDashboardPage.clickViewScheduledPatients();
    await optometristDashboardPage.verifyScheduledNavigation();
  });

  test('View Payments leads to payment list', async ({ optometristDashboardPage }) => {
    await optometristDashboardPage.clickViewPayments();
    await optometristDashboardPage.verifyPaymentsNavigation();
  });

  test('Post Deposits leads to Deposit List', async ({ optometristDashboardPage }) => {
    await optometristDashboardPage.clickPostDeposits();
    await optometristDashboardPage.verifyDepositsNavigation();
  });


});