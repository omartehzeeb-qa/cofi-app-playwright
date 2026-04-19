import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('General Admin tests', () => {

    test.beforeEach(async ({ page }) => {
        test.skip(process.env.TARGET_ENV !== 'qa', 'Admin tests are only available in QA Environment');
        await login(page, 'admin');
    });

    test.fixme('Admin Tabs Load', async ({ page, adminDashboardPage, adminTransactionsPage, adminDepositsPage, adminACHsPage, adminReportsPage,
        adminOMDPracticesPage, adminODPracticesPage, adminFacilitiesPage, adminAnesthesiaPage, adminCorporationsPage,
        adminUsersDoctorsPage, adminCoFiUsersPage, adminAnnouncementsPage, adminBlueSnapPage, adminFinancingMerchantsPage
     }) => {
        await expect(adminDashboardPage.txtCoFi()).toBeVisible();
        await adminTransactionsPage.navigateTo();
        await expect(adminTransactionsPage.heading()).toBeVisible();
        await adminDepositsPage.navigateTo();
        await expect(adminDepositsPage.heading()).toBeVisible();
        await adminACHsPage.navigateTo();
        await expect(adminACHsPage.heading()).toBeVisible();
        await adminReportsPage.navigateTo();
        await expect(adminReportsPage.heading()).toBeVisible();
        await adminOMDPracticesPage.navigateTo();
        await expect(adminOMDPracticesPage.heading()).toBeVisible();
        await adminODPracticesPage.navigateTo();
        await expect(adminODPracticesPage.heading()).toBeVisible();
        await adminFacilitiesPage.navigateTo();
        await expect(adminFacilitiesPage.heading()).toBeVisible();
        await adminAnesthesiaPage.navigateTo();
        await expect(adminAnesthesiaPage.heading()).toBeVisible();
        await adminCorporationsPage.navigateTo();
        await expect(adminCorporationsPage.heading()).toBeVisible();
        await adminUsersDoctorsPage.navigateTo();
        await expect(adminUsersDoctorsPage.heading()).toBeVisible();
        await adminCoFiUsersPage.navigateTo();
        await expect(adminCoFiUsersPage.heading()).toBeVisible();
        await adminAnnouncementsPage.navigateTo();
        await expect(adminAnnouncementsPage.heading()).toBeVisible();
        await adminBlueSnapPage.navigateTo();
        await expect(adminBlueSnapPage.heading()).toBeVisible();
        await adminFinancingMerchantsPage.navigateTo();
        await expect(adminFinancingMerchantsPage.heading()).toBeVisible();
      });
});