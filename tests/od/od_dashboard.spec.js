import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Dashboard tests', () => {

  test.fixme('View Scheduled Cases button leads to unpaid invoice list', async ({ page, odDashboardPage }) => {
    await odDashboardPage.btnViewScheduledPatients().click();
    await expect(page).toHaveURL('/od/cases/active');
  });

  test.fixme('Post Deposits leads to Deposit List', async ({ page, odDashboardPage }) => {
    await odDashboardPage.btnPostDeposits().click();
    await expect(page).toHaveURL('/od/deposits');
  });
});