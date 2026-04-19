import { test as omdTest } from '@fixtures/omdFixtures';
import { test as adminTest } from '@fixtures/adminFixtures';
import { expect, mergeTests } from '@playwright/test';
import { type ActiveODDetails } from '@pages/omd/omd-optometrists-page';
import { SuspendedODDetails, type ODDetails } from '@pages/admin/Omd-Practices/tabs/partners';
import { odHeaders } from '@constants/constants';
import { AUTH_STATES } from '@playwright-config';

const test = mergeTests(omdTest, adminTest);

test.describe('Omd Optometrists tests', () => {
  test.use({ storageStatePath: AUTH_STATES.omdNew });
  test('Should search for an OD and verify active optometrist details display correctly', async ({ omdDashboardPage, adminOmdPractices }) => {
    const adminActiveOptDetails = await test.step('As an admin user, get Active Optometrist Details', async () => {
      await adminOmdPractices.selectnewbbOmdPracticeAccount();
      await adminOmdPractices.partnersTab.goToPartnersTab();
      await adminOmdPractices.partnersTab.activatePartner('od');
      return await adminOmdPractices.partnersTab.getOptometristsDetailsFromAdmin('active') as ODDetails;
    });
  
    await test.step('As an OMD user click on Optometrists tab and Search for an Active OD', async () => {
      await omdDashboardPage.goToOptometrists();
      await omdDashboardPage.omdOptometristPage.filterODsByName(adminActiveOptDetails.odName);
    });
  
    await test.step('As an OMD verify the active od details are displaying correctly', async () => {
      const omdOds = await omdDashboardPage.omdOptometristPage.getActiveODsFromOMD();
      const omdOd = omdOds.find(od => od.odName === adminActiveOptDetails.odName);
      expect(omdOd.odName).toBe(adminActiveOptDetails.odName);
      expect(omdOd.address).toBe(adminActiveOptDetails.address);
      expect(omdOd.practiceName).toContain(adminActiveOptDetails.practiceName);
  
      const normalizeBoolean = (val: string | boolean) => 
        typeof val === 'string' ? val.toLowerCase() === 'yes' : val;
      
      expect(normalizeBoolean(omdOd.carecredit)).toBe(normalizeBoolean(adminActiveOptDetails.carecredit));
      expect(normalizeBoolean(omdOd.alphaeon)).toBe(normalizeBoolean(adminActiveOptDetails.alphaeon));
    });
  });

  test('Should search for OD and verify paused Optometrist details display correctly', async ({ omdDashboardPage, adminOmdPractices }) => {

    const adminPausedOptDetails = await test.step('As an admin user, get Paused Optometrist Details', async () => {
      await adminOmdPractices.selectnewbbOmdPracticeAccount();
      await adminOmdPractices.partnersTab.goToPartnersTab();
      await adminOmdPractices.partnersTab.activatePartner('od');
      return  await adminOmdPractices.partnersTab.getOptometristsDetailsFromAdmin('pause') as SuspendedODDetails;
    });
  
    await test.step('As an OMD user click on Optometrists tab and sort by Name', async () => {
      await omdDashboardPage.goToOptometrists();
      await omdDashboardPage.omdOptometristPage.goToPausedOdTab();
      await omdDashboardPage.omdOptometristPage.sortODsByName('Name');
      await omdDashboardPage.omdOptometristPage.page.getByRole('gridcell', { name: adminPausedOptDetails.odName }).waitFor();
    });
  
    await test.step('As an OMD verify the paused od details are displaying correctly', async () => {
      
      const pausedODs = await omdDashboardPage.omdOptometristPage.getPausedODsFromOMD();
      const pausedOD = pausedODs.find(od => od.odName === adminPausedOptDetails.odName);
      expect(pausedOD.odName).toBe(adminPausedOptDetails.odName);
      expect(pausedOD.practiceName).toContain(adminPausedOptDetails.practiceName);
    });
  });

  test('Should verify OD practice name is clickable and redirects to details page', async ({ omdDashboardPage, adminOmdPractices }) => {
    let address: string;
    let practiceName: string;
    let odName: string;

    await test.step('As an admin user verify omd partnered with od', async () => {
      await adminOmdPractices.selectnewbbOmdPracticeAccount();
      await adminOmdPractices.partnersTab.goToPartnersTab();
      await adminOmdPractices.partnersTab.activatePartner('od');
    });

    await test.step('Navigate to Optometrist tab and get OD details', async () => {
      await omdDashboardPage.goToOptometrists();
      const activeODs: ActiveODDetails[] = await omdDashboardPage.omdOptometristPage.getActiveODsFromOMD();
      address = activeODs[0].address;
      practiceName = activeODs[0].practiceName;
      odName = activeODs[0].odName;
    });

    await test.step('Click on Practice Name and verify Practice details on detail page', async () => {
      await omdDashboardPage.omdOptometristPage.clickOnPractice(practiceName);
      await omdDashboardPage.omdOptometristPage.verifyPracticeDetails(address);
    });

    await test.step('Verify OD Practice Details Page Tabs: Co-Managing ODs and Invoice', async () => {
      await omdDashboardPage.omdOptometristPage.verifyODnameAndInvoices(odName);
    })
  });

  test('Should verify table headers of active and paused OD tabs shown to omd user.', async ({ omdDashboardPage, adminOmdPractices }) => {
      
    await test.step('As an admin user verify omd partnered with od', async () => {
      await adminOmdPractices.selectnewbbOmdPracticeAccount();
      await adminOmdPractices.partnersTab.goToPartnersTab();
      await adminOmdPractices.partnersTab.activatePartner('od');
    });

    await test.step('As an omd,verify table headers of active ODs tab', async () => {
      await omdDashboardPage.goToOptometrists();
      const extractedActiveHeaders = await omdDashboardPage.omdOptometristPage.verifyODHeaders();
      expect(extractedActiveHeaders).toEqual(odHeaders.activeOds);
    });

    await test.step('As an omd,verify table headers of paused ODs tab', async () => {
        await omdDashboardPage.omdOptometristPage.goToPausedOdTab();
        const extractedPausedHeaders = await omdDashboardPage.omdOptometristPage.verifyODHeaders();
        expect(extractedPausedHeaders).toEqual(odHeaders.pausedOds);
      });
  });

  test('Should verify custom OD fee Yes is navigating to the correct page', async ({ omdDashboardPage, adminOmdPractices }) => {
    await test.step('As an admin user verify omd partnered with od', async () => {
      await adminOmdPractices.selectnewbbOmdPracticeAccount();
      await adminOmdPractices.partnersTab.goToPartnersTab();
      await adminOmdPractices.partnersTab.activatePartner('od');
    });

    await test.step('As an omd user, click on custom OD fee Yes link', async () => {
      await omdDashboardPage.goToOptometrists();
      await omdDashboardPage.omdOptometristPage.customODFeeYes.click();
      await omdDashboardPage.page.waitForURL(/\/omd\/custom_co_management_fees\?od_id=/);
      await expect(omdDashboardPage.omdOptometristPage.customCoManagementFeesHeading).toBeVisible();
    });
  })
});