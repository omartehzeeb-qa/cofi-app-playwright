import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'


test.describe('Settings -> Email Notifications Tests', () => {
    test.beforeEach(async ({ page, omdSettingsPage }) => {
        await login(page, 'default', 'omd');
        await omdSettingsPage.navigateTo();
        await omdSettingsPage.tabEmailNotifications().click();
    });

    test('Email Notification Columns', async ({ page, omdSettingsPage }) => {
        await expect(omdSettingsPage.columnHeaderName()).toBeVisible();
        await expect(omdSettingsPage.columnHeaderPaymentNotifications()).toBeVisible();
        await expect(omdSettingsPage.columnHeaderDepositNotifications()).toBeVisible();
        await expect(omdSettingsPage.columnHeaderRefundNotifications()).toBeVisible();
        await expect(omdSettingsPage.columnHeaders(1)).toHaveText('Name');
        await expect(omdSettingsPage.columnHeaders(2)).toHaveText('Payment Notifications');
        await expect(omdSettingsPage.columnHeaders(3)).toHaveText('Deposit Notifications');
        await expect(omdSettingsPage.columnHeaders(4)).toHaveText('Refund Notifications');
     });

     test('One User Must Receive Notification', async ({ page, omdSettingsPage }) => {
        await expect(omdSettingsPage.columnHeaderName()).toBeVisible();
        await omdSettingsPage.checkboxEmailNotification('Automated Staff', 0).click();
        await expect(omdSettingsPage.txtEmailNotificationError()).toBeVisible();
        await omdSettingsPage.checkboxEmailNotification('Automated Staff', 1).click();
        await expect(omdSettingsPage.txtEmailNotificationError()).toBeVisible();
        await omdSettingsPage.checkboxEmailNotification('Automated Staff', 2).click();
        await expect(omdSettingsPage.txtEmailNotificationError()).toBeVisible();
     });
});