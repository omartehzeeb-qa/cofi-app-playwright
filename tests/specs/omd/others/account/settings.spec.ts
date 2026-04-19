import { test as omdTest } from '@fixtures/omdFixtures';
import { test as adminTest } from '@fixtures/adminFixtures';
import { expect, mergeTests } from '@playwright/test';
import { AUTH_STATES } from '@playwright-config';

const test = mergeTests(omdTest, adminTest);

test.describe('Omd settings tests', () => {

  test('Verify info on Business Details tab in Settings', async ({ omdDashboardPage, adminOmdPractices }) => {
    let omdPracticeDetails: string;

    await test.step('As an admin user select omd practice and get Omd practice details', async () => {
      await adminOmdPractices.selectOmdPracticeAccount();
      omdPracticeDetails = await adminOmdPractices.detailsPage.getOmdPracticeDetails();
    });

    await test.step('As an OMD user click on settings button and verify the details', async () => {
      await omdDashboardPage.clickSettingsBtn();
      const omdBusinessDetails = await omdDashboardPage.omdSettingsPage.getOmdBusinessDetails();
      expect(omdPracticeDetails).toContain(omdBusinessDetails);
    });
  });

  test('Verify available Surgeons Section on OMD Settings Page.', async ({ omdDashboardPage, adminOmdPractices }) => {
    let adminSurgeonDetails: string | object;

    await test.step('As an admin user select omd practice and get Omd surgeon details', async () => {
      await adminOmdPractices.selectOmdPracticeAccount();
      adminSurgeonDetails = await adminOmdPractices.peopleTab.getOmdSurgeonDetails();
    });

    await test.step('As an OMD user click on settings button and verify the surgeon details', async () => {
      await omdDashboardPage.clickSettingsBtn();
      const omdSurgeonDetails = await omdDashboardPage.omdSettingsPage.getSurgeonsTabInfo();
      expect(omdSurgeonDetails).toEqual(adminSurgeonDetails);
    });
  });

  test('Verify Bank Details on OMD settings tab', async ({ omdDashboardPage, adminOmdPractices }) => {
      let adminAchInfo: { bankName: string, accountType: string, accountNumber: string, routingNumber: string };

      await test.step('As an admin user select omd practice and get Omd ACH info', async () => {
        await adminOmdPractices.selectOmdPracticeAccount();
        adminAchInfo = await adminOmdPractices.achInfoTab.getOmdAchInfo();
      });

      await test.step('As an OMD user click on settings button and verify the bank details', async () => {
        await omdDashboardPage.clickSettingsBtn();
        const omdBankDetails = await omdDashboardPage.omdSettingsPage.getBankDetails();
        expect(omdBankDetails.bankNameType).toEqual(adminAchInfo.bankName + ' ' + adminAchInfo.accountType);
        expect(omdBankDetails.accountNumber).toEqual(adminAchInfo.accountNumber);
        expect(omdBankDetails.routingNumber).toEqual(adminAchInfo.routingNumber);
      });
  });

  test('Should update invoice type and required fields settings', async ({ omdDashboardPage }) => {
      await omdDashboardPage.omdSettingsPage.goToCutomSettingsTab('reqInvFields');
      await omdDashboardPage.omdSettingsPage.setRequiredFields(true);
      await omdDashboardPage.omdSettingsPage.setRequiredFields(false);
      await omdDashboardPage.omdSettingsPage.verifyUpdateSetteings();
  });
  
});

  test.describe('MN Care Tax Tests', () => {
  test.use({ storageStatePath: AUTH_STATES.omdNew });
  test('Should update MN Care Tax Toggle on/off and verify enabled on date', async ({ omdDashboardPage }) => {
    await omdDashboardPage.omdSettingsPage.goToCutomSettingsTab('mnCareTax');
    await omdDashboardPage.omdSettingsPage.verifyMnCareTaxToggle();
    
  });
  
});