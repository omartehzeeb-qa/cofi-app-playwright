import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

test.describe('Dashboard tests', () => {

  test.fixme('View Scheduled Procedures button leads to unpaid invoice list', async ({ ascDashboardPage }) => {
    await ascDashboardPage.btnViewScheduled().click();
    await expect(ascDashboardPage.page).toHaveURL('/asc/cases/active');
  });

  test.fixme('Post Deposits leads to Deposit List', async ({ ascDashboardPage }) => {
    await ascDashboardPage.btnPostDeposits().click();
    await expect(ascDashboardPage.page).toHaveURL('/asc/deposits');
  });
});