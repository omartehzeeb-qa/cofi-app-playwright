import { expect } from '@playwright/test';
import { test } from './pages/baseFixture.js';

test.fixme('General App Tests', () => {

    test('OMD Tabs Load', async ({ omdDashboardPage}) => {
      await omdDashboardPage.page.getByRole('link', { name: ' Unpaid Invoices' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Unpaid Invoices' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: ' Pending Financings' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Pending Financings' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: ' Paid Invoices' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Payments' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: ' Deposits' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Deposits' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: ' Optometrists' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Co-Managing ODs' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: ' ASCs / Hospitals' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'ASCs / Hospitals' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: ' Anesthesia' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Anesthesiology Practices' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: 'Reports' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Summary Reports' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: 'Procedures' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Procedures' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: 'Users' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Users' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: 'Settings' }).click();
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Settings' })).toBeVisible();
      await omdDashboardPage.page.getByRole('link', { name: 'Support' }).click({ force: true });
      await expect(omdDashboardPage.page.getByRole('heading', { name: 'Support' })).toBeVisible();
    });
  
    test('OD Tabs Load', async ({ odDashboardPage }) => {
      await odDashboardPage.page.getByRole('link', { name: ' Scheduled' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Scheduled (Unpaid)' })).toBeVisible();
      await odDashboardPage.page.getByRole('link', { name: ' Payments' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Payments' })).toBeVisible();
      await odDashboardPage.page.getByRole('link', { name: ' Deposits' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Deposits' })).toBeVisible();
      await odDashboardPage.page.getByRole('link', { name: ' Search Patients' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Search Patients' })).toBeVisible();
      await odDashboardPage.page.getByRole('link', { name: ' Ophthalmologists' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Ophthalmologists' })).toBeVisible();
      await odDashboardPage.page.getByRole('link', { name: ' Users' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Users' })).toBeVisible();
      await odDashboardPage.page.getByRole('link', { name: ' Settings' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Account Settings' })).toBeVisible();
      await odDashboardPage.page.getByRole('link', { name: ' Support' }).click();
      await expect(odDashboardPage.page.getByRole('heading', { name: 'Support' })).toBeVisible();
    });
  
    test('ASC Tabs Load', async ({ ascDashboardPage }) => {
      await ascDashboardPage.page.getByRole('link', { name: ' Scheduled' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Scheduled (Unpaid)' })).toBeVisible();
      await ascDashboardPage.page.getByRole('link', { name: ' Payments' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Payments' })).toBeVisible();
      await ascDashboardPage.page.getByRole('link', { name: ' Deposits' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Deposits' })).toBeVisible();
      await ascDashboardPage.page.getByRole('link', { name: ' Search Patients' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Search Patients' })).toBeVisible();
      await ascDashboardPage.page.getByRole('link', { name: ' Ophthalmologists' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Ophthalmologists' })).toBeVisible();
      await ascDashboardPage.page.getByRole('link', { name: ' Users' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Users' })).toBeVisible();
      await ascDashboardPage.page.getByRole('link', { name: ' Settings' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Account Settings' })).toBeVisible();
      await ascDashboardPage.page.getByRole('link', { name: ' Support' }).click();
      await expect(ascDashboardPage.page.getByRole('heading', { name: 'Support' })).toBeVisible();
    });
  
    test('Anes Tabs Load', async ({ anesDashboardPage }) => {
      await anesDashboardPage.page.getByRole('link', { name: 'Scheduled' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Scheduled (Unpaid)' })).toBeVisible();
      await anesDashboardPage.page.getByRole('link', { name: 'Payments' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Payments' })).toBeVisible();
      await anesDashboardPage.page.getByRole('link', { name: 'Deposits' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Deposits' })).toBeVisible();
      await anesDashboardPage.page.getByRole('link', { name: 'Search Patients' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Search Patients' })).toBeVisible();
      await anesDashboardPage.page.getByRole('link', { name: 'Ophthalmologists' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Ophthalmologists' })).toBeVisible();
      await anesDashboardPage.page.getByRole('link', { name: 'Users' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Users' })).toBeVisible();
      await anesDashboardPage.page.getByRole('link', { name: 'Settings' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Account Settings' })).toBeVisible();
      await anesDashboardPage.page.getByRole('link', { name: 'Support' }).click();
      await expect(anesDashboardPage.page.getByRole('heading', { name: 'Support' })).toBeVisible();
    });

    test('Corporate Tabs Load', async ({ corpPage }) => {
        await corpPage.page.getByRole('link', { name: 'Daily' }).click();
        await expect(corpPage.page.getByRole('heading', { name: 'Daily Payment and Deposit Reports' })).toBeVisible();
        await corpPage.page.getByRole('link', { name: 'Monthly' }).click();
        await expect(corpPage.page.getByRole('heading', { name: 'Monthly Payment and Deposit Reports' })).toBeVisible();
        await corpPage.page.getByRole('link', { name: 'Users' }).click();
        await expect(corpPage.page.getByRole('heading', { name: 'Users' })).toBeVisible();
        await corpPage.page.getByRole('link', { name: 'Affiliates' }).click();
        await expect(corpPage.page.getByRole('heading', { name: 'Affiliates' })).toBeVisible();
        await corpPage.page.getByRole('link', { name: 'Partners' }).click();
        await expect(corpPage.page.getByRole('heading', { name: 'Partners' })).toBeVisible();
        await corpPage.page.getByRole('link', { name: 'Support' }).click();
        await expect(corpPage.page.getByRole('heading', { name: 'Support' })).toBeVisible();
      });
  });