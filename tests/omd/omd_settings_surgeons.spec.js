import { expect } from '@playwright/test';
import { test } from '../pages/baseFixture.js'

import { testAccounts } from '../constants/creds.js';


test.describe('Settings -> Surgeons Tests', () => {
    test.beforeEach(async ({ page, omdSettingsPage }) => {
        await login(page, 'default', 'omd');
        await omdSettingsPage.navigateTo();
        await omdSettingsPage.tabSurgeons().click();
    });

    test('Page Header is Correct', async ({ page, omdSettingsPage }) => {
        await expect(omdSettingsPage.pageHeader()).toBeVisible();
        await expect(omdSettingsPage.surgeonHeader()).toBeVisible();
    });

    test('Can Toggle Surgeon Active', async ({ page, omdSettingsPage }) => {
        const name = 'Surgeon Activate Test';
        await expect(omdSettingsPage.surgeonToggleActive(name)).toBeVisible();
        await omdSettingsPage.surgeonToggleActive(name).click();
        await expect(omdSettingsPage.txtSurgeonDeactivate(name)).toBeVisible();
        await omdSettingsPage.btnSurgeonToggleCancel().click();
        await omdSettingsPage.surgeonToggleActive(name).click();
        await omdSettingsPage.btnConfirm().click();
        await expect(omdSettingsPage.surgeonToggleModalHeader()).not.toBeVisible();
        await page.reload();
        await expect(omdSettingsPage.surgeonToggleInactive(name)).toBeVisible();
        await omdSettingsPage.surgeonToggleInactive(name).click();
        await expect(omdSettingsPage.txtSurgeonActivate(name)).toBeVisible();
        await omdSettingsPage.btnConfirm().click();
        await expect(omdSettingsPage.surgeonToggleModalHeader()).not.toBeVisible();
        await page.reload();
        await expect(omdSettingsPage.surgeonToggleActive(name)).toBeVisible();
     });

     test('Can Edit Surgeon', async ({ page, omdSettingsPage }) => {
        const name = 'Surgeon Automated Edit Test';
        const phone = '(555) 555-5555';
        const newPhone = '(444) 555-4444';
        await expect(omdSettingsPage.txtSurgeonPhone(name, phone)).toBeVisible();
        await omdSettingsPage.btnSurgeonEdit(name).click();
        await expect(omdSettingsPage.inputFirstName()).toBeVisible();
        await expect(omdSettingsPage.inputLastName()).toBeVisible();
        await expect(omdSettingsPage.inputPhone()).toBeVisible();
        await expect(omdSettingsPage.inputEmail()).toBeVisible();
        await omdSettingsPage.inputPhone().fill('4445554444');
        await omdSettingsPage.btnSurgeonEditSave().click();
        await expect(omdSettingsPage.txtSurgeonPhone(name, newPhone)).toBeVisible();
        await omdSettingsPage.btnSurgeonEdit(name).click();
        await expect(omdSettingsPage.inputFirstName()).toBeVisible();
        await omdSettingsPage.inputPhone().fill('5555555555');
        await omdSettingsPage.btnSurgeonEditSave().click();
        await expect(omdSettingsPage.txtSurgeonPhone(name, phone)).toBeVisible();
     });

     test('Surgeon Required Fields', async ({ page, omdSettingsPage }) => {
        const name = 'Surgeon Automated Edit Test';
        await omdSettingsPage.btnSurgeonEdit(name).click();
        await expect(omdSettingsPage.inputFirstName()).toBeVisible();
        await expect(omdSettingsPage.inputLastName()).toBeVisible();
        await expect(omdSettingsPage.inputPhone()).toBeVisible();
        await expect(omdSettingsPage.inputEmail()).toBeVisible();
        await omdSettingsPage.inputPhone().fill('');
        await omdSettingsPage.inputEmail().fill('');
        await omdSettingsPage.inputFirstName().fill('');
        await omdSettingsPage.inputLastName().fill('');
        await omdSettingsPage.btnSurgeonEditSave().click();
        await expect(omdSettingsPage.txtSurgeonEditFirstNameError()).toBeVisible();
        await expect(omdSettingsPage.txtSurgeonEditLastNameError()).toBeVisible();
     });
});