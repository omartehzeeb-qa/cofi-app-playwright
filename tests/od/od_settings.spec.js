import {expect } from '@playwright/test';
import {test} from '../pages/baseFixture.js'

test.describe('Settings tests', () => {

    test.fixme('Tabs Available for Admin User', async ({ page, odSettingsPage}) => {
        await login(page, 'default', 'od');
        await odSettingsPage.navigateTo();
        await expect(odSettingsPage.pageHeader()).toBeVisible();
        await expect(odSettingsPage.practiceTab()).toBeVisible();
        await expect(odSettingsPage.bankDetailsTab()).toBeVisible();
        await expect(odSettingsPage.comanagingOptometristsTab()).toBeVisible();
        await expect(odSettingsPage.emailNotificationsTab()).toBeVisible();
    });

    test.fixme('Tabs Available for Staff User', async ({ page, odSettingsPage }) => {
        await login(page, 'staff', 'od');
        await odSettingsPage.navigateTo();
        await expect(odSettingsPage.pageHeader()).toBeVisible();
        await expect(odSettingsPage.practiceTab()).toBeVisible();
        await expect(odSettingsPage.bankDetailsTab()).toBeVisible();
        await expect(odSettingsPage.comanagingOptometristsTab()).toBeVisible();
        await expect(odSettingsPage.emailNotificationsTab()).toBeVisible();
    });
    test.fixme('Email notifications has proper columns', async ({ page, odSettingsPage }) => {
        await login(page, 'staff', 'od');
        await odSettingsPage.navigateTo();
        await odSettingsPage.emailNotificationsTab().click();
        const headers = await odSettingsPage.emailNotificationsTableHeaders().allInnerTexts();
        expect(headers[0]).toContain("Name");
        expect(headers[1]).toContain("Payment & Invoice Notifications");
        expect(headers[2]).toContain("Deposit Notifications");
        expect(headers[3]).toContain("Refund Notifications");


    });
    test.fixme('Email notifications toggle', async ({ page, odSettingsPage }) => {
        await login(page, 'staff', 'od');
        await odSettingsPage.navigateTo();
        await odSettingsPage.emailNotificationsTab().click();

        const responsePromise = odSettingsPage.responseNotification();
        await odSettingsPage.notificationToggleByIndex(1).click();
        const response = await responsePromise;
        await expect(response.status()).toBe(200);


    });
    test.fixme('Practice info is visible on practice tab', async ({ page, odSettingsPage }) => {
        await login(page, 'staff', 'od');
        await odSettingsPage.navigateTo();
        await odSettingsPage.practiceTab().click();
        await expect(odSettingsPage.practiceNameContainer()).toContainText("Ensign Eyecare")
    });
    test.fixme('Bank info is visible on Bank Details tab', async ({ page, odSettingsPage }) => {
        await login(page, 'staff', 'od');
        await odSettingsPage.navigateTo();
        await odSettingsPage.bankDetailsTab().click();
        await expect(odSettingsPage.bankDetailsContainer()).toContainText("Automated Bank Checking")
    });
});